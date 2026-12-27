import type { PrismaClient } from '@/generated/sqlite/client';

export type Database = PrismaClient;

/** Opens SQLite (file:) or MySQL (mysql://). Both clients have the same shape. */
export async function connect(url: string): Promise<Database> {
  if (url.startsWith('mysql:')) {
    const [{ PrismaClient }, { PrismaMariaDb }] = await Promise.all([
      import('@/generated/mysql/client'),
      import('@prisma/adapter-mariadb'),
    ]);
    const { hostname, port, username, password, pathname, searchParams } = new URL(url);
    const adapter = new PrismaMariaDb({
      host: hostname,
      port: Number(port || 3306),
      user: decodeURIComponent(username),
      password: decodeURIComponent(password),
      database: pathname.slice(1),
      connectionLimit: 3,
      ssl: searchParams.get('ssl') === 'false' ? undefined : { rejectUnauthorized: true },
    });
    return new PrismaClient({ adapter }) as unknown as Database;
  }
  const [{ PrismaClient }, { PrismaBetterSqlite3 }] = await Promise.all([
    import('@/generated/sqlite/client'),
    import('@prisma/adapter-better-sqlite3'),
  ]);
  return new PrismaClient({ adapter: new PrismaBetterSqlite3({ url }) });
}

const store = globalThis as typeof globalThis & { courtyardDb?: Promise<Database> };

/** One shared connection per server process. */
export function sharedDatabase(url: string): Promise<Database> {
  store.courtyardDb ??= connect(url);
  return store.courtyardDb;
}
