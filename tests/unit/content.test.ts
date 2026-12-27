import fs from 'node:fs';
import { describe, expect, it } from 'vitest';
import { photos } from '@/data/images';
import { legalPages } from '@/data/legal';
import { rooms } from '@/data/rooms';
import { buildMetadata } from '@/lib/seo';
import { clip, resolve } from '@/lib/utils';
import { locales } from '@/types';

describe('content', () => {
  it.each(Object.entries(photos))('photo %s exists, is translated and credited', (name, photo) => {
    expect(fs.existsSync(`public${photo.src}`)).toBe(true);
    for (const locale of locales) expect((photo.alt as Record<string, string>)[locale]).toBeTruthy();
    expect(fs.readFileSync('CREDITS.md', 'utf8')).toContain(`${name}.webp`);
  });
  it('translates every legal page', () => {
    for (const page of legalPages)
      for (const { heading, text } of page.sections)
        for (const locale of locales) expect(heading[locale] && text[locale]).toBeTruthy();
  });
  it.each(locales)('has short room descriptions and hreflang links in %s', (locale) => {
    for (const data of rooms) {
      const room = resolve(data, locale);
      expect(clip(`${room.tagline}. ${room.description}`).length).toBeLessThanOrEqual(155);
    }
    const meta = buildMetadata({ locale, path: '/rooms', title: 'Rooms', description: 'Text' });
    expect(Object.keys(meta.alternates?.languages ?? {})).toEqual(expect.arrayContaining([...locales, 'x-default']));
  });
});
