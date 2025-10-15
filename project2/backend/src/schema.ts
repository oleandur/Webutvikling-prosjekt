import { gql } from "apollo-server";
import { pool } from "./db.js";

/**
 * GraphQL-skjema tilpasset tabellen:
 *   tur(id PK, navn TEXT, lokasjon TEXT, turtype TEXT,
 *       lengde_km NUMERIC, hoydemeter INT, tid_min INT,
 *       vanskelighetsgrad ENUM('lett','moderat','vanskelig'),
 *       bilder_lokasjon TEXT, bilder_sti TEXT, bilder_galleri TEXT)
 */

export const typeDefs = gql`
  # NB: GraphQL enum-navn må være ASCII og UPPERCASE
  enum TurType { FOT SKI SYKKEL ANNET }
  enum Vanskelighet { LETT MODERAT VANSKELIG }
  enum TurSort { LENGDE_ASC LENGDE_DESC TID_ASC TID_DESC HOYDE_ASC HOYDE_DESC NAVN_ASC NAVN_DESC }

  type Tur {
    id: ID!
    navn: String!
    lokasjon: String
    turtype: TurType!
    lengdeKm: Float
    hoydemeter: Int
    tidMin: Int
    vanskelighetsgrad: Vanskelighet!
    bilderLokasjon: String
    bilderSti: String
    bilderGalleri: String
  }

  type Query {
    # Hent én tur på id
    tur(id: ID!): Tur

    # Liste med filtrering/paginering/sortering
    turer(
      sok: String,
      type: TurType,
      vanskelighet: Vanskelighet,
      lokasjon: String,
      first: Int = 50,
      offset: Int = 0,
      sort: TurSort = NAVN_ASC
    ): [Tur!]!
  }

  type Mutation {
    # Enkel upsert for manuell administrasjon fra UI
    upsertTur(
      id: Int!,
      navn: String!,
      lokasjon: String,
      turtype: TurType!,
      lengdeKm: Float,
      hoydemeter: Int,
      tidMin: Int,
      vanskelighetsgrad: Vanskelighet!,
      bilderLokasjon: String,
      bilderSti: String,
      bilderGalleri: String
    ): Tur!

    deleteTur(id: Int!): Boolean!
  }
`;

/*Enum-mapping mellom DB (lowercase/no, txt) og GraphQL (UPPERCASE)*/

const toDbTurtype: Record<string, string> = {
  FOT: "fot",
  SKI: "ski",
  SYKKEL: "sykkel",
  ANNET: "annet",
};

const fromDbTurtype: Record<string, string> = {
  fot: "FOT",
  ski: "SKI",
  sykkel: "SYKKEL",
  annet: "ANNET",
};

const toDbVanske: Record<string, string> = {
  LETT: "lett",
  MODERAT: "moderat",
  VANSKELIG: "vanskelig",
};

const fromDbVanske: Record<string, string> = {
  lett: "LETT",
  moderat: "MODERAT",
  vanskelig: "VANSKELIG",
};

/*Row → GraphQL*/

const mapRow = (r: any) => ({
  id: r.id,
  navn: r.navn,
  lokasjon: r.lokasjon,
  turtype: fromDbTurtype[r.turtype] ?? "ANNET",
  lengdeKm: r.lengde_km !== null ? Number(r.lengde_km) : null,
  hoydemeter: r.hoydemeter,
  tidMin: r.tid_min,
  vanskelighetsgrad: fromDbVanske[r.vanskelighetsgrad] ?? "MODERAT",
  bilderLokasjon: r.bilder_lokasjon,
  bilderSti: r.bilder_sti,
  bilderGalleri: r.bilder_galleri,
});

/*Hjelpere*/

function sortToSql(sort?: string): string {
  switch (sort) {
    case "LENGDE_ASC": return "lengde_km ASC NULLS LAST";
    case "LENGDE_DESC": return "lengde_km DESC NULLS LAST";
    case "TID_ASC": return "tid_min ASC NULLS LAST";
    case "TID_DESC": return "tid_min DESC NULLS LAST";
    case "HOYDE_ASC": return "hoydemeter ASC NULLS LAST";
    case "HOYDE_DESC": return "hoydemeter DESC NULLS LAST";
    case "NAVN_DESC": return "navn DESC";
    case "NAVN_ASC":
    default: return "navn ASC";
  }
}

/* Resolvers*/

export const resolvers = {
  Query: {
    async tur(_: any, { id }: { id: number }) {
      const sql = `
        SELECT id, navn, lokasjon, turtype, lengde_km, hoydemeter, tid_min,
               vanskelighetsgrad, bilder_lokasjon, bilder_sti, bilder_galleri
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
        SELECT id, navn, lokasjon, turtype, lengde_km, hoydemeter, tid_min,
               vanskelighetsgrad, bilder_lokasjon, bilder_sti, bilder_galleri
        FROM public.tur
        ${where.length ? `WHERE ${where.join(" AND ")}` : ""}
        ORDER BY ${orderBy}
        LIMIT $${params.length - 1} OFFSET $${params.length}`;

      const { rows } = await pool.query(sql, params);
      return rows.map(mapRow);
    },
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
        tidMin?: number;
        vanskelighetsgrad: string;
        bilderLokasjon?: string;
        bilderSti?: string;
        bilderGalleri?: string;
      }
    ) {
      const sql = `
        INSERT INTO public.tur
          (id, navn, lokasjon, turtype, lengde_km, hoydemeter, tid_min,
           vanskelighetsgrad, bilder_lokasjon, bilder_sti, bilder_galleri)
        VALUES
          ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
        ON CONFLICT (id) DO UPDATE SET
          navn = EXCLUDED.navn,
          lokasjon = EXCLUDED.lokasjon,
          turtype = EXCLUDED.turtype,
          lengde_km = EXCLUDED.lengde_km,
          hoydemeter = EXCLUDED.hoydemeter,
          tid_min = EXCLUDED.tid_min,
          vanskelighetsgrad = EXCLUDED.vanskelighetsgrad,
          bilder_lokasjon = EXCLUDED.bilder_lokasjon,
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
        args.tidMin ?? null,
        toDbVanske[args.vanskelighetsgrad] ?? "moderat",
        args.bilderLokasjon ?? null,
        args.bilderSti ?? null,
        args.bilderGalleri ?? null,
      ];

      const { rows } = await pool.query(sql, params);
      return mapRow(rows[0]);
    },
  },
};
