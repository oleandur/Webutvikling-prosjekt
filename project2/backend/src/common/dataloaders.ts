import DataLoader from "dataloader";
import type { Pool } from "pg";

export type UserRow = {
  id: string;
  email: string;
  displayName: string | null;
  createdAt: string;
};

export type TurRow = {
  id: number;
  navn: string;
};

type DbUserRow = {
  id: string;
  email: string;
  display_name?: string | null;
  displayName?: string | null;
  created_at?: Date | string;
  createdAt?: Date | string;
};

function mapUserRow(r: DbUserRow): UserRow {
  const created = r.created_at ?? r.createdAt;

  const createdAt =
    created instanceof Date ? created.toISOString() : String(created);

  return {
    id: r.id,
    email: r.email,
    displayName: r.display_name ?? r.displayName ?? null,
    createdAt,
  };
}

function orderResults<K, V>(
  keys: readonly K[],
  rows: V[],
  getKey: (v: V) => K
): (V | null)[] {
  const map = new Map<K, V[]>();
  rows.forEach((row) => {
    const k = getKey(row);
    const arr = map.get(k);
    if (arr) arr.push(row);
    else map.set(k, [row]);
  });
  return keys.map((k) => {
    const arr = map.get(k);
    return arr?.[0] ?? null;
  });
}

export function buildLoaders(pool: Pool, userId?: string) {
  const userById = new DataLoader<string, UserRow | null>(async (ids) => {
    const { rows } = await pool.query(
      `SELECT id, email, display_name, created_at
       FROM public.users
       WHERE id = ANY($1::uuid[])`,
      [ids]
    );
    return orderResults(ids, rows, (r) => r.id).map((r) =>
      r ? mapUserRow(r) : null
    );
  });

  const turById = new DataLoader<number, TurRow | null>(async (turIds) => {
    const { rows } = await pool.query(
      `SELECT id, navn
       FROM public.tur         -- <== bytt til riktig tabellnavn om nødvendig
       WHERE id = ANY($1::int[])`,
      [turIds]
    );
    return orderResults(turIds, rows, (r) => r.id);
  });

  // Svar: true/false for om hver turId er favoritt for gjeldende bruker
  const favouriteByTurId = new DataLoader<number, boolean>(async (turIds) => {
    if (!userId) return turIds.map(() => false);
    const { rows } = await pool.query(
      `SELECT tur_id
       FROM public.favourites
       WHERE user_id = $1 AND tur_id = ANY($2::int[])`,
      [userId, turIds]
    );
    const set = new Set(rows.map((r) => r.tur_id));
    return turIds.map((id) => set.has(id));
  });

  // Sammendrag (count/average) for ratings per tur
  const ratingSummaryByTurId = new DataLoader<
    number,
    { count: number; average: number | null }
  >(async (turIds) => {
    const { rows } = await pool.query(
      `SELECT tur_id, COUNT(*)::int AS count, AVG(rating)::float AS average
         FROM public.tur_review
         WHERE tur_id = ANY($1::int[])
         GROUP BY tur_id`,
      [turIds]
    );
    const map = new Map<number, { count: number; average: number | null }>();
    rows.forEach((r) =>
      map.set(r.tur_id, { count: r.count, average: r.average })
    );
    return turIds.map((id) => map.get(id) ?? { count: 0, average: null });
  });

  return {
    userById,
    turById,
    favouriteByTurId,
    ratingSummaryByTurId,
  };
}

export type Loaders = ReturnType<typeof buildLoaders>;
