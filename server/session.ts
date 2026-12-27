import type { Request, Response } from 'express';
import type { App, SignedInUser } from './context';
import { randomToken, sha256, sign } from './crypto';

const HOUR = 3_600_000;
const LONGEST = 12 * HOUR;
const IDLE = 2 * HOUR;

/** The __Host- prefix makes browsers insist on HTTPS and on this exact site. */
const cookieName = (app: App) => (app.env.production ? '__Host-session' : 'session');

export function readToken(app: App, req: Request): string {
  const prefix = `${cookieName(app)}=`;
  const part = (req.headers.cookie ?? '').split(/;\s*/).find((item) => item.startsWith(prefix));
  return part?.slice(prefix.length) ?? '';
}

function setCookie(app: App, res: Response, value: string, seconds: number) {
  const secure = app.env.production ? '; Secure' : '';
  res.append(
    'Set-Cookie',
    `${cookieName(app)}=${value}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${seconds}${secure}`,
  );
}

export async function startSession(app: App, res: Response, userId: string): Promise<string> {
  const token = randomToken();
  const now = app.now();
  await app.db.session.create({
    data: { tokenHash: sha256(token), userId, lastSeenAt: new Date(now), expiresAt: new Date(now + LONGEST) },
  });
  setCookie(app, res, token, LONGEST / 1000);
  return token;
}

export async function endSession(app: App, res: Response, token: string) {
  await app.db.session.deleteMany({ where: { tokenHash: sha256(token) } });
  setCookie(app, res, '', 0);
}

export async function findUser(app: App, token: string): Promise<SignedInUser | null> {
  if (!token) return null;
  const tokenHash = sha256(token);
  const session = await app.db.session.findUnique({ where: { tokenHash }, include: { user: true } });
  if (!session) return null;
  const now = app.now();
  if (session.expiresAt.getTime() <= now || session.lastSeenAt.getTime() + IDLE <= now) {
    await app.db.session.deleteMany({ where: { tokenHash } });
    return null;
  }
  if (now - session.lastSeenAt.getTime() > 60_000) {
    await app.db.session.updateMany({ where: { tokenHash }, data: { lastSeenAt: new Date(now) } });
  }
  const { id, email, role, mustChange, totpEnabled } = session.user;
  return { id, email, role: role === 'owner' ? 'owner' : 'staff', mustChange, totpEnabled };
}

/** Tied to the session, so another site cannot know it. */
export const csrfToken = (app: App, token: string) => sign(app.env.secret, 'csrf', token);
