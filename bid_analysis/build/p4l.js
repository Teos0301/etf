// 第四部分 附录J-N：专项检查单集、资源投入、效益目标分解、年度报告框架、年度服务清单
const { H1, H2, H3, p, note, tbl, tgap } = require("./helpers");

const items = [];

items.push(H1("附录J  关键农时与专项运行检查单"));
items.push(p(["以下检查单用于关键农时与专项工作开始前的逐项核对，核对完成并签字后方可进入对应运行状态，检查单原件随运行档案归档。检查单与第二、五、十二、十三、十四、十八章的相关制度条款一一对应。"]));
items.push(H2("J.1  播种期运行专项检查单"));
items.push(tbl(["序号", "检查项", "要求", "结果"], [
  [{ text: "1", align: "center" }, { text: "底图地块边界与实际播种计划核对", align: "left" }, { text: "播种前完成，差异登记", align: "left" }, { text: "", align: "center" }],
  [{ text: "2", align: "center" }, { text: "备案申报高峰支撑准备（限流、值守排班）", align: "left" }, { text: "高峰前一周完成", align: "left" }, { text: "", align: "center" }],
  [{ text: "3", align: "center" }, { text: "装备供电、通信、传感器功能全面确认", align: "left" }, { text: "全量装备过单", align: "left" }, { text: "", align: "center" }],
  [{ text: "4", align: "center" }, { text: "无人机航线与起降条件确认", align: "left" }, { text: "巡田计划可执行", align: "left" }, { text: "", align: "center" }],
  [{ text: "5", align: "center" }, { text: "M4生育期、M7密度模型初始化参数就绪", align: "left" }, { text: "推演测试通过", align: "left" }, { text: "", align: "center" }],
  [{ text: "6", align: "center" }, { text: "双向校验规则参数按年度更新", align: "left" }, { text: "R01—R18过单", align: "left" }, { text: "", align: "center" }],
  [{ text: "7", align: "center" }, { text: "农户播种提醒消息模板审核发布", align: "left" }, { text: "经采购人确认", align: "left" }, { text: "", align: "center" }],
  [{ text: "8", align: "center" }, { text: "值班表与应急联络卡更新", align: "left" }, { text: "全员知晓", align: "left" }, { text: "", align: "center" }],
  [{ text: "9", align: "center" }, { text: "疑点核实车辆、工具、取证设备就位", align: "left" }, { text: "清单核对", align: "left" }, { text: "", align: "center" }],
  [{ text: "10", align: "center" }, { text: "备份策略与存储空间扩容评估", align: "left" }, { text: "使用率预估<70%", align: "left" }, { text: "", align: "center" }],
], [800, 3800, 3000, 1426]));
items.push(H2("J.2  去雄去杂期运行专项检查单"));
items.push(tbl(["序号", "检查项", "要求", "结果"], [
  [{ text: "1", align: "center" }, { text: "M6去雄去杂模型年度训练与验证完成", align: "left" }, { text: "识别精度复核达标", align: "left" }, { text: "", align: "center" }],
  [{ text: "2", align: "center" }, { text: "无人机巡田加密至最大频次（≤3天）", align: "left" }, { text: "航线任务发布", align: "left" }, { text: "", align: "center" }],
  [{ text: "3", align: "center" }, { text: "花期相遇预报服务启动（父母本发育进度）", align: "left" }, { text: "首期预报发布", align: "left" }, { text: "", align: "center" }],
  [{ text: "4", align: "center" }, { text: "去雄进度跟踪看板开通并试运行", align: "left" }, { text: "数据接入正常", align: "left" }, { text: "", align: "center" }],
  [{ text: "5", align: "center" }, { text: "疑点快速核实通道（48小时闭环）就绪", align: "left" }, { text: "人员车辆就位", align: "left" }, { text: "", align: "center" }],
  [{ text: "6", align: "center" }, { text: "质量整改单模板与销号流程宣贯", align: "left" }, { text: "网格员知晓", align: "left" }, { text: "", align: "center" }],
  [{ text: "7", align: "center" }, { text: "高温天气装备运维保障（防过热、防雷）", align: "left" }, { text: "巡检加密安排", align: "left" }, { text: "", align: "center" }],
  [{ text: "8", align: "center" }, { text: "企业端质量数据填报通道测试", align: "left" }, { text: "填报演练通过", align: "left" }, { text: "", align: "center" }],
  [{ text: "9", align: "center" }, { text: "花期专项日历（18.5.1）逐项排期确认", align: "left" }, { text: "责任到人", align: "left" }, { text: "", align: "center" }],
  [{ text: "10", align: "center" }, { text: "农事操作手册去雄章节发放到户", align: "left" }, { text: "发放记录", align: "left" }, { text: "", align: "center" }],
], [800, 3800, 3000, 1426]));
items.push(H2("J.3  收获期运行专项检查单"));
items.push(tbl(["序号", "检查项", "要求", "结果"], [
  [{ text: "1", align: "center" }, { text: "M5产量品质模型收获前校准完成", align: "left" }, { text: "预测参数就绪", align: "left" }, { text: "", align: "center" }],
  [{ text: "2", align: "center" }, { text: "产量预测报告发布安排（地块级）", align: "left" }, { text: "模板与口径确认", align: "left" }, { text: "", align: "center" }],
  [{ text: "3", align: "center" }, { text: "实收校验抽样方案（抽检地块清单）", align: "left" }, { text: "经采购人确认", align: "left" }, { text: "", align: "center" }],
  [{ text: "4", align: "center" }, { text: "产加销数据填报支撑（M8）准备", align: "left" }, { text: "企业填报培训完成", align: "left" }, { text: "", align: "center" }],
  [{ text: "5", align: "center" }, { text: "收获机械通行路线与装备保护交底", align: "left" }, { text: "提示清单更新", align: "left" }, { text: "", align: "center" }],
  [{ text: "6", align: "center" }, { text: "烘干仓储环节数据采集衔接确认", align: "left" }, { text: "口径一致", align: "left" }, { text: "", align: "center" }],
  [{ text: "7", align: "center" }, { text: "收购数据双向校验（R15—R18类）参数更新", align: "left" }, { text: "规则过单", align: "left" }, { text: "", align: "center" }],
  [{ text: "8", align: "center" }, { text: "年度考核数据准备（SLA全年汇总）", align: "left" }, { text: "台账可导出", align: "left" }, { text: "", align: "center" }],
  [{ text: "9", align: "center" }, { text: "雨季收获窗口数据加密监测安排", align: "left" }, { text: "值班加强", align: "left" }, { text: "", align: "center" }],
  [{ text: "10", align: "center" }, { text: "年度归档集启动整理（对照10.4.1清单）", align: "left" }, { text: "责任人与排期", align: "left" }, { text: "", align: "center" }],
], [800, 3800, 3000, 1426]));
items.push(H2("J.4  灾害天气保障专项检查单"));
items.push(tbl(["序号", "检查项", "要求", "结果"], [
  [{ text: "1", align: "center" }, { text: "气象预警接收渠道畅通（多源比对）", align: "left" }, { text: "每日测试", align: "left" }, { text: "", align: "center" }],
  [{ text: "2", align: "center" }, { text: "M3灾害模型预警阈值年度复核", align: "left" }, { text: "经采购人确认", align: "left" }, { text: "", align: "center" }],
  [{ text: "3", align: "center" }, { text: "户外装备加固状态（立杆、线缆、机箱）", align: "left" }, { text: "灾前全量过单", align: "left" }, { text: "", align: "center" }],
  [{ text: "4", align: "center" }, { text: "无人机机场防护与飞机入舱确认", align: "left" }, { text: "照片留痕", align: "left" }, { text: "", align: "center" }],
  [{ text: "5", align: "center" }, { text: "关键数据即时备份（灾前一次全量）", align: "left" }, { text: "备份记录", align: "left" }, { text: "", align: "center" }],
  [{ text: "6", align: "center" }, { text: "UPS与供电冗余状态确认", align: "left" }, { text: "放电测试有效", align: "left" }, { text: "", align: "center" }],
  [{ text: "7", align: "center" }, { text: "灾后24小时巡检力量预置", align: "left" }, { text: "人员车辆排定", align: "left" }, { text: "", align: "center" }],
  [{ text: "8", align: "center" }, { text: "应急物资清单核对（H.4配套）", align: "left" }, { text: "无缺口", align: "left" }, { text: "", align: "center" }],
  [{ text: "9", align: "center" }, { text: "农户预警推送通道测试（短信+小程序）", align: "left" }, { text: "送达率抽验", align: "left" }, { text: "", align: "center" }],
  [{ text: "10", align: "center" }, { text: "灾害事件报告模板与上报路径确认", align: "left" }, { text: "全员知晓", align: "left" }, { text: "", align: "center" }],
], [800, 3800, 3000, 1426]));
items.push(H2("J.5  数据质量月度检查单"));
items.push(tbl(["序号", "检查项", "要求", "结果"], [
  [{ text: "1", align: "center" }, { text: "当月采集完整率分装备类别统计", align: "left" }, { text: "≥95%或说明原因", align: "left" }, { text: "", align: "center" }],
  [{ text: "2", align: "center" }, { text: "双向校验疑点台账与销号时限核查", align: "left" }, { text: "无超期未处置", align: "left" }, { text: "", align: "center" }],
  [{ text: "3", align: "center" }, { text: "三码关联完整性抽检（抽30户）", align: "left" }, { text: "关联无误", align: "left" }, { text: "", align: "center" }],
  [{ text: "4", align: "center" }, { text: "地块边界抽检（抽20块与影像比对）", align: "left" }, { text: "偏差在容差内", align: "left" }, { text: "", align: "center" }],
  [{ text: "5", align: "center" }, { text: "时间戳与时区一致性检查", align: "left" }, { text: "无错序数据", align: "left" }, { text: "", align: "center" }],
  [{ text: "6", align: "center" }, { text: "异常值扫描（超域值、跳变）复核", align: "left" }, { text: "处理留痕", align: "left" }, { text: "", align: "center" }],
  [{ text: "7", align: "center" }, { text: "数据更正申请单审核与留痕检查", align: "left" }, { text: "审批链完整", align: "left" }, { text: "", align: "center" }],
  [{ text: "8", align: "center" }, { text: "备份集抽验（随机抽1个恢复到测试库）", align: "left" }, { text: "可恢复", align: "left" }, { text: "", align: "center" }],
  [{ text: "9", align: "center" }, { text: "归档数据目录完整性检查", align: "left" }, { text: "与10.4.1一致", align: "left" }, { text: "", align: "center" }],
  [{ text: "10", align: "center" }, { text: "数据质量月报要素填写（16.4.1）", align: "left" }, { text: "随月报提交", align: "left" }, { text: "", align: "center" }],
], [800, 3800, 3000, 1426]));
items.push(H2("J.6  模型产品发布前检查单"));
items.push(tbl(["序号", "检查项", "要求", "结果"], [
  [{ text: "1", align: "center" }, { text: "输入数据完整性（时窗内无缺块）", align: "left" }, { text: "覆盖5000亩", align: "left" }, { text: "", align: "center" }],
  [{ text: "2", align: "center" }, { text: "模型版本与参数配置确认", align: "left" }, { text: "与登记一致", align: "left" }, { text: "", align: "center" }],
  [{ text: "3", align: "center" }, { text: "样本地块人工比对（≥10块）", align: "left" }, { text: "吻合率达标", align: "left" }, { text: "", align: "center" }],
  [{ text: "4", align: "center" }, { text: "异常地块清单人工复核", align: "left" }, { text: "排除数据性误判", align: "left" }, { text: "", align: "center" }],
  [{ text: "5", align: "center" }, { text: "产品图件与报告格式规范检查", align: "left" }, { text: "符合17.2口径", align: "left" }, { text: "", align: "center" }],
  [{ text: "6", align: "center" }, { text: "推送范围与权限核对（防越权可见）", align: "left" }, { text: "按三维权限", align: "left" }, { text: "", align: "center" }],
  [{ text: "7", align: "center" }, { text: "发布记录登记（时间、版本、签发人）", align: "left" }, { text: "台账留痕", align: "left" }, { text: "", align: "center" }],
  [{ text: "8", align: "center" }, { text: "退回重算预案（发现重大偏差时）", align: "left" }, { text: "路径明确", align: "left" }, { text: "", align: "center" }],
], [800, 3800, 3000, 1426]));
items.push(H2("J.7  机房与服务器月度检查单"));
items.push(tbl(["序号", "检查项", "要求", "结果"], [
  [{ text: "1", align: "center" }, { text: "机房温湿度记录（精密空调运行）", align: "left" }, { text: "温度18-27℃", align: "left" }, { text: "", align: "center" }],
  [{ text: "2", align: "center" }, { text: "UPS状态与电池健康度检查", align: "left" }, { text: "≥2小时后备", align: "left" }, { text: "", align: "center" }],
  [{ text: "3", align: "center" }, { text: "RAID阵列健康与热备盘状态", align: "left" }, { text: "无降级告警", align: "left" }, { text: "", align: "center" }],
  [{ text: "4", align: "center" }, { text: "服务器硬件告警灯与风扇状态", align: "left" }, { text: "无异常", align: "left" }, { text: "", align: "center" }],
  [{ text: "5", align: "center" }, { text: "系统日志错误扫描与处置", align: "left" }, { text: "重大错误清零", align: "left" }, { text: "", align: "center" }],
  [{ text: "6", align: "center" }, { text: "磁盘空间与增长趋势评估", align: "left" }, { text: "<80%", align: "left" }, { text: "", align: "center" }],
  [{ text: "7", align: "center" }, { text: "账号清理（离职、临时账号回收）", align: "left" }, { text: "最小权限", align: "left" }, { text: "", align: "center" }],
  [{ text: "8", align: "center" }, { text: "机房消防、门禁、防雷设施外观检查", align: "left" }, { text: "齐全有效", align: "left" }, { text: "", align: "center" }],
  [{ text: "9", align: "center" }, { text: "国产化适配组件版本登记更新", align: "left" }, { text: "台账一致", align: "left" }, { text: "", align: "center" }],
  [{ text: "10", align: "center" }, { text: "巡检照片与记录归档", align: "left" }, { text: "按月留存", align: "left" }, { text: "", align: "center" }],
], [800, 3800, 3000, 1426]));
items.push(H2("J.8  网络与SIM卡月度检查单"));
items.push(tbl(["序号", "检查项", "要求", "结果"], [
  [{ text: "1", align: "center" }, { text: "SIM卡台账与实际装备一一对应", align: "left" }, { text: "无混用错挂", align: "left" }, { text: "", align: "center" }],
  [{ text: "2", align: "center" }, { text: "流量使用与套餐余量核对", align: "left" }, { text: "无超套停机", align: "left" }, { text: "", align: "center" }],
  [{ text: "3", align: "center" }, { text: "各点位信号强度记录与趋势", align: "left" }, { text: "弱信号点位标注", align: "left" }, { text: "", align: "center" }],
  [{ text: "4", align: "center" }, { text: "备用SIM卡可用性抽验", align: "left" }, { text: "≥1张实测在线", align: "left" }, { text: "", align: "center" }],
  [{ text: "5", align: "center" }, { text: "运营商故障工单跟踪清零", align: "left" }, { text: "无未闭环", align: "left" }, { text: "", align: "center" }],
  [{ text: "6", align: "center" }, { text: "通信缴费与实名信息维护", align: "left" }, { text: "到期前30天办理", align: "left" }, { text: "", align: "center" }],
  [{ text: "7", align: "center" }, { text: "补传机制测试（断网恢复后补传）", align: "left" }, { text: "功能有效", align: "left" }, { text: "", align: "center" }],
  [{ text: "8", align: "center" }, { text: "台账更新与照片归档", align: "left" }, { text: "按月留存", align: "left" }, { text: "", align: "center" }],
], [800, 3800, 3000, 1426]));
items.push(H2("J.9  年度考核准备检查单"));
items.push(tbl(["序号", "检查项", "要求", "结果"], [
  [{ text: "1", align: "center" }, { text: "全年12个月SLA得分汇总表", align: "left" }, { text: "数据可追溯", align: "left" }, { text: "", align: "center" }],
  [{ text: "2", align: "center" }, { text: "十项考核指标实测值计算书", align: "left" }, { text: "公式口径一致", align: "left" }, { text: "", align: "center" }],
  [{ text: "3", align: "center" }, { text: "运行台账完整性核查（工单/装备/疑点）", align: "left" }, { text: "无缺失月份", align: "left" }, { text: "", align: "center" }],
  [{ text: "4", align: "center" }, { text: "培训与演练记录汇总", align: "left" }, { text: "签到考核齐全", align: "left" }, { text: "", align: "center" }],
  [{ text: "5", align: "center" }, { text: "年度运行报告初稿编制", align: "left" }, { text: "按附录M框架", align: "left" }, { text: "", align: "center" }],
  [{ text: "6", align: "center" }, { text: "用户满意度年度调查完成", align: "left" }, { text: "样本量达标", align: "left" }, { text: "", align: "center" }],
  [{ text: "7", align: "center" }, { text: "年度归档集整理完毕并试移交", align: "left" }, { text: "对照10.4.1", align: "left" }, { text: "", align: "center" }],
  [{ text: "8", align: "center" }, { text: "改进台账年度闭环情况说明", align: "left" }, { text: "逐项有结论", align: "left" }, { text: "", align: "center" }],
  [{ text: "9", align: "center" }, { text: "次年计划与预算建议编制", align: "left" }, { text: "经内部评审", align: "left" }, { text: "", align: "center" }],
  [{ text: "10", align: "center" }, { text: "考核迎检材料装订与电子版备妥", align: "left" }, { text: "两种介质齐备", align: "left" }, { text: "", align: "center" }],
], [800, 3800, 3000, 1426]));
items.push(H2("J.10  移交前完备性检查单（2030年）"));
items.push(tbl(["序号", "检查项", "要求", "结果"], [
  [{ text: "1", align: "center" }, { text: "四年全部台账、报告、影像归档完整", align: "left" }, { text: "目录核对无缺项", align: "left" }, { text: "", align: "center" }],
  [{ text: "2", align: "center" }, { text: "底图v4最终版入库与说明文档", align: "left" }, { text: "版本冻结", align: "left" }, { text: "", align: "center" }],
  [{ text: "3", align: "center" }, { text: "模型资产（模型包、参数、训练集说明）移交", align: "left" }, { text: "可加载运行", align: "left" }, { text: "", align: "center" }],
  [{ text: "4", align: "center" }, { text: "平台账号、密码、配置清单移交", align: "left" }, { text: "交接签字", align: "left" }, { text: "", align: "center" }],
  [{ text: "5", align: "center" }, { text: "装备档案与备件库房实物盘点", align: "left" }, { text: "账实相符", align: "left" }, { text: "", align: "center" }],
  [{ text: "6", align: "center" }, { text: "SOP两手册最终版与知识库移交", align: "left" }, { text: "含四年修订记录", align: "left" }, { text: "", align: "center" }],
  [{ text: "7", align: "center" }, { text: "采购人人员顶岗验证完成", align: "left" }, { text: "验证记录齐备", align: "left" }, { text: "", align: "center" }],
  [{ text: "8", align: "center" }, { text: "并行保障（三个月双轨）安排确认", align: "left" }, { text: "联系人表发布", align: "left" }, { text: "", align: "center" }],
  [{ text: "9", align: "center" }, { text: "移交证书与遗留事项清单双方确认", align: "left" }, { text: "书面签认", align: "left" }, { text: "", align: "center" }],
  [{ text: "10", align: "center" }, { text: "服务期满总结报告提交", align: "left" }, { text: "随归档集交付", align: "left" }, { text: "", align: "center" }],
], [800, 3800, 3000, 1426]));
items.push(tgap());

items.push(H1("附录K  四年资源投入与人员配置"));
items.push(p(["按服务年度配置运行团队与作业资源，人数随运行成熟度先增后稳：2027年以建设与建立机制为主并全负荷投入，2028—2029年常态运行，2030年叠加移交与知识转移任务。全部人员在服务期内保持相对稳定，核心岗位（项目负责人、平台运维负责人、数据与模型负责人）四年不更换，确需更换时报采购人书面同意。"]));
items.push(H2("K.1  年度人员配置表"));
items.push(tbl(["岗位", "职责要点", "2027", "2028", "2029", "2030"], [
  [{ text: "项目负责人", align: "left" }, { text: "总体协调、对采购人接口、考核与报告签发", align: "left" }, { text: "1", align: "center" }, { text: "1", align: "center" }, { text: "1", align: "center" }, { text: "1", align: "center" }],
  [{ text: "平台运维工程师", align: "left" }, { text: "应用运维、监控值守、版本发布、机房巡检", align: "left" }, { text: "2", align: "center" }, { text: "2", align: "center" }, { text: "2", align: "center" }, { text: "2", align: "center" }],
  [{ text: "数据工程师", align: "left" }, { text: "采集调度、双向校验运行、备份恢复、底图维护", align: "left" }, { text: "2", align: "center" }, { text: "2", align: "center" }, { text: "2", align: "center" }, { text: "2", align: "center" }],
  [{ text: "模型算法工程师", align: "left" }, { text: "M1—M8运行调优、精度抽检、产品发布", align: "left" }, { text: "2", align: "center" }, { text: "2", align: "center" }, { text: "2", align: "center" }, { text: "1", align: "center" }],
  [{ text: "装备运维人员", align: "left" }, { text: "五情装备巡检保养维修、备件管理、现场处置", align: "left" }, { text: "3", align: "center" }, { text: "3", align: "center" }, { text: "3", align: "center" }, { text: "2", align: "center" }],
  [{ text: "无人机飞手（持证）", align: "left" }, { text: "巡田任务执行、机场保障、影像质量检查", align: "left" }, { text: "2", align: "center" }, { text: "2", align: "center" }, { text: "2", align: "center" }, { text: "2", align: "center" }],
  [{ text: "用户支持与培训人员", align: "left" }, { text: "热线值守、工单受理、培训组织、回访", align: "left" }, { text: "2", align: "center" }, { text: "2", align: "center" }, { text: "2", align: "center" }, { text: "2", align: "center" }],
  [{ text: "质量安全员（兼）", align: "left" }, { text: "安全自查、制度归档、演练组织", align: "left" }, { text: "1", align: "center" }, { text: "1", align: "center" }, { text: "1", align: "center" }, { text: "1", align: "center" }],
  [{ text: "合计（人）", align: "left" }, { text: "—", align: "center" }, { text: "15", align: "center" }, { text: "15", align: "center" }, { text: "15", align: "center" }, { text: "13", align: "center" }],
], [2200, 3400, 800, 800, 800, 1026]));
items.push(p(["注：人数为全年投入的岗位数量，农忙关键期（播种、去雄、收获）按运行日历叠加临时保障力量，具体以各年度逐月运行日历为准。2027年12—15人月、2028年起每年18—24人月的投入强度与第三部分实施计划保持一致。"]));
items.push(H2("K.2  主要工器具与保障资源配置"));
items.push(tbl(["类别", "配置", "用途", "来源"], [
  [{ text: "车辆", align: "center" }, { text: "运维车辆2台（含越野能力）", align: "left" }, { text: "巡田、抢修、疑点核实", align: "left" }, { text: "我方自备", align: "center" }],
  [{ text: "工具", align: "center" }, { text: "网络测试仪、万用表、接地电阻仪等成套", align: "left" }, { text: "装备检修与标定", align: "left" }, { text: "我方自备", align: "center" }],
  [{ text: "标定", align: "center" }, { text: "便携式温湿光照校准仪", align: "left" }, { text: "传感器年度校准", align: "left" }, { text: "我方自备", align: "center" }],
  [{ text: "取证", align: "center" }, { text: "记录仪、拍照手机、RTK定位终端", align: "left" }, { text: "疑点核实取证", align: "left" }, { text: "我方自备", align: "center" }],
  [{ text: "办公", align: "center" }, { text: "驻场工位与办公设备（含打印装订）", align: "left" }, { text: "驻地运行值守", align: "left" }, { text: "与采购人商定", align: "center" }],
  [{ text: "库房", align: "center" }, { text: "备件耗材两级库房（现场+本地）", align: "left" }, { text: "备件存放与盘点", align: "left" }, { text: "我方落实", align: "center" }],
  [{ text: "劳保", align: "center" }, { text: "高温、雨季作业劳保用品", align: "left" }, { text: "现场作业保障", align: "left" }, { text: "我方自备", align: "center" }],
], [1100, 3600, 2400, 1926]));
items.push(H2("K.3  驻场与响应半径安排"));
items.push(tbl(["安排", "内容"], [
  [{ text: "驻场", align: "center" }, { text: "运行期安排不少于2人在基地周边驻地，覆盖日常巡检与紧急到场", align: "left" }],
  [{ text: "响应半径", align: "center" }, { text: "P1级故障2小时内到场；一般故障24小时内到场；疑点核实按约定时效到场", align: "left" }],
  [{ text: "农时保障", align: "center" }, { text: "播种、去雄、收获三个窗口实行驻地值守，无人机飞手随叫随到", align: "left" }],
  [{ text: "夜间与节假日", align: "center" }, { text: "7×24电话值班，节假日排班表提前一周报采购人备案", align: "left" }],
], [1800, 7226]));
items.push(tgap());

items.push(H1("附录L  成效与效益指标逐年目标分解"));
items.push(p(["结合同类项目运行经验设定四年成效目标：2027年建立基线、2028年稳定达标、2029年持续优化、2030年形成可复制经验。以下指标为运行成效的观测与考核参考，实际成效以年度实测与第三方（采购人组织）核验为准。"]));
items.push(tbl(["指标", "2027目标", "2028目标", "2029目标", "2030目标"], [
  [{ text: "病虫害与长势识别准确率", align: "left" }, { text: "建立基线，≥95%", align: "center" }, { text: "≥96.5%", align: "center" }, { text: "≥97%", align: "center" }, { text: "≥97.5%", align: "center" }],
  [{ text: "地块级产量预测误差", align: "left" }, { text: "≤15%（首次）", align: "center" }, { text: "≤10%", align: "center" }, { text: "≤7%", align: "center" }, { text: "≤3%—5%", align: "center" }],
  [{ text: "灾害/生育期关键预报提前量", align: "left" }, { text: "≥3天", align: "center" }, { text: "≥5天", align: "center" }, { text: "≥7天", align: "center" }, { text: "7—10天", align: "center" }],
  [{ text: "节水幅度（对照习惯灌溉）", align: "left" }, { text: "建立观测", align: "center" }, { text: "≥20%", align: "center" }, { text: "≥30%", align: "center" }, { text: "40%—50%区间验证", align: "center" }],
  [{ text: "节肥幅度（对照习惯施肥）", align: "left" }, { text: "建立观测", align: "center" }, { text: "≥15%", align: "center" }, { text: "≥25%", align: "center" }, { text: "30%—40%区间验证", align: "center" }],
  [{ text: "省工幅度（巡田/核查环节）", align: "left" }, { text: "≥50%", align: "center" }, { text: "≥65%", align: "center" }, { text: "≥75%", align: "center" }, { text: "≥80%", align: "center" }],
  [{ text: "制种亩产提升（对照本地近三年均值）", align: "left" }, { text: "建立基线", align: "center" }, { text: "≥5%", align: "center" }, { text: "≥10%", align: "center" }, { text: "15%—25%区间验证", align: "center" }],
  [{ text: "双向校验疑点年销号率", align: "left" }, { text: "≥90%", align: "center" }, { text: "≥92%", align: "center" }, { text: "≥95%", align: "center" }, { text: "≥95%", align: "center" }],
  [{ text: "数据完整率（年均可）", align: "left" }, { text: "≥95%", align: "center" }, { text: "≥96%", align: "center" }, { text: "≥97%", align: "center" }, { text: "≥97%", align: "center" }],
  [{ text: "装备年均在线率", align: "left" }, { text: "≥95%", align: "center" }, { text: "≥96%", align: "center" }, { text: "≥97%", align: "center" }, { text: "≥97%", align: "center" }],
  [{ text: "用户满意度", align: "left" }, { text: "≥90%", align: "center" }, { text: "≥92%", align: "center" }, { text: "≥95%", align: "center" }, { text: "≥95%", align: "center" }],
], [3200, 1450, 1450, 1450, 1476]));
items.push(note("说明：识别、产量、提前量、节水、节肥、省工、增产等指标为运行观测目标，参考同类项目经验区间设定，不构成收益承诺；实际成果受年度气候、农艺操作等因素影响，以实测为准。"));
items.push(tgap());

items.push(H1("附录M  年度运行报告框架模板"));
items.push(p(["每服务年度末提交《年度运行报告》，与年度考核、归档移交衔接。报告按以下框架编制，篇幅以实际运行内容为准，全部数据取自运行台账并可追溯。"]));
items.push(tbl(["章节", "内容要求", "主要数据来源"], [
  [{ text: "一、年度概述", align: "left" }, { text: "本年度运行总体情况、农时保障大事、总体结论", align: "left" }, { text: "月报汇总", align: "center" }],
  [{ text: "二、SLA年度实测", align: "left" }, { text: "十项SLA逐月与全年实测、考核得分、未达标说明", align: "left" }, { text: "SLA台账", align: "center" }],
  [{ text: "三、平台运行", align: "left" }, { text: "可用率、版本演进、故障复盘、容量趋势", align: "left" }, { text: "监控与工单台账", align: "center" }],
  [{ text: "四、装备运行", align: "left" }, { text: "在线率、巡检保养完成率、故障分析、备件消耗", align: "left" }, { text: "装备台账", align: "center" }],
  [{ text: "五、数据运行", align: "left" }, { text: "采集覆盖、完整率、疑点分析、底图版本演进", align: "left" }, { text: "数据服务台账", align: "center" }],
  [{ text: "六、模型运行", align: "left" }, { text: "M1—M8产品清单、精度抽检、调优记录", align: "left" }, { text: "模型台账", align: "center" }],
  [{ text: "七、用户服务", align: "left" }, { text: "工单统计、回访与满意度、培训完成情况", align: "left" }, { text: "服务台账", align: "center" }],
  [{ text: "八、安全与备份", align: "left" }, { text: "安全自查与整改、演练与恢复实测", align: "left" }, { text: "安全台账", align: "center" }],
  [{ text: "九、成效与效益", align: "left" }, { text: "对照附录L指标逐项给出实测值与结论", align: "left" }, { text: "成效台账", align: "center" }],
  [{ text: "十、问题与改进", align: "left" }, { text: "年度改进清单闭环情况、遗留事项", align: "left" }, { text: "改进台账", align: "center" }],
  [{ text: "十一、次年计划", align: "left" }, { text: "重点任务、资源需求、调整建议", align: "left" }, { text: "年度计划", align: "center" }],
  [{ text: "附件", align: "left" }, { text: "月报合订、演练记录、考核自评、归档集目录", align: "left" }, { text: "各台账", align: "center" }],
], [1800, 4600, 2626]));
items.push(tgap());

items.push(H1("附录N  年度服务事项交付清单"));
items.push(p(["按服务年度列出常态化交付事项与验收载体，作为月度例会检查与年度考核的对账依据。全部事项在运行期内按月滚动执行，年度末一次性对账确认。"]));
items.push(H2("N.1  每年常态化交付事项（四个年度通用）"));
items.push(tbl(["序号", "服务事项", "频次", "交付载体"], [
  [{ text: "1", align: "center" }, { text: "平台日巡检与监控值守", align: "left" }, { text: "每日", align: "center" }, { text: "巡检单（A.1）", align: "left" }],
  [{ text: "2", align: "center" }, { text: "数据备份（增量/全量）与抽验", align: "left" }, { text: "每日/每周", align: "center" }, { text: "备份记录单（A.5）", align: "left" }],
  [{ text: "3", align: "center" }, { text: "无人机巡田任务执行", align: "left" }, { text: "≤3天/轮", align: "center" }, { text: "任务与影像台账", align: "left" }],
  [{ text: "4", align: "center" }, { text: "装备月度巡检与保养", align: "left" }, { text: "每月", align: "center" }, { text: "巡检单（A.2）", align: "left" }],
  [{ text: "5", align: "center" }, { text: "双向校验运行与疑点核实", align: "left" }, { text: "持续/疑点5日", align: "center" }, { text: "疑点处置单（A.7）", align: "left" }],
  [{ text: "6", align: "center" }, { text: "八类模型产品发布", align: "left" }, { text: "按生育期节奏", align: "center" }, { text: "产品台账+发布检查单（J.6）", align: "left" }],
  [{ text: "7", align: "center" }, { text: "热线值守与工单处置", align: "left" }, { text: "7×24", align: "center" }, { text: "工单台账", align: "left" }],
  [{ text: "8", align: "center" }, { text: "运行月报", align: "left" }, { text: "每月10日前", align: "center" }, { text: "月报（附录D格式）", align: "left" }],
  [{ text: "9", align: "center" }, { text: "月度运行例会", align: "left" }, { text: "每月", align: "center" }, { text: "会议纪要（I.3）", align: "left" }],
  [{ text: "10", align: "center" }, { text: "安全月度自查", align: "left" }, { text: "每月", align: "center" }, { text: "自查清单（9.4）", align: "left" }],
  [{ text: "11", align: "center" }, { text: "用户回访", align: "left" }, { text: "每月抽访/每季全覆盖", align: "center" }, { text: "回访记录单（A.9）", align: "left" }],
  [{ text: "12", align: "center" }, { text: "备份恢复/应急演练", align: "left" }, { text: "每半年≥1次", align: "center" }, { text: "演练记录单（A.6）", align: "left" }],
  [{ text: "13", align: "center" }, { text: "培训四期", align: "left" }, { text: "每季1期", align: "center" }, { text: "签到评估表（A.8）", align: "left" }],
  [{ text: "14", align: "center" }, { text: "年度考核自评与迎检", align: "left" }, { text: "每年12月", align: "center" }, { text: "考核材料（J.9）", align: "left" }],
  [{ text: "15", align: "center" }, { text: "年度运行报告与归档移交", align: "left" }, { text: "每年12月", align: "center" }, { text: "年度报告（附录M）+归档集", align: "left" }],
], [800, 3800, 2200, 2226]));
items.push(H2("N.2  年度专属事项对照"));
items.push(tbl(["年度", "专属重点事项"], [
  [{ text: "2027", align: "center" }, { text: "底图v1建成、1600户建档立卡完成、三码关联贯通、双向校验规则库R01—R18上线、SOP两手册首版发布、存量装备接管建档", align: "left" }],
  [{ text: "2028", align: "center" }, { text: "底图v2更新、八类模型首轮全负荷运行、去雄去杂专项核查机制成熟、花期相遇预报服务常态化、产量预测误差降至≤10%", align: "left" }],
  [{ text: "2029", align: "center" }, { text: "底图v3更新、模型精度达标推进、跟岗陪练深化、示范观摩活动支撑、成效指标进入达标区间", align: "left" }],
  [{ text: "2030", align: "center" }, { text: "底图v4最终版、全量移交与顶岗验证、三个月并行保障、四年运行总结与可复制经验提炼", align: "left" }],
], [1100, 7926]));
items.push(p(["以上清单与正文各章制度条款、附录表单形成闭环：制度规定做法、日历规定节奏、表单承载留痕、考核验证结果，确保技术运行服务全程可检查、可追溯、可考核。"]));
items.push(tgap());

module.exports = items;
