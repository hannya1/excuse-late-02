// A pistachio shell turns a considerate morning pause into an embarrassing self-own.
// The familiar doorstep scene sets up a quick, concrete reveal worth retelling.
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const LINE = "I'm late because I waited for a snail to clear my doorstep before realizing it was a pistachio shell.";

function validate(line: string): void {
  if (line.trim().length === 0) throw new Error("Line must not be only whitespace.");
  if (line !== line.trim()) throw new Error("Line must not start or end with whitespace.");
  if (/[\r\n\u2028\u2029]/u.test(line)) throw new Error("Line must not contain a newline.");
  if (/[\u0000-\u001F\u007F-\u009F]/u.test(line)) throw new Error("Line must not contain control characters.");
  if (Array.from(line).length > 200) throw new Error("Line must not exceed 200 characters.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
validate(LINE);
mkdirSync(outDir, { recursive: true });
writeFileSync(path.join(outDir, "entry.txt"), LINE, "utf8");
console.log(`${Array.from(LINE).length} characters: ${LINE}`);
