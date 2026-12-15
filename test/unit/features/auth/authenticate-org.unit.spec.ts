import { describe, expect, it } from 'vitest';
import { InvalidCredentialsError } from '#features/auth/domain/errors/invalid-credentials-error.ts';
import { makeAuthenticateOrgInput } from './utils/make-authenticate-org-input.ts';
import { makeSut } from './utils/make-sut.ts';
import { seedOrg } from './utils/seed-org.ts';

describe('AuthenticateOrgUseCase', () => {
  it('should be able to authenticate an org without exposing the password', async () => {
    const { sut, orgsRepository } = makeSut();
    const seeded = await seedOrg(orgsRepository);

    const { org } = await sut.execute(makeAuthenticateOrgInput());

    expect(org).toMatchObject({ id: seeded.id, email: 'maria@example.com' });
    expect(org).not.toHaveProperty('password');
  });

  it('should be able to authenticate with an email in a different case', async () => {
    const { sut, orgsRepository } = makeSut();
    const seeded = await seedOrg(orgsRepository);

    const { org } = await sut.execute(makeAuthenticateOrgInput({ email: '  MARIA@Example.com ' }));

    expect(org.id).toBe(seeded.id);
  });

  it('should not be able to authenticate with an unknown email', async () => {
    const { sut } = makeSut();

    await expect(sut.execute(makeAuthenticateOrgInput())).rejects.toBeInstanceOf(
      InvalidCredentialsError,
    );
  });

  it('should not be able to authenticate with a wrong password', async () => {
    const { sut, orgsRepository } = makeSut();
    await seedOrg(orgsRepository);

    await expect(
      sut.execute(makeAuthenticateOrgInput({ password: 'wrong-password' })),
    ).rejects.toBeInstanceOf(InvalidCredentialsError);
  });
});
