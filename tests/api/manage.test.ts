import request from 'supertest';
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { offers } from '@/data/offers';
import { rooms } from '@/data/rooms';
import { getOffers, getRooms } from '@/server/catalog';
import { sharedDatabase } from '@/server/db';
import { enquiry, ORIGIN, startTestApp, type TestApp } from './helpers';

let test: TestApp;
let owner: Awaited<ReturnType<TestApp['session']>>;
beforeAll(async () => {
  test = await startTestApp();
  await test.addUser('owner@example.com', 'owner');
  owner = await test.session('owner@example.com');
});
afterAll(() => test.stop());

const post = (body: object | string) =>
  request(test.server).post('/api/enquiries').set('Origin', ORIGIN).set('Content-Type', 'application/json').send(body);

describe('enquiries', () => {
  // Each test gets its own hour, so the form limit starts again.
  afterEach(async () => void (await test.db.rateHit.deleteMany()));

  it('saves an enquiry, sends one mail and shows it in the admin', async () => {
    expect((await post({ ...enquiry, roomSlug: rooms[0].slug })).status).toBe(200);
    expect(test.mails).toHaveLength(1);
    expect(test.mails[0].replyTo).toBe('guest@example.com');
    const list = (await owner.send('get', '/admin/enquiries?status=new')).body;
    expect(list).toMatchObject({ total: 1, pages: 1, items: [{ name: 'Amina Test', status: 'new' }] });

    const path = `/admin/enquiries/${list.items[0].id}`;
    expect((await owner.send('patch', path, { status: 'answered', note: 'Called back' })).status).toBe(200);
    expect((await owner.send('patch', path, { status: 'nonsense' })).status).toBe(400);
    expect((await owner.send('delete', path)).status).toBe(200);
    expect((await owner.send('delete', path)).status).toBe(404);
    expect((await owner.send('patch', path, { status: 'new' })).status).toBe(404);
  });

  it('answers robots normally but saves nothing', async () => {
    expect((await post({ ...enquiry, website: 'https://spam.test' })).status).toBe(200);
    expect((await post({ ...enquiry, filledInSeconds: 0 })).status).toBe(200);
    expect(await test.db.enquiry.count()).toBe(0);
  });

  it('refuses wrong data', async () => {
    const bad = [
      { email: 'no' },
      { roomSlug: 'castle' },
      { roomSlug: rooms[0].slug, adults: 20 },
      { checkIn: '2020-01-01', checkOut: '2020-01-02' },
    ];
    for (const change of bad) expect((await post({ ...enquiry, ...change })).status).toBe(400);
    expect((await post('{broken')).status).toBe(400);
    expect((await post({ message: 'x'.repeat(110_000) })).status).toBe(413);
    const text = await request(test.server)
      .post('/api/enquiries')
      .set({ Origin: ORIGIN, 'Content-Type': 'text/plain' })
      .send('x');
    expect(text.status).toBe(415);
  });

  it('keeps the enquiry when the mail service is down', async () => {
    const send = test.app.send;
    test.app.send = () => Promise.reject(new Error('down'));
    expect((await post(enquiry)).status).toBe(200);
    test.app.send = send;
    expect(await test.db.enquiry.count()).toBe(1);
  });

  it('allows 12 enquiries an hour from one address', async () => {
    const answers: number[] = [];
    for (let i = 0; i < 13; i += 1) answers.push((await post({ ...enquiry, website: 'x' })).status);
    expect(answers).toEqual([...Array(12).fill(200), 429]);
  });
});

describe('rooms and offers', () => {
  it('changes what the website shows', async () => {
    const [room, second] = rooms;
    expect((await owner.send('put', `/admin/rooms/${room.slug}`, { priceCents: 30_000, visible: true })).status).toBe(
      200,
    );
    expect(
      (await owner.send('put', `/admin/rooms/${second.slug}`, { priceCents: 20_000, visible: false })).status,
    ).toBe(200);
    expect((await owner.send('put', `/admin/rooms/${room.slug}`, { priceCents: 30_050, visible: true })).status).toBe(
      400,
    );
    expect((await owner.send('put', '/admin/rooms/castle', { priceCents: 30_000, visible: true })).status).toBe(404);
    expect(
      (await owner.send('put', `/admin/offers/${offers[0].slug}`, { validTo: '2020-01-01', visible: true })).status,
    ).toBe(200);
    expect((await owner.send('put', '/admin/offers/none', { validTo: '2020-01-01', visible: true })).status).toBe(404);

    vi.stubEnv('DATABASE_URL', test.url);
    const shown = await getRooms();
    expect(shown.find((item) => item.slug === room.slug)).toMatchObject({ price: 300, otaPrice: undefined });
    expect(shown.some((item) => item.slug === second.slug)).toBe(false);
    expect((await getOffers('2026-12-27')).some((item) => item.slug === offers[0].slug)).toBe(false);
    await (await sharedDatabase(test.url)).$disconnect();
    vi.unstubAllEnvs();

    const saved = (await owner.send('get', '/admin/catalog')).body;
    expect(saved.rooms[0].priceCents).toBe(30_000);
    expect(saved.offers[0].validTo).toBe('2020-01-01');
  });

  it('never hides the last room', async () => {
    const answers: number[] = [];
    for (const room of rooms)
      answers.push(
        (await owner.send('put', `/admin/rooms/${room.slug}`, { priceCents: 20_000, visible: false })).status,
      );
    expect(answers.at(-1)).toBe(400);
  });

  it('uses the files without a database', async () => {
    vi.stubEnv('DATABASE_URL', '');
    expect(await getRooms()).toHaveLength(rooms.length);
    vi.unstubAllEnvs();
  });
});

describe('team and history', () => {
  it('adds and deletes people, and writes it down', async () => {
    const person = { email: 'New@Example.com', password: 'a-first-long-password', role: 'staff' };
    expect((await owner.send('post', '/admin/users', person)).status).toBe(200);
    expect((await owner.send('post', '/admin/users', person)).status).toBe(409);
    expect((await owner.send('post', '/admin/users', { ...person, password: 'short' })).status).toBe(400);
    const people = (await owner.send('get', '/admin/users')).body as { id: string; email: string }[];
    expect(JSON.stringify(people)).not.toContain('passwordHash');
    const id = (email: string) => people.find((item) => item.email === email)?.id;
    expect((await owner.send('delete', `/admin/users/${id('owner@example.com')}`)).status).toBe(400);
    expect((await owner.send('delete', `/admin/users/${id('new@example.com')}`)).status).toBe(200);
    expect((await owner.send('delete', '/admin/users/none')).status).toBe(404);

    const history = (await owner.send('get', '/admin/audit')).body as { action: string }[];
    expect(history.map((entry) => entry.action)).toEqual(
      expect.arrayContaining(['account created', 'account deleted', 'signed in']),
    );
  });
});

describe('answers', () => {
  it('has a health check, no-store and a plain 404', async () => {
    const health = await request(test.server).get('/api/health');
    expect(health.body).toEqual({ ok: true });
    expect(health.headers['cache-control']).toBe('no-store');
    expect(health.headers['x-powered-by']).toBeUndefined();
    expect((await request(test.server).get('/api/none')).status).toBe(404);
  });

  it('hides the reason of an internal error', async () => {
    const broken = vi.spyOn(test.app, 'now').mockImplementationOnce(() => {
      throw new Error('private detail');
    });
    const answer = await request(test.server).get('/api/health');
    expect(answer.status).toBe(500);
    expect(answer.text).not.toContain('private detail');
    broken.mockRestore();
  });
});
