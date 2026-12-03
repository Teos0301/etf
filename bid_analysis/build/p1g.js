// 第一部分 总体方案 第二十一章~第二十三章
const { t, ph, H1, H2, H3, H4, p, pn, b, b2, note, caption, tbl, tgap } = require("./helpers");

const items = [];

items.push(H1("第二十一章  运行维护与服务方案"));
items.push(H2("21.1  运维服务范围"));
items.push(p(["服务期四年内提供本项目全部建设内容的运行维护：软件系统运维（管控应用、校验引擎、模型服务）、数据服务运维（采集、校验、更新、报表）、新增装备运维（巡检保养校准、流量费）、用户支持（咨询、培训、问题处置）。存量装备与存量平台运维按2025年项目的3年运维服务衔接执行，我方负责总体协同，避免多头运维。"]));
items.push(H2("21.2  运维组织"));
items.push(p(["设专职运维组：项目驻场负责人1名统筹，软件运维2名、数据运维2名、装备运维2名轮值（农忙季加密驻场），另设7×24小时值班电话与在线支持群。运维与实施共用第三部分人员计划，农闲季以远程支持为主。"]));
items.push(H2("21.3  运维流程"));
items.push(tbl(["流程", "内容", "时限要求"], [
  ["事件受理", { text: "电话/在线/工单三渠道受理", align: "left" }, { text: "按18.4分级响应", align: "left" }],
  ["故障处置", { text: "定位→修复→验证→通报", align: "left" }, { text: "紧急8小时内恢复", align: "left" }],
  ["需求变更", { text: "评估→审批→实施→发布", align: "left" }, { text: "常规变更≤10个工作日", align: "left" }],
  ["例行巡检", { text: "平台日巡检、装备月巡检、传感器年校准", align: "left" }, { text: "巡检单月度归档", align: "left" }],
  ["数据保障", { text: "备份验证、恢复演练", align: "left" }, { text: "每半年一次演练", align: "left" }],
], [1600, 4600, 2826]));
items.push(tgap());
items.push(H2("21.4  运维考核"));
items.push(p(["以运维月报（事件统计、可用性、数据完整率、装备在线率）接受采购人考核；年度出具运维年报，作为服务费支付与示范总结的支撑材料。"]));
items.push(H3("21.4.1  运维考核指标"));
items.push(tbl(["指标", "目标值", "统计来源"], [
  ["平台可用性", { text: "≥99.5%", align: "left" }, { text: "监控平台", align: "left" }],
  ["装备在线率", { text: "≥95%", align: "left" }, { text: "R11统计", align: "left" }],
  ["事件按时处置率", { text: "≥98%", align: "left" }, { text: "工单系统", align: "left" }],
  ["紧急故障恢复达标率", { text: "100%（8小时内）", align: "left" }, { text: "工单系统", align: "left" }],
  ["巡检执行率", { text: "100%", align: "left" }, { text: "电子巡检单", align: "left" }],
  ["数据恢复演练", { text: "每半年1次，达标", align: "left" }, { text: "演练记录", align: "left" }],
], [3200, 2800, 3026]));
items.push(H2("21.5  服务期满移交"));
items.push(p(["第四年度末启动移交：资产清点（全部装备与软件资产入资产管理系统）、资料移交（源代码、文档、模型资产）、账号与权限移交、三个月并行保障，确保平稳过渡。"]));

items.push(H1("第二十二章  风险分析与应对"));
items.push(H2("22.1  风险登记册"));
items.push(tbl(["编号", "风险", "概率", "影响", "等级", "应对措施", "责任"], [
  ["RK01", { text: "地块底图与实际种植偏差", align: "left" }, { text: "中", align: "center" }, { text: "高", align: "center" }, { text: "高", align: "center" }, { text: "春播后30日内遥感复核＋网格员核实更新底图", align: "left" }, { text: "数据组", align: "center" }],
  ["RK02", { text: "1600户采集配合度不足", align: "left" }, { text: "中", align: "center" }, { text: "中", align: "center" }, { text: "中", align: "center" }, { text: "村组宣讲＋小程序易用性优化＋网格员代办兜底", align: "left" }, { text: "采集协调", align: "center" }],
  ["RK03", { text: "★参数澄清滞后影响选型", align: "left" }, { text: "中", align: "center" }, { text: "高", align: "center" }, { text: "高", align: "center" }, { text: "中标即对接澄清＋备选机型同步测试，确保30日交付", align: "left" }, { text: "装备组", align: "center" }],
  ["RK04", { text: "M6/M7新建模型首季精度不足", align: "left" }, { text: "中", align: "center" }, { text: "中", align: "center" }, { text: "中", align: "center" }, { text: "首季人工核查兜底＋样本积累，第二季达承诺精度", align: "left" }, { text: "模型组", align: "center" }],
  ["RK05", { text: "存量接口授权滞后", align: "left" }, { text: "低", align: "center" }, { text: "高", align: "center" }, { text: "中", align: "center" }, { text: "进场7日内提交依赖清单，专班协调限期解决", align: "left" }, { text: "项目经理", align: "center" }],
  ["RK06", { text: "装备供货批次延迟", align: "left" }, { text: "低", align: "center" }, { text: "高", align: "center" }, { text: "中", align: "center" }, { text: "备货前置＋备选货源48小时启动（第十章预案）", align: "left" }, { text: "装备组", align: "center" }],
  ["RK07", { text: "极端天气压缩作业窗口", align: "left" }, { text: "中", align: "center" }, { text: "中", align: "center" }, { text: "中", align: "center" }, { text: "排产预留20%机动＋多窗口滚动补作业", align: "left" }, { text: "装备组", align: "center" }],
  ["RK08", { text: "农户个人信息保护风险", align: "left" }, { text: "低", align: "center" }, { text: "高", align: "center" }, { text: "中", align: "center" }, { text: "加密脱敏＋授权最小化＋审计留痕（第十六章）", align: "left" }, { text: "质量安全", align: "center" }],
  ["RK09", { text: "关键人员流动", align: "left" }, { text: "低", align: "center" }, { text: "中", align: "center" }, { text: "低", align: "center" }, { text: "AB角＋知识库沉淀＋变更提前15日报备", align: "left" }, { text: "项目经理", align: "center" }],
  ["RK10", { text: "网格员更替影响巡查", align: "left" }, { text: "中", align: "center" }, { text: "低", align: "center" }, { text: "低", align: "center" }, { text: "年度评估调整＋岗前培训＋考核挂钩", align: "left" }, { text: "数据组", align: "center" }],
  ["RK11", { text: "网络中断影响数据回传", align: "left" }, { text: "低", align: "center" }, { text: "中", align: "center" }, { text: "低", align: "center" }, { text: "断链补传机制＋流量双通道保障", align: "left" }, { text: "运维组", align: "center" }],
  ["RK12", { text: "四年运维成本波动", align: "left" }, { text: "低", align: "center" }, { text: "中", align: "center" }, { text: "低", align: "center" }, { text: "合同价包干＋成本月度复盘", align: "left" }, { text: "项目经理", align: "center" }],
], [800, 2300, 700, 700, 700, 3300, 1226]));
items.push(tgap());
items.push(H2("22.2  风险管理机制"));
items.push(p(["建立风险台账，每月例会评估更新，重大风险24小时内上报采购人并提出处置建议；年度结合示范总结复盘风险处置成效。"]));

items.push(H1("第二十三章  项目亮点与创新点"));
items.push(H2("23.1  存量深化，投资集约"));
items.push(p(["充分衔接2025年种业信息管理服务大数据平台升级项目成果（国产化环境、监测系统、备案系统、遥感系统、产加销调度、小程序、五情监测站），本项目资金集中投向三码关联、双向校验、作业装备与管控机制等真实增量，避免重复建设，投资效益最大化。"]));
items.push(H2("23.2  三码关联＋双向校验的管控闭环"));
items.push(p(["以三码关联为钥匙、以R01—R18规则库为尺子，把“人、地、机、数”纳入一套可校验、可考核的闭环体系，从根本上解决主体多、地块散、数据乱的县域制种管理难题。"]));
items.push(H2("23.3  八类模型全谱系落地"));
items.push(p(["八类智能模型覆盖“长势—植保—灾害—生育期—产量品质—去雄去杂—密度—产加销”全链条，其中新建的去雄去杂监管与密度测算模型直击制种质量管理痛点，属县域制种数字化的先导性实践。"]));
items.push(H2("23.4  一网四年滚动示范"));
items.push(p(["按四个制种年度滚动实施、滚动考核、滚动移交，每年形成年度示范报告与可量化成效数据（覆盖5000亩、服务1600户），为玉米制种大县提供可复制、可推广的数字化管控样板。"]));
items.push(H2("23.5  农户零门槛参与"));
items.push(p(["依托已上线的“我来办”小程序扩展管控入口，1600户农户无需安装新应用、零学习成本参与建档确认、校验反馈与地块报告查询，真正把数字化服务送到田间地头。"]));
items.push(H2("23.6  示范成效量化指标"));
items.push(tbl(["成效维度", "量化指标", "四年目标"], [
  ["覆盖规模", { text: "一张网管控面积／建档主体", align: "left" }, { text: "5000亩全覆盖／1600户全建档", align: "left" }],
  ["数据质量", { text: "建档准确率／疑点整改率", align: "left" }, { text: "≥99%／100%", align: "left" }],
  ["作业效率", { text: "全域巡田周期／预警响应", align: "left" }, { text: "≤3天／≤24小时", align: "left" }],
  ["节本增效", { text: "人工巡查工作量下降／防治时效提升", align: "left" }, { text: "≥50%／关键期处置≤24小时", align: "left" }],
  ["服务触达", { text: "农户自助使用率／满意度", align: "left" }, { text: "≥70%／≥90%", align: "left" }],
  ["示范输出", { text: "观摩活动／经验手册", align: "left" }, { text: "累计≥6次／手册1套", align: "left" }],
], [1600, 3800, 3626]));

module.exports = items;
