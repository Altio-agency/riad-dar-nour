import * as z from 'zod';

const schema = z.object({
  DATABASE_URL: z.string().regex(/^(file:|mysql:\/\/)/, 'must start with file: or mysql://'),
  SESSION_SECRET: z.string().min(32, 'must have at least 32 characters'),
  SITE_ORIGINS: z.string().default(''),
  RESEND_API_KEY: z.string().default(''),
  MAIL_FROM: z.string().default(''),
  MAIL_TO: z.string().default(''),
});

export interface ServerEnv {
  databaseUrl: string;
  secret: string;
  /** Sites that may send changes, such as https://example.com. */
  origins: string[];
  mail: { key: string; from: string; to: string };
  production: boolean;
}

const WEAK = /change|example|secret|password|1234|^(.)\1+$/i;

/** Reads and checks the settings. Messages name the setting, never its value. */
export function readEnv(source: Record<string, string | undefined> = process.env): ServerEnv {
  const result = schema.safeParse(source);
  if (!result.success) {
    throw new Error(result.error.issues.map((issue) => `${issue.path.join('.')} ${issue.message}`).join('; '));
  }
  const env = result.data;
  const production = source.NODE_ENV === 'production';
  if (production && WEAK.test(env.SESSION_SECRET)) throw new Error('SESSION_SECRET is too easy to guess');
  if (source.VERCEL && env.DATABASE_URL.startsWith('file:'))
    throw new Error('DATABASE_URL must be a MySQL database on Vercel');
  const origins = env.SITE_ORIGINS.split(',')
    .map((item) => item.trim().replace(/\/$/, ''))
    .filter(Boolean);
  if (production && origins.length === 0) throw new Error('SITE_ORIGINS must list the address of the website');
  return {
    databaseUrl: env.DATABASE_URL,
    secret: env.SESSION_SECRET,
    origins: production ? origins : [...origins, 'http://localhost:3000', 'http://127.0.0.1:3000'],
    mail: { key: env.RESEND_API_KEY, from: env.MAIL_FROM, to: env.MAIL_TO },
    production,
  };
}
