/**
 * First start: writes .env, creates the database and the owner account.
 *   npm run setup -- owner@example.com
 *   npm run setup -- owner@example.com --reset   gives an existing owner a new password
 */
import { execSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import fs from 'node:fs';
import { hashPassword } from '@/server/crypto';
import { connect } from '@/server/db';

const email = (process.argv[2] ?? '').trim().toLowerCase();
const reset = process.argv.includes('--reset');
if (!/^[^\s@]+@[^\s@]+$/.test(email)) {
  console.error('Give the email of the owner: npm run setup -- owner@example.com');
  process.exit(1);
}

if (!fs.existsSync('.env')) {
  const text = fs
    .readFileSync('.env.example', 'utf8')
    .replace(/^DATABASE_URL=$/m, 'DATABASE_URL=file:./data.db')
    .replace(/^SESSION_SECRET=$/m, `SESSION_SECRET=${randomBytes(36).toString('base64url')}`);
  fs.writeFileSync('.env', text, { mode: 0o600 });
  console.log('.env written.');
}
process.loadEnvFile('.env');
const url = process.env.DATABASE_URL;
if (!url) {
  console.error('DATABASE_URL is empty in .env.');
  process.exit(1);
}
execSync('npx prisma migrate deploy', { stdio: 'inherit' });

const db = await connect(url);
const password = randomBytes(12).toString('base64url');
const known = await db.user.findUnique({ where: { email } });
if (known && !reset) {
  console.log('This account already exists. Nothing changed.');
} else {
  const access = {
    passwordHash: await hashPassword(password),
    mustChange: true,
    failedLogins: 0,
    lockedUntil: null,
    totpEnabled: false,
    totpSecret: null,
  };
  await db.user.upsert({ where: { email }, create: { email, role: 'owner', ...access }, update: access });
  if (known) await db.session.deleteMany({ where: { userId: known.id } });
  fs.writeFileSync(
    'first-login.txt',
    `Address: /admin\nEmail: ${email}\nPassword: ${password}\n\nYou choose a new password at the first sign-in. Then delete this file.\n`,
    { mode: 0o600 },
  );
  console.log('The password is in first-login.txt. Sign in at /admin, then delete the file.');
}
await db.$disconnect();
