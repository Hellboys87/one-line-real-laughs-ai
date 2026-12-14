// One-liner entry: "One Line, Real Laughs: Life With AI Assistants"
//
// Joke choice: the recognisable moment is asking an assistant for
// something human and simple, then watching it turn that request
// into office process. "Mandatory Relaxation" is the oxymoron, the
// pre-read means homework before resting, and the follow-up to
// review my KPIs is the turn: even rest now has performance metrics.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I asked my assistant to help me relax, so it booked Mandatory Relaxation 2:00-2:20, pre-read attached, follow-up to review my KPIs.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
