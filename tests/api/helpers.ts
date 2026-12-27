import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import pino from 'pino';
import request from 'supertest';
import { createServer } from '@/server/app';
import type { App } from '@/server/context';
import { hashPassword } from '@/server/crypto';
import { connect } from '@/server/db';

export const ORIGIN = 'https://site.test';
export const PASSWORD = 'a-long-test-passphrase';

/** A fresh server on an empty, temporary database. */
export async function startTestApp() {
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'courtyard-'));
  const url = `file:${path.join(folder, 'test.db').replaceAll('\\', '/')}`;
  const db = await connect(url);
  const root = 'prisma/sqlite/migrations';
  for (const name of fs
    .readdirSync(root)
    .filter((item) => !item.endsWith('.toml'))
    .sort()) {
    for (const statement of fs.readFileSync(`${root}/${name}/migration.sql`, 'utf8').split(';'))
      if (statement.trim()) await db.$executeRawUnsafe(statement);
  }
  const mails: { subject: string; text: string; replyTo?: string }[] = [];
  const clock = { time: Date.now() };
  const app: App = {
    db,
    env: {
      databaseUrl: url,
      secret: 'k'.repeat(40),
      origins: [ORIGIN],
      mail: { key: '', from: '', to: '' },
      production: false,
    },
    log: pino({ level: 'silent' }),
    now: () => clock.time,
    send: async (mail) => void mails.push(mail),
  };
  const server = createServer(app);

  const addUser = async (email: string, role: 'owner' | 'staff', mustChange = false) =>
    db.user.create({ data: { email, role, mustChange, passwordHash: await hashPassword(PASSWORD) } });

  const signIn = (email: string, password = PASSWORD, code = '') =>
    request(server).post('/api/admin/login').set('Origin', ORIGIN).send({ email, password, code });

  /** Signs in and returns a caller that sends the cookie, the Origin and the CSRF token. */
  const session = async (email: string, code = '') => {
    const answer = await signIn(email, PASSWORD, code);
    if (answer.status !== 200) throw new Error(`Sign-in failed: ${answer.status}`);
    const cookie = answer.headers['set-cookie'][0].split(';')[0];
    const headers = { Cookie: cookie, Origin: ORIGIN, 'X-CSRF-Token': answer.body.csrf as string };
    const send = (method: 'get' | 'post' | 'patch' | 'put' | 'delete', url: string, body?: object) => {
      const call = request(server)[method](`/api${url}`).set(headers);
      return body ? call.send(body) : method === 'get' || method === 'delete' ? call : call.send({});
    };
    return { cookie, headers, send };
  };

  return {
    app,
    db,
    url,
    server,
    mails,
    clock,
    addUser,
    signIn,
    session,
    stop: async () => {
      await db.$disconnect();
      fs.rmSync(folder, { recursive: true, force: true });
    },
  };
}

export type TestApp = Awaited<ReturnType<typeof startTestApp>>;

export const enquiry = {
  name: 'Amina Test',
  email: 'guest@example.com',
  phone: '',
  message: 'Two quiet nights, please.',
  checkIn: '2099-04-10',
  checkOut: '2099-04-12',
  adults: 2,
  children: 0,
  locale: 'en',
  website: '',
  filledInSeconds: 20,
};
