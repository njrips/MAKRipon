import { readFileSync, writeFileSync } from "node:fs";
import { site } from "../src/content/site";
import { buildCv, cvOptions } from "../src/lib/content/cv";
import { renderCvPdf } from "../src/lib/content/cv-pdf";
import { validateContent } from "../src/lib/content/validate";

const errors = validateContent(site);
if (errors.length > 0) throw new Error(errors.join("\n"));

const check = process.argv.includes("--check");
for (const option of cvOptions(site)) {
  const file = new URL(`../public${option.href}`, import.meta.url);
  const pdf = renderCvPdf(buildCv(site, option.id));
  if (check) {
    let current = "";
    try {
      current = readFileSync(file, "utf8");
    } catch {
      // Report a missing file below.
    }
    if (current !== pdf) {
      console.error(`${option.href} is out of date. Run npm run write-cv.`);
      process.exitCode = 1;
    }
  } else {
    writeFileSync(file, pdf, "ascii");
    console.log(`Wrote ${option.href}`);
  }
}
