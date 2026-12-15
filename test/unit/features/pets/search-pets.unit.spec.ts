import { describe, expect, it } from 'vitest';
import { seedOrg } from '../auth/utils/seed-org.ts';
import { makeSearchPetsSut } from './utils/make-search-pets-sut.ts';
import { seedPet } from './utils/seed-pet.ts';

describe('SearchPetsUseCase', () => {
  it('should be able to search pets only from orgs in the given state and city', async () => {
    const { sut, petsRepository, orgsRepository } = makeSearchPetsSut();
    const org = await seedOrg(orgsRepository, { state: 'SP', city: 'São Paulo' });
    const otherCityOrg = await seedOrg(orgsRepository, { state: 'SP', city: 'Campinas' });
    const otherStateOrg = await seedOrg(orgsRepository, { state: 'RJ', city: 'São Paulo' });
    const pet = await seedPet(petsRepository, { orgId: org.id });
    await seedPet(petsRepository, { orgId: otherCityOrg.id });
    await seedPet(petsRepository, { orgId: otherStateOrg.id });

    const { pets } = await sut.execute({ state: 'SP', city: 'São Paulo' });

    expect(pets).toEqual([pet]);
  });

  it('should be able to filter pets by age', async () => {
    const { sut, petsRepository, orgsRepository } = makeSearchPetsSut();
    const org = await seedOrg(orgsRepository);
    const puppy = await seedPet(petsRepository, { orgId: org.id, age: 'PUPPY' });
    await seedPet(petsRepository, { orgId: org.id, age: 'SENIOR' });

    const { pets } = await sut.execute({ state: 'SP', city: 'São Paulo', age: 'PUPPY' });

    expect(pets).toEqual([puppy]);
  });

  it('should be able to filter pets by size', async () => {
    const { sut, petsRepository, orgsRepository } = makeSearchPetsSut();
    const org = await seedOrg(orgsRepository);
    const large = await seedPet(petsRepository, { orgId: org.id, size: 'LARGE' });
    await seedPet(petsRepository, { orgId: org.id, size: 'SMALL' });

    const { pets } = await sut.execute({ state: 'SP', city: 'São Paulo', size: 'LARGE' });

    expect(pets).toEqual([large]);
  });
});
