import { test, expect } from '@playwright/test';
import { services } from '../utils/api-client';

/**
 * Talent Service API Tests
 */

test.describe('Talent Service - Public Endpoints', () => {

  test('GET /skills - returns available skills', async ({ request }) => {
    const response = await request.get(`${services.talent}/skills`);
    // May return 200 or 401 depending on if skills are public
    expect([200, 401]).toContain(response.status());

    if (response.status() === 200) {
      const body = await response.json();
      expect(Array.isArray(body)).toBe(true);
    }
  });

});

test.describe('Talent Service - Protected Endpoints (No Auth)', () => {

  test('GET /profile - returns 401 without auth', async ({ request }) => {
    const response = await request.get(`${services.talent}/profile`);
    expect(response.status()).toBe(401);
  });

  test('PATCH /profile - returns 401 without auth', async ({ request }) => {
    const response = await request.patch(`${services.talent}/profile`, {
      data: { bio: 'Test bio' }
    });
    expect(response.status()).toBe(401);
  });

  test('GET /casting-calls - returns 401 without auth', async ({ request }) => {
    const response = await request.get(`${services.talent}/casting-calls`);
    expect(response.status()).toBe(401);
  });

  test('GET /messages - returns 401 without auth', async ({ request }) => {
    const response = await request.get(`${services.talent}/messages`);
    expect(response.status()).toBe(401);
  });

  test('GET /project-invitations - returns 401 without auth', async ({ request }) => {
    const response = await request.get(`${services.talent}/project-invitations`);
    expect(response.status()).toBe(401);
  });

});
