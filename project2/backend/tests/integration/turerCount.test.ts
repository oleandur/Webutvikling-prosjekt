import { beforeEach, describe, expect, it, vi } from 'vitest';
import request from 'supertest';
import { mockPool } from '../helpers/mockDb.js';

process.env.VITEST = 'true';
process.env.JWT_SECRET = process.env.JWT_SECRET || 'test-secret';
process.env.COOKIE_NAME = process.env.COOKIE_NAME || 'auth';

vi.mock('../../src/common/db.js', () => ({ pool: mockPool }));

import { start } from '../helpers/testServer.js';

describe('Query.turerCount (integration)', () => {
    beforeEach(() => mockPool.query.mockReset());

    it('returnerer antall basert på filtrering', async () => {
        // resolver returns rows[0].c
        mockPool.query.mockResolvedValueOnce({ rows: [{ c: 42 }] });

        const app = await start();
        const query = `
      query GetTurerCount($sok: String, $type: TurType, $lokasjon: String) {
        turerCount(sok: $sok, type: $type, lokasjon: $lokasjon)
      }`;
        const res = await request(app)
            .post('/graphql')
            .send({ query, variables: { sok: 'Bergen', type: 'FOT', lokasjon: 'Bergen' } });

        expect(res.status).toBe(200);
        expect(res.body.errors).toBeUndefined();
        expect(res.body.data.turerCount).toBe(42);
        expect(mockPool.query).toHaveBeenCalled();
    });
});
