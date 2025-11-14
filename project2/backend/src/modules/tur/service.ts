// modules/tur/services.ts
import type { Pool } from "pg";
import * as repo from "./repo.js";
import { mapRow, sortToSql, toDbTurtype, toDbVanske } from "./mappers.js";

type Ctx = {
  pool: Pool;
  userId?: string;
};

export async function getTur(ctx: Ctx, id: number) {
  const row = await repo.getById(ctx.pool, id, ctx.userId);
  if (!row) return null;
  const base = mapRow(row);
  return { ...base, isFavourite: !!row.is_favourite };
}

export async function listTurer(
  ctx: Ctx,
  args: {
    sok?: string;
    type?: string;             // GraphQL enum ("FOT", ...)
    vanskelighet?: string;     // GraphQL enum ("LETT", ...)
    lokasjon?: string;
    first?: number;
    offset?: number;
    sort?: string;             // GraphQL sort enum
  }
) {
  const orderBy = sortToSql(args.sort);
  const rows = await repo.list(
    ctx.pool,
    {
      sok: args.sok,
      type: args.type ? toDbTurtype[args.type] : undefined,
      vanskelighet: args.vanskelighet ? toDbVanske[args.vanskelighet] : undefined,
      lokasjon: args.lokasjon,
      first: args.first ?? 50,
      offset: args.offset ?? 0,
      orderBy,
    },
    ctx.userId
  );
  return rows.map((r) => ({ ...mapRow(r), isFavourite: !!r.is_favourite }));
}

export async function turerCount(
  ctx: Ctx,
  args: {
    sok?: string;
    type?: string;
    vanskelighet?: string;
    lokasjon?: string;
  }
) {
  return repo.count(ctx.pool, {
    sok: args.sok,
    type: args.type ? toDbTurtype[args.type] : undefined,
    vanskelighet: args.vanskelighet ? toDbVanske[args.vanskelighet] : undefined,
    lokasjon: args.lokasjon,
  });
}

export async function upsertTur(
  ctx: Ctx,
  args: {
    id: number;
    navn: string;
    lokasjon?: string;
    turtype: string;            // GraphQL enum
    lengdeKm?: number;
    hoydemeter?: number;
    tid?: string;
    vanskelighetsgrad: string;  // GraphQL enum
    bilderSti?: string;
    bilderGalleri?: string;
    lat?: string;
    lon?: string;
  }
) {
  const row = await repo.upsert(ctx.pool, {
    id: args.id,
    navn: args.navn,
    lokasjon: args.lokasjon ?? null,
    turtypeDb: toDbTurtype[args.turtype] ?? "annet",
    lengdeKm: args.lengdeKm ?? null,
    hoydemeter: args.hoydemeter ?? null,
    tid: args.tid ?? null,
    vanskeDb: toDbVanske[args.vanskelighetsgrad] ?? "moderat",
    bilderSti: args.bilderSti ?? null,
    bilderGalleri: args.bilderGalleri ?? null,
    lat: args.lat ?? null,
    lon: args.lon ?? null,
  });
  return mapRow(row);
}
