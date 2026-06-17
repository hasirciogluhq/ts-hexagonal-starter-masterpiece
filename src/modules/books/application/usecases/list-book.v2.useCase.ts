import z from "zod";
import type { TBookEntity, TBookV2Entity } from "../../domain/entity";

// prettier-ignore
export interface IBookV2Port {
  list(page: number, limit: number): Promise<TBookV2Entity[]>;
}

export const ListBooksV2ContractSchema = z.object({
  page: z.number(),
  limit: z.number(),
});

export type TListBooksV2Contract = z.infer<typeof ListBooksV2ContractSchema>;

export class CListBooksV2UseCase {
  constructor(private readonly bookPort: IBookV2Port) {}

  async execute(params: TListBooksV2Contract): Promise<TBookV2Entity[]> {
    const result = ListBooksV2ContractSchema.safeParse(params);
    if (!result.success) throw new Error(result.error.message);

    return this.bookPort.list(result.data.page, result.data.limit);
  }
}
