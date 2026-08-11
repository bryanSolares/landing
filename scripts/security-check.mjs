import { readFile } from "node:fs/promises";
import process from "node:process";

const publicSources = ["README.md", "index.html", "src/content.ts", "src/main.tsx"];
const forbiddenPublicValues = [
  /solares\.josue@outlook\.com/i,
  /(?:api[_-]?key|secret|password)\s*[:=]\s*["'][^"']+/i,
  /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/,
];

const unsafePdfFeatures = [
  "/JavaScript",
  "/OpenAction",
  "/Launch",
  "/EmbeddedFile",
];

const failures = [];

for (const file of publicSources) {
  const content = await readFile(file, "utf8");
  for (const pattern of forbiddenPublicValues) {
    if (pattern.test(content)) failures.push(`${file}: matches ${pattern}`);
  }
}

const pdf = await readFile("public/Bryan-Solares-CV.pdf");
const pdfText = pdf.toString("latin1");
if (!pdfText.startsWith("%PDF-")) failures.push("CV: invalid PDF signature");
for (const feature of unsafePdfFeatures) {
  if (pdfText.includes(feature)) failures.push(`CV: contains ${feature}`);
}

if (failures.length > 0) {
  console.error("Public artifact security checks failed:\n" + failures.join("\n"));
  process.exitCode = 1;
} else {
  console.log("Public artifact security checks passed.");
}
