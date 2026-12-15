import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { app } from '#root/app.ts';
import { createRefreshToken } from '#test/factories/refresh-token.ts';
import { createOrgWithPassword } from './utils/create-org-with-password.ts';
import { makeAuthenticateOrgBody } from './utils/make-authenticate-org-body.ts';

async function login() {
  const org = await createOrgWithPassword();

  const response = await app.inject({
    method: 'POST',
    url: '/sessions',
    payload: makeAuthenticateOrgBody(),
  });

  return { org, refreshToken: response.json().refresh_token as string };
}

function refresh(payload: Record<string, unknown>) {
  return app.inject({ method: 'PATCH', url: '/sessions/refresh', payload });
}

describe('PATCH /sessions/refresh', () => {
  beforeAll(async () => {
    await app.ready();
  });

  afterAll(async () => {
    await app.close();
  });

  it('should be able to refresh a session and receive a new token and refresh token', async () => {
    const { org, refreshToken } = await login();

    const response = await refresh({ refresh_token: refreshToken });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({
      token: expect.any(String),
      refresh_token: expect.any(String),
    });
    expect(response.json().refresh_token).not.toBe(refreshToken);
    expect(app.jwt.verify<{ sub: string }>(response.json().token).sub).toBe(org.id);
  });

  it('should not be able to refresh a session with a refresh token that was already used', async () => {
    const { refreshToken } = await login();
    await refresh({ refresh_token: refreshToken });

    const response = await refresh({ refresh_token: refreshToken });

    expect(response.statusCode).toBe(401);
    expect(response.json()).toEqual({ message: 'Invalid refresh token.' });
  });

  it('should not be able to use the new refresh token after an already used one is reused', async () => {
    const { refreshToken } = await login();
    const { refresh_token: newRefreshToken } = (await refresh({ refresh_token: refreshToken })).json();
    await refresh({ refresh_token: refreshToken });

    const response = await refresh({ refresh_token: newRefreshToken });

    expect(response.statusCode).toBe(401);
  });

  it('should not be able to refresh a session with an unknown refresh token', async () => {
    const response = await refresh({ refresh_token: 'unknown-token' });

    expect(response.statusCode).toBe(401);
  });

  it('should not be able to refresh a session with an expired refresh token', async () => {
    const { org } = await login();
    await createRefreshToken({
      orgId: org.id,
      token: 'expired-token',
      expiresAt: new Date(Date.now() - 1000),
    });

    const response = await refresh({ refresh_token: 'expired-token' });

    expect(response.statusCode).toBe(401);
  });

  it('should not be able to refresh a session without a refresh token', async () => {
    const response = await refresh({});

    expect(response.statusCode).toBe(400);
  });
});
