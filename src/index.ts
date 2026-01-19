import { Elysia } from "elysia";
import { node } from "@elysiajs/node";
import dogsli from "./module/dogsli/index.js";

const app = new Elysia({ adapter: node() })
  .get("/", () => "Hello Elysia")
  .use(dogsli)
  .listen(3000, ({ hostname, port }) => {
    console.log(`🦊 Elysia is running at http://${hostname}:${port}`);
  });
          