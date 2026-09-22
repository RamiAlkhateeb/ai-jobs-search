#!/usr/bin/env node
/**
 * Generic CV / cover-letter renderer for the job-search workspace.
 *
 * Usage:
 *   node tools/docx/render.js cv <data.json> <output.docx>
 *   node tools/docx/render.js letter <data.json> <output.docx>
 *
 * See SKILL.md's "Rendering to Word (.docx)" section for the JSON schema.
 */
const {
  Document, Packer, Paragraph, TextRun, AlignmentType, BorderStyle,
  LevelFormat,
} = require("docx");
const fs = require("fs");

const BLUE = "1F4E79";
const GREY = "555555";

// Splits "text with **bold** spans" into TextRun[] preserving bold.
function inline(text, extra = {}) {
  const parts = String(text).split(/\*\*(.+?)\*\*/g);
  return parts.map((chunk, i) =>
    new TextRun({ text: chunk, bold: i % 2 === 1, size: 21, ...extra })
  );
}

function sectionHeading(text) {
  return new Paragraph({
    spacing: { before: 280, after: 120 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: BLUE, space: 2 } },
    children: [new TextRun({ text, bold: true, color: BLUE, size: 24 })],
  });
}

function bullet(text) {
  return new Paragraph({
    numbering: { reference: "bullets", level: 0 },
    spacing: { after: 60 },
    children: inline(text),
  });
}

function para(text, opts = {}) {
  return new Paragraph({ spacing: { after: 120, ...opts.spacing }, children: inline(text) });
}

const numberingConfig = {
  config: [{
    reference: "bullets",
    levels: [{
      level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT,
      style: { paragraph: { indent: { left: 360, hanging: 260 } } },
    }],
  }],
};

const pageProps = { page: { margin: { top: 700, bottom: 700, left: 850, right: 850 } } };

function buildCV(d) {
  const h = {
    profile: "PROFILE", experience: "WORK EXPERIENCE",
    skills: "TECHNICAL SKILLS", education: "EDUCATION",
    ...(d.headings || {}),
  };
  const contactBits = [d.phone, d.email, d.location, ...(d.links || []).map((l) => l.label)]
    .filter(Boolean).join("  |  ");

  const children = [
    new Paragraph({ children: [new TextRun({ text: d.name, bold: true, size: 34, color: BLUE })] }),
  ];
  if (d.tagline) {
    children.push(new Paragraph({
      spacing: { after: 40 },
      children: [new TextRun({ text: d.tagline, size: 21, color: GREY })],
    }));
  }
  children.push(new Paragraph({
    spacing: { after: 160 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 8, color: BLUE, space: 4 } },
    children: [new TextRun({ text: contactBits, size: 20, color: GREY })],
  }));

  children.push(sectionHeading(h.profile), para(d.profile));

  // Experience before skills - matches documents/cv/SoftwareEngineer - Rami.docx,
  // the adopted reference for section order and heading names.
  children.push(sectionHeading(h.experience));
  for (const job of d.experience || []) {
    const orgLoc = [job.org, job.location].filter(Boolean).join(", ");
    children.push(new Paragraph({
      spacing: { before: 160, after: 40 },
      tabStops: [{ type: "right", position: 9500 }],
      children: [
        new TextRun({ text: job.title, bold: true, size: 22 }),
        // Two literal spaces are the actual separator for text-extraction
        // purposes; the tab immediately after is only for Word's visual
        // right-alignment. PositionalTab renders correctly in Word but drops
        // out of a naive ATS extraction entirely, concatenating org/location
        // directly onto the date with zero separator (confirmed:
        // "HILTES04/2026 - Present"). A literal "\t" TextRun does NOT fix
        // this either - the docx library silently converts an embedded \t
        // into a <w:tab/> element, which a naive tag-stripping extractor
        // deletes exactly like PositionalTab (confirmed again the same way:
        // "GermanyApr 2026-Present"). The two literal spaces below are plain
        // text inside <w:t> and survive any tag-stripping, so the separator
        // no longer depends on the tab element being interpreted at all.
        new TextRun({ text: `  |  ${orgLoc}  `, size: 22, color: GREY }),
        new TextRun({ text: "\t", size: 20, color: GREY }),
        new TextRun({ text: job.dates, italics: true, size: 20, color: GREY }),
      ],
    }));
    for (const b of job.bullets || []) children.push(bullet(b));
  }

  children.push(sectionHeading(h.skills));
  for (const c of d.competencies || []) {
    children.push(bullet(typeof c === "string" ? c : `**${c.label}**: ${c.text}`));
  }

  children.push(sectionHeading(h.education));
  for (const e of d.education || []) {
    const line = [e.degree, e.org, e.dates ? `(${e.dates})` : null].filter(Boolean).join(" — ");
    children.push(bullet(e.detail ? `${line}. ${e.detail}` : line));
  }

  if (d.languages) children.push(sectionHeading(d.headings?.languages || "LANGUAGES"), para(d.languages));
  if (d.awards && d.awards.length) {
    children.push(sectionHeading(d.headings?.awards || "HONORS & AWARDS"));
    for (const a of d.awards) children.push(bullet(a));
  }
  if (d.references) children.push(sectionHeading(d.headings?.references || "REFERENCES"), para(d.references));

  return new Document({ numbering: numberingConfig, sections: [{ properties: pageProps, children }] });
}

function buildCoverLetter(d) {
  const contactBits = [d.email, d.phone, d.linkedin].filter(Boolean).join("  |  ");
  const children = [
    new Paragraph({ children: [new TextRun({ text: d.name, bold: true, size: 30, color: BLUE })] }),
    new Paragraph({
      spacing: { after: 200 },
      border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: BLUE, space: 4 } },
      children: [new TextRun({ text: contactBits, size: 20, color: GREY })],
    }),
    new Paragraph({ spacing: { after: 200 }, children: [new TextRun({ text: d.date, size: 20, color: GREY })] }),
    para(d.salutation, { spacing: { after: 160 } }),
  ];

  for (const p of d.paragraphs || []) children.push(para(p));

  if (d.bullets && d.bullets.length) {
    for (const b of d.bullets) {
      children.push(bullet(typeof b === "string" ? b : `**${b.label}:** ${b.text}`));
    }
    children.push(new Paragraph({ spacing: { after: 120 }, children: [] }));
  }

  for (const p of d.closingParagraphs || []) children.push(para(p));

  children.push(
    new Paragraph({ spacing: { before: 200 }, alignment: AlignmentType.RIGHT, children: [new TextRun({ text: d.signoff, size: 21 })] }),
    new Paragraph({ spacing: { before: 300 }, alignment: AlignmentType.RIGHT, children: [new TextRun({ text: d.signature, size: 21 })] }),
  );

  return new Document({ numbering: numberingConfig, sections: [{ properties: pageProps, children }] });
}

async function main() {
  const [type, dataPath, outPath] = process.argv.slice(2);
  if (!type || !dataPath || !outPath) {
    console.error("Usage: node tools/docx/render.js <cv|letter> <data.json> <output.docx>");
    process.exit(1);
  }
  const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));
  const doc = type === "cv" ? buildCV(data) : type === "letter" ? buildCoverLetter(data) : null;
  if (!doc) {
    console.error(`Unknown type "${type}" - expected "cv" or "letter"`);
    process.exit(1);
  }
  const buf = await Packer.toBuffer(doc);
  fs.mkdirSync(require("path").dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, buf);
  console.log(`written: ${outPath}`);
}

main().catch((err) => { console.error(err); process.exit(1); });
