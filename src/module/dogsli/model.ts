// Model define the data structure and validation for the request and response
import { t } from "elysia";

export namespace DogsliModel {
  // Define a DTO for Elysia validation
  export const dogsliBody = t.Object({
    name: t.String(),
    description: t.String(),
    tag: t.String(),
    url: t.File(),
    type: t.String()
  });

  // Define it as TypeScript type
  export type dogsliBody = typeof dogsliBody.static;
}