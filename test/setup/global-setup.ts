import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import { Client, Pool } from 'pg';
import type { TestProject } from 'vitest/node';

export default async function setup(project: TestProject) {
  const url = new URL(project.config.env.DATABASE_URL!);
  const databaseName = url.pathname.slice(1);

  if (!databaseName.endsWith('_test')) {
    throw new Error(`Refusing to run tests against "${databaseName}": test database name must end with "_test".`);
  }

  const admin = new Client({ connectionString: new URL('/postgres', url).toString() });
  await admin.connect();

  try {
    const { rowCount } = await admin.query('SELECT 1 FROM pg_database WHERE datname = $1', [databaseName]);

    if (!rowCount) {
      await admin.query(`CREATE DATABASE "${databaseName}"`);
    }
  } finally {
    await admin.end();
  }

  const pool = new Pool({ connectionString: url.toString() });

  try {
    await migrate(drizzle(pool), { migrationsFolder: './migrations' });
  } finally {
    await pool.end();
  }
}
