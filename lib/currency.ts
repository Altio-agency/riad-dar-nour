import { siteConfig } from '@/config/site.config';
import type { CurrencyCode, Locale } from '@/types';
import { intlLocale } from './utils';

export const BASE_CURRENCY: CurrencyCode = siteConfig.currency.base;
export const SUPPORTED_CURRENCIES: CurrencyCode[] = [...siteConfig.currency.supported];

export function isCurrency(value: string | null | undefined): value is CurrencyCode {
  return !!value && (SUPPORTED_CURRENCIES as string[]).includes(value);
}

/** Converts an amount expressed in the base currency. */
export function convert(amount: number, to: CurrencyCode): number {
  const rates = siteConfig.currency.rates;
  return (amount / rates[BASE_CURRENCY]) * rates[to];
}

/** Formats a base-currency amount in the target currency, rounded to whole units. */
export function formatPrice(amount: number, currency: CurrencyCode, locale: Locale): string {
  return new Intl.NumberFormat(intlLocale(locale), {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
    minimumFractionDigits: 0,
  }).format(Math.round(convert(amount, currency)));
}

export function currencySymbol(currency: CurrencyCode, locale: Locale): string {
  const part = new Intl.NumberFormat(intlLocale(locale), { style: 'currency', currency })
    .formatToParts(0)
    .find((p) => p.type === 'currency');
  return part?.value ?? currency;
}
