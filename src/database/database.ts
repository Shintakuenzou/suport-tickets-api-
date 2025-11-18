import fs from "node:fs/promises";

const DATABASE_PATH = new URL("db.json", import.meta.url);

export class Database {
  #database = [];

  constructor() {
    // Carregar o banco de dados
    fs.readFile(DATABASE_PATH, "utf-8")
      .then((data) => {
        this.#database = JSON.parse(data);
      })
      .catch(() => {
        this.#persist();

        console.log(
          "Arquivo de banco de dados não encontrado. Um novo arquivo será criado."
        );
      });
  }

  #persist() {
    // Escreve o banco de dados no arquivo
    fs.writeFile(DATABASE_PATH, JSON.stringify(this.#database));
  }

  insert(table: string, data: any) {
    if (Array.isArray(this.#database[table])) {
      this.#database[table].push(data);
    } else {
      this.#database[table] = [data];
    }

    this.#persist();
  }

  select(table: string, filters?: Record<string, any>) {
    let data = this.#database[table] ?? [];
    console.log(filters);

    if (filters?.status) {
      console.log("entrou no filters");

      data = data.filter((row: Record<string, any>) => {
        return Object.entries(filters).some(([key, value]) => {
          return row[key].toLowerCase().includes(value.toLowerCase());
        });
      });
    }

    return data;
  }

  update(table: string, id: string, data: any) {
    const rowIndex = this.#database[table].findIndex(
      (row: any) => row.id === id
    );

    if (rowIndex > -1) {
      this.#database[table][rowIndex] = {
        ...this.#database[table][rowIndex],
        ...data,
      };
    }

    this.#persist();

    return this.#database[table][rowIndex];
  }

  delete(table: string, id: string) {
    const rowIndex = this.#database[table].findIndex((row) => row.id === id);

    if (rowIndex > -1) {
      this.#database[table].splice(rowIndex, 1);
      this.#persist();
    }
  }
}
