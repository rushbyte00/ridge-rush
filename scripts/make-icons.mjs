import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

function buildIco(entries) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(entries.length, 4);

  const dir = Buffer.alloc(16 * entries.length);
  let offset = 6 + dir.length;
  entries.forEach(({ size, data }, i) => {
    const at = i * 16;
    dir.writeUInt8(size >= 256 ? 0 : size, at);
    dir.writeUInt8(size >= 256 ? 0 : size, at + 1);
    dir.writeUInt8(0, at + 2);
    dir.writeUInt8(0, at + 3);
    dir.writeUInt16LE(1, at + 4);
    dir.writeUInt16LE(32, at + 6);
    dir.writeUInt32LE(data.length, at + 8);
    dir.writeUInt32LE(offset, at + 12);
    offset += data.length;
  });

  return Buffer.concat([header, dir, ...entries.map((e) => e.data)]);
}

const root = path.resolve(import.meta.dirname, "..");
const out = path.join(root, "build");
mkdirSync(out, { recursive: true });

const svg = readFileSync(path.join(root, "public", "logo.svg"));
const sizes = [16, 24, 32, 48, 64, 128, 180, 256, 512, 1024];

async function png(size) {
  return sharp(svg, { density: 640 })
    .resize(size, size, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png({ compressionLevel: 9 })
    .toBuffer();
}

const pngs = {};
for (const size of sizes) pngs[size] = await png(size);

writeFileSync(path.join(out, "icon.png"), pngs[512]);
writeFileSync(path.join(root, "public", "logo.png"), pngs[512]);
writeFileSync(path.join(root, "public", "apple-touch-icon.png"), pngs[180]);

const ico = buildIco([16, 24, 32, 48, 64, 128, 256].map((size) => ({ size, data: pngs[size] })));
writeFileSync(path.join(out, "icon.ico"), ico);

console.log("icons written:", path.relative(root, out));
