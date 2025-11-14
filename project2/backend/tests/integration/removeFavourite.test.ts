import { beforeEach, describe, expect, it, vi } from 'vitest';
import request from 'supertest';
import jwt from 'jsonwebtoken';
import { mockPool } from '../helpers/mockDb.js';

// env
process.env.VITEST = 'true';
process.env.JWT_SECRET = process.env.JWT_SECRET || 'test-secret';
process.env.COOKIE_NAME = process.env.COOKIE_NAME || 'auth';

vi.mock('../../src/common/db.js', () => ({ pool: mockPool }));

import { start } from '../helpers/testServer.js';

describe('removeFavourite (integration)', () => {
    beforeEach(() => mockPool.query.mockReset());

    it('krever innlogging', async () => {
        const app = await start();
        const res = await request(app)
            .post('/graphql')
            .send({ query: 'mutation{ removeFavourite(turId: 1) }' });

        expect(res.status).toBe(200);
        expect(res.body.errors).toBeDefined();
    });

    it('lykkes med innlogging', async () => {
        mockPool.query.mockResolvedValueOnce({ rows: [] });

        const app = await start();
        const token = jwt.sign({ uid: '1' }, process.env.JWT_SECRET!);
        const res = await request(app)
            .post('/graphql')
            // force user id in test context to avoid cookie parsing differences
            .set('x-test-user-id', '1')
            .set('Cookie', `${process.env.COOKIE_NAME}=${token}`)
            .send({
                query: 'mutation($id:Int!){ removeFavourite(turId:$id) }',
                variables: { id: 123 },
            });

        expect(res.status).toBe(200);
        expect(res.body.errors).toBeUndefined();
        expect(res.body.data.removeFavourite).toBe(true);
    });
});
