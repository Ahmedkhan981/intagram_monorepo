import z from "zod";

export const envSchema = z.object({
  PORT: z.coerce.number().default(5000),
  NODE_ENV: z.enum(["development", "production"]).default("development"),
  MONGODB_URI: z.url(),

  SESSION_SECRET: z
    .string()
    .min(16, "SESSION_SECRET must be at least 16 characters long"),
  ACCESS_TOKEN_JWT_SECRET_KEY: z
    .string()
    .min(32, "ACCESS_TOKEN_JWT_SECRET_KEY must be at least 32 characters long"),
  REFRESH_TOKEN_JWT_SECRET_KEY: z
    .string()
    .min(32, "REFRESH_TOKEN_JWT_SECRET_KEY must be at least 32 characters long"),
});

export type Env = z.infer<typeof envSchema>;