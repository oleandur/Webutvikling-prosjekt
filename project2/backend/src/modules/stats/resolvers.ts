// modules/stats/resolvers.ts
import * as service from "./service.js";

export const resolvers = {
  Query: {
    siteStats: (_: any, __: any, ctx: any) => service.siteStats(ctx),
  },
};
