import * as service from "./service.js";
import type { Pool } from "pg";
import { buildLoaders } from "../../common/dataloaders.js";

type ReviewParent = {
  userId: string;
  turId: number;
};

type GraphQLContext = {
  userId: string;
  pool: Pool;
  loaders: ReturnType<typeof buildLoaders>;
};

export const resolvers = {
  Review: {
    user: (parent: ReviewParent, _: unknown, ctx: GraphQLContext) =>
      ctx.loaders.userById.load(parent.userId),

    tur: (parent: ReviewParent, _: unknown, ctx: GraphQLContext) =>
      ctx.loaders.turById.load(parent.turId),
  },

  Query: {
    reviewsByTur: (
      _: unknown,
      args: { turId: number; first?: number; offset?: number },
      ctx: GraphQLContext
    ) => service.reviewsByTur(ctx, args),

    turRating: (
      _: unknown,
      { turId }: { turId: number },
      ctx: GraphQLContext
    ) => service.turRating(ctx, turId),

    myReviews: (
      _: unknown,
      args: { first?: number; offset?: number },
      ctx: GraphQLContext
    ) => service.myReviews(ctx, args),

    myReviewsTotal: (
      _: unknown,
      __: unknown,
      ctx: GraphQLContext
    ) => service.myReviewsTotal(ctx),
  },

  Mutation: {
    upsertReview: (
      _: unknown,
      args: { turId: number; rating: number; melding?: string | null },
      ctx: GraphQLContext
    ) => service.upsertReview(ctx, args),

    deleteMyReview: (
      _: unknown,
      { turId }: { turId: number },
      ctx: GraphQLContext
    ) => service.deleteMyReview(ctx, { turId }),
  },
};
