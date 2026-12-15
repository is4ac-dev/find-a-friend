export function makeCreateOrgBody(overrides: Record<string, unknown> = {}) {
  return {
    author_name: 'Maria Silva',
    email: 'maria@example.com',
    whatsapp: '11999999999',
    password: 'secret-123',
    state: 'SP',
    city: 'São Paulo',
    ...overrides,
  };
}
