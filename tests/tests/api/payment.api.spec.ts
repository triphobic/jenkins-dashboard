import { test, expect } from '@playwright/test';
import { services } from '../utils/api-client';

/**
 * Payment Service API Tests
 */

test.describe('Payment Service - Public Endpoints', () => {

  test('GET /plans - returns subscription plans', async ({ request }) => {
    const response = await request.get(`${services.payment}/plans`);
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(Array.isArray(body)).toBe(true);
  });

  test('GET /regions - returns available regions', async ({ request }) => {
    const response = await request.get(`${services.payment}/regions`);
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(Array.isArray(body)).toBe(true);
  });

});

test.describe('Payment Service - Protected Endpoints (No Auth)', () => {

  test('POST /create-checkout - returns 401 without auth', async ({ request }) => {
    const response = await request.post(`${services.payment}/create-checkout`, {
      data: { planId: 'test-plan' }
    });
    expect(response.status()).toBe(401);
  });

  test('POST /create-subscription - returns 401 without auth', async ({ request }) => {
    const response = await request.post(`${services.payment}/create-subscription`, {
      data: { planId: 'test-plan' }
    });
    expect(response.status()).toBe(401);
  });

});
