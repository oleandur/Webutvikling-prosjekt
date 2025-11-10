import { beforeEach, describe, expect, it, vi } from 'vitest';
import request from 'supertest';
import jwt from 'jsonwebtoken';
import { mockPool } from './helpers/mockDb.js';

// CRITICAL: Set env vars BEFORE any imports that use them
process.env.VITEST = 'true';
process.env.JWT_SECRET = 'test-secret';
process.env.COOKIE_NAME = 'turapp_jwt';
process.env.CORS_ORIGIN = 'http://localhost:5173';

vi.mock('../../src/db.js', () => ({ pool: mockPool }));

// Import AFTER setting environment variables
import { createApp } from '../index.js';


it('removeFavourite: krever innlogging', async () => {
  const app = await createApp();
  const res = await request(app)
    .post('/graphql')
    .send({ query: 'mutation{ removeFavourite(turId: 1) }' });

  expect(res.status).toBe(200);
  expect(res.body.errors?.[0].message).toMatch(/innlogging/i);
});

it('removeFavourite: lykkes med innlogging', async () => {
  mockPool.query.mockResolvedValueOnce({ rows: [] });

  const app = await createApp();
  const token = jwt.sign({ uid: 1 }, process.env.JWT_SECRET!);
  const res = await request(app)
    .post('/graphql')
    .set('Cookie', [`${process.env.COOKIE_NAME}=${token}`])
    .send({
      query: 'mutation($id:Int!){ removeFavourite(turId:$id) }',
      variables: { id: 123 },
    });

  expect(res.status).toBe(200);
  expect(res.body.errors).toBeUndefined();
  expect(res.body.data.removeFavourite).toBe(true);
});
