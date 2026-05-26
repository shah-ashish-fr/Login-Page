import type { NextRequest } from "next/server";

import { login } from "@/server/services/auth.service";
import { attachAuthCookie } from "@/server/utils/auth-token";
import { handleApiError, successResponse } from "@/server/utils/api-response";
import { validateJsonBody } from "@/server/utils/validation";
import { loginSchema } from "@/server/validations/auth.validation";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const input = await validateJsonBody(request, loginSchema);
    const session = await login(input);
    const response = successResponse(session, "Login successful");

    return attachAuthCookie(response, session.token, input.rememberMe);
  } catch (error) {
    return handleApiError(error);
  }
}
