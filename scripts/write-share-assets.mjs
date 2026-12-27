import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

// Compatibility entry point for the canonical CV generator.
const result = spawnSync(
  fileURLToPath(new URL("../node_modules/.bin/tsx", import.meta.url)),
  [fileURLToPath(new URL("./write-cv.ts", import.meta.url))],
  { stdio: "inherit" },
);
if (result.error) throw result.error;
process.exit(result.status ?? 1);
