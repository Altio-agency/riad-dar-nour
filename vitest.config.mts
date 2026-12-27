import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: { alias: { '@': fileURLToPath(new URL('.', import.meta.url)) } },
  test: {
    include: ['tests/unit/**/*.test.ts', 'tests/api/**/*.test.ts'],
    coverage: {
      include: ['lib/{utils,currency,a11y,seo,theme}.ts', 'lib/validation/**', 'server/**'],
      thresholds: { lines: 80, functions: 80 },
    },
  },
});
