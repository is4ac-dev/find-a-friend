import { compare } from 'bcrypt';
import type { OrgsRepository } from '#features/orgs/domain/repositories/orgs-repository.ts';
import { InvalidCredentialsError } from '../errors/invalid-credentials-error.ts';

export type AuthenticateOrgInput = {
  email: string;
  password: string;
};

export class AuthenticateOrgUseCase {
  constructor(private readonly orgsRepository: OrgsRepository) {}

  async execute(input: AuthenticateOrgInput) {
    const email = input.email.trim().toLowerCase();

    const foundOrg = await this.orgsRepository.findByEmail(email);

    if (!foundOrg || !(await compare(input.password, foundOrg.password))) {
      throw new InvalidCredentialsError();
    }

    const { password, ...org } = foundOrg;

    return { org };
  }
}
