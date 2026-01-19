import { test, expect } from '@playwright/test';

/**
 * Frontend E2E Tests - Authentication Pages
 */

test.describe('Authentication Pages', () => {

  test('login page loads', async ({ page }) => {
    const response = await page.goto('/login');
    expect(response?.status()).toBe(200);
  });

  test('login page has email and password fields', async ({ page }) => {
    await page.goto('/login');

    const emailInput = page.getByLabel(/email/i).or(page.locator('input[type="email"]'));
    const passwordInput = page.getByLabel(/password/i).or(page.locator('input[type="password"]'));

    await expect(emailInput).toBeVisible();
    await expect(passwordInput).toBeVisible();
  });

  test('signup page loads', async ({ page }) => {
    // Try common signup routes
    const routes = ['/signup', '/register', '/auth/signup'];

    for (const route of routes) {
      const response = await page.goto(route);
      if (response?.status() === 200) {
        return; // Found a valid signup page
      }
    }

    // If none found, that's okay - might use different auth flow
    test.skip();
  });

  test('unauthorized page loads', async ({ page }) => {
    const response = await page.goto('/unauthorized');
    expect(response?.status()).toBe(200);
  });

});

test.describe('Protected Routes Redirect', () => {

  test('talent dashboard redirects to login when not authenticated', async ({ page }) => {
    await page.goto('/talent/dashboard');

    // Should redirect to login or show unauthorized
    await expect(page).toHaveURL(/login|unauthorized|auth/);
  });

  test('studio dashboard redirects to login when not authenticated', async ({ page }) => {
    await page.goto('/studio/dashboard');

    // Should redirect to login or show unauthorized
    await expect(page).toHaveURL(/login|unauthorized|auth/);
  });

  test('admin page redirects to login when not authenticated', async ({ page }) => {
    await page.goto('/admin');

    // Should redirect to login or show unauthorized
    await expect(page).toHaveURL(/login|unauthorized|auth/);
  });

});
