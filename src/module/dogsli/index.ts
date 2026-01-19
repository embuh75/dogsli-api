import { Elysia } from "elysia";
import { services } from "./service.js";
import { DogsliModel } from "./model.js";

const dogsli = new Elysia({ prefix: "/dogsli" })
  .post("/add", async ({ body }) => {
      const result = services.create(body);
      return result;
    },
    { body: DogsliModel.dogsliBody },
  )
  .get("/", async () => {
    return await services.getAll();
  })
  .get("/search", async ({ query }) => {
    if (!query.name) {
      return { error: "Harap kirim parameter name" };
    }

    const result = await services.getbyName("name", query.name);
    return result;
  })
  .delete("/del/:id", async ({ params: { id } }) => {
    return await services.delete(id);
  });

export default dogsli;