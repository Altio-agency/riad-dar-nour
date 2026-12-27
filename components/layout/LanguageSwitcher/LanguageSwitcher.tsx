'use client';

import { useCallback, useId, useRef, useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { Link, usePathname } from '@/i18n/navigation';
import { localeNames } from '@/i18n/routing';
import { useDismiss } from '@/lib/hooks';
import { cn } from '@/lib/utils';
import { locales, type Locale } from '@/types';
import styles from './LanguageSwitcher.module.scss';

export interface LanguageSwitcherProps {
  locale?: Locale;
  label?: string;
  /** 'dropdown' for the navbar, 'list' for menus and the footer. */
  variant?: 'dropdown' | 'list';
  /** Open the dropdown upwards. */
  placement?: 'bottom' | 'top';
  className?: string;
}

/** Real links to each translation of the current page (crawlable, hreflang-friendly). */
export function LanguageSwitcher({
  locale = 'en',
  label = 'Language',
  variant = 'dropdown',
  placement = 'bottom',
  className,
}: LanguageSwitcherProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useDismiss(ref, close, open);
  const id = useId();

  if (variant === 'list') {
    return (
      <nav aria-label={label} className={className}>
        <ul className={styles.languageSwitcherList}>
          {locales.map((l) => (
            <li key={l}>
              <Link
                href={pathname}
                locale={l}
                lang={l}
                aria-current={l === locale ? 'true' : undefined}
                className={cn(
                  styles.languageSwitcherLink,
                  l === locale ? styles.languageSwitcherLinkIsActive : styles.languageSwitcherLinkIsIdle,
                )}
              >
                {localeNames[l]}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    );
  }

  return (
    <div ref={ref} className={cn(styles.languageSwitcher, className)}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={`${id}-list`}
        className={styles.languageSwitcherTrigger}
      >
        <Icon name="globe" size={18} />
        <span className={styles.languageSwitcherHiddenLabel}>
          {label}: {localeNames[locale]}
        </span>
        {locale}
      </button>
      {open ? (
        <ul
          id={`${id}-list`}
          className={cn(
            styles.languageSwitcherMenu,
            placement === 'top' ? styles.languageSwitcherMenuIsAbove : styles.languageSwitcherMenuIsBelow,
          )}
        >
          {locales.map((l) => (
            <li key={l}>
              <Link
                href={pathname}
                locale={l}
                lang={l}
                onClick={close}
                aria-current={l === locale ? 'true' : undefined}
                className={cn(styles.languageSwitcherItem, l === locale && styles.languageSwitcherItemIsActive)}
              >
                {localeNames[l]}
                {l === locale ? <Icon name="check" size={16} /> : null}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
