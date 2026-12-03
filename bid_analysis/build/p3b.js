// 第三部分 实施计划与进度安排 第三章~第四章
const { t, ph, H1, H2, H3, H4, p, pn, b, b2, note, caption, tbl, tgap } = require("./helpers");
const { AlignmentType } = require("docx");

const items = [];
const QW = 439;
const qw = Array.from({ length: 16 }, () => QW);
const FILL = "■";
const row = (name, marks) => {
  const arr = Array.from({ length: 16 }, (_, i) => marks.includes(i) ? FILL : "");
  return [{ text: name, align: AlignmentType.LEFT }, ...arr];
};

items.push(H1("第三章  进度总体计划（2027—2030）"));
items.push(H2("3.1  十六季度甘特矩阵"));
items.push(p(["按服务期2027—2030四个年度16个季度编制总体进度矩阵（■表示该季度开展该工作流）："]));
items.push(tbl(
  ["工作流", "27Q1","27Q2","27Q3","27Q4","28Q1","28Q2","28Q3","28Q4","29Q1","29Q2","29Q3","29Q4","30Q1","30Q2","30Q3","30Q4"],
  [
    row("准备与规范（存量衔接）", [0, 1]),
    row("智能装备交付与接入", [0, 1]),
    row("管控平台开发部署", [0, 1, 2]),
    row("建档立卡与底图", [1, 2, 3, 4, 8, 12]),
    row("数据服务（采集/治理/报告）", [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]),
    row("八类模型服务", [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]),
    row("双向校验运行", [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]),
    row("培训与推广", [1, 2, 4, 6, 8, 10, 12, 14]),
    row("运行维护与保障", [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]),
    row("年度考核与总结", [3, 7, 11, 15]),
  ],
  [2000, ...qw],
));
items.push(tgap());
items.push(H2("3.2  总体里程碑"));
items.push(tbl(["里程碑", "计划时间", "验证方式"], [
  ["实施方案与规范获批", { text: "2027年3月底前", align: "center" }, { text: "采购人评审", align: "left" }],
  ["装备交付验收（30日内）", { text: "合同签订后30日内", align: "center" }, { text: "三级验收记录", align: "left" }],
  ["平台上线试运行", { text: "2027年6月底前", align: "center" }, { text: "试运行报告", align: "left" }],
  ["1600户首轮建档完成", { text: "2027年7月底前", align: "center" }, { text: "建档台账发布", align: "left" }],
  ["首年考核达标", { text: "2028年1月", align: "center" }, { text: "年度考核", align: "left" }],
  ["模型精度达标（M6/M7）", { text: "2028年生产季末", align: "center" }, { text: "精度回评报告", align: "left" }],
  ["四年总结移交", { text: "2030年12月", align: "center" }, { text: "验收与移交清单", align: "left" }],
], [3200, 2600, 3226]));
items.push(tgap());
items.push(H2("3.3  关键路径分析"));
items.push(p(["本项目关键路径为：存量衔接与规范获批→数据底座与接口联调→管控核心（建档、网格、校验）上线→1600户首轮建档→底图v1固化→首年模型服务闭环。其中“建档攻坚”位于关键路径中段且依赖村组协调，是最大不确定环节，已通过3—4采集组并行、6.2定额管理和村组协调依赖前置（第三部分12.3）三重措施压缩风险。"]));
items.push(p(["次关键路径为装备链路：★参数澄清→选型锁定→30日交付→接入联调。装备链路与软件链路并行推进，互不阻塞；但装备接入是模型M1/M6/M7影像输入的前提，故交付联调节点刚性控制（第三部分第十章周计划）。凡位于关键路径的任务，进度偏差超过5个工作日即触发赶工预案（加派人力、并行作业、周报升级）。"]));
items.push(tgap());
items.push(note("注：如合同签订时间影响农时窗口，准备与装备交付阶段压缩并行执行，平台试运行最迟不晚于首个去雄期前完成核心功能上线，确保当年农时应用不断档。"));

items.push(H1("第四章  2027年度实施计划（首年）"));
items.push(H2("4.1  年度目标"));
items.push(p(["首年完成“建起来、用起来”：装备交付接入、平台上线、1600户建档、底图固化、模型首轮服务、校验机制运行，形成首年示范成效。"]));
items.push(H2("4.2  逐月计划"));
items.push(tbl(["月份", "重点工作", "输出/里程碑"], [
  ["1—2月", { text: "合同签订、项目专班对接、存量系统与装备盘点、实施方案与八大规范编制", align: "left" }, { text: "《存量衔接方案》《S01—S08》初稿", align: "left" }],
  ["3月", { text: "新购装备到货、赋码、安装调试；存量装备赋码纳管；接口对接开发", align: "left" }, { text: "装备三级验收（30日内交付完成）", align: "left" }],
  ["4月", { text: "底册准备（地块上图成果＋备案数据）、建档采集培训、片区采集启动", align: "left" }, { text: "《建档主体分布台账》", align: "left" }],
  ["5月", { text: "1600户建档入户推进（3—4组并行）；春播遥感第一期；管控应用开发联调", align: "left" }, { text: "底图更新数据集；开发完成80%", align: "left" }],
  ["6月", { text: "平台部署上线试运行；地块绑定收尾；双向校验规则上线（R01—R18）；网格巡查启动", align: "left" }, { text: "试运行报告；校验引擎运行", align: "left" }],
  ["7月", { text: "首轮建档完成与台账发布；苗期密度测算（M7）首轮运行；无人机常态巡田", align: "left" }, { text: "建档台账v1；密度图首轮", align: "left" }],
  ["8月", { text: "去雄期专项：生育期预报＋遥感第三期＋M6去雄进度核查；灾害预警演练", align: "left" }, { text: "去雄专项核查报告", align: "left" }],
  ["9月", { text: "收获期服务：M5产量预测、遥感第四期、企业收购填报（我来报）", align: "left" }, { text: "产量预测报告", align: "left" }],
  ["10月", { text: "收购调度报表、年度数据治理复盘、模型首轮精度回评", align: "left" }, { text: "产加销调度报表；模型评估报告", align: "left" }],
  ["11月", { text: "首年考核资料汇编、年度报告编制、培训总结", align: "left" }, { text: "年度考核报表", align: "left" }],
  ["12月", { text: "首年验收配合、次年计划编制、数据归档移交", align: "left" }, { text: "首年示范成效报告；年度归档集", align: "left" }],
], [1100, 4800, 3126]));
items.push(tgap());
items.push(H2("4.3  首年关键节点控制"));
items.push(p(["首年三个刚性节点：装备30日交付节点（倒排到货与调试日计划，逾期风险见第二十二章应对）、平台上线节点（6月底前，最迟不晚于去雄窗口前核心功能可用）、建档完成节点（7月底前1600户全量，3—4组并行按6.2定额组织）。节点每周例会跟踪，偏差超过5个工作日即启动赶工预案。"]));
items.push(H3("4.3.1  首年里程碑检查单"));
items.push(tbl(["检查节点", "计划时间", "检查内容", "通过判据"], [
  ["开工令与进场", { text: "签约后7日内", align: "center" }, { text: "项目部组建、依赖清单提交", align: "left" }, { text: "专班确认", align: "left" }],
  ["规范获批", { text: "3月底", align: "center" }, { text: "S01—S08评审", align: "left" }, { text: "评审通过", align: "left" }],
  ["装备交付完成", { text: "签约后30日", align: "center" }, { text: "三级验收、赋码、接入", align: "left" }, { text: "验收单签认", align: "left" }],
  ["数据底座可用", { text: "3月底", align: "center" }, { text: "五类主题库、接口联通", align: "left" }, { text: "IF01—IF08联测通过", align: "left" }],
  ["平台试运行", { text: "6月底", align: "center" }, { text: "核心功能上线、校验引擎运行", align: "left" }, { text: "试运行报告", align: "left" }],
  ["建档过半", { text: "5月底", align: "center" }, { text: "1600户完成≥50%", align: "left" }, { text: "采集台账", align: "left" }],
  ["建档完成", { text: "7月底", align: "center" }, { text: "1600户全量、台账发布", align: "left" }, { text: "台账v1发布", align: "left" }],
  ["去雄专项完成", { text: "8月底", align: "center" }, { text: "M6核查≥2轮", align: "left" }, { text: "专项报告", align: "left" }],
  ["首年验收", { text: "12月", align: "center" }, { text: "年度考核指标达标", align: "left" }, { text: "验收记录", align: "left" }],
], [1800, 1600, 3200, 2426]));

module.exports = items;
