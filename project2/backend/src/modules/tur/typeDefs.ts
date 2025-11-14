// modules/tur/typeDefs.ts
import { gql } from "graphql-tag";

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

  extend type Query {
    tur(id: ID!): Tur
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

    turerCount(
      sok: String
      type: TurType
      vanskelighet: Vanskelighet
      lokasjon: String
    ): Int!
  }

  extend type Mutation {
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
  }
`;
