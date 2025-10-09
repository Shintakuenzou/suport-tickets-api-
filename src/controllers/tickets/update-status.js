export function updateStatus({ request, response, database }) {
  const { id } = request.params;
  const { solucion } = request.body;

  database.update("tickets", id, { status: "closed", solucion });

  return response.end("OK");
}
