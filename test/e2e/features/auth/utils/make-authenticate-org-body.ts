export function makeAuthenticateOrgBody(overrides: Record<string, unknown> = {}) {
  return {
    email: 'maria@example.com',
    password: 'secret-123',
    ...overrides,
  };
}
