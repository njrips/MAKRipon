import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const textExtensions = new Set([".html", ".txt", ".xml", ".json"]);

export const exportBlockedPattern =
  /-----BEGIN |sk_live_|AKIA[0-9A-Z]{16}|password\s*=|api[_-]?key\s*[:=]|not-for-publication/i;

export async function scanExportTree(root: string): Promise<string[]> {
  const errors: string[] = [];

  async function walk(dir: string) {
    const entries = await readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        await walk(full);
        continue;
      }
      if (!textExtensions.has(path.extname(entry.name))) continue;
      const text = await readFile(full, "utf8");
      if (exportBlockedPattern.test(text)) {
        errors.push(path.relative(root, full));
      }
    }
  }

  await walk(root);
  return errors;
}
