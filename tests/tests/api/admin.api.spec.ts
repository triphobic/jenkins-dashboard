import { test, expect } from '@playwright/test';
import { services } from '../utils/api-client';

/**
 * Admin Service API Tests
 */

test.describe('Admin Service - Protected Endpoints (No Auth)', () => {

  test('GET /check-access - returns 401 without auth', async ({ request }) => {
    const response = await request.get(`${services.admin}/check-access`);
    expect(response.status()).toBe(401);
  });

  test('GET /users - returns 401 without auth', async ({ request }) => {
    const response = await request.get(`${services.admin}/users`);
    expect(response.status()).toBe(401);
  });

  test('GET /audit-logs - returns 401 without auth', async ({ request }) => {
    const response = await request.get(`${services.admin}/audit-logs`);
    expect(response.status()).toBe(401);
  });

  test('GET /feature-flags - returns 401 without auth', async ({ request }) => {
    const response = await request.get(`${services.admin}/feature-flags`);
    expect(response.status()).toBe(401);
  });

  test('GET /stats - returns 401 without auth', async ({ request }) => {
    const response = await request.get(`${services.admin}/stats`);
    expect(response.status()).toBe(401);
  });

  test('GET /subscription-plans - returns 401 without auth', async ({ request }) => {
    const response = await request.get(`${services.admin}/subscription-plans`);
    expect(response.status()).toBe(401);
  });

});
