import { drizzle, type NodePgDatabase } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from './schema.ts';
import { env } from '#root/env.ts';

export const pool = new Pool({ connectionString: env.DATABASE_URL });

pool.on('error', (error) => {
  console.error('Unexpected PostgreSQL pool error:', error);
});

export type DatabaseClient = NodePgDatabase<typeof schema>;

export const db = drizzle(pool, { schema });
