import { beforeEach, describe, expect, it, vi } from 'vitest';
import request from 'supertest';
import jwt from 'jsonwebtoken';
import { mockPool } from './helpers/mockDb.js';

process.env.VITEST = 'true';
process.env.JWT_SECRET = 'test-secret';
process.env.COOKIE_NAME = 'turapp_jwt';
process.env.CORS_ORIGIN = 'http://localhost:5173';

vi.mock('../../src/db.js', () => ({ pool: mockPool }));


import { createApp } from '../index.js';

describe('Mutation.addFavourite', () => {
  beforeEach(() => mockPool.query.mockReset());

  it('krever innlogging og skriver til favourites', async () => {
    mockPool.query.mockResolvedValueOnce({ rows: [] });

    const app = await createApp();


    const token = jwt.sign({ uid: '1' }, process.env.JWT_SECRET!);
    
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET!);
    console.log('Token decoded:', decoded);

    const res = await request(app)
    .post('/graphql')
    .set('Cookie', `${process.env.COOKIE_NAME}=${token}`)
    .send({
        query: `mutation($id:Int!){ addFavourite(turId:$id) }`,
        variables: { id: 123 },
    });

    console.log('Response body:', JSON.stringify(res.body, null, 2));
    
    expect(res.status).toBe(200);
    expect(res.body.errors).toBeUndefined();
    expect(res.body.data.addFavourite).toBe(true);
  });

  it('feiler uten innlogging', async () => {
    const app = await createApp();
    const res = await request(app)
      .post('/graphql')
      .send({ query: `mutation{ addFavourite(turId: 1) }` });

    expect(res.status).toBe(200);
    expect(res.body.errors?.[0].message).toMatch(/innlogging/i);
  });
});