// 第二部分 信息数据服务方案 第二十章~第二十一章
const { t, ph, H1, H2, H3, H4, p, pn, b, b2, note, caption, tbl, tgap } = require("./helpers");

const items = [];

items.push(H1("第二十章  服务质量考核指标"));
items.push(H2("20.1  考核指标体系"));
items.push(p(["信息数据服务按“数量、质量、时效、效果”四维设置考核指标，接受采购人年度考核："]));
items.push(tbl(["维度", "指标", "目标值", "核验方式"], [
  ["数量", { text: "建档覆盖率", align: "left" }, { text: "1600户100%建档", align: "left" }, { text: "台账与平台数据", align: "left" }],
  ["数量", { text: "底图覆盖率", align: "left" }, { text: "5000亩100%上图", align: "left" }, { text: "空间数据核查", align: "left" }],
  ["数量", { text: "报告交付", align: "left" }, { text: "28种报告按期交付率100%", align: "left" }, { text: "交付台账", align: "left" }],
  ["质量", { text: "建档准确率", align: "left" }, { text: "≥99%", align: "left" }, { text: "抽样复核≥5%", align: "left" }],
  ["质量", { text: "监测数据完整率", align: "left" }, { text: "≥95%", align: "left" }, { text: "平台自动统计", align: "left" }],
  ["质量", { text: "疑点整改率", align: "left" }, { text: "100%", align: "left" }, { text: "校验月报", align: "left" }],
  ["时效", { text: "底图年度更新", align: "left" }, { text: "春播后30日内", align: "left" }, { text: "版本记录", align: "left" }],
  ["时效", { text: "报告报送时限", align: "left" }, { text: "按第十二章标准", align: "left" }, { text: "报送留痕", align: "left" }],
  ["效果", { text: "预警处置闭环率", align: "left" }, { text: "≥95%", align: "left" }, { text: "工单系统统计", align: "left" }],
  ["效果", { text: "农户服务满意度", align: "left" }, { text: "≥90%", align: "left" }, { text: "年度抽样调查", align: "left" }],
], [1000, 2600, 2800, 2626]));
items.push(tgap());
items.push(H2("20.2  考核组织"));
items.push(p(["采购人按年度组织考核，我方提交年度自评报告与佐证材料；考核结果与服务费支付挂钩，不达标项限期整改并提交整改报告。"]));
items.push(H2("20.3  持续改进"));
items.push(p(["建立“考核—分析—改进”机制：年度考核后召开数据服务复盘会，形成改进清单并纳入下年度服务计划，四年滚动提升。"]));
items.push(H3("20.3.1  不达标整改流程"));
items.push(tbl(["环节", "时限", "责任"], [
  ["问题确认", { text: "考核通报后3个工作日内书面确认", align: "left" }, { text: "数据服务负责人", align: "left" }],
  ["整改方案", { text: "7个工作日内提交（含措施与完成时限）", align: "left" }, { text: "项目经理", align: "left" }],
  ["整改实施", { text: "按方案时限执行，一般不超过1个月", align: "left" }, { text: "责任岗位", align: "left" }],
  ["验证销号", { text: "整改完成后5个工作日内提请复核", align: "left" }, { text: "质量与安全员", align: "left" }],
  ["复盘归档", { text: "年度复盘会统一分析并归档", align: "left" }, { text: "项目部", align: "left" }],
], [1800, 4400, 2826]));

items.push(H1("第二十一章  服务承诺与保障措施"));
items.push(H2("21.1  服务承诺"));
items.push(b([t("承诺按5000亩基地、约1600户建档主体的规模足额配置数据服务力量，不因成本原因降低服务标准；")]));
items.push(b([t("承诺28种报告体系四年不间断执行，报告数据直取平台底座，真实可溯；")]));
items.push(b([t("承诺服务期满全部数据资产（含底图、户档、监测序列、报告、模型资产）完整移交采购人；")]));
items.push(b([t("承诺敏感信息保护责任到人，发生数据安全事件无条件担责处置。")]));
items.push(H2("21.2  人员保障"));
items.push(tbl(["岗位", "人数", "职责"], [
  ["数据服务负责人", { text: "1名", align: "center" }, { text: "数据服务总体组织与质量把关", align: "left" }],
  ["数据分析工程师", { text: "2名", align: "center" }, { text: "报告生成、专题分析、模型产品解读", align: "left" }],
  ["GIS工程师", { text: "1名", align: "center" }, { text: "底图更新、上图入库、空间分析", align: "left" }],
  ["采集协调员", { text: "1名", align: "center" }, { text: "片区采集组织、台账管理、复核督办", align: "left" }],
  ["网格员（协同）", { text: "40—60名", align: "center" }, { text: "巡查、核查、到户服务（与网格机制协同）", align: "left" }],
], [2800, 1600, 4626]));
items.push(tgap());
items.push(H2("21.3  制度保障"));
items.push(p(["执行《数据采集作业规程》（S05）与五项管理制度，服务过程全部留痕；每季度向采购人报送服务简报，重大事项即时报告。"]));
items.push(H2("21.4  廉洁与合规"));
items.push(p(["严格遵守政府采购与廉洁从业要求，涉及农户信息的采集严格遵守个人信息保护相关规定，服务人员现场作业遵守村规民约与农时纪律。"]));

module.exports = items;
