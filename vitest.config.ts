import { defineConfig } from 'vitest/config';

const TEST_DATABASE_URL = 'postgresql://postgres:postgres@localhost:5432/find_a_friend_test';

const baseEnv = {
  NODE_ENV: 'DEV',
  DATABASE_URL: TEST_DATABASE_URL,
  JWT_SECRET: 'test-jwt-secret',
};

const databaseProject = {
  globalSetup: ['./test/setup/global-setup.ts'],
  setupFiles: ['./test/setup/database.ts'],
  fileParallelism: false,
  testTimeout: 15_000,
  hookTimeout: 30_000,
};

export default defineConfig({
  test: {
    env: baseEnv,
    coverage: {
      provider: 'v8',
      include: ['src/**/*.ts'],
      exclude: ['src/server.ts'],
    },
    projects: [
      {
        extends: true,
        test: {
          name: 'unit',
          include: ['test/unit/**/*.unit.spec.ts'],
        },
      },
      {
        extends: true,
        test: {
          name: 'integration',
          include: ['test/integration/**/*.integration.spec.ts'],
          ...databaseProject,
        },
      },
      {
        extends: true,
        test: {
          name: 'e2e',
          include: ['test/e2e/**/*.e2e.spec.ts'],
          ...databaseProject,
        },
      },
    ],
  },
});
