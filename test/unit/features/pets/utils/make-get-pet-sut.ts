import { GetPetUseCase } from '#features/pets/domain/use-cases/get-pet.ts';
import { InMemoryOrgsRepository } from '../../orgs/in-memory-orgs-repository.ts';
import { InMemoryPetsRepository } from '../in-memory-pets-repository.ts';

export function makeGetPetSut() {
  const orgsRepository = new InMemoryOrgsRepository();
  const petsRepository = new InMemoryPetsRepository(orgsRepository);
  const sut = new GetPetUseCase(petsRepository);

  return { sut, petsRepository, orgsRepository };
}
