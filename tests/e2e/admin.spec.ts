import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

async function expectAccessible(page: Page) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
    .analyze();
  expect(violations.map((item) => `${item.id}: ${item.nodes[0].html}`)).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
}

test('the owner signs in, answers an enquiry and changes a price', async ({ page, baseURL }, info) => {
  const guest = `Guest ${info.project.name}`;
  const sent = await page.request.post('/api/enquiries', {
    headers: { Origin: baseURL! },
    data: {
      name: guest,
      email: 'guest@example.com',
      phone: '',
      message: 'Hello',
      checkIn: '2099-04-10',
      checkOut: '2099-04-12',
      adults: 2,
      children: 0,
      locale: 'fr',
      website: '',
      filledInSeconds: 20,
    },
  });
  expect(sent.status()).toBe(200);

  await page.goto('/admin');
  await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();
  await expectAccessible(page);
  await page.getByLabel('Email').fill(`${info.project.name}@example.com`);
  await page.getByLabel('Password').fill('wrong');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page.getByRole('status')).toHaveText('Email, password or code is wrong.');
  await page.getByLabel('Password').fill('first-test-passphrase');
  await page.getByRole('button', { name: 'Sign in' }).click();

  await page.getByLabel('Current password').fill('first-test-passphrase');
  await page.getByLabel('New password, at least').fill('second-test-passphrase');
  await page.getByLabel('New password again').fill('second-test-passphrase');
  await page.getByRole('button', { name: 'Save password' }).click();

  const card = page.getByRole('listitem').filter({ hasText: guest });
  await expect(card).toBeVisible();
  await expectAccessible(page);
  await card.getByLabel('Status').selectOption('answered');
  await expect(card).toHaveCount(0);

  await page.getByRole('button', { name: 'Rooms and offers' }).click();
  await page.getByLabel('Price per night').first().fill('333');
  await page.getByRole('button', { name: /^Save/ }).first().click();
  await expect(page.getByRole('status')).toContainText('Saved');
  await expectAccessible(page);

  for (const name of ['Team', 'History', 'My account']) {
    await page.getByRole('button', { name, exact: true }).click();
    await expect(page.getByRole('heading', { name, level: 1 })).toBeVisible();
    await page.waitForLoadState('networkidle');
    await expectAccessible(page);
  }

  await page.getByRole('button', { name: 'Sign out' }).click();
  await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();
});
