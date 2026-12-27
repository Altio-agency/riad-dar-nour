/**
 * Database helper.
 *   node scripts/db.mjs sync       writes the MySQL schema from the SQLite one
 *   node scripts/db.mjs check      fails when the MySQL copy is out of date
 *   node scripts/db.mjs generate   writes both Prisma clients
 */
import { execSync } from 'node:child_process';
import fs from 'node:fs';

const source = fs.readFileSync('prisma/sqlite/schema.prisma', 'utf8').replaceAll('\r\n', '\n');
const mysql = source
  .replace(
    '// Source of truth. The MySQL copy is written by: npm run db:sync',
    '// Written by "npm run db:sync". Change prisma/sqlite/schema.prisma instead.',
  )
  .replace('generated/sqlite', 'generated/mysql')
  .replace('provider = "sqlite"', 'provider = "mysql"')
  .replace(/( +)\/\/ long text/g, '$1@db.Text');
const target = 'prisma/mysql/schema.prisma';
const action = process.argv[2];

if (action === 'sync') fs.writeFileSync(target, mysql);
if (action === 'check' && fs.readFileSync(target, 'utf8').replaceAll('\r\n', '\n') !== mysql) {
  console.error('prisma/mysql/schema.prisma is out of date. Run: npm run db:sync');
  process.exit(1);
}
if (action === 'generate') {
  for (const kind of ['sqlite', 'mysql'])
    execSync(`npx prisma generate --schema prisma/${kind}/schema.prisma`, { stdio: ['ignore', 'ignore', 'inherit'] });
}
console.log(`Database schema: ${action} done.`);
