import { clearAuthCookie } from "@/server/utils/auth-token";
import { handleApiError, successResponse } from "@/server/utils/api-response";

export const runtime = "nodejs";

export async function POST() {
  try {
    const response = successResponse({ authenticated: false }, "Logout successful");

    return clearAuthCookie(response);
  } catch (error) {
    return handleApiError(error);
  }
}
