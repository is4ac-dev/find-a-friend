import type { Pet } from '#features/pets/domain/entities/pet.ts';

export class InMemoryPetsRepository {
  items: Pet[] = [];

  async create(pet: Pet) {
    this.items.push(pet);

    return pet;
  }
}
