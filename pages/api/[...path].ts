import type { NextApiRequest, NextApiResponse } from 'next';
import { getServer } from '@/server';

// Express reads the request itself.
export const config = { api: { bodyParser: false, externalResolver: true } };

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (!process.env.DATABASE_URL) {
    res.status(503).json({ error: 'The admin is not set up on this site.' });
    return;
  }
  try {
    const server = await getServer();
    server(req as never, res as never);
  } catch {
    res.status(503).json({ error: 'The service is not available.' });
  }
}
