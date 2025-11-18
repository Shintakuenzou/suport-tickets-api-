// import { create } from "../controllers/tickets/create.js";
// import { deleteTicket } from "../controllers/tickets/delete-ticket.js";
// import { index } from "../controllers/tickets/index.js";
// import { updateStatus } from "../controllers/tickets/update-status.js";
// import { update } from "../controllers/tickets/update.js";

import { Router, type Request, type Response } from "express";
import { randomUUID } from "node:crypto";
import { Database } from "../database/database";

const ticketRoutes = Router();
const database = new Database();

ticketRoutes.get("/", (request: Request, resopnse: Response) => {
  const { status } = request.query;
  console.log(status);

  const filter = status ? { status } : {};

  const tickets = database.select("tickets", filter);
  resopnse.json({
    message: "Listagem de chamados",
    tickets,
  });
});

ticketRoutes.post("/", (request: Request, resopnse: Response) => {
  const { equipament, description, user_name } = request.body;

  resopnse.status(201).json({
    id: randomUUID(),
    equipament,
    description,
    user_name,
    status: "open",
    created_at: new Date(),
    updated_at: new Date(),
  });
});

ticketRoutes.put("/:id", (request: Request, resopnse: Response) => {
  const { id } = request.params;

  const { equipament, description, user_name } = request.body;

  const ticket = database.update("tickets", id, {
    equipament,
    description,
    user_name,
    updated_at: new Date(),
  });
  console.log(ticket);

  resopnse.json({
    message: "Chamado atualizado com sucesso",
    ticket,
  });
});

ticketRoutes.patch("/:id/close", (request: Request, resopnse: Response) => {
  const { id } = request.params;
  const { soltion } = request.body;

  const ticket = database.update("tickets", id, {
    status: "closed",
    soltion,
    updated_at: new Date(),
  });

  resopnse.json({
    ticket,
  });
});

ticketRoutes.delete("/:id", (request: Request, resopnse: Response) => {
  const { id } = request.params;

  database.delete("tickets", id);

  resopnse.json({
    message: "Chamado deletado com sucesso",
  });
});

// export const tickets = [
//   {
//     method: "POST",
//     path: "/tickets",
//     controller: create,
//   },
//   {
//     method: "GET",
//     path: "/tickets",
//     controller: index,
//   },
//   {
//     method: "PUT",
//     path: "/tickets/:id",
//     controller: update,
//   },
//   {
//     method: "PATCH",
//     path: "/tickets/:id/close",
//     controller: updateStatus,
//   },
//   {
//     method: "DELETE",
//     path: "/tickets/:id",
//     controller: deleteTicket,
//   },
// ];

export { ticketRoutes };
