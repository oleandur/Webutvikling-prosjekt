// modules/user/repo.ts
import type { Pool } from "pg";

export type UserRow = {
  id: string;
  email: string;
  display_name: string | null;
  created_at: Date;
  password_hash?: string; // kun når vi spør etter det eksplisitt
};

export async function getById(pool: Pool, id: string): Promise<UserRow | null> {
  const { rows } = await pool.query(
    `SELECT id, email, display_name, created_at
     FROM public.users
     WHERE id = $1
     LIMIT 1`,
    [id]
  );
  return rows[0] ?? null;
}

export async function getByEmailWithHash(
  pool: Pool,
  email: string
): Promise<UserRow | null> {
  const { rows } = await pool.query(
    `SELECT id, email, display_name, created_at, password_hash
     FROM public.users
     WHERE email = $1
     LIMIT 1`,
    [email]
  );
  return rows[0] ?? null;
}

export async function insertUser(
  pool: Pool,
  {
    email,
    displayName,
    passwordHash,
  }: { email: string; displayName?: string | null; passwordHash: string }
): Promise<UserRow> {
  const { rows } = await pool.query(
    `INSERT INTO public.users (email, display_name, password_hash)
     VALUES ($1, $2, $3)
     RETURNING id, email, display_name, created_at`,
    [email, displayName ?? null, passwordHash]
  );
  return rows[0];
}
