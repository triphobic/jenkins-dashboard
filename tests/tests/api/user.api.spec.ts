import { test, expect } from '@playwright/test';
import { services } from '../utils/api-client';

/**
 * User Service API Tests
 */

test.describe('User Service - Public Endpoints', () => {

  test('GET /locations - returns locations list', async ({ request }) => {
    const response = await request.get(`${services.user}/locations`);
    // May be public or protected
    expect([200, 401]).toContain(response.status());

    if (response.status() === 200) {
      const body = await response.json();
      expect(Array.isArray(body)).toBe(true);
    }
  });

});

test.describe('User Service - Protected Endpoints (No Auth)', () => {

  test('GET /profile - returns 401 without auth', async ({ request }) => {
    const response = await request.get(`${services.user}/profile`);
    expect(response.status()).toBe(401);
  });

  test('PATCH /profile - returns 401 without auth', async ({ request }) => {
    const response = await request.patch(`${services.user}/profile`, {
      data: { firstName: 'Test' }
    });
    expect(response.status()).toBe(401);
  });

  test('GET /subscription - returns 401 without auth', async ({ request }) => {
    const response = await request.get(`${services.user}/subscription`);
    expect(response.status()).toBe(401);
  });

  test('GET /theme - returns 401 without auth', async ({ request }) => {
    const response = await request.get(`${services.user}/theme`);
    expect(response.status()).toBe(401);
  });

  test('GET /features - returns 401 without auth', async ({ request }) => {
    const response = await request.get(`${services.user}/features`);
    expect(response.status()).toBe(401);
  });

});
