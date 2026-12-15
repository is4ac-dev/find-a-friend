import { AuthenticateOrgUseCase } from '#features/auth/domain/use-cases/authenticate-org.ts';
import { InMemoryOrgsRepository } from '../../orgs/in-memory-orgs-repository.ts';

export function makeSut() {
  const orgsRepository = new InMemoryOrgsRepository();
  const sut = new AuthenticateOrgUseCase(orgsRepository);

  return { sut, orgsRepository };
}
