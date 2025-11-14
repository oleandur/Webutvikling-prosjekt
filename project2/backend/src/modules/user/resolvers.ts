import * as service from "./service.js";

export const resolvers = {
  Query: {
    me: (_: any, __: any, ctx: any) => service.me(ctx),
  },
  Mutation: {
    register: (_: any, { input }: any, ctx: any) =>
      service.register(ctx, input),
    login: (_: any, args: { email: string; password: string }, ctx: any) =>
      service.login(ctx, args),
    logout: (_: any, __: any, ctx: any) => service.logout(ctx),
  },
};
