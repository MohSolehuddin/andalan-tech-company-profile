import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import QRCode from "qrcode";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rootDir = path.resolve(__dirname, "..");
const demosFile = path.join(rootDir, "src", "lib", "demo", "demos.ts");
const itemsDir = path.join(rootDir, "src", "lib", "demo", "items");
const outDir = path.join(rootDir, "public", "demo", "qr");

const baseUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.APP_DOMAIN ||
  "https://andalan.tech"
).replace(/\/+$/, "");

const demosSource = fs.readFileSync(demosFile, "utf8");
const importedItems = [...demosSource.matchAll(/from "\.\/items\/([^"]+)"/g)].map(
  (match) => match[1],
);

if (importedItems.length === 0) {
  console.error("Tidak ada item demo yang ditemukan di demos.ts.");
  process.exit(1);
}

const slugs = importedItems.map((item) => {
  const itemFile = path.join(itemsDir, `${item}.ts`);
  const source = fs.readFileSync(itemFile, "utf8");
  const match = source.match(/slug:\s*"([^"]+)"/);
  if (!match) {
    throw new Error(`Slug tidak ditemukan di ${itemFile}`);
  }
  return match[1];
});

const uniqueSlugs = [...new Set(slugs)];
fs.mkdirSync(outDir, { recursive: true });

for (const slug of uniqueSlugs) {
  const url = `${baseUrl}/demo/${slug}`;
  const svg = await QRCode.toString(url, {
    type: "svg",
    errorCorrectionLevel: "M",
    margin: 1,
    width: 160,
    color: { dark: "#0A1C4D", light: "#FFFFFF" },
  });
  fs.writeFileSync(path.join(outDir, `${slug}.svg`), svg, "utf8");
}

console.log(
  `Generated ${uniqueSlugs.length} QR SVG di ${outDir} (basis ${baseUrl}).`,
);
