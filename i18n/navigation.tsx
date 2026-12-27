'use client';

import NextLink from 'next/link';
import { useParams, usePathname as useNextPathname } from 'next/navigation';
import type { ComponentProps, MouseEvent } from 'react';
import { isLocale, localePath } from '@/lib/utils';
import type { Locale } from '@/types';

/** Language of the current page, from its address. */
function useLocale(): Locale {
  const locale = useParams()?.locale;
  return typeof locale === 'string' && isLocale(locale) ? locale : 'en';
}

export interface LinkProps extends Omit<ComponentProps<typeof NextLink>, 'href'> {
  /** Path without the language, such as "/rooms". */
  href: string;
  /** Opens the page in another language and remembers the choice. */
  locale?: Locale;
}

/** next/link that adds the language prefix. */
export function Link({ href, locale, ...rest }: LinkProps) {
  const current = useLocale();
  if (!locale) return <NextLink href={localePath(current, href)} {...rest} />;
  return <LanguageLink {...rest} href={href} locale={locale} />;
}

/**
 * Changes the language with a full page load. proxy.ts reads the cookie;
 * without it, "/" would go back to the language of the browser.
 */
function LanguageLink({ href, locale, onClick, children, className, lang, 'aria-current': current }: LinkProps) {
  const remember = (event: MouseEvent<HTMLAnchorElement>) => {
    document.cookie = `NEXT_LOCALE=${locale}; path=/; max-age=31536000; samesite=lax`;
    onClick?.(event);
  };
  return (
    <a
      href={localePath(locale ?? 'en', href)}
      onClick={remember}
      className={className}
      lang={lang}
      aria-current={current}
    >
      {children}
    </a>
  );
}

/** Current path without the language prefix. */
export function usePathname(): string {
  const path = useNextPathname() ?? '/';
  const locale = useLocale();
  const prefix = `/${locale}`;
  if (path === prefix) return '/';
  return path.startsWith(`${prefix}/`) ? path.slice(prefix.length) : path;
}
