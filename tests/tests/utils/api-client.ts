import { APIRequestContext } from '@playwright/test';

export interface ServiceConfig {
  auth: string;
  studio: string;
  admin: string;
  payment: string;
  user: string;
  talent: string;
  casting: string;
}

export const services: ServiceConfig = {
  auth: process.env.AUTH_SERVICE_URL || process.env.API_BASE_URL || 'http://localhost:8000',
  studio: process.env.STUDIO_SERVICE_URL || process.env.API_BASE_URL || 'http://localhost:8001',
  admin: process.env.ADMIN_SERVICE_URL || process.env.API_BASE_URL || 'http://localhost:8002',
  payment: process.env.PAYMENT_SERVICE_URL || process.env.API_BASE_URL || 'http://localhost:8003',
  user: process.env.USER_SERVICE_URL || process.env.API_BASE_URL || 'http://localhost:8004',
  talent: process.env.TALENT_SERVICE_URL || process.env.API_BASE_URL || 'http://localhost:8005',
  casting: process.env.CASTING_SERVICE_URL || process.env.API_BASE_URL || 'http://localhost:8006',
};

export class ApiClient {
  constructor(
    private request: APIRequestContext,
    private authToken?: string
  ) {}

  private getHeaders() {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    if (this.authToken) {
      headers['Authorization'] = `Bearer ${this.authToken}`;
    }
    return headers;
  }

  setAuthToken(token: string) {
    this.authToken = token;
  }

  async get(url: string) {
    return this.request.get(url, { headers: this.getHeaders() });
  }

  async post(url: string, data?: unknown) {
    return this.request.post(url, {
      headers: this.getHeaders(),
      data,
    });
  }

  async patch(url: string, data?: unknown) {
    return this.request.patch(url, {
      headers: this.getHeaders(),
      data,
    });
  }

  async put(url: string, data?: unknown) {
    return this.request.put(url, {
      headers: this.getHeaders(),
      data,
    });
  }

  async delete(url: string) {
    return this.request.delete(url, { headers: this.getHeaders() });
  }
}

export interface TestResult {
  service: string;
  endpoint: string;
  method: string;
  status: number;
  success: boolean;
  responseTime: number;
  error?: string;
}

export async function measureRequest(
  fn: () => Promise<{ status: () => number }>
): Promise<{ status: number; responseTime: number }> {
  const start = Date.now();
  const response = await fn();
  const responseTime = Date.now() - start;
  return { status: response.status(), responseTime };
}
