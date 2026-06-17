import {
  CCreateBookUseCase,
  CreateBookContractSchema,
  type IBookPort,
} from "@/modules/books/application/usecases/create-book.useCase";
import {
  ListBooksContractSchema,
  type CListBooksUseCase,
} from "@/modules/books/application/usecases/list-book.useCase";
import {
  CListBooksV2UseCase,
  ListBooksV2ContractSchema,
} from "@/modules/books/application/usecases/list-book.v2.useCase";
import {
  BookEntitySchema,
  BookV2EntitySchema,
} from "@/modules/books/domain/entity";
import { AuthMiddlewareAdapter } from "@/modules/shared/auth";
import { Success200EnvelopeSchema } from "@/modules/shared/schemas";
import Elysia from "elysia";
import z from "zod";

export type TBookUseCases = {
  create: CCreateBookUseCase;
  list: CListBooksUseCase;
  v2: {
    list: CListBooksV2UseCase;
  };
};

export class CBookHandlers {
  constructor(private readonly bookUseCases: TBookUseCases) {}

  async registerRoutes() {
    return (
      new Elysia()
        //
        .use(AuthMiddlewareAdapter())
        .post(
          "/v1/books",
          async (req) => this.bookUseCases.create.execute(req.body),
          {
            body: CreateBookContractSchema,
            response: {
              201: BookEntitySchema,
            },
          },
        )
        .get(
          "/v1/books",
          async (req) => {
            return {
              success: true,
              code: 200,
              message: "Success",
              data: await this.bookUseCases.list.execute(req.body),
            };
          },
          {
            body: ListBooksContractSchema,
            response: {
              "200": Success200EnvelopeSchema.extend({
                data: z.array(BookEntitySchema),
              }),
            },
          },
        )
        .get(
          "/v2/books",
          async (req) => {
            const v2Body = await this.bookUseCases.v2.list.execute(req.body);
            return {
              success: true,
              code: 200,
              message: "Success",
              data: v2Body,
            };
          },
          {
            body: ListBooksV2ContractSchema,
            response: {
              "200": Success200EnvelopeSchema.extend({
                data: z.array(BookV2EntitySchema),
              }),
            },
          },
        )
    );
  }
}
