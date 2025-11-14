// modules/stats/service.ts
import type { Pool } from "pg";
import * as repo from "./repo.js";

type Ctx = {
  pool: Pool;
};

export async function siteStats(ctx: Ctx) {
  return repo.getSiteStats(ctx.pool);
}
