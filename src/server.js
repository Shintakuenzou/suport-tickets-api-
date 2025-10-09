import http from "node:http";
import { jsonHandler } from "./middleware/json-handler.js";
import { routeHandler } from "./middleware/route-handler.js";

async function listener(request, response) {
  await jsonHandler(request, response);

  routeHandler(request, response);
}

http.createServer(listener).listen(3000, (request, response) => {
  console.log("Servidor rodando na porta 3000");
});
