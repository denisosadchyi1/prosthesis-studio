import { expect, test } from '@playwright/test';
import { expectAccessible, registerNewUser } from './support';

test.describe('designing and saving', () => {
  test('a guest configures a part, signs up and keeps the draft', async ({ page }) => {
    await page.goto('/studio/transfemoral-leg');
    await expect(page.getByText(/Loading model/)).toBeHidden({ timeout: 20_000 });

    await page.getByRole('button', { name: /^Socket/ }).click();
    await page.getByRole('radio', { name: 'Leather' }).click();
    await expect(page.getByRole('button', { name: /^Socket/ })).toContainText('Leather');

    await page.getByRole('button', { name: 'Save design' }).click();
    await expect(page.getByRole('dialog', { name: 'Sign in to save' })).toBeVisible();
    await page.getByRole('link', { name: 'Create account' }).click();

    await registerNewUser(page, '/studio/transfemoral-leg');
    await expect(page).toHaveURL(/\/studio\/transfemoral-leg$/);
    await expect(page.getByRole('button', { name: /^Socket/ })).toContainText('Leather');
  });

  test('a user saves, reopens, edits and deletes a design', async ({ page }) => {
    await registerNewUser(page);

    await page.goto('/studio/myoelectric-hand');
    await expect(page.getByText(/Loading model/)).toBeHidden({ timeout: 20_000 });
    await page.getByRole('button', { name: /^Shell/ }).click();
    await page.getByRole('radio', { name: 'Anodized aluminium' }).click();
    await page.getByRole('button', { name: 'Use #ef4444' }).click();
    await expectAccessible(page, { exclude: ['canvas'] });

    await page.getByRole('button', { name: 'Save design' }).click();
    await page.getByLabel('Design name').fill('Red anodized hand');
    await page.getByRole('dialog').getByRole('button', { name: 'Save design' }).click();

    // Saving renders a thumbnail first, which is slow under software WebGL on CI runners.
    await expect(page).toHaveURL(/\/designs\/[a-f0-9]{24}$/, { timeout: 20_000 });
    await expect(page.getByText('Saved', { exact: true })).toBeVisible();

    // Undoing back to the saved state must not leave a phantom "unsaved" marker.
    await page.getByRole('button', { name: 'Undo' }).click();
    await expect(page.getByText('Unsaved changes')).toBeVisible();
    await page.getByRole('button', { name: 'Redo' }).click();
    await expect(page.getByText('Saved', { exact: true })).toBeVisible();

    await page.getByRole('link', { name: 'My designs' }).click();
    const card = page.getByRole('link', { name: /Red anodized hand/ });
    await expect(card).toBeVisible();
    const thumbnail = card.locator('img');
    await expect(thumbnail).toHaveJSProperty('complete', true);
    expect(await thumbnail.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBe(512);
    await expectAccessible(page);

    await card.click();
    await expect(page.getByRole('button', { name: /^Shell/ })).toContainText('Anodized aluminium');

    await page.getByRole('link', { name: 'My designs' }).click();
    await page.getByRole('button', { name: 'Delete Red anodized hand' }).click();
    await page.getByRole('dialog').getByRole('button', { name: 'Delete' }).click();
    await expect(page.getByText('No designs yet')).toBeVisible();
  });

  test('another user cannot open someone else’s design', async ({ page, browser }) => {
    await registerNewUser(page);
    await page.goto('/studio/transfemoral-leg');
    await page.getByRole('button', { name: 'Save design' }).click();
    await page.getByRole('dialog').getByRole('button', { name: 'Save design' }).click();
    // Saving renders a thumbnail first, which is slow under software WebGL on CI runners.
    await expect(page).toHaveURL(/\/designs\/[a-f0-9]{24}$/, { timeout: 20_000 });
    const designUrl = new URL(page.url()).pathname;

    const stranger = await browser.newPage();
    await registerNewUser(stranger);
    await stranger.goto(designUrl);
    await expect(stranger.getByRole('heading', { name: 'Design not found' })).toBeVisible();
    await stranger.close();
  });
});
