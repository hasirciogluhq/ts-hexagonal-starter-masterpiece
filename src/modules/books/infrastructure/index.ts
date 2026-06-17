import { CCreateBookUseCase } from "../application/usecases/create-book.useCase";
import { CListBooksUseCase } from "../application/usecases/list-book.useCase";
import { CListBooksV2UseCase } from "../application/usecases/list-book.v2.useCase";
import { CBookHandlers } from "./in/http/handler";
import { CFakePrismaOrDrizzle } from "./out/persistance/fake-prisma-or-drizzle";

export const CreateBookModule = () => {
  const bookPersistencePort = new CFakePrismaOrDrizzle([], [], []);
  const bookUseCases = {
    create: new CCreateBookUseCase(bookPersistencePort),
    list: new CListBooksUseCase(bookPersistencePort),
    v2: {
      list: new CListBooksV2UseCase(bookPersistencePort),
    },
  };
  const bookHandlers = new CBookHandlers(bookUseCases);

  return {
    useCases: bookUseCases,
    handlers: bookHandlers,
  };
};
