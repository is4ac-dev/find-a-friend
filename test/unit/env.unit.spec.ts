import { afterEach, describe, expect, it, vi } from 'vitest';

async function loadEnv() {
  vi.resetModules();

  return import('#root/env.ts');
}

describe('env', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('applies defaults for optional variables', async () => {
    vi.stubEnv('PORT', undefined);

    const { env } = await loadEnv();

    expect(env.PORT).toBe(3000);
  });

  it('coerces PORT to a number', async () => {
    vi.stubEnv('PORT', '4321');

    const { env } = await loadEnv();

    expect(env.PORT).toBe(4321);
  });

  it('throws when DATABASE_URL is invalid', async () => {
    vi.stubEnv('DATABASE_URL', 'not-a-url');
    vi.spyOn(console, 'error').mockImplementation(() => {});

    await expect(loadEnv()).rejects.toThrow();
  });
});
