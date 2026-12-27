import type { Express } from 'express';
import pino from 'pino';
import { createServer } from './app';
import { sharedDatabase } from './db';
import { readEnv } from './env';
import { createMailer } from './mail';

const log = pino({ redact: ['*.password', '*.email', '*.token'] });
let ready: Promise<Express> | undefined;

/** Starts once per process, on the first request. */
export function getServer(): Promise<Express> {
  ready ??= (async () => {
    const env = readEnv();
    return createServer({
      db: await sharedDatabase(env.databaseUrl),
      env,
      log,
      now: Date.now,
      send: createMailer(env, log),
    });
  })();
  ready.catch((error: Error) => {
    log.error({ reason: error.message }, 'The server could not start');
    ready = undefined;
  });
  return ready;
}
