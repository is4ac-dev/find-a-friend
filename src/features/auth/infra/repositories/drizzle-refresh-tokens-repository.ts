import { and, eq, isNull, lt } from 'drizzle-orm';
import type { RefreshToken } from '#features/auth/domain/entities/refresh-token.ts';
import type { RefreshTokensRepository } from '#features/auth/domain/repositories/refresh-tokens-repository.ts';
import { db } from '#modules/shared/database/client.ts';
import { refreshTokens } from '#modules/shared/database/schema.ts';

export class DrizzleRefreshTokensRepository implements RefreshTokensRepository {
  async create(refreshToken: RefreshToken) {
    const [created] = await db.insert(refreshTokens).values(refreshToken).returning();

    return created!;
  }

  async findByTokenHash(tokenHash: string) {
    const [refreshToken] = await db
      .select()
      .from(refreshTokens)
      .where(eq(refreshTokens.tokenHash, tokenHash))
      .limit(1);

    return refreshToken ?? null;
  }

  async revoke(id: string) {
    await db.update(refreshTokens).set({ revokedAt: new Date() }).where(eq(refreshTokens.id, id));
  }

  async revokeAllByOrgId(orgId: string) {
    await db
      .update(refreshTokens)
      .set({ revokedAt: new Date() })
      .where(and(eq(refreshTokens.orgId, orgId), isNull(refreshTokens.revokedAt)));
  }

  async deleteExpiredBefore(date: Date) {
    const deleted = await db
      .delete(refreshTokens)
      .where(lt(refreshTokens.expiresAt, date))
      .returning({ id: refreshTokens.id });

    return deleted.length;
  }
}
