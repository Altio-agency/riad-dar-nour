import type { SVGProps } from 'react';
import type { IconName } from '@/types';
import { cn } from '@/lib/utils';
import styles from './Icon.module.scss';

/** Hand-drawn 24px line icons (stroke-based, inherit currentColor). */
const paths: Record<IconName, string> = {
  arrow: 'M4 12h15M13 6l6 6-6 6',
  arrowLeft: 'M20 12H5M11 6l-6 6 6 6',
  chevronDown: 'M6 9l6 6 6-6',
  chevronLeft: 'M15 6l-6 6 6 6',
  chevronRight: 'M9 6l6 6-6 6',
  close: 'M6 6l12 12M18 6L6 18',
  menu: 'M4 8h16M4 16h11',
  calendar: 'M4 7a2 2 0 012-2h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V7zM4 10h16M8 3v4M16 3v4',
  users: 'M9 11a4 4 0 100-8 4 4 0 000 8zM2 21v-1a6 6 0 0112 0v1M16 3.5a4 4 0 010 7.5M22 21v-1a6 6 0 00-4-5.6',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  star: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3z',
  sun: 'M12 16a4 4 0 100-8 4 4 0 000 8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
  moon: 'M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z',
  globe:
    'M12 21a9 9 0 100-18 9 9 0 000 18zM3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z',
  mapPin: 'M12 21s-7-6.1-7-11.5a7 7 0 0114 0C19 14.9 12 21 12 21zM12 12a2.5 2.5 0 100-5 2.5 2.5 0 000 5z',
  phone: 'M5 4h3.5l1.5 4.5-2 1.5a11 11 0 006 6l1.5-2L20 15.5V19a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z',
  mail: 'M3 6.5A1.5 1.5 0 014.5 5h15A1.5 1.5 0 0121 6.5v11a1.5 1.5 0 01-1.5 1.5h-15A1.5 1.5 0 013 17.5v-11zM3.5 6l8.5 7 8.5-7',
  whatsapp:
    'M12 3a9 9 0 00-7.8 13.5L3 21l4.6-1.2A9 9 0 1012 3zM8.5 7.5c.3-.3.7-.3 1 0l1.2 2c.2.3.1.7-.1 1l-.6.6a6 6 0 003 3l.6-.6c.3-.3.7-.3 1-.1l2 1.2c.3.2.3.7 0 1l-.7.7c-.7.7-1.8.8-2.7.3a12 12 0 01-4.6-4.6c-.5-.9-.4-2 .3-2.7l.6-.8z',
  instagram:
    'M4 8a4 4 0 014-4h8a4 4 0 014 4v8a4 4 0 01-4 4H8a4 4 0 01-4-4V8zM12 15.5a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM17 7h.01',
  facebook: 'M14 8h3V4h-3a4 4 0 00-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z',
  tiktok: 'M14 3v11.5a3.5 3.5 0 11-3.5-3.5M14 3c.5 2.5 2.3 4.3 5 4.5',
  pinterest:
    'M12 21a9 9 0 100-18 9 9 0 000 18zM10.5 13.5L9 21M9.5 14.5c.6.6 1.5 1 2.5 1 2.8 0 4.5-2.3 4.5-5S14.4 6 12 6 7.5 8 7.5 10.3c0 .9.3 1.7.8 2.2',
  youtube:
    'M3 8.5A3.5 3.5 0 016.5 5h11A3.5 3.5 0 0121 8.5v7a3.5 3.5 0 01-3.5 3.5h-11A3.5 3.5 0 013 15.5v-7zM10 9l5 3-5 3V9z',
  tripadvisor:
    'M7 15a3 3 0 100-6 3 3 0 000 6zM17 15a3 3 0 100-6 3 3 0 000 6zM2 9h3M19 9h3M5 9a10 10 0 0114 0M10 15l2 3 2-3',
  bed: 'M3 18V7M3 13h18v5M21 13v-2a3 3 0 00-3-3h-7v5M7 11.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z',
  ruler: 'M3 16.5L16.5 3 21 7.5 7.5 21 3 16.5zM7 12.5l2 2M10 9.5l2 2M13 6.5l2 2',
  eye: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 15a3 3 0 100-6 3 3 0 000 6z',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  tea: 'M5 10h11v4a5 5 0 01-5 5h-1a5 5 0 01-5-5v-4zM16 11h1.5a2.5 2.5 0 010 5H16M8 3c0 1.5 1 1.5 1 3M12 3c0 1.5 1 1.5 1 3M4 21h14',
  clock: 'M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2',
  leaf: 'M5 19c0-8 5-14 15-14 0 10-6 15-14 15M5 19l8-8',
  key: 'M14 10a4 4 0 10-3.5 4L4 20.5V22h3l.5-2h2v-2h2l1.5-1.5',
  gift: 'M4 11h16v10H4V11zM3 7h18v4H3V7zM12 7v14M12 7S10.5 3 8 3a2 2 0 000 4h4zM12 7s1.5-4 4-4a2 2 0 010 4h-4z',
  wifi: 'M2 9a15 15 0 0120 0M5.5 12.5a10 10 0 0113 0M9 16a5 5 0 016 0M12 19.5h.01',
  snowflake: 'M12 2v20M4.9 7l14.2 10M4.9 17L19.1 7M9.5 4L12 6.5 14.5 4M9.5 20l2.5-2.5 2.5 2.5',
  flame:
    'M12 21c3.9 0 7-2.7 7-6.5 0-4-3-6-4-10-2 1.5-3 3.5-3 5.5-1-.5-2-1.8-2.3-3C7.5 8.5 5 11 5 14.5 5 18.3 8.1 21 12 21z',
  bath: 'M3 12h18v2a5 5 0 01-5 5H8a5 5 0 01-5-5v-2zM6 12V5.5A2.5 2.5 0 018.5 3c1.2 0 2.2.8 2.4 2M7 19l-1 2M17 19l1 2',
  shower: 'M4 4h5a6 6 0 016 6M9 12l-1 1M12 13l-1 2M15 13l-.5 2M18 12l.5 1M8 16l-1 2M12 17l-.5 2M16 16l.5 2M11 10h8',
  terrace: 'M3 21h18M5 21V11M19 21V11M2 11l10-7 10 7M9 21v-5h6v5',
  fridge: 'M6 3h12v18H6V3zM6 10h12M9 6v2M9 13v3',
  lock: 'M5 11h14v10H5V11zM8 11V7a4 4 0 018 0v4M12 15v2',
  wind: 'M3 8h10a3 3 0 10-3-3M3 12h15a3 3 0 11-3 3M3 16h7',
  robe: 'M8 3l4 4 4-4 4 3-2 5h-2v10H8V11H6L4 6l4-3zM12 7v14',
  desk: 'M3 9h18M5 9v12M19 9v12M14 9v6h5M8 9V5h4v4',
  sofa: 'M4 11V8a2 2 0 012-2h12a2 2 0 012 2v3M2 13a2 2 0 014 0v2h12v-2a2 2 0 014 0v5H2v-5zM5 18v2M19 18v2',
  expand: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5',
  compass: 'M12 21a9 9 0 100-18 9 9 0 000 18zM15.5 8.5l-2 5-5 2 2-5 5-2z',
  utensils: 'M7 3v8M5 3v5a2 2 0 004 0V3M7 11v10M17 21V3c-2 0-3.5 2.5-3.5 6s1.5 4 3.5 4',
  sparkle:
    'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z',
};

/** Icons that point in a reading direction and should mirror in RTL. */
const directional: IconName[] = ['arrow', 'arrowLeft', 'chevronLeft', 'chevronRight'];

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'name'> {
  name: IconName;
  size?: number;
  /** Accessible label. When omitted the icon is decorative (aria-hidden). */
  title?: string;
  /** Mirror directional icons in right-to-left layouts (default true). */
  flipInRtl?: boolean;
  strokeWidth?: number;
}

export function Icon({
  name = 'sparkle',
  size = 20,
  title,
  flipInRtl = true,
  strokeWidth = 1.5,
  className,
  ...rest
}: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      focusable="false"
      className={cn(styles.icon, flipInRtl && directional.includes(name) && styles.iconIsDirectional, className)}
      {...rest}
    >
      {title ? <title>{title}</title> : null}
      <path d={paths[name]} />
    </svg>
  );
}
