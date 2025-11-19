import { gql } from "graphql-tag";

export const typeDefs = gql`
  type Review {
    id: ID!
    turId: Int!
    tur: Tur!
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

  extend type Query {
    reviewsByTur(turId: Int!, first: Int = 20, offset: Int = 0): [Review!]!
    turRating(turId: Int!): TurRatingSummary!
    myReviews(first: Int = 20, offset: Int = 0): [Review!]!
    myReviewsTotal: Int!
  }

  extend type Mutation {
    upsertReview(turId: Int!, rating: Int!, melding: String): Review!
    deleteMyReview(turId: Int!): Boolean!
  }
`;
