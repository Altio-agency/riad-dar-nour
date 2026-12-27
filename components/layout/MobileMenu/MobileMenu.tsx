'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { CurrencySwitcher } from '@/components/layout/CurrencySwitcher';
import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher';
import { ThemeToggle } from '@/components/layout/ThemeToggle';
import { SocialLinks } from '@/components/shared/SocialLinks';
import { Icon } from '@/components/ui/Icon';
import { ZelligePattern } from '@/components/ui/ZelligePattern';
import { Link, usePathname } from '@/i18n/navigation';
import { useFocusTrap, useIsRtl, useLockBodyScroll } from '@/lib/hooks';
import { cn } from '@/lib/utils';
import type { Locale, NavItem, SocialLink } from '@/types';

export interface MobileMenuLabels {
  closeMenu: string;
  mainNav: string;
  bookNow: string;
  language: string;
  currency: string;
  toLight: string;
  toEvening: string;
  daylight: string;
  evening: string;
}

export interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  links?: NavItem[];
  locale?: Locale;
  labels?: MobileMenuLabels;
  social?: SocialLink[];
  contact?: { phone: string; email: string };
  onBook?: () => void;
}

const defaultLabels: MobileMenuLabels = {
  closeMenu: 'Close menu',
  mainNav: 'Main navigation',
  bookNow: 'Book now',
  language: 'Language',
  currency: 'Currency',
  toLight: 'Switch to daylight mode',
  toEvening: 'Switch to evening mode',
  daylight: 'Daylight',
  evening: 'Evening',
};

/** Full-screen menu that opens like a door swinging into the courtyard. */
export function MobileMenu({
  open,
  onClose,
  links = [],
  locale = 'en',
  labels = defaultLabels,
  social = [],
  contact,
  onBook,
}: MobileMenuProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const rtl = useIsRtl();
  const pathname = usePathname();
  useLockBodyScroll(open);
  useFocusTrap(ref, open);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const origin = rtl ? '0% 0%' : '100% 0%';

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          ref={ref}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label={labels.mainNav}
          className="fixed inset-0 z-[90] flex flex-col overflow-y-auto bg-indigo text-sand"
          initial={reduce ? { opacity: 0 } : { clipPath: `circle(0% at ${origin})` }}
          animate={reduce ? { opacity: 1 } : { clipPath: `circle(150% at ${origin})` }}
          exit={reduce ? { opacity: 0 } : { clipPath: `circle(0% at ${origin})` }}
          transition={{ duration: reduce ? 0.2 : 0.8, ease: [0.65, 0, 0.35, 1] }}
        >
          <ZelligePattern opacity={0.07} size={96} className="text-brass" fade />

          <div className="relative flex items-center justify-end px-5 py-5 sm:px-8">
            <button
              type="button"
              onClick={onClose}
              aria-label={labels.closeMenu}
              className="grid h-12 w-12 place-items-center rounded-full border border-sand/20 transition-colors hover:border-brass hover:text-brass"
            >
              <Icon name="close" size={22} />
            </button>
          </div>

          <nav aria-label={labels.mainNav} className="relative flex-1 px-6 sm:px-12">
            <ul className="space-y-1">
              {links.map((link, i) => {
                const active = link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
                return (
                  <motion.li
                    key={link.href}
                    initial={reduce ? false : { opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 + i * 0.05, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      href={link.href}
                      onClick={onClose}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'group flex items-baseline gap-4 py-1.5 font-heading text-4xl transition-colors sm:text-5xl',
                        active ? 'text-brass' : 'hover:text-brass',
                      )}
                    >
                      <span className="w-8 font-body text-xs tabular-nums text-sand/75">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      {link.label}
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
          </nav>

          <motion.div
            className="relative mt-10 space-y-6 border-t border-sand/15 px-6 py-8 pb-safe sm:px-12"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            <button
              type="button"
              onClick={() => {
                onClose();
                onBook?.();
              }}
              className="flex h-14 w-full items-center justify-center gap-3 rounded-t-[999px] rounded-b-md bg-brass text-base font-medium text-indigo transition-colors hover:bg-sand"
            >
              {labels.bookNow}
              <Icon name="arrow" size={18} />
            </button>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <LanguageSwitcher locale={locale} label={labels.language} variant="list" />
              <ThemeToggle labels={labels} showLabel />
            </div>
            <CurrencySwitcher locale={locale} label={labels.currency} variant="list" />
            <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-sand/75">
              {contact ? (
                <div className="space-y-1">
                  <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="block hover:text-brass" dir="ltr">
                    {contact.phone}
                  </a>
                  <a href={`mailto:${contact.email}`} className="block hover:text-brass">
                    {contact.email}
                  </a>
                </div>
              ) : null}
              <SocialLinks links={social} size="sm" />
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
