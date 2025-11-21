import "dotenv/config";
import express from "express";
import http from "http";
import cors from "cors";
import cookieParser from "cookie-parser";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express4";
import { ApolloServerPluginDrainHttpServer } from "@apollo/server/plugin/drainHttpServer";

import { typeDefs, resolvers } from "../api/schema.js";
import { createContext, type GraphQLContext } from "../api/context.js";
import { formatError } from "../common/errors.js";

async function start() {
  const app = express();
  const httpServer = http.createServer(app);

  const ORIGIN = process.env.CORS_ORIGIN || "http://localhost:5173";
  app.use(
    cors({
      origin: ORIGIN,
      credentials: true,
    })
  );

  app.use(cookieParser());
  app.use(express.json({ limit: "1mb" }));

  const apollo = new ApolloServer<GraphQLContext>({
    typeDefs,
    resolvers,
    formatError,
    plugins: [ApolloServerPluginDrainHttpServer({ httpServer })],
  });

  await apollo.start();

  app.use(
    "/graphql",
    expressMiddleware<GraphQLContext>(apollo, {
      context: async ({ req, res }) => createContext(req, res),
    })
  );

  const PORT = Number(process.env.PORT || 3001);
  httpServer.listen(PORT, () => {
    console.log(`🚀 GraphQL ready at http://localhost:${PORT}/graphql`);
    console.log(`CORS origin: ${ORIGIN}`);
  });
}

start().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
