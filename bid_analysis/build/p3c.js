// 第三部分 实施计划与进度安排 第五章~第七章
const { t, ph, H1, H2, H3, H4, p, pn, b, b2, note, caption, tbl, tgap } = require("./helpers");

const items = [];

items.push(H1("第五章  2028年度实施计划"));
items.push(H2("5.1  年度目标"));
items.push(p(["第二年实现“用好、深化”：模型精度全面达标（M6/M7完成第二季训练），校验机制常态化，数据服务产品化，示范成效可量化。"]));
items.push(H2("5.2  季度安排"));
items.push(tbl(["季度", "重点工作", "输出"], [
  ["Q1", { text: "年度复核启动、底图v2准备、上年度考核整改落实、培训第一期", align: "left" }, { text: "整改闭环报告", align: "left" }],
  ["Q2", { text: "底图v2发布（春播后30日内）；备案比对与遥感第一期；建档复核完成", align: "left" }, { text: "底图v2；复核台账", align: "left" }],
  ["Q3", { text: "生长期服务全量运行：密度测算、去雄核查、灾害预警；模型第二季样本积累与训练", align: "left" }, { text: "农时专报系列", align: "left" }],
  ["Q4", { text: "收获调度、模型精度回评（M6/M7达承诺精度）、年度考核与成效报告", align: "left" }, { text: "模型评估报告；年度成效报告", align: "left" }],
], [900, 5000, 3126]));
items.push(tgap());
items.push(H2("5.3  年度改进重点"));
items.push(p(["针对首年运行问题优化：校验规则阈值调优、采集定额复核、农户自助率提升（目标≥60%）、报表自动化率提升至90%以上。"]));
items.push(H3("5.3.1  2028年度逐月重点"));
items.push(tbl(["月份", "月度重点", "主要输出"], [
  ["1月", { text: "首年考核整改落实、年度计划报批", align: "left" }, { text: "整改闭环清单", align: "left" }],
  ["2月", { text: "复核准备、培训第1期筹备", align: "left" }, { text: "复核任务单", align: "left" }],
  ["3月", { text: "年度复核启动、规则阈值调优", align: "left" }, { text: "复核进度旬报", align: "left" }],
  ["4月", { text: "复核攻坚、备案比对、遥感第一期", align: "left" }, { text: "种植核实报告", align: "left" }],
  ["5月", { text: "底图v2发布、监测全量回传核查", align: "left" }, { text: "底图v2", align: "left" }],
  ["6月", { text: "苗期密度测算、培训第2期", align: "left" }, { text: "密度图", align: "left" }],
  ["7月", { text: "穗期植保预警服务、M2/M3高频输出", align: "left" }, { text: "测报报告", align: "left" }],
  ["8月", { text: "去雄专项核查、M6样本补充训练", align: "left" }, { text: "去雄核查报告", align: "left" }],
  ["9月", { text: "收获预测与遥感第四期、企业填报启动", align: "left" }, { text: "产量预测报告", align: "left" }],
  ["10月", { text: "收购调度、模型精度回评", align: "left" }, { text: "模型评估报告", align: "left" }],
  ["11月", { text: "年度考核资料汇编、培训总结", align: "left" }, { text: "年度考核报表", align: "left" }],
  ["12月", { text: "年度验收、数据归档、次年计划", align: "left" }, { text: "年度归档集", align: "left" }],
], [900, 4900, 3226]));
items.push(H2("5.4  年度考核要点"));
items.push(p(["建档准确率≥99%、地块上图准确率≥99%、监测数据完整率≥95%、疑点整改率100%、28种报告交付率100%。"]));

items.push(H1("第六章  2029年度实施计划"));
items.push(H2("6.1  年度目标"));
items.push(p(["第三年实现“出成效、可示范”：全要素应用成熟运行，示范观摩与经验输出，支撑制种大县建设成效呈现。"]));
items.push(H2("6.2  季度安排"));
items.push(tbl(["季度", "重点工作", "输出"], [
  ["Q1", { text: "年度复核、底图v3准备、示范点选定（2—3个网格）、培训第一期", align: "left" }, { text: "示范点建设方案", align: "left" }],
  ["Q2", { text: "底图v3发布；示范点能力强化（装备联动、模型产品、到户服务）；遥感第一期", align: "left" }, { text: "示范点运行月报", align: "left" }],
  ["Q3", { text: "生长期全量服务；示范观摩活动组织（配合采购人）；去雄收获专项", align: "left" }, { text: "观摩活动纪要与成效材料", align: "left" }],
  ["Q4", { text: "收获调度、模型年度回评、年度考核、示范经验手册编制", align: "left" }, { text: "示范经验手册v1", align: "left" }],
], [900, 5000, 3126]));
items.push(tgap());
items.push(H2("6.3  年度改进重点"));
items.push(p(["机制固化：网格考核结果应用、企业协同深度（订单—地块—收购闭环）、数据共享范围经采购人审批适度扩展。"]));
items.push(H3("6.3.1  2029年度逐月重点"));
items.push(tbl(["月份", "月度重点", "主要输出"], [
  ["1月", { text: "上年考核整改、示范点选定", align: "left" }, { text: "示范点方案", align: "left" }],
  ["2月", { text: "复核准备、示范点能力建设启动", align: "left" }, { text: "复核任务单", align: "left" }],
  ["3月", { text: "年度复核、示范点装备联动调优", align: "left" }, { text: "复核进度旬报", align: "left" }],
  ["4月", { text: "复核攻坚、遥感第一期、村组宣讲首轮", align: "left" }, { text: "种植核实报告", align: "left" }],
  ["5月", { text: "底图v3发布、示范点模型产品强化", align: "left" }, { text: "底图v3", align: "left" }],
  ["6月", { text: "苗期服务、观摩活动筹备", align: "left" }, { text: "示范点运行月报", align: "left" }],
  ["7月", { text: "示范观摩活动、穗期预警服务", align: "left" }, { text: "观摩纪要", align: "left" }],
  ["8月", { text: "去雄专项、第二批示范观摩", align: "left" }, { text: "去雄核查报告", align: "left" }],
  ["9月", { text: "收获预测、企业填报、调度服务", align: "left" }, { text: "产量预测报告", align: "left" }],
  ["10月", { text: "收购调度、示范经验手册编制", align: "left" }, { text: "经验手册v1", align: "left" }],
  ["11月", { text: "年度考核资料汇编", align: "left" }, { text: "年度考核报表", align: "left" }],
  ["12月", { text: "年度验收、归档、移交方案初拟", align: "left" }, { text: "年度归档集", align: "left" }],
], [900, 4900, 3226]));
items.push(H2("6.4  年度考核要点"));
items.push(p(["同2028年度指标基础上，增加：农户自助使用率≥70%、预警处置闭环率≥95%、示范观摩活动≥2次。"]));

items.push(H1("第七章  2030年度实施计划（末年）"));
items.push(H2("7.1  年度目标"));
items.push(p(["第四年实现“收好尾、接得走”：四年成效总结，资产与知识全面移交，保障采购人后续自主运营。"]));
items.push(H2("7.2  季度安排"));
items.push(tbl(["季度", "重点工作", "输出"], [
  ["Q1", { text: "年度复核、底图v4准备、移交方案编制、培训第一期", align: "left" }, { text: "移交方案", align: "left" }],
  ["Q2", { text: "底图v4发布；四年数据资产清点整理；遥感第一期", align: "left" }, { text: "资产清单", align: "left" }],
  ["Q3", { text: "生长期全量服务收官；运营实操陪练（采购人指定人员跟岗）", align: "left" }, { text: "跟岗培训记录", align: "left" }],
  ["Q4", { text: "四年总结报告、验收移交（资产/文档/模型/账号）、三个月并行保障启动", align: "left" }, { text: "四年示范总结报告；移交清单签认", align: "left" }],
], [900, 5000, 3126]));
items.push(tgap());
items.push(H2("7.3  移交清单框架"));
items.push(tbl(["移交类别", "内容"], [
  ["软件资产", { text: "全部源代码、部署文档、接口文档、版本库", align: "left" }],
  ["数据资产", { text: "四版底图、年度归档集、模型样本库与分析产品库", align: "left" }],
  ["装备资产", { text: "全部装备台账、维保记录、随机资料", align: "left" }],
  ["知识资产", { text: "八大规范、五项制度、培训教材、示范经验手册", align: "left" }],
  ["运行资产", { text: "账号权限、运维手册、供应商联系册", align: "left" }],
], [2000, 7026]));
items.push(tgap());
items.push(H3("7.3.1  2030年度逐月重点"));
items.push(tbl(["月份", "月度重点", "主要输出"], [
  ["1月", { text: "上年考核整改、移交方案编制", align: "left" }, { text: "移交方案", align: "left" }],
  ["2月", { text: "复核准备、资产清点启动", align: "left" }, { text: "复核任务单", align: "left" }],
  ["3月", { text: "年度复核、移交清单细化", align: "left" }, { text: "资产清单初稿", align: "left" }],
  ["4月", { text: "复核攻坚、遥感第一期、培训第1期", align: "left" }, { text: "种植核实报告", align: "left" }],
  ["5月", { text: "底图v4发布、跟岗陪练计划启动", align: "left" }, { text: "底图v4", align: "left" }],
  ["6月", { text: "苗期服务、跟岗陪练（第一轮）", align: "left" }, { text: "跟岗记录", align: "left" }],
  ["7月", { text: "穗期服务、四年成效数据汇总", align: "left" }, { text: "成效汇总初稿", align: "left" }],
  ["8月", { text: "去雄专项、跟岗陪练（第二轮）", align: "left" }, { text: "去雄核查报告", align: "left" }],
  ["9月", { text: "收获服务收官、移交预演", align: "left" }, { text: "预演问题清单", align: "left" }],
  ["10月", { text: "收购调度、总结报告编制", align: "left" }, { text: "四年总结报告初稿", align: "left" }],
  ["11月", { text: "验收移交（资产/文档/账号）、并行保障启动", align: "left" }, { text: "移交清单签认", align: "left" }],
  ["12月", { text: "项目终验、服务闭环", align: "left" }, { text: "终验记录", align: "left" }],
], [900, 4900, 3226]));
items.push(tgap());
items.push(H2("7.4  服务期满保障"));
items.push(p(["移交后提供三个月并行保障（电话与远程支持），协助完成首个自主运行季度的平稳过渡；保障期结束出具保障总结，项目服务闭环。"]));

module.exports = items;
