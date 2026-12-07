import { site } from "../src/content/site";
import { validateContent } from "../src/lib/content/validate";

const errors = validateContent(site);

if (errors.length > 0) {
  console.error("Content validation failed:");
  for (const error of errors) {
    console.error(`- ${error}`);
  }
  process.exit(1);
}

console.log("Content validation passed.");
