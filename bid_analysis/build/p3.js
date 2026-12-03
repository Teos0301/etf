// 第三部分 实施计划与进度安排 第一章~第二章
const { t, ph, H1, H2, H3, H4, p, pn, b, b2, note, caption, tbl, tgap } = require("./helpers");

const items = [];

items.push(pn([t("本部分为实施计划与进度安排，共二十五章，章节导览如下：", { bold: true })]));
items.push(tbl(["章节", "章名", "要点"], [
  ["第一章", { text: "实施总体安排", align: "left" }, { text: "实施策略、阶段划分、关键依赖", align: "left" }],
  ["第二章", { text: "实施工作量估算", align: "left" }, { text: "按5000亩/1600户测算、年度汇总", align: "left" }],
  ["第三章", { text: "进度总体计划", align: "left" }, { text: "16季度甘特矩阵、总体里程碑", align: "left" }],
  ["第四章", { text: "2027年度实施计划", align: "left" }, { text: "逐月计划、节点控制、检查单", align: "left" }],
  ["第五章", { text: "2028年度实施计划", align: "left" }, { text: "季度安排、逐月重点、改进", align: "left" }],
  ["第六章", { text: "2029年度实施计划", align: "left" }, { text: "示范输出、逐月重点", align: "left" }],
  ["第七章", { text: "2030年度实施计划", align: "left" }, { text: "总结移交、逐月重点", align: "left" }],
  ["第八章", { text: "项目组织机构与职责", align: "left" }, { text: "双组长制、WBS/RACI、例会", align: "left" }],
  ["第九章", { text: "人员配备计划", align: "left" }, { text: "岗位配置、进场节奏、管理", align: "left" }],
  ["第十章", { text: "设备交付与安装调试专项计划", align: "left" }, { text: "30日五步交付、周计划", align: "left" }],
  ["第十一章", { text: "软件开发实施计划", align: "left" }, { text: "里程碑M1—M6、迭代管理、模型专项", align: "left" }],
  ["第十二章", { text: "数据建档与采集实施计划", align: "left" }, { text: "首轮建档、质量管理、村组协调", align: "left" }],
  ["第十三章", { text: "系统集成与联调计划", align: "left" }, { text: "集成清单、联调用例、一致性验证", align: "left" }],
  ["第十四章", { text: "测试与验收计划", align: "left" }, { text: "测试计划、五级验收、问题管理", align: "left" }],
  ["第十五章", { text: "培训实施计划", align: "left" }, { text: "年度期次、农户专项、效果评估", align: "left" }],
  ["第十六章", { text: "上线切换与试运行计划", align: "left" }, { text: "切换流程、退出检查单、应急预案", align: "left" }],
  ["第十七章", { text: "运行维护实施计划", align: "left" }, { text: "组织节奏、固定动作、考核衔接", align: "left" }],
  ["第十八章", { text: "质量保证计划", align: "left" }, { text: "质量目标、措施、组织", align: "left" }],
  ["第十九章", { text: "安全管理计划", align: "left" }, { text: "作业安全、数据安全、保密", align: "left" }],
  ["第二十章", { text: "现场实施管理", align: "left" }, { text: "在场峰值10—12人、行为规范", align: "left" }],
  ["第二十一章", { text: "沟通与协调机制", align: "left" }, { text: "五级沟通、报告体系", align: "left" }],
  ["第二十二章", { text: "变更管理", align: "left" }, { text: "变更流程、时限、农时应急", align: "left" }],
  ["第二十三章", { text: "实施风险管理", align: "left" }, { text: "分阶段风险台账、跟踪", align: "left" }],
  ["第二十四章", { text: "成果交付清单", align: "left" }, { text: "分阶段成果、D01—D15文档清单", align: "left" }],
  ["第二十五章", { text: "服务期各年度考核指标", align: "left" }, { text: "年度考核指标表、考核配合", align: "left" }],
], [1300, 3400, 4326]));
items.push(tgap());

items.push(H1("第一章  实施总体安排"));
items.push(H2("1.1  实施策略"));
items.push(p(["本项目实施遵循“存量衔接、农时优先、滚动示范、逐年深化”十六字策略："]),
);
items.push(b([t("存量衔接：进场先做存量系统与装备盘点衔接，三码映射、底图沿用，避免重复建设；")]));
items.push(b([t("农时优先：一切计划服从制种生产农时（春播、去雄、收获三个关键窗口），关键能力赶在农时前上线；")]));
items.push(b([t("滚动示范：按2027—2030四个服务年度滚动实施，每年形成可考核的示范成效；")]));
items.push(b([t("逐年深化：第一年“建起来、用起来”，第二年起“用好、深化、出成效”。")]));
items.push(H2("1.2  实施阶段划分"));
items.push(tbl(["阶段", "时间", "主要任务", "里程碑"], [
  ["一、准备衔接", { text: "合同签订后1个月内", align: "center" }, { text: "存量盘点、规范编制、底册准备", align: "left" }, { text: "实施方案评审通过", align: "left" }],
  ["二、装备交付", { text: "合同签订后30日内", align: "center" }, { text: "新购装备到货、赋码、安装调试", align: "left" }, { text: "装备验收合格", align: "left" }],
  ["三、平台建设", { text: "首年前5个月", align: "center" }, { text: "管控应用开发、模型部署、集成联调", align: "left" }, { text: "平台上线试运行", align: "left" }],
  ["四、建档采集", { text: "首年3—4个月", align: "center" }, { text: "1600户建档、地块绑定、底图固化", align: "left" }, { text: "建档台账发布", align: "left" }],
  ["五、年度运行", { text: "每年生产季", align: "center" }, { text: "数据服务、模型服务、校验考核滚动运行", align: "left" }, { text: "年度考核达标", align: "left" }],
  ["六、总结移交", { text: "第四年度末", align: "center" }, { text: "总结、资产清点、知识移交", align: "left" }, { text: "验收移交完成", align: "left" }],
], [1800, 2200, 3200, 1826]));
items.push(tgap());
items.push(H2("1.3  实施保障前提"));
items.push(p(["项目实施以采购人组织保障为前提：建议成立由农业农村局牵头的项目专班，明确网格员队伍与村组协管安排；我方在合同签订后7日内提交《实施组织方案》与《存量衔接方案》，双方确认后执行。"]));
items.push(H2("1.4  关键依赖事项"));
items.push(tbl(["依赖事项", "需求方", "计划时间", "影响"], [
  ["存量系统接口授权", { text: "采购人", align: "center" }, { text: "进场后10日内", align: "center" }, { text: "影响数据对接进度", align: "left" }],
  ["地块与备案底册数据", { text: "采购人", align: "center" }, { text: "进场后15日内", align: "center" }, { text: "影响建档与底图", align: "left" }],
  ["★参数澄清结论", { text: "采购人/代理机构", align: "center" }, { text: "开标前澄清", align: "center" }, { text: "影响装备选型与30日交付", align: "left" }],
  ["村组协调安排", { text: "采购人/乡镇", align: "center" }, { text: "建档启动前", align: "center" }, { text: "影响采集入户效率", align: "left" }],
], [2800, 2200, 1800, 2226]));
items.push(tgap());

items.push(H1("第二章  实施工作量估算"));
items.push(H2("2.1  估算基准"));
items.push(p(["工作量按项目实际规模测算：核心基地5000亩（约3.33平方公里，40—60个基础网格）、建档主体约1600户、服务期4年（2027—2030年度）、新购装备按采购清单并30日内交付。"]));
items.push(H2("2.2  软件开发工作量"));
items.push(tbl(["开发包", "内容", "工作量（人月，估）"], [
  ["管控应用开发", { text: "建档立卡、网格管理、校验引擎、驾驶舱、工单、报表", align: "left" }, { text: "18—22", align: "center" }],
  ["协同应用开发", { text: "企业协同、小程序扩展、社会化作业协同、执法协同", align: "left" }, { text: "8—10", align: "center" }],
  ["模型开发与深化", { text: "M6/M7新建算子、M1—M5/M8深化与接口化", align: "left" }, { text: "10—14", align: "center" }],
  ["数据工程", { text: "数据底座、字典、接入、校验规则实现", align: "left" }, { text: "8—10", align: "center" }],
  ["集成测试与部署", { text: "集成联调、测试、上线", align: "left" }, { text: "5—7", align: "center" }],
  ["小计", { text: "", align: "center" }, { text: "49—63", align: "center" }],
], [2600, 4600, 1826]));
items.push(tgap());
items.push(H2("2.3  数据服务工作量"));
items.push(tbl(["事项", "作业量基准", "工作量（估）"], [
  ["首轮建档采集", { text: "约1600户＋全部地块绑定", align: "left" }, { text: "80—110个采集组·工作日（3—4组×1—1.5个月）", align: "left" }],
  ["年度复核", { text: "约1600户/年×4年", align: "left" }, { text: "53—64组·日/年", align: "left" }],
  ["遥感服务", { text: "≥4期/年×4年", align: "left" }, { text: "含外业与内业解译", align: "left" }],
  ["上图入库", { text: "年度更新×4版底图", align: "left" }, { text: "每版10—15人·日", align: "left" }],
  ["报告服务", { text: "28种报告×4年", align: "left" }, { text: "常态化（数据分析组承担）", align: "left" }],
], [2400, 3200, 3426]));
items.push(tgap());
items.push(H2("2.4  装备实施工作量"));
items.push(p(["新购装备30日内完成到货验收、赋码、安装调试与接入（按采购清单数量组织实施）；存量装备赋码纳管约16台（套）需7—10人·日；年度运维按月巡检、季保养、年校准组织。"]));
items.push(H2("2.5  培训推广工作量"));
items.push(p(["年度培训≥4期×4年，覆盖管理、网格、企业、服务队伍与1600户宣传（村组宣讲＋短视频）；培训组织与材料编制计入实施团队职责。"]));
items.push(H2("2.6  运行维护工作量"));
items.push(p(["运维按“驻场轮值＋农忙加密”组织：软件运维、数据运维、装备运维岗位见第三部分人员配备计划；月巡检、半年演练、年度报告为固定动作。"]));
items.push(H2("2.7  年度工作量汇总"));
items.push(p(["按5000亩、约1600户规模，四个服务年度工作量汇总如下（人月为综合口径，含管理与支持摊销）："]));
items.push(tbl(["年度", "建设类工作", "数据服务类", "运维保障类", "合计（人月，估）"], [
  ["2027", { text: "平台建设＋装备交付＋首轮建档", align: "left" }, { text: "建档采集＋遥感4期＋底图v1", align: "left" }, { text: "运维启动＋首年培训4期", align: "left" }, { text: "70—85", align: "center" }],
  ["2028", { text: "模型深化迭代", align: "left" }, { text: "年度复核＋底图v2＋报告体系", align: "left" }, { text: "常态运维＋培训4期", align: "left" }, { text: "40—50", align: "center" }],
  ["2029", { text: "功能优化扩展", align: "left" }, { text: "年度复核＋底图v3＋报告体系", align: "left" }, { text: "常态运维＋培训4期", align: "left" }, { text: "38—48", align: "center" }],
  ["2030", { text: "总结提升", align: "left" }, { text: "年度复核＋底图v4＋四年总结", align: "left" }, { text: "运维收尾＋移交", align: "left" }, { text: "36—46", align: "center" }],
], [1000, 2900, 2800, 2200, 1126]));
items.push(tgap());
items.push(H2("2.8  关键岗位工时分布"));
items.push(tbl(["岗位", "2027", "2028", "2029", "2030", "主要投入期"], [
  ["项目经理", { text: "10", align: "center" }, { text: "9", align: "center" }, { text: "9", align: "center" }, { text: "9", align: "center" }, { text: "全程统筹", align: "left" }],
  ["技术负责人", { text: "9", align: "center" }, { text: "4", align: "center" }, { text: "3", align: "center" }, { text: "3", align: "center" }, { text: "首年建设期", align: "left" }],
  ["开发工程师", { text: "18", align: "center" }, { text: "6", align: "center" }, { text: "4", align: "center" }, { text: "3", align: "center" }, { text: "首年1—7月高峰", align: "left" }],
  ["GIS/数据工程师", { text: "12", align: "center" }, { text: "8", align: "center" }, { text: "8", align: "center" }, { text: "8", align: "center" }, { text: "建档与底图更新期", align: "left" }],
  ["采集协调员", { text: "10", align: "center" }, { text: "6", align: "center" }, { text: "6", align: "center" }, { text: "6", align: "center" }, { text: "首轮建档与年度复核", align: "left" }],
  ["装备工程师", { text: "8", align: "center" }, { text: "5", align: "center" }, { text: "5", align: "center" }, { text: "5", align: "center" }, { text: "交付期与农忙巡检", align: "left" }],
  ["数据分析工程师", { text: "8", align: "center" }, { text: "7", align: "center" }, { text: "7", align: "center" }, { text: "7", align: "center" }, { text: "农时报告高峰", align: "left" }],
  ["质量与安全员", { text: "5", align: "center" }, { text: "3", align: "center" }, { text: "3", align: "center" }, { text: "3", align: "center" }, { text: "测试验收节点", align: "left" }],
], [2200, 1100, 1100, 1100, 1100, 2426]));
items.push(tgap());
items.push(note("注：上表按5000亩基地、约1600户建档主体测算；如核实后的片区划分、户数分布与示意存在差异，按台账微调后报采购人确认，总量控制在上述区间。"));

module.exports = items;
