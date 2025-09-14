import { z } from "zod/v4";

// Server environment schema
export const serverEnvSchema = z.object({
  APP_ENV: z.enum(["development", "staging", "production", "preview", "local"]),
  CONVEX_DEPLOYMENT: z.string(),
  CONVEX_SITE_URL: z.url(),
});

export const serverEnv = {
  APP_ENV: process.env.APP_ENV || process.env.VERCEL_ENV || process.env.NODE_ENV,
  CONVEX_DEPLOYMENT: process.env.SUPABASE_SERVICE_ROLE_KEY,
  CONVEX_SITE_URL: process.env.CONVEX_SITE_URL,
} as unknown as z.output<typeof serverEnvSchema>;
