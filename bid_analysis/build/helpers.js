const {
  Paragraph, TextRun, Table, TableRow, TableCell, AlignmentType, LevelFormat,
  HeadingLevel, BorderStyle, WidthType, ShadingType, PageBreak, LineRuleType,
} = require("docx");

const FONT = { ascii: "Times New Roman", hAnsi: "Times New Roman", eastAsia: "宋体" };
const FONT_H = { ascii: "Arial", hAnsi: "Arial", eastAsia: "黑体" };
const CONTENT_W = 9026;

const t = (s, o = {}) => new TextRun({ text: s, font: FONT, size: 24, ...o });
const ph = (s) => new TextRun({ text: s, font: FONT, size: 24, bold: true, color: "C00000" });
const H1 = (s) => new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun({ text: s, font: FONT_H, size: 32, bold: true })], pageBreakBefore: true });
const H2 = (s) => new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun({ text: s, font: FONT_H, size: 28, bold: true })] });
const H3 = (s) => new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun({ text: s, font: FONT_H, size: 24, bold: true })] });
const H4 = (s) => new Paragraph({ children: [new TextRun({ text: s, font: FONT, size: 24, bold: true })], spacing: { before: 120, after: 80, line: 360 } });

const runsOf = (c) => (Array.isArray(c) ? c : [t(c)]);
const bodyLine = { line: 560, lineRule: LineRuleType.EXACTLY };
const p = (c) => new Paragraph({ children: runsOf(c), spacing: { after: 100, ...bodyLine }, indent: { firstLine: 480 }, alignment: AlignmentType.JUSTIFIED });
const pn = (c) => new Paragraph({ children: runsOf(c), spacing: { after: 100, ...bodyLine }, alignment: AlignmentType.JUSTIFIED });
const b = (c) => new Paragraph({
  numbering: { reference: "bullets", level: 0 },
  children: runsOf(c), spacing: { after: 80, ...bodyLine }, alignment: AlignmentType.JUSTIFIED,
});
const b2 = (c) => new Paragraph({
  numbering: { reference: "bullets2", level: 0 },
  children: runsOf(c), spacing: { after: 60, ...bodyLine }, alignment: AlignmentType.JUSTIFIED,
});
const note = (s) => new Paragraph({
  children: [new TextRun({ text: s, font: FONT, size: 21, italics: true, color: "808080" })],
  spacing: { after: 100, line: 300 }, indent: { firstLine: 420 },
});
const caption = (s) => new Paragraph({
  children: [new TextRun({ text: s, font: FONT_H, size: 21, bold: true })],
  spacing: { before: 120, after: 80 }, alignment: AlignmentType.CENTER,
});
const pageBreak = () => new Paragraph({ children: [new PageBreak()] });

const bd = { style: BorderStyle.SINGLE, size: 1, color: "999999" };
const borders = { top: bd, bottom: bd, left: bd, right: bd };
const cellMargins = { top: 90, bottom: 90, left: 100, right: 100 };

function cell(content, w, opts = {}) {
  const src = Array.isArray(content) ? content : [String(content)];
  return new TableCell({
    borders, width: { size: w, type: WidthType.DXA }, margins: cellMargins,
    shading: opts.fill ? { fill: opts.fill, type: ShadingType.CLEAR } : undefined,
    children: src.map(r => new Paragraph({
      children: [typeof r === "string" ? t(r, { size: 21, bold: opts.bold }) : r],
      spacing: { after: 20, line: 330 },
    })),
  });
}

function tbl(headers, rows, widths) {
  const n = headers.length;
  const W = widths && widths.length === n ? widths : Array(n).fill(Math.floor(CONTENT_W / n));
  return new Table({
    width: { size: CONTENT_W, type: WidthType.DXA }, columnWidths: W,
    rows: [
      new TableRow({ cantSplit: true, tableHeader: true, children: headers.map((h, i) => cell(h, W[i], { bold: true, fill: "DCE6F1" })) }),
      ...rows.map(r => new TableRow({ cantSplit: true, children: r.map((c, i) => cell(c, W[i])) })),
    ],
  });
}

module.exports = { FONT, FONT_H, CONTENT_W, t, ph, H1, H2, H3, H4, p, pn, b, b2, note, caption, pageBreak, tbl, Paragraph };
