import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One English sentence, at most 20 words and 150 characters (kit gate).
const PART_ONE =
  "I saw the reminder, nodded at it like a colleague, ";
const PART_TWO = "and we both assumed the other was going.";

function validate(text: string): void {
  if (text.length < 1 || text.length > 150) {
    throw new Error(`entry must be 1-150 characters, got ${text.length}`);
  }
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length > 20) {
    throw new Error(`entry must be at most 20 words, got ${words.length}`);
  }
  if (!/[.!?]$/.test(text.trim())) {
    throw new Error("entry must end as a complete sentence");
  }
}

const entry = PART_ONE + PART_TWO;
validate(entry);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
