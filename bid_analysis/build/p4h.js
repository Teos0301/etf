// 第四部分 技术运行服务方案 第二十三章~第二十六章
const { t, ph, H1, H2, H3, H4, p, pn, b, b2, note, caption, tbl, tgap } = require("./helpers");

const items = [];

items.push(H1("第二十三章  运行服务质量考核"));
items.push(H2("23.1  考核指标体系"));
items.push(p(["运行服务按“可用性、及时性、质量性、用户感知”四维设置年度考核指标，全部可测量、可核查："]));
items.push(tbl(["维度", "指标", "目标值", "核验方式"], [
  ["可用性", { text: "平台可用率", align: "left" }, { text: "≥99.5%", align: "left" }, { text: "监控平台", align: "left" }],
  ["可用性", { text: "装备在线率", align: "left" }, { text: "≥95%", align: "left" }, { text: "R11统计", align: "left" }],
  ["可用性", { text: "监测数据完整率", align: "left" }, { text: "≥95%", align: "left" }, { text: "平台统计", align: "left" }],
  ["及时性", { text: "紧急故障恢复达标率", align: "left" }, { text: "100%（8小时内）", align: "left" }, { text: "工单系统", align: "left" }],
  ["及时性", { text: "报告按期交付率", align: "left" }, { text: "100%", align: "left" }, { text: "交付台账", align: "left" }],
  ["质量性", { text: "疑点整改率", align: "left" }, { text: "100%", align: "left" }, { text: "校验月报", align: "left" }],
  ["质量性", { text: "备份与演练达标", align: "left" }, { text: "备份成功率100%、演练达标", align: "left" }, { text: "演练记录", align: "left" }],
  ["质量性", { text: "预警处置闭环率", align: "left" }, { text: "≥95%", align: "left" }, { text: "工单系统", align: "left" }],
  ["用户感知", { text: "咨询限时办结率", align: "left" }, { text: "≥98%", align: "left" }, { text: "服务台账", align: "left" }],
  ["用户感知", { text: "农户满意度", align: "left" }, { text: "≥90%", align: "left" }, { text: "年度抽样调查", align: "left" }],
], [1400, 3000, 2800, 1826]));
items.push(tgap());
items.push(H2("23.2  考核组织"));
items.push(p(["采购人按年度组织考核，我方提交《年度运行服务自评报告》与佐证材料（SLA统计、工单台账、报告汇编、演练记录、满意度调查）；月度运行月报作为过程考核依据；考核结果与服务费支付挂钩。"]));
items.push(H2("23.3  整改闭环"));
items.push(p(["考核不达标项按“确认—方案—实施—验证—复盘”五步闭环：3个工作日内书面确认，7个工作日内提交整改方案，整改一般不超过1个月，完成后5个工作日内提请复核，年度复盘会统一分析归档。连续两月SLA未达标的运行项，由运行负责人牵头专项治理并向采购人专题汇报。"]));
items.push(H3("23.3.1  考核评分与应用"));
items.push(tbl(["考核结果", "评分口径", "应用"], [
  ["优秀（≥95分）", { text: "SLA全部达标且满意度≥95%", align: "left" }, { text: "全额支付＋年度评优通报", align: "left" }],
  ["合格（85—95分）", { text: "SLA基本达标、无重大问题", align: "left" }, { text: "按合同支付、限期改进", align: "left" }],
  ["基本合格（75—85分）", { text: "部分指标未达标", align: "left" }, { text: "按合同约定扣减并专项整改", align: "left" }],
  ["不合格（<75分）", { text: "多项指标未达标或重大事故", align: "left" }, { text: "按合同约定处理并报采购人决策", align: "left" }],
], [2200, 3600, 3226]));
items.push(tgap());

items.push(H1("第二十四章  运行服务成效与效益"));
items.push(H2("24.1  运行成效指标"));
items.push(p(["运行服务四年累计成效按以下指标呈现，逐年纳入年度示范成效报告："]));
items.push(tbl(["成效维度", "指标", "四年目标"], [
  ["覆盖服务", { text: "5000亩一张网持续运行／1600户建档持续更新", align: "left" }, { text: "四年不间断、版本v1—v4", align: "left" }],
  ["稳定运行", { text: "平台可用率／装备在线率", align: "left" }, { text: "年度≥99.5%／≥95%", align: "left" }],
  ["数据资产", { text: "监测序列、底图版本、报告汇编", align: "left" }, { text: "四年完整归集并逐年移交", align: "left" }],
  ["作业效率", { text: "全域巡田周期／预警响应", align: "left" }, { text: "≤3天／≤24小时", align: "left" }],
  ["节本增效", { text: "人工巡查工作量下降／病虫害提前发现", align: "left" }, { text: "≥50%／提前7—10天", align: "left" }],
  ["产量效益", { text: "花期相遇保障与精准管理支撑产量提升", align: "left" }, { text: "按年度实测评估（参考区间15%—25%，以实测为准）", align: "left" }],
  ["用户服务", { text: "农户自助使用率／满意度", align: "left" }, { text: "≥70%／≥90%", align: "left" }],
  ["示范输出", { text: "观摩活动／经验手册", align: "left" }, { text: "累计≥6次／1套", align: "left" }],
], [1600, 3800, 3626]));
items.push(tgap());
items.push(note("注：产量提升等经济效益指标受气候、市场等多因素影响，以年度实测数据为准，运行服务承诺保障的是“数据完整、预警及时、处置闭环”等过程成效，为效益测算提供可靠依据。"));
items.push(H2("24.2  示范成效呈现"));
items.push(p(["每年度形成示范成效材料包：年度成效报告（R26）、示范观摩材料、可量化成效数据看板、影像记录；四年汇总形成项目示范总结，支撑制种大县建设考核与经验推广。"]));
items.push(H3("24.2.1  成效数据看板指标"));
items.push(tbl(["看板板块", "指标", "更新频率"], [
  ["运行稳定", { text: "可用率、在线率、数据完整率、故障统计", align: "left" }, { text: "每日", align: "center" }],
  ["服务规模", { text: "覆盖亩数、建档户数、活跃用户、产品推送量", align: "left" }, { text: "每月", align: "center" }],
  ["管控成效", { text: "校验疑点与整改、预警处置闭环、去雄核查轮次", align: "left" }, { text: "每月", align: "center" }],
  ["农时保障", { text: "巡田覆盖周期、作业完成率、花期预报准确度", align: "left" }, { text: "农时", align: "center" }],
  ["用户感知", { text: "自助使用率、满意度、反馈办结率", align: "left" }, { text: "年度", align: "center" }],
], [2000, 4800, 2226]));
items.push(tgap());
items.push(H2("24.3  效益测算依据"));
items.push(p(["运行积累的完整数据资产（面积核查、产量校验、预警处置记录）为制种大县奖励资金核验、产加销调度、保险与信贷等提供可信数据依据——这是运行服务在“管得好”之外带来的治理效益，纳入示范总结予以呈现。"]));

items.push(H1("第二十五章  服务承诺"));
items.push(H2("25.1  总体承诺"));
items.push(b([t("承诺按本方案足额配置运行服务力量，服务期四年不因成本原因降标；")]));
items.push(b([t("承诺平台软件与八类模型在服务期内持续迭代升级，不另收费；")]));
items.push(b([t("承诺7×24小时响应，紧急故障30分钟响应、8小时内恢复；")]));
items.push(b([t("承诺新购装备按合同承担质保责任，存量装备运维协同到位、不推诿；")]));
items.push(b([t("承诺数据资产完整移交，发生数据安全事件无条件担责处置；")]));
items.push(b([t("承诺遵守政府采购与廉洁从业规定，涉及农户信息严格遵守个人信息保护相关法规。")]));
items.push(H2("25.2  违约与补偿"));
items.push(tbl(["情形", "补偿/处置承诺"], [
  ["SLA连续两月未达标", { text: "专项治理并向采购人书面说明，接受考核扣分", align: "left" }],
  ["紧急故障超时恢复", { text: "24小时内提交专题报告与预防措施", align: "left" }],
  ["数据丢失（我方责任）", { text: "全力恢复并承担相应责任，完善备份机制", align: "left" }],
  ["人员擅离造成服务空档", { text: "立即补位并接受考核处理", align: "left" }],
], [2800, 6226]));
items.push(tgap());
items.push(H2("25.3  承诺兑现核查"));
items.push(p(["全部承诺转化为SLA指标与考核台账，按月实测、按年核查；承诺兑现情况在运行月报中设“承诺兑现”专栏明示，接受采购人监督。"]));

items.push(H1("第二十六章  2027年度运行服务计划"));
items.push(H2("26.1  年度运行主题"));
items.push(p(["2027年度运行主题为“建稳用顺”：配合建设期收尾，实现平台稳定运行、装备全面在管、1600户建档全量、校验与模型服务首年闭环。"]));
items.push(H2("26.2  逐月运行日历"));
items.push(tbl(["月份", "运行重点", "关键动作"], [
  ["1—2月", { text: "运行体系启动", align: "left" }, { text: "制度与SOP发布、值班表建立、存量装备赋码纳管", align: "left" }],
  ["3月", { text: "装备交付保障", align: "left" }, { text: "新购装备接入、平台上线保障、培训第1期", align: "left" }],
  ["4月", { text: "春播保障", align: "left" }, { text: "建档采集支持、底册准备、传感器年校准", align: "left" }],
  ["5月", { text: "建档攻坚＋底图v1", align: "left" }, { text: "采集运行保障、遥感第一期、底图更新", align: "left" }],
  ["6月", { text: "平台试运行保障", align: "left" }, { text: "监控告警调优、校验引擎值守、培训第2期", align: "left" }],
  ["7月", { text: "建档收官＋苗期服务", align: "left" }, { text: "台账发布、M7密度测算保障、巡田常态", align: "left" }],
  ["8月", { text: "去雄期最高保障", align: "left" }, { text: "M4/M6输出保障、无人机加密巡田、演练", align: "left" }],
  ["9月", { text: "收获期保障", align: "left" }, { text: "M5/M8服务、我来报通道保障、遥感第四期", align: "left" }],
  ["10月", { text: "年度复核准备", align: "left" }, { text: "数据治理复盘、模型精度回评、培训第4期", align: "left" }],
  ["11—12月", { text: "年度收口", align: "left" }, { text: "首年考核配合、归档移交、次年运行计划", align: "left" }],
], [1300, 2600, 5126]));
items.push(tgap());
items.push(H2("26.3  年度运行保障资源"));
items.push(p(["本年度运行投入与建设期统筹（详见第三部分工作量估算），运行岗位按第三章配置，装备运维与数据服务在农忙季加密；年度运行成本已包含在投标报价内，不向采购人另行主张。"]));
items.push(H3("26.3.1  2027年度运行例会与交付节奏"));
items.push(tbl(["节奏", "事项", "输出"], [
  ["每日", { text: "运行晨检、备份确认", align: "left" }, { text: "电子巡检单", align: "left" }],
  ["每周", { text: "运行周会、工单复盘", align: "left" }, { text: "周报要点", align: "left" }],
  ["每月5日前", { text: "运行月报＋联席会", align: "left" }, { text: "运行月报、SLA统计", align: "left" }],
  ["每季度", { text: "季度分析会、安全自查", align: "left" }, { text: "季度简报", align: "left" }],
  ["农时节点", { text: "专项保障启动/收尾报告", align: "left" }, { text: "专项报告", align: "left" }],
  ["12月", { text: "年度自评报告与佐证材料", align: "left" }, { text: "考核材料包", align: "left" }],
], [1600, 4400, 3026]));
items.push(tgap());

module.exports = items;
