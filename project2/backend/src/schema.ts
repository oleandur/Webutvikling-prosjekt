import { gql } from "graphql-tag";
import { pool } from "./db.js";


import argon2 from "argon2";
import jwt from "jsonwebtoken";
/**
 * GraphQL-skjema tilpasset tabellen:
 *   tur(id PK, navn TEXT, lokasjon TEXT, turtype TEXT,
 *       lengde_km NUMERIC, hoydemeter INT, tid TEXT,
 *       vanskelighetsgrad ENUM('lett','moderat','vanskelig'),
 *       bilder_sti TEXT, bilder_galleri TEXT)
 */

export const typeDefs = gql`
  # NB: GraphQL enum-navn må være ASCII og UPPERCASE
  enum TurType { FOT SKI SYKKEL BREVANDRING ANNET }
  enum Vanskelighet { LETT MODERAT VANSKELIG }
  enum TurSort { LENGDE_ASC LENGDE_DESC HOYDE_ASC HOYDE_DESC NAVN_ASC NAVN_DESC }

  type Tur {
    id: ID!
    navn: String!
    lokasjon: String
    turtype: TurType!
    lengdeKm: Float
    hoydemeter: Int
    tid: String
    vanskelighetsgrad: Vanskelighet!
    bilderSti: String
    bilderGalleri: String
  }
  
  type User { id: ID!, email: String!, displayName: String, createdAt: String! }
  input RegisterInput { email: String!, password: String!, displayName: String }
  type AuthPayload { user: User! }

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

    me: User

    turerCount(
      sok: String
      type: TurType
      vanskelighet: Vanskelighet
      lokasjon: String
    ): Int!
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
      tid: String,
      vanskelighetsgrad: Vanskelighet!,
      bilderSti: String,
      bilderGalleri: String
    ): Tur!


    register(input: RegisterInput!): AuthPayload!
    login(email: String!, password: String!): AuthPayload!
    logout: Boolean!
  }
`;

/* Enum-mapping mellom DB (lowercase/no, txt) og GraphQL (UPPERCASE) */

export const toDbTurtype: Record<string, string> = {
  FOT: "fot",
  SKI: "ski",
  SYKKEL: "sykkel",
  ANNET: "annet",
  BREVANDRING: "brevandring"
};

export const fromDbTurtype: Record<string, string> = {
  fot: "FOT",
  ski: "SKI",
  sykkel: "SYKKEL",
  annet: "ANNET",
  brevandring: "BREVANDRING"
};

export const toDbVanske: Record<string, string> = {
  LETT: "lett",
  MODERAT: "moderat",
  VANSKELIG: "vanskelig",
};

export const fromDbVanske: Record<string, string> = {
  lett: "LETT",
  moderat: "MODERAT",
  vanskelig: "VANSKELIG",
};

/* Row → GraphQL */

export const mapRow = (r: any) => ({
  id: r.id,
  navn: r.navn,
  lokasjon: r.lokasjon,
  turtype: fromDbTurtype[r.turtype] ?? "ANNET",
  lengdeKm: r.lengde_km !== null ? Number(r.lengde_km) : null,
  hoydemeter: r.hoydemeter,
  tid: r.tid,
  vanskelighetsgrad: fromDbVanske[r.vanskelighetsgrad] ?? "MODERAT",
  bilderSti: r.bilder_sti,
  bilderGalleri: r.bilder_galleri,
});

/* Hjelpere */

export function sortToSql(sort?: string): string {
  switch (sort) {
    case "LENGDE_ASC": return "lengde_km ASC NULLS LAST";
    case "LENGDE_DESC": return "lengde_km DESC NULLS LAST";
    case "HOYDE_ASC": return "hoydemeter ASC NULLS LAST";
    case "HOYDE_DESC": return "hoydemeter DESC NULLS LAST";
    case "NAVN_DESC": return "navn DESC";
    case "NAVN_ASC":
    default: return "navn ASC";
  }
}

const JWT_SECRET = process.env.JWT_SECRET || "dev-secret";
const COOKIE_NAME = process.env.COOKIE_NAME || "turapp_jwt";

export async function getUserById(id: string) {
  const { rows } = await pool.query(
    `SELECT id, email, display_name AS "displayName", created_at AS "createdAt"
     FROM users WHERE id=$1`,
    [id]
  );
  return rows[0] ?? null;
}

export function signJwt(uid: string) {
  return jwt.sign({ uid }, JWT_SECRET, { expiresIn: "7d" });
}

