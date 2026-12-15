import { CreatePetUseCase } from '#features/pets/domain/use-cases/create-pet.ts';
import { InMemoryPetsRepository } from '../in-memory-pets-repository.ts';

export function makeSut() {
  const petsRepository = new InMemoryPetsRepository();
  const sut = new CreatePetUseCase(petsRepository);

  return { sut, petsRepository };
}
