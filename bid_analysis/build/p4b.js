// 第四部分 技术运行服务方案 第四章~第六章
const { t, ph, H1, H2, H3, H4, p, pn, b, b2, note, caption, tbl, tgap } = require("./helpers");

const items = [];

items.push(H1("第四章  运行服务制度与标准作业程序（SOP）"));
items.push(H2("4.1  制度体系"));
items.push(p(["运行服务实行“制度＋SOP＋记录”三层管理：制度定规则，SOP定动作，记录留证据。服务期内执行以下制度包，并随运行经验逐年修订："]));
items.push(tbl(["编号", "制度名称", "核心内容", "修订频次"], [
  ["ZD-01", { text: "运行服务管理办法", align: "left" }, { text: "组织职责、SLA、考核、协同界面", align: "left" }, { text: "年度", align: "center" }],
  ["ZD-02", { text: "故障与事件管理办法", align: "left" }, { text: "分级定义、响应处置、升级、复盘", align: "left" }, { text: "年度", align: "center" }],
  ["ZD-03", { text: "变更与发布管理办法", align: "left" }, { text: "变更申请、评估、审批、发布、回滚", align: "left" }, { text: "年度", align: "center" }],
  ["ZD-04", { text: "装备运行管理办法", align: "left" }, { text: "巡检保养校准、备件、报废更新", align: "left" }, { text: "年度", align: "center" }],
  ["ZD-05", { text: "数据质量管理办法", align: "left" }, { text: "校验、稽核、疑点处置、考核", align: "left" }, { text: "年度", align: "center" }],
  ["ZD-06", { text: "安全与保密管理办法", align: "left" }, { text: "账号权限、数据安全、保密纪律", align: "left" }, { text: "年度", align: "center" }],
  ["ZD-07", { text: "用户服务管理办法", align: "left" }, { text: "咨询投诉受理、限时办结、满意度", align: "left" }, { text: "年度", align: "center" }],
], [1200, 2600, 4200, 1026]));
items.push(tgap());
items.push(H2("4.2  两本标准作业手册（SOP）"));
items.push(p(["按服务承诺交付并持续维护两本标准作业手册，作为现场运行的总章程："]));
items.push(tbl(["手册", "内容框架", "使用对象", "修订"], [
  ["《设备维护手册》", { text: "逐类设备（机场/长势/虫情/孢子/墒肥情/气象/作业装备）的日检项、保养项、校准方法、常见故障处置、安全注意事项", align: "left" }, { text: "装备运维组、网格员", align: "left" }, { text: "半年修订", align: "center" }],
  ["《农事操作手册》", { text: "农事数据采集、无人机巡田任务申请、作业轨迹回传、异常上报、去雄与授粉期配合动作等标准化流程", align: "left" }, { text: "网格员、企业、服务队伍、农户", align: "left" }, { text: "年度修订", align: "center" }],
], [1800, 4600, 1600, 1026]));
items.push(tgap());
items.push(H3("4.2.1  设备维护手册要点（示例）"));
items.push(tbl(["设备类别", "日/周检项", "保养项", "常见故障处置"], [
  ["无人机机场", { text: "舱门/充电/通信状态", align: "left" }, { text: "电池健康度、机械润滑", align: "left" }, { text: "开舱失败→复位→报修", align: "left" }],
  ["长势监测", { text: "图像回传质量", align: "left" }, { text: "镜头清洁、角度校准", align: "left" }, { text: "图像模糊→清洁→重对焦", align: "left" }],
  ["虫情测报", { text: "测报曲线连续性", align: "left" }, { text: "接虫盘清理、灯管检查", align: "left" }, { text: "零计数→灯管→诱集环境", align: "left" }],
  ["孢子监测", { text: "玻片更换正常", align: "left" }, { text: "光学部件清洁", align: "left" }, { text: "图像缺失→机构检查", align: "left" }],
  ["墒肥情", { text: "三层序列连续", align: "left" }, { text: "探头周边土壤检查", align: "left" }, { text: "恒值→探头接触→校准", align: "left" }],
  ["气象站", { text: "9要素完整性", align: "left" }, { text: "雨量筒/辐射罩清洁", align: "left" }, { text: "要素缺失→传感器→线缆", align: "left" }],
  ["作业装备", { text: "轨迹回传正常", align: "left" }, { text: "作业部件清理与标定", align: "left" }, { text: "轨迹断续→终端→SIM", align: "left" }],
], [1600, 2600, 2400, 2426]));
items.push(tgap());
items.push(H2("4.3  SLA服务等级体系"));
items.push(p(["运行服务全部承诺量化为SLA指标，逐项明确目标值、测量方式与未达标处理："]));
items.push(tbl(["SLA编号", "服务项", "目标值", "测量方式"], [
  ["SLA-01", { text: "平台可用性", align: "left" }, { text: "≥99.5%（年度）", align: "left" }, { text: "监控平台自动统计", align: "left" }],
  ["SLA-02", { text: "紧急故障恢复", align: "left" }, { text: "30分钟响应/8小时恢复", align: "left" }, { text: "工单系统", align: "left" }],
  ["SLA-03", { text: "装备在线率", align: "left" }, { text: "≥95%", align: "left" }, { text: "平台R11规则统计", align: "left" }],
  ["SLA-04", { text: "监测数据完整率", align: "left" }, { text: "≥95%", align: "left" }, { text: "平台自动统计", align: "left" }],
  ["SLA-05", { text: "模型产品按时输出率", align: "left" }, { text: "100%", align: "left" }, { text: "产品推送台账", align: "left" }],
  ["SLA-06", { text: "报告按期交付率", align: "left" }, { text: "100%（28种报告体系）", align: "left" }, { text: "交付台账", align: "left" }],
  ["SLA-07", { text: "疑点整改率", align: "left" }, { text: "100%", align: "left" }, { text: "校验月报", align: "left" }],
  ["SLA-08", { text: "用户咨询限时办结", align: "left" }, { text: "≥98%", align: "left" }, { text: "服务台账", align: "left" }],
  ["SLA-09", { text: "备份执行与可恢复性", align: "left" }, { text: "备份成功率100%、抽验合格", align: "left" }, { text: "备份日志＋抽验记录", align: "left" }],
  ["SLA-10", { text: "农户满意度", align: "left" }, { text: "≥90%", align: "left" }, { text: "年度抽样调查", align: "left" }],
], [1200, 2400, 3200, 2226]));
items.push(tgap());
items.push(H2("4.4  运行记录与台账"));
items.push(p(["建立“一装备一档、一事件一单、一月一报”的记录体系：装备运行档案逐台建档（含巡检、保养、校准、故障、备件更换全记录）；事件与工单逐单留痕（受理、处置、验证、销号）；运行月报逐月归档。全部记录随年度归档集移交采购人，服务期满形成完整运行档案。"]));
items.push(H3("4.4.1  运行台账清单"));
items.push(tbl(["台账", "记录内容", "更新", "保管"], [
  ["装备运行档案", { text: "巡检、保养、校准、故障、备件全记录", align: "left" }, { text: "随发生", align: "center" }, { text: "装备运维组", align: "left" }],
  ["工单台账", { text: "受理、定级、处置、验证、销号、满意度", align: "left" }, { text: "随发生", align: "center" }, { text: "平台运行组", align: "left" }],
  ["SLA统计台账", { text: "十项SLA月度实测值", align: "left" }, { text: "每月", align: "center" }, { text: "质量安全组", align: "left" }],
  ["数据质量台账", { text: "稽核结果、疑点清单、整改记录", align: "left" }, { text: "每月", align: "center" }, { text: "数据服务组", align: "left" }],
  ["备份与演练台账", { text: "备份执行、抽验、演练记录", align: "left" }, { text: "月/半年", align: "center" }, { text: "平台运行组", align: "left" }],
  ["培训与服务台账", { text: "培训期次、覆盖率、回访、满意度", align: "left" }, { text: "每月", align: "center" }, { text: "用户支持组", align: "left" }],
], [2200, 4000, 1400, 1426]));
items.push(tgap());

items.push(H1("第五章  服务响应与工单管理"));
items.push(H2("5.1  服务受理渠道"));
items.push(p(["提供7×24小时不间断的多渠道服务受理："]));
items.push(tbl(["渠道", "可用时间", "适用事项"], [
  ["值班电话（专线）", { text: "7×24", align: "center" }, { text: "紧急故障、突发事件、口头咨询", align: "left" }],
  ["在线服务群（管理/企业/网格分群）", { text: "7×24值守，工作时段即时响应", align: "center" }, { text: "日常咨询、操作求助、进度反馈", align: "left" }],
  ["平台工单/我来办反馈入口", { text: "7×24自助提交", align: "center" }, { text: "功能问题、数据纠错、建议举报", align: "left" }],
  ["现场受理（驻场服务点）", { text: "工作日＋农忙加密", align: "center" }, { text: "现场处置、上门支持", align: "left" }],
], [2800, 2800, 3426]));
items.push(tgap());
items.push(H2("5.2  分级响应与处置时限"));
items.push(tbl(["级别", "定义", "响应时限", "恢复/办结时限", "升级规则"], [
  ["P1 紧急", { text: "平台整体不可用、数据丢失风险、关键农时装备群失效", align: "left" }, { text: "30分钟", align: "center" }, { text: "8小时内恢复", align: "center" }, { text: "即时升级运行负责人并通报采购人", align: "left" }],
  ["P2 重要", { text: "核心功能故障、单装备离线、校验引擎异常", align: "left" }, { text: "2小时", align: "center" }, { text: "24小时内恢复", align: "center" }, { text: "4小时未恢复升级", align: "left" }],
  ["P3 一般", { text: "非核心缺陷、单点数据异常、一般咨询", align: "left" }, { text: "4小时", align: "center" }, { text: "3个工作日办结", align: "center" }, { text: "超期升级", align: "left" }],
  ["P4 轻微", { text: "界面文案、优化建议", align: "left" }, { text: "48小时", align: "center" }, { text: "纳入版本窗口", align: "center" }, { text: "月度汇总处理", align: "left" }],
], [1000, 3200, 1300, 1900, 1626]));
items.push(tgap());
items.push(H2("5.3  工单闭环管理"));
items.push(p(["全部服务请求统一进入工单系统，执行“受理—派单—处置—验证—销号—回访”六步闭环：受理时定级、派单时定人定时限；处置过程记录关键动作；处置完成后由受理渠道发起验证（电话/在线确认）；验证通过销号并向用户回访满意度；P1/P2事件另附简短复盘说明。"]));
items.push(H3("5.3.1  工单月度统计指标"));
items.push(tbl(["指标", "口径", "目标"], [
  ["响应及时率", { text: "按级别时限内响应的工单占比", align: "left" }, { text: "≥98%", align: "center" }],
  ["按期办结率", { text: "按级别时限内办结的工单占比", align: "left" }, { text: "≥98%", align: "center" }],
  ["一次解决率", { text: "无需二次派单即解决的占比", align: "left" }, { text: "≥90%", align: "center" }],
  ["工单回访满意度", { text: "回访满意及以上的占比", align: "left" }, { text: "≥95%", align: "center" }],
  ["P1/P2复发率", { text: "同类故障30日内复发的占比", align: "left" }, { text: "≤5%", align: "center" }],
], [2600, 4600, 1826]));
items.push(tgap());
items.push(H2("5.4  关键农时保障值班"));
items.push(tbl(["保障时段", "值班安排", "保障重点"], [
  ["春播期（4—5月）", { text: "全员在场＋双人值班", align: "left" }, { text: "建档采集支持、底图更新、备案比对", align: "left" }],
  ["穗期（6—7月）", { text: "平台＋装备双线值守", align: "left" }, { text: "监测数据完整、预警及时、设备在线", align: "left" }],
  ["去雄期（7—8月）", { text: "最高保障等级，全员在场", align: "left" }, { text: "M4/M6模型输出、无人机巡田、作业联动", align: "left" }],
  ["收获期（9—10月）", { text: "全员在场", align: "left" }, { text: "产量预测、收购调度、我来报通道", align: "left" }],
  ["重大天气过程", { text: "提前2小时到岗加强值班", align: "left" }, { text: "灾害预警推送、装备防护", align: "left" }],
], [2200, 2800, 4026]));
items.push(tgap());

items.push(H1("第六章  平台运行保障"));
items.push(H2("6.1  运行保障目标"));
items.push(p(["平台运行保障的目标是：管控应用、校验引擎、模型服务、驾驶舱、小程序扩展等全部应用全年可用率≥99.5%，常规页面响应≤3秒，1600户全量校验批处理≤30分钟，四年服务期内无重大安全事故、无数据丢失。"]));
items.push(H2("6.2  监控告警体系"));
items.push(tbl(["监控对象", "监控指标", "告警阈值", "处置"], [
  ["应用服务", { text: "进程状态、错误率、响应时间", align: "left" }, { text: "错误率>1%或响应>5秒", align: "left" }, { text: "自动重启＋人工排查", align: "left" }],
  ["数据库", { text: "连接数、慢查询、空间使用率", align: "left" }, { text: "空间>80%或慢查询激增", align: "left" }, { text: "扩容/索引优化", align: "left" }],
  ["模型服务", { text: "调用成功率、输出时效", align: "left" }, { text: "调用失败>2%或超时", align: "left" }, { text: "服务重启＋版本回退", align: "left" }],
  ["服务器资源", { text: "CPU/内存/磁盘/温度", align: "left" }, { text: "CPU>85%持续10分钟", align: "left" }, { text: "负载调度＋硬件检查", align: "left" }],
  ["批处理任务", { text: "校验/推送任务成功率", align: "left" }, { text: "任务失败", align: "left" }, { text: "自动重试＋告警", align: "left" }],
], [1800, 3000, 2400, 1826]));
items.push(tgap());
items.push(H2("6.3  例行维护与性能保障"));
items.push(b([t("日检：每日开机巡检应用进程、备份结果、监控告警清零，填写电子巡检单；")]));
items.push(b([t("周检：每周核查数据库空间与慢查询、清理临时文件、复核告警统计；")]));
items.push(b([t("月检：每月性能抽测（响应时间、并发、批处理时长）、漏洞扫描、补丁评估；")]));
items.push(b([t("性能优化：针对监控发现的慢点做索引优化、缓存调整、接口压测，农时高峰前完成一轮全面压测；")]));
items.push(b([t("容量管理：影像与成果存储按年度滚动扩容规划（首年≥8T、逐年评估），提前3个月预警扩容需求报采购人。")]));
items.push(H2("6.4  版本与发布管理"));
items.push(p(["版本发布执行“开发—测试—灰度—上线”四步：所有变更先在测试环境验证，重大版本先在1—2个网格灰度两周；发布前完成备份与回滚预案，发布窗口避开生产季关键作业时段（农时冻结期只允许紧急修复）；发布后连续3日重点监控。四年服务期内平台软件与八类模型持续迭代升级，版本台账完整，全部升级不另收费（详见第二十五章承诺）。"]));
items.push(H3("6.4.1  发布窗口日历"));
items.push(tbl(["时段", "发布策略", "说明"], [
  ["农闲期（11—3月）", { text: "常规版本窗口", align: "left" }, { text: "功能优化、报表调整集中发布", align: "left" }],
  ["春播期（4—5月）", { text: "受限窗口", align: "left" }, { text: "仅发布建档相关必要修复", align: "left" }],
  ["穗期与去雄期（6—8月）", { text: "冻结期", align: "left" }, { text: "仅允许P1/P2紧急修复", align: "left" }],
  ["收获期（9—10月）", { text: "受限窗口", align: "left" }, { text: "仅发布调度相关必要修复", align: "left" }],
], [2600, 2600, 3826]));
items.push(tgap());

module.exports = items;
