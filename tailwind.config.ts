import type { Config } from 'tailwindcss';
import { themeConfig } from './config/theme.config';

const colorTokens = Object.keys(themeConfig.colors.light);

/** Each colour reads an RGB-triplet CSS variable so opacity modifiers work (e.g. bg-ink/10). */
const colors = Object.fromEntries(
  colorTokens.map((name) => [name, `rgb(var(--color-${name}) / <alpha-value>)`]),
);

const config: Config = {
  darkMode: 'class',
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors,
      fontFamily: {
        heading: ['var(--font-heading)', ...themeConfig.fonts.headingFallback],
        body: ['var(--font-body)', ...themeConfig.fonts.bodyFallback],
        arabic: ['var(--font-arabic)', ...themeConfig.fonts.bodyFallback],
      },
      borderRadius: {
        sm: themeConfig.radius.sm,
        md: themeConfig.radius.md,
        lg: themeConfig.radius.lg,
        xl: themeConfig.radius.xl,
        arch: themeConfig.radius.arch,
      },
      maxWidth: {
        content: themeConfig.layout.maxWidth,
      },
      fontSize: {
        'display-xl': ['clamp(3rem, 8vw, 7.5rem)', { lineHeight: '0.95', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(2.5rem, 5.5vw, 5rem)', { lineHeight: '1', letterSpacing: '-0.015em' }],
        'display-md': ['clamp(2rem, 4vw, 3.5rem)', { lineHeight: '1.05', letterSpacing: '-0.01em' }],
        'display-sm': ['clamp(1.5rem, 2.5vw, 2.25rem)', { lineHeight: '1.15' }],
      },
      transitionTimingFunction: {
        calm: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      transitionDuration: {
        slow: '900ms',
      },
      keyframes: {
        drift: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) rotate(0deg)' },
          '50%': { transform: 'translate3d(2%, 1.5%, 0) rotate(1deg)' },
        },
        flicker: {
          '0%, 100%': { opacity: '0.85' },
          '45%': { opacity: '1' },
          '70%': { opacity: '0.9' },
        },
      },
      animation: {
        drift: 'drift 28s ease-in-out infinite',
        flicker: 'flicker 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
