import { beforeEach, describe, expect, it, vi } from 'vitest';
import request from 'supertest';
import { mockPool } from './helpers/mockDb.js';

// 1) env før import
process.env.VITEST = 'true';
process.env.JWT_SECRET = 'test-secret';
process.env.COOKIE_NAME = 'turapp_jwt';
process.env.CORS_ORIGIN = 'http://localhost:5173';

vi.mock('../../src/db.js', () => ({ pool: mockPool }));

// 3) importer createApp ETTER mocking/env
import { createApp } from '../index.js';

describe('Query.turerCount', () => {
  beforeEach(() => {
    mockPool.query.mockReset();
  });

  it('returnerer antall basert på filtrering', async () => {
    // match det resolveren din faktisk leser fra (vanlig: rows[0].count)
    mockPool.query.mockResolvedValueOnce({ rows: [{ c: 42 }] });

    const app = await createApp();
    const query = `
      query GetTurerCount($sok: String, $type: TurType, $lokasjon: String) {
        turerCount(sok: $sok, type: $type, lokasjon: $lokasjon)
      }`;
    const res = await request(app)
      .post('/graphql')
      .send({ query, variables: { sok: 'Bergen', type: 'FOT', lokasjon: 'Bergen' } });

    // debug ved behov: console.log(res.body);

    expect(res.status).toBe(200);
    expect(res.body.errors).toBeUndefined();
    expect(res.body.data.turerCount).toBe(42);
    expect(mockPool.query).toHaveBeenCalledTimes(1);
  });
});
