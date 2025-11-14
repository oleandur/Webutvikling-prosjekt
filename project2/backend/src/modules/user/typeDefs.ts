// modules/user/typeDefs.ts
import { gql } from "graphql-tag";

export const typeDefs = gql`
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

  extend type Query {
    me: User
  }

  extend type Mutation {
    register(input: RegisterInput!): AuthPayload!
    login(email: String!, password: String!): AuthPayload!
    logout: Boolean!
  }
`;
