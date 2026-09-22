#!/usr/bin/env node
// Usage: node tools/docx/verify.js <file.docx>
// Runs zip integrity + <w:p> tag balance + ATS paragraph extraction + word count in one pass.
// Replaces the separate unzip/grep/wc -w calls previously done by hand for every render.
const fs = require("fs");
const JSZip = require("jszip");

async function main() {
  const path = process.argv[2];
  if (!path) {
    console.error("Usage: node tools/docx/verify.js <file.docx>");
    process.exit(1);
  }

  const zip = await JSZip.loadAsync(fs.readFileSync(path));
  const doc = zip.file("word/document.xml");
  if (!doc) {
    console.error("word/document.xml not found — not a valid docx");
    process.exit(1);
  }
  const xml = await doc.async("string");

  const open = (xml.match(/<w:p[ >]/g) || []).length;
  const close = (xml.match(/<\/w:p>/g) || []).length;

  const paras = xml
    .split(/<\/w:p>/)
    .map((p) =>
      p
        // Convert run-level break/tab elements to visible whitespace BEFORE
        // stripping tags, so this check reflects what an OOXML-aware
        // extractor sees. Any field separator that depends solely on one of
        // these elements (with no literal-space backup) is still fragile
        // against a dumber, naive tag-stripping parser - that's a design
        // smell in the source, not something to paper over here.
        .replace(/<w:tab\s*\/>/g, "\t")
        .replace(/<w:br\s*\/>/g, "\n")
        .replace(/<[^>]+>/g, "")
        .replace(/&amp;/g, "&")
        .replace(/&apos;/g, "'")
        .trim()
    )
    .filter(Boolean);
  const wordCount = paras.join(" ").split(/\s+/).filter(Boolean).length;

  console.log(`File: ${path}`);
  console.log(`Zip OK, ${Object.keys(zip.files).length} entries`);
  console.log(`<w:p> balance: ${open} open / ${close} close ${open === close ? "(OK)" : "(MISMATCH)"}`);
  console.log(`Word count (ATS-extracted): ${wordCount}`);
  console.log("--- ATS extraction ---");
  paras.forEach((p, i) => console.log(`${i}: ${JSON.stringify(p)}`));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
