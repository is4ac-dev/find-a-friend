import { randomUUID } from 'node:crypto';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { app } from '#root/app.ts';
import { createOrg } from '#test/factories/org.ts';
import { createPet } from '#test/factories/pet.ts';

describe('GET /pets/:id', () => {
  beforeAll(async () => {
    await app.ready();
  });

  afterAll(async () => {
    await app.close();
  });

  it('should be able to get a pet by id with the org whatsapp without authentication', async () => {
    const org = await createOrg({ whatsapp: '11988887777' });
    const pet = await createPet({ orgId: org.id });

    const response = await app.inject({ method: 'GET', url: `/pets/${pet.id}` });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({
      id: pet.id,
      org_id: pet.orgId,
      name: 'Rex',
      about: 'Friendly and playful.',
      age: 'ADULT',
      size: 'MEDIUM',
      org_whatsapp: '11988887777',
    });
  });

  it('should not be able to get a pet that does not exist', async () => {
    const response = await app.inject({ method: 'GET', url: `/pets/${randomUUID()}` });

    expect(response.statusCode).toBe(404);
    expect(response.json()).toEqual({ message: 'Pet not found.' });
  });

  it('should not be able to get a pet with an invalid id', async () => {
    const response = await app.inject({ method: 'GET', url: '/pets/not-a-uuid' });

    expect(response.statusCode).toBe(400);
  });
});
