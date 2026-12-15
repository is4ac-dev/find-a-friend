import { GetPetUseCase } from '#features/pets/domain/use-cases/get-pet.ts';
import { InMemoryPetsRepository } from '../in-memory-pets-repository.ts';

export function makeGetPetSut() {
  const petsRepository = new InMemoryPetsRepository();
  const sut = new GetPetUseCase(petsRepository);

  return { sut, petsRepository };
}
