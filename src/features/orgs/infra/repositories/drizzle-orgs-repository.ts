import { eq } from 'drizzle-orm';
import type { Org } from '#features/orgs/domain/entities/org.ts';
import type { OrgsRepository } from '#features/orgs/domain/repositories/orgs-repository.ts';
import { db } from '#modules/shared/database/client.ts';
import { orgs } from '#modules/shared/database/schema.ts';

export class DrizzleOrgsRepository implements OrgsRepository {
  async findByEmail(email: string) {
    const [org] = await db.select().from(orgs).where(eq(orgs.email, email)).limit(1);

    return org ?? null;
  }

  async create(org: Org) {
    const [created] = await db.insert(orgs).values(org).returning();

    return created!;
  }
}
