import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { app } from '#root/app.ts';
import { verifyJwt } from '#features/auth/interfaces/http/middlewares/verify-jwt.ts';

const PROTECTED_URL = '/test/protected';

describe('verifyJwt', () => {
  beforeAll(async () => {
    await app.register(async (instance) => {
      instance.get(PROTECTED_URL, { onRequest: [verifyJwt] }, async (request) => ({
        org_id: request.user.sub,
      }));
    });

    await app.ready();
  });

  afterAll(async () => {
    await app.close();
  });

  it('should be able to access a protected route with a valid token', async () => {
    const token = app.jwt.sign({ sub: 'org-id' });

    const response = await app.inject({
      method: 'GET',
      url: PROTECTED_URL,
      headers: { authorization: `Bearer ${token}` },
    });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({ org_id: 'org-id' });
  });

  it('should not be able to access a protected route without a token', async () => {
    const response = await app.inject({ method: 'GET', url: PROTECTED_URL });

    expect(response.statusCode).toBe(401);
    expect(response.json()).toEqual({ message: 'Unauthorized.' });
  });

  it.each([
    ['a malformed token', () => 'not-a-jwt'],
    ['an expired token', () => app.jwt.sign({ sub: 'org-id', exp: Math.floor(Date.now() / 1000) - 60 })],
    ['a tampered token', () => `${app.jwt.sign({ sub: 'org-id' })}x`],
  ])('should not be able to access a protected route with %s', async (_, makeToken) => {
    const response = await app.inject({
      method: 'GET',
      url: PROTECTED_URL,
      headers: { authorization: `Bearer ${makeToken()}` },
    });

    expect(response.statusCode).toBe(401);
  });
});
