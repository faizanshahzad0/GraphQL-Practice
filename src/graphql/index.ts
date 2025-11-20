import { ApolloServer } from "@apollo/server";
import { userResolvers } from "./user/index.js";

// GraphQL Server
const CreateGraphqlServer = async () => {
  const Server = new ApolloServer({
    typeDefs: `
    ${userResolvers.typeDefs}
        type Query {
            ${userResolvers.queries}
        }
        type Mutation {
            ${userResolvers.mutations}
        }
    `,
    resolvers: {
      Query: {
        ...userResolvers.resolvers.queries,
      },
      Mutation: {
        ...userResolvers.resolvers.mutations,
      },
    },
  });

  return Server;
};

export default CreateGraphqlServer;
