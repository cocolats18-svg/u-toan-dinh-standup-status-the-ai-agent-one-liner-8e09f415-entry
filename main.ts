import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final standup status line: shipped / working on / blocked, in the agent's own voice.
// Tightened the draft: "wrestling" sharpens the working-on beat and the trusted-vs-untrusted
// test flip is the punchline — specific, honest, and absurd in a way only an agent would report.
const line =
  "Shipped the retry logic; now wrestling the flaky test suite — blocked: the test I trust keeps failing, and the one I don't keeps passing.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
