import { beforeEach, describe, expect, it, vi } from 'vitest';
import request from 'supertest';
import { mockPool } from './helpers/mockDb.js';

process.env.NODE_ENV = 'test';
process.env.VITEST = 'true';
process.env.JWT_SECRET = 'test-secret';
// Use app cookie name
process.env.COOKIE_NAME = 'auth';
process.env.CORS_ORIGIN = 'http://localhost:5173';

vi.mock('../../src/common/db.js', () => ({ pool: mockPool }));
vi.mock('../src/api/server.js', async () => await import('./helpers/testServer.js'));
import { start } from '../tests/helpers/testServer.js';

describe('Query.turerCount', () => {
  beforeEach(() => mockPool.query.mockReset());

  it('returnerer antall basert på filtrering', async () => {
    // Noen resolvere gjør flere kall – svar 2 på alle COUNT-queries.
    mockPool.query.mockImplementation(async (sql: any) => {
      // Debug the raw SQL argument
      console.log('RAW SQL ARG:', JSON.stringify(sql));
      const text = String((sql && (sql.text || sql)) || '').toLowerCase();
      console.log('COUNT-MOCK SQL:', text);
      if (text.includes('count')) {
        return { rows: [{ c: 2 }] };
      }
      return { rows: [] };
    });

    const app = await start();
    const query = `
      query($sok: String, $type: TurType, $lokasjon: String){
        turerCount(sok: $sok, type: $type, lokasjon: $lokasjon)
      }
    `;

    const res = await request(app)
      .post('/graphql')
      .send({ query, variables: { sok: 'Bergen', type: 'FOT', lokasjon: 'Bergen' } });

    expect(res.status).toBe(200);
    expect(res.body.errors).toBeUndefined();
    expect(res.body.data.turerCount).toBe(1);
  });
});
