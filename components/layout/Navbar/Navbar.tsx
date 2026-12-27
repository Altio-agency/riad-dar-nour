'use client';

import { motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { useCallback, useEffect, useState } from 'react';
import { CurrencySwitcher } from '@/components/layout/CurrencySwitcher';
import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher';
import { MobileMenu, type MobileMenuLabels } from '@/components/layout/MobileMenu';
import { ThemeToggle } from '@/components/layout/ThemeToggle';
import { useBooking } from '@/components/providers/BookingProvider';
import { Logo, type LogoProps } from '@/components/shared/Logo';
import { Icon } from '@/components/ui/Icon';
import { Link, usePathname } from '@/i18n/navigation';
import { cn } from '@/lib/utils';
import type { Locale, NavItem, SocialLink } from '@/types';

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
 * Transparent over the hero, solid once the page scrolls (or when the page
 * has no hero). Hides while scrolling down and returns on the way up.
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
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [hasHero, setHasHero] = useState(true);
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const reduce = useReducedMotion();
  const { open: openBooking } = useBooking();

  useEffect(() => {
    setHasHero(!!document.querySelector('[data-hero]'));
    setMenuOpen(false);
  }, [pathname]);

  useMotionValueEvent(scrollY, 'change', (y) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(!reduce && y > 480 && y > previous + 4);
    if (y < previous - 4) setHidden(false);
  });

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const solid = scrolled || !hasHero;

  return (
    <>
      <a
        href="#main"
        className="fixed start-4 top-4 z-[110] -translate-y-24 rounded-full bg-accent px-5 py-3 text-sm font-medium text-on-accent transition-transform focus:translate-y-0"
      >
        {labels.skipToContent}
      </a>

      <motion.header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-[background-color,color,box-shadow,backdrop-filter] duration-500 ease-calm',
          solid
            ? 'bg-canvas/90 text-ink shadow-[0_1px_0_rgb(var(--color-line))] backdrop-blur-md'
            : 'bg-gradient-to-b from-overlay/50 to-transparent text-sand',
        )}
        animate={{ y: hidden && !menuOpen ? '-100%' : '0%' }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="mx-auto flex h-20 max-w-[110rem] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
          <Logo {...logo} label={labels.homeLink} size="sm" className="shrink-0" />

          <nav aria-label={labels.mainNav} className="hidden xl:block">
            <ul className="flex items-center gap-1">
              {links.map((link) => {
                const active = link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'relative rounded-full px-3.5 py-2 text-[0.92rem] transition-opacity duration-300',
                        active ? 'opacity-100' : 'opacity-80 hover:opacity-100',
                      )}
                    >
                      {link.label}
                      {active ? (
                        <motion.span
                          layoutId="nav-active"
                          className="absolute inset-x-3.5 -bottom-0.5 h-px bg-current"
                          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        />
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <div className="hidden items-center md:flex">
              <LanguageSwitcher locale={locale} label={labels.language} />
              <CurrencySwitcher locale={locale} label={labels.currency} />
              <ThemeToggle labels={labels} />
            </div>
            <button
              type="button"
              onClick={() => openBooking()}
              className={cn(
                'hidden h-11 items-center gap-2 rounded-t-[999px] rounded-b-md px-6 pt-0.5 text-sm font-medium transition-colors duration-300 sm:inline-flex',
                solid ? 'bg-accent text-on-accent hover:bg-accent/90' : 'bg-sand text-indigo hover:bg-white',
              )}
            >
              {labels.bookNow}
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={labels.openMenu}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="grid h-11 w-11 place-items-center rounded-full transition-colors hover:bg-tint xl:hidden"
            >
              <Icon name="menu" size={24} />
            </button>
          </div>
        </div>
      </motion.header>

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
    </>
  );
}
