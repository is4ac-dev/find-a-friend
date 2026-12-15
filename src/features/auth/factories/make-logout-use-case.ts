import { LogoutUseCase } from '../domain/use-cases/logout.ts';
import { DrizzleRefreshTokensRepository } from '../infra/repositories/drizzle-refresh-tokens-repository.ts';

export function makeLogoutUseCase() {
  return new LogoutUseCase(new DrizzleRefreshTokensRepository());
}
