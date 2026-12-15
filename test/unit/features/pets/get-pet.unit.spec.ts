import { randomUUID } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { PetNotFoundError } from '#features/pets/domain/errors/pet-not-found-error.ts';
import { seedOrg } from '../auth/utils/seed-org.ts';
import { makeGetPetSut } from './utils/make-get-pet-sut.ts';
import { seedPet } from './utils/seed-pet.ts';

describe('GetPetUseCase', () => {
  it('should be able to get a pet by id with the whatsapp of its org', async () => {
    const { sut, petsRepository, orgsRepository } = makeGetPetSut();
    const org = await seedOrg(orgsRepository, { whatsapp: '11988887777' });
    const pet = await seedPet(petsRepository, { orgId: org.id });

    const result = await sut.execute({ petId: pet.id });

    expect(result).toEqual({ pet: { ...pet, orgWhatsapp: '11988887777' } });
  });

  it('should not be able to get a pet that does not exist', async () => {
    const { sut } = makeGetPetSut();

    await expect(sut.execute({ petId: randomUUID() })).rejects.toBeInstanceOf(PetNotFoundError);
  });
});
