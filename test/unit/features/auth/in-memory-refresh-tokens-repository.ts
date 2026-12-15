import type { RefreshToken } from '#features/auth/domain/entities/refresh-token.ts';

export class InMemoryRefreshTokensRepository {
  items: RefreshToken[] = [];

  async create(refreshToken: RefreshToken) {
    this.items.push(refreshToken);

    return refreshToken;
  }

  async findByTokenHash(tokenHash: string) {
    return this.items.find((item) => item.tokenHash === tokenHash) ?? null;
  }

  async revoke(id: string) {
    const refreshToken = this.items.find((item) => item.id === id);

    if (refreshToken) {
      refreshToken.revokedAt = new Date();
    }
  }

  async revokeAllByOrgId(orgId: string) {
    for (const item of this.items) {
      if (item.orgId === orgId && !item.revokedAt) {
        item.revokedAt = new Date();
      }
    }
  }

  async deleteExpiredBefore(date: Date) {
    const before = this.items.length;

    this.items = this.items.filter((item) => item.expiresAt.getTime() > date.getTime());

    return before - this.items.length;
  }
}
