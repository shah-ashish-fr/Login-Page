export interface LoginFormValues {
  email: string;
  password: string;
  rememberMe: boolean;
}

export type LoginFieldName = keyof Pick<LoginFormValues, "email" | "password">;

export type UserRole = "admin" | "manager" | "user";

export interface PublicUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AuthSession {
  expiresIn: string;
  token: string;
  user: PublicUser;
}
