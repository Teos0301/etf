// 第三部分 实施计划与进度安排 第十一章~第十三章
const { t, ph, H1, H2, H3, H4, p, pn, b, b2, note, caption, tbl, tgap } = require("./helpers");

const items = [];

items.push(H1("第十一章  软件开发实施计划"));
items.push(H2("11.1  开发范围与里程碑"));
items.push(tbl(["里程碑", "时间（首年）", "交付内容"], [
  ["M1 需求与设计冻结", { text: "2月底", align: "center" }, { text: "需求规格说明书、概要/详细设计", align: "left" }],
  ["M2 数据底座可用", { text: "3月底", align: "center" }, { text: "五类主题库、数据字典、接入服务", align: "left" }],
  ["M3 管控核心可用", { text: "5月底", align: "center" }, { text: "建档、网格、校验引擎（R01—R18）", align: "left" }],
  ["M4 全功能联调", { text: "6月上旬", align: "center" }, { text: "驾驶舱、工单、报表、协同应用", align: "left" }],
  ["M5 上线试运行", { text: "6月底", align: "center" }, { text: "试运行环境与报告", align: "left" }],
  ["M6 验收版本", { text: "11月底", align: "center" }, { text: "首年验收版本与文档", align: "left" }],
], [2600, 2000, 4426]));
items.push(tgap());
items.push(H2("11.2  开发管理"));
items.push(p(["采用迭代开发（两周一迭代），迭代评审由采购人代表参加；代码版本库管理、每日构建、关键功能单元测试覆盖；开发进度每周五纳入周例会报告。"]));
items.push(H3("11.2.1  迭代计划（首年建设期）"));
items.push(tbl(["迭代", "时间", "迭代目标", "评审要点"], [
  ["S1", { text: "3月上—3月下", align: "center" }, { text: "数据底座＋IF01/IF02接口", align: "left" }, { text: "库表与接口联测", align: "left" }],
  ["S2", { text: "4月上—4月下", align: "center" }, { text: "建档立卡＋网格管理", align: "left" }, { text: "建档流程演示", align: "left" }],
  ["S3", { text: "5月上—5月下", align: "center" }, { text: "校验引擎R01—R18＋工单", align: "left" }, { text: "规则触发演示", align: "left" }],
  ["S4", { text: "5月下—6月上", align: "center" }, { text: "驾驶舱＋报表＋模型服务接入", align: "left" }, { text: "产品输出验证", align: "left" }],
  ["S5", { text: "6月上—6月下", align: "center" }, { text: "协同应用＋小程序扩展＋性能优化", align: "left" }, { text: "全功能联调", align: "left" }],
  ["S6", { text: "7月—8月滚动", align: "center" }, { text: "试运行问题修复＋M6/M7首轮训练", align: "left" }, { text: "问题清零评审", align: "left" }],
], [900, 2200, 3800, 2126]));
items.push(H2("11.3  模型开发专项"));
items.push(p(["M6去雄去杂、M7密度测算为新建算子，实施专项管理：首年生产季完成样本采集（不少于2000个标注样本）、首轮训练与试点网格验证；第二季完成精度提升至承诺指标。M1—M5、M8深化工作与存量系统同步开展，接口标准化后接入统一产品服务。"]));

items.push(H1("第十二章  数据建档与采集实施计划"));
items.push(H2("12.1  首轮建档计划"));
items.push(tbl(["阶段", "时间", "内容", "量化目标"], [
  ["准备", { text: "4月上旬", align: "center" }, { text: "底册准备、片区台账、采集培训", align: "left" }, { text: "片区台账与任务单发放", align: "left" }],
  ["攻坚", { text: "4月中—6月中", align: "center" }, { text: "3—4组并行入户：信息采集、地块绑定、发码", align: "left" }, { text: "累计完成≥90%", align: "left" }],
  ["收尾", { text: "6月中—7月", align: "center" }, { text: "疑难户处理、校验疑点整改、台账发布", align: "left" }, { text: "1600户100%建档", align: "left" }],
  ["复核", { text: "次年起每年Q1—Q2", align: "center" }, { text: "年度复核与变更更新", align: "left" }, { text: "台账版本更新", align: "left" }],
], [1000, 1800, 3600, 2626]));
items.push(tgap());
items.push(H2("12.2  采集质量管理"));
items.push(p(["执行“当日回传、次日复核、疑点限期整改”：片区负责人每日复核当日采集数据，复核比例≥20%；校验疑点按三级处置流程整改；建档结束后组织交叉抽查（每片区≥30户）确保质量。"]));
items.push(H2("12.3  村组协调配合"));
items.push(p(["建档采集按村组集中时段安排（避开农忙），依托项目专班与村两委提前发布采集公告；对进城务工等特殊农户提供电话预约、委托代办等弹性安排。"]));

items.push(H1("第十三章  系统集成与联调计划"));
items.push(H2("13.1  集成事项清单"));
items.push(tbl(["集成事项", "对接对象", "完成时限", "验证标准"], [
  ["统一用户集成", { text: "存量平台用户中心、小程序", align: "left" }, { text: "4月底", align: "center" }, { text: "四类用户单点登录", align: "left" }],
  ["底图与编码集成", { text: "2025年度上图成果", align: "left" }, { text: "4月底", align: "center" }, { text: "映射无损、拓扑通过", align: "left" }],
  ["备案数据对接", { text: "县域种子备案业务管理系统", align: "left" }, { text: "5月上旬", align: "center" }, { text: "R05比对可运行", align: "left" }],
  ["监测数据对接", { text: "五情监测站存量装备", align: "left" }, { text: "5月中旬", align: "center" }, { text: "完整率≥95%", align: "left" }],
  ["遥感服务对接", { text: "遥感应用服务系统", align: "left" }, { text: "5月中旬", align: "center" }, { text: "成果按期入库", align: "left" }],
  ["装备接入", { text: "新购装备（30日内交付）", align: "left" }, { text: "签约后30日", align: "center" }, { text: "轨迹/参数回传正常", align: "left" }],
  ["模型产品集成", { text: "M1—M8产品服务", align: "left" }, { text: "6月上旬", align: "center" }, { text: "产品接口联测通过", align: "left" }],
], [2600, 2800, 1600, 2026]));
items.push(tgap());
items.push(H2("13.2  联调组织"));
items.push(p(["按“单接口联调→链路联调→场景联调”三级推进；每个场景编写联调用例（含正常流与异常流），联调记录双方签字；联调期间发现的接口变更按变更管理流程处理。"]));
items.push(H2("13.3  数据一致性验证"));
items.push(p(["联调完成后开展数据一致性专项验证：以备案面积、地块面积、遥感面积三方抽样比对（≥100个地块），验证R05/R06链路正确；以装备台账与实际点位抽样核对（≥30%），验证设备码链路正确。"]));
items.push(H3("13.3.1  场景联调用例（摘要）"));
items.push(tbl(["用例编号", "场景", "链路", "通过判据"], [
  ["TC01", { text: "农户备案申报→自动比对→台账更新", align: "left" }, { text: "我来备案→R05→底图", align: "left" }, { text: "偏差>5%生成预警", align: "left" }],
  ["TC02", { text: "巡田影像→网格归集→长势更新", align: "left" }, { text: "机场→M1→驾驶舱", align: "left" }, { text: "影像网格归属正确", align: "left" }],
  ["TC03", { text: "灾害预警→工单→处置销号", align: "left" }, { text: "M3→工单→回传", align: "left" }, { text: "全流程≤24h闭环", align: "left" }],
  ["TC04", { text: "去雄影像识别→疑点派发→核查反馈", align: "left" }, { text: "M6→网格员→复核", align: "left" }, { text: "疑点处置留痕完整", align: "left" }],
  ["TC05", { text: "企业填报→逻辑校验→调度报表", align: "left" }, { text: "我来报→R15/R16→M8", align: "left" }, { text: "异常量触发疑点", align: "left" }],
  ["TC06", { text: "作业轨迹回传→面积核算→台账更新", align: "left" }, { text: "装备→作业协同→台账", align: "left" }, { text: "面积核算偏差≤3%", align: "left" }],
  ["TC07", { text: "户档变更→三码联动→小程序同步", align: "left" }, { text: "户档→关联库→小程序", align: "left" }, { text: "三码关联一致", align: "left" }],
  ["TC08", { text: "装备离线→告警→运维工单", align: "left" }, { text: "R11→工单→恢复", align: "left" }, { text: "24小时内恢复", align: "left" }],
], [1200, 3400, 2400, 2026]));

module.exports = items;
