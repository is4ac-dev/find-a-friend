import { CreateRefreshTokenUseCase } from '#features/auth/domain/use-cases/create-refresh-token.ts';
import { InMemoryRefreshTokensRepository } from '../in-memory-refresh-tokens-repository.ts';

export function makeCreateRefreshTokenSut() {
  const refreshTokensRepository = new InMemoryRefreshTokensRepository();
  const sut = new CreateRefreshTokenUseCase(refreshTokensRepository);

  return { sut, refreshTokensRepository };
}
