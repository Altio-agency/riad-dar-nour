import fs from 'node:fs';
import { defineConfig } from 'prisma/config';

if (fs.existsSync('.env')) process.loadEnvFile('.env');
const url = process.env.DATABASE_URL ?? 'file:./data.db';
const kind = url.startsWith('mysql:') ? 'mysql' : 'sqlite';

export default defineConfig({
  schema: `prisma/${kind}/schema.prisma`,
  migrations: { path: `prisma/${kind}/migrations` },
  datasource: { url },
});
