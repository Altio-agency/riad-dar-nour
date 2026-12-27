import type { Logger } from 'pino';
import type { App } from './context';
import type { ServerEnv } from './env';

/** Sends through Resend. Without a key it only notes that a mail was skipped. */
export function createMailer(env: ServerEnv, log: Logger, request: typeof fetch = fetch): App['send'] {
  return async ({ subject, text, replyTo }) => {
    const { key, from, to } = env.mail;
    if (!key || !from || !to) {
      log.info('Mail is not set up: the message was saved but not emailed.');
      return;
    }
    const response = await request('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to: [to], subject, text, reply_to: replyTo }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error(`Mail service answered ${response.status}`);
  };
}
