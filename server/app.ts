import express, { type ErrorRequestHandler, type Express, type Request } from 'express';
import { HttpError, type App, type Call, type Route, type SignedInUser } from './context';
import { sameText, sign } from './crypto';
import { countHit } from './limits';
import { accountRoutes } from './routes/account';
import { manageRoutes } from './routes/manage';
import { publicRoutes } from './routes/public';
import { csrfToken, findUser, readToken } from './session';

/** Every address of the API with the role it needs. The access test walks this list. */
export const routes: Route[] = [...publicRoutes, ...accountRoutes, ...manageRoutes];

const NOBODY: SignedInUser = { id: '', email: '', role: 'staff', mustChange: false, totpEnabled: false };

function clientIp(req: Request): string {
  // Vercel sets this header itself, so visitors cannot fake it there.
  const forwarded = process.env.VERCEL ? req.headers['x-vercel-forwarded-for'] : undefined;
  return String(forwarded ?? req.socket.remoteAddress ?? 'unknown')
    .split(',')[0]
    .trim();
}

async function handle(app: App, route: Route, req: Request, res: express.Response) {
  // Addresses are stored only as salted hashes.
  const ipHash = sign(app.env.secret, 'ip', clientIp(req)).slice(0, 32);
  await countHit(app, 'all', ipHash);
  await countHit(app, route.limit, ipHash);

  const changes = route.method !== 'get';
  if (changes) {
    if (!app.env.origins.includes(req.headers.origin ?? '')) throw new HttpError(403, 'Not allowed from this site.');
    if (route.method !== 'delete' && !req.is('application/json')) throw new HttpError(415, 'Send JSON.');
  }

  const token = readToken(app, req);
  let user = NOBODY;
  if (route.role !== 'public') {
    const found = await findUser(app, token);
    if (!found) throw new HttpError(401, 'Please sign in.');
    if (route.role === 'owner' && found.role !== 'owner') throw new HttpError(403, 'Only the owner can do this.');
    if (changes && !sameText(String(req.headers['x-csrf-token'] ?? ''), csrfToken(app, token)))
      throw new HttpError(403, 'Please reload the page and try again.');
    if (found.mustChange && !route.beforePasswordChange) throw new HttpError(403, 'Choose a new password first.');
    user = found;
  }

  const call: Call = {
    app,
    req,
    res,
    user,
    token,
    ipHash,
    audit: (action, target = '') =>
      app.db.auditLog.create({ data: { actor: user.email || 'visitor', action, target, ipHash } }),
  };
  res.json(await route.run(call));
}

export function createServer(app: App): Express {
  const server = express();
  server.disable('x-powered-by');
  server.use((_req, res, next) => {
    res.set({ 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', 'X-Robots-Tag': 'noindex' });
    next();
  });
  server.use(express.json({ limit: '100kb' }));

  for (const route of routes) server[route.method](`/api${route.path}`, (req, res) => handle(app, route, req, res));
  server.use(() => {
    throw new HttpError(404, 'Not found.');
  });

  const onError: ErrorRequestHandler = (error, _req, res, next) => {
    if (res.headersSent) return next(error);
    const status =
      error instanceof HttpError ? error.status : error?.type?.startsWith?.('entity.') ? Number(error.status) : 500;
    if (status >= 500) app.log.error({ reason: (error as Error).message }, 'Request failed');
    const message =
      error instanceof HttpError
        ? error.message
        : status === 413
          ? 'Too much data.'
          : status < 500
            ? 'Bad request.'
            : 'Something went wrong.';
    res.status(status).json({ error: message });
  };
  server.use(onError);
  return server;
}
