import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@apollo/server/express4";

import jwt from "jsonwebtoken";
import { typeDefs } from "./schema.js";
import { resolvers } from "./resolvers.js";

const PORT = Number(process.env.PORT ?? 3001);
const JWT_SECRET = process.env.JWT_SECRET || "dev-secret";
const COOKIE_NAME = process.env.COOKIE_NAME || "turapp_jwt";
const CORS_ORIGIN = process.env.CORS_ORIGIN || "http://localhost:5173";

type Ctx = {
  userId: string | null;
  setAuthCookie: (t: string) => void;
  clearAuthCookie: () => void;
};

async function main() {
  const server = new ApolloServer<Ctx>({ typeDefs, resolvers });
  await server.start();

  const app = express();
  app.use(cookieParser());
  app.use(cors({ origin: CORS_ORIGIN, credentials: true }));

  app.use(
    "/graphql",
    express.json(),
    expressMiddleware(server, {
      context: async ({ req, res }) => {
        const token = (req as any).cookies?.[COOKIE_NAME];
        let userId: string | null = null;
        if (token) {
          try {
            userId = (jwt.verify(token, JWT_SECRET) as any).uid;
          } catch {}
        }
        return {
          userId,
          setAuthCookie: (t: string) =>
            res.cookie(COOKIE_NAME, t, {
              httpOnly: true,
              sameSite: "lax",
              secure: process.env.NODE_ENV === "production",
              path: "/",
              maxAge: 7 * 24 * 60 * 60 * 1000,
            }),
          clearAuthCookie: () => res.clearCookie(COOKIE_NAME, { path: "/" }),
        };
      },
    })
  );

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`GraphQL ready at http://localhost:${PORT}/graphql`);
  });
}

main().catch(console.error);
