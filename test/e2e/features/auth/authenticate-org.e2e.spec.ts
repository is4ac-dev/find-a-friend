import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { app } from '#root/app.ts';
import { createOrgWithPassword } from './utils/create-org-with-password.ts';
import { makeAuthenticateOrgBody } from './utils/make-authenticate-org-body.ts';

describe('POST /sessions', () => {
  beforeAll(async () => {
    await app.ready();
  });

  afterAll(async () => {
    await app.close();
  });

  it('should be able to authenticate an org and receive a token and a refresh token', async () => {
    const org = await createOrgWithPassword();

    const response = await app.inject({
      method: 'POST',
      url: '/sessions',
      payload: makeAuthenticateOrgBody(),
    });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({
      token: expect.any(String),
      refresh_token: expect.any(String),
    });
    expect(app.jwt.verify<{ sub: string }>(response.json().token).sub).toBe(org.id);
  });

  it('should be able to receive a token that expires', async () => {
    await createOrgWithPassword();

    const response = await app.inject({
      method: 'POST',
      url: '/sessions',
      payload: makeAuthenticateOrgBody(),
    });

    expect(app.jwt.decode<{ exp: number }>(response.json().token)?.exp).toEqual(expect.any(Number));
  });

  it('should not be able to authenticate with invalid credentials', async () => {
    await createOrgWithPassword();

    const response = await app.inject({
      method: 'POST',
      url: '/sessions',
      payload: makeAuthenticateOrgBody({ password: 'wrong-password' }),
    });

    expect(response.statusCode).toBe(401);
    expect(response.json()).toEqual({ message: 'Invalid credentials.' });
  });

  it.each([
    ['an invalid email', { email: 'not-an-email' }],
    ['a missing password', { password: undefined }],
  ])('should not be able to authenticate with %s', async (_, overrides) => {
    const response = await app.inject({
      method: 'POST',
      url: '/sessions',
      payload: makeAuthenticateOrgBody(overrides),
    });

    expect(response.statusCode).toBe(400);
  });
});
