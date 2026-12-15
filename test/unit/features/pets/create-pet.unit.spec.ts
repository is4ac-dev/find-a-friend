import { describe, expect, it } from 'vitest';
import { expectUuid } from '../orgs/utils/expect-uuid.ts';
import { makeCreatePetInput } from './utils/make-create-pet-input.ts';
import { makeSut } from './utils/make-sut.ts';

describe('CreatePetUseCase', () => {
  it('should be able to create a pet for an org and return it', async () => {
    const { sut, petsRepository } = makeSut();
    const input = makeCreatePetInput();

    const { createdPet } = await sut.execute(input);

    expect(createdPet).toEqual({
      id: expectUuid(),
      orgId: input.orgId,
      name: 'Rex',
      about: 'Friendly and playful.',
      age: 'ADULT',
      size: 'MEDIUM',
    });
    expect(petsRepository.items).toEqual([createdPet]);
  });
});
