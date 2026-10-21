import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rootDir = path.resolve(__dirname, "..");
const nextDir = path.join(rootDir, ".next");
const outputFile = path.join(rootDir, "src", "lib", "demo", "sizes.json");
const route = "/demo";
const htmlFile = path.join(nextDir, "server", "app", "demo.html");

const gzipKb = (file) => zlib.gzipSync(fs.readFileSync(file), { level: 9 }).length / 1024;
const rawKb = (file) => fs.statSync(file).size / 1024;
const round = (value) => Math.round(value * 10) / 10;

const writeReport = (payload, message) => {
  fs.mkdirSync(path.dirname(outputFile), { recursive: true });
  fs.writeFileSync(outputFile, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
  console.log(message);
};

if (!fs.existsSync(htmlFile)) {
  writeReport(
    { generatedAt: null, routes: {} },
    "Belum ada build .next — badge ukuran disembunyikan.",
  );
  process.exit(0);
}

const html = fs.readFileSync(htmlFile, "utf8");
const assetUrls = new Set(
  [...html.matchAll(/(?:src|href)="(\/(?:_next\/static|demo\/preview)\/[^"]+)"/g)].map(
    (match) => match[1],
  ),
);

const totals = { jsKb: 0, cssKb: 0, fontKb: 0, previewKb: 0 };
const missing = [];

for (const url of assetUrls) {
  const isPreview = url.startsWith("/demo/preview/");
  const file = isPreview
    ? path.join(rootDir, "public", url.replace(/^\/+/, ""))
    : path.join(nextDir, url.replace(/^\/_next\//, ""));

  if (!fs.existsSync(file)) {
    missing.push(url);
    continue;
  }

  if (isPreview) {
    totals.previewKb += rawKb(file);
  } else if (url.endsWith(".js")) {
    totals.jsKb += gzipKb(file);
  } else if (url.endsWith(".css")) {
    totals.cssKb += gzipKb(file);
  } else if (/\.(woff2?|ttf|otf)$/.test(url)) {
    totals.fontKb += rawKb(file);
  }
}

const htmlKb = gzipKb(htmlFile);
const liteKb =
  htmlKb + totals.jsKb + totals.cssKb + totals.fontKb;
const fullKb = liteKb + totals.previewKb;

writeReport(
  {
    generatedAt: new Date().toISOString(),
    routes: {
      [route]: {
        htmlKb: round(htmlKb),
        jsKb: round(totals.jsKb),
        cssKb: round(totals.cssKb),
        fontKb: round(totals.fontKb),
        previewKb: round(totals.previewKb),
        fullKb: round(fullKb),
        liteKb: round(liteKb),
      },
    },
  },
  `Ukuran ${route}: ${round(fullKb)} KB penuh, ${round(liteKb)} KB tanpa pratinjau` +
    (missing.length > 0 ? ` (${missing.length} aset tidak ditemukan)` : "") +
    ".",
);
