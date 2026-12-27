import sharp from "sharp";

// Derive responsive copies without changing the original portrait.
for (const width of [448, 672, 896]) {
  const output = `public/portraits/hero-${width}.webp`;
  const info = await sharp("public/portraits/hero.png")
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 92, alphaQuality: 100, effort: 6 })
    .toFile(output);
  console.log(`${output}: ${info.width}x${info.height}, ${info.size} bytes`);
}

for (const [name, widths] of Object.entries({
  desk: [358, 716],
  city: [700, 1400],
  world: [960, 1600, 2580],
})) {
  for (const width of widths) {
    const output = `public/portraits/${name}-${width}.webp`;
    const info = await sharp(`public/portraits/${name}.jpg`)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 82, effort: 6 })
      .toFile(output);
    console.log(`${output}: ${info.width}x${info.height}, ${info.size} bytes`);
  }
}
