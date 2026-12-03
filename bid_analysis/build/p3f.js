// 第三部分 实施计划与进度安排 第十四章~第十七章
const { t, ph, H1, H2, H3, H4, p, pn, b, b2, note, caption, tbl, tgap } = require("./helpers");

const items = [];

items.push(H1("第十四章  测试与验收计划"));
items.push(H2("14.1  测试计划"));
items.push(p(["测试与开发并行组织，执行第一部分第十九章测试体系：单元测试随开发完成、集成测试在M4节点前完成、性能与安全测试在上线前完成、用户验收测试在试运行期内完成。"]));
items.push(H2("14.2  验收安排"));
items.push(tbl(["验收节点", "时间", "验收内容", "组织"], [
  ["装备验收", { text: "签约后第20—30日", align: "center" }, { text: "到货、安装、功能三级验收", align: "left" }, { text: "采购人＋我方", align: "left" }],
  ["平台初验", { text: "试运行满1个月", align: "center" }, { text: "功能、性能、安全、文档", align: "left" }, { text: "采购人组织", align: "left" }],
  ["首年验收", { text: "2027年12月", align: "center" }, { text: "年度考核指标＋成果材料", align: "left" }, { text: "采购人组织", align: "left" }],
  ["年度验收", { text: "2028—2030每年末", align: "center" }, { text: "年度考核＋整改闭环", align: "left" }, { text: "采购人组织", align: "left" }],
  ["终验移交", { text: "2030年Q4", align: "center" }, { text: "四年总结＋资产移交", align: "left" }, { text: "采购人组织", align: "left" }],
], [1800, 2200, 3200, 1826]));
items.push(tgap());
items.push(H2("14.3  问题管理"));
items.push(p(["测试与验收问题统一登记问题清单（编号、级别、责任人、时限），重要问题日清日结，一般问题不跨迭代；验收遗留问题形成遗留清单并明确闭环时限。"]));
items.push(H3("14.3.1  问题分级与响应"));
items.push(tbl(["级别", "定义", "响应", "闭环"], [
  ["P1 致命", { text: "系统不可用、数据丢失风险", align: "left" }, { text: "30分钟", align: "center" }, { text: "8小时内", align: "center" }],
  ["P2 严重", { text: "核心功能故障、校验误判", align: "left" }, { text: "2小时", align: "center" }, { text: "24小时内", align: "center" }],
  ["P3 一般", { text: "非核心缺陷、界面问题", align: "left" }, { text: "当日", align: "center" }, { text: "下一迭代", align: "center" }],
  ["P4 轻微", { text: "文案、优化建议", align: "left" }, { text: "48小时", align: "center" }, { text: "版本窗口", align: "center" }],
], [1200, 4200, 1600, 2026]));

items.push(H1("第十五章  培训实施计划"));
items.push(H2("15.1  年度培训安排"));
items.push(tbl(["期次", "时间", "对象", "内容重点"], [
  ["第1期", { text: "每年3—4月", align: "center" }, { text: "管理人员、网格员", align: "left" }, { text: "年度更新功能、底图复核、采集规范", align: "left" }],
  ["第2期", { text: "每年5—6月", align: "center" }, { text: "企业、社会化服务队伍", align: "left" }, { text: "协同确认、填报、装备作业操作", align: "left" }],
  ["第3期", { text: "每年7—8月", align: "center" }, { text: "网格员、农户代表", align: "left" }, { text: "预警处置、去雄核查、移动端应用", align: "left" }],
  ["第4期", { text: "每年10—11月", align: "center" }, { text: "综合轮训＋考核宣讲", align: "left" }, { text: "报表使用、年度成果与下年计划", align: "left" }],
], [1000, 1600, 2800, 3626]));
items.push(tgap());
items.push(H2("15.2  农户推广专项"));
items.push(p(["1600户宣传推广按“一村一场、一场一练”组织村组宣讲；制作短视频教程（12期以上）通过村组群传播；印发明白纸至户；培训与推广台账每月更新，纳入考核报表。"]));
items.push(H2("15.3  培训效果评估"));
items.push(p(["每期培训进行签到考核与实操抽查，年度汇总培训覆盖率与满意度；对薄弱环节在下一期培训中针对性强化。"]));

items.push(H1("第十六章  上线切换与试运行计划"));
items.push(H2("16.1  上线切换"));
items.push(p(["按“数据迁移核对→生产环境部署→灰度试点（1—2个网格两周）→全量上线”推进；切换前完成备份与回滚预案演练，切换窗口避开生产季关键作业时段。"]));
items.push(H2("16.2  试运行管理"));
items.push(tbl(["事项", "要求"], [
  ["试运行期", { text: "上线后1个月", align: "left" }],
  ["巡检频次", { text: "每日巡检、每周通报", align: "left" }],
  ["问题处理", { text: "试运行问题清单日清周结", align: "left" }],
  ["退出条件", { text: "问题清零、性能达标、用户确认", align: "left" }],
  ["保障安排", { text: "关键岗位全员在场，7×24值班", align: "left" }],
], [2200, 6826]));
items.push(tgap());
items.push(H2("16.3  农时应急上线预案"));
items.push(p(["如合同签订较晚影响首年农时窗口，启用应急预案：优先上线建档、校验、预警三项核心能力保障当年生产季应用，其余功能错峰上线，确保“当年投入、当年见效”。"]));
items.push(H3("16.3.1  试运行退出检查单"));
items.push(tbl(["检查项", "判据"], [
  ["功能完好性", { text: "P1/P2级问题清零，遗留问题有闭环计划", align: "left" }],
  ["性能达标", { text: "18.1性能指标实测全部达标", align: "left" }],
  ["数据质量", { text: "校验规则稳定运行、误报率≤5%", align: "left" }],
  ["装备接入", { text: "全部装备在线率≥95%", align: "left" }],
  ["用户确认", { text: "管理/企业/网格代表签字确认", align: "left" }],
  ["文档齐备", { text: "操作手册、运维手册交付到位", align: "left" }],
  ["培训完成", { text: "首轮培训覆盖全部计划对象", align: "left" }],
], [2400, 6626]));

items.push(H1("第十七章  运行维护实施计划"));
items.push(H2("17.1  运维组织与节奏"));
items.push(p(["按第一部分第二十一章运维方案执行：软件运维、数据运维、装备运维三线轮值；农忙季（4—10月）加密驻场，农闲季远程支持＋月度巡检。"]));
items.push(H2("17.2  年度固定动作"));
items.push(tbl(["周期", "固定动作"], [
  ["每日", { text: "平台巡检、备份执行、在线率监控", align: "left" }],
  ["每周", { text: "运维周报、工单复盘", align: "left" }],
  ["每月", { text: "装备现场巡检、数据稽核、运维月报", align: "left" }],
  ["每季度", { text: "装备保养、模型运行报告", align: "left" }],
  ["每半年", { text: "恢复演练、安全自查", align: "left" }],
  ["每年", { text: "传感器校准、模型回评、运维年报", align: "left" }],
], [1400, 7626]));
items.push(tgap());
items.push(H2("17.3  运维与考核衔接"));
items.push(p(["运维月报按月报送采购人，装备在线率、数据完整率、事件处置率纳入年度考核指标；重大故障24小时内提交专题报告。"]));

module.exports = items;
