import z from "zod";
import type { TBookEntity, TBookImage, TBookPrice } from "../../domain/entity";
import { IsImageUrlValid, IsPriceValid } from "../../domain/rules";

// prettier-ignore
export interface IBookPort {
  create(book: Pick<TBookEntity, "title" | "author" | "description"> & { images: Pick<TBookImage, "url">[], prices: Pick<TBookPrice, "price" | "currency">[] }): Promise<TBookEntity>;
}

export const CreateBookContractSchema = z.object({
  title: z.string(),
  author: z.string(),
  description: z.string(),
  images: z.array(
    z.object({
      url: z.string(),
    }),
  ),
  prices: z.array(
    z.object({
      price: z.number(),
      currency: z.string(),
    }),
  ),
});

export type TCreateBookContract = z.infer<typeof CreateBookContractSchema>;

export class CCreateBookUseCase {
  constructor(private readonly bookPort: IBookPort) {}

  async execute(book: TCreateBookContract): Promise<TBookEntity> {
    const result = CreateBookContractSchema.safeParse(book);
    if (!result.success) throw new Error(result.error.message);

    for (const image of result.data.images) {
      const imageResult = IsImageUrlValid(image.url);
      if (imageResult.failed()) throw new Error(imageResult.message());
    }

    for (const price of result.data.prices) {
      const priceResult = IsPriceValid(price.price, price.currency);
      if (priceResult.failed()) throw new Error(priceResult.message());
    }

    return this.bookPort.create(result.data);
  }
}
