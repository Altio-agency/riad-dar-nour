import pino from 'pino';
import { describe, expect, it, vi } from 'vitest';
import { seal, unseal } from '@/server/crypto';
import { readEnv } from '@/server/env';
import { getServer } from '@/server/index';
import { createMailer } from '@/server/mail';

const good = {
  NODE_ENV: 'production',
  DATABASE_URL: 'mysql://db.test/site',
  SESSION_SECRET: 'Zk8vQm2xRt7bNc5wLp9dHf3gJs6yTa4eUi0o',
  SITE_ORIGINS: 'https://site.test/, https://www.site.test',
};

describe('settings', () => {
  it('reads good settings', () => {
    expect(readEnv(good).origins).toEqual(['https://site.test', 'https://www.site.test']);
  });

  it.each([
    [{ SESSION_SECRET: 'short' }],
    [{ SESSION_SECRET: 'change-me-change-me-change-me-change-me' }],
    [{ SESSION_SECRET: 'a'.repeat(40) }],
    [{ SITE_ORIGINS: '' }],
    [{ DATABASE_URL: 'postgres://x' }],
    [{ VERCEL: '1', DATABASE_URL: 'file:./data.db' }],
  ])('refuses %j in production', (change) => {
    expect(() => readEnv({ ...good, ...change })).toThrow();
  });

  it('never shows a secret in the message', () => {
    expect(() => readEnv({ ...good, SESSION_SECRET: 'tiny-value' })).toThrow(/^(?!.*tiny-value)/);
  });

  it('does not start with missing settings', async () => {
    vi.stubEnv('DATABASE_URL', '');
    await expect(getServer()).rejects.toThrow('DATABASE_URL');
    vi.unstubAllEnvs();
  });
});

describe('encryption', () => {
  it('opens only with the same secret', () => {
    const box = seal('one', 'text');
    expect(unseal('one', box)).toBe('text');
    expect(() => unseal('two', box)).toThrow();
  });
});

describe('mail', () => {
  const log = pino({ level: 'silent' });
  const env = readEnv(good);
  const mail = { subject: 'Hello', text: 'Text', replyTo: 'guest@example.com' };

  it('sends nothing without a key', async () => {
    const request = vi.fn();
    await createMailer(env, log, request)(mail);
    expect(request).not.toHaveBeenCalled();
  });

  it('sends once and reports a refusal', async () => {
    const ready = { ...env, mail: { key: 'k', from: 'site@example.com', to: 'team@example.com' } };
    const request = vi
      .fn()
      .mockResolvedValueOnce(new Response('{}'))
      .mockResolvedValueOnce(new Response('', { status: 500 }));
    const send = createMailer(ready, log, request);
    await send(mail);
    expect(JSON.parse(request.mock.calls[0][1].body)).toMatchObject({
      to: ['team@example.com'],
      reply_to: 'guest@example.com',
    });
    await expect(send(mail)).rejects.toThrow('500');
  });
});
