// 第四部分 附录：运行表单模板集、常见问题FAQ、术语表
const { t, ph, H1, H2, H3, H4, p, pn, b, b2, note, caption, tbl, tgap } = require("./helpers");

const items = [];

items.push(H1("附录总目录"));
items.push(tbl(["附录", "名称", "用途"], [
  ["附录A", { text: "运行表单模板集（A.1—A.10）", align: "left" }, { text: "运行留痕的标准载体", align: "left" }],
  ["附录B", { text: "运行服务常见问题解答（FAQ 20条）", align: "left" }, { text: "一线支持标准话术库", align: "left" }],
  ["附录C", { text: "术语与缩略语表", align: "left" }, { text: "全文口径统一", align: "left" }],
  ["附录D", { text: "月度运行报告样例（2027年5月）", align: "left" }, { text: "月报格式与深度示范", align: "left" }],
  ["附录E", { text: "年度培训课程详细大纲", align: "left" }, { text: "四期课程与跟岗陪练安排", align: "left" }],
  ["附录F", { text: "SLA考核计分细则", align: "left" }, { text: "权重、扣分、申诉规则", align: "left" }],
  ["附录G", { text: "装备运维分工与耗材备件清单", align: "left" }, { text: "逐类分工与库存策略", align: "left" }],
  ["附录H", { text: "应急处置速查卡", align: "left" }, { text: "五类场景快速处置", align: "left" }],
  ["附录I", { text: "例会与年度大事记模板", align: "left" }, { text: "例会议题与里程碑", align: "left" }],
  ["附录J", { text: "关键农时与专项运行检查单", align: "left" }, { text: "播种/去雄/收获/灾害等10项", align: "left" }],
  ["附录K", { text: "四年资源投入与人员配置", align: "left" }, { text: "岗位、工器具、驻场安排", align: "left" }],
  ["附录L", { text: "成效与效益指标逐年目标分解", align: "left" }, { text: "2027—2030目标值", align: "left" }],
  ["附录M", { text: "年度运行报告框架模板", align: "left" }, { text: "年报章节结构", align: "left" }],
  ["附录N", { text: "年度服务事项交付清单", align: "left" }, { text: "常态交付与年度专属事项", align: "left" }],
  ["附录O", { text: "双向校验规则库（R01—R18）速查表", align: "left" }, { text: "18条规则定义", align: "left" }],
  ["附录P", { text: "运行服务职责分工矩阵", align: "left" }, { text: "岗位责任关系（ARCI）", align: "left" }],
  ["附录Q", { text: "值班联络与升级链模板", align: "left" }, { text: "值班表、升级链、联络卡", align: "left" }],
  ["附录R", { text: "年度用户满意度调查问卷模板", align: "left" }, { text: "四类对象问卷", align: "left" }],
  ["附录S", { text: "标准作业手册（SOP）目录大纲", align: "left" }, { text: "两手册章节结构", align: "left" }],
], [1300, 4400, 3326]));
items.push(tgap());

items.push(H1("附录A  运行表单模板集"));
items.push(p(["以下运行表单随制度包发布，作为运行留痕的标准载体，电子表单在平台内实现、纸质表单为兜底形式，全部表单随年度归档移交。"]));
items.push(H2("A.1  平台日巡检单"));
items.push(tbl(["检查项", "检查内容", "结果", "异常处置"], [
  ["应用进程", { text: "管控应用/校验引擎/模型服务进程状态", align: "left" }, { text: "正常/异常", align: "center" }, { text: "异常即重启并登记", align: "left" }],
  ["监控告警", { text: "前一日告警清单及清零情况", align: "left" }, { text: "已清/未清", align: "center" }, { text: "未清转工单", align: "left" }],
  ["备份结果", { text: "当日备份任务成功与否", align: "left" }, { text: "成功/失败", align: "center" }, { text: "失败重跑并报告", align: "left" }],
  ["装备在线", { text: "在线率、离线设备清单", align: "left" }, { text: "≥95%/低于", align: "center" }, { text: "离线设备派单", align: "left" }],
  ["数据回传", { text: "昨日监测数据完整率", align: "left" }, { text: "≥95%/低于", align: "center" }, { text: "缺数装备检查", align: "left" }],
  ["批处理", { text: "校验/推送任务完成情况", align: "left" }, { text: "完成/失败", align: "center" }, { text: "失败重试", align: "left" }],
  ["磁盘空间", { text: "数据库与存储使用率", align: "left" }, { text: "<80%/超", align: "center" }, { text: "超限扩容预警", align: "left" }],
], [1600, 3600, 1600, 2226]));
items.push(tgap());
items.push(H2("A.2  装备月度巡检单"));
items.push(tbl(["巡检项", "内容", "结果记录"], [
  ["设备码/点位", { text: "核对装备身份与落图位置", align: "left" }],
  ["外观结构", { text: "立杆、支架、外壳、密封", align: "left" }],
  ["供电系统", { text: "太阳能板、蓄电池、接线、电压", align: "left" }],
  ["通信状态", { text: "信号强度、SIM状态、回传测试", align: "left" }],
  ["传感器/镜头", { text: "清洁度、朝向、功能测试", align: "left" }],
  ["周边环境", { text: "遮挡、积水、杂草、人为破坏风险", align: "left" }],
  ["安全项", { text: "防雷接地、标识牌、防盗措施", align: "left" }],
  ["综合结论", { text: "正常/需保养/需维修/需更换＋照片", align: "left" }],
], [2400, 4800, 1826]));
items.push(tgap());
items.push(H2("A.3  故障工单单"));
items.push(tbl(["字段", "填写说明"], [
  ["工单编号", { text: "系统自动生成", align: "left" }],
  ["故障对象", { text: "设备码/系统模块", align: "left" }],
  ["级别（E1—E4）", { text: "按第十四章分级定义定级", align: "left" }],
  ["故障现象与时间", { text: "现象描述、发现渠道、发生时间", align: "left" }],
  ["处置过程", { text: "远程/现场动作、更换部件、关键节点", align: "left" }],
  ["恢复时间", { text: "验证恢复时间（对照SLA）", align: "left" }],
  ["原因分析", { text: "直接原因、根本原因", align: "left" }],
  ["预防措施", { text: "E1/E2必填，纳入复盘", align: "left" }],
  ["验证人/销号时间", { text: "处置人之外的验证确认", align: "left" }],
], [2800, 6226]));
items.push(tgap());
items.push(H2("A.4  装备保养/校准记录单"));
items.push(tbl(["字段", "填写说明"], [
  ["设备码/类型", { text: "对象标识", align: "left" }],
  ["保养类别", { text: "月巡检/季保养/年校准", align: "left" }],
  ["执行内容", { text: "逐项动作与参数", align: "left" }],
  ["校准数据", { text: "校准前/后读数、标准仪器编号", align: "left" }],
  ["更换耗材", { text: "玻片、滤网、灯管等", align: "left" }],
  ["执行人/日期", { text: "双人签字（执行＋复核）", align: "left" }],
  ["下次保养计划", { text: "系统自动提醒", align: "left" }],
], [2800, 6226]));
items.push(tgap());
items.push(H2("A.5  备份记录单"));
items.push(tbl(["字段", "填写说明"], [
  ["备份类型", { text: "增量（日）/全量（周）/变更（即时）", align: "left" }],
  ["备份对象", { text: "数据库/空间/文件/配置", align: "left" }],
  ["起止时间与结果", { text: "成功/失败", align: "left" }],
  ["备份集标识", { text: "名称、大小、存放位置", align: "left" }],
  ["校验值", { text: "完整性校验码", align: "left" }],
  ["异地副本", { text: "副本位置与时间", align: "left" }],
  ["操作人", { text: "系统记录＋人工确认", align: "left" }],
], [2800, 6226]));
items.push(tgap());
items.push(H2("A.6  恢复/应急演练记录单"));
items.push(tbl(["字段", "填写说明"], [
  ["演练科目", { text: "数据恢复/断网补传/灾害/安全", align: "left" }],
  ["演练时间与人员", { text: "参与角色清单", align: "left" }],
  ["演练场景", { text: "模拟故障描述", align: "left" }],
  ["关键动作时间线", { text: "发现、处置、恢复各节点时刻", align: "left" }],
  ["RTO/RPO实测", { text: "对照目标值判定", align: "left" }],
  ["问题与改进", { text: "暴露问题、改进项与时限", align: "left" }],
  ["结论", { text: "达标/不达标＋采购人确认", align: "left" }],
], [2800, 6226]));
items.push(tgap());
items.push(H2("A.7  数据疑点处置单"));
items.push(tbl(["字段", "填写说明"], [
  ["疑点编号", { text: "校验引擎生成", align: "left" }],
  ["触发规则", { text: "R01—R18编号与说明", align: "left" }],
  ["对象与差异", { text: "对象码、基准值、采集值、偏差", align: "left" }],
  ["现场核实记录", { text: "核实人、时间、照片证据", align: "left" }],
  ["处置结论", { text: "修正入库/维持原值/升级裁定", align: "left" }],
  ["复核与销号", { text: "片区复核意见、销号时间", align: "left" }],
], [2800, 6226]));
items.push(tgap());
items.push(H2("A.8  培训签到与评估表"));
items.push(tbl(["字段", "填写说明"], [
  ["期次/课程", { text: "对应年度4期课程编号", align: "left" }],
  ["时间地点/讲师", { text: "培训组织信息", align: "left" }],
  ["应到/实到人数", { text: "覆盖率计算依据", align: "left" }],
  ["签到名单", { text: "电子签到或纸质附件", align: "left" }],
  ["实操考核结果", { text: "通过/补训名单", align: "left" }],
  ["满意度与建议", { text: "现场问卷汇总", align: "left" }],
], [2800, 6226]));
items.push(tgap());
items.push(H2("A.9  用户回访记录单"));
items.push(tbl(["字段", "填写说明"], [
  ["回访对象", { text: "工单关联用户或季度回访对象", align: "left" }],
  ["回访方式/时间", { text: "电话/在线/上门", align: "left" }],
  ["满意度", { text: "满意/基本满意/不满意", align: "left" }],
  ["问题与建议", { text: "用户原话要点", align: "left" }],
  ["跟进动作", { text: "转工单/纳入改进清单", align: "left" }],
], [2800, 6226]));
items.push(tgap());
items.push(H2("A.10  运行月报模板要素"));
items.push(tbl(["章节", "内容", "数据来源"], [
  ["运行概览", { text: "当月运行总体态势与结论", align: "left" }, { text: "汇总", align: "center" }],
  ["SLA实测", { text: "十项SLA当月实测值与达标情况", align: "left" }, { text: "SLA台账", align: "center" }],
  ["平台运行", { text: "可用率、告警、故障、版本变更", align: "left" }, { text: "监控与工单", align: "center" }],
  ["装备运行", { text: "在线率、巡检保养完成、故障与备件", align: "left" }, { text: "装备台账", align: "center" }],
  ["数据与模型", { text: "采集覆盖、校验疑点、模型产品与精度抽检", align: "left" }, { text: "数据服务台账", align: "center" }],
  ["用户服务", { text: "工单统计、回访、培训、满意度", align: "left" }, { text: "服务台账", align: "center" }],
  ["安全与备份", { text: "安全自查、备份与抽验", align: "left" }, { text: "安全台账", align: "center" }],
  ["问题与改进", { text: "本月问题清单、改进项进展", align: "left" }, { text: "改进台账", align: "center" }],
  ["下月计划", { text: "重点保障安排与资源需求", align: "left" }, { text: "运行计划", align: "center" }],
], [2000, 4800, 2226]));
items.push(tgap());

items.push(H1("附录B  运行服务常见问题解答（FAQ）"));
items.push(p(["以下FAQ面向网格员、企业用户与农户高频咨询场景编制，随服务群发布并每半年更新，作为一线支持的标准话术库。"]));
items.push(tbl(["序号", "问题", "解答要点"], [
  ["Q1", { text: "小程序登录不上怎么办？", align: "left" }, { text: "核对手机号→退出重登→清除缓存→仍不行联系网格员上报工单", align: "left" }],
  ["Q2", { text: "看不到自家地块长势？", align: "left" }, { text: "确认户档与地块绑定状态→生长期才有按旬更新→网格员协助核对", align: "left" }],
  ["Q3", { text: "备案申报被退回？", align: "left" }, { text: "查看退回原因（多为面积与地块不符）→按R05提示修正→重新提交", align: "left" }],
  ["Q4", { text: "收到灾害预警该做什么？", align: "left" }, { text: "按预警类型对照农事操作手册处置→完成后在小程序反馈→网格员核实销号", align: "left" }],
  ["Q5", { text: "企业收购数据填错了？", align: "left" }, { text: "填报期内可撤回重填→关闭期联系管理员后台更正（留痕）", align: "left" }],
  ["Q6", { text: "设备在我家地边，可以动吗？", align: "left" }, { text: "不得挪动拆卸→发现异常拍照上报→由运维人员处置", align: "left" }],
  ["Q7", { text: "无人机什么时候飞？", align: "left" }, { text: "按航线计划自动巡田（周期≤3天）→恶劣天气顺延→任务在平台可查", align: "left" }],
  ["Q8", { text: "疑点说我面积不符怎么办？", align: "left" }, { text: "网格员将上门核实→带好承包凭证→核实后修正并销号", align: "left" }],
  ["Q9", { text: "去雄期有什么要求？", align: "left" }, { text: "按去雄窗口预报执行→进度与质量纳入核查→疑点限期整改", align: "left" }],
  ["Q10", { text: "产量预测准不准？", align: "left" }, { text: "地块级误差≤10%→收获后实收校验→逐年优化", align: "left" }],
  ["Q11", { text: "怎么查历史预警记录？", align: "left" }, { text: "小程序我的提醒→历史列表→导出需审批", align: "left" }],
  ["Q12", { text: "网格员巡查打卡忘了怎么办？", align: "left" }, { text: "当日24点前可补卡→超期由片区负责人备注说明", align: "left" }],
  ["Q13", { text: "账号权限不够？", align: "left" }, { text: "权限按三维模型配置→向片区负责人申请→审批后开通", align: "left" }],
  ["Q14", { text: "担心个人信息泄露？", align: "left" }, { text: "敏感字段加密脱敏→仅授权人员可见→发现异常立即举报", align: "left" }],
  ["Q15", { text: "数据能导出自己用吗？", align: "left" }, { text: "本人数据可在小程序查看→批量导出需审批", align: "left" }],
  ["Q16", { text: "装备挡了农事作业？", align: "left" }, { text: "不得自行移位→联系运维评估→确需调整由运维实施并更新台账", align: "left" }],
  ["Q17", { text: "花期预报哪里看？", align: "left" }, { text: "生长期每周推送给管理与企业→农户经网格员转达关键窗口", align: "left" }],
  ["Q18", { text: "发现有人破坏设备？", align: "left" }, { text: "小程序我来举报→拍照取证→属地处置→平台留痕", align: "left" }],
  ["Q19", { text: "收集的数据用到哪里？", align: "left" }, { text: "仅用于制种管控与服务→按最小必要原则→年度向农户公示用途", align: "left" }],
  ["Q20", { text: "系统升级会影响使用吗？", align: "left" }, { text: "升级安排在农闲期或夜间→提前通知→数据不受影响", align: "left" }],
], [800, 3200, 5026]));
items.push(tgap());

items.push(H1("附录C  术语与缩略语表"));
items.push(tbl(["术语/缩略语", "释义"], [
  ["一张网", { text: "以网格为单元组织5000亩制种基地地块、主体、装备的数字化管控体系", align: "left" }],
  ["三码关联", { text: "主体码、地块码、设备码统一编码并建立关联关系", align: "left" }],
  ["双向校验", { text: "自下而上采集数据与自上而下台账/备案/遥感数据的持续比对核验", align: "left" }],
  ["R01—R18", { text: "双向校验规则库编号（主体、地块、面积、设备、产量等18条规则）", align: "left" }],
  ["M1—M8", { text: "八类智能模型（长势/病虫害/灾害/生育期/产量品质/去雄去杂/密度/产加销）", align: "left" }],
  ["五情监测站", { text: "墒情、苗情、虫情、灾情、风情组合监测装备体系的通称", align: "left" }],
  ["“我来办”小程序", { text: "面向农户与企业的移动服务入口（含我的提醒、我的服务、我来备案等模块）", align: "left" }],
  ["SLA", { text: "服务等级协议（Service Level Agreement），量化服务承诺", align: "left" }],
  ["SOP", { text: "标准作业程序（Standard Operating Procedure），本项目中指两本标准作业手册", align: "left" }],
  ["RTO/RPO", { text: "恢复时间目标/恢复点目标，衡量灾备恢复能力", align: "left" }],
  ["P1—P4", { text: "服务请求/故障响应优先级分级", align: "left" }],
  ["E1—E4", { text: "装备故障级别分级", align: "left" }],
  ["工单", { text: "服务请求、疑点、预警处置的标准化任务载体", align: "left" }],
  ["疑点", { text: "双向校验中需要现场核实或裁定的数据差异", align: "left" }],
  ["底图v1—v4", { text: "2027—2030四个年度的一张网空间底图版本", align: "left" }],
  [" 处方图", { text: "按地块差异生成的施肥/植保变量作业指导图", align: "left" }],
  ["花期相遇", { text: "制种玉米父母本开花期重叠程度，决定授粉率与产量", align: "left" }],
  ["建档立卡", { text: "对约1600户制种主体逐户建立数字化档案并赋主体码", align: "left" }],
  ["上图入库", { text: "地块边界与属性数据经质控后纳入空间数据库", align: "left" }],
  ["年度归档集", { text: "每服务年度末移交采购人的数据与运行档案集合", align: "left" }],
  ["跟岗陪练", { text: "采购人指定人员在运行岗位跟随作业的实操培训", align: "left" }],
  ["并行保障", { text: "移交后我方继续提供的三个月双轨支持期", align: "left" }],
], [2600, 6426]));
items.push(tgap());

module.exports = items;
