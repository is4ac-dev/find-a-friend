import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z.enum(['DEV', 'HLG', 'PROD']).default('DEV'),
  HOST: z.coerce.string().default('0.0.0.0'),
  PORT: z.coerce.number().default(3000),
  DATABASE_URL: z.url(),
  JWT_SECRET: z.string().min(1),
});

const envTransaction = envSchema.safeParse(process.env);

if (!envTransaction.success) {
  console.error('⚠ Invalid environment variables!\n', z.prettifyError(envTransaction.error));

  throw envTransaction.error;
}

export const env = envTransaction.data;
