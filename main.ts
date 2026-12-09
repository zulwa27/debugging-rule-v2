import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RULE_TEXT =
  "When a fix does not change the failure, trigger an intentional crash inside the edited branch before writing more code to prove that path and build are actually running.";

function ensureSingleLine(text: string, maxChars: number): string {
  if (/[\r\n\u2028\u2029]/.test(text)) {
    throw new Error("Rule text must not include newline characters.");
  }
  const normalized = text.trim();
  if (normalized.length === 0) {
    throw new Error("Rule text cannot be blank.");
  }
  if (normalized !== text) {
    throw new Error("Rule text cannot have leading or trailing whitespace.");
  }
  if (normalized.length > maxChars) {
    throw new Error(`Rule text exceeds ${maxChars} characters.`);
  }
  return normalized;
}

function outputFolder(): string {
  const configured = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  return configured ? configured : "/output";
}

function execute(): void {
  const entryLine = ensureSingleLine(RULE_TEXT, 200);
  const folder = outputFolder();
  mkdirSync(folder, { recursive: true });
  writeFileSync(join(folder, "entry.txt"), entryLine, "utf8");
}

execute();
