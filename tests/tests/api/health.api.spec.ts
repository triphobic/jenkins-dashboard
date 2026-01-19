import { test, expect } from '@playwright/test';
import { services } from '../utils/api-client';

/**
 * Health Check Tests
 *
 * These tests verify that all microservices are running and responding.
 * Run first to ensure the environment is healthy before other tests.
 */

test.describe('Service Health Checks', () => {

  test('Auth Service is healthy', async ({ request }) => {
    const response = await request.get(`${services.auth}/health`);
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.status).toBe('ok');
  });

  test('User Service is healthy', async ({ request }) => {
    const response = await request.get(`${services.user}/`);
    expect(response.status()).toBe(200);
  });

  test('Studio Service is healthy', async ({ request }) => {
    const response = await request.get(`${services.studio}/`);
    expect(response.status()).toBe(200);
  });

  test('Talent Service is healthy', async ({ request }) => {
    const response = await request.get(`${services.talent}/`);
    expect(response.status()).toBe(200);
  });

  test('Payment Service is healthy', async ({ request }) => {
    const response = await request.get(`${services.payment}/`);
    expect(response.status()).toBe(200);
  });

  test('Admin Service is healthy', async ({ request }) => {
    const response = await request.get(`${services.admin}/`);
    expect(response.status()).toBe(200);
  });

  test('Casting Service is healthy', async ({ request }) => {
    const response = await request.get(`${services.casting}/`);
    expect(response.status()).toBe(200);
  });

});

test.describe('Database Connectivity', () => {

  test('Auth Service can connect to database', async ({ request }) => {
    const response = await request.get(`${services.auth}/db-status`);
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.connected).toBe(true);
  });

});
