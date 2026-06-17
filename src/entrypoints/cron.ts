import { CreateRandomBooks } from "@/modules/books/application/services/random";
import { CScheduleUseCase } from "@/modules/books/application/usecases/schedule.useCase";
import { CCron } from "@/modules/books/infrastructure/in/cron/cron";
import { CFakePrismaOrDrizzle } from "@/modules/books/infrastructure/out/persistance/fake-prisma-or-drizzle";

const books = CreateRandomBooks(100);

const onlyBooks = books.map((book) => ({
  id: book.id,
  title: book.title,
  author: book.author,
  description: book.description,
  createdAt: book.createdAt,
  updatedAt: book.updatedAt,
}));

const onlyImages = books.flatMap((book) => book.images);
const onlyPrices = books.flatMap((book) => book.prices);

const bookDatastore = new CFakePrismaOrDrizzle(
  onlyBooks,
  onlyImages,
  onlyPrices,
);

const cron = new CCron(new CScheduleUseCase(bookDatastore));

cron.registerCron();