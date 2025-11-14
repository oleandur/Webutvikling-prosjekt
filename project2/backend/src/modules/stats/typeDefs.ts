// modules/stats/typeDefs.ts
import { gql } from "graphql-tag";

export const typeDefs = gql`
  type SiteStats {
    turer: Int!
    brukere: Int!
    kilometer: Float!
  }

  extend type Query {
    siteStats: SiteStats!
  }
`;
