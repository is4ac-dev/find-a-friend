import { compare } from 'bcrypt';
import { describe, expect, it } from 'vitest';
import { OrgAlreadyExistsError } from '#features/orgs/domain/errors/org-already-exists-error.ts';
import { expectUuid } from './utils/expect-uuid.ts';
import { makeCreateOrgInput } from './utils/make-create-org-input.ts';
import { makeSut } from './utils/make-sut.ts';

describe('CreateOrgUseCase', () => {
  it('should be able to create an org and return it', async () => {
    const { sut } = makeSut();

    const { createdOrg } = await sut.execute(makeCreateOrgInput());

    expect(createdOrg).toMatchObject({
      id: expectUuid(),
      authorName: 'Maria Silva',
      email: 'maria@example.com',
      whatsapp: '11999999999',
      state: 'SP',
      city: 'São Paulo',
    });
  });

  it('should be able to store the password hashed', async () => {
    const { sut, orgsRepository } = makeSut();
    const input = makeCreateOrgInput();

    await sut.execute(input);

    const [stored] = orgsRepository.items;

    expect(await compare(input.password, stored!.password)).toBe(true);
  });

  it('should be able to normalize the state to uppercase', async () => {
    const { sut } = makeSut();

    const { createdOrg } = await sut.execute(makeCreateOrgInput({ state: 'rj' }));

    expect(createdOrg.state).toBe('RJ');
  });

  it('should be able to normalize the email to lowercase and trim it', async () => {
    const { sut } = makeSut();

    const { createdOrg } = await sut.execute(makeCreateOrgInput({ email: '  Maria@Example.COM ' }));

    expect(createdOrg.email).toBe('maria@example.com');
  });

  it('should not be able to create an org with an email already registered', async () => {
    const { sut } = makeSut();
    await sut.execute(makeCreateOrgInput());

    await expect(sut.execute(makeCreateOrgInput())).rejects.toBeInstanceOf(OrgAlreadyExistsError);
  });

  it('should not be able to create an org with an email that differs only by case', async () => {
    const { sut } = makeSut();
    await sut.execute(makeCreateOrgInput());

    await expect(
      sut.execute(makeCreateOrgInput({ email: 'MARIA@example.com' })),
    ).rejects.toBeInstanceOf(OrgAlreadyExistsError);
  });
});
