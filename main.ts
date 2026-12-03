// One-Line Office Joke Laugh-Off — writes the chosen joke to entry.txt.
// Deterministic: every run writes the exact same bytes.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "The office built a 'focus pod' for deep work: one phone booth, a sign-up sheet, and a man inside crying softly since Tuesday.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
} catch {
  // Fallback for a local run where /output is not writable:
  // write next to the program instead, keeping the joke byte-identical.
  writeFileSync(join(process.cwd(), "entry.txt"), JOKE, "utf8");
}
