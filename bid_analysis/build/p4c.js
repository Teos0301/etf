// 第四部分 技术运行服务方案 第七章~第九章
const { t, ph, H1, H2, H3, H4, p, pn, b, b2, note, caption, tbl, tgap } = require("./helpers");

const items = [];

items.push(H1("第七章  机房与运行环境保障"));
items.push(H2("7.1  运行环境现状与保障目标"));
items.push(p(["平台部署于采购人现有国产化服务器环境（2颗国产64核处理器、512G内存、32T存储，2025年平台升级项目建成），本项目应用区独立部署、资源隔离。运行环境保障目标：供电不中断、环境不超标、硬件零单点失效、故障恢复有预案，全年机房环境事件为零。"]));
items.push(H2("7.2  供电保障"));
items.push(tbl(["保障项", "配置/措施", "检查频次"], [
  ["市电接入", { text: "机房双回路供电检查、配电柜巡检", align: "left" }, { text: "月检", align: "center" }],
  ["UPS不间断电源", { text: "断电续航能力不低于2小时，季度放电测试", align: "left" }, { text: "季检＋年测", align: "center" }],
  ["油机/应急供电衔接", { text: "与采购人确认应急供电预案，超2小时停电启动衔接", align: "left" }, { text: "预案年度演练", align: "center" }],
  ["设备电源冗余", { text: "关键设备双电源模块状态检查", align: "left" }, { text: "月检", align: "center" }],
], [2000, 4600, 2426]));
items.push(tgap());
items.push(H2("7.3  机房环境保障"));
items.push(p(["按精密机房标准维持运行环境：温度22±2℃、湿度40%—60%，配置精密空调并检查制冷剂与滤网；机房防尘、防潮、防雷、消防设施完好；温湿度传感器接入监控，超限自动告警。现场巡检每月一次，与采购人机房管理方建立联合巡检记录。"]));
items.push(H2("7.4  硬件与存储保障"));
items.push(b([t("RAID保护：服务器磁盘RAID状态月检，坏盘48小时内更换，更换后完成重建验证；")]));
items.push(b([t("存储扩容：影像与成果数据按年度滚动扩容（详见6.3容量管理），扩容窗口安排在农闲期；")]));
items.push(b([t("配件储备：电源模块、内存、硬盘等常用配件建立备件清单，与供应商签订快速供货协议；")]));
items.push(b([t("硬件维保：服务器整机维保衔接2025年项目的3年硬件运维服务，我方负责总体协同与报修，避免多头运维。")]));
items.push(H2("7.5  机房巡检清单"));
items.push(tbl(["检查项", "合格标准", "频次"], [
  ["温湿度", { text: "22±2℃／40%—60%", align: "left" }, { text: "实时监控＋月度现场", align: "left" }],
  ["UPS状态", { text: "电量正常、无告警、放电测试达标", align: "left" }, { text: "月检／季测", align: "left" }],
  ["空调运行", { text: "制冷正常、滤网清洁、无漏水", align: "left" }, { text: "月检", align: "left" }],
  ["服务器指示", { text: "无故障灯、风扇正常、温度正常", align: "left" }, { text: "日远程＋月现场", align: "left" }],
  ["RAID状态", { text: "全部Online、无降级", align: "left" }, { text: "月检", align: "left" }],
  ["消防与门禁", { text: "灭火器有效、门禁记录正常", align: "left" }, { text: "季度", align: "left" }],
  ["线缆与接地", { text: "整理规范、接地完好", align: "left" }, { text: "季度", align: "left" }],
], [2400, 4600, 2026]));
items.push(tgap());
items.push(H2("7.6  机房应急联系与升级"));
items.push(tbl(["情形", "第一响应", "升级路径", "时限"], [
  ["机房环境超限", { text: "远程告警确认＋通知机房管理方", align: "left" }, { text: "1小时未恢复→运行负责人", align: "left" }, { text: "即时", align: "center" }],
  ["市电中断", { text: "确认UPS接管、评估续航", align: "left" }, { text: "接近2小时→启动应急供电预案", align: "left" }, { text: "即时", align: "center" }],
  ["硬件故障", { text: "定位部件、备件更换", align: "left" }, { text: "无备件→供应商紧急调货", align: "left" }, { text: "48小时内", align: "center" }],
  ["机房整体不可用", { text: "通报采购人、评估业务影响", align: "left" }, { text: "专班决策应急方案", align: "left" }, { text: "30分钟内通报", align: "center" }],
], [2000, 2800, 2800, 1426]));
items.push(tgap());

items.push(H1("第八章  网络与传输保障"));
items.push(H2("8.1  网络保障目标"));
items.push(p(["保障“端—边—云”全链路连通：装备回传链路全年可用，监测数据完整率≥95%，断网数据可完整补传，关键农时零长时间断链。"]));
items.push(H2("8.2  链路组成与保障措施"));
items.push(tbl(["链路", "组成", "保障措施"], [
  ["装备回传链路", { text: "4G全网通（存量五情监测站与新购装备）", align: "left" }, { text: "流量年度保障、SIM卡台账管理、信号强度巡检", align: "left" }],
  ["机场高速链路", { text: "以太网/光纤接入（无人机机场）", align: "left" }, { text: "链路双检查、带宽监测", align: "left" }],
  ["移动端接入", { text: "公网HTTPS（小程序/PC端）", align: "left" }, { text: "证书有效期管理、接入性能监测", align: "left" }],
  ["平台内部网络", { text: "机房内部网络", align: "left" }, { text: "交换设备巡检、端口最小化开放", align: "left" }],
], [2000, 3200, 3826]));
items.push(tgap());
items.push(H2("8.3  断网续传与边缘计算"));
items.push(p(["针对田间网络波动，实行三重保障：一是端侧缓存，装备与作业终端本地暂存数据，链路恢复后自动补传；二是边缘预处理，网关侧完成数据校验与压缩，降低对主链路依赖；三是断链监控，平台实时监测各装备链路状态，断链超2小时生成P2级工单处置。补传数据入库时触发完整性核对，确保断链期数据不丢不重。"]));
items.push(H2("8.4  流量与通信费用保障"));
items.push(p(["全部在册装备SIM卡建立台账，流量费用按年度预算保障并按月核查用量，异常用量（超套餐、长期零流量）即查即改；套餐到期前30日续费，杜绝因欠费停机导致的数据断档。"]));
items.push(H3("8.4.1  SIM卡台账字段"));
items.push(tbl(["字段", "说明"], [
  ["卡号/ICCID", { text: "运营商卡唯一标识", align: "left" }],
  ["关联设备码", { text: "绑定装备，一卡一设备", align: "left" }],
  ["运营商/套餐", { text: "套餐内容与月流量", align: "left" }],
  ["开通日/到期日", { text: "到期前30日提醒续费", align: "left" }],
  ["月用量", { text: "超套餐或零流量异常核查", align: "left" }],
  ["状态", { text: "在用/停用/更换记录", align: "left" }],
], [2600, 6426]));
items.push(tgap());
items.push(H2("8.5  网络故障处置预案"));
items.push(tbl(["故障场景", "处置动作", "时限"], [
  ["单装备断链", { text: "远程重启引导→现场检查SIM/天线→更换备件", align: "left" }, { text: "24小时内恢复", align: "left" }],
  ["片区性断链", { text: "排查基站/供电因素→通报运营商→启用移动补测", align: "left" }, { text: "12小时内响应", align: "left" }],
  ["机场链路中断", { text: "切换备用接入→现场排查→飞行任务顺延", align: "left" }, { text: "24小时内恢复", align: "left" }],
  ["平台侧出口故障", { text: "协调机房管理方→启用应急出口", align: "left" }, { text: "2小时内响应", align: "left" }],
], [2200, 4600, 2226]));
items.push(tgap());

items.push(H1("第九章  数据安全运行保障"));
items.push(H2("9.1  保障原则与范围"));
items.push(p(["数据安全运行执行“最小采集、加密存储、授权使用、审批导出、全程审计”二十字方针，重点保护约1600户建档主体个人敏感信息（姓名、身份证、联系方式）、备案业务数据、一张网空间成果。运行期安全责任落实到质量安全组，逐月自查、逐季复核。"]));
items.push(H2("9.2  账号与权限运行管理"));
items.push(tbl(["管理动作", "内容", "频次"], [
  ["账号生命周期", { text: "入职开通、转岗调整、离职当日停用，无共享账号", align: "left" }, { text: "随时", align: "center" }],
  ["权限三维复核", { text: "按“主体类别×网格范围×功能模块”复核最小授权", align: "left" }, { text: "季度", align: "center" }],
  ["特权账号管控", { text: "数据库/服务器特权操作堡垒机审计", align: "left" }, { text: "持续", align: "center" }],
  ["弱口令检查", { text: "口令强度策略、登录失败锁定", align: "left" }, { text: "季度", align: "center" }],
  ["外部账号清理", { text: "企业/服务队伍账号年度复审", align: "left" }, { text: "年度", align: "center" }],
], [2200, 4800, 2026]));
items.push(tgap());
items.push(H2("9.3  敏感数据运行保护"));
items.push(b([t("存储加密：身份证、手机号等敏感字段加密存储，界面脱敏展示；")]));
items.push(b([t("导出审批：批量导出需采购人审批，导出文件加水印与用途标识；")]));
items.push(b([t("传输加密：全站HTTPS、装备回传加密校验；")]));
items.push(b([t("展示管控：村组公示内容经采购人审核后发布，公示不含敏感字段；")]));
items.push(b([t("销毁处置：过期数据、报废介质按规程销毁并记录。")]));
items.push(H2("9.4  安全审计与月度检查清单"));
items.push(p(["登录、查询、导出、修改四类操作全量审计，审计日志保存期不少于服务期。质量安全组每月按以下清单自查，季度配合采购人复核；年度出具《运行安全审计报告》随考核材料提交。"]));
items.push(tbl(["月度检查项", "检查内容", "合格标准"], [
  ["账号核查", { text: "在职人员账号与岗位匹配、离职账号已停用", align: "left" }, { text: "无冗余账号", align: "left" }],
  ["日志审计抽查", { text: "导出、修改、特权操作日志抽查", align: "left" }, { text: "无异常或已闭环", align: "left" }],
  ["敏感访问抽查", { text: "户档查询记录抽查", align: "left" }, { text: "无越权访问", align: "left" }],
  ["补丁与漏洞", { text: "漏洞扫描结果与补丁状态", align: "left" }, { text: "高危当月修复", align: "left" }],
  ["备份状态", { text: "备份成功率与抽验结果", align: "left" }, { text: "100%成功", align: "left" }],
], [2200, 4400, 2426]));
items.push(tgap());

module.exports = items;
