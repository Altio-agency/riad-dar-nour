import { Cormorant_Garamond, DM_Sans, IBM_Plex_Sans_Arabic } from 'next/font/google';

/**
 * Font loaders. Swap these imports to change the typography; the CSS
 * variables (--font-heading-face etc.) are wired into Tailwind via
 * globals.css and tailwind.config.ts.
 */
export const headingFont = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-heading-face',
  display: 'swap',
});

export const bodyFont = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-body-face',
  display: 'swap',
});

export const arabicFont = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-arabic-face',
  display: 'swap',
});

export const fontVariables = [headingFont.variable, bodyFont.variable, arabicFont.variable].join(' ');
