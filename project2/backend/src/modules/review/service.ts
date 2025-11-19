import type { Pool } from "pg";
import { requireAuth } from "../../common/auth.js";
import { pgToIso } from "../../common/util/dates.js";
import * as repo from "./repo.js";

type Ctx = {
  userId?: string;
  pool: Pool;
};

function mapReviewRow(r: repo.ReviewRow) {
  return {
    id: r.id,
    turId: r.tur_id,
    userId: r.user_id,
    melding: r.melding,
    rating: r.rating,
    createdAt: pgToIso(r.created_at)!,
    updatedAt: pgToIso(r.updated_at)!,
  };
}

export async function reviewsByTur(
  ctx: Ctx,
  {
    turId,
    first = 20,
    offset = 0,
  }: { turId: number; first?: number; offset?: number }
) {
  const rows = await repo.listByTur(ctx.pool, turId, first, offset);
  return rows.map(mapReviewRow);
}

export async function myReviews(
  ctx: Ctx,
  { first = 20, offset = 0 }: { first?: number; offset?: number }
) {
  const userId = requireAuth(ctx.userId);
  const rows = await repo.listByUser(ctx.pool, userId, first, offset);
  return rows.map(mapReviewRow);
}

export async function upsertReview(
  ctx: Ctx,
  {
    turId,
    rating,
    melding,
  }: { turId: number; rating: number; melding?: string | null }
) {
  const userId = requireAuth(ctx.userId);
  if (rating < 1 || rating > 5) throw new Error("Rating må være 1–5");

  const r = await repo.upsertReview(
    ctx.pool,
    turId,
    userId,
    rating,
    melding ?? null
  );
  return mapReviewRow(r);
}

export async function deleteMyReview(ctx: Ctx, { turId }: { turId: number }) {
  const userId = requireAuth(ctx.userId);
  await repo.deleteMyReview(ctx.pool, turId, userId);
  return true;
}

export async function turRating(ctx: Ctx, turId: number) {
  const { count, average } = await repo.ratingSummary(ctx.pool, turId);
  return { turId, count, average };
}

export async function myReviewsTotal(ctx: Ctx) {
  const userId = requireAuth(ctx.userId);
  return repo.countByUser(ctx.pool, userId);
}
