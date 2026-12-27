'use client';

import { useEffect, useRef } from 'react';
import { CurrencySwitcher } from '@/components/layout/CurrencySwitcher';
import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher';
import { ThemeToggle } from '@/components/layout/ThemeToggle';
import { SocialLinks } from '@/components/shared/SocialLinks';
import { Icon } from '@/components/ui/Icon';
import { ZelligePattern } from '@/components/ui/ZelligePattern';
import { Link, usePathname } from '@/i18n/navigation';
import { useFocusTrap, useLockBodyScroll, usePresence } from '@/lib/hooks';
import { cn } from '@/lib/utils';
import type { Locale, NavItem, SocialLink } from '@/types';
import styles from './MobileMenu.module.scss';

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
  const { mounted, closing } = usePresence(open, 600);
  const pathname = usePathname();
  useLockBodyScroll(open);
  useFocusTrap(ref, open);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <>
      {mounted ? (
        <div
          ref={ref}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label={labels.mainNav}
          data-closing={closing || undefined}
          inert={closing}
          className={styles.mobileMenu}
        >
          <ZelligePattern opacity={0.07} size={96} className={styles.mobileMenuPattern} fade />

          <div className={styles.mobileMenuTop}>
            <button type="button" onClick={onClose} aria-label={labels.closeMenu} className={styles.mobileMenuClose}>
              <Icon name="close" size={22} />
            </button>
          </div>

          <nav aria-label={labels.mainNav} className={styles.mobileMenuNav}>
            <ul className={styles.mobileMenuList}>
              {links.map((link, i) => {
                const active = link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
                return (
                  <li key={link.href} className={styles.mobileMenuItem} style={{ animationDelay: `${250 + i * 50}ms` }}>
                    <Link
                      href={link.href}
                      onClick={onClose}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        styles.mobileMenuLink,
                        active ? styles.mobileMenuPattern : styles.mobileMenuLinkIsIdle,
                      )}
                    >
                      <span className={styles.mobileMenuNumber}>{String(i + 1).padStart(2, '0')}</span>
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className={styles.mobileMenuBottom}>
            <button
              type="button"
              onClick={() => {
                onClose();
                onBook?.();
              }}
              className={styles.mobileMenuBookButton}
            >
              {labels.bookNow}
              <Icon name="arrow" size={18} />
            </button>
            <div className={styles.mobileMenuSwitchers}>
              <LanguageSwitcher locale={locale} label={labels.language} variant="list" />
              <ThemeToggle labels={labels} showLabel />
            </div>
            <CurrencySwitcher locale={locale} label={labels.currency} variant="list" />
            <div className={styles.mobileMenuContact}>
              {contact ? (
                <div className={styles.mobileMenuList}>
                  <a
                    href={`tel:${contact.phone.replace(/\s/g, '')}`}
                    className={styles.mobileMenuContactLink}
                    dir="ltr"
                  >
                    {contact.phone}
                  </a>
                  <a href={`mailto:${contact.email}`} className={styles.mobileMenuContactLink}>
                    {contact.email}
                  </a>
                </div>
              ) : null}
              <SocialLinks links={social} size="sm" />
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
