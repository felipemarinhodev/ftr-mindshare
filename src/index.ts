import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express5";
import "dotenv/config";
import express from "express";
import "reflect-metadata";
import { buildSchema } from "type-graphql";
import { buildContext } from "./graphql/context";
import {
  AuthResolver,
  CommentResolver,
  IdeaResolver,
  UserResolver,
  VoteResolver,
} from "./resolvers";

async function bootstrap() {
  const app = express();

  const schema = await buildSchema({
    resolvers: [
      AuthResolver,
      CommentResolver,
      IdeaResolver,
      UserResolver,
      VoteResolver,
    ],
    validate: false,
    emitSchemaFile: "./schema.graphql",
  });

  const server = new ApolloServer({
    schema,
  });

  await server.start();

  app.use(express.json());
  app.use(
    "/graphql",
    express.json(),
    expressMiddleware(server, { context: buildContext })
  );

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
