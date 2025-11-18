import express from "express";
import { routes } from "./routes";

const app = express();
const PORT = 3333;

app.use(express.json());
//  app.use(routes) -> entende que todas as rotas estão dentro do express e vai ser usada dentro do app
app.use(routes);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

// async function listener(request, response) {
//   await jsonHandler(request, response);

//   routeHandler(request, response);
// }

// http.createServer(listener).listen(3000, (request, response) => {
//   console.log("Servidor rodando na porta 3000");
// });
