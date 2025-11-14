import { beforeEach, describe, expect, it, vi } from 'vitest';
import request from 'supertest';
import jwt from 'jsonwebtoken';
import { mockPool } from '../helpers/mockDb.js';

process.env.VITEST = 'true';
process.env.JWT_SECRET = process.env.JWT_SECRET || 'test-secret';
process.env.COOKIE_NAME = process.env.COOKIE_NAME || 'auth';

vi.mock('../../src/common/db.js', () => ({ pool: mockPool }));

import { start } from '../helpers/testServer.js';

describe('Query.tur (integration)', () => {
    beforeEach(() => mockPool.query.mockReset());

    it('returnerer tur + isFavourite=false uten cookie', async () => {
        mockPool.query.mockResolvedValueOnce({
            rows: [{
                id: 1,
                navn: 'Besseggen',
                lokasjon: 'Lom',
                turtype: 'FOT',
                lengde_km: 13.5,
                hoydemeter: 1000,
                tid: '360',
                vanskelighetsgrad: 'KREVENDE',
                bilder_sti: null,
                bilder_galleri: null,
            }]
        });

        const app = await start();
        const res = await request(app)
            .post('/graphql')
            .send({ query: `query($id: ID!){ tur(id:$id){ id navn isFavourite } }`, variables: { id: 1 } });

        expect(res.status).toBe(200);
        expect(res.body.errors).toBeUndefined();
        expect(res.body.data.tur).toEqual({ id: '1', navn: 'Besseggen', isFavourite: false });
    });

    it('tur: isFavourite=true når innlogget og finnes i DB', async () => {
        mockPool.query.mockResolvedValueOnce({
            rows: [{
                id: 1,
                navn: 'Besseggen',
                lokasjon: 'Lom',
                turtype: 'FOT',
                lengde_km: 13.5,
                hoydemeter: 1000,
                tid: '360',
                vanskelighetsgrad: 'KREVENDE',
                bilder_sti: null,
                bilder_galleri: null,
                is_favourite: true,
            }]
        });

        // second query for existence check
        mockPool.query.mockResolvedValueOnce({ rows: [{ exists: true }] });

        const app = await start();
        const token = jwt.sign({ uid: '1' }, process.env.JWT_SECRET as string);
        const res = await request(app)
            .post('/graphql')
            .set('x-test-user-id', '1')
            .set('Cookie', [`${process.env.COOKIE_NAME}=${token}`])
            .send({ query: 'query{ tur(id:1){ id isFavourite } }' });

        expect(res.status).toBe(200);
        expect(res.body.errors).toBeUndefined();
        expect(res.body.data.tur).toEqual({ id: '1', isFavourite: true });
    });
});
