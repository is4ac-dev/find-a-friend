import { describe, expect, it } from 'vitest';
import { makeLogoutSut } from './utils/make-logout-sut.ts';
import { seedRefreshToken } from './utils/seed-refresh-token.ts';

describe('LogoutUseCase', () => {
  it('should be able to revoke the refresh token on logout', async () => {
    const { sut, refreshTokensRepository } = makeLogoutSut();
    const { token, stored } = await seedRefreshToken(refreshTokensRepository);

    await sut.execute({ refreshToken: token });

    expect(stored.revokedAt).toBeInstanceOf(Date);
  });

  it('should be able to log out with an unknown refresh token', async () => {
    const { sut } = makeLogoutSut();

    await expect(sut.execute({ refreshToken: 'unknown-token' })).resolves.toBeUndefined();
  });

  it('should not be able to revoke other refresh tokens of the org when logging out with a revoked one', async () => {
    const { sut, refreshTokensRepository } = makeLogoutSut();
    const { token, stored: revoked } = await seedRefreshToken(refreshTokensRepository, {
      token: 'revoked-token',
      revokedAt: new Date(),
    });
    const { stored: active } = await seedRefreshToken(refreshTokensRepository, {
      token: 'active-token',
      orgId: revoked.orgId,
    });

    await sut.execute({ refreshToken: token });

    expect(active.revokedAt).toBeNull();
  });
});
