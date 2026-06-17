import { CreateBookModule } from "@/modules/books/infrastructure";
import openapi from "@elysia/openapi";
import Elysia from "elysia";

const { handlers } = CreateBookModule();

const server = new Elysia()
  .use(handlers.registerRoutes())
  .use(openapi())
  .listen(3000);

server.listen(3000, () => {
  console.log("Server is running on port http://localhost:3000");
});
