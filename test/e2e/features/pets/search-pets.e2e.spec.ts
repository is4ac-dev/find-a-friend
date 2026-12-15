import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { app } from '#root/app.ts';
import { createOrg } from '#test/factories/org.ts';
import { createPet } from '#test/factories/pet.ts';

describe('GET /pets', () => {
  beforeAll(async () => {
    await app.ready();
  });

  afterAll(async () => {
    await app.close();
  });

  it('should be able to search pets by state and city without authentication', async () => {
    const org = await createOrg({ state: 'SP', city: 'São Paulo' });
    const otherOrg = await createOrg({ state: 'RJ', city: 'Rio de Janeiro' });
    const pet = await createPet({ orgId: org.id });
    await createPet({ orgId: otherOrg.id });

    const response = await app.inject({
      method: 'GET',
      url: '/pets',
      query: { state: 'SP', city: 'São Paulo' },
    });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({
      pets: [
        {
          id: pet.id,
          org_id: org.id,
          name: 'Rex',
          about: 'Friendly and playful.',
          age: 'ADULT',
          size: 'MEDIUM',
        },
      ],
    });
  });

  it('should be able to filter the search by age and size', async () => {
    const org = await createOrg();
    const pet = await createPet({ orgId: org.id, age: 'PUPPY', size: 'SMALL' });
    await createPet({ orgId: org.id, age: 'SENIOR', size: 'SMALL' });
    await createPet({ orgId: org.id, age: 'PUPPY', size: 'LARGE' });

    const response = await app.inject({
      method: 'GET',
      url: '/pets',
      query: { state: 'SP', city: 'São Paulo', age: 'PUPPY', size: 'SMALL' },
    });

    expect(response.statusCode).toBe(200);
    expect(response.json().pets.map((item: { id: string }) => item.id)).toEqual([pet.id]);
  });

  it.each([
    ['a missing state', { city: 'São Paulo' }],
    ['a missing city', { state: 'SP' }],
    ['an invalid age', { state: 'SP', city: 'São Paulo', age: 'TEENAGER' }],
    ['an invalid size', { state: 'SP', city: 'São Paulo', size: 'HUGE' }],
  ])('should not be able to search pets with %s', async (_, query) => {
    const response = await app.inject({ method: 'GET', url: '/pets', query });

    expect(response.statusCode).toBe(400);
  });
});
