import { CreateOrgUseCase } from '../domain/use-cases/create-org.ts';
import { DrizzleOrgsRepository } from '../infra/repositories/drizzle-orgs-repository.ts';

export function makeCreateOrgUseCase() {
  return new CreateOrgUseCase(new DrizzleOrgsRepository());
}
