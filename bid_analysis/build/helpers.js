// 公共排版助手 —— 中文投标正文（A4、宋体小四、28磅固定行距、表格五号）
const {
  AlignmentType, BorderStyle, HeadingLevel, LineRuleType, PageBreak,
  ShadingType, TableLayoutType, VerticalAlign, WidthType,
  Paragraph, TextRun, Table, TableRow, TableCell,
} = require("docx");

const FONT = "宋体";
const FONT_H = "黑体";
const CONTENT_W = 9026; // A4 11906 - 左右边距 1440*2

const bodyLine = { line: 560, lineRule: LineRuleType.EXACTLY }; // 28磅
const cellLine = { line: 330, lineRule: LineRuleType.EXACTLY }; // 表格内 16.5磅
const cellMargins = { top: 90, bottom: 90, left: 108, right: 108 };

// ---------- 文本运行 ----------
function r(text, opts = {}) {
  return new TextRun({ text, font: { ascii: FONT, eastAsia: FONT }, size: 24, ...opts });
}
function rb(text, opts = {}) {
  return r(text, { bold: true, ...opts });
}
function ph(text) {
  // 红色加粗占位【待核实】
  return r(text, { bold: true, color: "C00000" });
}
function runs(x) {
  if (typeof x === "string") return [r(x)];
  if (Array.isArray(x)) return x;
  return [x];
}

// ---------- 正文段落 ----------
function p(x, opts = {}) {
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    indent: { firstLine: 480 },
    spacing: bodyLine,
    children: runs(x),
    ...opts,
  });
}
function pn(x, opts = {}) {
  // 无首行缩进正文
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    spacing: bodyLine,
    children: runs(x),
    ...opts,
  });
}
function b(x, opts = {}) {
  return new Paragraph({
    numbering: { reference: "bullets", level: 0 },
    alignment: AlignmentType.JUSTIFIED,
    spacing: bodyLine,
    children: runs(x),
    ...opts,
  });
}
function b2(x, opts = {}) {
  return new Paragraph({
    numbering: { reference: "bullets2", level: 0 },
    alignment: AlignmentType.JUSTIFIED,
    spacing: bodyLine,
    children: runs(x),
    ...opts,
  });
}

// ---------- 标题 ----------
function H1(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    pageBreakBefore: true,
    spacing: { before: 120, after: 240, line: 460, lineRule: LineRuleType.EXACTLY },
    children: [new TextRun({ text, font: { ascii: FONT_H, eastAsia: FONT_H }, size: 32, bold: true, color: "000000" })],
  });
}
function H2(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 180, after: 120, line: 400, lineRule: LineRuleType.EXACTLY },
    children: [new TextRun({ text, font: { ascii: FONT_H, eastAsia: FONT_H }, size: 28, bold: true, color: "000000" })],
  });
}
function H3(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_3,
    spacing: { before: 120, after: 60, line: 360, lineRule: LineRuleType.EXACTLY },
    children: [new TextRun({ text, font: { ascii: FONT_H, eastAsia: FONT_H }, size: 24, bold: true, color: "000000" })],
  });
}
function H4(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_4,
    spacing: { before: 60, after: 30, line: 330, lineRule: LineRuleType.EXACTLY },
    children: [new TextRun({ text, font: { ascii: FONT, eastAsia: FONT }, size: 24, bold: true, color: "000000" })],
  });
}

// ---------- 辅助段落 ----------
function note(x) {
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    spacing: { line: 330, lineRule: LineRuleType.EXACTLY, before: 40, after: 40 },
    children: typeof x === "string" ? [r(x, { size: 21, color: "595959" })] : runs(x),
  });
}
function caption(text) {
  return new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { line: 330, lineRule: LineRuleType.EXACTLY, before: 80, after: 40 },
    children: [new TextRun({ text, font: { ascii: FONT_H, eastAsia: FONT_H }, size: 21, bold: true, color: "000000" })],
  });
}
function pageBreak() {
  return new Paragraph({ children: [new PageBreak()] });
}

// ---------- 表格 ----------
const BORDER = { style: BorderStyle.SINGLE, size: 4, color: "666666" };
const CELL_BORDERS = { top: BORDER, bottom: BORDER, left: BORDER, right: BORDER };

function cellParas(content, { align = AlignmentType.CENTER, bold = false, size = 21, color } = {}) {
  const items = Array.isArray(content) && content.length && content[0] instanceof Paragraph ? content : null;
  if (items) return items;
  const pieces = typeof content === "string" ? [content] : content; // string 或 TextRun 数组
  return [new Paragraph({
    alignment: align,
    spacing: cellLine,
    children: (typeof pieces === "string" ? [pieces] : pieces).map((s) =>
      typeof s === "string" ? new TextRun({ text: s, font: { ascii: FONT, eastAsia: FONT }, size, bold, color }) : s
    ),
  })];
}

function thCell(text, width) {
  return new TableCell({
    width: { size: width, type: WidthType.DXA },
    borders: CELL_BORDERS,
    margins: cellMargins,
    verticalAlign: VerticalAlign.CENTER,
    shading: { type: ShadingType.CLEAR, fill: "E8EEF7" },
    children: cellParas(text, { bold: true }),
  });
}

function tdCell(content, width) {
  let text = content, opts = {};
  if (content && typeof content === "object" && !Array.isArray(content) && !(content instanceof Paragraph)) {
    text = content.text; opts = content; delete opts.text;
  }
  const str = typeof text === "string" ? text : "";
  const long = Array.isArray(text)
    ? false
    : str.length > 22 || (opts.align === AlignmentType.LEFT || opts.align === AlignmentType.JUSTIFIED);
  const align = opts.align || (long ? AlignmentType.LEFT : AlignmentType.CENTER);
  return new TableCell({
    width: { size: width, type: WidthType.DXA },
    borders: CELL_BORDERS,
    margins: cellMargins,
    verticalAlign: VerticalAlign.CENTER,
    children: cellParas(text, { align, bold: opts.bold, size: opts.size, color: opts.color }),
  });
}

function tbl(headers, rows, widths) {
  const ws = widths || headers.map(() => Math.floor(CONTENT_W / headers.length));
  return new Table({
    width: { size: CONTENT_W, type: WidthType.DXA },
    layout: TableLayoutType.FIXED,
    rows: [
      new TableRow({ tableHeader: true, cantSplit: true, children: headers.map((h, i) => thCell(h, ws[i])) }),
      ...rows.map((rw) => new TableRow({
        cantSplit: false,
        children: rw.map((c, i) => tdCell(c, ws[i])),
      })),
    ],
  });
}
// 表格后间隔（小空行）
function tgap() {
  return new Paragraph({ spacing: { line: 120, lineRule: LineRuleType.EXACTLY }, children: [] });
}

module.exports = {
  FONT, FONT_H, CONTENT_W,
  t: r, ph, H1, H2, H3, H4, p, pn, b, b2, note, caption, pageBreak, tgap, tbl,
  Paragraph, TextRun,
};
