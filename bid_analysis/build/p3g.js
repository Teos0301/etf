// 第三部分 实施计划与进度安排 第十八章~第二十五章
const { t, ph, H1, H2, H3, H4, p, pn, b, b2, note, caption, tbl, tgap } = require("./helpers");

const items = [];

items.push(H1("第十八章  质量保证计划"));
items.push(H2("18.1  质量目标"));
items.push(p(["交付质量目标：功能验收一次通过率≥95%、数据质量指标全达标（见第二部分第二十章）、文档交付齐全率100%、年度考核各项指标达标。"]));
items.push(H2("18.2  质量管理措施"));
items.push(tbl(["环节", "措施"], [
  ["需求与设计", { text: "评审签字后冻结，变更走流程", align: "left" }],
  ["开发", { text: "编码规范、代码评审、每日构建", align: "left" }],
  ["测试", { text: "六级测试体系（第一部分第十九章）", align: "left" }],
  ["数据", { text: "三级质控＋双向校验＋月度稽核", align: "left" }],
  ["装备", { text: "三级验收＋参数逐项实测留证", align: "left" }],
  ["文档", { text: "模板统一、版本受控、三级审签", align: "left" }],
], [2200, 6826]));
items.push(tgap());
items.push(H2("18.3  质量组织"));
items.push(p(["质量与安全员独立行使质量监督职责，直接对项目经理负责；每季度出具质量分析报告，重大质量问题即时上报采购人并限期整改。"]));

items.push(H1("第十九章  安全管理计划"));
items.push(H2("19.1  生产作业安全"));
items.push(p(["现场安装、登高立杆、用电作业执行安全操作规程，作业人员持证上岗并购买意外保险；无人机作业执行空域报备与持证飞行要求，恶劣天气禁止作业。"]));
items.push(H2("19.2  数据与系统安全"));
items.push(p(["执行第一部分第十六章安全保障体系：敏感信息加密脱敏、权限三维授权、操作全审计、备份与恢复演练每半年一次。"]));
items.push(H2("19.3  保密管理"));
items.push(p(["项目全员签署保密协议，涉及1600户个人信息与空间成果的数据不得外传；项目文档按采购人要求定级管理，服务期满按约定处置。"]));

items.push(H1("第二十章  现场实施管理"));
items.push(H2("20.1  现场人员组织"));
items.push(p(["现场实施实行“核心常驻＋农忙加密”模式：日常核心岗位常驻4—6人，建设高峰期与建档攻坚期全员进场，农忙关键期（春播、去雄、收获）现场在场人员峰值约10—12人，与年度工作量估算（第二章2.7）匹配。"]));
items.push(tbl(["时期", "在场人员", "主要工作"], [
  ["建设高峰期（首年1—7月）", { text: "8—12人", align: "center" }, { text: "装备交付、平台建设、建档攻坚", align: "left" }],
  ["生产服务期（每年4—10月）", { text: "4—6人（关键节点峰值10—12人）", align: "center" }, { text: "数据服务、模型服务、巡检运维", align: "left" }],
  ["农闲期（每年11—3月）", { text: "2—3人＋远程支持", align: "center" }, { text: "治理复盘、年报编制、培训筹备", align: "left" }],
], [3000, 3000, 3026]));
items.push(tgap());
items.push(H2("20.2  现场行为规范"));
items.push(p(["现场人员统一标识、遵守村规民约与农时纪律；入户采集持证亮码（采集员编号＋网格员陪同）；现场问题当日记录、当周闭环。"]));
items.push(H2("20.3  现场物资与台账"));
items.push(p(["现场工具、备件、宣传材料建立台账，领用登记；装备备件库存动态更新，确保关键装备故障48小时内恢复。"]));

items.push(H1("第二十一章  沟通与协调机制"));
items.push(H2("21.1  沟通渠道"));
items.push(tbl(["沟通形式", "频次", "参加方", "内容"], [
  ["周例会", { text: "每周", align: "center" }, { text: "项目部", align: "left" }, { text: "进度、问题、风险", align: "left" }],
  ["月度联席会", { text: "每月", align: "center" }, { text: "采购人专班＋项目部", align: "left" }, { text: "月度成果、下月计划", align: "left" }],
  ["季度汇报会", { text: "每季", align: "center" }, { text: "采购人领导层", align: "left" }, { text: "阶段成果汇报", align: "left" }],
  ["专题协调会", { text: "按需", align: "center" }, { text: "相关方", align: "left" }, { text: "重大事项协调", align: "left" }],
  ["即时沟通", { text: "随时", align: "center" }, { text: "双方工作群＋值班电话", align: "left" }, { text: "日常事务与应急", align: "left" }],
], [1800, 1000, 2600, 3626]));
items.push(tgap());
items.push(H2("21.2  报告体系"));
items.push(p(["执行周报、月报、季报、年报四级报告（纳入28种报告体系），报告模板经采购人确认；重要节点（装备交付、平台上线、建档完成、年度验收）48小时内提交专题报告。"]));

items.push(H1("第二十二章  变更管理"));
items.push(H2("22.1  变更范围与流程"));
items.push(p(["范围、进度、质量、安全四类变更纳入统一管理：变更申请（书面）→影响评估（工期/成本/质量）→双方审批→实施验证→归档。未经审批不得实施变更。"]));
items.push(H2("22.2  变更时限"));
items.push(tbl(["变更类型", "评估时限", "审批主体"], [
  ["一般变更（不影响里程碑）", { text: "3个工作日", align: "center" }, { text: "项目经理＋采购人代表", align: "left" }],
  ["重要变更（影响里程碑/费用）", { text: "5个工作日", align: "center" }, { text: "采购人专班＋我方公司", align: "left" }],
  ["紧急变更（影响农时/安全）", { text: "24小时", align: "center" }, { text: "双方项目负责人先口头后书面", align: "left" }],
], [3400, 2400, 3226]));
items.push(tgap());
items.push(H2("22.3  农时应急变更"));
items.push(p(["涉及农时窗口的紧急变更（如灾害应对新增作业任务、极端天气计划调整）按“先处置、后补手续”执行，处置后3个工作日内完成书面确认。"]));

items.push(H1("第二十三章  实施风险管理"));
items.push(H2("23.1  实施阶段风险台账"));
items.push(tbl(["阶段", "主要风险", "防控措施"], [
  ["准备期", { text: "存量接口授权滞后、底册数据不全", align: "left" }, { text: "进场7日内提交依赖清单，专班协调限期解决", align: "left" }],
  ["交付期", { text: "装备供货延迟、★参数澄清滞后", align: "left" }, { text: "备货前置＋备选机型＋分批交叉安装（见第十章）", align: "left" }],
  ["建设期", { text: "需求反复、集成联调受阻", align: "left" }, { text: "需求冻结＋迭代评审＋场景用例前置", align: "left" }],
  ["建档期", { text: "农户外出、权属纠纷、进度滞后", align: "left" }, { text: "弹性预约＋专班协调＋3—4组并行赶工", align: "left" }],
  ["运行期", { text: "极端天气、装备故障、数据质量波动", align: "left" }, { text: "多窗口作业＋备件库＋校验月报督办", align: "left" }],
  ["移交期", { text: "资料不全、人员流失", align: "left" }, { text: "逐年归档移交＋AB角＋知识库沉淀", align: "left" }],
], [1400, 3400, 4226]));
items.push(tgap());
items.push(H2("23.2  风险跟踪"));
items.push(p(["风险台账每月更新（概率、影响、状态），月度联席会通报；触发预警阈值（进度偏差≥5个工作日或质量指标跌破目标）立即启动应对预案并上报。"]));

items.push(H1("第二十四章  成果交付清单"));
items.push(H2("24.1  分阶段交付清单"));
items.push(tbl(["阶段", "交付成果"], [
  ["准备期", { text: "实施方案、存量衔接方案、S01—S08规范、五项管理制度", align: "left" }],
  ["装备交付", { text: "装备台账、三级验收记录、赋码记录、资产登记", align: "left" }],
  ["平台建设", { text: "需求与设计文档、测试报告、上线报告、操作手册", align: "left" }],
  ["建档采集", { text: "建档主体台账（约1600户）、底图版本、数据字典执行版", align: "left" }],
  ["年度运行", { text: "28种报告体系成果、年度考核报表、模型评估报告", align: "left" }],
  ["总结移交", { text: "四年示范总结报告、移交清单、全部知识资产", align: "left" }],
], [1800, 7226]));
items.push(tgap());
items.push(H2("24.2  交付文档编号清单"));
items.push(tbl(["文档编号", "文档名称", "交付节点"], [
  ["D01", { text: "项目实施方案", align: "left" }, { text: "准备期", align: "center" }],
  ["D02", { text: "存量衔接整合方案", align: "left" }, { text: "准备期", align: "center" }],
  ["D03", { text: "需求规格说明书", align: "left" }, { text: "建设期", align: "center" }],
  ["D04", { text: "概要/详细设计说明书", align: "left" }, { text: "建设期", align: "center" }],
  ["D05", { text: "数据字典（执行版）", align: "left" }, { text: "建设期", align: "center" }],
  ["D06", { text: "接口清单与接口规范", align: "left" }, { text: "建设期", align: "center" }],
  ["D07", { text: "三码赋码核验报告", align: "left" }, { text: "建档期", align: "center" }],
  ["D08", { text: "装备验收报告（三级）", align: "left" }, { text: "交付期", align: "center" }],
  ["D09", { text: "测试报告（集成/性能/安全）", align: "left" }, { text: "上线前", align: "center" }],
  ["D10", { text: "上线试运行报告", align: "left" }, { text: "试运行期末", align: "center" }],
  ["D11", { text: "建档主体台账（年度版）", align: "left" }, { text: "建档完成后", align: "center" }],
  ["D12", { text: "操作手册（分用户）与培训教材", align: "left" }, { text: "上线期", align: "center" }],
  ["D13", { text: "运维手册与安全运行手册", align: "left" }, { text: "上线期", align: "center" }],
  ["D14", { text: "年度考核自评报告与佐证材料", align: "left" }, { text: "每年末", align: "center" }],
  ["D15", { text: "四年示范总结报告与移交清单", align: "left" }, { text: "移交期", align: "center" }],
], [1300, 5100, 2626]));
items.push(tgap());
items.push(H2("24.3  交付要求"));
items.push(p(["全部交付物以书面＋电子双形式交付，电子文档可编辑源文件一并移交；交付物清单逐项签收，纳入项目档案。"]));

items.push(H1("第二十五章  服务期各年度考核指标"));
items.push(H2("25.1  年度考核指标表"));
items.push(tbl(["指标", "2027", "2028", "2029", "2030"], [
  ["建档覆盖率（1600户）", { text: "100%", align: "center" }, { text: "保持", align: "center" }, { text: "保持", align: "center" }, { text: "保持", align: "center" }],
  ["底图覆盖率（5000亩）", { text: "100%", align: "center" }, { text: "年度更新", align: "center" }, { text: "年度更新", align: "center" }, { text: "年度更新", align: "center" }],
  ["建档准确率", { text: "≥99%", align: "center" }, { text: "≥99%", align: "center" }, { text: "≥99%", align: "center" }, { text: "≥99%", align: "center" }],
  ["监测数据完整率", { text: "≥95%", align: "center" }, { text: "≥95%", align: "center" }, { text: "≥95%", align: "center" }, { text: "≥95%", align: "center" }],
  ["疑点整改率", { text: "100%", align: "center" }, { text: "100%", align: "center" }, { text: "100%", align: "center" }, { text: "100%", align: "center" }],
  ["报告交付率（28种）", { text: "100%", align: "center" }, { text: "100%", align: "center" }, { text: "100%", align: "center" }, { text: "100%", align: "center" }],
  ["模型精度达标", { text: "首轮运行", align: "center" }, { text: "全部达标", align: "center" }, { text: "持续达标", align: "center" }, { text: "持续达标", align: "center" }],
  ["农户满意度", { text: "≥85%", align: "center" }, { text: "≥90%", align: "center" }, { text: "≥90%", align: "center" }, { text: "≥90%", align: "center" }],
], [3200, 1450, 1450, 1450, 1476]));
items.push(tgap());
items.push(H2("25.2  考核配合"));
items.push(p(["我方按年度提交自评报告与佐证材料，配合采购人组织的年度考核；考核发现问题限期整改并闭环销号，整改结果纳入下年度计划。"]));
items.push(H2("25.3  结语"));
items.push(p(["本实施计划以5000亩基地、约1600户建档主体的真实规模为基准，以四个制种年度的农时节奏为主线，里程碑清晰、责任到人、量化可考，能够保障项目按期、保质、可持续地交付运行，形成经得起考核的示范成效。"]));

module.exports = items;
