import 'dotenv/config';
import { ApolloServer } from 'apollo-server';
import { typeDefs, resolvers } from './schema.js';

const server = new ApolloServer({ typeDefs, resolvers });
const PORT = Number(process.env.PORT ?? 3001);

server.listen({ port: PORT, host: '0.0.0.0' }).then(({ url }) => {
  console.log(`🚀 GraphQL ready at ${url}`);
});