import type { CvDocument } from "@/lib/content/cv";

// Adobe Helvetica character widths for printable ASCII.
const widths = [
  278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278,
  278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 278, 278, 584, 584,
  584, 556, 1015, 667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556,
  833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 278,
  278, 278, 469, 556, 333, 556, 556, 500, 556, 556, 278, 556, 556, 222, 222,
  500, 222, 833, 556, 556, 556, 556, 333, 500, 278, 556, 500, 722, 500, 500,
  500, 334, 260, 334, 584,
];

function ascii(value: string) {
  const text = value
    .replace(/[–—]/g, "-")
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/\u2026/g, "...")
    .replace(/\s+/g, " ")
    .trim();
  if (/[^\x20-\x7e]/.test(text)) {
    throw new Error(`CV PDF contains an unsupported character: ${text}`);
  }
  return text;
}

const escape = (value: string) =>
  value.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");

function measure(text: string, size: number, bold = false) {
  let total = 0;
  for (const char of text) total += widths[char.charCodeAt(0) - 32] ?? 600;
  return (total * size * (bold ? 1.12 : 1)) / 1000;
}

function wrap(value: string, size: number, width: number, bold = false) {
  const text = ascii(value);
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(" ").filter(Boolean)) {
    const next = line ? `${line} ${word}` : word;
    if (measure(next, size, bold) <= width) {
      line = next;
      continue;
    }
    if (line) {
      lines.push(line);
      line = "";
    }
    for (const char of word) {
      if (measure(line + char, size, bold) > width && line) {
        lines.push(line);
        line = "";
      }
      line += char;
    }
  }
  if (line) lines.push(line);
  return lines;
}

type PdfPage = {
  commands: string[];
  links: { rect: number[]; url: string }[];
};

/** Builds a linear, text-based PDF from the published CV. */
export function renderCvPdf(cv: CvDocument): string {
  const pages: PdfPage[] = [];
  const left = 50;
  const right = 562;
  const top = 742;
  const bottom = 58;
  let page: PdfPage;
  let y = top;
  const bookmarks: { title: string; page: PdfPage; y: number }[] = [];

  function newPage() {
    page = { commands: [], links: [] };
    pages.push(page);
    y = top;
  }
  newPage();

  function ensure(height: number) {
    if (y - height < bottom) newPage();
  }

  function text(
    value: string,
    options: {
      size?: number;
      bold?: boolean;
      indent?: number;
      before?: number;
      after?: number;
      muted?: boolean;
      href?: string;
      bullet?: boolean;
    } = {},
  ) {
    const size = options.size ?? 10;
    const leading = size + 3.5;
    const x = left + (options.indent ?? 0);
    const lines = wrap(value, size, right - x, options.bold);
    if (lines.length === 0) return;
    ensure((options.before ?? 0) + leading);
    y -= options.before ?? 0;
    lines.forEach((line, index) => {
      ensure(leading);
      const color = options.href
        ? "0.04 0.36 0.44"
        : options.muted
          ? "0.29 0.27 0.25"
          : "0.10 0.10 0.09";
      page.commands.push(
        `${color} rg BT /${options.bold ? "F2" : "F1"} ${size} Tf 1 0 0 1 ${x} ${y.toFixed(2)} Tm (${escape(line)}) Tj ET`,
      );
      if (options.bullet && index === 0) {
        page.commands.push(
          `${color} rg BT /F1 ${size} Tf 1 0 0 1 ${x - 11} ${y.toFixed(2)} Tm (-) Tj ET`,
        );
      }
      if (
        options.href &&
        /^(https:\/\/makripon\.com\/|mailto:)/.test(options.href)
      ) {
        page.links.push({
          rect: [
            x,
            Number((y - 2).toFixed(2)),
            Number((x + measure(line, size, options.bold)).toFixed(2)),
            Number((y + size).toFixed(2)),
          ],
          url: ascii(options.href),
        });
      }
      y -= leading;
    });
    y -= options.after ?? 0;
  }

  function rule() {
    page.commands.push(
      `0.72 0.70 0.66 RG 0.6 w ${left} ${(y + 8).toFixed(2)} m ${right} ${(y + 8).toFixed(2)} l S`,
    );
  }

  text(cv.name, { size: 24, bold: true, after: 2 });
  text(cv.role, { size: 13, bold: true, after: 2 });
  if (cv.contact) {
    text(cv.contact, {
      href: cv.contact.includes("@") ? `mailto:${cv.contact}` : undefined,
    });
  }
  text("https://makripon.com/", { href: "https://makripon.com/", after: 5 });
  text(cv.promise, { size: 11, after: 4 });

  function heading(title: string) {
    ensure(85);
    y -= 12;
    bookmarks.push({ title, page, y: y + 16 });
    text(title, { size: 14, bold: true, after: 2 });
    rule();
    y -= 5;
  }

  for (const section of cv.sections) {
    if (section.entries.length === 0) continue;
    heading(section.title);
    for (const entry of section.entries) {
      // Keep the beginning of each record together.
      ensure(72);
      text(entry.title, {
        size: 11.5,
        bold: true,
        href: entry.href,
      });
      if (entry.meta) text(entry.meta, { size: 9.5, muted: true });
      text(entry.summary, { after: 2 });
      for (const bullet of entry.bullets) {
        const height = wrap(bullet, 10, right - left - 13).length * 13.5;
        if (height < top - bottom) ensure(height);
        text(bullet, { indent: 13, bullet: true, after: 1 });
      }
      y -= 8;
    }
  }

  if (cv.technologies.length > 0) {
    heading("Technology exposure");
    text(cv.technologies.join(", "), { after: 2 });
    text("Exposure, not a mastery claim.", { size: 9.5, muted: true });
  }

  pages.forEach((item, index) => {
    item.commands.push(
      `0.29 0.27 0.25 rg BT /F1 8.5 Tf 1 0 0 1 ${left} 32 Tm (${escape(ascii(`${cv.name} | ${cv.label}`))}) Tj ET`,
      `0.29 0.27 0.25 rg BT /F1 8.5 Tf 1 0 0 1 500 32 Tm (${index + 1} / ${pages.length}) Tj ET`,
    );
  });

  const objects: string[] = [];
  const add = (value = "") => {
    objects.push(value);
    return objects.length;
  };
  const catalog = add();
  const tree = add();
  const regular = add(
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
  );
  const bold = add(
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",
  );
  const info = add(
    `<< /Title (${escape(ascii(`${cv.name} - ${cv.label}`))}) /Author (${escape(ascii(cv.name))}) /Subject (${escape(ascii(cv.role))}) >>`,
  );
  const kids: number[] = [];
  for (const item of pages) {
    const stream = item.commands.join("\n");
    const content = add(
      `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`,
    );
    const pageId = add();
    const annotations = item.links.map((link) =>
      add(
        `<< /Type /Annot /Subtype /Link /Rect [${link.rect.join(" ")}] /Border [0 0 0] /A << /S /URI /URI (${escape(link.url)}) >> >>`,
      ),
    );
    objects[pageId - 1] =
      `<< /Type /Page /Parent ${tree} 0 R /MediaBox [0 0 612 792] /Contents ${content} 0 R /Resources << /Font << /F1 ${regular} 0 R /F2 ${bold} 0 R >> >> /Annots [${annotations.map((id) => `${id} 0 R`).join(" ")}] >>`;
    kids.push(pageId);
  }
  objects[tree - 1] =
    `<< /Type /Pages /Count ${kids.length} /Kids [${kids.map((id) => `${id} 0 R`).join(" ")}] >>`;
  let outline = "";
  if (bookmarks.length > 0) {
    const root = add();
    const ids = bookmarks.map(() => add());
    bookmarks.forEach((bookmark, index) => {
      const previous = ids[index - 1];
      const next = ids[index + 1];
      const target = kids[pages.indexOf(bookmark.page)];
      objects[ids[index] - 1] =
        `<< /Title (${escape(ascii(bookmark.title))}) /Parent ${root} 0 R${previous ? ` /Prev ${previous} 0 R` : ""}${next ? ` /Next ${next} 0 R` : ""} /Dest [${target} 0 R /XYZ 0 ${Number(Math.min(792, bookmark.y).toFixed(2))} null] >>`;
    });
    objects[root - 1] =
      `<< /Type /Outlines /First ${ids[0]} 0 R /Last ${ids[ids.length - 1]} 0 R /Count ${ids.length} >>`;
    outline = ` /Outlines ${root} 0 R`;
  }
  objects[catalog - 1] =
    `<< /Type /Catalog /Pages ${tree} 0 R /Lang (en) /ViewerPreferences << /DisplayDocTitle true >>${outline} >>`;

  let body = "%PDF-1.4\n";
  const offsets: number[] = [];
  objects.forEach((object, index) => {
    offsets.push(body.length);
    body += `${index + 1} 0 obj\n${object}\nendobj\n`;
  });
  const xref = body.length;
  body += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (const offset of offsets) {
    body += `${String(offset).padStart(10, "0")} 00000 n \n`;
  }
  body += `trailer << /Size ${objects.length + 1} /Root ${catalog} 0 R /Info ${info} 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return body;
}
