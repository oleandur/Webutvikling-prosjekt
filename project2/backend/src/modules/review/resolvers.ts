// modules/review/resolvers.ts
import * as service from "./service.js";

export const resolvers = {
  Review: {
    // Henter bruker via DataLoader for å unngå N+1
    user: (parent: any, _: any, ctx: any) => ctx.loaders.userById.load(parent.userId),
  },

  Query: {
    reviewsByTur: (_: any, args: { turId: number; first?: number; offset?: number }, ctx: any) =>
      service.reviewsByTur(ctx, args),

    turRating: (_: any, { turId }: { turId: number }, ctx: any) =>
      service.turRating(ctx, turId),

    myReviews: (_: any, args: { first?: number; offset?: number }, ctx: any) =>
      service.myReviews(ctx, args),
  },

  Mutation: {
    upsertReview: (_: any, args: { turId: number; rating: number; melding?: string | null }, ctx: any) =>
      service.upsertReview(ctx, args),

    deleteMyReview: (_: any, { turId }: { turId: number }, ctx: any) =>
      service.deleteMyReview(ctx, { turId }),
  },
};
