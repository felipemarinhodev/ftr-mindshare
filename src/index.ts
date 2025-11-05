import "reflect-metadata";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express5";
import express from "express";
import { AuthResolver } from "./resolvers/auth.resolver";
import { buildSchema } from "type-graphql";
import { UserResolver } from "./resolvers/user.resolver";
import "dotenv/config";

async function bootstrap() {
  const app = express();

  const schema = await buildSchema({
    resolvers: [AuthResolver, UserResolver],
    validate: false,
    emitSchemaFile: "./schema.graphql",
  });

  const server = new ApolloServer({
    schema,
  });

  await server.start();

  app.use(express.json());
  app.use("/graphql", express.json(), expressMiddleware(server));

  app.listen(
    {
      port: 4000,
    },
    () => {
      console.log("Server is running on http://localhost:4000");
    }
  );
}

bootstrap();
