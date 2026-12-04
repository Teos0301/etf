// 第四部分 技术运行服务方案 第十六章~第十八章
const { t, ph, H1, H2, H3, H4, p, pn, b, b2, note, caption, tbl, tgap } = require("./helpers");

const items = [];

items.push(H1("第十六章  双向校验运行服务"));
items.push(H2("16.1  校验规则运行维护"));
items.push(p(["校验规则库（R01—R18）全年运行并由数据与模型服务组维护：规则配置（阈值、放行策略、对象范围）变更走审批留痕；新增规则按变更流程上线（提案—评估—测试—灰度—启用）；每季度输出规则运行分析（各规则触发量、误报率、疑点分布），作为调优依据。"]));
items.push(H2("16.2  疑点督办机制"));
items.push(tbl(["环节", "责任", "时限"], [
  ["疑点生成", { text: "校验引擎自动生成工单，明确对象码与规则编号", align: "left" }, { text: "实时", align: "center" }],
  ["派发", { text: "系统派发至网格员/采集人，同步提醒片区负责人", align: "left" }, { text: "24小时内", align: "center" }],
  ["自查处置", { text: "网格员现场核实、修正或说明", align: "left" }, { text: "5个工作日", align: "center" }],
  ["复核", { text: "片区负责人复核处置结果", align: "left" }, { text: "3个工作日", align: "center" }],
  ["裁定", { text: "重大疑点提交采购人专班裁定", align: "left" }, { text: "按联席会节奏", align: "center" }],
  ["销号归档", { text: "验证通过销号，处置记录归档", align: "left" }, { text: "即时", align: "center" }],
], [1600, 5000, 2426]));
items.push(tgap());
items.push(H2("16.3  阈值调优服务"));
items.push(p(["每年结合上一个生产季运行数据完成一轮阈值调优：以“误报率≤5%、漏报倾向最小”为目标，重点校准R04/R05面积偏差阈值、R06遥感核查参数、R11/R12设备数据规则；调优方案经采购人确认后灰度启用；调优前后对比数据记入年度校验质量报告。"]));
items.push(H3("16.3.1  年度调优计划"));
items.push(tbl(["时点", "调优内容", "依据"], [
  ["每年1—2月", { text: "上年疑点复盘、规则触发分析", align: "left" }, { text: "校验月报汇总", align: "left" }],
  ["春播前（3月）", { text: "R04/R05/R17备案与面积规则校准", align: "left" }, { text: "春播申报特点", align: "left" }],
  ["生产季中（6—8月）", { text: "R11/R12设备规则微调（热修复）", align: "left" }, { text: "实时触发数据", align: "left" }],
  ["收获后（11月）", { text: "R15/R16产量收购规则校准", align: "left" }, { text: "收购实况", align: "left" }],
], [2000, 4200, 2826]));
items.push(tgap());
items.push(H2("16.4  校验月报与年度报告"));
items.push(p(["按28种报告体系按期交付《双向校验月报》（R10编号）与《疑点整改台账》（R11编号）、《备案面积核查报告》（R12，农时）、《年度校验质量报告》（R13）。月报包含规则触发统计、疑点闭环率、平均整改时长、典型问题与建议；年度报告汇总四年趋势，作为示范成效支撑材料。"]));
items.push(H3("16.4.1  月报要素清单"));
items.push(tbl(["要素", "内容"], [
  ["触发统计", { text: "各规则触发次数、级别分布（预警/疑点）", align: "left" }],
  ["闭环统计", { text: "疑点整改率、平均整改时长、超期清单", align: "left" }],
  ["典型问题", { text: "典型疑点案例与处置过程", align: "left" }],
  ["趋势分析", { text: "与上月/上年同期对比", align: "left" }],
  ["改进建议", { text: "规则、流程、培训方面的建议", align: "left" }],
], [2000, 7026]));
items.push(tgap());

items.push(H1("第十七章  八类模型运行服务"));
items.push(H2("17.1  模型运行监控"));
items.push(tbl(["监控项", "内容", "频次"], [
  ["调用监控", { text: "M1—M8模型服务调用量、成功率、响应时长", align: "left" }, { text: "实时＋月度汇总", align: "center" }],
  ["输出检查", { text: "产品输出完整性（空间覆盖5000亩、1600户口径正确）", align: "left" }, { text: "每次输出", align: "center" }],
  ["精度抽检", { text: "与地面巡查/实测样本比对抽检", align: "left" }, { text: "农时每月", align: "center" }],
  ["异常处置", { text: "调用失败、输出异常即时处置与回退", align: "left" }, { text: "即时", align: "center" }],
], [1800, 4800, 2426]));
items.push(tgap());
items.push(H2("17.2  模型产品输出运行"));
items.push(p(["八类模型产品按农时节律常态输出，产品经数据服务组解读后按对象推送（驾驶舱/网格/企业/农户）："]));
items.push(tbl(["模型", "产品", "输出频率", "推送对象"], [
  ["M1 长势", { text: "长势等级图＋户级简报", align: "left" }, { text: "生长期每旬", align: "center" }, { text: "管理/网格/农户", align: "left" }],
  ["M2 病虫害", { text: "发生等级与防治处方", align: "left" }, { text: "按测报触发", align: "center" }, { text: "管理/网格/农户", align: "left" }],
  ["M3 灾害", { text: "网格化灾害预警", align: "left" }, { text: "实时触发", align: "center" }, { text: "管理/网格/农户", align: "left" }],
  ["M4 生育期", { text: "进程表＋农事窗口预报", align: "left" }, { text: "每周更新", align: "center" }, { text: "管理/企业", align: "left" }],
  ["M5 产量品质", { text: "地块级预测报告", align: "left" }, { text: "关键期两轮", align: "center" }, { text: "管理/企业", align: "left" }],
  ["M6 去雄", { text: "去雄进度图＋疑点清单", align: "left" }, { text: "去雄期≥2轮", align: "center" }, { text: "管理/网格", align: "left" }],
  ["M7 密度", { text: "密度图＋缺苗告警", align: "left" }, { text: "苗期两轮", align: "center" }, { text: "管理/网格/农户", align: "left" }],
  ["M8 产加销", { text: "调度报表", align: "left" }, { text: "收获季每旬", align: "center" }, { text: "管理/企业", align: "left" }],
], [1400, 3000, 2200, 2426]));
items.push(tgap());
items.push(H2("17.3  模型精度管理与年度复训"));
items.push(p(["执行“季度抽检、年度回评、年度复训”三级精度管理：季度按模型抽检样本地面临核；生产季结束后组织年度精度回评（与实测产量、人工核查结果回归比对），形成《模型年度评估报告》；据此完成年度复训与参数修订——M6去雄识别与M7密度测算两个新建算子在2028年生产季达到承诺精度（疑点召回率≥85%、密度相对误差≤8%），此后逐年优化；复训样本库逐年扩充并随知识资产移交。"]));
items.push(H2("17.4  模型版本管理"));
items.push(p(["模型版本变更全流程留痕（版本号、变更内容、评估数据、启用日期），重大版本先灰度（1—2个网格）再全量；历史版本可回退；版本台账随年度移交。四年服务期内模型持续优化升级不另收费。"]));
items.push(H3("17.4.1  年度模型运行动作"));
items.push(tbl(["时点", "动作", "输出"], [
  ["3—4月", { text: "复训样本整理、春播相关参数更新", align: "left" }, { text: "复训计划", align: "left" }],
  ["5—6月", { text: "苗期模型上线检核（M1/M7）", align: "left" }, { text: "检核记录", align: "left" }],
  ["7—8月", { text: "去雄期专项运行（M4/M6）＋样本补充", align: "left" }, { text: "专项报告", align: "left" }],
  ["9—10月", { text: "收获期运行（M5/M8）＋精度回评", align: "left" }, { text: "年度评估报告", align: "left" }],
  ["11—12月", { text: "年度复训与版本发布", align: "left" }, { text: "新版本发布记录", align: "left" }],
], [1400, 4800, 2826]));
items.push(tgap());

items.push(H1("第十八章  花期相遇与制种专项模型服务"));
items.push(H2("18.1  专项定位"));
items.push(p(["玉米制种产量的核心是父母本花期良好相遇。本项目在M4全生育期动态模拟基础上，将“父母本花期相遇预报与调控建议”列为制种专项模型服务，围绕抽雄—授粉—去雄关键窗口提供全流程技术支撑，这是本项目区别于一般大田数字化项目的特色服务。"]));
items.push(H2("18.2  花期相遇预报服务"));
items.push(tbl(["服务项", "内容", "时间", "对象"], [
  ["错期播种建议", { text: "基于积温模拟给出父母本播期错期方案", align: "left" }, { text: "春播前", align: "center" }, { text: "管理/企业", align: "left" }],
  ["花期进程跟踪", { text: "按网格跟踪父母本发育进程，预测抽雄/吐丝期", align: "left" }, { text: "生长期每周", align: "center" }, { text: "管理/企业/网格", align: "left" }],
  ["相遇偏差预警", { text: "父母本花期错位风险网格化预警", align: "left" }, { text: "穗期起", align: "center" }, { text: "管理/网格", align: "left" }],
  ["调控措施建议", { text: "错位情形下的调控措施（偏水偏肥、超前抽雄等）建议清单", align: "left" }, { text: "预警触发", align: "center" }, { text: "管理/企业/网格", align: "left" }],
  ["授粉期保障提醒", { text: "授粉关键窗口与人工辅助授粉建议", align: "left" }, { text: "授粉期", align: "center" }, { text: "网格/农户", align: "left" }],
], [2000, 4000, 1600, 1426]));
items.push(tgap());
items.push(H2("18.3  去雄窗口与去雄监管联动"));
items.push(p(["花期预报与去雄监管形成闭环：M4输出去雄窗口预报→无人机按窗口获取高分影像→M6识别去雄进度与遗漏→疑点工单派发网格员核查→处置结果回流。去雄期专项服务不少于2轮全域核查，产出《去雄去杂专项核查报告》（R19），为种子质量监管与收购定价提供依据。"]));
items.push(H2("18.4  产量预测与收购校验"));
items.push(p(["收获期以M5产量预测为基础，结合企业收购填报（我来报）与M8调度分析，开展“预测—实收”校验：地块级相对误差≤10%、区域汇总口径差异率≤5%；校验结果用于下一年度模型参数修订，并支撑产加销调度与制种大县建设成效统计。"]));
items.push(H2("18.5  专项服务成效目标"));
items.push(tbl(["指标", "目标值"], [
  ["花期预报误差", { text: "关键生育期≤±3天", align: "left" }],
  ["相遇偏差预警覆盖", { text: "涉及网格100%触达", align: "left" }],
  ["去雄核查轮次", { text: "去雄期全域≥2轮", align: "left" }],
  ["产量预测精度", { text: "地块级误差≤10%", align: "left" }],
  ["专项报告", { text: "花期预报周报＋去雄核查报告＋收获校验报告", align: "left" }],
], [3200, 5826]));
items.push(tgap());
items.push(H3("18.5.1  花期专项运行日历（年度）"));
items.push(tbl(["时段", "专项动作", "输出"], [
  ["3—4月", { text: "错期播种建议发布、父母本配置台账核对", align: "left" }, { text: "错期方案", align: "left" }],
  ["5—6月", { text: "花期进程周报启动、长势与生育期跟踪", align: "left" }, { text: "周报", align: "left" }],
  ["7月上旬", { text: "相遇偏差预警与调控建议、去雄窗口预报", align: "left" }, { text: "预警与预报", align: "left" }],
  ["7—8月", { text: "去雄核查两轮、授粉期保障提醒", align: "left" }, { text: "核查报告", align: "left" }],
  ["9—10月", { text: "产量校验、结实率关联分析", align: "left" }, { text: "校验报告", align: "left" }],
  ["11—12月", { text: "专项模型参数修订、下年错期模型优化", align: "left" }, { text: "参数修订记录", align: "left" }],
], [1400, 4800, 2826]));
items.push(tgap());

module.exports = items;
