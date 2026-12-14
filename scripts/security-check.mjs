import { readdir, readFile } from "node:fs/promises";
import process from "node:process";

const sourceFiles = (await readdir("src", { recursive: true }))
  .filter((file) => /\.(ts|tsx)$/.test(file))
  .map((file) => `src/${file}`);
const publicSources = ["README.md", "index.html", ...sourceFiles];
const forbiddenPublicValues = [
  /solares\.josue@outlook\.com/i,
  /bsolares@tazkyo\.com/i,
  /bryan-solares\.com/i,
  /\+502[\s-]?\d{4}[\s-]?\d{4}/,
  /(?:api[_-]?key|secret|password)\s*[:=]\s*["'][^"']+/i,
  /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/,
];

const unsafePdfFeatures = [
  "/JavaScript",
  "/OpenAction",
  "/Launch",
  "/EmbeddedFile",
  "/FileAttachment",
  "/AcroForm",
];

const requiredSecurityHeaders = [
  "Content-Security-Policy:",
  "Cross-Origin-Opener-Policy: same-origin",
  "Permissions-Policy:",
  "Referrer-Policy: no-referrer",
  "X-Content-Type-Options: nosniff",
  "X-Frame-Options: DENY",
];

const failures = [];

for (const file of publicSources) {
  const content = await readFile(file, "utf8");
  for (const pattern of forbiddenPublicValues) {
    if (pattern.test(content)) failures.push(`${file}: matches ${pattern}`);
  }
}

for (const file of ["public/Bryan-Solares-CV.pdf", "public/Bryan-Solares-CV-en.pdf"]) {
  const pdfText = (await readFile(file)).toString("latin1");
  if (!pdfText.startsWith("%PDF-")) failures.push(`${file}: invalid PDF signature`);
  for (const feature of unsafePdfFeatures) {
    if (pdfText.includes(feature)) failures.push(`${file}: contains ${feature}`);
  }
}

const headers = await readFile("public/_headers", "utf8");
for (const header of requiredSecurityHeaders) {
  if (!headers.includes(header)) failures.push(`_headers: missing ${header}`);
}
if (!headers.includes('Content-Disposition: attachment; filename="Bryan-Solares-CV.pdf"')) {
  failures.push("_headers: CV must be served as a named attachment");
}
if (!headers.includes('Content-Disposition: attachment; filename="Bryan-Solares-CV-en.pdf"')) {
  failures.push("_headers: English CV must be served as a named attachment");
}

if (failures.length > 0) {
  console.error("Public artifact security checks failed:\n" + failures.join("\n"));
  process.exitCode = 1;
} else {
  console.log("Public artifact security checks passed.");
}
