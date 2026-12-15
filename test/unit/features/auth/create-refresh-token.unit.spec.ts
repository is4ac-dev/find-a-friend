import { describe, expect, it } from 'vitest';
import { hashToken } from '#test/helpers/hash-token.ts';
import { expectUuid } from '../orgs/utils/expect-uuid.ts';
import { makeCreateRefreshTokenSut } from './utils/make-create-refresh-token-sut.ts';

const SEVEN_DAYS_IN_MS = 7 * 24 * 60 * 60 * 1000;

describe('CreateRefreshTokenUseCase', () => {
  it('should be able to create a refresh token and store only its hash', async () => {
    const { sut, refreshTokensRepository } = makeCreateRefreshTokenSut();

    const { refreshToken } = await sut.execute({ orgId: 'org-id' });

    expect(refreshTokensRepository.items).toEqual([
      {
        id: expectUuid(),
        orgId: 'org-id',
        tokenHash: hashToken(refreshToken),
        expiresAt: expect.any(Date),
        revokedAt: null,
      },
    ]);
  });

  it('should be able to create a refresh token that expires in 7 days', async () => {
    const { sut } = makeCreateRefreshTokenSut();

    const { expiresAt } = await sut.execute({ orgId: 'org-id' });

    expect(Math.abs(expiresAt.getTime() - (Date.now() + SEVEN_DAYS_IN_MS))).toBeLessThan(60_000);
  });
});
