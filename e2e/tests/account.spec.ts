import { expect, test } from '@playwright/test';
import { expectAccessible, registerNewUser } from './support';

test.describe('account', () => {
  test('profile updates the name and rejects a wrong current password', async ({ page }) => {
    await registerNewUser(page);
    await page.goto('/profile');
    await expectAccessible(page);

    await page.getByLabel('First name').fill('Amazing');
    await page.getByRole('button', { name: 'Save profile' }).click();
    await expect(page.getByText('Profile updated')).toBeVisible();
    await expect(page.getByRole('link', { name: /^AH/ })).toBeVisible();

    await page.getByLabel('Current password').fill('not-my-password');
    await page.getByLabel('New password').fill('another-password-456');
    await page.getByRole('button', { name: 'Change password' }).click();
    await expect(page.getByText('Current password is incorrect')).toBeVisible();
  });

  test('signing out ends the session', async ({ page }) => {
    await registerNewUser(page);
    await page.getByRole('button', { name: 'Sign out' }).click();
    await expect(page.getByRole('link', { name: 'Sign in' })).toBeVisible();

    await page.goto('/profile');
    await expect(page).toHaveURL(/\/login\?next=%2Fprofile$/);
  });
});
