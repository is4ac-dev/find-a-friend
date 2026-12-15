import { DeleteExpiredRefreshTokensUseCase } from '#features/auth/domain/use-cases/delete-expired-refresh-tokens.ts';
import { InMemoryRefreshTokensRepository } from '../in-memory-refresh-tokens-repository.ts';

export function makeDeleteExpiredRefreshTokensSut() {
  const refreshTokensRepository = new InMemoryRefreshTokensRepository();
  const sut = new DeleteExpiredRefreshTokensUseCase(refreshTokensRepository);

  return { sut, refreshTokensRepository };
}
