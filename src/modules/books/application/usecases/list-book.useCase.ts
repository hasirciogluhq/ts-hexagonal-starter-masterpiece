import z from "zod";
import type { TBookEntity } from "../../domain/entity";

// prettier-ignore
export interface IBookPort {
  list(page: number, limit: number): Promise<TBookEntity[]>;
}

export const ListBooksContractSchema = z.object({
  page: z.number(),
  limit: z.number(),
});

export type TListBooksContract = z.infer<typeof ListBooksContractSchema>;

export class CListBooksUseCase {
  constructor(private readonly bookPort: IBookPort) {}

  async execute(params: TListBooksContract): Promise<TBookEntity[]> {
    const result = ListBooksContractSchema.safeParse(params);
    if (!result.success) throw new Error(result.error.message);

    return this.bookPort.list(result.data.page, result.data.limit);
  }
}
