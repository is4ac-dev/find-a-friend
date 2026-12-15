import { eq } from 'drizzle-orm';
import { describe, expect, it } from 'vitest';
import { DrizzlePetsRepository } from '#features/pets/infra/repositories/drizzle-pets-repository.ts';
import { db } from '#modules/shared/database/client.ts';
import { pets } from '#modules/shared/database/schema.ts';
import { createOrg } from '#test/factories/org.ts';
import { makePet } from '#test/factories/pet.ts';

describe('DrizzlePetsRepository', () => {
  it('should be able to create a pet', async () => {
    const sut = new DrizzlePetsRepository();
    const org = await createOrg();
    const pet = makePet({ orgId: org.id });

    await sut.create(pet);

    const [persisted] = await db.select().from(pets).where(eq(pets.id, pet.id));

    expect(persisted).toMatchObject(pet);
  });
});
