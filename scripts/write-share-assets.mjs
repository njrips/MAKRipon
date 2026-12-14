import { deflateSync } from "node:zlib";
import { writeFileSync } from "node:fs";

const roles = [
  [
    "Software Engineer",
    "EchoLogyx LTD",
    "2021-08 to Open",
    "Software engineering at EchoLogyx, including work for SplitBase clients.",
    [
      "Built and changed Shopify themes, apps, product pages, carts, bundles, discounts, and integrations for SplitBase clients.",
      "Reviewed whether a requested price, shipping, content, or cart experiment was feasible on the store and the testing tool before building it.",
      "Implemented experiments with Intelligems, including variations that needed custom storefront code.",
      "Checked experiment tracking in Google Tag Manager and Google Analytics 4 after storefront changes.",
      "Reviewed requirements and technical limits before development, interviewed developers, and helped new team members understand the projects.",
    ],
  ],
  [
    "Assistant Manager (Software & IT)",
    "JCL Group",
    "2015-09 to 2021-07",
    "Software and IT for JCL Group.",
  ],
  [
    "Senior Software Developer",
    "SoltechBD",
    "2014-04 to 2015-08",
    "Senior software development at SoltechBD.",
  ],
  [
    "Software Developer",
    "Iris Technology Bangladesh",
    "2014-01 to 2014-03",
    "Software development at Iris Technology Bangladesh.",
  ],
  [
    "Programmer",
    "Insert Technologies",
    "2012-07 to 2013-12",
    "Programming at Insert Technologies.",
  ],
  [
    "Project Supervisor",
    "Intelligent Image Management Ltd.",
    "2012-02 to 2012-06",
    "Project supervision at Intelligent Image Management Ltd.",
  ],
  [
    "SEO Specialist",
    "Egen Solutions",
    "2008-03 to 2010-08",
    "SEO work at Egen Solutions.",
  ],
];

function pdfEscape(value) {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function wrap(text, width) {
  const words = text.split(" ");
  const lines = [];
  let line = "";
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (next.length > width && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function writePdf() {
  const lines = [
    ["18", "M.A.K. Ripon"],
    ["12", "Software Engineer"],
    ["11", "njrips@gmail.com"],
    ["11", "This file repeats the published career record."],
    ["11", ""],
  ];
  for (const [title, org, dates, summary, details = []] of roles) {
    lines.push(["12", title], ["11", `${org}  ${dates}`], ["11", summary]);
    for (const detail of details) {
      for (const row of wrap(`- ${detail}`, 86)) {
        lines.push(["11", row]);
      }
    }
    lines.push(["11", ""]);
  }

  let y = 760;
  const commands = ["BT", "/F1 18 Tf"];
  let size = "";
  for (const [nextSize, text] of lines) {
    if (nextSize !== size) {
      commands.push(`/F1 ${nextSize} Tf`);
      size = nextSize;
    }
    commands.push(`1 0 0 1 54 ${y} Tm (${pdfEscape(text)}) Tj`);
    y -= nextSize === "18" ? 28 : 16;
  }
  if (y < 36) {
    throw new Error(`CV text runs off the page at y=${y}`);
  }
  commands.push("ET");
  const stream = commands.join("\n");

  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Count 1 /Kids [3 0 R] >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>",
    `<< /Length ${Buffer.byteLength(stream)} >>\nstream\n${stream}\nendstream`,
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
  ];

  let body = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach((object, index) => {
    offsets.push(Buffer.byteLength(body));
    body += `${index + 1} 0 obj\n${object}\nendobj\n`;
  });
  const xref = Buffer.byteLength(body);
  body += `xref\n0 ${objects.length + 1}\n`;
  body += "0000000000 65535 f \n";
  for (const offset of offsets.slice(1)) {
    body += `${String(offset).padStart(10, "0")} 00000 n \n`;
  }
  body += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  writeFileSync(new URL("../public/cv.pdf", import.meta.url), body);
}

const glyphs = {
  " ": ["00000", "00000", "00000", "00000", "00000", "00000", "00000"],
  ".": ["00000", "00000", "00000", "00000", "00000", "01100", "01100"],
  A: ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
  C: ["01110", "10001", "10000", "10000", "10000", "10001", "01110"],
  D: ["11110", "10001", "10001", "10001", "10001", "10001", "11110"],
  E: ["11111", "10000", "10000", "11110", "10000", "10000", "11111"],
  F: ["11111", "10000", "10000", "11110", "10000", "10000", "10000"],
  G: ["01110", "10001", "10000", "10111", "10001", "10001", "01110"],
  I: ["11111", "00100", "00100", "00100", "00100", "00100", "11111"],
  K: ["10001", "10010", "10100", "11000", "10100", "10010", "10001"],
  M: ["10001", "11011", "10101", "10101", "10001", "10001", "10001"],
  N: ["10001", "11001", "10101", "10011", "10001", "10001", "10001"],
  O: ["01110", "10001", "10001", "10001", "10001", "10001", "01110"],
  P: ["11110", "10001", "10001", "11110", "10000", "10000", "10000"],
  R: ["11110", "10001", "10001", "11110", "10100", "10010", "10001"],
  S: ["01111", "10000", "10000", "01110", "00001", "00001", "11110"],
  T: ["11111", "00100", "00100", "00100", "00100", "00100", "00100"],
  W: ["10001", "10001", "10001", "10101", "10101", "10101", "01010"],
  a: ["00000", "00000", "01110", "00001", "01111", "10001", "01111"],
  c: ["00000", "00000", "01110", "10000", "10000", "10001", "01110"],
  e: ["00000", "00000", "01110", "10001", "11111", "10000", "01110"],
  f: ["00110", "01000", "11100", "01000", "01000", "01000", "01000"],
  g: ["00000", "00000", "01111", "10001", "01111", "00001", "01110"],
  i: ["00100", "00000", "01100", "00100", "00100", "00100", "01110"],
  k: ["00000", "10000", "10010", "10100", "11000", "10100", "10010"],
  m: ["00000", "00000", "11010", "10101", "10101", "10001", "10001"],
  n: ["00000", "00000", "10110", "11001", "10001", "10001", "10001"],
  o: ["00000", "00000", "01110", "10001", "10001", "10001", "01110"],
  p: ["00000", "00000", "11110", "10001", "11110", "10000", "10000"],
  r: ["00000", "00000", "10110", "11000", "10000", "10000", "10000"],
  t: ["01000", "01000", "11100", "01000", "01000", "01001", "00110"],
  w: ["00000", "00000", "10001", "10001", "10101", "10101", "01010"],
};

function writeOg() {
  const width = 1200;
  const height = 630;
  const pixels = Buffer.alloc(width * height * 3, 0);
  const paper = [20, 19, 17];
  const ink = [247, 245, 240];
  const accent = [29, 78, 58];

  for (let i = 0; i < width * height; i += 1) {
    pixels[i * 3] = paper[0];
    pixels[i * 3 + 1] = paper[1];
    pixels[i * 3 + 2] = paper[2];
  }
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < 18; x += 1) {
      const offset = (y * width + x) * 3;
      pixels[offset] = accent[0];
      pixels[offset + 1] = accent[1];
      pixels[offset + 2] = accent[2];
    }
  }

  function stamp(text, originX, originY, scale, color) {
    let cursor = originX;
    for (const char of text) {
      const glyph = glyphs[char] ?? glyphs[" "];
      for (let row = 0; row < 7; row += 1) {
        for (let col = 0; col < 5; col += 1) {
          if (glyph[row][col] !== "1") continue;
          for (let sy = 0; sy < scale; sy += 1) {
            for (let sx = 0; sx < scale; sx += 1) {
              const x = cursor + col * scale + sx;
              const y = originY + row * scale + sy;
              if (x < 0 || y < 0 || x >= width || y >= height) continue;
              const offset = (y * width + x) * 3;
              pixels[offset] = color[0];
              pixels[offset + 1] = color[1];
              pixels[offset + 2] = color[2];
            }
          }
        }
      }
      cursor += 6 * scale;
    }
  }

  stamp("M.A.K. Ripon", 72, 210, 10, ink);
  stamp("Software Engineer", 72, 320, 5, ink);
  stamp("makripon.com", 72, 430, 4, accent);

  const raw = Buffer.alloc(height * (1 + width * 3));
  for (let y = 0; y < height; y += 1) {
    const row = y * (1 + width * 3);
    raw[row] = 0;
    pixels.copy(raw, row + 1, y * width * 3, (y + 1) * width * 3);
  }
  const compressed = deflateSync(raw);
  const crcTable = new Uint32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    crcTable[n] = c;
  }
  function crc(buffer) {
    let c = 0xffffffff;
    for (const byte of buffer) c = crcTable[(c ^ byte) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  }
  function chunk(type, data) {
    const body = Buffer.concat([Buffer.from(type), data]);
    const out = Buffer.alloc(12 + data.length);
    out.writeUInt32BE(data.length, 0);
    body.copy(out, 4);
    out.writeUInt32BE(crc(body), 8 + data.length);
    return out;
  }
  const header = Buffer.alloc(13);
  header.writeUInt32BE(width, 0);
  header.writeUInt32BE(height, 4);
  header[8] = 8;
  header[9] = 2;
  const png = Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", header),
    chunk("IDAT", compressed),
    chunk("IEND", Buffer.alloc(0)),
  ]);
  writeFileSync(new URL("../public/og.png", import.meta.url), png);
}

writePdf();
writeOg();
