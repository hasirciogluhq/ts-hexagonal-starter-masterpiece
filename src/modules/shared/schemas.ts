import z from "zod";

export const PaginationSchema = z.object({
  page: z.number().min(1).default(1),
  limit: z.number().min(1).max(100).default(10),
});

export type TPagination = z.infer<typeof PaginationSchema>;

export const PaginatedResponseSchema = z.object({
  data: z.array(z.any()),
  pagination: PaginationSchema,
});

export type TPaginatedResponse = z.infer<typeof PaginatedResponseSchema>;

export const AuthzFailureSchema = z.object({
  code: z.string(),
  message: z.string(),
  details: z.array(z.any()),
});

export type TAuthzFailure = z.infer<typeof AuthzFailureSchema>;

export const Success200EnvelopeSchema = z.object({
  success: z.literal(true),
  code: z.literal(200),
  message: z.string().optional().default("Success"),
  data: z.any(),
});

export type TSuccess200Envelope = z.infer<typeof Success200EnvelopeSchema>;
