import { and, eq } from 'drizzle-orm';
import type { Pet } from '#features/pets/domain/entities/pet.ts';
import type {
  FindManyPetsByLocationFilters,
  PetsRepository,
} from '#features/pets/domain/repositories/pets-repository.ts';
import { db } from '#modules/shared/database/client.ts';
import { orgs, pets } from '#modules/shared/database/schema.ts';

export class DrizzlePetsRepository implements PetsRepository {
  async create(pet: Pet) {
    const [created] = await db.insert(pets).values(pet).returning();

    return created!;
  }

  async findById(id: string) {
    const [pet] = await db.select().from(pets).where(eq(pets.id, id));

    return pet ?? null;
  }

  async findManyByLocation({ state, city, age, size }: FindManyPetsByLocationFilters) {
    const rows = await db
      .select({ pet: pets })
      .from(pets)
      .innerJoin(orgs, eq(pets.orgId, orgs.id))
      .where(
        and(
          eq(orgs.state, state),
          eq(orgs.city, city),
          age ? eq(pets.age, age) : undefined,
          size ? eq(pets.size, size) : undefined,
        ),
      );

    return rows.map((row) => row.pet);
  }
}
