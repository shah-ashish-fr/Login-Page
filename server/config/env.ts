import { z } from "zod";

const envSchema = z.object({
  AUTH_COOKIE_NAME: z.string().min(1).default("dropty_auth_token"),
  DROPTY_DASHBOARD_API_URL: z.string().url().default("https://devapi.dropty.com/"),
  DUMMY_USER_EMAIL: z.string().email().default("admin@dropty.com"),
  DUMMY_USER_ID: z.string().min(1).default("user_dropty_admin"),
  DUMMY_USER_NAME: z.string().min(1).default("Dropty Admin"),
  DUMMY_USER_PASSWORD_HASH: z.string().min(20),
  DUMMY_USER_ROLE: z.enum(["admin", "manager", "user"]).default("admin"),
  JWT_EXPIRES_IN: z.string().min(1).default("1h"),
  JWT_SECRET: z.string().min(32),
});

export type ServerEnv = z.infer<typeof envSchema>;

let cachedEnv: ServerEnv | null = null;

export function getServerEnv(): ServerEnv {
  if (cachedEnv) {
    return cachedEnv;
  }

  const parsedEnv = envSchema.safeParse(process.env);

  if (!parsedEnv.success) {
    const missingFields = parsedEnv.error.issues
      .map((issue) => issue.path.join("."))
      .filter(Boolean)
      .join(", ");

    throw new Error(`Invalid server environment configuration: ${missingFields}`);
  }

  cachedEnv = parsedEnv.data;
  return cachedEnv;
}
