import { notFound } from 'next/navigation';
import { getMessages, setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/types';
import type { Messages } from '@/types/labels';
import { isLocale } from './utils';

export interface LocaleParams {
  params: Promise<{ locale: string }>;
}

/** Typed UI messages for the current locale. */
export async function getUi(locale: Locale): Promise<Messages> {
  return (await getMessages({ locale })) as unknown as Messages;
}

/**
 * Shared entry point for every page: validates the locale, enables static
 * rendering and returns the locale with its UI labels.
 */
export async function initPage(params: LocaleParams['params']): Promise<{ locale: Locale; ui: Messages }> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  return { locale, ui: await getUi(locale) };
}
