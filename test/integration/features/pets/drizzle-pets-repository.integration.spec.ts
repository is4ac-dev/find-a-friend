import { randomUUID } from 'node:crypto';
import { eq } from 'drizzle-orm';
import { describe, expect, it } from 'vitest';
import { DrizzlePetsRepository } from '#features/pets/infra/repositories/drizzle-pets-repository.ts';
import { db } from '#modules/shared/database/client.ts';
import { pets } from '#modules/shared/database/schema.ts';
import { createOrg } from '#test/factories/org.ts';
import { createPet, makePet } from '#test/factories/pet.ts';

describe('DrizzlePetsRepository', () => {
  it('should be able to create a pet', async () => {
    const sut = new DrizzlePetsRepository();
    const org = await createOrg();
    const pet = makePet({ orgId: org.id });

    await sut.create(pet);

    const [persisted] = await db.select().from(pets).where(eq(pets.id, pet.id));

    expect(persisted).toMatchObject(pet);
  });

  it('should be able to find a pet by id with the whatsapp of its org', async () => {
    const sut = new DrizzlePetsRepository();
    const org = await createOrg({ whatsapp: '11988887777' });
    const pet = await createPet({ orgId: org.id });

    expect(await sut.findDetailsById(pet.id)).toEqual({ ...pet, orgWhatsapp: '11988887777' });
  });

  it('should return null when finding a pet that does not exist', async () => {
    const sut = new DrizzlePetsRepository();

    expect(await sut.findDetailsById(randomUUID())).toBeNull();
  });

  it('should be able to find pets only from orgs in the given state and city', async () => {
    const sut = new DrizzlePetsRepository();
    const org = await createOrg({ state: 'SP', city: 'São Paulo' });
    const otherCityOrg = await createOrg({ state: 'SP', city: 'Campinas' });
    const otherStateOrg = await createOrg({ state: 'RJ', city: 'São Paulo' });
    const pet = await createPet({ orgId: org.id });
    await createPet({ orgId: otherCityOrg.id });
    await createPet({ orgId: otherStateOrg.id });

    const found = await sut.findManyByLocation({ state: 'SP', city: 'São Paulo' });

    expect(found).toEqual([pet]);
  });

  it('should be able to filter pets by age and size', async () => {
    const sut = new DrizzlePetsRepository();
    const org = await createOrg();
    const pet = await createPet({ orgId: org.id, age: 'PUPPY', size: 'SMALL' });
    await createPet({ orgId: org.id, age: 'PUPPY', size: 'LARGE' });
    await createPet({ orgId: org.id, age: 'SENIOR', size: 'SMALL' });

    const found = await sut.findManyByLocation({
      state: 'SP',
      city: 'São Paulo',
      age: 'PUPPY',
      size: 'SMALL',
    });

    expect(found).toEqual([pet]);
  });
});
