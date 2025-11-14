// modules/tur/resolvers.ts
import * as service from "./service.js";

export const resolvers = {
  Tur: {
    // Bruk prejoinet verdi hvis den finnes, ellers DataLoader
    isFavourite: (parent: any, _: any, ctx: any) => {
      if (typeof parent.isFavourite === "boolean") return parent.isFavourite;
      if (!ctx.userId) return false;
      return ctx.loaders.favouriteByTurId.load(parent.id);
    },
  },

  Query: {
    tur: (_: any, { id }: { id: number }, ctx: any) =>
      service.getTur(ctx, Number(id)),

    turer: (_: any, args: any, ctx: any) =>
      service.listTurer(ctx, args),

    turerCount: (_: any, args: any, ctx: any) =>
      service.turerCount(ctx, args),
  },

  Mutation: {
    upsertTur: (_: any, args: any, ctx: any) =>
      service.upsertTur(ctx, args),
  },
};
