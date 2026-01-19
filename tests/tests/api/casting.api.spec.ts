import { test, expect } from '@playwright/test';
import { services } from '../utils/api-client';

/**
 * Casting Service API Tests
 */

test.describe('Casting Service - Protected Endpoints (No Auth)', () => {

  test('GET /casting-codes - returns 401 without auth', async ({ request }) => {
    const response = await request.get(`${services.casting}/casting-codes`);
    expect(response.status()).toBe(401);
  });

  test('POST /casting-codes - returns 401 without auth', async ({ request }) => {
    const response = await request.post(`${services.casting}/casting-codes`, {
      data: { name: 'Test Code' }
    });
    expect(response.status()).toBe(401);
  });

  test('GET /submissions - returns 401 without auth', async ({ request }) => {
    const response = await request.get(`${services.casting}/submissions`);
    expect(response.status()).toBe(401);
  });

});
