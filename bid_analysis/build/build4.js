// 组装脚本（第四部分独立文档）：node build4.js 生成技术运行服务方案 docx
const fs = require("fs");
const path = require("path");
const { AlignmentType, Footer, PageNumber, LineRuleType, LevelFormat, Paragraph, TextRun } = require("docx");
const { Document, Packer } = require("docx");
const { FONT, FONT_H } = require("./helpers");

const OUT = path.resolve(__dirname, "..", "技术运行服务方案.docx");

const children = [];

// ---------- 封面 ----------
children.push(
  new Paragraph({ spacing: { line: 560, lineRule: LineRuleType.EXACTLY }, children: [] }),
  new Paragraph({ spacing: { line: 560, lineRule: LineRuleType.EXACTLY }, children: [] }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { line: 640, lineRule: LineRuleType.EXACTLY, after: 240 },
    children: [new TextRun({ text: "青铜峡市农业农村局2026年度玉米制种大县建设", font: { ascii: FONT_H, eastAsia: FONT_H }, size: 36, bold: true })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { line: 640, lineRule: LineRuleType.EXACTLY, after: 480 },
    children: [new TextRun({ text: "玉米种业数字化管控与智能装备集成应用示范项目", font: { ascii: FONT_H, eastAsia: FONT_H }, size: 36, bold: true })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { line: 800, lineRule: LineRuleType.EXACTLY, after: 240 },
    children: [new TextRun({ text: "技术运行服务方案", font: { ascii: FONT_H, eastAsia: FONT_H }, size: 52, bold: true })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { line: 560, lineRule: LineRuleType.EXACTLY, after: 120 },
    children: [new TextRun({ text: "——平台·装备·数据·模型·用户支持·四年运行保障——", font: { ascii: FONT_H, eastAsia: FONT_H }, size: 28, bold: true })],
  }),
  new Paragraph({ spacing: { line: 560, lineRule: LineRuleType.EXACTLY }, children: [] }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { line: 560, lineRule: LineRuleType.EXACTLY },
    children: [new TextRun({ text: "投标人：（盖章）", font: { ascii: FONT, eastAsia: FONT }, size: 28 })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { line: 560, lineRule: LineRuleType.EXACTLY },
    children: [new TextRun({ text: "日  期：    年    月    日", font: { ascii: FONT, eastAsia: FONT }, size: 28 })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { line: 460, lineRule: LineRuleType.EXACTLY, before: 200 },
    children: [new TextRun({ text: "【编制说明：本页为封面，装订前请按招标文件要求核对格式】", font: { ascii: FONT, eastAsia: FONT }, size: 21, color: "C00000", bold: true })],
  }),
);

["p4", "p4b", "p4c", "p4d", "p4e", "p4f", "p4g", "p4h", "p4i", "p4j", "p4k", "p4l", "p4m", "p4n"].forEach((name) => {
  children.push(...require(`./${name}`));
});

const doc = new Document({
  creator: "投标人",
  title: "技术运行服务方案",
  styles: {
    default: { document: { run: { font: { ascii: FONT, eastAsia: FONT }, size: 24 } } },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { font: { ascii: FONT_H, eastAsia: FONT_H }, size: 32, bold: true, color: "000000" },
        paragraph: { spacing: { before: 120, after: 240, line: 460, lineRule: LineRuleType.EXACTLY }, outlineLevel: 0 } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { font: { ascii: FONT_H, eastAsia: FONT_H }, size: 28, bold: true, color: "000000" },
        paragraph: { spacing: { before: 180, after: 120, line: 400, lineRule: LineRuleType.EXACTLY }, outlineLevel: 1 } },
      { id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { font: { ascii: FONT_H, eastAsia: FONT_H }, size: 24, bold: true, color: "000000" },
        paragraph: { spacing: { before: 120, after: 60, line: 360, lineRule: LineRuleType.EXACTLY }, outlineLevel: 2 } },
      { id: "Heading4", name: "Heading 4", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { font: { ascii: FONT, eastAsia: FONT }, size: 24, bold: true, color: "000000" },
        paragraph: { spacing: { before: 60, after: 30, line: 330, lineRule: LineRuleType.EXACTLY }, outlineLevel: 3 } },
    ],
  },
  numbering: {
    config: [
      { reference: "bullets", levels: [{ level: 0, format: LevelFormat.BULLET, text: "●", alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: { left: 840, hanging: 360 } }, run: { font: { ascii: FONT, eastAsia: FONT }, size: 24 } } }] },
      { reference: "bullets2", levels: [{ level: 0, format: LevelFormat.BULLET, text: "○", alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: { left: 1320, hanging: 360 } }, run: { font: { ascii: FONT, eastAsia: FONT }, size: 24 } } }] },
    ],
  },
  sections: [{
    properties: {
      page: {
        size: { width: 11906, height: 16838 },
        margin: { top: 1440, bottom: 1440, left: 1440, right: 1440 },
      },
    },
    footers: {
      default: new Footer({
        children: [new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { line: 240, lineRule: LineRuleType.EXACTLY },
          children: [
            new TextRun({ text: "第 ", font: { ascii: FONT, eastAsia: FONT }, size: 18 }),
            new TextRun({ children: [PageNumber.CURRENT], font: { ascii: FONT, eastAsia: FONT }, size: 18 }),
            new TextRun({ text: " 页", font: { ascii: FONT, eastAsia: FONT }, size: 18 }),
          ],
        })],
      }),
    },
    children,
  }],
});

Packer.toBuffer(doc).then((buf) => {
  fs.writeFileSync(OUT, buf);
  console.log("OK ->", OUT, (buf.length / 1024).toFixed(1) + "KB");
});
