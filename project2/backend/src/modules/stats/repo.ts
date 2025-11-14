import type { Pool } from "pg";

export async function getSiteStats(pool: Pool): Promise<{
  turer: number;
  brukere: number;
  kilometer: number;
}> {
  const { rows } = await pool.query(`
    SELECT
      (SELECT COUNT(*)::int FROM public.tur)                           AS turer,
      (SELECT COALESCE(SUM(lengde_km), 0)::float FROM public.tur)      AS kilometer,
      (SELECT COUNT(*)::int FROM public.users)                         AS brukere
  `);

  const r = rows[0] || { turer: 0, kilometer: 0, brukere: 0 };
  return {
    turer: r.turer ?? 0,
    brukere: r.brukere ?? 0,
    kilometer: r.kilometer ?? 0,
  };
}
