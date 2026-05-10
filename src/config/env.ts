import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const envSchema = z.object({
  PORT: z.string().default('5000'),
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  LOG_LEVEL: z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace', 'silent']).optional(),
  MONGO_URI: z.string().min(1, 'MONGO_URI is required'),
  ACCESS_TOKEN_SECRET: z.string().min(1, 'ACCESS_TOKEN_SECRET is required'),
  REFRESH_TOKEN_SECRET: z.string().min(1, 'REFRESH_TOKEN_SECRET is required'),
  CLOUD_NAME: z.string().min(1, 'CLOUD_NAME is required'),
  CLOUD_API_KEY: z.string().min(1, 'CLOUD_API_KEY is required'),
  CLOUD_API_SECRET: z.string().min(1, 'CLOUD_API_SECRET is required'),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  // Logger depends on env, so we cannot use it here — fall back to stderr.
  // eslint-disable-next-line no-console
  console.error(
    JSON.stringify({
      level: 'fatal',
      msg: 'invalid environment variables',
      issues: parsed.error.flatten().fieldErrors,
    }),
  );
  process.exit(1);
}

export const env = parsed.data;
