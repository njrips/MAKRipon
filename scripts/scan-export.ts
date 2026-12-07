import { access } from "node:fs/promises";
import path from "node:path";
import { scanExportTree } from "../src/lib/export/scan";

async function main() {
  const root = path.join(process.cwd(), "out");

  try {
    await access(root);
  } catch {
    console.error("No static export at out/. Run npm run build first.");
    process.exit(1);
  }

  const hits = await scanExportTree(root);

  if (hits.length > 0) {
    console.error("Static export contains blocked text:");
    for (const hit of hits) {
      console.error(`- ${hit}`);
    }
    process.exit(1);
  }

  console.log("Static export scan passed.");
}

void main();
