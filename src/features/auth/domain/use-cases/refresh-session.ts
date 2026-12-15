import { InvalidRefreshTokenError } from '../errors/invalid-refresh-token-error.ts';
import { hashRefreshToken } from '../hash-refresh-token.ts';
import type { RefreshTokensRepository } from '../repositories/refresh-tokens-repository.ts';
import type { CreateRefreshTokenUseCase } from './create-refresh-token.ts';

export type RefreshSessionInput = {
  refreshToken: string;
};

export class RefreshSessionUseCase {
  constructor(
    private readonly refreshTokensRepository: RefreshTokensRepository,
    private readonly createRefreshToken: CreateRefreshTokenUseCase,
  ) {}

  async execute(input: RefreshSessionInput) {
    const storedToken = await this.refreshTokensRepository.findByTokenHash(
      hashRefreshToken(input.refreshToken),
    );

    if (!storedToken) {
      throw new InvalidRefreshTokenError();
    }

    if (storedToken.revokedAt) {
      await this.refreshTokensRepository.revokeAllByOrgId(storedToken.orgId);

      throw new InvalidRefreshTokenError();
    }

    if (storedToken.expiresAt.getTime() <= Date.now()) {
      throw new InvalidRefreshTokenError();
    }

    await this.refreshTokensRepository.revoke(storedToken.id);

    const { refreshToken, expiresAt } = await this.createRefreshToken.execute({
      orgId: storedToken.orgId,
    });

    return { orgId: storedToken.orgId, refreshToken, expiresAt };
  }
}
