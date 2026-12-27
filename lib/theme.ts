import { themeConfig, type ThemeMode } from '@/config/theme.config';

export const THEME_STORAGE_KEY = 'courtyard-theme';

function hexToRgb(hex: string): string {
  const value = hex.replace('#', '');
  const full =
    value.length === 3
      ? value
          .split('')
          .map((c) => c + c)
          .join('')
      : value;
  const n = parseInt(full, 16);
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
}

function varsFor(mode: ThemeMode): string {
  return Object.entries(themeConfig.colors[mode])
    .map(([name, hex]) => `--color-${name}:${hexToRgb(hex)};`)
    .join('');
}

/** CSS custom properties generated from theme.config.ts. */
export function buildThemeCss(): string {
  return [
    `:root{${varsFor('light')}--grain-opacity:${themeConfig.texture.grain};--pattern-opacity:${themeConfig.texture.pattern};color-scheme:light;}`,
    `.dark{${varsFor('evening')}color-scheme:dark;}`,
  ].join('');
}

/**
 * Runs before paint to apply the saved or preferred theme and avoid a flash.
 * Evening mode follows the OS preference until the guest picks one.
 */
export const themeInitScript = `(function(){try{var s=localStorage.getItem('${THEME_STORAGE_KEY}');var d=s?s==='evening':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark');}catch(e){}})();`;
