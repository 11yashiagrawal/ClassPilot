import { styleText } from 'node:util';
import { z } from 'zod';

const environmentSchema = z.object({
  API_PORT: z.coerce.number().int().min(1).max(65535).default(4000),
  DATABASE_URL: z.url({
    // protocol: /^postgres(ql)?$/,
    error: 'must be a PostgreSQL address, such as postgresql://user:password@host:5432/database',
  }),
  REDIS_URL: z.url({
    protocol: /^rediss?$/,
    error: 'must be a Redis address, such as redis://localhost:6379',
  }),
});

export interface Config {
  apiPort: number;
  databaseUrl: string;
  redisUrl: string;
}

export class ConfigError extends Error {
  override name = 'ConfigError';
}

/**
 * Reads and checks every setting once, at start-up. A wrong setting stops the app here,
 * before any user reaches it. The error names all the wrong settings but never their
 * values, because the values contain passwords.
 */
export function loadConfig(environment: NodeJS.ProcessEnv = process.env): Config {
  const result = environmentSchema.safeParse(environment);

  if (!result.success) {
    const problems = result.error.issues.map(
      (issue) => `  ${issue.path.join('.')}: ${issue.message}`,
    );
    throw new ConfigError(`Wrong or missing settings:\n${problems.join('\n')}`);
  }

  return {
    apiPort: result.data.API_PORT,
    databaseUrl: result.data.DATABASE_URL,
    redisUrl: result.data.REDIS_URL,
  };
}

/** For the file that starts an app: prints a wrong setting in red and stops, without a stack trace. */
export function loadConfigOrExit(): Config {
  try {
    return loadConfig();
  } catch (error) {
    if (!(error instanceof ConfigError)) throw error;
    // Coloured line by line, because `pnpm dev` resets the colour at the end of each line.
    for (const line of `✗ ${error.message}`.split('\n')) {
      console.error(styleText('red', line, { stream: process.stderr }));
    }
    process.exit(1);
  }
}
