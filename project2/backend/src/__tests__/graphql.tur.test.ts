import { beforeEach, describe, expect, it, vi } from 'vitest';
import request from 'supertest';
import { mockPool } from './helpers/mockDb.js';
import jwt from 'jsonwebtoken';

process.env.VITEST = 'true';
process.env.JWT_SECRET = 'test-secret';
process.env.COOKIE_NAME = 'turapp_jwt';
process.env.CORS_ORIGIN = 'http://localhost:5173';

vi.mock('../../src/db.js', () => ({ pool: mockPool }));
import { createApp } from '../index.js';

describe('Query.tur', () => {
  beforeEach(() => mockPool.query.mockReset());

  it('returnerer tur + isFavourite=false uten cookie', async () => {
    // Mock én SELECT for tur
    mockPool.query.mockResolvedValueOnce({
      rows: [{
        id: 1,
        navn: 'Besseggen',          // bruk samme navn som resolveren forventer/mapper
        lokasjon: 'Lom',
        turtype: 'FOT',
        lengde_km: 13.5,
        hoydemeter: 1000,
        tid: '360',
        vanskelighetsgrad: 'KREVENDE',
        bilder_sti: null,
        bilder_galleri: null,
      }],
    });

    const app = await createApp();
    const res = await request(app)
      .post('/graphql')
      .send({ query: `query($id: ID!){ tur(id:$id){ id navn isFavourite } }`, variables: { id: 1 } });

    expect(res.status).toBe(200);
    expect(res.body.errors).toBeUndefined();
    // Ikke test på et annet navn enn det du mocker :)
    expect(res.body.data.tur).toEqual({ id: '1', navn: 'Besseggen', isFavourite: false });
  });

  it('tur: isFavourite=true når innlogget og finnes i DB', async () => {
  
  mockPool.query.mockResolvedValueOnce({
      rows: [{
        id: 1,
        navn: 'Besseggen',          // bruk samme navn som resolveren forventer/mapper
        lokasjon: 'Lom',
        turtype: 'FOT',
        lengde_km: 13.5,
        hoydemeter: 1000,
        tid: '360',
        vanskelighetsgrad: 'KREVENDE',
        bilder_sti: null,
        bilder_galleri: null,
        is_favourite: true,
      }],
    });
  
  mockPool.query.mockResolvedValueOnce({ rows: [{ exists: true }] });

    const app = await createApp();
    const token = jwt.sign({ uid: 1 }, process.env.JWT_SECRET!);
    const res = await request(app)
    .post('/graphql')
    .set('Cookie', [`${process.env.COOKIE_NAME}=${token}`])
    .send({ query: 'query{ tur(id:1){ id isFavourite } }' });

    expect(res.status).toBe(200);
    expect(res.body.errors).toBeUndefined();
    expect(res.body.data.tur).toEqual({ id: '1', isFavourite: true });
});
});

