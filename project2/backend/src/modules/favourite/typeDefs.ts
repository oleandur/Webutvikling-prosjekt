import { gql } from "graphql-tag";

export const typeDefs = gql`
  type Favourite {
    turId: Int!
    addedAt: String!
  }

  extend type Query {
    myFavouriteTrips(first: Int = 50, offset: Int = 0): [Tur!]!
    myFavouriteTripsTotal: Int!
    myFavourites(first: Int = 50, offset: Int = 0): [Favourite!]!
  }

  extend type Mutation {
    addFavourite(turId: Int!): Boolean!
    removeFavourite(turId: Int!): Boolean!
    toggleFavourite(turId: Int!): Boolean!
  }
`;
