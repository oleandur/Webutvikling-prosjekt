import { vi } from 'vitest';

type QueryResult<Row = unknown> = { rows: Row[] };
type QueryFn = (sql: string | {text?: string }, params?: unknown[]) => Promise<QueryResult>;

export const mockPool = {
  query: vi.fn<QueryFn>(),
};

