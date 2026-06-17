import type { TBookEntity } from "../../domain/entity";
import type { TBookUseCases } from "../../infrastructure/in/http/handler";

export interface IBookPort {
  list(page: number, limit: number): Promise<TBookEntity[]>;
}

export class CScheduleUseCase {
  constructor(private readonly bookPort: IBookPort) {}

  async execute() {
    const books = await this.bookPort.list(1, 100);

    const randomBook = books[Math.floor(Math.random() * books.length)];
    console.log(randomBook);
  }
}
