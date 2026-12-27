import { afterEach, describe, expect, it, vi } from 'vitest';
import * as currency from '@/lib/currency';
import { faq } from '@/data/faq';
import { offers } from '@/data/offers';
import { rooms } from '@/data/rooms';
import { resolve } from '@/lib/utils';
import { radioGroupKeys } from '@/lib/a11y';
import * as seo from '@/lib/seo';

describe('structured data', () => {
  it('never contains reviews or ratings, which would be invented', () => {
    const text = JSON.stringify([
      seo.hotelJsonLd('en'),
      seo.offersJsonLd(resolve(offers, 'es'), 'es'),
      ...rooms.map((room) => seo.hotelRoomJsonLd(resolve(room, 'ar'), 'ar')),
      seo.faqJsonLd(resolve(faq, 'en')),
      seo.breadcrumbJsonLd('fr', [{ name: 'Accueil', path: '/' }]),
    ]);
    expect(text).toContain('FAQPage');
    expect(text).not.toMatch(/aggregateRating|"Review"/);
  });
  it('knows the currency symbol', () => expect(currency.currencySymbol('EUR', 'en')).toBe('€'));
});

describe('radio group keys', () => {
  afterEach(() => vi.unstubAllGlobals());
  const press = (key: string, dir: string, focused = 0) => {
    const radios = [0, 1, 2].map(() => ({ focus: vi.fn(), click: vi.fn() }));
    vi.stubGlobal('document', { activeElement: radios[focused], documentElement: { dir } });
    radioGroupKeys({ key, preventDefault: vi.fn(), currentTarget: { querySelectorAll: () => radios } } as never);
    return radios.findIndex((radio) => radio.click.mock.calls.length > 0);
  };
  it('moves forward, wraps around and follows the reading direction', () => {
    expect(press('ArrowRight', 'ltr')).toBe(1);
    expect(press('ArrowLeft', 'ltr')).toBe(2);
    expect(press('ArrowRight', 'rtl')).toBe(2);
    expect(press('ArrowDown', 'rtl')).toBe(1);
    expect(press('Tab', 'ltr')).toBe(-1);
  });
});
