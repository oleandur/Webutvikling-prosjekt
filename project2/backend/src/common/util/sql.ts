import type { Pool, PoolClient } from "pg";

export async function withTx<T>(
  pool: Pool,
  fn: (client: PoolClient) => Promise<T>
): Promise<T> {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const result = await fn(client);
    await client.query("COMMIT");
    return result;
  } catch (e) {
    try {
      await client.query("ROLLBACK");
    } catch {
      // Ignore rollback errors – original error `e` is what we care about
    }
    throw e;
  } finally {
    client.release();
  }
}

/* Bygger WHERE-klause og params trinnvis */
export class WhereBuilder {
  private clauses: string[] = [];
  private params: unknown[] = [];

  addRaw(sql: string) {
    this.clauses.push(sql);
    return this;
  }
  addEq(column: string, value: unknown) {
    if (value === undefined || value === null) return this;
    this.params.push(value);
    this.clauses.push(`${column} = $${this.params.length}`);
    return this;
  }
  addILike(columns: string[], pattern?: string) {
    const p = pattern?.trim();
    if (!p) return this;
    this.params.push(`%${p}%`);
    const idx = this.params.length;
    const ors = columns.map((c) => `${c} ILIKE $${idx}`).join(" OR ");
    this.clauses.push(`(${ors})`);
    return this;
  }
  addLowerEq(column: string, value?: string) {
    const v = value?.trim();
    if (!v) return this;
    this.params.push(v);
    this.clauses.push(`lower(${column}) = lower($${this.params.length})`);
    return this;
  }
  build(prefix = "WHERE") {
    const where = this.clauses.length
      ? `${prefix} ${this.clauses.join(" AND ")}`
      : "";
    return { where, params: this.params.slice() };
  }
}

/* Lager riktig placeholder for IN/ANY og legger på param */
export function anyIntArray(params: unknown[], values?: number[]): string {
  const arr = Array.isArray(values) ? values : [];
  params.push(arr);
  return `$${params.length}::int[]`;
}

export function limitOffset(
  params: unknown[],
  limit?: number,
  offset?: number
) {
  const limIdx = params.push(limit ?? 50);
  const offIdx = params.push(offset ?? 0);
  return { limIdx, offIdx };
}
