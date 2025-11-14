// modules/tur/repo.ts
import type { Pool } from "pg";

export type ListFilters = {
  sok?: string | undefined;
  type?: string | undefined;            // DB-verdi ("fot", "ski", ...)
  vanskelighet?: string | undefined;    // DB-verdi ("lett", "moderat", "vanskelig")
  lokasjon?: string | undefined;
  first?: number | undefined;
  offset?: number | undefined;
  orderBy?: string | undefined;         // ferdig SQL "ORDER BY"-uttrykk uten "ORDER BY"
};

export async function getById(
  pool: Pool,
  id: number,
  forUserId?: string
): Promise<any | null> {
  if (forUserId) {
    const { rows } = await pool.query(
      `
      SELECT t.*,
             (f.user_id IS NOT NULL) AS is_favourite
      FROM public.tur t
      LEFT JOIN public.favourites f
        ON f.tur_id = t.id AND f.user_id = $2
      WHERE t.id = $1
      LIMIT 1
      `,
      [id, forUserId]
    );
    return rows[0] ?? null;
  } else {
    const { rows } = await pool.query(
      `
      SELECT t.*, false AS is_favourite
      FROM public.tur t
      WHERE t.id = $1
      LIMIT 1
      `,
      [id]
    );
    return rows[0] ?? null;
  }
}

export async function list(
  pool: Pool,
  filters: ListFilters,
  forUserId?: string
): Promise<any[]> {
  const {
    sok,
    type,
    vanskelighet,
    lokasjon,
    first = 50,
    offset = 0,
    orderBy = "navn ASC",
  } = filters;

  const where: string[] = [];
  const params: any[] = [];

  if (sok && sok.trim() !== "") {
    params.push(`%${sok.trim()}%`);
    const p = `$${params.length}`;
    where.push(`(t.navn ILIKE ${p} OR t.lokasjon ILIKE ${p})`);
  }
  if (type) {
    params.push(type); // allerede DB-verdi
    where.push(`t.turtype = $${params.length}`);
  }
  if (vanskelighet) {
    params.push(vanskelighet); // allerede DB-verdi
    where.push(`t.vanskelighetsgrad = $${params.length}`);
  }
  if (lokasjon && lokasjon.trim() !== "") {
    params.push(lokasjon.trim());
    where.push(`lower(t.lokasjon) = lower($${params.length})`);
  }

  let favJoin = "";
  let favSel = "false AS is_favourite";
  if (forUserId) {
    const idx = params.push(forUserId);
    favJoin = `LEFT JOIN public.favourites f ON f.tur_id = t.id AND f.user_id = $${idx}`;
    favSel = "(f.user_id IS NOT NULL) AS is_favourite";
  }

  const limIdx = params.push(first);
  const offIdx = params.push(offset);

  const { rows } = await pool.query(
    `
    SELECT t.*, ${favSel}
    FROM public.tur t
    ${favJoin}
    ${where.length ? `WHERE ${where.join(" AND ")}` : ""}
    ORDER BY ${orderBy}
    LIMIT $${limIdx} OFFSET $${offIdx}
    `,
    params
  );
  return rows;
}

export async function count(
  pool: Pool,
  filters: Omit<ListFilters, "first" | "offset" | "orderBy">
): Promise<number> {
  const { sok, type, vanskelighet, lokasjon } = filters;
  const where: string[] = [];
  const params: any[] = [];

  if (sok && sok.trim() !== "") {
    params.push(`%${sok.trim()}%`);
    const p = `$${params.length}`;
    where.push(`(navn ILIKE ${p} OR lokasjon ILIKE ${p})`);
  }
  if (type) {
    params.push(type);
    where.push(`turtype = $${params.length}`);
  }
  if (vanskelighet) {
    params.push(vanskelighet);
    where.push(`vanskelighetsgrad = $${params.length}`);
  }
  if (lokasjon && lokasjon.trim() !== "") {
    params.push(lokasjon.trim());
    where.push(`lower(lokasjon) = lower($${params.length})`);
  }

  const { rows } = await pool.query(
    `
    SELECT COUNT(*)::int AS c
    FROM public.tur
    ${where.length ? `WHERE ${where.join(" AND ")}` : ""}
    `,
    params
  );

  return rows[0]?.c ?? 0;
}

export type UpsertArgsDb = {
  id: number;
  navn: string;
  lokasjon?: string | null;
  turtypeDb: string;             // "fot" | ...
  lengdeKm?: number | null;
  hoydemeter?: number | null;
  tid?: string | null;
  vanskeDb: string;              // "lett" | ...
  bilderSti?: string | null;
  bilderGalleri?: string | null;
  lat?: string | null;
  lon?: string | null;
};

export async function upsert(pool: Pool, a: UpsertArgsDb): Promise<any> {
  const { rows } = await pool.query(
    `
    INSERT INTO public.tur
      (id, navn, lokasjon, turtype, lengde_km, hoydemeter, tid,
       vanskelighetsgrad, bilder_sti, bilder_galleri, lat, lon)
    VALUES
      ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
    ON CONFLICT (id) DO UPDATE SET
      navn = EXCLUDED.navn,
      lokasjon = EXCLUDED.lokasjon,
      turtype = EXCLUDED.turtype,
      lengde_km = EXCLUDED.lengde_km,
      hoydemeter = EXCLUDED.hoydemeter,
      tid = EXCLUDED.tid,
      vanskelighetsgrad = EXCLUDED.vanskelighetsgrad,
      bilder_sti = EXCLUDED.bilder_sti,
      bilder_galleri = EXCLUDED.bilder_galleri,
      lat = EXCLUDED.lat,
      lon = EXCLUDED.lon
    RETURNING *
    `,
    [
      a.id,
      a.navn,
      a.lokasjon ?? null,
      a.turtypeDb,
      a.lengdeKm ?? null,
      a.hoydemeter ?? null,
      a.tid ?? null,
      a.vanskeDb,
      a.bilderSti ?? null,
      a.bilderGalleri ?? null,
      a.lat ?? null,
      a.lon ?? null,
    ]
  );
  return rows[0];
}
