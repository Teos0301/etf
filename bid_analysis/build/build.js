const fs = require("fs");
const { Document, Packer, Paragraph, TextRun, LevelFormat, AlignmentType } = require("docx");
const h = require("./helpers");
const { FONT, FONT_H, H1, H2, p, b, tbl, pageBreak, t } = h;

const ch = [];

// 编制说明（使用前删除本页）
ch.push(H1("投标文件正文（部分章节）编制稿"));
ch.push(p([t("本稿覆盖招标文件第六章评审因素中的："), t("总体方案（10分）、信息数据服务方案（8分）、实施计划与进度安排（8分）", { bold: true }), t("三大项，共26分。章节结构与评分细则逐条对应。")]));
ch.push(p([t("使用说明（正式装订前请删除本页）：", { bold: true, color: "C00000" })]));
ch.push(b("正文中红色【待核实】内容为需要按贵司调研数据填充的事实性数据，填充后请统一改为黑色正文。"));
ch.push(b("文中标注“（建议此处插入：××图）”的位置，请补充相应示意图，图文并茂更易得分。"));
ch.push(b("本稿为章节骨架与正文素材，请结合贵司产品能力与类似项目案例个性化改写，避免同质化。"));
ch.push(pageBreak());

ch.push(H2("章节与评分细则对应表"));
ch.push(tbl(
  ["本稿章节", "对应评审项", "分值", "得分要点"],
  [
    ["第一部分 总体方案（六章+深化十七章）", "总体方案", "10分", "5项内容各1分；每项“有具体措施且可实施或提出建议”再+1分"],
    ["第二部分 信息数据服务方案（四章+深化十七章）", "信息数据服务方案", "8分", "4项内容各1分；同上规则；第4项须附对接承诺函、设备接口说明报告等证明材料（本稿已含全文）"],
    ["第三部分 实施计划与进度安排（五章+深化二十章）", "实施计划与进度安排", "8分", "4项内容各1分；同上规则"],
  ],
  [2800, 2200, 1000, 3026]
));

const p1 = require("./p1")(h);
const p1b = require("./p1b")(h);
const p1c = require("./p1c")(h);
const p1d = require("./p1d")(h);
const p1e = require("./p1e")(h);
const p1f = require("./p1f")(h);
const p1g = require("./p1g")(h);
const p2 = require("./p2")(h);
const p2b = require("./p2b")(h);
const p2c = require("./p2c")(h);
const p2d = require("./p2d")(h);
const p2e = require("./p2e")(h);
const p2f = require("./p2f")(h);
const p2g = require("./p2g")(h);
const p3 = require("./p3")(h);
const p3b = require("./p3b")(h);
const p3c = require("./p3c")(h);
const p3d = require("./p3d")(h);
const p3e = require("./p3e")(h);
const p3f = require("./p3f")(h);
const p3g = require("./p3g")(h);

const doc = new Document({
  styles: {
    default: { document: { run: { font: FONT, size: 24 } } },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 32, bold: true, font: FONT_H },
        paragraph: { spacing: { before: 240, after: 200, line: 360 }, outlineLevel: 0, keepNext: false, keepLines: false } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 28, bold: true, font: FONT_H },
        paragraph: { spacing: { before: 240, after: 180, line: 360 }, outlineLevel: 1, keepNext: false, keepLines: false } },
      { id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 24, bold: true, font: FONT_H },
        paragraph: { spacing: { before: 180, after: 120, line: 360 }, outlineLevel: 2, keepNext: false, keepLines: false } },
    ],
  },
  numbering: {
    config: [
      { reference: "bullets", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
      { reference: "bullets2", levels: [{ level: 0, format: LevelFormat.BULLET, text: "◦", alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: { left: 1080, hanging: 360 } } } }] },
    ],
  },
  sections: [{
    properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 } } },
    children: [...ch, ...p1, ...p1b, ...p1c, ...p1d, ...p1e, ...p1f, ...p1g, ...p2, ...p2b, ...p2c, ...p2d, ...p2e, ...p2f, ...p2g, ...p3, ...p3b, ...p3c, ...p3d, ...p3e, ...p3f, ...p3g],
  }],
});

Packer.toBuffer(doc).then(buf => {
  fs.writeFileSync("/workspace/bid_analysis/投标正文_总体方案_信息数据服务方案_实施计划.docx", buf);
  console.log("OK bytes=", buf.length);
});
