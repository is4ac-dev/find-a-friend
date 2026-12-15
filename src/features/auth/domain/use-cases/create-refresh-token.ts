import { randomBytes, randomUUID } from 'node:crypto';
import { hashRefreshToken } from '../hash-refresh-token.ts';
import type { RefreshTokensRepository } from '../repositories/refresh-tokens-repository.ts';

const REFRESH_TOKEN_TTL_IN_MS = 7 * 24 * 60 * 60 * 1000;

export type CreateRefreshTokenInput = {
  orgId: string;
};

export class CreateRefreshTokenUseCase {
  constructor(private readonly refreshTokensRepository: RefreshTokensRepository) {}

  async execute(input: CreateRefreshTokenInput) {
    const refreshToken = randomBytes(32).toString('base64url');
    const expiresAt = new Date(Date.now() + REFRESH_TOKEN_TTL_IN_MS);

    await this.refreshTokensRepository.create({
      id: randomUUID(),
      orgId: input.orgId,
      tokenHash: hashRefreshToken(refreshToken),
      expiresAt,
      revokedAt: null,
    });

    return { refreshToken, expiresAt };
  }
}
