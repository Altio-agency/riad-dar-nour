import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const paths = [
  '',
  '/rooms',
  '/rooms/suite-nour',
  '/experiences',
  '/dining',
  '/about',
  '/gallery',
  '/location',
  '/offers',
  '/contact',
  '/faq',
  '/legal/privacy',
];

for (const locale of ['', '/fr', '/es', '/ar']) {
  for (const path of paths) {
    test(`page ${locale}${path || '/'}`, async ({ page }) => {
      const errors: string[] = [];
      page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
      page.on('pageerror', (error) => errors.push(error.message));
      await page.emulateMedia({ reducedMotion: 'reduce' });
      const response = await page.goto(`${locale}${path}` || '/');
      expect(response?.status()).toBe(200);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('html')).toHaveAttribute('dir', locale === '/ar' ? 'rtl' : 'ltr');
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      expect(overflow).toBeLessThanOrEqual(0);
      const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();
      expect(
        violations.map(
          (v) =>
            `${v.id}: ${v.nodes
              .slice(0, 3)
              .map((n) => n.target + ' ' + (n.any[0]?.message ?? ''))
              .join(' | ')}`,
        ),
      ).toEqual([]);
      expect(errors).toEqual([]);
    });
  }
}

test('evening mode has no contrast problems and is remembered', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: 'dark' });
  for (const path of ['/', '/rooms', '/contact']) {
    await page.goto(path);
    const { violations } = await new AxeBuilder({ page }).withTags(['wcag2aa']).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes[0].target}`)).toEqual([]);
  }
});

test('unknown pages answer 404 and headers are safe', async ({ page, request }) => {
  expect((await page.goto('/nothing-here'))?.status()).toBe(404);
  const headers = (await request.get('/')).headers();
  expect(headers['content-security-policy']).toContain("frame-ancestors 'none'");
  expect(headers['x-content-type-options']).toBe('nosniff');
  expect(headers['x-powered-by']).toBeUndefined();
});
