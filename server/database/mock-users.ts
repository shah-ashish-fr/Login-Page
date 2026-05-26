import { getServerEnv } from "@/server/config/env";
import type { User } from "@/server/models/user";

export function getMockUsers(): User[] {
  const env = getServerEnv();
  const now = new Date().toISOString();

  return [
    {
      id: env.DUMMY_USER_ID,
      email: env.DUMMY_USER_EMAIL.toLowerCase(),
      name: env.DUMMY_USER_NAME,
      role: env.DUMMY_USER_ROLE,
      passwordHash: env.DUMMY_USER_PASSWORD_HASH,
      isActive: true,
      createdAt: now,
      updatedAt: now,
    },
  ];
}
