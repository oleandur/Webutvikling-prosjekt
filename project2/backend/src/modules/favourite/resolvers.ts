import * as service from "./service.js";
import type { Pool } from "pg";

type GraphQLContext = {
  userId?: string;
  pool: Pool;
};

export const resolvers = {
  Query: {
    myFavouriteTrips: (
      _: unknown,
      args: { first?: number; offset?: number },
      ctx: GraphQLContext
    ) => service.myFavouriteTrips(ctx, args),

    myFavouriteTripsTotal: (
      _: unknown,
      __: unknown,
      ctx: GraphQLContext
    ) => service.myFavouriteTripsTotal(ctx),

    myFavourites: (
      _: unknown,
      args: { first?: number; offset?: number },
      ctx: GraphQLContext
    ) => service.myFavourites(ctx, args),
  },

  Mutation: {
    addFavourite: (
      _: unknown,
      { turId }: { turId: number },
      ctx: GraphQLContext
    ) => service.addFavourite(ctx, turId),

    removeFavourite: (
      _: unknown,
      { turId }: { turId: number },
      ctx: GraphQLContext
    ) => service.removeFavourite(ctx, turId),

    toggleFavourite: (
      _: unknown,
      { turId }: { turId: number },
      ctx: GraphQLContext
    ) => service.toggleFavourite(ctx, turId),
  },
};
