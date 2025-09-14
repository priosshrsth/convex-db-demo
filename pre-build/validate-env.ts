import { ConsoleColor, consoleLogOnServer } from "src/core/utils/consoleLogOnServer";
import type { ZodType } from "zod/v4";
import { publicEnv, publicEnvSchema } from "@/env/public.env";
import { serverEnv, serverEnvSchema } from "@/env/server.env";

function validateSchema(schema: ZodType, data: unknown, isPublic = false) {
  const result = schema.safeParse(data);
  if (!result.success) {
    const errors = result.error.issues.map(
      (err) => `${isPublic ? "NEXT_PUBLIC_" : ""}${err.path.join(".")}: ${err.message}`,
    );
    consoleLogOnServer(errors, {
      color: ConsoleColor.Magenta,
    });
    throw new Error("Invalid env configuration!");
  }
}

function validatePublicSchema() {
  validateSchema(publicEnvSchema, publicEnv, true);
}

function validateServerSchema() {
  validateSchema(serverEnvSchema, serverEnv);
}

function validateEnv() {
  validatePublicSchema();
  if (typeof process === "undefined" || process.browser) {
    return true;
  }

  validateServerSchema();
}

export const execute: IPreBuildFunction = async () => {
  consoleLogOnServer("Validating env variables...", {
    color: ConsoleColor.Cyan,
  });
  validateEnv();
  consoleLogOnServer("Validated env variables!", {
    color: ConsoleColor.Green,
  });
};
