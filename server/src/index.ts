import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { typeDefs } from "./schema";
import { resolvers } from "./resolvers";
import { createLoaders, type Context } from "./loaders";

const server = new ApolloServer<Context>({ typeDefs, resolvers });

const port = Number(process.env.PORT) || 4000;

const { url } = await startStandaloneServer(server, {
  listen: { port },
  context: async () => ({ loaders: createLoaders() }),
});

console.log(`🚀 Server ready at ${url}`);
