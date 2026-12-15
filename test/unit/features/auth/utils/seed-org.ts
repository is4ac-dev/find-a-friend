import { randomUUID } from 'node:crypto';
import { hash } from 'bcrypt';
import type { Org } from '#features/orgs/domain/entities/org.ts';
import type { InMemoryOrgsRepository } from '../../orgs/in-memory-orgs-repository.ts';

type SeedOrgOverrides = Partial<Omit<Org, 'password'>> & { password?: string };

export async function seedOrg(
  orgsRepository: InMemoryOrgsRepository,
  { password = 'secret-123', ...overrides }: SeedOrgOverrides = {},
) {
  return orgsRepository.create({
    id: randomUUID(),
    authorName: 'Maria Silva',
    email: 'maria@example.com',
    whatsapp: '11999999999',
    password: await hash(password, 4),
    state: 'SP',
    city: 'São Paulo',
    ...overrides,
  });
}
