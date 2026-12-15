import { randomUUID } from 'node:crypto';
import type { Pet } from '#features/pets/domain/entities/pet.ts';
import type { InMemoryPetsRepository } from '../in-memory-pets-repository.ts';

export async function seedPet(
  petsRepository: InMemoryPetsRepository,
  overrides: Partial<Pet> & Pick<Pet, 'orgId'>,
) {
  return petsRepository.create({
    id: randomUUID(),
    name: 'Rex',
    about: 'Friendly and playful.',
    age: 'ADULT',
    size: 'MEDIUM',
    ...overrides,
  });
}
