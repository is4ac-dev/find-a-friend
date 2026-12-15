import { randomUUID } from 'node:crypto';
import type { Pet } from '../entities/pet.ts';
import type { PetsRepository } from '../repositories/pets-repository.ts';

export type CreatePetInput = Pick<Pet, 'orgId' | 'name' | 'about' | 'age' | 'size'>;

export class CreatePetUseCase {
  constructor(private readonly petsRepository: PetsRepository) {}

  async execute(input: CreatePetInput) {
    const createdPet = await this.petsRepository.create({
      id: randomUUID(),
      orgId: input.orgId,
      name: input.name,
      about: input.about,
      age: input.age,
      size: input.size,
    });

    return { createdPet };
  }
}
