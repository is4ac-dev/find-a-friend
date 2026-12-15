import { SearchPetsUseCase } from '#features/pets/domain/use-cases/search-pets.ts';
import { InMemoryOrgsRepository } from '../../orgs/in-memory-orgs-repository.ts';
import { InMemoryPetsRepository } from '../in-memory-pets-repository.ts';

export function makeSearchPetsSut() {
  const orgsRepository = new InMemoryOrgsRepository();
  const petsRepository = new InMemoryPetsRepository(orgsRepository);
  const sut = new SearchPetsUseCase(petsRepository);

  return { sut, petsRepository, orgsRepository };
}
