import { clsx, type ClassValue } from 'clsx';
import { siteConfig } from '@/config/site.config';
import { locales, type Locale, type LocalizedText, type Resolved } from '@/types';

/** Joins conditional class names. */
export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function isRtl(locale: string): boolean {
  return locale === 'ar';
}

/** BCP-47 tags used for Intl formatting (Latin digits for Moroccan Arabic). */
export function intlLocale(locale: Locale): string {
  const map: Record<Locale, string> = { en: 'en-GB', fr: 'fr-FR', es: 'es-ES', ar: 'ar-MA' };
  return map[locale];
}

function isLocalizedText(value: unknown): value is LocalizedText {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false;
  const keys = Object.keys(value);
  return (
    typeof (value as { en?: unknown }).en === 'string' &&
    keys.every((key) => (locales as readonly string[]).includes(key))
  );
}

/**
 * Recursively replaces every LocalizedText in a data structure with the
 * string for the given locale (falling back to English).
 */
export function resolve<T>(value: T, locale: Locale): Resolved<T> {
  if (isLocalizedText(value)) {
    return (value[locale] ?? value.en) as Resolved<T>;
  }
  if (Array.isArray(value)) {
    return value.map((item) => resolve(item, locale)) as Resolved<T>;
  }
  if (value !== null && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, resolve(item, locale)])) as Resolved<T>;
  }
  return value as Resolved<T>;
}

/** Replaces {placeholders} in a label: format('Hello {name}', { name: 'Amina' }). */
export function format(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match));
}

/** Shortens a text at a word end, for search results. */
export function clip(text: string, max = 155): string {
  if (text.length <= max) return text;
  return `${text.slice(0, max - 1).replace(/[\s,.;:،]+\S*$/u, '')}…`;
}

/** YYYY-MM-DD in local time (safe for date-only values). */
export function toISODate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function fromISODate(value: string): Date {
  const [y, m, d] = value.split('-').map(Number);
  return new Date(y, (m ?? 1) - 1, d ?? 1);
}

export function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function addDays(date: Date, days: number): Date {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

export function isSameDay(a: Date | null, b: Date | null): boolean {
  return !!a && !!b && a.toDateString() === b.toDateString();
}

export function nightsBetween(checkIn: Date | null, checkOut: Date | null): number {
  if (!checkIn || !checkOut) return 0;
  const ms = startOfDay(checkOut).getTime() - startOfDay(checkIn).getTime();
  return Math.max(0, Math.round(ms / 86_400_000));
}

export function formatDate(
  date: Date | string,
  locale: Locale,
  options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short' },
): string {
  const value = typeof date === 'string' ? fromISODate(date) : date;
  return new Intl.DateTimeFormat(intlLocale(locale), options).format(value);
}

/** wa.me deep link with a pre-filled message. */
export function whatsappUrl(message: string | undefined, number: string): string {
  const base = `https://wa.me/${number.replace(/\D/g, '')}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function absoluteUrl(path = ''): string {
  return `${siteConfig.url.replace(/\/$/, '')}${path.startsWith('/') ? path : `/${path}`}`;
}

/** Builds a localised path ('as-needed' prefix: English has no prefix). */
export function localePath(locale: Locale, path = '/'): string {
  const clean = path === '/' ? '' : path;
  return locale === 'en' ? clean || '/' : `/${locale}${clean}`;
}
