import { eq } from 'drizzle-orm';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { app } from '#root/app.ts';
import { db } from '#modules/shared/database/client.ts';
import { pets } from '#modules/shared/database/schema.ts';
import { authenticateOrg } from './utils/authenticate-org.ts';
import { makeCreatePetBody } from './utils/make-create-pet-body.ts';

describe('POST /pets', () => {
  beforeAll(async () => {
    await app.ready();
  });

  afterAll(async () => {
    await app.close();
  });

  it('should be able to create a pet for the authenticated org', async () => {
    const { org, token } = await authenticateOrg();

    const response = await app.inject({
      method: 'POST',
      url: '/pets',
      headers: { authorization: `Bearer ${token}` },
      payload: makeCreatePetBody(),
    });

    const [persisted] = await db.select().from(pets).where(eq(pets.orgId, org.id));

    expect(response.statusCode).toBe(201);
    expect(response.json()).toEqual({
      id: persisted!.id,
      org_id: org.id,
      name: 'Rex',
      about: 'Friendly and playful.',
      age: 'ADULT',
      size: 'MEDIUM',
    });
  });

  it('should not be able to create a pet without authentication', async () => {
    const response = await app.inject({
      method: 'POST',
      url: '/pets',
      payload: makeCreatePetBody(),
    });

    expect(response.statusCode).toBe(401);
    expect(await db.select().from(pets)).toHaveLength(0);
  });

  it('should not be able to create a pet for an org other than the authenticated one', async () => {
    const { org, token } = await authenticateOrg();

    const response = await app.inject({
      method: 'POST',
      url: '/pets',
      headers: { authorization: `Bearer ${token}` },
      payload: makeCreatePetBody({ org_id: '00000000-0000-4000-8000-000000000000' }),
    });

    const persisted = await db.select().from(pets);

    expect(response.statusCode).toBe(201);
    expect(persisted).toHaveLength(1);
    expect(persisted[0]!.orgId).toBe(org.id);
  });

  it.each([
    ['an invalid age', { age: 'TEENAGER' }],
    ['an invalid size', { size: 'HUGE' }],
    ['a missing name', { name: undefined }],
    ['a missing about', { about: undefined }],
  ])('should not be able to create a pet with %s', async (_, overrides) => {
    const { token } = await authenticateOrg();

    const response = await app.inject({
      method: 'POST',
      url: '/pets',
      headers: { authorization: `Bearer ${token}` },
      payload: makeCreatePetBody(overrides),
    });

    expect(response.statusCode).toBe(400);
    expect(await db.select().from(pets)).toHaveLength(0);
  });
});
