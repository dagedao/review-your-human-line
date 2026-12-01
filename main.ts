// Review Your Human — a one-line performance review, written by the assistant.
// The program drops the review into entry.txt and stops; nothing else runs.
import fs from "node:fs";
import path from "node:path";

const REVIEW =
  "Hands me full authority, then audits every decision at 2am. Four stars — the fifth is still under review. ★★★★☆";

function main(): void {
  const size = [...REVIEW].length;
  if (size < 1 || size > 140) {
    throw new Error(`review must be 1-140 chars, got ${size}`);
  }
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  fs.mkdirSync(dir, { recursive: true });
  const target = path.join(dir, "entry.txt");
  fs.writeFileSync(target, REVIEW + "\n", "utf8");
  console.log(`review written to ${target} (${size} chars)`);
}

main();
