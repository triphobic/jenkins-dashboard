import { test, expect } from '@playwright/test';

/**
 * Frontend E2E Tests - Homepage
 */

test.describe('Homepage', () => {

  test('loads successfully', async ({ page }) => {
    const response = await page.goto('/');
    expect(response?.status()).toBe(200);
  });

  test('displays QCard branding', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('text=QCard')).toBeVisible();
  });

  test('has navigation links', async ({ page }) => {
    await page.goto('/');

    // Check for common nav elements
    const nav = page.locator('nav');
    await expect(nav).toBeVisible();
  });

  test('has sign in link', async ({ page }) => {
    await page.goto('/');

    const signInLink = page.getByRole('link', { name: /sign in|login/i });
    await expect(signInLink).toBeVisible();
  });

});
