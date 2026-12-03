// 组装脚本：node build.js 生成投标正文 docx
const fs = require("fs");
const path = require("path");
const {
  AlignmentType, Footer, PageNumber, LineRuleType, LevelFormat,
  Paragraph, TextRun,
} = require("docx");
const { Document, Packer } = require("docx");
const { FONT, FONT_H, H1 } = require("./helpers");

const OUT = path.resolve(__dirname, "..", "投标正文_总体方案_信息数据服务方案_实施计划.docx");

const mod = (name) => require(`./${name}`);
const partNames = {
  p1: "第一部分  总体方案",
  p2: "第二部分  信息数据服务方案",
  p3: "第三部分  实施计划与进度安排",
};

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
    children: [new TextRun({ text: "投标文件（技术部分）", font: { ascii: FONT_H, eastAsia: FONT_H }, size: 52, bold: true })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { line: 560, lineRule: LineRuleType.EXACTLY, after: 120 },
    children: [new TextRun({ text: "——总体方案  信息数据服务方案  实施计划与进度安排——", font: { ascii: FONT_H, eastAsia: FONT_H }, size: 28, bold: true })],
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
    children: [new TextRun({ text: "【编制说明：本页为目录引导页，装订前请核对页码并按招标文件要求调整】", font: { ascii: FONT, eastAsia: FONT }, size: 21, color: "C00000", bold: true })],
  }),
);

// ---------- 三个部分 ----------
["p1", "p1b", "p1c", "p1d", "p1e", "p1f", "p1g",
 "p2", "p2b", "p2c", "p2d", "p2e", "p2f", "p2g",
 "p3", "p3b", "p3c", "p3d", "p3e", "p3f", "p3g"].forEach((name) => {
  const items = mod(name);
  if (partNames[name]) {
    // 部标题独立页
    children.push(
      new Paragraph({ pageBreakBefore: true, spacing: { line: 560, lineRule: LineRuleType.EXACTLY }, children: [] }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 2400, line: 700, lineRule: LineRuleType.EXACTLY, after: 240 },
        children: [new TextRun({ text: partNames[name], font: { ascii: FONT_H, eastAsia: FONT_H }, size: 44, bold: true })],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { line: 460, lineRule: LineRuleType.EXACTLY },
        children: [new TextRun({ text: "（本部分章节导览及正文详见后附）", font: { ascii: FONT, eastAsia: FONT }, size: 24, color: "595959" })],
      }),
    );
  }
  children.push(...items);
});

const doc = new Document({
  creator: "投标人",
  title: "青铜峡市农业农村局2026年度玉米制种大县建设玉米种业数字化管控与智能装备集成应用示范项目投标文件（技术部分）",
  styles: {
    default: {
      document: { run: { font: { ascii: FONT, eastAsia: FONT }, size: 24 } },
    },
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
