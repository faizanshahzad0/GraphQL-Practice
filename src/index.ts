import "dotenv/config";
import express from "express";
import { startStandaloneServer } from "@apollo/server/standalone";
import bodyParser from "body-parser";
import cors from "cors";
import CreateGraphqlServer from "./graphql/index.js";
import UserService from "./services/user.js";

const Init = async () => {
  const app = express();
  const PORT = Number(process.env.PORT) || 8080;

  app.use(express.json());

  app.use(bodyParser.json());
  app.use(cors());

  const { url } = await startStandaloneServer(await CreateGraphqlServer(), {
    context: async ({ req }) => {
      const token = req.headers["token"];
      try {
        const User = UserService.decodeToken(token as string);
        return { User };
      } catch (error) {
        return {};
      }
    },
    listen: { port: 8080 },
  });

  console.log("🚀 Server running at:", url);

  app.get("/", (req: express.Request, res: express.Response) => {
    res.json({ message: "Server is up and running" });
  });

  app.listen(PORT, () => {
    console.log(`Server started on PORT: ${PORT}`);
  });
};

Init();
