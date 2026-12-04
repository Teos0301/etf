// 第四部分 附录D-I：月报样例、培训大纲、SLA计分、装备分工、应急速查、例会模板
const { H1, H2, H3, p, b, note, tbl, tgap } = require("./helpers");

const items = [];

items.push(H1("附录D  月度运行报告样例（2027年5月）"));
items.push(p(["本附录给出一份完整填写的运行月报样例，展示月报的结构、数据颗粒度与结论深度。样例中的数据为演示性示例数据，实际运行中以当月实测数据为准；月报格式与本样例保持一致，每月10日前提交采购人。"]));
items.push(note("样例说明：本样例数据仅用于展示报告格式与分析方法，不代表实际运行结果，评审与履约考核以实际月报为准。"));

items.push(H2("D.1  运行概览"));
items.push(p(["2027年5月为春播扫尾与苗期管理关键期。全月平台整体运行平稳，管控应用未发生P1级故障；基地进入播种建档集中期，“我来办”小程序备案申报量环比明显上升，双向校验疑点数量随之增加，处置节奏总体可控。当月运行结论为：平台、装备、数据、模型、用户服务五个维度均处于正常区间，重点风险集中在苗期虫情变化与新备案地块的空间属性准确性，已通过加密巡查与专项核实安排应对。"]));
items.push(p(["装备方面，五情监测站各类存量装备整体在线率96.8%，其中墒肥情监测站1台因田块整地碾压导致供电异常离线11天，已于5月21日现场修复；机场及长势无人机按航线计划完成全基地巡田3轮，巡田周期控制在3天以内。数据方面，当月采集数据完整率97.2%，双向校验新发现疑点23条，销号19条，4条在办且均在5日办结时限内。模型方面，M1长势模型完成第2次全基地推演，长势分级图已推送至片区网格；M4生育期模型进入苗期监测状态。用户服务方面，当月受理各类工单37单，按期办结率96.5%，满意度回访10户，满意率100%。"]));

items.push(H2("D.2  SLA 当月实测"));
items.push(tbl(["SLA编号", "指标", "目标值", "当月实测", "达标"], [
  ["SLA-01", { text: "平台可用率", align: "left" }, { text: "≥99.5%", align: "center" }, { text: "99.97%", align: "center" }, { text: "达标", align: "center" }],
  ["SLA-02", { text: "P1故障响应时长", align: "left" }, { text: "≤30分钟", align: "center" }, { text: "平均18分钟", align: "center" }, { text: "达标", align: "center" }],
  ["SLA-03", { text: "P1故障恢复时长", align: "left" }, { text: "≤4小时", align: "center" }, { text: "最长2.5小时", align: "center" }, { text: "达标", align: "center" }],
  ["SLA-04", { text: "装备月度在线率", align: "left" }, { text: "≥95%", align: "center" }, { text: "96.8%", align: "center" }, { text: "达标", align: "center" }],
  ["SLA-05", { text: "监测数据完整率", align: "left" }, { text: "≥95%", align: "center" }, { text: "97.2%", align: "center" }, { text: "达标", align: "center" }],
  ["SLA-06", { text: "校验疑点5日办结率", align: "left" }, { text: "≥90%", align: "center" }, { text: "91.3%", align: "center" }, { text: "达标", align: "center" }],
  ["SLA-07", { text: "工单按期办结率", align: "left" }, { text: "≥95%", align: "center" }, { text: "96.5%", align: "center" }, { text: "达标", align: "center" }],
  ["SLA-08", { text: "培训计划完成率", align: "left" }, { text: "100%", align: "center" }, { text: "100%", align: "center" }, { text: "达标", align: "center" }],
  ["SLA-09", { text: "备份任务成功率", align: "left" }, { text: "100%", align: "center" }, { text: "100%", align: "center" }, { text: "达标", align: "center" }],
  ["SLA-10", { text: "报告交付及时率", align: "left" }, { text: "100%", align: "center" }, { text: "100%", align: "center" }, { text: "达标", align: "center" }],
], [1100, 3200, 1500, 2000, 1226]));
items.push(p(["当月十项SLA全部达标。SLA-04一项接近下限，主要受墒肥情监测站供电异常影响，5月21日修复后在线率已回升，6月将继续跟踪。"]));

items.push(H2("D.3  平台运行情况"));
items.push(H3("D.3.1  资源使用与告警"));
items.push(tbl(["监控项", "月初", "月末", "阈值", "说明"], [
  [{ text: "服务器CPU日均使用率", align: "left" }, { text: "31%", align: "center" }, { text: "38%", align: "center" }, { text: "<70%", align: "center" }, { text: "备案高峰略有上升，正常", align: "left" }],
  [{ text: "存储空间使用率", align: "left" }, { text: "52%", align: "center" }, { text: "54%", align: "center" }, { text: "<80%", align: "center" }, { text: "无人机影像增量所致，正常", align: "left" }],
  [{ text: "数据库连接峰值", align: "left" }, { text: "184", align: "center" }, { text: "216", align: "center" }, { text: "<500", align: "center" }, { text: "申报高峰连接上升，正常", align: "left" }],
  [{ text: "当月告警总数", align: "left" }, { text: "—", align: "center" }, { text: "41条", align: "center" }, { text: "—", align: "center" }, { text: "其中提醒级34条、重要级7条", align: "left" }],
  [{ text: "告警平均确认时长", align: "left" }, { text: "—", align: "center" }, { text: "6分钟", align: "center" }, { text: "≤15分钟", align: "center" }, { text: "全部当日清零", align: "left" }],
], [2600, 1300, 1300, 1300, 2526]));
items.push(H3("D.3.2  版本变更"));
items.push(tbl(["日期", "变更内容", "窗口", "结果"], [
  [{ text: "5月9日", align: "center" }, { text: "备案申报表单字段校验优化（退回原因提示细化）", align: "left" }, { text: "夜间22:00-23:00", align: "center" }, { text: "成功，次日验证通过", align: "left" }],
  [{ text: "5月23日", align: "center" }, { text: "M1长势模型参数小版本更新（苗期分段标定）", align: "left" }, { text: "夜间22:30-23:00", align: "center" }, { text: "成功，推演结果复核正常", align: "left" }],
], [1300, 4400, 2000, 1326]));

items.push(H2("D.4  装备运行情况"));
items.push(tbl(["装备类别", "应在线", "实在线", "在线率", "巡检保养", "故障件数"], [
  [{ text: "机场及长势无人机", align: "left" }, { text: "1套", align: "center" }, { text: "1套", align: "center" }, { text: "100%", align: "center" }, { text: "已完成", align: "center" }, { text: "0", align: "center" }],
  [{ text: "全景长势监测站", align: "left" }, { text: "5套", align: "center" }, { text: "5套", align: "center" }, { text: "100%", align: "center" }, { text: "已完成", align: "center" }, { text: "0", align: "center" }],
  [{ text: "虫情测报灯", align: "left" }, { text: "2套", align: "center" }, { text: "2套", align: "center" }, { text: "100%", align: "center" }, { text: "已完成", align: "center" }, { text: "0", align: "center" }],
  [{ text: "孢子捕捉仪", align: "left" }, { text: "1套", align: "center" }, { text: "1套", align: "center" }, { text: "100%", align: "center" }, { text: "已完成", align: "center" }, { text: "0", align: "center" }],
  [{ text: "墒肥情监测站", align: "left" }, { text: "4套", align: "center" }, { text: "3套", align: "center" }, { text: "75%", align: "center" }, { text: "已完成", align: "center" }, { text: "1（供电）", align: "center" }],
  [{ text: "小气象站", align: "left" }, { text: "2套", align: "center" }, { text: "2套", align: "center" }, { text: "100%", align: "center" }, { text: "已完成", align: "center" }, { text: "0", align: "center" }],
  [{ text: "国产化服务器", align: "left" }, { text: "1套", align: "center" }, { text: "1套", align: "center" }, { text: "100%", align: "center" }, { text: "已完成", align: "center" }, { text: "0", align: "center" }],
], [2400, 1100, 1100, 1200, 1600, 1626]));
items.push(p(["墒肥情监测站（编号SFQ-03）于5月10日巡田发现离线，经现场排查为邻近地块整地机械碾压致供电线缆破损。E2级故障当日派单，5月21日完成线缆更换与立杆校正，恢复在线并补齐缺失时段补测安排。该点位已列入农事机械通行提示清单，并向属地网格通报。"]));

items.push(H2("D.5  数据与模型运行"));
items.push(H3("D.5.1  数据采集与校验"));
items.push(tbl(["统计项", "当月数值", "环比", "说明"], [
  [{ text: "监测数据完整率", align: "left" }, { text: "97.2%", align: "center" }, { text: "+0.5pp", align: "center" }, { text: "缺数主要来自SFQ-03离线时段", align: "left" }],
  [{ text: "无人机巡田架次", align: "left" }, { text: "14架次", align: "center" }, { text: "+2", align: "center" }, { text: "覆盖5000亩全基地3轮", align: "left" }],
  [{ text: "新采集影像与观测数据量", align: "left" }, { text: "约3.2TB", align: "center" }, { text: "+0.4TB", align: "center" }, { text: "已完成归档与备份", align: "left" }],
  [{ text: "备案申报新增", align: "left" }, { text: "412件", align: "center" }, { text: "+180件", align: "center" }, { text: "播种集中申报期", align: "left" }],
  [{ text: "校验新发现疑点", align: "left" }, { text: "23条", align: "center" }, { text: "+9条", align: "center" }, { text: "以R05面积类、R08地块类为主", align: "left" }],
  [{ text: "疑点销号", align: "left" }, { text: "19条", align: "center" }, { text: "+6条", align: "center" }, { text: "现场核实14条、举证修正5条", align: "left" }],
], [2800, 1600, 1300, 3326]));
items.push(H3("D.5.2  模型产品"));
items.push(tbl(["模型", "当月产品", "推送对象", "精度抽检"], [
  [{ text: "M1长势监测", align: "left" }, { text: "长势分级图2期（上旬/下旬）", align: "left" }, { text: "管理端、片区网格", align: "left" }, { text: "抽检12地块，吻合率91.7%", align: "left" }],
  [{ text: "M2病虫害", align: "left" }, { text: "虫情周报4期（越冬代转活跃）", align: "left" }, { text: "植保条线、网格", align: "left" }, { text: "与灯下诱虫趋势一致", align: "left" }],
  [{ text: "M4生育期", align: "left" }, { text: "苗期识别结果1期", align: "left" }, { text: "管理端", align: "left" }, { text: "抽样吻合率94.2%", align: "left" }],
  [{ text: "M7密度", align: "left" }, { text: "出苗密度估测1期", align: "left" }, { text: "管理端、企业", align: "left" }, { text: "抽检9地块，偏差≤8%", align: "left" }],
  [{ text: "M3/M5/M6/M8", align: "left" }, { text: "按生育期节奏未到发布窗口", align: "left" }, { text: "—", align: "center" }, { text: "—", align: "center" }],
], [1800, 3200, 2000, 2026]));

items.push(H2("D.6  用户服务"));
items.push(tbl(["统计项", "当月数值", "说明"], [
  [{ text: "受理工单", align: "left" }, { text: "37单", align: "center" }, { text: "咨询类21、故障类9、疑点类4、建议类3", align: "left" }],
  [{ text: "按期办结率", align: "left" }, { text: "96.5%", align: "center" }, { text: "超期1单（备件调拨），已升级督办", align: "left" }],
  [{ text: "平均响应时长", align: "left" }, { text: "22分钟", align: "center" }, { text: "P1类18分钟、P2类35分钟", align: "left" }],
  [{ text: "用户回访", align: "left" }, { text: "10户/企业2家", align: "center" }, { text: "满意率100%，收集建议5条", align: "left" }],
  [{ text: "热线接入", align: "left" }, { text: "63通", align: "center" }, { text: "接通率100%，即时解答率82%", align: "left" }],
  [{ text: "培训执行", align: "left" }, { text: "第2期课程开班", align: "center" }, { text: "企业端申报填报专项，到课42人", align: "left" }],
], [2200, 1800, 5026]));

items.push(H2("D.7  问题与改进"));
items.push(tbl(["编号", "问题", "改进措施", "时限", "状态"], [
  [{ text: "WT-2705-01", align: "center" }, { text: "SFQ-03点位受农机通行影响", align: "left" }, { text: "加装警示围栏、列入机械通行提示清单", align: "left" }, { text: "6月10日", align: "center" }, { text: "进行中", align: "center" }],
  [{ text: "WT-2705-02", align: "center" }, { text: "备案高峰期小程序偶发卡顿", align: "left" }, { text: "提交高峰限流与队列优化方案", align: "left" }, { text: "6月15日", align: "center" }, { text: "方案评审中", align: "center" }],
  [{ text: "WT-2705-03", align: "center" }, { text: "部分农户对苗期预警处置流程不熟", align: "left" }, { text: "第3期课程增加实操演练环节", align: "left" }, { text: "6月30日", align: "center" }, { text: "已排期", align: "center" }],
  [{ text: "WT-2705-04", align: "center" }, { text: "个别地块边界与实际播种范围偏差", align: "left" }, { text: "纳入R08疑点专项核实，更新底图", align: "left" }, { text: "7月31日", align: "center" }, { text: "核实中", align: "center" }],
], [1500, 2600, 2900, 1100, 926]));

items.push(H2("D.8  下月重点计划"));
items.push(tbl(["序号", "计划事项", "责任线", "完成标志"], [
  [{ text: "1", align: "center" }, { text: "SFQ-03警示围栏加装与机械通行提示落地", align: "left" }, { text: "装备保障线", align: "center" }, { text: "现场验收照片", align: "left" }],
  [{ text: "2", align: "center" }, { text: "申报高峰限流优化上线", align: "left" }, { text: "平台保障线", align: "center" }, { text: "版本发布记录", align: "left" }],
  [{ text: "3", align: "center" }, { text: "第3期课程（农户专场2场）开班", align: "left" }, { text: "用户支持线", align: "center" }, { text: "签到与考核记录", align: "left" }],
  [{ text: "4", align: "center" }, { text: "M2病虫害模型夏初加密预报上线", align: "left" }, { text: "模型运行线", align: "center" }, { text: "首期周报发布", align: "left" }],
  [{ text: "5", align: "center" }, { text: "半年度备份恢复演练（含异地副本抽验）", align: "left" }, { text: "数据安全线", align: "center" }, { text: "演练记录单", align: "left" }],
  [{ text: "6", align: "center" }, { text: "底图v1阶段更新（R08专项核实结果入库）", align: "left" }, { text: "数据服务线", align: "center" }, { text: "底图变更说明", align: "left" }],
], [800, 3800, 1800, 2626]));
items.push(tgap());

items.push(H1("附录E  年度培训课程详细大纲"));
items.push(p(["每服务年度按四期课程组织培训，覆盖网格员、企业用户、农户与局方管理人员四类对象。以下为各期课程的标准大纲，实际开班前一周发布当期课表，课程内容根据上期评估结果滚动修订。"]));
items.push(H2("E.1  第一期：平台基础操作（网格员专场）"));
items.push(tbl(["单元", "课程内容", "课时", "形式", "考核"], [
  [{ text: "1", align: "center" }, { text: "项目总览与一张网运行逻辑", align: "left" }, { text: "1", align: "center" }, { text: "讲授", align: "center" }, { text: "随堂问答", align: "center" }],
  [{ text: "2", align: "center" }, { text: "管理端功能走查（建档、地块、装备、工单）", align: "left" }, { text: "2", align: "center" }, { text: "讲授+演示", align: "center" }, { text: "上机操作", align: "center" }],
  [{ text: "3", align: "center" }, { text: "三码关联与档案维护实务", align: "left" }, { text: "2", align: "center" }, { text: "实操", align: "center" }, { text: "案例作业", align: "center" }],
  [{ text: "4", align: "center" }, { text: "双向校验疑点核实流程与取证规范", align: "left" }, { text: "2", align: "center" }, { text: "案例教学", align: "center" }, { text: "情景演练", align: "center" }],
  [{ text: "5", align: "center" }, { text: "巡查打卡与装备观察职责", align: "left" }, { text: "1", align: "center" }, { text: "实操", align: "center" }, { text: "现场打卡测试", align: "center" }],
  [{ text: "6", align: "center" }, { text: "工单流转与销号要求", align: "left" }, { text: "1", align: "center" }, { text: "讲授+实操", align: "center" }, { text: "上机操作", align: "center" }],
  [{ text: "7", align: "center" }, { text: "结业考核（理论30分+实操70分）", align: "left" }, { text: "1", align: "center" }, { text: "闭卷+上机", align: "center" }, { text: "≥80分通过", align: "center" }],
], [900, 4200, 900, 1500, 1526]));
items.push(H2("E.2  第二期：申报填报与企业应用（企业专场）"));
items.push(tbl(["单元", "课程内容", "课时", "形式", "考核"], [
  [{ text: "1", align: "center" }, { text: "备案申报全流程与常见退回原因", align: "left" }, { text: "1.5", align: "center" }, { text: "讲授+演示", align: "center" }, { text: "上机操作", align: "center" }],
  [{ text: "2", align: "center" }, { text: "生产过程填报（播种、去雄、收获）要点", align: "left" }, { text: "2", align: "center" }, { text: "实操", align: "center" }, { text: "案例作业", align: "center" }],
  [{ text: "3", align: "center" }, { text: "收购与产加销数据填报", align: "left" }, { text: "1.5", align: "center" }, { text: "讲授+实操", align: "center" }, { text: "上机操作", align: "center" }],
  [{ text: "4", align: "center" }, { text: "企业看板与订单进度查询", align: "left" }, { text: "1", align: "center" }, { text: "演示", align: "center" }, { text: "随堂问答", align: "center" }],
  [{ text: "5", align: "center" }, { text: "数据责任与更正留痕要求", align: "left" }, { text: "1", align: "center" }, { text: "讲授", align: "center" }, { text: "随堂问答", align: "center" }],
  [{ text: "6", align: "center" }, { text: "结业考核", align: "left" }, { text: "1", align: "center" }, { text: "上机", align: "center" }, { text: "≥80分通过", align: "center" }],
], [900, 4200, 900, 1500, 1526]));
items.push(H2("E.3  第三期：农事操作与预警响应（农户专场，分片区2场）"));
items.push(tbl(["单元", "课程内容", "课时", "形式", "考核"], [
  [{ text: "1", align: "center" }, { text: "小程序使用：登录、提醒查看、反馈上报", align: "left" }, { text: "1", align: "center" }, { text: "手把手实操", align: "center" }, { text: "现场操作", align: "center" }],
  [{ text: "2", align: "center" }, { text: "各类预警的含义与农事响应动作", align: "left" }, { text: "1.5", align: "center" }, { text: "图解讲授", align: "center" }, { text: "情景问答", align: "center" }],
  [{ text: "3", align: "center" }, { text: "去雄去杂期质量要求与配合事项", align: "left" }, { text: "1", align: "center" }, { text: "讲授", align: "center" }, { text: "随堂问答", align: "center" }],
  [{ text: "4", align: "center" }, { text: "装备保护与异常上报", align: "left" }, { text: "0.5", align: "center" }, { text: "讲授", align: "center" }, { text: "随堂问答", align: "center" }],
  [{ text: "5", align: "center" }, { text: "现场答疑与满意度问卷", align: "left" }, { text: "1", align: "center" }, { text: "开放答疑", align: "center" }, { text: "问卷回收", align: "center" }],
], [900, 4200, 900, 1500, 1526]));
items.push(H2("E.4  第四期：管理与决策应用（局方专场）"));
items.push(tbl(["单元", "课程内容", "课时", "形式", "考核"], [
  [{ text: "1", align: "center" }, { text: "基地运行态势总览与指标解读", align: "left" }, { text: "1.5", align: "center" }, { text: "讲授+演示", align: "center" }, { text: "随堂问答", align: "center" }],
  [{ text: "2", align: "center" }, { text: "考核看板、疑点督办与调度功能", align: "left" }, { text: "2", align: "center" }, { text: "实操", align: "center" }, { text: "上机操作", align: "center" }],
  [{ text: "3", align: "center" }, { text: "报告体系使用（日报/周报/月报/专题）", align: "left" }, { text: "1.5", align: "center" }, { text: "演示", align: "center" }, { text: "随堂问答", align: "center" }],
  [{ text: "4", align: "center" }, { text: "年度考核指标与SLA对照解读", align: "left" }, { text: "1", align: "center" }, { text: "讲授", align: "center" }, { text: "随堂问答", align: "center" }],
  [{ text: "5", align: "center" }, { text: "座谈：功能优化需求征集", align: "left" }, { text: "1", align: "center" }, { text: "座谈", align: "center" }, { text: "需求清单", align: "center" }],
], [900, 4200, 900, 1500, 1526]));
items.push(H2("E.5  跟岗陪练与知识转移"));
items.push(p(["除集中授课外，运行期内按月安排采购人指定人员跟岗陪练，参与日巡检、疑点核实、工单处置等真实业务，实行一人一册《跟岗记录册》，由带岗人签字确认。2029年起逐步提高陪练频次与深度，2030年移交前完成关键岗位顶岗验证，确保采购人具备自主运行能力。"]));
items.push(tbl(["年度", "陪练重点", "目标能力", "验证方式"], [
  [{ text: "2027", align: "center" }, { text: "日巡检、工单流转、疑点核实基础操作", align: "left" }, { text: "能独立完成日常值守动作", align: "left" }, { text: "跟岗记录册+抽考", align: "left" }],
  [{ text: "2028", align: "center" }, { text: "疑点裁定、模型产品研判、报告编制", align: "left" }, { text: "能编制月报并组织疑点裁定", align: "left" }, { text: "月报试编+评审", align: "left" }],
  [{ text: "2029", align: "center" }, { text: "演练组织、应急处置指挥、培训授课", align: "left" }, { text: "能独立组织半年度演练", align: "left" }, { text: "演练现场验证", align: "left" }],
  [{ text: "2030", align: "center" }, { text: "全流程顶岗、移交接验收", align: "left" }, { text: "具备自主运行能力", align: "left" }, { text: "顶岗验证记录", align: "left" }],
], [1100, 3200, 2500, 2226]));
items.push(H2("E.6  培训教材与课件清单"));
items.push(tbl(["类别", "名称", "使用对象", "更新频率"], [
  [{ text: "手册", align: "center" }, { text: "《设备维护手册》SOP-A", align: "left" }, { text: "运维与网格员", align: "center" }, { text: "每年修订", align: "center" }],
  [{ text: "手册", align: "center" }, { text: "《农事操作手册》SOP-B", align: "left" }, { text: "农户与网格员", align: "center" }, { text: "每年修订", align: "center" }],
  [{ text: "课件", align: "center" }, { text: "第一期课程全套课件与上机环境", align: "left" }, { text: "网格员", align: "center" }, { text: "每期更新", align: "center" }],
  [{ text: "课件", align: "center" }, { text: "第二期课程全套课件与练习数据", align: "left" }, { text: "企业用户", align: "center" }, { text: "每期更新", align: "center" }],
  [{ text: "课件", align: "center" }, { text: "第三期图解折页与短视频", align: "left" }, { text: "农户", align: "center" }, { text: "每年更新", align: "center" }],
  [{ text: "课件", align: "center" }, { text: "第四期管理层专题材料", align: "left" }, { text: "局方人员", align: "center" }, { text: "每期更新", align: "center" }],
  [{ text: "题库", align: "center" }, { text: "各期结业考核题库（含答案与评分标准）", align: "left" }, { text: "培训组织", align: "center" }, { text: "每年扩充", align: "center" }],
  [{ text: "话术", align: "center" }, { text: "热线应答标准话术与FAQ索引", align: "left" }, { text: "值守人员", align: "center" }, { text: "每半年更新", align: "center" }],
], [1300, 4000, 2000, 1726]));
items.push(tgap());

items.push(H1("附录F  SLA 考核计分细则"));
items.push(p(["十项SLA按月考核、按年汇总，年度考核得分作为履约评价与付款挂钩依据。计分采用百分制，各项权重与扣分规则如下，数据来源以平台运行台账为准，采购人可随时抽查复核。"]));
items.push(H2("F.1  指标权重与计分规则"));
items.push(tbl(["编号", "指标", "权重", "计分规则", "数据来源"], [
  [{ text: "SLA-01", align: "center" }, { text: "平台可用率", align: "left" }, { text: "15", align: "center" }, { text: "达标得满分；每低0.1pp扣2分", align: "left" }, { text: "监控台账", align: "center" }],
  [{ text: "SLA-02", align: "center" }, { text: "P1故障响应", align: "left" }, { text: "10", align: "center" }, { text: "达标满分；每超时1次扣3分", align: "left" }, { text: "工单台账", align: "center" }],
  [{ text: "SLA-03", align: "center" }, { text: "P1故障恢复", align: "left" }, { text: "10", align: "center" }, { text: "达标满分；每超时1次扣3分", align: "left" }, { text: "工单台账", align: "center" }],
  [{ text: "SLA-04", align: "center" }, { text: "装备在线率", align: "left" }, { text: "15", align: "center" }, { text: "达标满分；每低1pp扣2分", align: "left" }, { text: "装备台账", align: "center" }],
  [{ text: "SLA-05", align: "center" }, { text: "数据完整率", align: "left" }, { text: "10", align: "center" }, { text: "达标满分；每低1pp扣2分", align: "left" }, { text: "采集台账", align: "center" }],
  [{ text: "SLA-06", align: "center" }, { text: "疑点办结率", align: "left" }, { text: "10", align: "center" }, { text: "达标满分；每低2pp扣1分", align: "left" }, { text: "校验台账", align: "center" }],
  [{ text: "SLA-07", align: "center" }, { text: "工单办结率", align: "left" }, { text: "10", align: "center" }, { text: "达标满分；每低1pp扣1分", align: "left" }, { text: "工单台账", align: "center" }],
  [{ text: "SLA-08", align: "center" }, { text: "培训完成率", align: "left" }, { text: "5", align: "center" }, { text: "每缺1期扣2分，补开不再扣", align: "left" }, { text: "培训台账", align: "center" }],
  [{ text: "SLA-09", align: "center" }, { text: "备份成功率", align: "left" }, { text: "5", align: "center" }, { text: "每次失败扣1分，当日补救后减半", align: "left" }, { text: "备份台账", align: "center" }],
  [{ text: "SLA-10", align: "center" }, { text: "报告及时率", align: "left" }, { text: "10", align: "center" }, { text: "每次迟交扣2分", align: "left" }, { text: "交付台账", align: "center" }],
], [1100, 2200, 900, 3200, 1626]));
items.push(H2("F.2  考核流程与申诉"));
items.push(p(["月度考核由我方在次月10日前随月报提交自评表，采购人10个工作日内确认或提出异议；年度考核汇总12个月得分并按权重计算年度履约得分。对扣分项存在争议的，可在收到结果5个工作日内提出申诉，双方共同核对原始台账后裁定，裁定过程与结论留痕归档。因采购人或第三方原因导致的未达标（如停电、断网、装备人为损坏等），经确认后不计入我方考核。"]));
items.push(H2("F.3  计分示例"));
items.push(p(["以2027年5月样例月报数据为例：十项指标全部达标，月度得分100分；其中SLA-04实测96.8%高于下限但接近下限，按规则不扣分，但在月报中作风险提示。若某月装备在线率实测93%，则扣4分，月度得分96分，同时触发整改要求，连续两个月低于95%将按合同违约条款处理。"]));
items.push(tgap());

items.push(H1("附录G  装备运维分工与耗材备件清单"));
items.push(H2("G.1  存量装备运维分工表"));
items.push(p(["存量五情监测装备按“谁运行、谁巡检、谁报修”原则分工：日常巡查以网格员为主，专业保养与维修以我方运维人员为主，采购人负责协调进场与监督。逐类分工如下。"]));
items.push(tbl(["装备类别", "数量", "巡检内容", "保养周期", "分工"], [
  [{ text: "机场及长势无人机", align: "left" }, { text: "1套", align: "center" }, { text: "机场状态、航线任务、机身与电池、起降测试", align: "left" }, { text: "月巡检＋季保养", align: "center" }, { text: "我方为主", align: "center" }],
  [{ text: "全景长势监测站", align: "left" }, { text: "5套", align: "center" }, { text: "镜头清洁、供电、回传、成像质量抽检", align: "left" }, { text: "月巡检", align: "center" }, { text: "我方为主", align: "center" }],
  [{ text: "虫情测报灯", align: "left" }, { text: "2套", align: "center" }, { text: "灯管、接虫盘、清虫、识别仓清洁", align: "left" }, { text: "月巡检＋季耗材", align: "center" }, { text: "我方为主", align: "center" }],
  [{ text: "孢子捕捉仪", align: "left" }, { text: "1套", align: "center" }, { text: "载玻片更换、镜检仓清洁、拍摄质量", align: "left" }, { text: "月巡检＋季耗材", align: "center" }, { text: "我方为主", align: "center" }],
  [{ text: "墒肥情监测站", align: "left" }, { text: "4套", align: "center" }, { text: "传感器埋设状态、探头清洁、供电、标定", align: "left" }, { text: "月巡检＋半年校准", align: "center" }, { text: "我方为主", align: "center" }],
  [{ text: "小气象站", align: "left" }, { text: "2套", align: "center" }, { text: "风向风速、温湿光照传感器、防雷接地", align: "left" }, { text: "月巡检＋年校准", align: "center" }, { text: "我方为主", align: "center" }],
  [{ text: "国产化服务器", align: "left" }, { text: "1套", align: "center" }, { text: "机房环境、硬件健康、系统与进程", align: "left" }, { text: "日巡检＋月保养", align: "center" }, { text: "我方为主", align: "center" }],
  [{ text: "网格配合", align: "left" }, { text: "16片区", align: "center" }, { text: "外观观察、周边环境、异常上报（不动手拆装）", align: "left" }, { text: "随日常巡查", align: "center" }, { text: "网格员", align: "center" }],
], [2400, 1000, 3200, 1500, 926]));
items.push(H2("G.2  备件与耗材清单"));
items.push(tbl(["类别", "名称", "适用装备", "库存策略", "更换周期"], [
  [{ text: "耗材", align: "center" }, { text: "虫情测报灯灯管", align: "left" }, { text: "虫情测报灯", align: "left" }, { text: "常备≥4支", align: "center" }, { text: "按寿命到期", align: "center" }],
  [{ text: "耗材", align: "center" }, { text: "孢子捕捉载玻片", align: "left" }, { text: "孢子捕捉仪", align: "left" }, { text: "常备≥100片", align: "center" }, { text: "按采样节奏", align: "center" }],
  [{ text: "耗材", align: "center" }, { text: "清洁镜头套装", align: "left" }, { text: "长势/全景类", align: "left" }, { text: "常备2套", align: "center" }, { text: "随巡检消耗", align: "center" }],
  [{ text: "耗材", align: "center" }, { text: "密封胶圈/线缆防水套", align: "left" }, { text: "户外站点通用", align: "left" }, { text: "常备一批", align: "center" }, { text: "损坏即换", align: "center" }],
  [{ text: "备件", align: "center" }, { text: "太阳能板与蓄电池", align: "left" }, { text: "户外站点", align: "left" }, { text: "关键备件1套", align: "center" }, { text: "损坏即换", align: "center" }],
  [{ text: "备件", align: "center" }, { text: "物联通信模组/SIM卡", align: "left" }, { text: "户外站点", align: "left" }, { text: "备卡≥5张", align: "center" }, { text: "损坏即换", align: "center" }],
  [{ text: "备件", align: "center" }, { text: "墒情传感器探头", align: "left" }, { text: "墒肥情监测站", align: "left" }, { text: "备件≥1支", align: "center" }, { text: "损坏即换", align: "center" }],
  [{ text: "备件", align: "center" }, { text: "无人机电池组", align: "left" }, { text: "长势无人机", align: "left" }, { text: "循环备组", align: "center" }, { text: "按充放次数", align: "center" }],
  [{ text: "备件", align: "center" }, { text: "服务器硬盘", align: "left" }, { text: "国产化服务器", align: "left" }, { text: "RAID热备＋冷备1块", align: "center" }, { text: "故障即换", align: "center" }],
  [{ text: "备件", align: "center" }, { text: "边缘网关设备", align: "left" }, { text: "户外站点", align: "left" }, { text: "备件≥1台", align: "center" }, { text: "故障即换", align: "center" }],
], [1100, 2800, 2200, 1800, 1126]));
items.push(p(["备件耗材设基地现场小库房与本地仓库两级存放，出入库全部登记（对应第14章备件管理制度），每半年盘点一次并向采购人提交盘点报告。"]));
items.push(tgap());

items.push(H1("附录H  应急处置速查卡"));
items.push(p(["以下速查卡提炼各应急预案的关键动作序列，供值守人员与网格员在突发情况下快速取用。完整流程以第二十二章应急预案及配套演练记录为准。"]));
items.push(H2("H.1  平台断网/断电速查卡"));
items.push(tbl(["步骤", "动作", "责任人", "时限"], [
  [{ text: "1", align: "center" }, { text: "监控确认告警，判定影响范围（单应用/整机/机房级）", align: "left" }, { text: "值守人员", align: "center" }, { text: "5分钟内", align: "center" }],
  [{ text: "2", align: "center" }, { text: "上报P1工单并通知项目负责人", align: "left" }, { text: "值守人员", align: "center" }, { text: "同步进行", align: "center" }],
  [{ text: "3", align: "center" }, { text: "确认UPS接管状态与剩余供电时间", align: "left" }, { text: "运维人员", align: "center" }, { text: "10分钟内", align: "center" }],
  [{ text: "4", align: "center" }, { text: "联系机房/供电方核实原因与预计恢复时间", align: "left" }, { text: "运维人员", align: "center" }, { text: "20分钟内", align: "center" }],
  [{ text: "5", align: "center" }, { text: "预计超2小时启动降级运行预案（缓存补传机制）", align: "left" }, { text: "平台线负责人", align: "center" }, { text: "30分钟内", align: "center" }],
  [{ text: "6", align: "center" }, { text: "恢复后核对数据完整性，触发补传与校验", align: "left" }, { text: "运维＋数据线", align: "center" }, { text: "恢复后1小时", align: "center" }],
  [{ text: "7", align: "center" }, { text: "填写事件报告，纳入月报", align: "left" }, { text: "平台线负责人", align: "center" }, { text: "2日内", align: "center" }],
], [800, 4300, 1900, 2026]));
items.push(H2("H.2  装备批量离线速查卡"));
items.push(tbl(["步骤", "动作", "责任人", "时限"], [
  [{ text: "1", align: "center" }, { text: "确认离线清单与分布（单点/连片/全类）", align: "left" }, { text: "值守人员", align: "center" }, { text: "30分钟内", align: "center" }],
  [{ text: "2", align: "center" }, { text: "排查通信运营商侧故障可能性", align: "left" }, { text: "运维人员", align: "center" }, { text: "1小时内", align: "center" }],
  [{ text: "3", align: "center" }, { text: "连片离线派现场组，单点离线派工单", align: "left" }, { text: "装备线负责人", align: "center" }, { text: "当日", align: "center" }],
  [{ text: "4", align: "center" }, { text: "现场检查供电、天线、模组并处置", align: "left" }, { text: "现场运维", align: "center" }, { text: "E2级24小时", align: "center" }],
  [{ text: "5", align: "center" }, { text: "通知网格员临时人工观测替代", align: "left" }, { text: "片区负责人", align: "center" }, { text: "同步", align: "center" }],
  [{ text: "6", align: "center" }, { text: "恢复后验证数据回传并登记台账", align: "left" }, { text: "运维人员", align: "center" }, { text: "恢复当日", align: "center" }],
], [800, 4300, 1900, 2026]));
items.push(H2("H.3  数据异常/丢失速查卡"));
items.push(tbl(["步骤", "动作", "责任人", "时限"], [
  [{ text: "1", align: "center" }, { text: "冻结相关数据接口，防止异常数据扩散", align: "left" }, { text: "数据线负责人", align: "center" }, { text: "立即", align: "center" }],
  [{ text: "2", align: "center" }, { text: "评估影响范围（时间窗/对象/表）", align: "left" }, { text: "数据线负责人", align: "center" }, { text: "1小时内", align: "center" }],
  [{ text: "3", align: "center" }, { text: "从最近备份集比对，确定恢复方案", align: "left" }, { text: "运维人员", align: "center" }, { text: "2小时内", align: "center" }],
  [{ text: "4", align: "center" }, { text: "执行恢复并在测试环境验证后切换", align: "left" }, { text: "运维人员", align: "center" }, { text: "按RTO目标", align: "center" }],
  [{ text: "5", align: "center" }, { text: "重跑校验任务，核对疑点清单", align: "left" }, { text: "数据线", align: "center" }, { text: "恢复当日", align: "center" }],
  [{ text: "6", align: "center" }, { text: "根因分析并提交改进项", align: "left" }, { text: "项目负责人", align: "center" }, { text: "3日内", align: "center" }],
], [800, 4300, 1900, 2026]));
items.push(H2("H.4  灾害天气前后速查卡"));
items.push(tbl(["阶段", "动作", "责任人"], [
  [{ text: "预警发布", align: "center" }, { text: "接收气象预警，评估对装备与基地影响", align: "left" }, { text: "值守人员", align: "center" }],
  [{ text: "灾前", align: "left" }, { text: "加固检查通知、无人机机场防护、关键数据即时备份", align: "left" }, { text: "运维人员", align: "center" }],
  [{ text: "灾中", align: "left" }, { text: "加密监控告警值守，M3灾害模型加密推演", align: "left" }, { text: "值守＋模型线", align: "center" }],
  [{ text: "灾后24h", align: "left" }, { text: "装备逐点检查、离线清单派单、损失记录", align: "left" }, { text: "现场运维", align: "center" }],
  [{ text: "灾后72h", align: "left" }, { text: "农损初步评估上报、恢复进度跟踪", align: "left" }, { text: "项目负责人", align: "center" }],
  [{ text: "复盘", align: "left" }, { text: "灾害事件报告与改进项纳入台账", align: "left" }, { text: "各条线", align: "center" }],
], [1500, 5000, 2526]));
items.push(H2("H.5  安全事件速查卡"));
items.push(tbl(["步骤", "动作", "责任人", "时限"], [
  [{ text: "1", align: "center" }, { text: "发现异常登录/攻击/泄露迹象立即上报", align: "left" }, { text: "任何人员", align: "center" }, { text: "立即", align: "center" }],
  [{ text: "2", align: "center" }, { text: "隔离受影响账号或主机，保留证据", align: "left" }, { text: "安全负责人", align: "center" }, { text: "30分钟内", align: "center" }],
  [{ text: "3", align: "center" }, { text: "评估数据泄露范围，确定通知对象", align: "left" }, { text: "安全负责人", align: "center" }, { text: "2小时内", align: "center" }],
  [{ text: "4", align: "center" }, { text: "向采购人书面报告，重大事件按规定报属地监管", align: "left" }, { text: "项目负责人", align: "center" }, { text: "24小时内", align: "center" }],
  [{ text: "5", align: "center" }, { text: "消除隐患、强制改密、修复漏洞", align: "left" }, { text: "运维人员", align: "center" }, { text: "当日", align: "center" }],
  [{ text: "6", align: "center" }, { text: "事件报告与整改验证归档", align: "left" }, { text: "安全负责人", align: "center" }, { text: "5日内", align: "center" }],
], [800, 4300, 1900, 2026]));
items.push(tgap());

items.push(H1("附录I  例会与年度大事记模板"));
items.push(H2("I.1  月度运行例会议题模板"));
items.push(p(["月度例会于每月10日前召开（与月报提交衔接），采购人、项目负责人、各条线负责人参加，标准议题如下，可按当月情况增补专项议题。"]));
items.push(tbl(["序号", "标准议题", "汇报材料"], [
  [{ text: "1", align: "center" }, { text: "上月SLA实测与考核得分确认", align: "left" }, { text: "月报D.2节+自评表", align: "left" }],
  [{ text: "2", align: "center" }, { text: "平台与装备运行异常复盘", align: "left" }, { text: "事件报告", align: "left" }],
  [{ text: "3", align: "center" }, { text: "疑点处置与督办事项进展", align: "left" }, { text: "疑点台账", align: "left" }],
  [{ text: "4", align: "center" }, { text: "模型产品与精度抽检结果", align: "left" }, { text: "月报D.5节", align: "left" }],
  [{ text: "5", align: "center" }, { text: "用户服务与投诉处理情况", align: "left" }, { text: "服务台账", align: "left" }],
  [{ text: "6", align: "center" }, { text: "当月问题改进清单逐项过账", align: "left" }, { text: "改进台账", align: "left" }],
  [{ text: "7", align: "center" }, { text: "下月重点计划与农时保障安排", align: "left" }, { text: "月报D.8节", align: "left" }],
  [{ text: "8", align: "center" }, { text: "采购人意见与临时任务布置", align: "left" }, { text: "会议纪要", align: "left" }],
], [800, 4600, 3626]));
items.push(H2("I.2  2027年度运行大事记模板（逐月里程碑）"));
items.push(tbl(["月份", "运行里程碑", "关键交付"], [
  [{ text: "1月", align: "center" }, { text: "服务启动、进场交接、制度宣贯", align: "left" }, { text: "启动报告、制度包", align: "left" }],
  [{ text: "2月", align: "center" }, { text: "底图v1初稿编制、建档立卡推进", align: "left" }, { text: "底图初稿、建档进度周报", align: "left" }],
  [{ text: "3月", align: "center" }, { text: "春备耕保障、装备全面巡检保养", align: "left" }, { text: "装备巡检报告", align: "left" }],
  [{ text: "4月", align: "center" }, { text: "播种期专项保障、备案申报高峰支撑", align: "left" }, { text: "播种期运行专报", align: "left" }],
  [{ text: "5月", align: "center" }, { text: "苗期管理、第2期课程开班", align: "left" }, { text: "月报样例（附录D）", align: "left" }],
  [{ text: "6月", align: "center" }, { text: "半年演练（备份恢复）、底图v1阶段更新", align: "left" }, { text: "演练记录、底图变更说明", align: "left" }],
  [{ text: "7月", align: "center" }, { text: "去雄去杂专项核查、M6模型全负荷运行", align: "left" }, { text: "去雄专项报告", align: "left" }],
  [{ text: "8月", align: "center" }, { text: "花期相遇预报服务、灾情加密监测", align: "left" }, { text: "花期服务记录", align: "left" }],
  [{ text: "9月", align: "center" }, { text: "收获期产量预测、M5模型校验准备", align: "left" }, { text: "产量预测报告", align: "left" }],
  [{ text: "10月", align: "center" }, { text: "实收校验、产加销数据填报支撑", align: "left" }, { text: "校验报告", align: "left" }],
  [{ text: "11月", align: "center" }, { text: "年度考核准备、半年度第二次演练", align: "left" }, { text: "考核自评材料", align: "left" }],
  [{ text: "12月", align: "center" }, { text: "年度考核、归档移交、次年计划审定", align: "left" }, { text: "年度运行报告、归档集", align: "left" }],
], [1100, 4300, 3626]));
items.push(H2("I.3  会议纪要要素"));
items.push(tbl(["要素", "要求"], [
  [{ text: "会议信息", align: "left" }, { text: "时间、地点、主持人、参会人员签到", align: "left" }],
  [{ text: "议题与结论", align: "left" }, { text: "逐议题记录讨论要点与明确结论", align: "left" }],
  [{ text: "任务清单", align: "left" }, { text: "每项任务明确责任人、时限、验收标准", align: "left" }],
  [{ text: "争议与裁定", align: "left" }, { text: "记录争议事项及最终裁定意见", align: "left" }],
  [{ text: "纪要签发", align: "left" }, { text: "会后2个工作日内签发，双方确认存档", align: "left" }],
], [2200, 6826]));
items.push(tgap());

module.exports = items;
