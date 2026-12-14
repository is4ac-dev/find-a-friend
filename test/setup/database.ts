import { afterAll, beforeEach } from 'vitest';
import { pool } from '#modules/shared/database/client.ts';
import { resetDatabase } from '../helpers/database.ts';

beforeEach(async () => {
  await resetDatabase();
});

afterAll(async () => {
  await pool.end();
});
