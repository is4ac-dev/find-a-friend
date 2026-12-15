import { CreateOrgUseCase } from '#features/orgs/domain/use-cases/create-org.ts';
import { InMemoryOrgsRepository } from '../in-memory-orgs-repository.ts';

export function makeSut() {
  const orgsRepository = new InMemoryOrgsRepository();
  const sut = new CreateOrgUseCase(orgsRepository);

  return { sut, orgsRepository };
}
