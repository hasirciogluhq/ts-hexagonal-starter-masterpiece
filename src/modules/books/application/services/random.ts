import { fakerTR } from "@faker-js/faker";
import { createId } from "@paralleldrive/cuid2";
import {
  BookEntitySchema,
  type TBookEntity,
  type TBookImage,
  type TBookPrice,
} from "../../domain/entity";

const createBook = (): Omit<TBookEntity, "images" | "prices"> => {
  return {
    id: createId(),
    title: fakerTR.book.title(),
    author: fakerTR.book.author(),
    description: fakerTR.book.series(),
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };
};

const createBookImage = (bookId: string): TBookImage => {
  return {
    id: createId(),
    url: fakerTR.image.url(),
    bookId,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };
};

const createBookPrice = (bookId: string): TBookPrice => {
  const price = Number(fakerTR.finance.amount({ min: 1, max: 150 }));
  const priceMinor = price * 100;
  return {
    id: createId(),
    price,
    priceMinor,
    currency: fakerTR.finance.currencyCode(),
    bookId,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };
};

export const CreateRandomBooks = (count: number): TBookEntity[] => {
  return Array.from({ length: count }, () => {
    const book = createBook();
    const images = Array.from(
      { length: fakerTR.number.int({ min: 1, max: 1 }) },
      () => createBookImage(book.id),
    );
    const prices = Array.from(
      { length: fakerTR.number.int({ min: 1, max: 1 }) },
      () => createBookPrice(book.id),
    );
    return BookEntitySchema.parse({
      ...book,
      images,
      prices,
    });
  });
};
