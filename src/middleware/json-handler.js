export async function jsonHandler(request, response) {
  const buffers = [];

  for await (const chunk of request) {
    buffers.push(chunk);
  }

  try {
    if (Buffer.concat(buffers).toString() === "") {
      request.body = {};
      return;
    }

    request.body = JSON.parse(Buffer.concat(buffers).toString());
  } catch (error) {
    request.body = null;
    console.log("Erro ao parsear JSON:", error);
  }

  // Define o cabeçalho Content-Type como application/json
  response.setHeader("Content-Type", "application/json");
}
