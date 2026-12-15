import { pool } from '#modules/shared/database/client.ts';
import { makeDeleteExpiredRefreshTokensUseCase } from '#features/auth/factories/make-delete-expired-refresh-tokens-use-case.ts';

try {
  const { deletedCount } = await makeDeleteExpiredRefreshTokensUseCase().execute();

  console.log(`Deleted ${deletedCount} expired refresh token(s).`);
} finally {
  await pool.end();
}
