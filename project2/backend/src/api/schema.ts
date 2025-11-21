import { mergeTypeDefs, mergeResolvers } from "@graphql-tools/merge";
import type { IResolvers } from "@graphql-tools/utils";
import type { GraphQLContext } from "./context.js";

// Moduler
import { typeDefs as turTD } from "../modules/tur/typeDefs.js";
import { resolvers as turR } from "../modules/tur/resolvers.js";

import { typeDefs as userTD } from "../modules/user/typeDefs.js";
import { resolvers as userR } from "../modules/user/resolvers.js";

import { typeDefs as reviewTD } from "../modules/review/typeDefs.js";
import { resolvers as reviewR } from "../modules/review/resolvers.js";

import { typeDefs as favTD } from "../modules/favourite/typeDefs.js";
import { resolvers as favR } from "../modules/favourite/resolvers.js";

import { typeDefs as statsTD } from "../modules/stats/typeDefs.js";
import { resolvers as statsR } from "../modules/stats/resolvers.js";

const baseTypeDefs = `
  type Query { _empty: String }
  type Mutation { _empty: String }
`;

export const typeDefs = mergeTypeDefs([
  baseTypeDefs,
  turTD,
  userTD,
  reviewTD,
  favTD,
  statsTD,
]);
export const resolvers: IResolvers<unknown, GraphQLContext> = mergeResolvers([
  turR,
  userR,
  reviewR,
  favR,
  statsR,
]) as IResolvers<unknown, GraphQLContext>;
