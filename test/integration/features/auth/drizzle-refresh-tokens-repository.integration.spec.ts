import { eq } from 'drizzle-orm';
import { describe, expect, it } from 'vitest';
import { DrizzleRefreshTokensRepository } from '#features/auth/infra/repositories/drizzle-refresh-tokens-repository.ts';
import { db } from '#modules/shared/database/client.ts';
import { refreshTokens } from '#modules/shared/database/schema.ts';
import { createOrg } from '#test/factories/org.ts';
import { createRefreshToken, makeRefreshToken } from '#test/factories/refresh-token.ts';

describe('DrizzleRefreshTokensRepository', () => {
  it('should be able to create a refresh token', async () => {
    const sut = new DrizzleRefreshTokensRepository();
    const org = await createOrg();
    const refreshToken = { ...makeRefreshToken({ orgId: org.id }), revokedAt: null };

    await sut.create(refreshToken);

    const [persisted] = await db
      .select()
      .from(refreshTokens)
      .where(eq(refreshTokens.id, refreshToken.id));

    expect(persisted).toMatchObject(refreshToken);
  });

  it('should be able to find a refresh token by its hash', async () => {
    const sut = new DrizzleRefreshTokensRepository();
    const org = await createOrg();
    const refreshToken = await createRefreshToken({ orgId: org.id, token: 'raw-token' });

    const found = await sut.findByTokenHash(refreshToken.tokenHash);

    expect(found).toMatchObject({ id: refreshToken.id, orgId: org.id, revokedAt: null });
  });

  it('should not be able to find a refresh token with an unknown hash', async () => {
    const sut = new DrizzleRefreshTokensRepository();

    const found = await sut.findByTokenHash('unknown-hash');

    expect(found).toBeNull();
  });

  it('should be able to revoke a refresh token', async () => {
    const sut = new DrizzleRefreshTokensRepository();
    const org = await createOrg();
    const refreshToken = await createRefreshToken({ orgId: org.id });

    await sut.revoke(refreshToken.id);

    const [persisted] = await db
      .select()
      .from(refreshTokens)
      .where(eq(refreshTokens.id, refreshToken.id));

    expect(persisted!.revokedAt).toBeInstanceOf(Date);
  });

  it('should be able to revoke all active refresh tokens of an org', async () => {
    const sut = new DrizzleRefreshTokensRepository();
    const org = await createOrg();
    const otherOrg = await createOrg();
    const first = await createRefreshToken({ orgId: org.id });
    const second = await createRefreshToken({ orgId: org.id });
    const other = await createRefreshToken({ orgId: otherOrg.id });

    await sut.revokeAllByOrgId(org.id);

    const persisted = await db.select().from(refreshTokens);
    const revokedAtOf = (id: string) => persisted.find((item) => item.id === id)!.revokedAt;

    expect(revokedAtOf(first.id)).toBeInstanceOf(Date);
    expect(revokedAtOf(second.id)).toBeInstanceOf(Date);
    expect(revokedAtOf(other.id)).toBeNull();
  });

  it('should be able to delete only the refresh tokens that expired before a date', async () => {
    const sut = new DrizzleRefreshTokensRepository();
    const org = await createOrg();
    const past = new Date(Date.now() - 1000);
    const expired = await createRefreshToken({ orgId: org.id, expiresAt: past });
    const expiredAndRevoked = await createRefreshToken({
      orgId: org.id,
      expiresAt: past,
      revokedAt: past,
    });
    const valid = await createRefreshToken({ orgId: org.id });
    const revoked = await createRefreshToken({ orgId: org.id, revokedAt: past });

    const deletedCount = await sut.deleteExpiredBefore(new Date());

    const remainingIds = (await db.select().from(refreshTokens)).map((item) => item.id);

    expect(deletedCount).toBe(2);
    expect(remainingIds).not.toContain(expired.id);
    expect(remainingIds).not.toContain(expiredAndRevoked.id);
    expect(remainingIds).toEqual(expect.arrayContaining([valid.id, revoked.id]));
  });
});
