import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { chromium } from "@playwright/test";
import { site } from "../src/content/site";
import { validateContent } from "../src/lib/content/validate";

const root = path.resolve(__dirname, "..");

function asset(file: string, type: string) {
  return `data:${type};base64,${readFileSync(path.join(root, file)).toString("base64")}`;
}

function escape(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function builtFonts() {
  const cssDir = path.join(root, "out/_next/static");
  if (!existsSync(cssDir)) return "";
  const files: string[] = [];
  const walk = (dir: string) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name.endsWith(".css")) files.push(full);
    }
  };
  walk(cssDir);
  const faces: string[] = [];
  for (const file of files) {
    const css = readFileSync(file, "utf8");
    const display = css.match(/--font-space:\s*([^;}]+)/)?.[1];
    const family = display?.split(",")[0].trim().replace(/["']/g, "");
    if (!family) continue;
    for (const face of css.match(/@font-face\s*\{[^}]+\}/g) ?? []) {
      if (!face.includes(family)) continue;
      const url = face.match(/url\(([^)]+\.woff2)\)/)?.[1].replace(/["']/g, "");
      if (!url) continue;
      const resolved = url.startsWith("/")
        ? path.join(root, "out", url)
        : path.resolve(path.dirname(file), url);
      if (!existsSync(resolved)) continue;
      const data = readFileSync(resolved).toString("base64");
      faces.push(
        face
          .replace(/url\([^)]+\)/, `url(data:font/woff2;base64,${data})`)
          .replace(/font-family\s*:\s*[^;]+/, "font-family:SocialDisplay"),
      );
    }
  }
  return faces.join("\n");
}

async function main() {
  const errors = validateContent(site);
  if (errors.length) throw new Error(errors.join("\n"));
  const { name, role, promise } = site.profile;
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({
      viewport: { width: 1200, height: 630 },
      deviceScaleFactor: 1,
    });
    const world = asset("public/portraits/world.jpg", "image/jpeg");
    const portrait = asset("public/portraits/hero.png", "image/png");
    const mark = asset("public/brand/mark.png", "image/png");
    await page.setContent(`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><style>
${builtFonts()}
*{box-sizing:border-box}
html,body{margin:0;width:1200px;height:630px;overflow:hidden}
body{position:relative;background:#07111f;color:#e7f0fb;font-family:SocialDisplay,Arial,sans-serif}
.world{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center}
.shade{position:absolute;inset:0;background:linear-gradient(90deg,rgba(7,17,31,.97) 0%,rgba(7,17,31,.9) 48%,rgba(7,17,31,.35) 100%)}
.portrait{position:absolute;right:45px;bottom:0;height:590px;width:455px;object-fit:contain;object-position:bottom}
.content{position:absolute;left:72px;top:64px;width:700px;height:500px;display:flex;flex-direction:column}
.brand{display:flex;align-items:center;gap:16px;color:#5ad4f0;font-size:23px;font-weight:600;letter-spacing:.08em}
.mark{width:38px;height:38px;background:#5ad4f0;mask:url(${mark}) center/contain no-repeat;-webkit-mask:url(${mark}) center/contain no-repeat}
h1{margin:76px 0 18px;font-size:88px;line-height:1;letter-spacing:-.035em}
.role{margin:0;color:#5ad4f0;font-size:34px;font-weight:500}
.promise{margin:28px 0 0;max-width:590px;font-size:29px;line-height:1.35;color:#d5e3f3}
.bottom{margin-top:auto;display:flex;align-items:center;gap:18px;font-size:22px;color:#b7c9de}
.line{width:64px;height:3px;background:#5ad4f0}
.frame{position:absolute;inset:20px;border:1px solid rgba(90,212,240,.3);border-radius:20px;pointer-events:none}
</style></head><body>
<img class="world" src="${world}" alt="">
<div class="shade"></div>
<img class="portrait" src="${portrait}" alt="">
<div class="content">
<div class="brand"><span class="mark"></span>makripon.com</div>
<h1>${escape(name ?? "Profile")}</h1>
<p class="role">${escape(role ?? "")}</p>
<p class="promise">${escape(promise)}</p>
<div class="bottom"><span class="line"></span>Engineering Beyond Code</div>
</div>
<div class="frame"></div>
</body></html>`);
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all([...document.images].map((image) => image.decode()));
    });
    await page.screenshot({ path: path.join(root, "public/og.png") });
  } finally {
    await browser.close();
  }
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
