import { eq } from 'drizzle-orm';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { app } from '#root/app.ts';
import { db } from '#modules/shared/database/client.ts';
import { orgs } from '#modules/shared/database/schema.ts';
import { createOrg } from '#test/factories/org.ts';
import { makeCreateOrgBody } from './utils/make-create-org-body.ts';

describe('POST /orgs', () => {
  beforeAll(async () => {
    await app.ready();
  });

  afterAll(async () => {
    await app.close();
  });

  it('should be able to create an org', async () => {
    const response = await app.inject({
      method: 'POST',
      url: '/orgs',
      payload: makeCreateOrgBody(),
    });

    const [persisted] = await db.select().from(orgs).where(eq(orgs.email, 'maria@example.com'));

    expect(response.statusCode).toBe(201);
    expect(response.json()).toEqual({
      id: persisted!.id,
      author_name: 'Maria Silva',
      email: 'maria@example.com',
      whatsapp: '11999999999',
      state: 'SP',
      city: 'São Paulo',
    });
  });

  it('should not be able to create an org with an email already registered', async () => {
    await createOrg({ email: 'maria@example.com' });

    const response = await app.inject({
      method: 'POST',
      url: '/orgs',
      payload: makeCreateOrgBody(),
    });

    expect(response.statusCode).toBe(409);
  });

  it.each([
    ['an invalid email', { email: 'not-an-email' }],
    ['a state that is not 2 letters', { state: 'SAO' }],
    ['a missing author_name', { author_name: undefined }],
  ])('should not be able to create an org with %s', async (_, overrides) => {
    const response = await app.inject({
      method: 'POST',
      url: '/orgs',
      payload: makeCreateOrgBody(overrides),
    });

    expect(response.statusCode).toBe(400);
    expect(await db.select().from(orgs)).toHaveLength(0);
  });
});
