import { test, expect } from '@playwright/test';
import { services } from '../utils/api-client';

/**
 * Auth Service API Tests
 */

test.describe('Auth Service - Public Endpoints', () => {

  test('GET /check-email - returns exists status for valid email', async ({ request }) => {
    const response = await request.get(`${services.auth}/check-email?email=test@example.com`);
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body).toHaveProperty('exists');
    expect(typeof body.exists).toBe('boolean');
  });

  test('GET /check-email - returns 400 for missing email', async ({ request }) => {
    const response = await request.get(`${services.auth}/check-email`);
    expect(response.status()).toBe(400);
  });

  test('GET /setup-check - returns setup status', async ({ request }) => {
    const response = await request.get(`${services.auth}/setup-check`);
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body).toHaveProperty('setupComplete');
  });

});

test.describe('Auth Service - Protected Endpoints (No Auth)', () => {

  test('GET /profile - returns 401 without auth token', async ({ request }) => {
    const response = await request.get(`${services.auth}/profile`);
    expect(response.status()).toBe(401);
  });

  test('GET /check-session - returns 401 without auth token', async ({ request }) => {
    const response = await request.get(`${services.auth}/check-session`);
    expect(response.status()).toBe(401);
  });

});
