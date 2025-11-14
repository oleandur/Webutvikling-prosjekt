import * as service from "./service.js";

export const resolvers = {
  Query: {
    myFavouriteTrips: (
      _: any,
      args: { first?: number; offset?: number },
      ctx: any
    ) => service.myFavouriteTrips(ctx, args),

    myFavourites: (
      _: any,
      args: { first?: number; offset?: number },
      ctx: any
    ) => service.myFavourites(ctx, args),
  },

  Mutation: {
    addFavourite: (_: any, { turId }: { turId: number }, ctx: any) =>
      service.addFavourite(ctx, turId),

    removeFavourite: (_: any, { turId }: { turId: number }, ctx: any) =>
      service.removeFavourite(ctx, turId),

    toggleFavourite: (_: any, { turId }: { turId: number }, ctx: any) =>
      service.toggleFavourite(ctx, turId),
  },
};
