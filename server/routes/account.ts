import { Secret, TOTP } from 'otpauth';
import * as z from 'zod';
import { HttpError, type App, type Route } from '../context';
import { hashPassword, seal, sha256, unseal, verifyPassword } from '../crypto';
import { csrfToken, endSession, startSession } from '../session';

const MAX_FAILURES = 5;
const LOCK_MS = 15 * 60_000;
const REFUSED = 'Email, password or code is wrong.';
/** Checked when the email is unknown, so both cases take the same time. */
const decoy = hashPassword('decoy-password-for-equal-timing');

const signInSchema = z.object({
  email: z.string().trim().toLowerCase().max(200),
  password: z.string().max(200),
  code: z.string().max(10).default(''),
});

export const newPasswordSchema = z.string().min(12).max(128);

function totp(secret: string) {
  return new TOTP({
    issuer: 'Courtyard admin',
    label: 'Courtyard',
    secret: Secret.fromBase32(secret),
    digits: 6,
    period: 30,
  });
}

/** Accepts each six-digit code once only. */
async function spendCode(app: App, userId: string, sealed: string, code: string): Promise<boolean> {
  const now = app.now();
  const delta = totp(unseal(app.env.secret, sealed)).validate({
    token: code.replace(/\s/g, ''),
    window: 1,
    timestamp: now,
  });
  if (delta === null) return false;
  const step = Math.floor(now / 30_000) + delta;
  const used = await app.db.user.updateMany({
    where: { id: userId, totpLastStep: { lt: step } },
    data: { totpLastStep: step },
  });
  return used.count === 1;
}

const codeSchema = z.object({ code: z.string().max(10) });

export const accountRoutes: Route[] = [
  {
    method: 'post',
    path: '/admin/login',
    role: 'public',
    limit: 'signIn',
    run: async ({ app, req, res, audit }) => {
      const input = signInSchema.safeParse(req.body);
      if (!input.success) throw new HttpError(401, REFUSED);
      const { email, password, code } = input.data;
      const user = await app.db.user.findUnique({ where: { email } });
      const rightPassword = await verifyPassword(user?.passwordHash ?? (await decoy), password);
      const locked = !!user?.lockedUntil && user.lockedUntil.getTime() > app.now();

      let accepted = !!user && rightPassword && !locked;
      if (user && accepted && user.totpEnabled && user.totpSecret)
        accepted = await spendCode(app, user.id, user.totpSecret, code);
      if (!user || !accepted) {
        if (user && !locked) {
          const { failedLogins } = await app.db.user.update({
            where: { id: user.id },
            data: { failedLogins: { increment: 1 } },
          });
          if (failedLogins >= MAX_FAILURES) {
            await app.db.user.update({
              where: { id: user.id },
              data: { failedLogins: 0, lockedUntil: new Date(app.now() + LOCK_MS) },
            });
            await audit('account locked', user.email);
          }
        }
        await audit('sign-in refused');
        throw new HttpError(401, REFUSED);
      }

      await app.db.user.update({ where: { id: user.id }, data: { failedLogins: 0, lockedUntil: null } });
      const token = await startSession(app, res, user.id);
      await audit('signed in', user.email);
      return { csrf: csrfToken(app, token) };
    },
  },
  {
    method: 'get',
    path: '/admin/me',
    role: 'staff',
    limit: 'admin',
    beforePasswordChange: true,
    run: async ({ app, user, token }) => ({
      email: user.email,
      role: user.role,
      mustChange: user.mustChange,
      totpEnabled: user.totpEnabled,
      csrf: csrfToken(app, token),
    }),
  },
  {
    method: 'post',
    path: '/admin/logout',
    role: 'staff',
    limit: 'admin',
    beforePasswordChange: true,
    run: async ({ app, res, token }) => {
      await endSession(app, res, token);
      return { ok: true };
    },
  },
  {
    method: 'post',
    path: '/admin/password',
    role: 'staff',
    limit: 'signIn',
    beforePasswordChange: true,
    run: async ({ app, req, user, token, audit }) => {
      const input = z.object({ current: z.string().max(200), next: newPasswordSchema }).safeParse(req.body);
      if (!input.success) throw new HttpError(400, 'Use at least 12 characters.');
      const { passwordHash } = await app.db.user.findUniqueOrThrow({ where: { id: user.id } });
      if (!(await verifyPassword(passwordHash, input.data.current)))
        throw new HttpError(400, 'The current password is wrong.');
      if (input.data.current === input.data.next) throw new HttpError(400, 'Choose a different password.');
      await app.db.user.update({
        where: { id: user.id },
        data: { passwordHash: await hashPassword(input.data.next), mustChange: false },
      });
      // Sign out every other device.
      await app.db.session.deleteMany({ where: { userId: user.id, tokenHash: { not: sha256(token) } } });
      await audit('password changed');
      return { ok: true };
    },
  },
  {
    method: 'post',
    path: '/admin/two-step/start',
    role: 'staff',
    limit: 'signIn',
    run: async ({ app, user }) => {
      if (user.totpEnabled) throw new HttpError(400, 'Two-step sign-in is already on.');
      const secret = new Secret({ size: 20 }).base32;
      await app.db.user.update({ where: { id: user.id }, data: { totpSecret: seal(app.env.secret, secret) } });
      return { secret };
    },
  },
  {
    method: 'post',
    path: '/admin/two-step/enable',
    role: 'staff',
    limit: 'signIn',
    run: async ({ app, req, user, audit }) => {
      const input = codeSchema.safeParse(req.body);
      const { totpSecret, totpEnabled } = await app.db.user.findUniqueOrThrow({ where: { id: user.id } });
      if (totpEnabled || !totpSecret || !input.success || !(await spendCode(app, user.id, totpSecret, input.data.code)))
        throw new HttpError(400, 'The code is wrong.');
      await app.db.user.update({ where: { id: user.id }, data: { totpEnabled: true } });
      await audit('two-step on');
      return { ok: true };
    },
  },
  {
    method: 'post',
    path: '/admin/two-step/disable',
    role: 'staff',
    limit: 'signIn',
    run: async ({ app, req, user, audit }) => {
      const input = codeSchema.safeParse(req.body);
      const { totpSecret } = await app.db.user.findUniqueOrThrow({ where: { id: user.id } });
      if (!totpSecret || !input.success || !(await spendCode(app, user.id, totpSecret, input.data.code)))
        throw new HttpError(400, 'The code is wrong.');
      await app.db.user.update({ where: { id: user.id }, data: { totpEnabled: false, totpSecret: null } });
      await audit('two-step off');
      return { ok: true };
    },
  },
];
