import type { Pool } from "pg";

export type ReviewRow = {
  id: number;
  tur_id: number;
  user_id: string;
  melding: string | null;
  rating: number;
  created_at: Date;
  updated_at: Date;
};

export async function listByTur(
  pool: Pool,
  turId: number,
  first = 20,
  offset = 0
): Promise<ReviewRow[]> {
  const { rows } = await pool.query(
    `SELECT id, tur_id, user_id, melding, rating, created_at, updated_at
     FROM public.tur_review
     WHERE tur_id = $1
     ORDER BY created_at DESC
     LIMIT $2 OFFSET $3`,
    [turId, first, offset]
  );
  return rows;
}

export async function listByUser(
  pool: Pool,
  userId: string,
  first = 20,
  offset = 0
): Promise<ReviewRow[]> {
  const { rows } = await pool.query(
    `SELECT id, tur_id, user_id, melding, rating, created_at, updated_at
     FROM public.tur_review
     WHERE user_id = $1
     ORDER BY created_at DESC
     LIMIT $2 OFFSET $3`,
    [userId, first, offset]
  );
  return rows;
}

export async function countByUser(
  pool: Pool,
  userId: string
): Promise<number> {
  const { rows } = await pool.query(
    `SELECT COUNT(*)::int AS count
     FROM public.tur_review
     WHERE user_id = $1`,
    [userId]
  );
  return rows[0]?.count ?? 0;
}

export async function upsertReview(
  pool: Pool,
  turId: number,
  userId: string,
  rating: number,
  melding?: string | null
): Promise<ReviewRow> {
  const { rows } = await pool.query(
    `INSERT INTO public.tur_review (tur_id, user_id, melding, rating)
     VALUES ($1, $2, $3, $4)
     ON CONFLICT (tur_id, user_id)
     DO UPDATE SET
       melding = EXCLUDED.melding,
       rating = EXCLUDED.rating,
       updated_at = now()
     RETURNING id, tur_id, user_id, melding, rating, created_at, updated_at`,
    [turId, userId, melding ?? null, rating]
  );
  return rows[0];
}

export async function deleteMyReview(
  pool: Pool,
  turId: number,
  userId: string
): Promise<boolean> {
  const res = await pool.query(
    `DELETE FROM public.tur_review WHERE tur_id=$1 AND user_id=$2`,
    [turId, userId]
  );
  return (res.rowCount ?? 0) > 0;
}

export async function ratingSummary(
  pool: Pool,
  turId: number
): Promise<{ count: number; average: number | null }> {
  const { rows } = await pool.query(
    `SELECT COUNT(*)::int AS count, AVG(rating)::float AS average
     FROM public.tur_review
     WHERE tur_id = $1`,
    [turId]
  );
  return {
    count: rows[0]?.count ?? 0,
    average: rows[0]?.average ?? null,
  };
}
