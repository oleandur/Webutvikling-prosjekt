import type { Pool } from "pg";
import { requireAuth } from "../../common/auth.js";
import { pgToIso } from "../../common/util/dates.js";
import * as repo from "./repo.js";
import { mapRow, type DbTurRow } from "../tur/mappers.js";

type Ctx = {
  userId?: string;
  pool: Pool;
};

export async function addFavourite(ctx: Ctx, turId: number): Promise<boolean> {
  const userId = requireAuth(ctx.userId);
  await repo.addFavourite(ctx.pool, userId, turId);
  return true;
}

export async function removeFavourite(
  ctx: Ctx,
  turId: number
): Promise<boolean> {
  const userId = requireAuth(ctx.userId);
  await repo.removeFavourite(ctx.pool, userId, turId);
  return true;
}

export async function toggleFavourite(
  ctx: Ctx,
  turId: number
): Promise<boolean> {
  const userId = requireAuth(ctx.userId);
  return repo.toggleFavourite(ctx.pool, userId, turId);
}

export async function myFavouriteTrips(
  ctx: Ctx,
  { first = 50, offset = 0 }: { first?: number; offset?: number }
) {
  const userId = requireAuth(ctx.userId);
  const rows = (await repo.listFavouriteTrips(
    ctx.pool,
    userId,
    first,
    offset
  )) as DbTurRow[];
  return rows.map((r) => ({ ...mapRow(r), isFavourite: true }));
}

export async function myFavouriteTripsTotal(ctx: Ctx): Promise<number> {
  const userId = requireAuth(ctx.userId);
  return repo.countFavouriteTrips(ctx.pool, userId);
}

export async function myFavourites(
  ctx: Ctx,
  { first = 50, offset = 0 }: { first?: number; offset?: number }
) {
  const userId = requireAuth(ctx.userId);
  const rows = await repo.listFavouritesRaw(ctx.pool, userId, first, offset);
  return rows.map((r) => ({
    turId: r.tur_id,
    addedAt: pgToIso(r.added_at)!,
  }));
}
