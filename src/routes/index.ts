import { Router } from "express";
import { ticketRoutes } from "./tickets";

const routes = Router();

routes.use("/tickets", ticketRoutes);

export { routes };

// export const routes = [...tickets].map((route) => {
//   return { ...route, path: parseRoutePath(route.path) };
// });
