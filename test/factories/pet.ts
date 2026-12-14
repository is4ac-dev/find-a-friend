import { randomUUID } from 'node:crypto';
import { db } from '#modules/shared/database/client.ts';
import { pets } from '#modules/shared/database/schema.ts';
import { createOrg } from './org.ts';

type NewPet = typeof pets.$inferInsert;

export function makePet(overrides: Partial<NewPet> & Pick<NewPet, 'orgId'>): NewPet {
  return {
    id: randomUUID(),
    name: 'Rex',
    about: 'Friendly and playful.',
    age: 'ADULT',
    size: 'MEDIUM',
    ...overrides,
  };
}

export async function createPet(overrides: Partial<NewPet> = {}) {
  const orgId = overrides.orgId ?? (await createOrg()).id;
  const [pet] = await db
    .insert(pets)
    .values(makePet({ ...overrides, orgId }))
    .returning();

  return pet!;
}
