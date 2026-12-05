// One petty betrayal, filed as a photo-tagging report.
// The scene: a wedding album where the software knows the cake
// better than the bride, and adopts the waiter along the way.
import { writeFileSync } from "node:fs";

const scene = "At Maya's wedding, Photos tagged";
const mislabels = [
  "Maya 'Unknown'",
  "her three-tier cake 'Maya'",
  "and the waiter, in 12 shots, as 'Family'",
];

const line = `${scene} ${mislabels[0]}, ${mislabels[1]}, ${mislabels[2]}.`;

// The gate allows a single line of 1–140 characters; refuse to
// emit anything outside it rather than fail silently downstream.
if (line.length < 1 || line.length > 140 || line.includes("\n")) {
  throw new Error(`entry out of bounds: ${line.length} characters`);
}

try {
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  // Local runs have no /output mount; drop the same bytes beside
  // the program so the output can still be inspected by hand.
  writeFileSync(new URL("./entry.txt", import.meta.url), line + "\n", "utf8");
}
