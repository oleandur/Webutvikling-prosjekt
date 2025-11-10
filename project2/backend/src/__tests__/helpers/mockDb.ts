import { vi } from 'vitest';
/* import { pool } from '../../db.js' */

    

type QueryResult = { rows: any[] };
type QueryFn = (sql: any, params?: any[]) => Promise<QueryResult>;

export const mockPool = {
  query: vi.fn<QueryFn>(),
};


/* vi.mock('../../db.js', () => ({
  pool: mockPool,
}));
 */
