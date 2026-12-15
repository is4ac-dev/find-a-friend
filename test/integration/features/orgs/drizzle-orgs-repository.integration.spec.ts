import { eq } from 'drizzle-orm';
import { describe, expect, it } from 'vitest';
import { DrizzleOrgsRepository } from '#features/orgs/infra/repositories/drizzle-orgs-repository.ts';
import { db } from '#modules/shared/database/client.ts';
import { orgs } from '#modules/shared/database/schema.ts';
import { createOrg, makeOrg } from '#test/factories/org.ts';

describe('DrizzleOrgsRepository', () => {
  it('should be able to create an org', async () => {
    const sut = new DrizzleOrgsRepository();
    const org = makeOrg();

    await sut.create(org);

    const [persisted] = await db.select().from(orgs).where(eq(orgs.id, org.id));

    expect(persisted).toMatchObject(org);
  });

  it('should be able to find an org by email', async () => {
    const sut = new DrizzleOrgsRepository();
    const org = await createOrg({ email: 'maria@example.com' });

    const found = await sut.findByEmail('maria@example.com');

    expect(found).toMatchObject({ id: org.id, email: 'maria@example.com' });
  });

  it('should not be able to find an org with an unregistered email', async () => {
    const sut = new DrizzleOrgsRepository();

    const found = await sut.findByEmail('nobody@example.com');

    expect(found).toBeNull();
  });
});
