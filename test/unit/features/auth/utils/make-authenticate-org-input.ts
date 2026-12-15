import type { AuthenticateOrgInput } from '#features/auth/domain/use-cases/authenticate-org.ts';

export function makeAuthenticateOrgInput(
  overrides: Partial<AuthenticateOrgInput> = {},
): AuthenticateOrgInput {
  return {
    email: 'maria@example.com',
    password: 'secret-123',
    ...overrides,
  };
}
