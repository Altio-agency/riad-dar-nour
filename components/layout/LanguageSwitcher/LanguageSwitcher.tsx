'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useId, useRef, useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { Link, usePathname } from '@/i18n/navigation';
import { localeNames } from '@/i18n/routing';
import { useDismiss } from '@/lib/hooks';
import { cn } from '@/lib/utils';
import { locales, type Locale } from '@/types';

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
        <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
          {locales.map((l) => (
            <li key={l}>
              <Link
                href={pathname}
                locale={l}
                lang={l}
                aria-current={l === locale ? 'true' : undefined}
                className={cn(
                  'link-underline inline-flex min-h-11 items-center transition-opacity',
                  l === locale ? 'opacity-100' : 'opacity-80 hover:opacity-100',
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
    <div ref={ref} className={cn('relative', className)}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={`${id}-list`}
        className="flex h-11 items-center gap-1.5 rounded-full px-3 text-sm font-medium uppercase tracking-wider transition-colors hover:bg-tint"
      >
        <Icon name="globe" size={18} />
        <span className="sr-only">
          {label}: {localeNames[locale]}
        </span>
        {locale}
      </button>
      <AnimatePresence>
        {open ? (
          <motion.ul
            id={`${id}-list`}
            initial={{ opacity: 0, y: placement === 'top' ? 6 : -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: placement === 'top' ? 6 : -6 }}
            transition={{ duration: 0.25 }}
            className={cn(
              'absolute end-0 z-50 min-w-[11rem] overflow-hidden rounded-lg border border-line bg-surface py-2 text-ink shadow-xl',
              placement === 'top' ? 'bottom-full mb-2' : 'top-full mt-2',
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
                  className={cn(
                    'flex items-center justify-between gap-4 min-h-11 px-4 py-2.5 text-sm transition-colors hover:bg-ink/5',
                    l === locale && 'font-medium text-accent-text',
                  )}
                >
                  {localeNames[l]}
                  {l === locale ? <Icon name="check" size={16} /> : null}
                </Link>
              </li>
            ))}
          </motion.ul>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
