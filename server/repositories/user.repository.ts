import { getMockUsers } from "@/server/database/mock-users";
import type { User } from "@/server/models/user";

export async function findUserByEmail(email: string): Promise<User | null> {
  const normalizedEmail = email.trim().toLowerCase();

  return getMockUsers().find((user) => user.email === normalizedEmail) ?? null;
}

export async function findUserById(userId: string): Promise<User | null> {
  return getMockUsers().find((user) => user.id === userId) ?? null;
}
