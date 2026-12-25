import { mkdirSync, writeFileSync } from "node:fs";

export const LINE = "In 2030, your fridge will reorder oat milk, rate your 2 a.m. cheese choices, and ask if you really want to cancel its premium judgment plan.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, { mode: 0o644 });
} catch {}

console.log(LINE);
