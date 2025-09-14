import fs from "node:fs";
import path from "node:path";
import { loadEnvConfig } from "@next/env";
import { ConsoleColor, consoleLogOnServer } from "src/core/utils/consoleLogOnServer";

loadEnvConfig(process.cwd());

// find all scripts in subfolder
const files = fs
  .readdirSync(path.join(__dirname, "pre-build"))
  .filter((file) => file.endsWith(".ts"))
  .sort();

for (const file of files) {
  try {
    const { execute }: { execute: IPreBuildFunction } = await import(`./pre-build/${file}`);
    consoleLogOnServer(`Running pre-build script '${file}'`, {
      color: ConsoleColor.Blue,
    });
    await execute();
  } catch (e: unknown) {
    consoleLogOnServer(
      {
        error: `SCRIPT RUNNER: pre-build script '${file}' did not execute successfully!`,
        message: (e as Error).message,
      },
      {
        color: ConsoleColor.Red,
      },
    );
    process.exit(1);
  }
}
