'use client';

import dynamic from 'next/dynamic';
import { useCallback, useState } from 'react';
import { CurrencySwitcher } from '@/components/layout/CurrencySwitcher';
import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher';
import type { MobileMenuLabels } from '@/components/layout/MobileMenu';
import { ThemeToggle } from '@/components/layout/ThemeToggle';
import { useBooking } from '@/components/providers/BookingProvider';
import { Logo, type LogoProps } from '@/components/shared/Logo';
import { Icon } from '@/components/ui/Icon';
import { Link, usePathname } from '@/i18n/navigation';
import { useHiddenOnScroll, useScrolled } from '@/lib/hooks';
import { cn } from '@/lib/utils';
import type { Locale, NavItem, SocialLink } from '@/types';
import styles from './Navbar.module.scss';

const MobileMenu = dynamic(() => import('@/components/layout/MobileMenu').then((file) => file.MobileMenu), {
  ssr: false,
});

export interface NavbarLabels extends MobileMenuLabels {
  openMenu: string;
  skipToContent: string;
  homeLink: string;
}

export interface NavbarProps {
  /** Links shown inline on large screens. */
  links?: NavItem[];
  /** Full list shown in the MobileMenu overlay (defaults to `links`). */
  menuLinks?: NavItem[];
  locale?: Locale;
  logo?: LogoProps;
  labels?: NavbarLabels;
  social?: SocialLink[];
  contact?: { phone: string; email: string };
}

const defaultLabels: NavbarLabels = {
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  mainNav: 'Main navigation',
  skipToContent: 'Skip to content',
  homeLink: 'Back to the home page',
  bookNow: 'Book now',
  language: 'Language',
  currency: 'Currency',
  toLight: 'Switch to daylight mode',
  toEvening: 'Switch to evening mode',
  daylight: 'Daylight',
  evening: 'Evening',
};

/**
 * Transparent over the hero, solid once the page scrolls. Hides while scrolling down and returns on the way up.
 */
export function Navbar({
  links = [],
  menuLinks,
  locale = 'en',
  logo,
  labels = defaultLabels,
  social = [],
  contact,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuWanted, setMenuWanted] = useState(false);
  const solid = useScrolled(40);
  const hidden = useHiddenOnScroll();
  const pathname = usePathname();
  const { open: openBooking } = useBooking();

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <>
      <a href="#main" className={styles.navbarSkipLink}>
        {labels.skipToContent}
      </a>

      <header
        className={cn(
          styles.navbarHeader,
          hidden && !menuOpen && styles.navbarHeaderIsHidden,
          solid ? styles.navbarHeaderIsSolid : styles.navbarHeaderIsClear,
        )}
      >
        <div className={styles.navbarInner}>
          <Logo {...logo} label={labels.homeLink} size="sm" className={styles.navbarLogo} />

          <nav aria-label={labels.mainNav} className={styles.navbarNav}>
            <ul className={styles.navbarList}>
              {links.map((link) => {
                const active = link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? 'page' : undefined}
                      className={cn(styles.navbarLink, active ? styles.navbarLinkIsActive : styles.navbarLinkIsIdle)}
                    >
                      {link.label}
                      {active ? <span className={styles.navbarLinkLine} /> : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className={styles.navbarActions}>
            <div className={styles.navbarSwitchers}>
              <LanguageSwitcher locale={locale} label={labels.language} />
              <CurrencySwitcher locale={locale} label={labels.currency} />
              <ThemeToggle labels={labels} />
            </div>
            <button
              type="button"
              onClick={() => openBooking()}
              className={cn(
                styles.navbarBookButton,
                solid ? styles.navbarBookButtonIsSolid : styles.navbarBookButtonIsClear,
              )}
            >
              {labels.bookNow}
            </button>
            <button
              type="button"
              onClick={() => {
                setMenuWanted(true);
                setMenuOpen(true);
              }}
              aria-label={labels.openMenu}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className={styles.navbarMenuButton}
            >
              <Icon name="menu" size={24} />
            </button>
          </div>
        </div>
      </header>

      {menuWanted ? (
        <MobileMenu
          open={menuOpen}
          onClose={closeMenu}
          links={menuLinks ?? links}
          locale={locale}
          labels={labels}
          social={social}
          contact={contact}
          onBook={() => openBooking()}
        />
      ) : null}
    </>
  );
}
