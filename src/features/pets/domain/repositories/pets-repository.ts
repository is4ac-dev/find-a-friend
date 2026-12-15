import type { Pet, PetAge, PetSize } from '../entities/pet.ts';

export type FindManyPetsByLocationFilters = {
  state: string;
  city: string;
  age?: PetAge | undefined;
  size?: PetSize | undefined;
};

export interface PetsRepository {
  create(pet: Pet): Promise<Pet>;
  findById(id: string): Promise<Pet | null>;
  findManyByLocation(filters: FindManyPetsByLocationFilters): Promise<Pet[]>;
}
