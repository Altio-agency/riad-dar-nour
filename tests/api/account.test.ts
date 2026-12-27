import { Secret, TOTP } from 'otpauth';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { PASSWORD, startTestApp, type TestApp } from './helpers';

let test: TestApp;
beforeEach(async () => {
  test = await startTestApp();
  await test.addUser('owner@example.com', 'owner');
});
afterEach(() => test.stop());

const MINUTE = 60_000;

describe('sign-in', () => {
  it('gives the same answer for a wrong password and an unknown email', async () => {
    const wrong = await test.signIn('owner@example.com', 'not the password');
    const unknown = await test.signIn('nobody@example.com');
    expect([wrong.status, unknown.status]).toEqual([401, 401]);
    expect(wrong.body).toEqual(unknown.body);
  });

  it('sets a protected cookie and stores only its hash', async () => {
    const answer = await test.signIn('owner@example.com');
    const cookie = answer.headers['set-cookie'][0];
    expect(cookie).toMatch(/HttpOnly; SameSite=Strict/);
    const [saved] = await test.db.session.findMany();
    expect(cookie).not.toContain(saved.tokenHash);
  });

  it('uses the strict cookie name in production', async () => {
    test.app.env.production = true;
    expect((await test.signIn('owner@example.com')).headers['set-cookie'][0]).toMatch(/^__Host-session=.*; Secure$/);
  });

  it('locks after five failures and opens again after 15 minutes', async () => {
    for (let i = 0; i < 5; i += 1) await test.signIn('owner@example.com', 'wrong');
    expect((await test.signIn('owner@example.com')).status).toBe(401);
    test.clock.time += 16 * MINUTE;
    expect((await test.signIn('owner@example.com')).status).toBe(200);
  });

  it('limits attempts from one address', async () => {
    let last = 0;
    for (let i = 0; i < 21; i += 1) last = (await test.signIn(`person${i}@example.com`, 'wrong')).status;
    expect(last).toBe(429);
  });
});

describe('session', () => {
  it('ends on sign-out', async () => {
    const owner = await test.session('owner@example.com');
    await owner.send('post', '/admin/logout');
    expect((await owner.send('get', '/admin/me')).status).toBe(401);
  });

  it('ends after two quiet hours', async () => {
    const owner = await test.session('owner@example.com');
    test.clock.time += 121 * MINUTE;
    expect((await owner.send('get', '/admin/me')).status).toBe(401);
  });

  it('ends after 12 hours, even when used all the time', async () => {
    const owner = await test.session('owner@example.com');
    const answers: number[] = [];
    for (let hour = 1; hour <= 12; hour += 1) {
      test.clock.time += 60 * MINUTE;
      answers.push((await owner.send('get', '/admin/me')).status);
    }
    expect(answers).toEqual([...Array(11).fill(200), 401]);
  });

  it('signs out other devices when the password changes', async () => {
    const here = await test.session('owner@example.com');
    const there = await test.session('owner@example.com');
    const change = (current: string, next: string) => here.send('post', '/admin/password', { current, next });
    expect((await change(PASSWORD, 'short')).status).toBe(400);
    expect((await change('wrong', 'another-long-passphrase')).status).toBe(400);
    expect((await change(PASSWORD, PASSWORD)).status).toBe(400);
    expect((await change(PASSWORD, 'another-long-passphrase')).status).toBe(200);
    expect((await here.send('get', '/admin/me')).status).toBe(200);
    expect((await there.send('get', '/admin/me')).status).toBe(401);
    expect((await test.signIn('owner@example.com')).status).toBe(401);
  });
});

describe('two-step sign-in', () => {
  it('turns on, asks for a code, accepts each code once and turns off', async () => {
    const owner = await test.session('owner@example.com');
    const { secret } = (await owner.send('post', '/admin/two-step/start')).body;
    const code = () => new TOTP({ secret: Secret.fromBase32(secret) }).generate({ timestamp: test.clock.time });
    const saved = await test.db.user.findFirstOrThrow();
    expect(saved.totpSecret).not.toContain(secret);

    expect((await owner.send('post', '/admin/two-step/enable', { code: '000' })).status).toBe(400);
    expect((await owner.send('post', '/admin/two-step/enable', { code: code() })).status).toBe(200);
    expect((await owner.send('post', '/admin/two-step/start')).status).toBe(400);

    expect((await test.signIn('owner@example.com')).status).toBe(401);
    expect((await test.signIn('owner@example.com', PASSWORD, code())).status).toBe(401); // already used
    test.clock.time += MINUTE;
    const fresh = code();
    expect((await test.signIn('owner@example.com', PASSWORD, fresh)).status).toBe(200);
    expect((await test.signIn('owner@example.com', PASSWORD, fresh)).status).toBe(401);

    test.clock.time += MINUTE;
    expect((await owner.send('post', '/admin/two-step/disable', { code: '000000' })).status).toBe(400);
    expect((await owner.send('post', '/admin/two-step/disable', { code: code() })).status).toBe(200);
    expect((await test.signIn('owner@example.com')).status).toBe(200);
  });
});
