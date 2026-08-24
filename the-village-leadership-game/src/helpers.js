const {
  Document, Packer, Paragraph, TextRun, HeadingLevel, Table, TableRow, TableCell,
  WidthType, AlignmentType, BorderStyle, ShadingType, PageBreak, LevelFormat, VerticalAlign,
} = require("docx");
const fs = require("fs");

const PAGE = { size: { width: 12240, height: 15840 }, margin: { top: 1080, bottom: 1080, left: 1080, right: 1080 } };
const CW = 10080; // content width in DXA

const NUMBERING = {
  config: [
    {
      reference: "bullets",
      levels: [
        { level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 400, hanging: 200 } } } },
        { level: 1, format: LevelFormat.BULLET, text: "◦", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 800, hanging: 200 } } } },
      ],
    },
    {
      reference: "numbers",
      levels: [
        { level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 440, hanging: 260 } } } },
      ],
    },
  ],
};

const STYLES = {
  default: {
    document: { run: { font: "Calibri", size: 21 } }, // 10.5pt body
    heading1: { run: { font: "Calibri", size: 34, bold: true, color: "1F3B57" }, paragraph: { spacing: { before: 220, after: 120 } } },
    heading2: { run: { font: "Calibri", size: 27, bold: true, color: "1F3B57" }, paragraph: { spacing: { before: 200, after: 100 } } },
    heading3: { run: { font: "Calibri", size: 23, bold: true, color: "35597A" }, paragraph: { spacing: { before: 160, after: 80 } } },
  },
};

// --- paragraph helpers ---------------------------------------------------
const R = (text, opts = {}) => new TextRun({ text, ...opts });
const B = (text, opts = {}) => new TextRun({ text, bold: true, ...opts });
const I = (text, opts = {}) => new TextRun({ text, italics: true, ...opts });

function P(children, opts = {}) {
  if (typeof children === "string") children = [R(children)];
  if (!Array.isArray(children)) children = [children];
  return new Paragraph({ children, spacing: { after: 80, ...(opts.spacing || {}) }, ...opts, });
}
const H1 = (t) => new Paragraph({ heading: HeadingLevel.HEADING_1, children: [R(t)] });
const H2 = (t) => new Paragraph({ heading: HeadingLevel.HEADING_2, children: [R(t)] });
const H3 = (t) => new Paragraph({ heading: HeadingLevel.HEADING_3, children: [R(t)] });
const TITLE = (t) => new Paragraph({
  children: [new TextRun({ text: t, bold: true, size: 48, color: "1F3B57", font: "Calibri" })],
  alignment: AlignmentType.CENTER, spacing: { after: 120 },
});
const SUB = (t) => new Paragraph({
  children: [new TextRun({ text: t, size: 23, color: "555555", font: "Calibri" })],
  alignment: AlignmentType.CENTER, spacing: { after: 200 },
});
function bullet(children, level = 0) {
  if (typeof children === "string") children = [R(children)];
  return new Paragraph({ children, numbering: { reference: "bullets", level }, spacing: { after: 50 } });
}
function num(children) {
  if (typeof children === "string") children = [R(children)];
  return new Paragraph({ children, numbering: { reference: "numbers", level: 0 }, spacing: { after: 50 } });
}
const BREAK = () => new Paragraph({ children: [new PageBreak()] });
const SPACER = (after = 100) => new Paragraph({ children: [], spacing: { after } });
const RULE = () => new Paragraph({
  children: [], spacing: { before: 60, after: 140 },
  border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: "9DB4C8" } },
});

// --- box: single-cell bordered callout ----------------------------------
function box(paragraphs, { fill = "EEF3F8", borderColor = "8FA9C0", width = CW, borderStyle = BorderStyle.SINGLE, size = 8 } = {}) {
  const bd = { style: borderStyle, size, color: borderColor };
  return new Table({
    width: { size: width, type: WidthType.DXA },
    columnWidths: [width],
    rows: [new TableRow({
      children: [new TableCell({
        width: { size: width, type: WidthType.DXA },
        shading: { type: ShadingType.CLEAR, fill },
        borders: { top: bd, bottom: bd, left: bd, right: bd },
        margins: { top: 120, bottom: 120, left: 160, right: 160 },
        children: paragraphs,
      })],
    })],
  });
}

// --- generic table -------------------------------------------------------
// rows: array of arrays; each cell = array of Paragraphs OR string.
// opts: { widths, headerFill, headerRow (bool), fills: fn(r,c) -> fill|null }
function tbl(rows, { widths, headerRow = true, headerFill = "D7E3EE", fills = null, borderColor = "9AA7B4", cellMargins = { top: 70, bottom: 70, left: 110, right: 110 } } = {}) {
  const bd = { style: BorderStyle.SINGLE, size: 4, color: borderColor };
  const borders = { top: bd, bottom: bd, left: bd, right: bd };
  return new Table({
    width: { size: widths.reduce((a, b) => a + b, 0), type: WidthType.DXA },
    columnWidths: widths,
    rows: rows.map((r, ri) => new TableRow({
      tableHeader: headerRow && ri === 0,
      children: r.map((cell, ci) => {
        let paras;
        if (typeof cell === "string") {
          paras = [new Paragraph({
            children: [new TextRun({ text: cell, bold: headerRow && ri === 0 })],
            spacing: { after: 20 },
          })];
        } else if (Array.isArray(cell)) { paras = cell; } else { paras = [cell]; }
        let fill = null;
        if (headerRow && ri === 0) fill = headerFill;
        else if (fills) fill = fills(ri, ci);
        return new TableCell({
          width: { size: widths[ci], type: WidthType.DXA },
          ...(fill ? { shading: { type: ShadingType.CLEAR, fill } } : {}),
          borders, margins: cellMargins, verticalAlign: VerticalAlign.TOP,
          children: paras,
        });
      }),
    })),
  });
}

async function build(file, children, { landscape = false } = {}) {
  const doc = new Document({
    numbering: NUMBERING,
    styles: STYLES,
    sections: [{ properties: { page: PAGE }, children }],
  });
  const buf = await Packer.toBuffer(doc);
  fs.writeFileSync(file, buf);
  console.log("wrote", file, buf.length, "bytes");
}

module.exports = { R, B, I, P, H1, H2, H3, TITLE, SUB, bullet, num, BREAK, SPACER, RULE, box, tbl, build, CW, BorderStyle, ShadingType, AlignmentType, Paragraph, TextRun };
