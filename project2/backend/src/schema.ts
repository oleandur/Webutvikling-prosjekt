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
  enum TurType {
    FOT
    SKI
    SYKKEL
    BREVANDRING
    ANNET
  }
  enum Vanskelighet {
    LETT
    MODERAT
    VANSKELIG
  }
  enum TurSort {
    LENGDE_ASC
    LENGDE_DESC
    HOYDE_ASC
    HOYDE_DESC
    NAVN_ASC
    NAVN_DESC
  }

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
    isFavourite: Boolean!
    lat: String
    lon: String
  }

  type Favourite {
    turId: Int!
    addedAt: String!
  }

  type User {
    id: ID!
    email: String!
    displayName: String
    createdAt: String!
  }
  input RegisterInput {
    email: String!
    password: String!
    displayName: String
  }
  type AuthPayload {
    user: User!
  }

  type Review {
    id: ID!
    turId: Int!
    user: User!
    melding: String
    rating: Int!
    createdAt: String!
    updatedAt: String!
  }
  type TurRatingSummary {
    turId: Int!
    count: Int!
    average: Float
  }

  type SiteStats {
    turer: Int!
    brukere: Int!
    kilometer: Float!
  }

  type Query {
    # Hent én tur på id
    tur(id: ID!): Tur

    # Liste med filtrering/paginering/sortering
    turer(
      sok: String
      type: TurType
      vanskelighet: Vanskelighet
      lokasjon: String
      first: Int = 50
      offset: Int = 0
      sort: TurSort = NAVN_ASC
      lat: String
      lon: String
    ): [Tur!]!

    me: User

    reviewsByTur(turId: Int!, first: Int = 20, offset: Int = 0): [Review!]!
    turRating(turId: Int!): TurRatingSummary!

    myFavouriteTrips(first: Int = 50, offset: Int = 0): [Tur!]!
    myFavourites(first: Int = 50, offset: Int = 0): [Favourite!]! # om dere også vil ha “rå” favoritter
    myReviews(first: Int = 20, offset: Int = 0): [Review!]!

    turerCount(
      sok: String
      type: TurType
      vanskelighet: Vanskelighet
      lokasjon: String
    ): Int!

    siteStats: SiteStats!
  }

  type Mutation {
    # Enkel upsert for manuell administrasjon fra UI
    upsertTur(
      id: Int!
      navn: String!
      lokasjon: String
      turtype: TurType!
      lengdeKm: Float
      hoydemeter: Int
      tid: String
      vanskelighetsgrad: Vanskelighet!
      bilderSti: String
      bilderGalleri: String
      lat: String
      lon: String
    ): Tur!

    register(input: RegisterInput!): AuthPayload!
    login(email: String!, password: String!): AuthPayload!
    logout: Boolean!

    upsertReview(turId: Int!, rating: Int!, melding: String): Review!
    deleteMyReview(turId: Int!): Boolean!

    addFavourite(turId: Int!): Boolean!
    removeFavourite(turId: Int!): Boolean!
    toggleFavourite(turId: Int!): Boolean!
  }
`;

/* Enum-mapping mellom DB (lowercase/no, txt) og GraphQL (UPPERCASE) */

export const toDbTurtype: Record<string, string> = {
  FOT: "fot",
  SKI: "ski",
  SYKKEL: "sykkel",
  ANNET: "annet",
  BREVANDRING: "brevandring",
};

export const fromDbTurtype: Record<string, string> = {
  fot: "FOT",
  ski: "SKI",
  sykkel: "SYKKEL",
  annet: "ANNET",
  brevandring: "BREVANDRING",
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
  lat: r.lat,
  lon: r.lon,
});

/* Hjelpere */

export function sortToSql(sort?: string): string {
  switch (sort) {
    case "LENGDE_ASC":
      return "lengde_km ASC NULLS LAST";
    case "LENGDE_DESC":
      return "lengde_km DESC NULLS LAST";
    case "HOYDE_ASC":
      return "hoydemeter ASC NULLS LAST";
    case "HOYDE_DESC":
      return "hoydemeter DESC NULLS LAST";
    case "NAVN_DESC":
      return "navn DESC";
    case "NAVN_ASC":
    default:
      return "navn ASC";
  }
}

const JWT_SECRET = process.env.JWT_SECRET || "dev-secret";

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

export const toIso = (v: any) => new Date(v).toISOString();

export const mapReview = (r: any) => ({
  id: r.id,
  turId: r.tur_id,
  melding: r.melding,
  rating: r.rating,
  createdAt: toIso(r.created_at),
  updatedAt: toIso(r.updated_at),
  user: {
    id: r.user_id,
    email: r.user_email,
    displayName: r.user_display_name,
    createdAt: toIso(r.user_created_at),
  },
});
