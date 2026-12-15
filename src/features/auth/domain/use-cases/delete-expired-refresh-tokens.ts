import type { RefreshTokensRepository } from '../repositories/refresh-tokens-repository.ts';

export class DeleteExpiredRefreshTokensUseCase {
  constructor(private readonly refreshTokensRepository: RefreshTokensRepository) {}

  async execute() {
    const deletedCount = await this.refreshTokensRepository.deleteExpiredBefore(new Date());

    return { deletedCount };
  }
}
