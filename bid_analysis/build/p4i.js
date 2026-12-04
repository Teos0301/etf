// 第四部分 技术运行服务方案 第二十七章~第三十章
const { t, ph, H1, H2, H3, H4, p, pn, b, b2, note, caption, tbl, tgap } = require("./helpers");

const items = [];

items.push(H1("第二十七章  2028年度运行服务计划"));
items.push(H2("27.1  年度运行主题"));
items.push(p(["2028年度运行主题为“深化提效”：模型精度全面达标、服务产品化、自动化率提升，运行从“保运行”转向“出成效”。"]));
items.push(H2("27.2  逐月运行日历"));
items.push(tbl(["月份", "运行重点", "关键动作"], [
  ["1月", { text: "考核整改落实", align: "left" }, { text: "上年度问题闭环、运行制度修订", align: "left" }],
  ["2月", { text: "复核准备", align: "left" }, { text: "复核计划与任务单、培训第1期筹备", align: "left" }],
  ["3月", { text: "年度复核启动", align: "left" }, { text: "1600户复核、规则阈值调优", align: "left" }],
  ["4月", { text: "春播保障", align: "left" }, { text: "备案比对、遥感第一期、装备年检启动", align: "left" }],
  ["5月", { text: "底图v2发布", align: "left" }, { text: "底图更新、监测全量回传核查", align: "left" }],
  ["6月", { text: "苗期服务", align: "left" }, { text: "M7密度测算、培训第2期、模型复训样本采集", align: "left" }],
  ["7—8月", { text: "穗期与去雄保障", align: "left" }, { text: "M2/M3高频输出、M6专项、去雄期最高保障", align: "left" }],
  ["9月", { text: "收获期保障", align: "left" }, { text: "M5/M8服务、企业填报保障", align: "left" }],
  ["10月", { text: "回评与优化", align: "left" }, { text: "模型年度回评（M6/M7达承诺精度）、报表自动化优化", align: "left" }],
  ["11—12月", { text: "年度收口", align: "left" }, { text: "年度考核、归档移交（含样本库v1）、次年计划", align: "left" }],
], [1300, 2600, 5126]));
items.push(tgap());
items.push(H2("27.3  年度运行改进重点"));
items.push(p(["农户自助使用率提升至≥60%；报表自动化率≥90%；校验误报率≤5%；装备备件库存结构按首年消耗数据优化。"]));
items.push(H3("27.3.1  2028年度改进清单"));
items.push(tbl(["改进项", "现状基线（2027）", "年度目标", "责任组"], [
  ["农户自助使用率", { text: "首年推广期", align: "left" }, { text: "≥60%", align: "left" }, { text: "用户支持组", align: "left" }],
  ["报表自动化率", { text: "模板化起步", align: "left" }, { text: "≥90%", align: "left" }, { text: "数据与模型服务组", align: "left" }],
  ["校验误报率", { text: "首轮运行", align: "left" }, { text: "≤5%", align: "left" }, { text: "数据与模型服务组", align: "left" }],
  ["模型精度（M6/M7）", { text: "首轮训练", align: "left" }, { text: "达承诺精度", align: "left" }, { text: "数据与模型服务组", align: "left" }],
  ["备件周转", { text: "初版库存", align: "left" }, { text: "按消耗结构优化", align: "left" }, { text: "装备运维组", align: "left" }],
], [2400, 2400, 2400, 1826]));
items.push(tgap());

items.push(H1("第二十八章  2029年度运行服务计划"));
items.push(H2("28.1  年度运行主题"));
items.push(p(["2029年度运行主题为“示范输出”：运行成效对外呈现，示范观摩与经验输出，支撑制种大县建设成效展示。"]));
items.push(H2("28.2  逐月运行日历"));
items.push(tbl(["月份", "运行重点", "关键动作"], [
  ["1月", { text: "考核整改与示范筹备", align: "left" }, { text: "示范点选定（2—3个网格）、方案编制", align: "left" }],
  ["2—3月", { text: "复核与示范建设", align: "left" }, { text: "年度复核、示范点能力强化", align: "left" }],
  ["4月", { text: "春播保障", align: "left" }, { text: "遥感第一期、村组宣讲首轮、花期错期建议发布", align: "left" }],
  ["5月", { text: "底图v3发布", align: "left" }, { text: "底图更新、示范点模型产品强化", align: "left" }],
  ["6—8月", { text: "生长期与去雄保障", align: "left" }, { text: "花期相遇预报周报、示范观摩活动（配合采购人）、M6专项", align: "left" }],
  ["9月", { text: "收获保障", align: "left" }, { text: "M5/M8服务、第二批观摩", align: "left" }],
  ["10月", { text: "经验沉淀", align: "left" }, { text: "示范经验手册v1、模型年度回评", align: "left" }],
  ["11—12月", { text: "年度收口", align: "left" }, { text: "年度考核、归档、移交方案初拟、跟岗陪练启动", align: "left" }],
], [1300, 2600, 5126]));
items.push(tgap());
items.push(H2("28.3  年度运行改进重点"));
items.push(p(["农户自助使用率≥70%；预警处置闭环率≥95%；示范观摩≥2次；经验手册成稿；跟岗陪练≥2人月。"]));
items.push(H3("28.3.1  示范输出安排"));
items.push(tbl(["输出项", "内容", "时间"], [
  ["示范点建设", { text: "2—3个网格装备联动、模型产品、到户服务综合示范", align: "left" }, { text: "上半年", align: "center" }],
  ["观摩活动", { text: "配合采购人组织现场观摩≥2次（含讲解、看板、实地）", align: "left" }, { text: "7—9月", align: "center" }],
  ["经验手册", { text: "运行经验、成效数据、可复制做法汇编", align: "left" }, { text: "10月成稿", align: "center" }],
  ["对外材料", { text: "成效数据看板、影像集、汇报材料", align: "left" }, { text: "随观摩", align: "center" }],
], [1800, 5000, 2226]));
items.push(tgap());

items.push(H1("第二十九章  2030年度运行服务计划与移交"));
items.push(H2("29.1  年度运行主题"));
items.push(p(["2030年度运行主题为“收官移交”：四年成效总结、资产与知识全面移交、采购人自主运营能力建成、并行保障平稳过渡。"]));
items.push(H2("29.2  逐月运行日历"));
items.push(tbl(["月份", "运行重点", "关键动作"], [
  ["1月", { text: "移交方案编制", align: "left" }, { text: "移交范围、清单、时间表确认", align: "left" }],
  ["2—3月", { text: "年度复核与资产清点", align: "left" }, { text: "复核启动、装备与数据资产清点整理", align: "left" }],
  ["4月", { text: "春播保障", align: "left" }, { text: "遥感第一期、培训第1期、花期错期建议", align: "left" }],
  ["5月", { text: "底图v4发布", align: "left" }, { text: "第四版底图、跟岗陪练第一轮", align: "left" }],
  ["6—8月", { text: "生长期与去雄保障", align: "left" }, { text: "常态服务收官、跟岗陪练第二轮、成效数据汇总", align: "left" }],
  ["9月", { text: "收获服务收官", align: "left" }, { text: "M5/M8服务、移交预演", align: "left" }],
  ["10月", { text: "四年总结", align: "left" }, { text: "示范总结报告编制、成效看板定型", align: "left" }],
  ["11月", { text: "验收移交", align: "left" }, { text: "资产/文档/模型/账号移交、清单签认、并行保障启动", align: "left" }],
  ["12月", { text: "终验与闭环", align: "left" }, { text: "项目终验、三个月并行保障排班", align: "left" }],
], [1300, 2600, 5126]));
items.push(tgap());
items.push(H2("29.3  移交清单与并行保障"));
items.push(tbl(["移交类别", "内容"], [
  ["软件资产", { text: "全部源代码、部署与接口文档、版本库", align: "left" }],
  ["数据资产", { text: "四版底图、年度归档集、监测序列、分析产品库", align: "left" }],
  ["装备资产", { text: "装备台账、维保与维修履历、随机资料、备件库存", align: "left" }],
  ["模型资产", { text: "八类模型、样本库、训练配置、评估报告", align: "left" }],
  ["知识资产", { text: "SOP两手册、制度包、培训教材、示范经验手册", align: "left" }],
  ["运行资产", { text: "账号权限、运维手册、供应商联系册、SLA台账", align: "left" }],
], [2000, 7026]));
items.push(tgap());
items.push(p(["移交后提供三个月并行保障：电话与远程支持每日在岗、每月现场一次，协助完成首个自主运行节点；保障期结束出具《并行保障总结》，项目服务闭环。"]));
items.push(H3("29.3.1  移交里程碑"));
items.push(tbl(["里程碑", "时间", "签认"], [
  ["移交方案确认", { text: "1月底", align: "center" }, { text: "采购人专班确认", align: "left" }],
  ["资产清点完成", { text: "3月底", align: "center" }, { text: "清点表双方签字", align: "left" }],
  ["移交预演", { text: "9月", align: "center" }, { text: "预演问题清单", align: "left" }],
  ["正式移交", { text: "11月", align: "center" }, { text: "移交清单签认", align: "left" }],
  ["并行保障结束", { text: "次年2月", align: "center" }, { text: "并行保障总结", align: "left" }],
], [2200, 1800, 5026]));
items.push(tgap());

items.push(H1("第三十章  运行服务风险与持续改进"));
items.push(H2("30.1  运行服务风险台账"));
items.push(tbl(["编号", "风险", "影响", "应对措施"], [
  ["YK01", { text: "关键农时装备群失效", align: "left" }, { text: "监测与作业断档", align: "left" }, { text: "备件前置＋原厂快速响应＋人工兜底（第十四章、二十二章）", align: "left" }],
  ["YK02", { text: "极端天气多发", align: "left" }, { text: "装备受损、窗口压缩", align: "left" }, { text: "预案演练＋多窗口补作业＋外协资源", align: "left" }],
  ["YK03", { text: "网格员队伍波动", align: "left" }, { text: "采集与处置时效下降", align: "left" }, { text: "年度评估调整＋岗前培训＋代办兜底", align: "left" }],
  ["YK04", { text: "模型精度波动", align: "left" }, { text: "产品可信度受疑", align: "left" }, { text: "季度抽检＋年度回评复训＋人工核查兜底", align: "left" }],
  ["YK05", { text: "数据安全事件", align: "left" }, { text: "敏感信息风险", align: "left" }, { text: "分级应急＋权限复核＋审计留痕", align: "left" }],
  ["YK06", { text: "运维人员流动", align: "left" }, { text: "服务连续性", align: "left" }, { text: "AB角＋知识库＋变更报备", align: "left" }],
  ["YK07", { text: "流量/续费疏漏", align: "left" }, { text: "数据断档", align: "left" }, { text: "SIM台账月检＋到期30日提醒", align: "left" }],
  ["YK08", { text: "四年成本波动", align: "left" }, { text: "服务质量波动", align: "left" }, { text: "合同价包干＋月度成本复盘", align: "left" }],
], [900, 2400, 2200, 3526]));
items.push(tgap());
items.push(H2("30.2  持续改进机制"));
items.push(p(["建立“月报—季析—年评—四年总”四级改进机制：运行月报通报问题；季度运行分析会确定改进项；年度结合考核复盘形成下年度改进清单；四年总结评估运行体系整体成效。改进项落实到责任人与时限，纳入月度跟踪，四年滚动提升。"]));
items.push(H3("30.2.1  四年改进路线"));
items.push(tbl(["年度", "改进主题", "标志性成果"], [
  ["2027", { text: "打基础：制度、SOP、台账、SLA全面建立", align: "left" }, { text: "运行体系上线、首年考核达标", align: "left" }],
  ["2028", { text: "提效率：自动化、模型精度、自助使用", align: "left" }, { text: "报表自动化≥90%、模型全达标", align: "left" }],
  ["2029", { text: "出示范：成效呈现、观摩输出、手册成稿", align: "left" }, { text: "示范经验手册、观摩≥2次", align: "left" }],
  ["2030", { text: "稳移交：资产清点、跟岗陪练、并行保障", align: "left" }, { text: "全面移交、自主运营能力建成", align: "left" }],
], [1000, 4600, 3426]));
items.push(tgap());
items.push(H2("30.3  运行知识沉淀"));
items.push(p(["四年运行期间持续沉淀三类知识资产：运行案例库（典型故障与处置、应急事件复盘）、规则与阈值调优档案、模型训练样本库；全部随年度归档与终验移交，使运行服务过程本身成为采购人的资产。"]));
items.push(H2("30.4  结语"));
items.push(p(["本技术运行服务方案以SLA量化承诺为标尺、以SOP标准作业为方法、以7×24响应与四级考核为约束，覆盖平台、装备、数据、模型、用户五个运行对象和2027—2030四个服务年度，能够保障本项目建成成果长期稳定运行、持续发挥效益，形成经得起考核、可移交、可示范的县域制种数字化运行样板。"]));

module.exports = items;
