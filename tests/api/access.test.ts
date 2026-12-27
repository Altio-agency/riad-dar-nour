import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { routes } from '@/server/app';
import { ORIGIN, startTestApp, type TestApp } from './helpers';

let test: TestApp;
beforeAll(async () => {
  test = await startTestApp();
  await test.addUser('owner@example.com', 'owner');
  await test.addUser('staff@example.com', 'staff');
  await test.addUser('fresh@example.com', 'owner', true);
});
afterAll(() => test.stop());

const url = (path: string) => `/api${path.replace(/:\w+/g, 'unknown')}`;
const isPrivate = routes.filter((route) => route.role !== 'public');

describe('access to every route', () => {
  it('only opens the expected addresses to the public', () => {
    expect(routes.filter((route) => route.role === 'public').map((route) => `${route.method} ${route.path}`)).toEqual([
      'get /health',
      'post /enquiries',
      'post /admin/login',
    ]);
  });

  it.each(isPrivate.map((route) => [route.method, route.path] as const))(
    '%s %s needs a sign-in',
    async (method, path) => {
      const answer = await request(test.server)
        [method](url(path))
        .set('Origin', ORIGIN)
        .set('Content-Type', 'application/json');
      expect(answer.status).toBe(401);
    },
  );

  it('keeps staff out of every owner route', async () => {
    const staff = await test.session('staff@example.com');
    for (const route of routes.filter((item) => item.role === 'owner'))
      expect((await staff.send(route.method, url(route.path).slice(4))).status, route.path).toBe(403);
  });

  it('refuses changes without the CSRF token', async () => {
    const owner = await test.session('owner@example.com');
    for (const route of isPrivate.filter((item) => item.method !== 'get')) {
      const answer = await request(test.server)
        [route.method](url(route.path))
        .set({ Cookie: owner.cookie, Origin: ORIGIN, 'Content-Type': 'application/json' });
      expect(answer.status, route.path).toBe(403);
    }
  });

  it('refuses changes from another site or without an Origin', async () => {
    const owner = await test.session('owner@example.com');
    for (const route of routes.filter((item) => item.method !== 'get')) {
      const other = await request(test.server)
        [route.method](url(route.path))
        .set({ ...owner.headers, Origin: 'https://evil.test' });
      expect(other.status, route.path).toBe(403);
    }
    expect((await request(test.server).post('/api/enquiries').send({})).status).toBe(403);
  });

  it('allows almost nothing before a first password is replaced', async () => {
    const fresh = await test.session('fresh@example.com');
    for (const route of isPrivate.filter((item) => !item.beforePasswordChange))
      expect((await fresh.send(route.method, url(route.path).slice(4))).status, route.path).toBe(403);
    expect((await fresh.send('get', '/admin/me')).body.mustChange).toBe(true);
  });
});
