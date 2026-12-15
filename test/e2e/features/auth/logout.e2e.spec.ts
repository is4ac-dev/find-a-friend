import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { app } from '#root/app.ts';
import { createOrgWithPassword } from './utils/create-org-with-password.ts';
import { makeAuthenticateOrgBody } from './utils/make-authenticate-org-body.ts';

async function login() {
  await createOrgWithPassword();

  const response = await app.inject({
    method: 'POST',
    url: '/sessions',
    payload: makeAuthenticateOrgBody(),
  });

  return response.json().refresh_token as string;
}

function logout(payload: Record<string, unknown>) {
  return app.inject({ method: 'POST', url: '/sessions/logout', payload });
}

describe('POST /sessions/logout', () => {
  beforeAll(async () => {
    await app.ready();
  });

  afterAll(async () => {
    await app.close();
  });

  it('should be able to log out and no longer refresh the session', async () => {
    const refreshToken = await login();

    const response = await logout({ refresh_token: refreshToken });

    const refreshResponse = await app.inject({
      method: 'PATCH',
      url: '/sessions/refresh',
      payload: { refresh_token: refreshToken },
    });

    expect(response.statusCode).toBe(204);
    expect(refreshResponse.statusCode).toBe(401);
  });

  it('should be able to log out with an unknown refresh token', async () => {
    const response = await logout({ refresh_token: 'unknown-token' });

    expect(response.statusCode).toBe(204);
  });

  it('should not be able to log out without a refresh token', async () => {
    const response = await logout({});

    expect(response.statusCode).toBe(400);
  });
});
