export function parseRoutePath(routePath) {
  const routeParams = /:([a-zA-Z]+)/g;

  // (?<$1>[a-z0-9-_]+) -> Pega o grupo 1 e cria busca por letras, numeros maiusculas e minusculas, traço e underline
  const params = routePath.replaceAll(routeParams, "(?<$1>[a-z0-9-_]+)");

  // `^${params}(?<query>\\?(.*))?$` Explique:
  // ^ -> Início da string
  // ${params} -> O path com os parâmetros substituídos
  // (?<query>\\?(.*))? -> Grupo nomeado "query" que captura uma interrogação seguida de qualquer coisa (representando a query string), o ? indica que esse grupo é opcional
  // $ -> Fim da string
  const regex = new RegExp(`^${params}(?<query>\\?(.*))?$`);

  return regex;
}
