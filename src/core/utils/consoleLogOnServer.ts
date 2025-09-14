import { inspect } from "node:util";

export enum ConsoleColor {
  Black = 30,
  Red = 31,
  Green = 32,
  Yellow = 33,
  Blue = 34,
  Magenta = 35,
  Cyan = 36,
  White = 37,
  Gray = 90,
}

export enum ConsoleBgColor {
  Black = 40,
  Red = 41,
  Green = 42,
  Yellow = 43,
  Blue = 44,
  Magenta = 45,
  Cyan = 46,
  White = 47,
  Gray = 100,
}

type LogOptions = {
  clear?: boolean;
  color?: ConsoleColor;
  bgColor?: ConsoleBgColor;
};

const applyAnsiStyle = (text: string, color?: ConsoleColor, bgColor?: ConsoleBgColor): string => {
  const colorCode = color !== undefined ? `\x1b[${color}m` : "";
  const bgColorCode = bgColor !== undefined ? `\x1b[${bgColor}m` : "";
  return `${colorCode}${bgColorCode}${text}\x1b[0m`;
};

export const consoleLogOnServer = (message: unknown, options?: LogOptions) => {
  if (options?.clear) {
    process.stdout.write("\x1b[2J\x1b[0f");
  }

  const output =
    typeof message === "string" ? message : inspect(message, { colors: false, depth: null, compact: false });
  process.stdout.write(`${applyAnsiStyle(output, options?.color, options?.bgColor)}\n`);
};
