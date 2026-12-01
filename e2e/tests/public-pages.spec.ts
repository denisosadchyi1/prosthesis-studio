import { expect, test } from '@playwright/test';
import { expectAccessible } from './support';

test.describe('public pages', () => {
  test('landing page introduces the studio and is accessible', async ({ page, isMobile }) => {
    await page.goto('/');

    await expect(
      page.getByRole('heading', { name: 'Design a prosthesis that feels like yours.' }),
    ).toBeVisible();
    // Phones get a still image instead of downloading three.js for the hero.
    if (isMobile) {
      await expect(page.getByRole('img', { name: /Myoelectric hand prosthesis/ })).toBeVisible();
      await expect(page.locator('canvas')).toHaveCount(0);
    } else {
      // three.js is a lazily loaded chunk; the poster stands in until it arrives.
      await expect(page.locator('canvas')).toBeVisible({ timeout: 20_000 });
    }

    await expectAccessible(page);
  });

  test('sign-in and sign-up forms are accessible', async ({ page }) => {
    await page.goto('/login');
    await page.getByRole('button', { name: 'Sign in' }).click();
    await expect(page.getByText('Enter a valid email address')).toBeVisible();
    await expectAccessible(page);

    await page.goto('/register');
    await expectAccessible(page);
  });

  test('protected pages redirect to sign-in and come back afterwards', async ({ page }) => {
    await page.goto('/designs');
    await expect(page).toHaveURL(/\/login\?next=%2Fdesigns$/);
  });

  test('unknown routes show a not-found page', async ({ page }) => {
    await page.goto('/no-such-page');
    await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
  });
});
