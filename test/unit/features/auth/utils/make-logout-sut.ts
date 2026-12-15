import { LogoutUseCase } from '#features/auth/domain/use-cases/logout.ts';
import { InMemoryRefreshTokensRepository } from '../in-memory-refresh-tokens-repository.ts';

export function makeLogoutSut() {
  const refreshTokensRepository = new InMemoryRefreshTokensRepository();
  const sut = new LogoutUseCase(refreshTokensRepository);

  return { sut, refreshTokensRepository };
}
