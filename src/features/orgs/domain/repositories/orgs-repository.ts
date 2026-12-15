import type { Org } from '../entities/org.ts';

export interface OrgsRepository {
  findByEmail(email: string): Promise<Org | null>;
  create(org: Org): Promise<Org>;
}
