import { mkdir, mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { scanExportTree } from "@/lib/export/scan";

describe("scanExportTree", () => {
  it("flags secret-shaped text and ignores other files", async () => {
    const root = await mkdtemp(path.join(tmpdir(), "nexus-export-"));
    await mkdir(path.join(root, "projects"), { recursive: true });
    await writeFile(path.join(root, "index.html"), "<h1>Name pending</h1>");
    await writeFile(
      path.join(root, "projects", "index.html"),
      "<p>password=hunter2</p>",
    );
    await writeFile(path.join(root, "app.js"), "password=from-the-runtime");
    await writeFile(path.join(root, "favicon.ico"), "not text");

    const hits = await scanExportTree(root);
    expect(hits).toEqual([path.join("projects", "index.html")]);
  });
});
