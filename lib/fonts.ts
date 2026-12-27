import { Cormorant_Garamond, DM_Sans, IBM_Plex_Sans_Arabic } from 'next/font/google';

/**
 * Font loaders. Swap these imports to change the typography; the CSS
 * variables (--font-heading-face etc.) are used by the font() helper in
 * styles/abstracts/_functions.scss.
 */
export const headingFont = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-heading-face',
  display: 'swap',
});

/** Quotes and signatures, never at the top of a page, so not preloaded. */
export const headingItalicFont = Cormorant_Garamond({
  subsets: ['latin'],
  style: 'italic',
  variable: '--font-heading-italic-face',
  display: 'swap',
  preload: false,
});

export const bodyFont = DM_Sans({
  subsets: ['latin'],
  variable: '--font-body-face',
  display: 'swap',
});

/** Only Arabic pages use it, so other pages do not preload it. */
export const arabicFont = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['400', '500', '600'],
  variable: '--font-arabic-face',
  display: 'swap',
  preload: false,
});

export const fontVariables = [headingFont, headingItalicFont, bodyFont, arabicFont]
  .map((font) => font.variable)
  .join(' ');
