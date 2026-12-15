import { PetNotFoundError } from '../errors/pet-not-found-error.ts';
import type { PetsRepository } from '../repositories/pets-repository.ts';

export type GetPetInput = { petId: string };

export class GetPetUseCase {
  constructor(private readonly petsRepository: PetsRepository) {}

  async execute({ petId }: GetPetInput) {
    const pet = await this.petsRepository.findDetailsById(petId);

    if (!pet) {
      throw new PetNotFoundError();
    }

    return { pet };
  }
}
