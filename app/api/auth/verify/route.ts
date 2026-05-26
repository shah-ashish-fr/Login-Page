import type { NextRequest } from "next/server";

import { verifySession } from "@/server/services/auth.service";
import { handleApiError, successResponse } from "@/server/utils/api-response";
import { getAuthTokenFromRequest } from "@/server/utils/auth-token";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  try {
    const token = getAuthTokenFromRequest(request);
    const user = await verifySession(token);

    return successResponse({ authenticated: true, user }, "Authentication verified");
  } catch (error) {
    return handleApiError(error);
  }
}
