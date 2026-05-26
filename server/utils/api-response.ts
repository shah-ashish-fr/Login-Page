import { NextResponse } from "next/server";
import { ZodError } from "zod";

import { ApiError } from "@/server/utils/api-error";

interface SuccessBody<T> {
  success: true;
  message: string;
  data: T;
}

interface ErrorBody {
  success: false;
  message: string;
  error?: unknown;
}

export function successResponse<T>(
  data: T,
  message = "Request completed successfully",
  status = 200,
): NextResponse<SuccessBody<T>> {
  return NextResponse.json(
    {
      success: true,
      message,
      data,
    },
    { status },
  );
}

export function errorResponse(
  message: string,
  status = 500,
  error?: unknown,
): NextResponse<ErrorBody> {
  return NextResponse.json(
    {
      success: false,
      message,
      ...(error ? { error } : {}),
    },
    { status },
  );
}

export function handleApiError(error: unknown): NextResponse<ErrorBody> {
  if (error instanceof ApiError) {
    return errorResponse(error.message, error.statusCode, error.details);
  }

  if (error instanceof ZodError) {
    return errorResponse("Validation failed", 422, error.flatten());
  }

  console.error(error);
  return errorResponse("Internal server error", 500);
}
