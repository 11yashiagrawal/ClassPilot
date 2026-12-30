import { styleText } from 'node:util';
import { loadConfigOrExit } from '@classpilot/config';
import { Redis } from 'ioredis';
import { Client } from 'pg';

// Run with `pnpm check:services`. It proves that the addresses in .env really work.

const TIMEOUT_MS = 3000;

async function checkPostgres(url: string): Promise<string> {
  const client = new Client({ connectionString: url, connectionTimeoutMillis: TIMEOUT_MS });
  try {
    await client.connect();
    const { rows } = await client.query<{ user: string; database: string; version: string }>(
      `SELECT current_user AS "user", current_database() AS database,
              current_setting('server_version') AS version`,
    );
    const row = rows[0];
    if (!row) throw new Error('PostgreSQL returned no rows');
    return `version ${row.version}, user ${row.user}, database ${row.database}`;
  } finally {
    await client.end();
  }
}

async function checkRedis(url: string): Promise<string> {
  const redis = new Redis(url, {
    lazyConnect: true,
    connectTimeout: TIMEOUT_MS,
    maxRetriesPerRequest: 0,
    retryStrategy: () => null,
  });
  // connect() only says "Connection is closed". The real reason arrives in this event.
  let reason: unknown;
  redis.on('error', (error) => (reason = error));
  try {
    await redis.connect().catch((error: unknown) => {
      throw reason ?? error;
    });
    await redis.ping();
    const [, policy] = (await redis.config('GET', 'maxmemory-policy')) as string[];
    if (policy !== 'noeviction') {
      throw new Error(`maxmemory-policy is ${policy}, but must be noeviction to keep waiting jobs`);
    }
    return 'answers, and keeps waiting jobs when memory is full';
  } finally {
    redis.disconnect();
  }
}

const config = loadConfigOrExit();
const checks = [
  { name: 'PostgreSQL', run: () => checkPostgres(config.databaseUrl) },
  { name: 'Redis', run: () => checkRedis(config.redisUrl) },
];

for (const { name, run } of checks) {
  try {
    const details = await run();
    console.log(styleText('green', `✓ ${name}: ${details}`));
  } catch (error) {
    process.exitCode = 1;
    const reason = error instanceof AggregateError ? error.errors[0] : error;
    const message = reason instanceof Error ? reason.message : String(reason);
    console.error(styleText('red', `✗ ${name}: ${message}`, { stream: process.stderr }));
  }
}
