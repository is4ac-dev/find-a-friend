import { randomUUID } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { PetNotFoundError } from '#features/pets/domain/errors/pet-not-found-error.ts';
import { makeGetPetSut } from './utils/make-get-pet-sut.ts';
import { seedPet } from './utils/seed-pet.ts';

describe('GetPetUseCase', () => {
  it('should be able to get a pet by id', async () => {
    const { sut, petsRepository } = makeGetPetSut();
    const pet = await seedPet(petsRepository, { orgId: randomUUID() });

    const result = await sut.execute({ petId: pet.id });

    expect(result).toEqual({ pet });
  });

  it('should not be able to get a pet that does not exist', async () => {
    const { sut } = makeGetPetSut();

    await expect(sut.execute({ petId: randomUUID() })).rejects.toBeInstanceOf(PetNotFoundError);
  });
});
