import * as service from "./service.js";
import type { Pool } from "pg";

type GraphQLContext = {
  pool: Pool;
};

export const resolvers = {
  Query: {
    siteStats: (_: unknown, __: unknown, ctx: GraphQLContext) =>
      service.siteStats(ctx),
  },
};
