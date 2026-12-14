import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { app } from '#root/app.ts';

describe('app', () => {
  beforeAll(async () => {
    await app.ready();
  });

  afterAll(async () => {
    await app.close();
  });

  it('serves the OpenAPI document in non-production environments', async () => {
    const response = await app.inject({ method: 'GET', url: '/docs/openapi.json' });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toMatchObject({ info: { title: 'Find a Friend API' } });
  });

  it('returns 404 for unknown routes', async () => {
    const response = await app.inject({ method: 'GET', url: '/does-not-exist' });

    expect(response.statusCode).toBe(404);
  });
});
