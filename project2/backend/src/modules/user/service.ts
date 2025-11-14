// modules/user/service.ts
import type { Pool } from "pg";
import { signJwt, hashPassword, verifyPassword } from "../../common/auth.js";
import { pgToIso } from "../../common/util/dates.js";
import * as repo from "./repo.js";

type Ctx = {
  pool: Pool;
  userId?: string;
  setAuthCookie: (jwt: string) => void;
  clearAuthCookie: () => void;
};

function mapUser(r: repo.UserRow) {
  return {
    id: r.id,
    email: r.email,
    displayName: r.display_name ?? null,
    createdAt: pgToIso(r.created_at)!,
  };
}

function normalizeEmail(email: string): string {
  return String(email).toLowerCase().trim();
}

export async function me(ctx: Ctx) {
  if (!ctx.userId) return null;
  const row = await repo.getById(ctx.pool, ctx.userId);
  return row ? mapUser(row) : null;
}

export async function register(
  ctx: Ctx,
  { email, password, displayName }: { email: string; password: string; displayName?: string | null }
) {
  const e = normalizeEmail(email);
  if (!/^\S+@\S+\.\S+$/.test(e)) throw new Error("Ugyldig e-post");
  if (String(password).length < 8) throw new Error("Passord må være minst 8 tegn");

  const pwdHash = await hashPassword(password);

  let userRow: repo.UserRow;
  try {
    userRow = await repo.insertUser(ctx.pool, {
      email: e,
      displayName: displayName ?? null,
      passwordHash: pwdHash,
    });
  } catch (err: any) {
    // Postgres unique violation
    const msg = String(err?.message || "");
    if (msg.toLowerCase().includes("unique") || msg.includes("duplicate key")) {
      throw new Error("E-post er allerede i bruk");
    }
    throw err;
  }

  const jwt = signJwt(userRow.id);
  ctx.setAuthCookie(jwt);

  return { user: mapUser(userRow) };
}

export async function login(
  ctx: Ctx,
  { email, password }: { email: string; password: string }
) {
  const e = normalizeEmail(email);
  const row = await repo.getByEmailWithHash(ctx.pool, e);
  if (!row || !row.password_hash) throw new Error("Feil e-post eller passord");

  const ok = await verifyPassword(row.password_hash, password);
  if (!ok) throw new Error("Feil e-post eller passord");

  const jwt = signJwt(row.id);
  ctx.setAuthCookie(jwt);

  // Fjern hash før mapping
  const { password_hash, ...safe } = row as any;
  return { user: mapUser(safe) };
}

export async function logout(ctx: Ctx): Promise<boolean> {
  ctx.clearAuthCookie();
  return true;
}
