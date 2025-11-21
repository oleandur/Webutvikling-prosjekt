import type { Request, Response } from "express";
import type { Pool } from "pg";
import { pool } from "../common/db.js";
import { buildLoaders } from "../common/dataloaders.js";
import {
  getUserIdFromReq,
  setAuthCookie as setAuthCookieImpl,
  clearAuthCookie as clearAuthCookieImpl,
} from "../common/auth.js";

export type GraphQLContext = {
  pool: Pool;
  loaders: ReturnType<typeof buildLoaders>;
  setAuthCookie: (jwt: string) => void;
  clearAuthCookie: () => void;

  userId: string | undefined;
};

export function createContext(req: Request, res: Response): GraphQLContext {
  const userId = getUserIdFromReq(req);

  return {
    pool,
    loaders: buildLoaders(pool, userId),
    setAuthCookie: (jwt: string) => setAuthCookieImpl(res, jwt),
    clearAuthCookie: () => clearAuthCookieImpl(res),

    userId,
  };
  // const base = {
  //   pool,
  //   loaders: buildLoaders(pool, userId),
  //   setAuthCookie: (jwt: string) => setAuthCookieImpl(res, jwt),
  //   clearAuthCookie: () => clearAuthCookieImpl(res),
  // } satisfies Omit<GraphQLContext, "userId">;

  // return userId ? { ...base, userId } : base;
}
