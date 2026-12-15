import { hashRefreshToken } from '../hash-refresh-token.ts';
import type { RefreshTokensRepository } from '../repositories/refresh-tokens-repository.ts';

export type LogoutInput = {
  refreshToken: string;
};

export class LogoutUseCase {
  constructor(private readonly refreshTokensRepository: RefreshTokensRepository) {}

  async execute(input: LogoutInput) {
    const storedToken = await this.refreshTokensRepository.findByTokenHash(
      hashRefreshToken(input.refreshToken),
    );

    if (storedToken && !storedToken.revokedAt) {
      await this.refreshTokensRepository.revoke(storedToken.id);
    }
  }
}
