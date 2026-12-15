import { describe, expect, it } from 'vitest';
import { makeDeleteExpiredRefreshTokensSut } from './utils/make-delete-expired-refresh-tokens-sut.ts';
import { seedRefreshToken } from './utils/seed-refresh-token.ts';

describe('DeleteExpiredRefreshTokensUseCase', () => {
  it('should be able to delete only the expired refresh tokens', async () => {
    const { sut, refreshTokensRepository } = makeDeleteExpiredRefreshTokensSut();
    const past = new Date(Date.now() - 1000);
    await seedRefreshToken(refreshTokensRepository, { token: 'expired', expiresAt: past });
    await seedRefreshToken(refreshTokensRepository, {
      token: 'expired-and-revoked',
      expiresAt: past,
      revokedAt: past,
    });
    const { stored: valid } = await seedRefreshToken(refreshTokensRepository, { token: 'valid' });
    const { stored: revoked } = await seedRefreshToken(refreshTokensRepository, {
      token: 'revoked',
      revokedAt: past,
    });

    const { deletedCount } = await sut.execute();

    expect(deletedCount).toBe(2);
    expect(refreshTokensRepository.items).toEqual([valid, revoked]);
  });
});
