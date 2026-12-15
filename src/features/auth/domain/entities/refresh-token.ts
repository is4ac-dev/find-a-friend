export type RefreshToken = {
  id: string;
  orgId: string;
  tokenHash: string;
  expiresAt: Date;
  revokedAt: Date | null;
  createdAt?: Date | undefined;
};
