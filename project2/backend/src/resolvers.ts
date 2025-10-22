
import { pool } from "./db.js";
import { getUserById, mapRow, signJwt, sortToSql, toDbTurtype, toDbVanske } from "./schema.js";

import argon2 from "argon2";



export const resolvers = {
  Query: {
    async tur(_: any, { id }: { id: number }) {
      const sql = `
        SELECT id, navn, lokasjon, turtype, lengde_km, hoydemeter, tid,
               vanskelighetsgrad, bilder_sti, bilder_galleri
        FROM public.tur
        WHERE id = $1
        LIMIT 1`;
      const { rows } = await pool.query(sql, [id]);
      return rows[0] ? mapRow(rows[0]) : null;
    },

    async turer(
      _: any,
      {
        sok,
        type,
        vanskelighet,
        lokasjon,
        first,
        offset,
        sort,
      }: {
        sok?: string;
        type?: string;
        vanskelighet?: string;
        lokasjon?: string;
        first?: number;
        offset?: number;
        sort?: string;
      }
    ) {
      const params: any[] = [];
      const where: string[] = [];

      // fulltekstsøk light (navn + lokasjon) med ILIKE
      if (sok && sok.trim() !== "") {
        params.push(`%${sok.trim()}%`);
        where.push(`(navn ILIKE $${params.length} OR lokasjon ILIKE $${params.length})`);
      }

      if (type) {
        params.push(toDbTurtype[type]);
        where.push(`turtype = $${params.length}`);
      }

      if (vanskelighet) {
        params.push(toDbVanske[vanskelighet]);
        where.push(`vanskelighetsgrad = $${params.length}`);
      }

      if (lokasjon && lokasjon.trim() !== "") {
        params.push(lokasjon.trim());
        where.push(`lower(lokasjon) = lower($${params.length})`);
      }

      const orderBy = sortToSql(sort);
      params.push(first ?? 50);
      params.push(offset ?? 0);

      const sql = `
        SELECT id, navn, lokasjon, turtype, lengde_km, hoydemeter, tid, vanskelighetsgrad, bilder_sti, bilder_galleri
        FROM public.tur
        ${where.length ? `WHERE ${where.join(" AND ")}` : ""}
        ORDER BY ${orderBy}
        LIMIT $${params.length - 1} OFFSET $${params.length}`;

      const { rows } = await pool.query(sql, params);
      return rows.map(mapRow);
    }, 
    
    async turerCount(
    _: any,
    {
      sok,
      type,
      vanskelighet,
      lokasjon,
    }: {
      sok?: string;
      type?: string;
      vanskelighet?: string;
      lokasjon?: string;
    }
  ) {
    const params: any[] = [];
    const where: string[] = [];

    if (sok && sok.trim() !== "") {
      params.push(`%${sok.trim()}%`);
      where.push(
        `(navn ILIKE $${params.length} OR lokasjon ILIKE $${params.length})`
      );
    }
    if (type) {
      params.push(toDbTurtype[type]);
      where.push(`turtype = $${params.length}`);
    }
    if (vanskelighet) {
      params.push(toDbVanske[vanskelighet]);
      where.push(`vanskelighetsgrad = $${params.length}`);
    }
    if (lokasjon && lokasjon.trim() !== "") {
      params.push(lokasjon.trim());
      where.push(`lower(lokasjon) = lower($${params.length})`);
    }

    const sql = `
    SELECT COUNT(*)::int AS c
    FROM public.tur
    ${where.length ? `WHERE ${where.join(" AND ")}` : ""}
  `;
    const { rows } = await pool.query(sql, params);
    return rows[0]?.c ?? 0;
  },

    me: async (_: any, __: any, ctx: any) => (ctx.userId ? getUserById(ctx.userId) : null),

  },

  Mutation: {
    // Upsert (INSERT ... ON CONFLICT DO UPDATE)
    async upsertTur(
      _: any,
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
      }
    ) {
      const sql = `
        INSERT INTO public.tur
          (id, navn, lokasjon, turtype, lengde_km, hoydemeter, tid,
           vanskelighetsgrad, bilder_sti, bilder_galleri)
        VALUES
          ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
        ON CONFLICT (id) DO UPDATE SET
          navn = EXCLUDED.navn,
          lokasjon = EXCLUDED.lokasjon,
          turtype = EXCLUDED.turtype,
          lengde_km = EXCLUDED.lengde_km,
          hoydemeter = EXCLUDED.hoydemeter,
          tid = EXCLUDED.tid,
          vanskelighetsgrad = EXCLUDED.vanskelighetsgrad,
          bilder_sti = EXCLUDED.bilder_sti,
          bilder_galleri = EXCLUDED.bilder_galleri
        RETURNING *`;

      const params = [
        args.id,
        args.navn,
        args.lokasjon ?? null,
        toDbTurtype[args.turtype] ?? "annet",
        args.lengdeKm ?? null,
        args.hoydemeter ?? null,
        args.tid ?? null,
        toDbVanske[args.vanskelighetsgrad] ?? "moderat",
        args.bilderSti ?? null,
        args.bilderGalleri ?? null,
      ];

      const { rows } = await pool.query(sql, params);
      return mapRow(rows[0]);
    },

    register: async (_: any, { input }: any, ctx: any) => {
      const email = String(input.email).toLowerCase().trim();
      if (!/^\S+@\S+\.\S+$/.test(email)) throw new Error("Ugyldig e-post");
      if (String(input.password).length < 8) throw new Error("Passord må være minst 8 tegn");

      const hash = await argon2.hash(input.password);
      let user;
      try {
        const { rows } = await pool.query(
          `INSERT INTO users (email, display_name, password_hash)
           VALUES ($1,$2,$3)
           RETURNING id, email, display_name AS "displayName", created_at AS "createdAt"`,
          [email, input.displayName ?? null, hash]
        );
        user = rows[0];
      } catch (e: any) {
        if (String(e?.message).includes("unique")) throw new Error("E-post er allerede i bruk");
        throw e;
      }
      ctx.setAuthCookie(signJwt(user.id));
      return { user };
    },

    login: async (_: any, { email, password }: any, ctx: any) => {
      const { rows } = await pool.query(
        `SELECT id, email, display_name AS "displayName", created_at AS "createdAt", password_hash
         FROM users WHERE email=$1`,
        [String(email).toLowerCase().trim()]
      );
      const row = rows[0];
      if (!row) throw new Error("Feil e-post eller passord");
      const ok = await argon2.verify(row.password_hash, password);
      if (!ok) throw new Error("Feil e-post eller passord");
      ctx.setAuthCookie(signJwt(row.id));
      const { password_hash, ...user } = row;
      return { user };
    },

    logout: async (_: any, __: any, ctx: any) => (ctx.clearAuthCookie(), true),
    
  },
};
