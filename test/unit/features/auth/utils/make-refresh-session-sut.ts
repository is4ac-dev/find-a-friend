import { CreateRefreshTokenUseCase } from '#features/auth/domain/use-cases/create-refresh-token.ts';
import { RefreshSessionUseCase } from '#features/auth/domain/use-cases/refresh-session.ts';
import { InMemoryRefreshTokensRepository } from '../in-memory-refresh-tokens-repository.ts';

export function makeRefreshSessionSut() {
  const refreshTokensRepository = new InMemoryRefreshTokensRepository();
  const createRefreshToken = new CreateRefreshTokenUseCase(refreshTokensRepository);
  const sut = new RefreshSessionUseCase(refreshTokensRepository, createRefreshToken);

  return { sut, refreshTokensRepository };
}
