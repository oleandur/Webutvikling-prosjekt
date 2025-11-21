import express from "express";
import http from "http";
import cors from "cors";
import cookieParser from "cookie-parser";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware, type ExpressContextFunctionArgument, } from "@as-integrations/express4";
import { ApolloServerPluginDrainHttpServer } from "@apollo/server/plugin/drainHttpServer";
import type { GraphQLFormattedError } from "graphql";
import { typeDefs, resolvers } from "../../src/api/schema.js";
import { createContext } from "../../src/api/context.js";

// Keep errors readable in tests
const testFormatError = (
    formattedError: GraphQLFormattedError, 
    fullError: unknown
): GraphQLFormattedError => {
  let original: Error | undefined;

  if (fullError instanceof Error) {
    original = fullError;
  } else if (
    typeof fullError === "object" &&
    fullError !== null &&
    "originalError" in fullError &&
    (fullError as { originalError?: unknown }).originalError instanceof Error
  ) {
    original = (fullError as { originalError?: undefined }).originalError;
  }

  const msg = original?.message || formattedError.message || "Error";
  return { ...formattedError, message: msg };
};

export async function start() {
    const app = express();
    const httpServer = http.createServer(app);

    const ORIGIN = process.env.CORS_ORIGIN || "http://localhost:5173";
    app.use(cors({ origin: ORIGIN, credentials: true }));
    app.use(cookieParser());
    app.use(express.json({ limit: "1mb" }));

    const apollo = new ApolloServer({
        typeDefs,
        resolvers,
        formatError: testFormatError,
        plugins: [ApolloServerPluginDrainHttpServer({ httpServer })],
    });

    await apollo.start();

    app.use(
        '/graphql',
        expressMiddleware(apollo, {
            context: async ({ req, res }: ExpressContextFunctionArgument) => {
                const ctx = createContext(req, res);
                // Test override: allow forcing a userId via header `x-test-user-id`
                const forced = req.headers?.['x-test-user-id'];
                if (forced) return { ...ctx, userId: String(forced) };
                return ctx;
            },
        })
    );

    // Return app without listening so tests can use supertest(app)
    return app;
}
