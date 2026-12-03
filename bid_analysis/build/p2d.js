// 第二部分 信息数据服务方案 第十一章~第十三章
const { t, ph, H1, H2, H3, H4, p, pn, b, b2, note, caption, tbl, tgap } = require("./helpers");

const items = [];

items.push(H1("第十一章  数据服务产品方案"));
items.push(H2("11.1  分片区服务任务分解"));
items.push(p(["数据服务按片区组织实施，与第一部分5.2示意分解一致，确保约1600户逐片区全覆盖："]));
items.push(tbl(["片区（示意）", "建档户数（示意）", "首轮建档周期", "常态服务内容"], [
  ["片区一", { text: "约500户", align: "center" }, { text: "约12—15个工作日", align: "center" }, { text: "年度复核、地块报告推送、疑点协查", align: "left" }],
  ["片区二", { text: "约450户", align: "center" }, { text: "约11—14个工作日", align: "center" }, { text: "同上", align: "left" }],
  ["片区三", { text: "约350户", align: "center" }, { text: "约9—12个工作日", align: "center" }, { text: "同上", align: "left" }],
  ["片区四", { text: "约300户", align: "center" }, { text: "约8—10个工作日", align: "center" }, { text: "同上", align: "left" }],
  ["合计", { text: "约1600户", align: "center" }, { text: "3—4组并行约1—1.5个月", align: "center" }, { text: "5000亩全域服务", align: "left" }],
], [2000, 2200, 2400, 2426]));
items.push(tgap());
items.push(note("注：片区边界与户数为示意分解，实际以进场核实的《建档主体分布台账》为准并动态调整。"));
items.push(H2("11.2  数据服务产品目录"));
items.push(tbl(["产品类别", "产品", "对象", "频率"], [
  ["台账类", { text: "建档主体台账、地块台账、装备台账", align: "left" }, { text: "管理部门", align: "left" }, { text: "年度/月度", align: "center" }],
  ["监测类", { text: "网格日报、监测周报、关键期专报", align: "left" }, { text: "管理/企业/网格", align: "left" }, { text: "日/周/农时", align: "center" }],
  ["模型类", { text: "长势等级图、病虫害预警、灾害预警、生育期进程、产量品质预测、去雄进度图、密度图、产加销报表", align: "left" }, { text: "管理/企业/网格/农户", align: "left" }, { text: "按模型节奏", align: "center" }],
  ["校验类", { text: "校验月报、疑点清单、整改台账", align: "left" }, { text: "管理部门", align: "left" }, { text: "月度", align: "center" }],
  ["考核类", { text: "网格月度评分、年度考核报表", align: "left" }, { text: "管理部门", align: "left" }, { text: "月/年", align: "center" }],
  ["农户类", { text: "我的地块报告、户档查询、提醒推送", align: "left" }, { text: "1600户逐户", align: "left" }, { text: "按农时持续", align: "center" }],
], [1400, 3800, 2200, 1626]));
items.push(tgap());
items.push(H2("11.3  服务交付方式"));
items.push(p(["数据服务产品以三种方式交付：平台在线查阅（权限内）、移动端推送（我来办/我的提醒）、纸质与电子文件报送（月报年报）。全部交付留痕，纳入服务台账。"]));
items.push(H3("11.3.1  数据服务SLA"));
items.push(tbl(["服务项", "SLA标准", "未达标处理"], [
  ["在线查询服务", { text: "可用率≥99.5%", align: "left" }, { text: "按事件分级响应修复", align: "left" }],
  ["监测产品推送", { text: "模型输出后24小时内推送", align: "left" }, { text: "超时纳入月报并整改", align: "left" }],
  ["报告交付", { text: "按12.3时效100%按期", align: "left" }, { text: "延迟即发补救说明", align: "left" }],
  ["疑点反馈", { text: "涉户疑点48小时内触达农户", align: "left" }, { text: "网格员上门兜底", align: "left" }],
  ["临时出数", { text: "常规1日/复杂3日", align: "left" }, { text: "超期升级项目负责人", align: "left" }],
], [2600, 3600, 2826]));

items.push(H1("第十二章  主题数据分析与报告服务"));
items.push(H2("12.1  报告体系总览"));
items.push(p(["按六个系列、28种报告组织主题数据分析服务，全部报告模板经采购人确认后固化为平台内置报表："]));
items.push(tbl(["系列", "报告清单", "频率"], [
  ["数据资源系列（5种）", { text: "①建档主体台账②地块台账③装备台账④数据质量月报⑤年度数据归档报告", align: "left" }, { text: "月/年", align: "center" }],
  ["网格运行系列（4种）", { text: "⑥网格巡查月报⑦网格事件处置月报⑧网格考核月度评分表⑨年度网格运行报告", align: "left" }, { text: "月/年", align: "center" }],
  ["校验质量系列（4种）", { text: "⑩双向校验月报⑪疑点整改台账⑫备案面积核查报告⑬年度校验质量报告", align: "left" }, { text: "月/农时/年", align: "center" }],
  ["模型服务系列（6种）", { text: "⑭长势分析报告⑮病虫害测报报告⑯灾害预警通报⑰生育期进程与农事窗口预报⑱产量与品质预测报告⑲去雄去杂专项核查报告", align: "left" }, { text: "农时为主", align: "center" }],
  ["装备运维系列（4种）", { text: "⑳装备在线率月报㉑装备巡检月报㉒故障处置台账㉓年度装备运维报告", align: "left" }, { text: "月/年", align: "center" }],
  ["产加销与综合系列（5种）", { text: "㉔产加销调度旬报㉕收购进度月报㉖年度示范成效报告㉗培训与推广台账㉘服务期总结报告（四年）", align: "left" }, { text: "旬/月/年", align: "center" }],
], [2400, 5200, 1426]));
items.push(tgap());
items.push(H2("12.2  报告生成机制"));
items.push(p(["报告以平台内置模板自动生成为主（数据直取底座，杜绝二次加工失真），人工分析点评由数据组补充；报告生成、审核、报送三级流程留痕，重要报告经项目负责人签发。"]));
items.push(H3("12.2.1  28种报告要素明细"));
items.push(tbl(["编号", "报告名称", "频率", "主要内容", "报送对象"], [
  ["R01", { text: "建档主体台账", align: "left" }, { text: "年度", align: "center" }, { text: "1600户户档、地块、三码关联", align: "left" }, { text: "管理部门", align: "left" }],
  ["R02", { text: "地块台账", align: "left" }, { text: "年度", align: "center" }, { text: "地块清单、面积、品种、委托企业", align: "left" }, { text: "管理部门", align: "left" }],
  ["R03", { text: "装备台账", align: "left" }, { text: "年度", align: "center" }, { text: "设备码、点位、状态、维保", align: "left" }, { text: "管理部门", align: "left" }],
  ["R04", { text: "数据质量月报", align: "left" }, { text: "月度", align: "center" }, { text: "稽核结果、清洗统计、问题清单", align: "left" }, { text: "管理部门", align: "left" }],
  ["R05", { text: "年度数据归档报告", align: "left" }, { text: "年度", align: "center" }, { text: "归档集构成与说明", align: "left" }, { text: "采购人", align: "left" }],
  ["R06", { text: "网格巡查月报", align: "left" }, { text: "月度", align: "center" }, { text: "各网格巡查完成率与轨迹", align: "left" }, { text: "管理部门", align: "left" }],
  ["R07", { text: "网格事件处置月报", align: "left" }, { text: "月度", align: "center" }, { text: "预警与上报事件处置情况", align: "left" }, { text: "管理部门", align: "left" }],
  ["R08", { text: "网格考核月度评分表", align: "left" }, { text: "月度", align: "center" }, { text: "40—60个网格评分排名", align: "left" }, { text: "管理部门", align: "left" }],
  ["R09", { text: "年度网格运行报告", align: "left" }, { text: "年度", align: "center" }, { text: "网格运行总结与调整建议", align: "left" }, { text: "采购人", align: "left" }],
  ["R10", { text: "双向校验月报", align: "left" }, { text: "月度", align: "center" }, { text: "R01—R18触发与整改统计", align: "left" }, { text: "管理部门", align: "left" }],
  ["R11", { text: "疑点整改台账", align: "left" }, { text: "月度", align: "center" }, { text: "疑点清单、责任、闭环状态", align: "left" }, { text: "管理部门", align: "left" }],
  ["R12", { text: "备案面积核查报告", align: "left" }, { text: "农时", align: "center" }, { text: "备案—地块—遥感三方比对结论", align: "left" }, { text: "管理部门", align: "left" }],
  ["R13", { text: "年度校验质量报告", align: "left" }, { text: "年度", align: "center" }, { text: "校验体系年度运行评估", align: "left" }, { text: "采购人", align: "left" }],
  ["R14", { text: "长势分析报告", align: "left" }, { text: "农时", align: "center" }, { text: "M1长势等级与趋势分析", align: "left" }, { text: "管理/网格", align: "left" }],
  ["R15", { text: "病虫害测报报告", align: "left" }, { text: "农时", align: "center" }, { text: "M2发生等级与防治处方", align: "left" }, { text: "管理/网格", align: "left" }],
  ["R16", { text: "灾害预警通报", align: "left" }, { text: "实时/农时", align: "center" }, { text: "M3预警与影响范围", align: "left" }, { text: "管理/网格", align: "left" }],
  ["R17", { text: "生育期进程与农事窗口预报", align: "left" }, { text: "农时", align: "center" }, { text: "M4进程表与窗口建议", align: "left" }, { text: "管理/企业/网格", align: "left" }],
  ["R18", { text: "产量与品质预测报告", align: "left" }, { text: "农时", align: "center" }, { text: "M5地块级预测与校验", align: "left" }, { text: "管理/企业", align: "left" }],
  ["R19", { text: "去雄去杂专项核查报告", align: "left" }, { text: "农时", align: "center" }, { text: "M6进度图与疑点清单", align: "left" }, { text: "管理/企业", align: "left" }],
  ["R20", { text: "装备在线率月报", align: "left" }, { text: "月度", align: "center" }, { text: "设备在线率与数据完整率", align: "left" }, { text: "管理部门", align: "left" }],
  ["R21", { text: "装备巡检月报", align: "left" }, { text: "月度", align: "center" }, { text: "巡检记录、保养情况", align: "left" }, { text: "管理部门", align: "left" }],
  ["R22", { text: "故障处置台账", align: "left" }, { text: "月度", align: "center" }, { text: "故障工单与恢复时长", align: "left" }, { text: "管理部门", align: "left" }],
  ["R23", { text: "年度装备运维报告", align: "left" }, { text: "年度", align: "center" }, { text: "装备年度运行与维护总结", align: "left" }, { text: "采购人", align: "left" }],
  ["R24", { text: "产加销调度旬报", align: "left" }, { text: "旬", align: "center" }, { text: "生产/加工/销售进度", align: "left" }, { text: "管理/企业", align: "left" }],
  ["R25", { text: "收购进度月报", align: "left" }, { text: "月度", align: "center" }, { text: "收购量与来源地块分析", align: "left" }, { text: "管理/企业", align: "left" }],
  ["R26", { text: "年度示范成效报告", align: "left" }, { text: "年度", align: "center" }, { text: "成效指标与示范总结", align: "left" }, { text: "采购人", align: "left" }],
  ["R27", { text: "培训与推广台账", align: "left" }, { text: "月度", align: "center" }, { text: "培训期次、覆盖率、满意度", align: "left" }, { text: "管理部门", align: "left" }],
  ["R28", { text: "服务期总结报告", align: "left" }, { text: "四年一次", align: "center" }, { text: "四年总体成效与移交说明", align: "left" }, { text: "采购人", align: "left" }],
], [800, 2400, 1000, 3200, 1626]));
items.push(tgap());
items.push(H2("12.3  报告时效"));
items.push(tbl(["报告类型", "生成时限", "报送对象"], [
  ["日报/周报", { text: "周期结束后1个工作日内", align: "left" }, { text: "管理部门、网格", align: "left" }],
  ["月报", { text: "次月5日前", align: "left" }, { text: "管理部门", align: "left" }],
  ["农时专报", { text: "事件/期次结束后2个工作日内", align: "left" }, { text: "管理部门、相关企业与网格", align: "left" }],
  ["年报", { text: "次年1月15日前", align: "left" }, { text: "采购人", align: "left" }],
], [2400, 3600, 3026]));
items.push(tgap());

items.push(H1("第十三章  模型分析服务方案"));
items.push(H2("13.1  模型服务组织"));
items.push(p(["八类智能模型分析服务按“模型运行—产品输出—分发应用—反馈优化”组织，数据服务组负责产品解读与分发，模型组负责运行监控与优化，两组合署运行确保产品可解释、可落地。"]));
items.push(H2("13.2  分季节模型服务重点"));
items.push(tbl(["农时", "重点模型服务", "输出对象"], [
  ["春播期", { text: "M4播期与生育期预报、M2越冬代虫情研判", align: "left" }, { text: "管理/企业/农户", align: "left" }],
  ["苗期", { text: "M7密度测算与缺苗告警、M1苗情分级", align: "left" }, { text: "网格/农户", align: "left" }],
  ["穗期", { text: "M2病虫害预警、M3灾害预警、M1长势跟踪", align: "left" }, { text: "管理/网格/农户", align: "left" }],
  ["去雄期", { text: "M4去雄窗口预报、M6去雄进度核查", align: "left" }, { text: "管理/企业", align: "left" }],
  ["收获期", { text: "M5产量品质预测校验、M8收购调度", align: "left" }, { text: "管理/企业", align: "left" }],
], [1600, 4800, 2626]));
items.push(tgap());
items.push(H2("13.3  模型产品到户"));
items.push(p(["面向农户的模型产品（长势等级、农事建议、预警提醒）经简化后通过“我来办—我的服务/我的提醒”按户推送，覆盖1600户建档主体；推送记录留痕，作为服务成效统计依据。"]));
items.push(H2("13.4  模型反馈优化"));
items.push(p(["每个生产季结束后组织模型精度回评（与实测数据比对），形成《模型年度评估报告》，指导下一年度参数修订与样本补充，实现模型四年持续进化。"]));

module.exports = items;
