import type { NextRequest } from "next/server";
import type { z } from "zod";

import { badRequest, validationFailed } from "@/server/utils/api-error";

export async function validateJsonBody<TSchema extends z.ZodType>(
  request: NextRequest,
  schema: TSchema,
): Promise<z.infer<TSchema>> {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    throw badRequest("Request body must be valid JSON");
  }

  const parsedBody = schema.safeParse(body);

  if (!parsedBody.success) {
    throw validationFailed(parsedBody.error.flatten());
  }

  return parsedBody.data;
}
