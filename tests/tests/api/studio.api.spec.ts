import { test, expect } from '@playwright/test';
import { services } from '../utils/api-client';

/**
 * Studio Service API Tests
 */

test.describe('Studio Service - Protected Endpoints (No Auth)', () => {

  test('GET /profile - returns 401 without auth', async ({ request }) => {
    const response = await request.get(`${services.studio}/profile`);
    expect(response.status()).toBe(401);
  });

  test('GET /projects - returns 401 without auth', async ({ request }) => {
    const response = await request.get(`${services.studio}/projects`);
    expect(response.status()).toBe(401);
  });

  test('POST /projects - returns 401 without auth', async ({ request }) => {
    const response = await request.post(`${services.studio}/projects`, {
      data: { title: 'Test Project' }
    });
    expect(response.status()).toBe(401);
  });

  test('GET /casting-calls - returns 401 without auth', async ({ request }) => {
    const response = await request.get(`${services.studio}/casting-calls`);
    expect(response.status()).toBe(401);
  });

  test('GET /messages - returns 401 without auth', async ({ request }) => {
    const response = await request.get(`${services.studio}/messages`);
    expect(response.status()).toBe(401);
  });

  test('GET /talent-search - returns 401 without auth', async ({ request }) => {
    const response = await request.get(`${services.studio}/talent-search`);
    expect(response.status()).toBe(401);
  });

  test('GET /external-actors - returns 401 without auth', async ({ request }) => {
    const response = await request.get(`${services.studio}/external-actors`);
    expect(response.status()).toBe(401);
  });

  test('GET /questionnaires - returns 401 without auth', async ({ request }) => {
    const response = await request.get(`${services.studio}/questionnaires`);
    expect(response.status()).toBe(401);
  });

});
