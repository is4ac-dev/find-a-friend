import type { Org } from '#features/orgs/domain/entities/org.ts';

export class InMemoryOrgsRepository {
  items: Org[] = [];

  async findByEmail(email: string) {
    return this.items.find((org) => org.email === email) ?? null;
  }

  async create(org: Org) {
    this.items.push(org);

    return org;
  }
}
