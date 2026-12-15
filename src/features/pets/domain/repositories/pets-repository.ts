import type { Pet, PetAge, PetDetails, PetSize } from '../entities/pet.ts';

export type FindManyPetsByLocationFilters = {
  state: string;
  city: string;
  age?: PetAge | undefined;
  size?: PetSize | undefined;
};

export interface PetsRepository {
  create(pet: Pet): Promise<Pet>;
  findDetailsById(id: string): Promise<PetDetails | null>;
  findManyByLocation(filters: FindManyPetsByLocationFilters): Promise<Pet[]>;
}
