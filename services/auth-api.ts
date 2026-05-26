import type { AuthSession, PublicUser } from "@/types/auth";

const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL ?? "/api";

async function requestJson<TResponse>(
  path: string,
  init?: RequestInit,
): Promise<TResponse> {
  const response = await fetch(`${apiBaseUrl}${path}`, {
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...init?.headers,
    },
    ...init,
  });
  const payload = await response.json();

  if (!response.ok) {
    throw new Error(payload.message ?? "Request failed");
  }

  return payload.data;
}

export function loginWithEmail(input: {
  email: string;
  password: string;
  rememberMe?: boolean;
}): Promise<AuthSession> {
  return requestJson<AuthSession>("/auth/login", {
    body: JSON.stringify(input),
    method: "POST",
  });
}

export function verifyAuth(): Promise<{ authenticated: true; user: PublicUser }> {
  return requestJson<{ authenticated: true; user: PublicUser }>("/auth/verify");
}

export function logout(): Promise<{ authenticated: false }> {
  return requestJson<{ authenticated: false }>("/auth/logout", {
    method: "POST",
  });
}

export function getCurrentUser(): Promise<{ user: PublicUser }> {
  return requestJson<{ user: PublicUser }>("/auth/user");
}
