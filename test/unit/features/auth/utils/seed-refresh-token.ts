import { randomUUID } from 'node:crypto';
import type { RefreshToken } from '#features/auth/domain/entities/refresh-token.ts';
import { hashToken } from '#test/helpers/hash-token.ts';
import type { InMemoryRefreshTokensRepository } from '../in-memory-refresh-tokens-repository.ts';

type SeedRefreshTokenOverrides = Partial<Omit<RefreshToken, 'tokenHash'>> & { token?: string };

export async function seedRefreshToken(
  refreshTokensRepository: InMemoryRefreshTokensRepository,
  { token = 'raw-refresh-token', ...overrides }: SeedRefreshTokenOverrides = {},
) {
  const stored = await refreshTokensRepository.create({
    id: randomUUID(),
    orgId: randomUUID(),
    tokenHash: hashToken(token),
    expiresAt: new Date(Date.now() + 60_000),
    revokedAt: null,
    ...overrides,
  });

  return { token, stored };
}
