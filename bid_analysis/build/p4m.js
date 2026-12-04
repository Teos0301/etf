// 第四部分 附录O-Q：双向校验规则库速查、职责分工矩阵、值班联络模板
const { H1, H2, p, note, tbl, tgap } = require("./helpers");

const items = [];

items.push(H1("附录O  双向校验规则库（R01—R18）速查表"));
items.push(p(["双向校验规则库共18条规则，覆盖主体、地块、面积、装备、数据质量、生产过程、产量收购七个方面，是“自下而上采集”与“自上而下台账”两条线的比对基准。规则由校验引擎全年自动运行，触发结果分为预警（提示级）与疑点（工单级）两档；各规则阈值按年度调优（见16.3），下表为规则定义速查。"]));
items.push(tbl(["编号", "规则名称", "校验逻辑", "主要数据来源", "触发处理"], [
  [{ text: "R01", align: "center" }, { text: "主体身份唯一性", align: "left" }, { text: "证件号、姓名、联系方式组合唯一，无重复建档", align: "left" }, { text: "户档库", align: "center" }, { text: "预警＋合并提示", align: "left" }],
  [{ text: "R02", align: "center" }, { text: "主体—地块关联完整性", align: "left" }, { text: "每地块有且仅有归属主体，主体码与地块码关联有效", align: "left" }, { text: "三码关联库", align: "center" }, { text: "疑点工单", align: "left" }],
  [{ text: "R03", align: "center" }, { text: "地块码规范性", align: "left" }, { text: "地块码编码规则一致、无重码空码", align: "left" }, { text: "地块库", align: "center" }, { text: "预警＋修正提示", align: "left" }],
  [{ text: "R04", align: "center" }, { text: "备案面积与图斑面积偏差", align: "left" }, { text: "申报面积与底图图斑面积比对，超阈值触发", align: "left" }, { text: "备案库＋底图", align: "center" }, { text: "疑点工单", align: "left" }],
  [{ text: "R05", align: "center" }, { text: "申报面积一致性", align: "left" }, { text: "播种申报、备案、合同三方面面积口径一致", align: "left" }, { text: "申报库＋备案库", align: "center" }, { text: "疑点工单", align: "left" }],
  [{ text: "R06", align: "center" }, { text: "遥感播种核查", align: "left" }, { text: "遥感识别播种面积与备案图斑比对（作物类型/面积）", align: "left" }, { text: "无人机/卫星影像", align: "center" }, { text: "疑点工单", align: "left" }],
  [{ text: "R07", align: "center" }, { text: "地块空间拓扑", align: "left" }, { text: "图斑无重叠、无缝隙、不越基地红线", align: "left" }, { text: "底图库", align: "center" }, { text: "预警＋整改提示", align: "left" }],
  [{ text: "R08", align: "center" }, { text: "边界与实种一致性", align: "left" }, { text: "实地播种范围与底图边界比对（巡查/影像）", align: "left" }, { text: "巡查＋影像", align: "center" }, { text: "疑点工单", align: "left" }],
  [{ text: "R09", align: "center" }, { text: "农时窗口匹配", align: "left" }, { text: "播种/去雄/收获进度与农时窗口比对", align: "left" }, { text: "过程填报＋M4", align: "center" }, { text: "预警＋督办", align: "left" }],
  [{ text: "R10", align: "center" }, { text: "设备—地块挂接", align: "left" }, { text: "设备码与挂接地块/点位关系正确、落图一致", align: "left" }, { text: "装备台账＋底图", align: "center" }, { text: "疑点工单", align: "left" }],
  [{ text: "R11", align: "center" }, { text: "装备回传率", align: "left" }, { text: "单装备日回传率<95%自动触发运维工单", align: "left" }, { text: "采集日志", align: "center" }, { text: "运维工单", align: "left" }],
  [{ text: "R12", align: "center" }, { text: "传感数据质量", align: "left" }, { text: "超量程、恒值、跳变、错序数据识别与标记", align: "left" }, { text: "传感数据流", align: "center" }, { text: "预警＋传感器检查", align: "left" }],
  [{ text: "R13", align: "center" }, { text: "影像时段完整性", align: "left" }, { text: "巡田任务时段内影像无缺块、无坏帧", align: "left" }, { text: "影像库", align: "center" }, { text: "预警＋补飞安排", align: "left" }],
  [{ text: "R14", align: "center" }, { text: "农事填报完整性", align: "left" }, { text: "关键农事环节（播种/去雄/收获等）填报无缺失", align: "left" }, { text: "过程填报库", align: "center" }, { text: "提醒＋补报", align: "left" }],
  [{ text: "R15", align: "center" }, { text: "产量预测偏差", align: "left" }, { text: "实收校验与M5预测比对，超差触发复核", align: "left" }, { text: "实收记录＋M5", align: "center" }, { text: "疑点工单", align: "left" }],
  [{ text: "R16", align: "center" }, { text: "收购量一致性", align: "left" }, { text: "企业收购量与产量台账、交售记录三方比对", align: "left" }, { text: "收购库＋产量库", align: "center" }, { text: "疑点工单", align: "left" }],
  [{ text: "R17", align: "center" }, { text: "备案要素合规", align: "left" }, { text: "备案要件齐全、证照有效、品种信息规范", align: "left" }, { text: "备案库", align: "center" }, { text: "退回＋修正提示", align: "left" }],
  [{ text: "R18", align: "center" }, { text: "跨系统一致性", align: "left" }, { text: "台账、备案、遥感、填报四方汇总一致性核验", align: "left" }, { text: "全库汇总", align: "center" }, { text: "专项核查", align: "left" }],
], [900, 2200, 3200, 1700, 1026]));
items.push(note("注：规则编号与正文第十六章引用保持一致；各规则当前阈值、放行策略以校验引擎配置台账为准，阈值调整须经审批留痕并向采购人报备。"));
items.push(tgap());

items.push(H1("附录P  运行服务职责分工矩阵"));
items.push(p(["以下矩阵明确各运行事项在不同岗位间的责任关系（A=主责，R=执行，C=配合，I=知情），作为月度例会责任核对与考核定责依据。矩阵覆盖四类运行线与用户支持线，未尽事项按“谁主责、谁闭环”原则由项目负责人裁定。"]));
items.push(tbl(["运行事项", "项目负责人", "平台运维线", "数据模型线", "装备运维线", "用户支持线"], [
  [{ text: "日巡检与监控值守", align: "left" }, { text: "I", align: "center" }, { text: "A", align: "center" }, { text: "C", align: "center" }, { text: "I", align: "center" }, { text: "I", align: "center" }],
  [{ text: "版本发布与变更", align: "left" }, { text: "A", align: "center" }, { text: "R", align: "center" }, { text: "C", align: "center" }, { text: "I", align: "center" }, { text: "I", align: "center" }],
  [{ text: "备份与恢复", align: "left" }, { text: "I", align: "center" }, { text: "A", align: "center" }, { text: "C", align: "center" }, { text: "I", align: "center" }, { text: "I", align: "center" }],
  [{ text: "机房巡检", align: "left" }, { text: "I", align: "center" }, { text: "A", align: "center" }, { text: "I", align: "center" }, { text: "C", align: "center" }, { text: "I", align: "center" }],
  [{ text: "数据备份策略", align: "left" }, { text: "I", align: "center" }, { text: "A", align: "center" }, { text: "R", align: "center" }, { text: "I", align: "center" }, { text: "I", align: "center" }],
  [{ text: "数据采集调度", align: "left" }, { text: "I", align: "center" }, { text: "C", align: "center" }, { text: "A", align: "center" }, { text: "R", align: "center" }, { text: "I", align: "center" }],
  [{ text: "双向校验运行", align: "left" }, { text: "I", align: "center" }, { text: "C", align: "center" }, { text: "A", align: "center" }, { text: "C", align: "center" }, { text: "I", align: "center" }],
  [{ text: "疑点现场核实", align: "left" }, { text: "I", align: "center" }, { text: "I", align: "center" }, { text: "A", align: "center" }, { text: "R", align: "center" }, { text: "C", align: "center" }],
  [{ text: "底图维护更新", align: "left" }, { text: "I", align: "center" }, { text: "I", align: "center" }, { text: "A", align: "center" }, { text: "C", align: "center" }, { text: "I", align: "center" }],
  [{ text: "模型产品发布", align: "left" }, { text: "A", align: "center" }, { text: "C", align: "center" }, { text: "R", align: "center" }, { text: "I", align: "center" }, { text: "C", align: "center" }],
  [{ text: "模型精度抽检", align: "left" }, { text: "I", align: "center" }, { text: "I", align: "center" }, { text: "A", align: "center" }, { text: "R", align: "center" }, { text: "C", align: "center" }],
  [{ text: "花期专项服务", align: "left" }, { text: "A", align: "center" }, { text: "I", align: "center" }, { text: "R", align: "center" }, { text: "C", align: "center" }, { text: "C", align: "center" }],
  [{ text: "装备巡检保养", align: "left" }, { text: "I", align: "center" }, { text: "I", align: "center" }, { text: "I", align: "center" }, { text: "A", align: "center" }, { text: "C", align: "center" }],
  [{ text: "装备故障维修", align: "left" }, { text: "I", align: "center" }, { text: "C", align: "center" }, { text: "I", align: "center" }, { text: "A", align: "center" }, { text: "I", align: "center" }],
  [{ text: "备件耗材管理", align: "left" }, { text: "I", align: "center" }, { text: "I", align: "center" }, { text: "I", align: "center" }, { text: "A", align: "center" }, { text: "I", align: "center" }],
  [{ text: "无人机巡田", align: "left" }, { text: "I", align: "center" }, { text: "C", align: "center" }, { text: "A", align: "center" }, { text: "R", align: "center" }, { text: "I", align: "center" }],
  [{ text: "热线值守", align: "left" }, { text: "I", align: "center" }, { text: "C", align: "center" }, { text: "I", align: "center" }, { text: "C", align: "center" }, { text: "A", align: "center" }],
  [{ text: "工单处置闭环", align: "left" }, { text: "I", align: "center" }, { text: "R", align: "center" }, { text: "C", align: "center" }, { text: "R", align: "center" }, { text: "A", align: "center" }],
  [{ text: "培训组织", align: "left" }, { text: "A", align: "center" }, { text: "C", align: "center" }, { text: "R", align: "center" }, { text: "C", align: "center" }, { text: "R", align: "center" }],
  [{ text: "用户回访", align: "left" }, { text: "I", align: "center" }, { text: "I", align: "center" }, { text: "I", align: "center" }, { text: "I", align: "center" }, { text: "A", align: "center" }],
  [{ text: "安全自查", align: "left" }, { text: "A", align: "center" }, { text: "R", align: "center" }, { text: "C", align: "center" }, { text: "C", align: "center" }, { text: "I", align: "center" }],
  [{ text: "应急演练", align: "left" }, { text: "A", align: "center" }, { text: "R", align: "center" }, { text: "R", align: "center" }, { text: "R", align: "center" }, { text: "C", align: "center" }],
  [{ text: "月报编制", align: "left" }, { text: "A", align: "center" }, { text: "R", align: "center" }, { text: "R", align: "center" }, { text: "R", align: "center" }, { text: "R", align: "center" }],
  [{ text: "考核迎检", align: "left" }, { text: "A", align: "center" }, { text: "R", align: "center" }, { text: "R", align: "center" }, { text: "R", align: "center" }, { text: "R", align: "center" }],
  [{ text: "归档移交", align: "left" }, { text: "A", align: "center" }, { text: "R", align: "center" }, { text: "R", align: "center" }, { text: "R", align: "center" }, { text: "C", align: "center" }],
], [2400, 1300, 1300, 1300, 1300, 1426]));
items.push(tgap());

items.push(H1("附录Q  值班联络与升级链模板"));
items.push(H2("Q.1  值班表模板"));
items.push(p(["运行期实行每日双人值班（值守＋备班），播种、去雄、收获三个农时窗口期增配现场值班。值班表按月编制，提前一周报采购人备案并同步至服务群。"]));
items.push(tbl(["日期", "白班值守", "夜间备班", "值班电话", "备注"], [
  [{ text: "（示例）周一", align: "center" }, { text: "张××（平台）", align: "center" }, { text: "李××（装备）", align: "center" }, { text: "138××××××××", align: "center" }, { text: "去雄期加密巡田", align: "left" }],
  [{ text: "（示例）周二", align: "center" }, { text: "王××（数据）", align: "center" }, { text: "赵××（平台）", align: "center" }, { text: "139××××××××", align: "center" }, { text: "", align: "left" }],
  [{ text: "……", align: "center" }, { text: "", align: "center" }, { text: "", align: "center" }, { text: "", align: "center" }, { text: "", align: "left" }],
], [1600, 2200, 2200, 1900, 1126]));
items.push(H2("Q.2  事件升级链"));
items.push(tbl(["层级", "角色", "触发条件", "响应要求"], [
  [{ text: "一级", align: "center" }, { text: "当班值守人员", align: "left" }, { text: "全部事件第一受理人", align: "left" }, { text: "即时受理、初判定级", align: "left" }],
  [{ text: "二级", align: "center" }, { text: "条线负责人（平台/数据/装备/支持）", align: "left" }, { text: "P2及以上、E2及以上、疑点超期", align: "left" }, { text: "30分钟内介入调度", align: "left" }],
  [{ text: "三级", align: "center" }, { text: "项目负责人", align: "left" }, { text: "P1级、E1级、安全事件、媒体关注", align: "left" }, { text: "1小时内到位指挥", align: "left" }],
  [{ text: "四级", align: "center" }, { text: "采购人接口人／专班", align: "left" }, { text: "重大事件、涉及采购人决策或对外发布", align: "left" }, { text: "2小时内书面报告", align: "left" }],
], [900, 3000, 3300, 1826]));
items.push(H2("Q.3  联络卡要素"));
items.push(p(["项目启动后一周内发布《运行服务联络卡》（电子＋纸质），要素包括：项目负责人、各条线负责人、值班电话、热线电话、采购人各接口人、厂商紧急联系人、属地应急联系方式；联络信息变更24小时内更新重发，确保任何事件都能在第一时间找到责任人。"]));
items.push(tgap());

module.exports = items;
