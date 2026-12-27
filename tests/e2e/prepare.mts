/** Creates the throw-away database of the browser tests, with one owner per project. */
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import { hashPassword } from '@/server/crypto';
import { connect } from '@/server/db';

const url = process.env.DATABASE_URL ?? '';
if (!url.endsWith('/e2e.db')) throw new Error('Only for the test database.');
fs.rmSync(url.replace('file:', ''), { force: true });
execSync('npx prisma migrate deploy', { stdio: 'ignore' });
const db = await connect(url);
const passwordHash = await hashPassword('first-test-passphrase');
for (const name of ['desktop', 'phone'])
  await db.user.create({ data: { email: `${name}@example.com`, role: 'owner', mustChange: true, passwordHash } });
await db.$disconnect();
