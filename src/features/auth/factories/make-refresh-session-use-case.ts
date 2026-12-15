import { CreateRefreshTokenUseCase } from '../domain/use-cases/create-refresh-token.ts';
import { RefreshSessionUseCase } from '../domain/use-cases/refresh-session.ts';
import { DrizzleRefreshTokensRepository } from '../infra/repositories/drizzle-refresh-tokens-repository.ts';

export function makeRefreshSessionUseCase() {
  const refreshTokensRepository = new DrizzleRefreshTokensRepository();

  return new RefreshSessionUseCase(
    refreshTokensRepository,
    new CreateRefreshTokenUseCase(refreshTokensRepository),
  );
}
