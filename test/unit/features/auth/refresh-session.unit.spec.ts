import { describe, expect, it } from 'vitest';
import { InvalidRefreshTokenError } from '#features/auth/domain/errors/invalid-refresh-token-error.ts';
import { hashToken } from '#test/helpers/hash-token.ts';
import { makeRefreshSessionSut } from './utils/make-refresh-session-sut.ts';
import { seedRefreshToken } from './utils/seed-refresh-token.ts';

describe('RefreshSessionUseCase', () => {
  it('should be able to refresh a session and receive a new refresh token', async () => {
    const { sut, refreshTokensRepository } = makeRefreshSessionSut();
    const { token, stored } = await seedRefreshToken(refreshTokensRepository);

    const result = await sut.execute({ refreshToken: token });

    expect(result.orgId).toBe(stored.orgId);
    expect(result.refreshToken).not.toBe(token);
    expect(await refreshTokensRepository.findByTokenHash(hashToken(result.refreshToken))).toMatchObject({
      orgId: stored.orgId,
      revokedAt: null,
    });
  });

  it('should be able to revoke the refresh token after using it', async () => {
    const { sut, refreshTokensRepository } = makeRefreshSessionSut();
    const { token, stored } = await seedRefreshToken(refreshTokensRepository);

    await sut.execute({ refreshToken: token });

    expect(stored.revokedAt).toBeInstanceOf(Date);
  });

  it('should not be able to refresh a session with an unknown refresh token', async () => {
    const { sut } = makeRefreshSessionSut();

    await expect(sut.execute({ refreshToken: 'unknown-token' })).rejects.toBeInstanceOf(
      InvalidRefreshTokenError,
    );
  });

  it('should not be able to refresh a session with an expired refresh token', async () => {
    const { sut, refreshTokensRepository } = makeRefreshSessionSut();
    const { token } = await seedRefreshToken(refreshTokensRepository, {
      expiresAt: new Date(Date.now() - 1000),
    });

    await expect(sut.execute({ refreshToken: token })).rejects.toBeInstanceOf(InvalidRefreshTokenError);
  });

  it('should not be able to refresh a session with a revoked refresh token', async () => {
    const { sut, refreshTokensRepository } = makeRefreshSessionSut();
    const { token } = await seedRefreshToken(refreshTokensRepository, { revokedAt: new Date() });

    await expect(sut.execute({ refreshToken: token })).rejects.toBeInstanceOf(InvalidRefreshTokenError);
  });

  it('should be able to revoke all refresh tokens of the org when a revoked refresh token is reused', async () => {
    const { sut, refreshTokensRepository } = makeRefreshSessionSut();
    const { token, stored: reused } = await seedRefreshToken(refreshTokensRepository, {
      token: 'reused-token',
      revokedAt: new Date(),
    });
    const { stored: sameOrg } = await seedRefreshToken(refreshTokensRepository, {
      token: 'same-org-token',
      orgId: reused.orgId,
    });
    const { stored: otherOrg } = await seedRefreshToken(refreshTokensRepository, {
      token: 'other-org-token',
    });

    await expect(sut.execute({ refreshToken: token })).rejects.toBeInstanceOf(InvalidRefreshTokenError);

    expect(sameOrg.revokedAt).toBeInstanceOf(Date);
    expect(otherOrg.revokedAt).toBeNull();
  });
});
