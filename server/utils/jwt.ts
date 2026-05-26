import jwt, { type SignOptions } from "jsonwebtoken";
import { z } from "zod";

import { getServerEnv } from "@/server/config/env";
import { unauthorized } from "@/server/utils/api-error";

const tokenPayloadSchema = z.object({
  email: z.string().email(),
  role: z.enum(["admin", "manager", "user"]),
  sub: z.string().min(1),
});

export type AuthTokenPayload = z.infer<typeof tokenPayloadSchema>;

export function signAuthToken(payload: AuthTokenPayload): string {
  const env = getServerEnv();
  const options: SignOptions = {
    expiresIn: env.JWT_EXPIRES_IN as SignOptions["expiresIn"],
  };

  return jwt.sign(payload, env.JWT_SECRET, options);
}

export function verifyAuthToken(token: string): AuthTokenPayload {
  const env = getServerEnv();

  try {
    const decodedToken = jwt.verify(token, env.JWT_SECRET);
    const parsedPayload = tokenPayloadSchema.safeParse(decodedToken);

    if (!parsedPayload.success) {
      throw unauthorized("Invalid authentication token");
    }

    return parsedPayload.data;
  } catch {
    throw unauthorized("Invalid or expired authentication token");
  }
}
