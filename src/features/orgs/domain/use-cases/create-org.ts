import { randomUUID } from 'node:crypto';
import { hash } from 'bcrypt';
import { OrgAlreadyExistsError } from '../errors/org-already-exists-error.ts';
import type { OrgsRepository } from '../repositories/orgs-repository.ts';

export type CreateOrgInput = {
  authorName: string;
  email: string;
  whatsapp: string;
  password: string;
  state: string;
  city: string;
};

export class CreateOrgUseCase {
  constructor(private readonly orgsRepository: OrgsRepository) {}

  async execute(input: CreateOrgInput) {
    const email = input.email.trim().toLowerCase();

    const orgWithSameEmail = await this.orgsRepository.findByEmail(email);

    if (orgWithSameEmail) {
      throw new OrgAlreadyExistsError();
    }

    const { password, ...createdOrg } = await this.orgsRepository.create({
      id: randomUUID(),
      authorName: input.authorName,
      email,
      whatsapp: input.whatsapp,
      password: await hash(input.password, 10),
      state: input.state.toUpperCase(),
      city: input.city,
    });

    return { createdOrg };
  }
}
