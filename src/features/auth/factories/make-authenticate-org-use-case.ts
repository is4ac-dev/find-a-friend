import { DrizzleOrgsRepository } from '#features/orgs/infra/repositories/drizzle-orgs-repository.ts';
import { AuthenticateOrgUseCase } from '../domain/use-cases/authenticate-org.ts';

export function makeAuthenticateOrgUseCase() {
  return new AuthenticateOrgUseCase(new DrizzleOrgsRepository());
}
