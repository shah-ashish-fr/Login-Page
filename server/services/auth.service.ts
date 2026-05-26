import bcrypt from "bcryptjs";

import { findUserByEmail, findUserById } from "@/server/repositories/user.repository";
import type { PublicUser } from "@/server/models/user";
import { toPublicUser } from "@/server/models/user";
import { forbidden, unauthorized } from "@/server/utils/api-error";
import { signAuthToken, verifyAuthToken } from "@/server/utils/jwt";
import type { LoginInput } from "@/server/validations/auth.validation";
import { getServerEnv } from "@/server/config/env";

export interface AuthSession {
  expiresIn: string;
  token: string;
  user: PublicUser;
}

export async function login(input: LoginInput): Promise<AuthSession> {
  const user = await findUserByEmail(input.email);

  if (!user) {
    throw unauthorized("Invalid email or password");
  }

  if (!user.isActive) {
    throw forbidden("User account is disabled");
  }

  const isValidPassword = await bcrypt.compare(input.password, user.passwordHash);

  if (!isValidPassword) {
    throw unauthorized("Invalid email or password");
  }

  const token = signAuthToken({
    email: user.email,
    role: user.role,
    sub: user.id,
  });

  return {
    expiresIn: getServerEnv().JWT_EXPIRES_IN,
    token,
    user: toPublicUser(user),
  };
}

export async function verifySession(token: string): Promise<PublicUser> {
  const payload = verifyAuthToken(token);
  const user = await findUserById(payload.sub);

  if (!user || !user.isActive) {
    throw unauthorized("User session is no longer valid");
  }

  return toPublicUser(user);
}
