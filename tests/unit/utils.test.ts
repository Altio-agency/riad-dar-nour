import { describe, expect, it } from 'vitest';
import { convert, formatPrice, isCurrency } from '@/lib/currency';
import { buildThemeCss } from '@/lib/theme';
import * as u from '@/lib/utils';

describe('dates', () => {
  it('counts nights across a clock change', () => {
    expect(u.nightsBetween(new Date(2027, 2, 27), new Date(2027, 2, 29))).toBe(2);
  });
  it('gives 0 nights when a date is missing or reversed', () => {
    expect(u.nightsBetween(null, new Date())).toBe(0);
    expect(u.nightsBetween(new Date(2027, 1, 5), new Date(2027, 1, 1))).toBe(0);
  });
  it('round-trips an ISO date', () => {
    expect(u.toISODate(u.fromISODate('2027-02-03'))).toBe('2027-02-03');
    expect(u.isSameDay(u.addDays(new Date(2027, 0, 31), 1), new Date(2027, 1, 1))).toBe(true);
  });
  it('formats a date in each language', () => {
    expect(u.formatDate('2027-02-03', 'fr', { month: 'long' })).toBe('février');
  });
});

describe('text', () => {
  it('picks the language, then English', () => {
    expect(u.resolve({ a: { en: 'Room', fr: 'Chambre' }, n: 1, list: [{ en: 'x' }] }, 'fr')).toEqual({
      a: 'Chambre',
      n: 1,
      list: ['x'],
    });
  });
  it('fills placeholders and keeps unknown ones', () => {
    expect(u.format('{count} of {x}', { count: 2 })).toBe('2 of {x}');
  });
  it('clips long text at a word end', () => {
    const text = u.clip('word '.repeat(60));
    expect(text.length).toBeLessThanOrEqual(155);
    expect(text.endsWith('word…')).toBe(true);
    expect(u.clip('short')).toBe('short');
  });
  it('builds paths and links', () => {
    expect(u.localePath('en', '/rooms')).toBe('/rooms');
    expect(u.localePath('ar')).toBe('/ar');
    expect(u.absoluteUrl('rooms')).toMatch(/^https?:\/\/[^/]+\/rooms$/);
    expect(u.whatsappUrl('a b', '+212 6')).toBe('https://wa.me/2126?text=a%20b');
    expect(u.whatsappUrl(undefined, '1')).toBe('https://wa.me/1');
    expect([u.isRtl('ar'), u.isRtl('en'), u.isLocale('de'), u.cn('a', false, 'b')]).toEqual([
      true,
      false,
      false,
      'a b',
    ]);
  });
});

describe('money and theme', () => {
  it('keeps the base currency unchanged and formats whole units', () => {
    expect(convert(100, 'EUR')).toBe(100);
    expect(formatPrice(125, 'EUR', 'en')).toBe('€125');
    expect(isCurrency('XXX')).toBe(false);
  });
  it('writes both themes as CSS variables', () => {
    expect(buildThemeCss()).toContain('--color-canvas:244 237 227');
    expect(buildThemeCss()).toContain('color-scheme:dark');
  });
});
