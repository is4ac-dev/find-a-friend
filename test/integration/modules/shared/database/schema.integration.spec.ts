import { eq } from 'drizzle-orm';
import { describe, expect, it } from 'vitest';
import { db } from '#modules/shared/database/client.ts';
import { orgs, pets } from '#modules/shared/database/schema.ts';
import { createOrg } from '#test/factories/org.ts';
import { createPet } from '#test/factories/pet.ts';

describe('database schema', () => {
  it('persists an org and reads it back', async () => {
    const org = await createOrg({ city: 'Curitiba' });

    const [found] = await db.select().from(orgs).where(eq(orgs.id, org.id));

    expect(found).toMatchObject({ id: org.id, city: 'Curitiba' });
  });

  it('rejects two orgs with the same email', async () => {
    await createOrg({ email: 'dup@example.com' });

    await expect(createOrg({ email: 'dup@example.com' })).rejects.toThrow();
  });

  it('links a pet to its org', async () => {
    const pet = await createPet({ name: 'Luna' });

    const [found] = await db.select().from(pets).where(eq(pets.orgId, pet.orgId));

    expect(found?.name).toBe('Luna');
  });

  it('starts every test with empty tables', async () => {
    expect(await db.select().from(orgs)).toHaveLength(0);
  });
});
