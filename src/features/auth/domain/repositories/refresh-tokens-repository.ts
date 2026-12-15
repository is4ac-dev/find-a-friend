import type { RefreshToken } from '../entities/refresh-token.ts';

export interface RefreshTokensRepository {
  create(refreshToken: RefreshToken): Promise<RefreshToken>;
  findByTokenHash(tokenHash: string): Promise<RefreshToken | null>;
  revoke(id: string): Promise<void>;
  revokeAllByOrgId(orgId: string): Promise<void>;
  deleteExpiredBefore(date: Date): Promise<number>;
}
