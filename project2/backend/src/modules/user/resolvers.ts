import * as service from "./service.js";
import type { Pool } from "pg";

type RegisterArgs = {
  input: { email: string; password: string; displayName?: string | null };
};

type GraphQLContext = {
  userId: string;
  pool: Pool;
  setAuthCookie: (jwt: string) => void;
  clearAuthCookie: () => void;
};

export const resolvers = {
  Query: {
    me: (_: unknown, __: unknown, ctx: GraphQLContext) => service.me(ctx),
  },
  Mutation: {
    register: (_: unknown, { input }: RegisterArgs, ctx: GraphQLContext) =>
      service.register(ctx, input),
    login: (
      _: unknown,
      args: { email: string; password: string },
      ctx: GraphQLContext
    ) => service.login(ctx, args),
    logout: (_: unknown, __: unknown, ctx: GraphQLContext) =>
      service.logout(ctx),
  },
};
