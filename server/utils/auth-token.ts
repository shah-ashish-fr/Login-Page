import type { NextRequest, NextResponse } from "next/server";

import { getServerEnv } from "@/server/config/env";
import { unauthorized } from "@/server/utils/api-error";

export function getAuthTokenFromRequest(request: NextRequest): string {
  const env = getServerEnv();
  const authorizationHeader = request.headers.get("authorization");

  if (authorizationHeader?.startsWith("Bearer ")) {
    return authorizationHeader.slice("Bearer ".length).trim();
  }

  const cookieToken = request.cookies.get(env.AUTH_COOKIE_NAME)?.value;

  if (cookieToken) {
    return cookieToken;
  }

  throw unauthorized("Authentication token is required");
}

export function attachAuthCookie(
  response: NextResponse,
  token: string,
  rememberMe: boolean,
): NextResponse {
  const env = getServerEnv();

  response.cookies.set(env.AUTH_COOKIE_NAME, token, {
    httpOnly: true,
    maxAge: rememberMe ? 60 * 60 * 24 * 30 : 60 * 60,
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });

  return response;
}

export function clearAuthCookie(response: NextResponse): NextResponse {
  const env = getServerEnv();

  response.cookies.set(env.AUTH_COOKIE_NAME, "", {
    httpOnly: true,
    maxAge: 0,
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });

  return response;
}
