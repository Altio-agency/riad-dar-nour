import { expect, test } from '@playwright/test';

test.beforeEach(({ page }) => page.emulateMedia({ reducedMotion: 'reduce' }));

test('contact form explains mistakes, then never claims a demo enquiry was sent', async ({ page }) => {
  await page.goto('/contact');
  const form = page.locator('main form');
  await form.locator('button[type="submit"]').click();
  // The spam check needs a few seconds before it accepts a form.
  await page.waitForTimeout(3100);
  await form.locator('button[type="submit"]').click();
  await expect(form.getByRole('alert').first()).toBeVisible();
  await form.locator('button[aria-haspopup="dialog"]').click();
  const dialog = page.getByRole('dialog', { name: 'Select your dates' });
  await dialog.getByRole('button', { name: 'Next month' }).click();
  const days = dialog.locator('button[aria-pressed]');
  await days.nth(9).click();
  await days.nth(13).click();
  await expect(dialog).toBeHidden();
  await form.locator('input[autocomplete="name"]').fill('Test Guest');
  await form.locator('input[type="email"]').fill('guest@example.com');
  await form.locator('button[type="submit"]').click();
  await expect(page.locator('main')).toContainText(/not sent/i);
});

test('calendar works with the keyboard and Escape gives focus back', async ({ page }) => {
  await page.goto('/contact');
  const trigger = page.locator('main form button[aria-haspopup="dialog"]');
  await trigger.click();
  const dialog = page.getByRole('dialog', { name: 'Select your dates' });
  await dialog.getByRole('button', { name: 'Next month' }).click();
  await expect(dialog.locator('button[aria-pressed][tabindex="0"]:visible')).toHaveCount(1);
  await dialog.locator('button[aria-pressed][tabindex="0"]').focus();
  await page.keyboard.press('ArrowRight');
  await expect(dialog.locator('button[aria-pressed]:focus')).toHaveCount(1);
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

test('menu traps focus, closes with Escape and opens pages', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'phone menu');
  await page.goto('/');
  await page.getByRole('button', { name: 'Open menu' }).click();
  const menu = page.locator('#mobile-menu');
  await expect(menu).toBeVisible();
  await page.keyboard.press('Shift+Tab');
  expect(await menu.evaluate((el) => el.contains(document.activeElement))).toBe(true);
  await page.keyboard.press('Escape');
  await expect(menu).toBeHidden();
  await page.getByRole('button', { name: 'Open menu' }).click();
  await menu.getByRole('link', { name: /Rooms/ }).click();
  await expect(page).toHaveURL(/\/rooms$/);
  await expect(menu).toBeHidden();
});

test('booking panel opens from the header and closes', async ({ page, isMobile }) => {
  test.skip(isMobile, 'desktop header');
  await page.goto('/');
  await page.locator('header').getByRole('button', { name: 'Book now' }).click();
  const panel = page.locator('[role="dialog"][aria-modal="true"]');
  await expect(panel).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(panel).toBeHidden();
});

test('room filters work with arrow keys', async ({ page }) => {
  await page.goto('/rooms');
  const group = page.getByRole('radiogroup', { name: 'View' });
  await group.getByRole('radio').first().focus();
  await page.keyboard.press('ArrowRight');
  await expect(group.getByRole('radio').nth(1)).toHaveAttribute('aria-checked', 'true');
  await expect(group.getByRole('radio').nth(1)).toBeFocused();
});

test('theme, currency and language choices are kept', async ({ page, isMobile }) => {
  test.skip(isMobile, 'desktop header');
  await page.goto('/rooms');
  const header = page.locator('header');
  await header.getByRole('button', { name: 'Switch to evening mode' }).click();
  await header.getByRole('button', { name: /^Currency/ }).click();
  await header.getByRole('button', { name: /^USD/ }).click();
  await page.reload();
  await expect(header.getByRole('button', { name: 'Switch to daylight mode' })).toBeVisible();
  await expect(header.getByRole('button', { name: 'Currency: USD' })).toBeVisible();
  await header.getByRole('button', { name: /^Language/ }).click();
  await header.getByRole('link', { name: 'Français' }).click();
  await expect(page).toHaveURL(/\/fr\/rooms$/);
});

test('gallery viewer opens, moves and closes', async ({ page }) => {
  await page.goto('/gallery');
  await page.getByRole('button', { name: /^Open photo 1 of/ }).click();
  const viewer = page.getByRole('dialog', { name: 'Photo viewer' });
  await expect(viewer).toContainText('1 / ');
  await page.keyboard.press('ArrowRight');
  await expect(viewer).toContainText('2 / ');
  await page.keyboard.press('Escape');
  await expect(viewer).toBeHidden();
});

test('questions open and close', async ({ page }) => {
  await page.goto('/faq');
  const question = page.locator('main h3 button, main h2 button').last();
  await question.click();
  await expect(question).toHaveAttribute('aria-expanded', 'true');
  await question.click();
  await expect(question).toHaveAttribute('aria-expanded', 'false');
});

test('the main text is visible without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/');
  const hidden = await page.locator('[style*="opacity:0"], [style*="opacity: 0"]').count();
  expect(hidden).toBe(0);
  await context.close();
});
