import { randomUUID } from 'node:crypto';
import type { CreatePetInput } from '#features/pets/domain/use-cases/create-pet.ts';

export function makeCreatePetInput(overrides: Partial<CreatePetInput> = {}): CreatePetInput {
  return {
    orgId: randomUUID(),
    name: 'Rex',
    about: 'Friendly and playful.',
    age: 'ADULT',
    size: 'MEDIUM',
    ...overrides,
  };
}
