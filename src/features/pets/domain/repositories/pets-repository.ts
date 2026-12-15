import type { Pet } from '../entities/pet.ts';

export interface PetsRepository {
  create(pet: Pet): Promise<Pet>;
}
