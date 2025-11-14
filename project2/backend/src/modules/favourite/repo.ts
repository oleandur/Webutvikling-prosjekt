import type { Pool } from "pg";

/** Legg til favoritt for bruker/tur (idempotent). */
export async function addFavourite(pool: Pool, userId: string, turId: number): Promise<void> {
  await pool.query(
    `INSERT INTO public.favourites (user_id, tur_id)
     VALUES ($1, $2)
     ON CONFLICT (user_id, tur_id) DO NOTHING`,
    [userId, turId]
  );
}

/** Fjern favoritt for bruker/tur (idempotent). */
export async function removeFavourite(pool: Pool, userId: string, turId: number): Promise<void> {
  await pool.query(
    `DELETE FROM public.favourites WHERE user_id=$1 AND tur_id=$2`,
    [userId, turId]
  );
}

/**
 * Toggle favoritt. Returnerer true hvis turen er favoritt etter operasjonen,
 * false hvis den ikke er favoritt etter operasjonen.
 */
export async function toggleFavourite(pool: Pool, userId: string, turId: number): Promise<boolean> {
  const del = await pool.query(
    `DELETE FROM public.favourites WHERE user_id=$1 AND tur_id=$2`,
    [userId, turId]
  );
  if (del.rowCount && del.rowCount > 0) return false;
  await pool.query(
    `INSERT INTO public.favourites (user_id, tur_id)
     VALUES ($1, $2)
     ON CONFLICT (user_id, tur_id) DO NOTHING`,
    [userId, turId]
  );
  return true;
}

/** Liste over favoritt-turer (returnerer rader fra public.tur) sortert etter når de ble lagt til. */
export async function listFavouriteTrips(
  pool: Pool,
  userId: string,
  first = 50,
  offset = 0
): Promise<any[]> {
  const { rows } = await pool.query(
    `
    SELECT t.*
    FROM public.tur t
    JOIN public.favourites f ON f.tur_id = t.id
    WHERE f.user_id = $1
    ORDER BY f.added_at DESC
    LIMIT $2 OFFSET $3
    `,
    [userId, first, offset]
  );
  return rows;
}

/** “Rå” favoritter: kun tur_id og added_at. */
export async function listFavouritesRaw(
  pool: Pool,
  userId: string,
  first = 50,
  offset = 0
): Promise<{ tur_id: number; added_at: Date }[]> {
  const { rows } = await pool.query(
    `
    SELECT tur_id, added_at
    FROM public.favourites
    WHERE user_id=$1
    ORDER BY added_at DESC
    LIMIT $2 OFFSET $3
    `,
    [userId, first, offset]
  );
  return rows;
}
