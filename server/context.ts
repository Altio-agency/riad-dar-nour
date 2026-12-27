import type { Request, Response } from 'express';
import type { Logger } from 'pino';
import type { Database } from './db';
import type { ServerEnv } from './env';

export type Role = 'public' | 'staff' | 'owner';

export interface SignedInUser {
  id: string;
  email: string;
  role: Exclude<Role, 'public'>;
  mustChange: boolean;
  totpEnabled: boolean;
}

export interface App {
  db: Database;
  env: ServerEnv;
  log: Logger;
  /** Current time, replaceable in tests. */
  now: () => number;
  send: (mail: { subject: string; text: string; replyTo?: string }) => Promise<void>;
}

export interface Call {
  app: App;
  req: Request;
  res: Response;
  user: SignedInUser;
  token: string;
  ipHash: string;
  audit: (action: string, target?: string) => Promise<unknown>;
}

export interface Route {
  method: 'get' | 'post' | 'patch' | 'put' | 'delete';
  path: string;
  role: Role;
  limit: 'signIn' | 'form' | 'read' | 'admin';
  /** Allowed while a new password is still required. */
  beforePasswordChange?: boolean;
  run: (call: Call) => Promise<unknown>;
}

/** An answer that is safe to show. */
export class HttpError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}
