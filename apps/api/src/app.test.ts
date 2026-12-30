import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp } from './app.js';

describe('api', () => {
  it('says which service it is', async () => {
    const response = await request(createApp()).get('/');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ service: 'classpilot-api' });
  });

  it('answers an unknown address with JSON, not an HTML page', async () => {
    const response = await request(createApp()).get('/nothing-here');

    expect(response.status).toBe(404);
    expect(response.body).toEqual({ error: 'Not found' });
  });
});
