import type { Pool } from "pg";
import * as repo from "./repo.js";
import {
  fromDbTurtype,
  fromDbVanske,
  mapRow,
  sortToSql,
  toDbTurtype,
  toDbVanske,
} from "./mappers.js";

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
    type?: string;
    vanskelighet?: string;
    lokasjon?: string;
    first?: number;
    offset?: number;
    sort?: string;
  }
) {
  const orderBy = sortToSql(args.sort);
  const rows = await repo.list(
    ctx.pool,
    {
      sok: args.sok,
      type: args.type ? toDbTurtype[args.type] : undefined,
      vanskelighet: args.vanskelighet
        ? toDbVanske[args.vanskelighet]
        : undefined,
      lokasjon: args.lokasjon,
      first: args.first ?? 160,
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

export async function tripFacets(
  ctx: Ctx,
  args: {
    q?: string;
    lokasjon?: string;
    type?: string;
    vanskelighet?: string;
  }
) {
  const baseFilter = {
    q: args.q ?? null,
    lokasjon: args.lokasjon ?? null,
  };

  const dbType = args.type ? toDbTurtype[args.type] : null;
  const dbVanske = args.vanskelighet ? toDbVanske[args.vanskelighet] : null;

  const [typeRows, vanskeRows] = await Promise.all([
    repo.facetCountsByType(ctx.pool, {
      ...baseFilter,
      type: null,
      vanskelighet: dbVanske,
    }),
    repo.facetCountsByVanskelighet(ctx.pool, {
      ...baseFilter,
      type: dbType,
      vanskelighet: null,
    }),
  ]);

  return {
    typeCounts: typeRows.map((r) => ({
      type: fromDbTurtype[r.type] ?? r.type.toUpperCase(),
      count: r.count,
    })),
    vanskeCounts: vanskeRows.map((r) => ({
      vanskelighetsgrad:
        fromDbVanske[r.vanskelighetsgrad] ?? r.vanskelighetsgrad.toUpperCase(),
      count: r.count,
    })),
  };
}

export async function upsertTur(
  ctx: Ctx,
  args: {
    id: number;
    navn: string;
    lokasjon?: string;
    turtype: string;
    lengdeKm?: number;
    hoydemeter?: number;
    tid?: string;
    vanskelighetsgrad: string;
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
    vanskeDb: toDbVanske[args.vanskelighetsgrad] ?? "middels",
    bilderSti: args.bilderSti ?? null,
    bilderGalleri: args.bilderGalleri ?? null,
    lat: args.lat ?? null,
    lon: args.lon ?? null,
  });
  return mapRow(row);
}
