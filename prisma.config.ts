// Prisma CLI does not auto-load .env when prisma.config.ts is present.
// Next.js loads .env natively at runtime; for the CLI we use Node's built-in loader.
import { defineConfig } from 'prisma/config';

try {
  process.loadEnvFile('.env');
} catch {
  // .env may not exist (e.g. CI with real env vars)
}

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
  },
  datasource: {
    url: process.env['DATABASE_URL'],
  },
});
