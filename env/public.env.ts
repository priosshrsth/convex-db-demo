import { z } from "zod/v4";

// Public environment schema
export const publicEnvSchema = z.object({
  CONVEX_URL: z.url(),
});

// Public environment object
export const publicEnv = {
  CONVEX_URL: process.env.NEXT_PUBLIC_CONVEX_URL,
} as unknown as z.output<typeof publicEnvSchema>;
