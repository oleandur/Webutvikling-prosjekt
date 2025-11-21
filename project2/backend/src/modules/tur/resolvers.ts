import * as service from "./service.js";
import type { Pool } from "pg";
import { buildLoaders } from "../../common/dataloaders.js";

type TurParent = {
  id: number;
  isFavourite?: boolean;
};

type UpsertTurArgs = {
  id: number;
  navn: string;
  lokasjon?: string;
  turtype: string;
  lengdeKm?: number;
  hoydemeter?: number;
  tid?: string;
  vanskelighetsgrad: string;
  bilderSti?: string;
  bilderGalleri?: string;
  lat?: string;
  lon?: string;
};

type GraphQLContext = {
  userId: string;
  pool: Pool;
  loaders: ReturnType<typeof buildLoaders>;
};

export const resolvers = {
  Tur: {
    isFavourite: (parent: TurParent, _: unknown, ctx: GraphQLContext) => {
      if (typeof parent.isFavourite === "boolean") return parent.isFavourite;
      if (!ctx.userId) return false;
      return ctx.loaders.favouriteByTurId.load(parent.id);
    },
  },

  Query: {
    tur: (_: unknown, { id }: { id: number }, ctx: GraphQLContext) =>
      service.getTur(ctx, Number(id)),

    turer: (_: unknown, args: Record<string, unknown>, ctx: GraphQLContext) =>
      service.listTurer(ctx, args),

    turerCount: (
      _: unknown,
      args: Record<string, unknown>,
      ctx: GraphQLContext
    ) => service.turerCount(ctx, args),

    tripFacets: (
      _: unknown,
      args: Parameters<typeof service.tripFacets>[1],
      ctx: GraphQLContext
    ) => service.tripFacets(ctx, args),
  },

  Mutation: {
    upsertTur: (_: unknown, args: UpsertTurArgs, ctx: GraphQLContext) =>
      service.upsertTur(ctx, args),
  },
};
