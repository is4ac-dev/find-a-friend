import { CreateRefreshTokenUseCase } from '../domain/use-cases/create-refresh-token.ts';
import { DrizzleRefreshTokensRepository } from '../infra/repositories/drizzle-refresh-tokens-repository.ts';

export function makeCreateRefreshTokenUseCase() {
  return new CreateRefreshTokenUseCase(new DrizzleRefreshTokensRepository());
}
