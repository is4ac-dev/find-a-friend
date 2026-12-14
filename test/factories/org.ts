import { randomUUID } from 'node:crypto';
import { db } from '#modules/shared/database/client.ts';
import { orgs } from '#modules/shared/database/schema.ts';

type NewOrg = typeof orgs.$inferInsert;

export function makeOrg(overrides: Partial<NewOrg> = {}): NewOrg {
  const id = overrides.id ?? randomUUID();

  return {
    id,
    authorName: 'Org Author',
    email: `org-${id}@example.com`,
    whatsapp: '11999999999',
    password: 'hashed-password',
    state: 'SP',
    city: 'São Paulo',
    ...overrides,
  };
}

export async function createOrg(overrides: Partial<NewOrg> = {}) {
  const [org] = await db.insert(orgs).values(makeOrg(overrides)).returning();

  return org!;
}
