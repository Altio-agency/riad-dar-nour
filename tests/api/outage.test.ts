import { expect, it, vi } from 'vitest';
import { getRooms } from '@/server/catalog';

// An empty database without tables stands for one that does not answer.
it('reports a broken database instead of showing old prices', async () => {
  vi.stubEnv('DATABASE_URL', 'file::memory:');
  await expect(getRooms()).rejects.toThrow();
  vi.unstubAllEnvs();
});
