import type { Pet } from '#features/pets/domain/entities/pet.ts';
import type { PetsRepository } from '#features/pets/domain/repositories/pets-repository.ts';
import { db } from '#modules/shared/database/client.ts';
import { pets } from '#modules/shared/database/schema.ts';

export class DrizzlePetsRepository implements PetsRepository {
  async create(pet: Pet) {
    const [created] = await db.insert(pets).values(pet).returning();

    return created!;
  }
}
