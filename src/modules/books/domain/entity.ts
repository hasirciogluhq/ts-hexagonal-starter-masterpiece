import z from "zod";

export const BookImageSchema = z.object({
  id: z.string(),
  url: z.string(),
  bookId: z.string(),
  createdAt: z.number(),
  updatedAt: z.number(),
});

export const BookPriceSchema = z.object({
  id: z.string(),
  price: z.number(),
  priceMinor: z.number(),
  currency: z.string(),
  bookId: z.string(),
  createdAt: z.number(),
  updatedAt: z.number(),
});

export const BookEntitySchema = z.object({
  id: z.string(),
  title: z.string(),
  author: z.string(),
  description: z.string(),
  createdAt: z.number(),
  updatedAt: z.number(),

  images: z.array(BookImageSchema),
  prices: z.array(BookPriceSchema),
});

export const BookV2EntitySchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  createdAt: z.number(),
  updatedAt: z.number(),

  images: z.array(BookImageSchema),
  prices: z.array(BookPriceSchema),
});

export type TBookEntity = z.infer<typeof BookEntitySchema>;
export type TBookImage = z.infer<typeof BookImageSchema>;
export type TBookPrice = z.infer<typeof BookPriceSchema>;
export type TBookV2Entity = z.infer<typeof BookV2EntitySchema>;
