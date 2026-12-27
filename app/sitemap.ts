import type { MetadataRoute } from 'next';
import { legalPages } from '@/data/legal';
import { getRooms } from '@/server/catalog';
import { routes } from '@/lib/routes';
import { absoluteUrl, localePath } from '@/lib/utils';
import { locales } from '@/types';

const priorities: Partial<Record<string, number>> = { '/': 1, '/rooms': 0.9, '/offers': 0.8, '/contact': 0.8 };

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const rooms = await getRooms();
  const paths = [
    ...Object.values(routes),
    ...rooms.map((room) => `${routes.rooms}/${room.slug}`),
    ...legalPages.map((page) => `/legal/${page.slug}`),
  ];
  const lastModified = new Date();

  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: absoluteUrl(localePath(locale, path)),
      lastModified,
      changeFrequency: path === '/' || path === routes.offers ? ('weekly' as const) : ('monthly' as const),
      priority:
        priorities[path] ?? (path.startsWith(`${routes.rooms}/`) ? 0.8 : path.startsWith('/legal/') ? 0.2 : 0.6),
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [l, absoluteUrl(localePath(l, path))])),
      },
    })),
  );
}
