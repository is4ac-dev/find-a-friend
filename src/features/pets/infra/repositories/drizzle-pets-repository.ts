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

  async findDetailsById(id: string) {
    const [row] = await db
      .select({ pet: pets, orgWhatsapp: orgs.whatsapp })
      .from(pets)
      .innerJoin(orgs, eq(pets.orgId, orgs.id))
      .where(eq(pets.id, id));

    return row ? { ...row.pet, orgWhatsapp: row.orgWhatsapp } : null;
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
