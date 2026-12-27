import type { App } from './context';
import { HttpError } from './context';

const MINUTE = 60_000;

export const limits = {
  all: { max: 400, ms: MINUTE },
  signIn: { max: 20, ms: 15 * MINUTE },
  form: { max: 12, ms: 60 * MINUTE },
  read: { max: 120, ms: MINUTE },
  admin: { max: 600, ms: MINUTE },
} as const;

/** Counts in the database, because hosted functions do not share memory. */
export async function countHit(app: App, name: keyof typeof limits, ipHash: string): Promise<void> {
  const { max, ms } = limits[name];
  const now = app.now();
  const windowStart = Math.floor(now / ms);
  const key = `${name}:${ipHash}:${windowStart}`;
  const hit = await app.db.rateHit.upsert({
    where: { key },
    create: { key, expiresAt: new Date((windowStart + 1) * ms) },
    update: { count: { increment: 1 } },
  });
  if (hit.count === 1) await app.db.rateHit.deleteMany({ where: { expiresAt: { lt: new Date(now) } } });
  if (hit.count > max) throw new HttpError(429, 'Too many requests. Please try again later.');
}
