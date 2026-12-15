import { randomBytes, randomUUID } from 'node:crypto';
import { db } from '#modules/shared/database/client.ts';
import { refreshTokens } from '#modules/shared/database/schema.ts';
import { hashToken } from '#test/helpers/hash-token.ts';

type NewRefreshToken = typeof refreshTokens.$inferInsert;

type RefreshTokenOverrides = Partial<NewRefreshToken> &
  Pick<NewRefreshToken, 'orgId'> & { token?: string };

const SEVEN_DAYS_IN_MS = 7 * 24 * 60 * 60 * 1000;

export function makeRefreshToken({
  token = randomBytes(32).toString('base64url'),
  ...overrides
}: RefreshTokenOverrides): NewRefreshToken {
  return {
    id: randomUUID(),
    tokenHash: hashToken(token),
    expiresAt: new Date(Date.now() + SEVEN_DAYS_IN_MS),
    ...overrides,
  };
}

export async function createRefreshToken(overrides: RefreshTokenOverrides) {
  const [refreshToken] = await db
    .insert(refreshTokens)
    .values(makeRefreshToken(overrides))
    .returning();

  return refreshToken!;
}
