import type { NavItem } from '@/types';
import type { NavLabels } from '@/types/labels';

/** Every page of the site. Paths are locale-agnostic; next-intl adds the prefix. */
export const routes = {
  home: '/',
  rooms: '/rooms',
  experiences: '/experiences',
  dining: '/dining',
  about: '/about',
  gallery: '/gallery',
  location: '/location',
  offers: '/offers',
  contact: '/contact',
  faq: '/faq',
} as const;

export type RouteKey = keyof typeof routes;

/** Turns a list of route keys into labelled navigation items. */
export function navItems(keys: readonly RouteKey[], labels: NavLabels): NavItem[] {
  return keys.map((key) => ({ href: routes[key], label: labels[key] }));
}
