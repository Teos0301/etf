// 第三部分 实施计划与进度安排 第八章~第十章
const { t, ph, H1, H2, H3, H4, p, pn, b, b2, note, caption, tbl, tgap } = require("./helpers");

const items = [];

items.push(H1("第八章  项目组织机构与职责"));
items.push(H2("8.1  组织架构"));
items.push(p(["项目实行“采购人专班＋我方项目部”双组长制：采购人专班负责组织协调、村组动员与业务决策；我方项目部负责实施交付、数据服务与运维保障。项目部下设五个组：软件开发组、数据服务组、装备实施组、质量与安全组、运维支持组。"]));
items.push(H2("8.2  WBS与RACI"));
items.push(tbl(["工作包", "我方负责", "采购人参与", "交付物"], [
  ["W1 存量衔接与规范", { text: "项目经理＋数据服务组", align: "left" }, { text: "A（审批）", align: "center" }, { text: "S01—S08规范", align: "left" }],
  ["W2 装备交付接入", { text: "装备实施组", align: "left" }, { text: "C（验收见证）", align: "center" }, { text: "验收记录、台账", align: "left" }],
  ["W3 平台开发部署", { text: "软件开发组", align: "left" }, { text: "C（阶段评审）", align: "center" }, { text: "可运行系统", align: "left" }],
  ["W4 建档与底图", { text: "数据服务组", align: "left" }, { text: "C（村组协调）＋A（台账确认）", align: "center" }, { text: "户档台账、底图版本", align: "left" }],
  ["W5 数据与模型服务", { text: "数据服务组", align: "left" }, { text: "I（月报知悉）", align: "center" }, { text: "28种报告", align: "left" }],
  ["W6 培训推广", { text: "项目经理统筹", align: "left" }, { text: "C（组织村组）", align: "center" }, { text: "培训台账", align: "left" }],
  ["W7 运行维护", { text: "运维支持组", align: "left" }, { text: "I＋考核", align: "center" }, { text: "运维月报/年报", align: "left" }],
  ["W8 考核与移交", { text: "项目经理", align: "left" }, { text: "A（考核与验收）", align: "center" }, { text: "考核报表、移交清单", align: "left" }],
], [2400, 2200, 2400, 2026]));
items.push(tgap());
items.push(note("注：RACI中R=执行、A=审批决策、C=咨询配合、I=知悉；村组协调依赖采购人与乡镇组织，项目专班机制是关键前提。"));
items.push(H2("8.3  例会与决策机制"));
items.push(p(["周例会（项目部内部）、月度联席会（与采购人专班）、季度汇报会（阶段性成果）；重大事项（范围变更、进度偏差超5个工作日）48小时内专题上报。"]));

items.push(H1("第九章  人员配备计划"));
items.push(H2("9.1  项目部人员配置"));
items.push(tbl(["岗位", "人数", "资质要求", "驻场方式"], [
  ["项目经理", { text: "1名", align: "center" }, { text: "具有同类县域数字化项目管理经验", align: "left" }, { text: "常驻", align: "center" }],
  ["技术负责人", { text: "1名", align: "center" }, { text: "平台架构与GIS经验", align: "left" }, { text: "常驻", align: "center" }],
  ["软件开发工程师", { text: "3名", align: "center" }, { text: "微服务、空间数据、模型服务开发", align: "left" }, { text: "常驻（开发高峰期）", align: "center" }],
  ["GIS/数据工程师", { text: "2名", align: "center" }, { text: "上图入库、数据治理", align: "left" }, { text: "常驻", align: "center" }],
  ["采集协调员", { text: "1名", align: "center" }, { text: "采集组织与复核督办", align: "left" }, { text: "常驻", align: "center" }],
  ["装备工程师", { text: "2名", align: "center" }, { text: "装备安装调试与运维", align: "left" }, { text: "农忙季常驻", align: "center" }],
  ["数据分析工程师", { text: "2名", align: "center" }, { text: "报告与专题分析", align: "left" }, { text: "常驻", align: "center" }],
  ["质量与安全员", { text: "1名", align: "center" }, { text: "测试、安全、文档质量", align: "left" }, { text: "常驻（关键期）", align: "center" }],
], [2200, 1200, 3600, 2026]));
items.push(tgap());
items.push(H2("9.2  人员进场节奏"));
items.push(p(["进场节奏与工作量估算（第二章2.7）匹配：首年建设高峰期（1—7月）全员在场；生产服务期保持核心岗位（项目经理、数据服务、装备运维）在场，开发人员转为轮值支持；年度复核与采集高峰期数据组加密进场。"]));
items.push(tbl(["时期", "在场规模", "岗位构成"], [
  ["首年建设高峰（1—7月）", { text: "8—12人", align: "center" }, { text: "管理＋开发＋数据＋装备＋质量全员", align: "left" }],
  ["生产服务期（每年4—10月）", { text: "4—6人（峰值10—12人）", align: "center" }, { text: "项目经理＋数据组＋装备运维", align: "left" }],
  ["农闲期（每年11—3月）", { text: "2—3人＋远程", align: "center" }, { text: "项目经理＋数据组骨干", align: "left" }],
  ["建档攻坚期（首年4—7月）", { text: "＋3—4个采集小组", align: "center" }, { text: "采集队伍按6.2定额组织", align: "left" }],
], [3000, 2600, 3426]));
items.push(H2("9.3  人员管理"));
items.push(p(["关键岗位设AB角，人员变更提前15日报采购人确认并完成交接；现场人员遵守采购人属地管理要求，年度开展保密与廉洁培训。"]));

items.push(H1("第十章  设备交付与安装调试专项计划（30日内）"));
items.push(H2("10.1  交付总体安排"));
items.push(p(["合同签订后30日内完成新购智能装备全部交付、赋码与安装调试。按“预排产—到货验收—安装调试—功能验收—接入上线”五步组织："]));
items.push(tbl(["步骤", "时限（签约后）", "内容", "责任"], [
  ["预排产", { text: "第1—3日", align: "center" }, { text: "订单锁定、点位勘察确认、物流计划", align: "left" }, { text: "装备实施组", align: "left" }],
  ["到货验收", { text: "第4—12日", align: "center" }, { text: "分批到货、开箱核验、赋设备码", align: "left" }, { text: "装备组＋采购人见证", align: "left" }],
  ["安装调试", { text: "第8—22日", align: "center" }, { text: "基础施工、立杆架设、通电调试", align: "left" }, { text: "装备组＋施工队", align: "left" }],
  ["功能验收", { text: "第20—27日", align: "center" }, { text: "参数逐项实测、影像证据留存", align: "left" }, { text: "质量组＋采购人", align: "left" }],
  ["接入上线", { text: "第25—30日", align: "center" }, { text: "平台接入、点位落图、台账登记、资产登记", align: "left" }, { text: "软件开发组", align: "left" }],
], [1400, 1800, 3600, 2226]));
items.push(tgap());
items.push(H2("10.2  交付保障措施"));
items.push(b([t("备货前置：中标通知后立即锁定货源与备选机型，关键部件提前备货；")]));
items.push(b([t("交叉作业：安装调试与到货验收分批交叉，压缩总工期；")]));
items.push(b([t("风险预案：单一批次延迟48小时内启动备选货源或调货预案；")]));
items.push(b([t("验收前置：验收细则提前报采购人确认，避免现场扯皮返工。")]));
items.push(H3("10.2.1  30日交付周计划"));
items.push(tbl(["周次", "日区间", "交付动作", "节点目标"], [
  ["第1周", { text: "第1—7日", align: "center" }, { text: "订单锁定、点位勘察确认、首批到货开箱验收、赋码启动", align: "left" }, { text: "点位确认单、首批验收记录", align: "left" }],
  ["第2周", { text: "第8—14日", align: "center" }, { text: "全部到货、基础施工、立杆架设、存量装备赋码", align: "left" }, { text: "到货率100%、基础完成率≥60%", align: "left" }],
  ["第3周", { text: "第15—21日", align: "center" }, { text: "通电调试、平台接入联调、参数逐项实测", align: "left" }, { text: "接入率≥80%、实测记录完整", align: "left" }],
  ["第4周", { text: "第22—30日", align: "center" }, { text: "功能验收、点位落图、台账与资产登记、整改收尾", align: "left" }, { text: "三级验收全部合格", align: "left" }],
], [1000, 1400, 4000, 2626]));
items.push(H2("10.3  存量装备衔接"));
items.push(p(["新装备交付期间同步完成存量装备（无人机机场、全景长势5套、虫情2套、孢子1套、墒肥情4套、气象2套、国产化服务器）的赋码纳管与台账登记，实现全域装备一本账。"]));

module.exports = items;
