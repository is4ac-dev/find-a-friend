import { DeleteExpiredRefreshTokensUseCase } from '../domain/use-cases/delete-expired-refresh-tokens.ts';
import { DrizzleRefreshTokensRepository } from '../infra/repositories/drizzle-refresh-tokens-repository.ts';

export function makeDeleteExpiredRefreshTokensUseCase() {
  return new DeleteExpiredRefreshTokensUseCase(new DrizzleRefreshTokensRepository());
}
