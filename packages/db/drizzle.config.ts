import { existsSync } from 'node:fs';

import { defineConfig } from 'drizzle-kit';

const envFile = '../../.env';

if (existsSync(envFile)) {
  process.loadEnvFile(envFile);
}

const url = process.env.DATABASE_MIGRATION_URL;

if (!url) {
  throw new Error('No DATABASE_MIGRATION_URL w .env (session pooler, port 5432)');
}

export default defineConfig({
  schema: './src/schemas/index.ts',
  out: './drizzle',
  dialect: 'postgresql',
  dbCredentials: { url },
  casing: 'snake_case',
});
