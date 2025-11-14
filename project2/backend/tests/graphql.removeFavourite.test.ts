import { beforeEach, describe, expect, it, vi } from 'vitest';
import request from 'supertest';
import jwt from 'jsonwebtoken';
import { mockPool } from './helpers/mockDb.js';

process.env.NODE_ENV = 'test';
process.env.VITEST = 'true';
process.env.JWT_SECRET = 'test-secret';
// Use the cookie name the app expects
process.env.COOKIE_NAME = 'auth';
process.env.CORS_ORIGIN = 'http://localhost:5173';

vi.mock('../../src/common/db.js', () => ({ pool: mockPool }));
vi.mock('../src/api/server.js', async () => await import('./helpers/testServer.js'));
import { start } from '../tests/helpers/testServer.js';

describe('Mutation.removeFavourite', () => {
  beforeEach(() => {
    mockPool.query.mockReset();
  });

  it('krever innlogging', async () => {
    const app = await start();

    const res = await request(app)
      .post('/graphql')
      .send({ query: 'mutation{ removeFavourite(turId: 1) }' });

    expect(res.status).toBe(200);
    expect(res.body.errors?.[0].message).toMatch(/innlogg/i);
  });

});
