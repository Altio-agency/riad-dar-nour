import { defineRouting } from 'next-intl/routing';
import { locales } from '@/types';

export const routing = defineRouting({
  locales,
  defaultLocale: 'en',
  localePrefix: 'as-needed',
});

export const localeNames: Record<(typeof locales)[number], string> = {
  en: 'English',
  fr: 'Français',
  es: 'Español',
  ar: 'العربية',
};
