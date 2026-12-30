import { describe, expect, it } from 'vitest';
import { ConfigError, loadConfig } from './load-config.js';

const valid = {
  DATABASE_URL: 'postgresql://app:secret-password@localhost:5432/classpilot',
  REDIS_URL: 'redis://localhost:6379',
};

function errorMessage(environment: NodeJS.ProcessEnv): string {
  try {
    loadConfig(environment);
  } catch (error) {
    if (error instanceof ConfigError) return error.message;
    throw error;
  }
  throw new Error('Expected loadConfig to refuse these settings');
}

describe('loadConfig', () => {
  it('returns typed settings, with a default port', () => {
    expect(loadConfig(valid)).toEqual({
      apiPort: 4000,
      databaseUrl: valid.DATABASE_URL,
      redisUrl: valid.REDIS_URL,
    });
  });

  it('turns the port into a number', () => {
    expect(loadConfig({ ...valid, API_PORT: '5000' }).apiPort).toBe(5000);
  });

  it('names every missing setting at once', () => {
    const message = errorMessage({});

    expect(message).toContain('DATABASE_URL');
    expect(message).toContain('REDIS_URL');
  });

  it.each(['', '0', '65536', 'abc', '40.5'])('refuses the port "%s"', (port) => {
    expect(errorMessage({ ...valid, API_PORT: port })).toContain('API_PORT');
  });

  it('refuses an address for a different kind of database', () => {
    const message = errorMessage({ ...valid, DATABASE_URL: 'mongodb://localhost/classpilot' });

    expect(message).toContain('DATABASE_URL');
  });

  it('never shows a password in the error', () => {
    const message = errorMessage({
      ...valid,
      DATABASE_URL: 'mysql://app:secret-password@localhost',
    });

    expect(message).not.toContain('secret-password');
  });
});
