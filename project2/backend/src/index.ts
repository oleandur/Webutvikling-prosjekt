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

export type Ctx = {
  userId: string | null;
  setAuthCookie: (t: string) => void;
  clearAuthCookie: () => void;
};

export async function createApp() {
  const server = new ApolloServer<Ctx>({ typeDefs, resolvers });
  await server.start();

  const app = express();
  app.use(cors({ origin: CORS_ORIGIN, credentials: true }));
  app.use(cookieParser());
  app.use(express.json());

  app.use(
    "/graphql",
    expressMiddleware(server, {
      context: async ({ req, res }) => {
        // Read JWT_SECRET at runtime, not at module load time
        const jwtSecret = process.env.JWT_SECRET || "dev-secret";
        
        // Debug logging
        if (process.env.VITEST === "true") {
          console.log('Cookies received:', req.cookies);
          console.log('Cookie name looking for:', COOKIE_NAME);
        }
        
        const token = req.cookies?.[COOKIE_NAME];
        let userId: string | null = null;
        if (token) {
          try {
            const decoded = jwt.verify(token, jwtSecret) as any;
            userId = String(decoded.uid); // Ensure it's a string
            if (process.env.VITEST === "true") {
              console.log('Decoded userId:', userId);
            }
          } catch (err) {
            if (process.env.VITEST === "true") {
              console.log('JWT verify error:', err);
            }
          }
        } else {
          if (process.env.VITEST === "true") {
            console.log('No token found in cookies');
          }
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

  return app;
}

async function main() {
  const app = await createApp();
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`GraphQL ready at http://localhost:${PORT}/graphql`);
  });
}

if (process.env.VITEST !== "true") {
  // ikke start http-server når Vitest kjører
  main().catch(console.error);
}