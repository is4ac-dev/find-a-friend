import type { CreateOrgInput } from '#features/orgs/domain/use-cases/create-org.ts';

export function makeCreateOrgInput(overrides: Partial<CreateOrgInput> = {}): CreateOrgInput {
  return {
    authorName: 'Maria Silva',
    email: 'maria@example.com',
    whatsapp: '11999999999',
    password: 'secret-123',
    state: 'SP',
    city: 'São Paulo',
    ...overrides,
  };
}
