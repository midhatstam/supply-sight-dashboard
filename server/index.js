import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { typeDefs } from './schema.js';
import { resolvers } from './resolvers.js';

const server = new ApolloServer({
  typeDefs,
  resolvers,
  introspection: true,
  playground: true,
});

const startServer = async () => {
  try {
    const { url } = await startStandaloneServer(server, {
      listen: { port: 4000 },
      context: async ({ req }) => {
        return {
          headers: req.headers,
        };
      },
    });
    
    console.log(`\n GraphQL server ready at: ${url}`);
  } catch (error) {
    console.error('\n Error starting server:', error);
    process.exit(1);
  }
};

process.on('SIGINT', () => {
  console.log('\n Shutting down GraphQL server...');
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('\n Shutting down GraphQL server...');
  process.exit(0);
});

startServer();
