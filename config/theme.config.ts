/**
 * Theme tokens — the single source of truth for colour, type and shape.
 *
 * Colours are written as hex and turned into CSS variables at runtime
 * (see lib/theme.ts), so Tailwind classes such as `bg-canvas` or
 * `text-accent-text` automatically switch between daylight and evening mode.
 *
 * Semantic tokens (canvas, surface, ink, accent…) are what components use.
 * Brand tokens (sand, terracotta, indigo, olive, brass) are kept constant in
 * both modes for decorative details.
 */

export const themeConfig = {
  colors: {
    light: {
      // Brand palette
      sand: '#F4EDE3',
      terracotta: '#B5562F',
      indigo: '#1F2A44',
      olive: '#5E6646',
      brass: '#B8925A',
      // Semantic tokens
      canvas: '#F4EDE3', // page background (lime plaster)
      surface: '#FBF7F1', // cards, panels
      'surface-alt': '#EBE1D3', // alternate section background
      ink: '#1F2A44', // primary text
      'ink-soft': '#4E556B', // secondary text (AA on canvas)
      line: '#D8CAB5', // hairlines and borders
      'field-line': '#8A7C64', // form field borders (3:1 on surface and canvas)
      accent: '#B5562F', // primary action fill
      'accent-text': '#9A4425', // accent used as text (AA on canvas)
      'on-accent': '#FFFFFF', // text on accent fill
      glow: '#E9B872', // warm lamp glow
      overlay: '#141B2E', // image scrims
    },
    evening: {
      sand: '#F4EDE3',
      terracotta: '#C8673E',
      indigo: '#1F2A44',
      olive: '#8C9468',
      brass: '#B8925A',
      canvas: '#171F35',
      surface: '#1F2A44',
      'surface-alt': '#243150',
      ink: '#F4EDE3',
      'ink-soft': '#C8C0B2',
      line: '#36425F',
      'field-line': '#8590AB',
      accent: '#B8925A',
      'accent-text': '#D9B783',
      'on-accent': '#141B2E',
      glow: '#F2C58A',
      overlay: '#0D1324',
    },
  },

  /**
   * Font families. The actual font files are loaded with next/font in
   * lib/fonts.ts — change the imports there when you change these names.
   */
  fonts: {
    heading: 'Cormorant Garamond',
    body: 'DM Sans',
    arabic: 'IBM Plex Sans Arabic',
    headingFallback: ['Georgia', 'Times New Roman', 'serif'],
    bodyFallback: ['system-ui', 'Segoe UI', 'Helvetica', 'Arial', 'sans-serif'],
  },

  radius: {
    sm: '0.375rem',
    md: '0.75rem',
    lg: '1.25rem',
    xl: '2rem',
    arch: '9999px 9999px 0 0',
  },

  layout: {
    maxWidth: '84rem',
  },

  texture: {
    /** Opacity of the lime-plaster grain overlay (0–1). */
    grain: 0.07,
    /** Default opacity of zellige line patterns (0.03–0.08 recommended). */
    pattern: 0.05,
  },
} as const;

export type ThemeConfig = typeof themeConfig;
export type ColorToken = keyof ThemeConfig['colors']['light'];
export type ThemeMode = keyof ThemeConfig['colors'];
