// 第一部分 总体方案 第九章~第十一章
const { t, ph, H1, H2, H3, H4, p, pn, b, b2, note, caption, tbl, tgap } = require("./helpers");

const items = [];

items.push(H1("第九章  八类智能模型体系设计"));
items.push(H2("9.1  模型体系总览"));
items.push(p(["八类智能模型以“已建深化＋增量新建”两类组织，全部以模型服务方式部署，输出标准化分析产品。模型清单及其与现有系统的关系如下："]));
items.push(tbl(["序号", "模型", "现状", "输入数据", "输出产品"], [
  ["M1", { text: "长势监测分析模型", align: "center" }, "深化", { text: "全景长势影像、无人机多光谱、遥感指数", align: "left" }, { text: "网格/地块长势等级图与指数曲线", align: "left" }],
  ["M2", { text: "病虫害监测预警模型", align: "center" }, "深化", { text: "虫情测报曲线、孢子图像、气象、影像", align: "left" }, { text: "病虫害发生等级与防治处方建议", align: "left" }],
  ["M3", { text: "灾害监测预警模型", align: "center" }, "深化", { text: "气象9要素、灾害监测分析系统输出", align: "left" }, { text: "霜冻/高温/大风/冰雹网格级预警", align: "left" }],
  ["M4", { text: "全生育期动态模拟模型", align: "center" }, "深化", { text: "积温、降水、播期、品种参数", align: "left" }, { text: "生育期进程表、农事窗口预报", align: "left" }],
  ["M5", { text: "产量与品质预测模型", align: "center" }, "深化", { text: "长势指数、密度、墒情、历史产量", align: "left" }, { text: "地块级产量/品质预测与企业报表", align: "left" }],
  ["M6", { text: "去雄去杂监管识别模型", align: "center" }, "新建", { text: "去雄期无人机影像、地面核查照片", align: "left" }, { text: "去雄进度图、去杂不彻底疑点清单", align: "left" }],
  ["M7", { text: "种植密度测算模型", align: "center" }, "新建", { text: "苗期无人机高分影像、株距参数", align: "left" }, { text: "地块密度图、缺苗断垄告警", align: "left" }],
  ["M8", { text: "产加销调度分析模型", align: "center" }, "深化", { text: "备案面积、产量预测、收购与销售流向（我来报）", align: "left" }, { text: "产加销调度报表与缺口预警", align: "left" }],
], [700, 2400, 900, 2700, 2326]));
items.push(tgap());
items.push(H2("9.2  模型技术实现"));
items.push(p(["M1—M5在现有动态监测系统与全生育期模拟系统基础上深化：统一输入接口、增加地块级输出粒度、补充样本库（利用已有影像与测报数据）。M6、M7为新建算子：基于无人机高分影像的目标检测与计数算法，配合人工标定样本训练，进场后首个生产季完成样本采集与首轮训练，第二个生产季达到实用精度。M8在产加销信息调度系统数据通道上增加分析报表服务。全部模型输出通过统一产品接口供应用层调用。"]));
items.push(H2("9.3  模型验证与精度指标"));
items.push(tbl(["模型", "验证方式", "精度/时效指标"], [
  ["M1 长势", { text: "与地面巡查样本比对", align: "left" }, { text: "长势等级判别一致率≥90%", align: "left" }],
  ["M2 病虫害", { text: "与植保测报灯实测比对", align: "left" }, { text: "中等以上发生事件预警准确率≥85%", align: "left" }],
  ["M3 灾害", { text: "与气象实况比对", align: "left" }, { text: "预警提前量≥2小时", align: "left" }],
  ["M4 生育期", { text: "与网格员物候记录比对", align: "left" }, { text: "关键生育期误差≤±3天", align: "left" }],
  ["M5 产量", { text: "与实测产量回归验证", align: "left" }, { text: "地块级相对误差≤10%", align: "left" }],
  ["M6 去雄", { text: "与人工抽检比对", align: "left" }, { text: "疑点检出召回率≥85%", align: "left" }],
  ["M7 密度", { text: "与样方人工计数比对", align: "left" }, { text: "密度估算相对误差≤8%", align: "left" }],
  ["M8 产加销", { text: "与收购台账核对", align: "left" }, { text: "报表口径差异率≤2%", align: "left" }],
], [1600, 3400, 4026]));
items.push(tgap());
items.push(H2("9.4  模型运行保障"));
items.push(p(["模型服务纳入统一运维：每月输出模型运行报告（调用量、异常、精度抽检），每年生产季结束后进行年度复训与参数修订；模型版本变更留痕，确保四年服务期内模型持续进化且可追溯。"]));
items.push(H2("9.5  模型产品清单"));
items.push(tbl(["模型", "产品名称", "输出形式", "推送对象"], [
  ["M1", { text: "网格长势等级图", align: "left" }, { text: "空间图＋指数表", align: "left" }, { text: "管理/网格", align: "left" }],
  ["M1", { text: "户级长势简报", align: "left" }, { text: "小程序推送", align: "left" }, { text: "农户（1600户）", align: "left" }],
  ["M2", { text: "病虫害发生等级与防治处方", align: "left" }, { text: "预警单＋处置建议", align: "left" }, { text: "管理/网格/农户", align: "left" }],
  ["M3", { text: "灾害网格预警单", align: "left" }, { text: "短信＋小程序提醒", align: "left" }, { text: "管理/网格/农户", align: "left" }],
  ["M4", { text: "生育期进程表与农事窗口预报", align: "left" }, { text: "报表＋驾驶舱图层", align: "left" }, { text: "管理/企业", align: "left" }],
  ["M4", { text: "去雄窗口专项预报", align: "left" }, { text: "专题报告", align: "left" }, { text: "管理/企业/网格", align: "left" }],
  ["M5", { text: "地块级产量与品质预测", align: "left" }, { text: "报表＋空间图", align: "left" }, { text: "管理/企业", align: "left" }],
  ["M6", { text: "去雄进度图与疑点清单", align: "left" }, { text: "空间图＋工单", align: "left" }, { text: "管理/网格", align: "left" }],
  ["M7", { text: "地块密度图与缺苗告警", align: "left" }, { text: "空间图＋工单", align: "left" }, { text: "管理/网格/农户", align: "left" }],
  ["M8", { text: "产加销调度报表", align: "left" }, { text: "旬报＋驾驶舱", align: "left" }, { text: "管理/企业", align: "left" }],
], [700, 3600, 2400, 2326]));

items.push(H1("第十章  数据资源体系设计"));
items.push(H2("10.1  数据分类分级"));
items.push(p(["按对象与来源将项目数据分为八类，并按敏感程度分级管理："]));
items.push(tbl(["数据类", "主要内容", "来源", "级别"], [
  ["主体户档数据", { text: "1600户主体身份、承包关系、联系方式、账户绑定", align: "left" }, { text: "建档采集＋备案同步", align: "left" }, { text: "敏感（脱敏展示）", align: "center" }],
  ["地块空间数据", { text: "地块边界、面积、四至、品种、委托企业", align: "left" }, { text: "上图入库＋年度更新", align: "left" }, { text: "内部", align: "center" }],
  ["网格管理数据", { text: "网格边界、网格员、巡查轨迹、考核记录", align: "left" }, { text: "网格化管理", align: "left" }, { text: "内部", align: "center" }],
  ["物联监测数据", { text: "长势影像、虫情、孢子、墒肥情、气象序列", align: "left" }, { text: "五情监测站＋新增装备", align: "left" }, { text: "内部", align: "center" }],
  ["备案业务数据", { text: "经营备案、生产备案申报与审批记录", align: "left" }, { text: "备案系统（含国家平台同步）", align: "left" }, { text: "敏感", align: "center" }],
  ["校验疑点数据", { text: "双向校验规则触发与处置记录", align: "left" }, { text: "校验引擎", align: "left" }, { text: "内部", align: "center" }],
  ["产加销数据", { text: "生产进度、加工进度、收购、销售流向", align: "left" }, { text: "产加销调度系统＋我来报", align: "left" }, { text: "内部", align: "center" }],
  ["遥感成果数据", { text: "卫星/无人机影像、识别图斑、面积核查结论", align: "left" }, { text: "遥感应用服务系统", align: "left" }, { text: "内部", align: "center" }],
], [1800, 3400, 2400, 1426]));
items.push(tgap());
items.push(H2("10.2  数据字典（核心表样例）"));
items.push(p(["进场后10日内提交完整《数据字典》（含全部表结构、字段、码值、约束），核心表样例如下："]));
items.push(H3("10.2.1  主体户档表（T_HU）"));
items.push(tbl(["字段", "类型", "说明"], [
  ["ZHUTI_MA", { text: "char(14)", align: "center" }, { text: "主体码（主键）", align: "left" }],
  ["XING_MING", { text: "varchar(50)", align: "center" }, { text: "户主姓名", align: "left" }],
  ["ZHENG_JIAN", { text: "char(18)", align: "center" }, { text: "身份证号（加密存储）", align: "left" }],
  ["XIANG_CUN", { text: "varchar(60)", align: "center" }, { text: "所在乡镇村", align: "left" }],
  ["DIAN_HUA", { text: "varchar(20)", align: "center" }, { text: "联系电话（加密存储）", align: "left" }],
  ["WANG_GE_ID", { text: "char(6)", align: "center" }, { text: "所属网格编号", align: "left" }],
  ["DANG_AN_ZT", { text: "char(1)", align: "center" }, { text: "建档状态（1新建/2复核/3冻结）", align: "left" }],
], [2200, 2200, 4626]));
items.push(tgap());
items.push(H3("10.2.2  地块表（T_DI）"));
items.push(tbl(["字段", "类型", "说明"], [
  ["DI_KUAI_MA", { text: "char(8)", align: "center" }, { text: "地块码（主键）", align: "left" }],
  ["ZHUTI_MA", { text: "char(14)", align: "center" }, { text: "关联主体码（外键）", align: "left" }],
  ["WANG_GE_ID", { text: "char(6)", align: "center" }, { text: "所属网格编号", align: "left" }],
  ["MIAN_JI", { text: "decimal(10,2)", align: "center" }, { text: "地块面积（亩）", align: "left" }],
  ["SI_ZHI", { text: "text", align: "center" }, { text: "地块四至描述", align: "left" }],
  ["PIN_ZHONG", { text: "varchar(30)", align: "center" }, { text: "种植品种代号", align: "left" }],
  ["WEI_TU_QY", { text: "varchar(100)", align: "center" }, { text: "委托企业", align: "left" }],
  ["GEOM", { text: "geometry", align: "center" }, { text: "地块边界（2000国家大地坐标系）", align: "left" }],
], [2200, 2200, 4626]));
items.push(tgap());
items.push(H3("10.2.3  设备台账表（T_SB）"));
items.push(tbl(["字段", "类型", "说明"], [
  ["SHE_BEI_MA", { text: "char(6)", align: "center" }, { text: "设备码（主键）", align: "left" }],
  ["LEI_XING", { text: "varchar(30)", align: "center" }, { text: "设备类型（机场/长势/虫情/孢子/墒情/气象/作业装备）", align: "left" }],
  ["WANG_GE_ID", { text: "char(6)", align: "center" }, { text: "落图网格", align: "left" }],
  ["WEI_ZHI", { text: "geometry", align: "center" }, { text: "安装点位", align: "left" }],
  ["ZHUANG_TAI", { text: "char(1)", align: "center" }, { text: "运行状态（1在线/2离线/3维修）", align: "left" }],
  ["WEI_BAO_QI", { text: "date", align: "center" }, { text: "维保到期日", align: "left" }],
], [2200, 2200, 4626]));
items.push(tgap());
items.push(H3("10.2.4  网格表（T_WANG_GE）"));
items.push(tbl(["字段", "类型", "说明"], [
  ["WANG_GE_ID", { text: "char(6)", align: "center" }, { text: "网格编号（主键）", align: "left" }],
  ["PIAN_QU_ID", { text: "char(2)", align: "center" }, { text: "所属片区", align: "left" }],
  ["MIAN_JI", { text: "decimal(10,2)", align: "center" }, { text: "网格面积（亩）", align: "left" }],
  ["GEOM", { text: "geometry", align: "center" }, { text: "网格边界", align: "left" }],
  ["ZHUANG_TAI", { text: "char(1)", align: "center" }, { text: "状态（1启用/2调整/3停用）", align: "left" }],
], [2200, 2200, 4626]));
items.push(tgap());
items.push(H3("10.2.5  校验疑点表（T_JIAO_YAN）"));
items.push(tbl(["字段", "类型", "说明"], [
  ["GONG_DAN_ID", { text: "char(12)", align: "center" }, { text: "工单编号（主键）", align: "left" }],
  ["GUI_ZE_ID", { text: "char(4)", align: "center" }, { text: "触发规则（R01—R18）", align: "left" }],
  ["DUI_XIANG_MA", { text: "varchar(14)", align: "center" }, { text: "对象码（主体/地块/设备）", align: "left" }],
  ["JI_BIE", { text: "char(1)", align: "center" }, { text: "级别（1预警/2疑点）", align: "left" }],
  ["CHU_LI_ZT", { text: "char(1)", align: "center" }, { text: "状态（待处置/处置中/已销号）", align: "left" }],
  ["CHU_LI_JL", { text: "text", align: "center" }, { text: "三级处置留痕记录", align: "left" }],
], [2200, 2200, 4626]));
items.push(tgap());
items.push(H3("10.2.6  农事记录表（T_NONG_SHI）"));
items.push(tbl(["字段", "类型", "说明"], [
  ["JI_LU_ID", { text: "char(12)", align: "center" }, { text: "记录编号（主键）", align: "left" }],
  ["DI_KUAI_MA", { text: "char(8)", align: "center" }, { text: "地块码（外键）", align: "left" }],
  ["SHI_XIANG", { text: "varchar(30)", align: "center" }, { text: "农事事项（播种/水肥/植保/去雄/收获等）", align: "left" }],
  ["FA_SHENG_SJ", { text: "date", align: "center" }, { text: "发生时间", align: "left" }],
  ["LAI_YUAN", { text: "char(1)", align: "center" }, { text: "来源（1农户自助/2网格员/3装备）", align: "left" }],
  ["ZHENG_JU", { text: "varchar(200)", align: "center" }, { text: "照片/轨迹等证据路径", align: "left" }],
], [2200, 2200, 4626]));
items.push(tgap());
items.push(H2("10.3  数据流设计"));
items.push(p(["数据流按“采集→入库→校验→分析→服务”五个环节组织：前端（装备/人工/备案/遥感）产生原始数据，经接入服务清洗入库；入库即触发双向校验规则库；校验通过数据进入主题库供八类模型分析；分析产品按四类用户分发服务。全流程记录血缘与操作日志。"]));
items.push(H2("10.4  数据更新机制"));
items.push(tbl(["数据类", "更新频率", "责任方"], [
  ["地块底图", { text: "年度更新（春播后30日内）＋变更即时", align: "left" }, { text: "我方数据组＋网格员复核", align: "left" }],
  ["主体户档", { text: "年度复核＋变更即时", align: "left" }, { text: "我方数据组", align: "left" }],
  ["物联监测", { text: "按设备采样频率自动回传", align: "left" }, { text: "装备运维方", align: "left" }],
  ["备案数据", { text: "实时同步", align: "left" }, { text: "备案系统（存量）", align: "left" }],
  ["遥感成果", { text: "关键生育期每期（≥3期/年）", align: "left" }, { text: "我方遥感组", align: "left" }],
  ["产加销数据", { text: "收获季每旬", align: "left" }, { text: "企业填报＋我方审核", align: "left" }],
], [2200, 3800, 3026]));
items.push(tgap());

items.push(H1("第十一章  应用系统建设方案（一）：数字化管控核心应用"));
items.push(H2("11.1  建档立卡管理系统"));
items.push(p(["面向1600户建档主体提供“一户一档”数字化管理：户档登记（身份、承包关系、联系方式）、地块绑定（户下地块自动汇总面积）、变更管理（流转、过户）、年度复核（每年春播前复核一遍）。户档与主体码绑定，支持二维码户档卡发放，扫码即查该户地块、备案、长势、提醒等关联信息。"]));
items.push(H2("11.2  一张网网格管理应用"));
items.push(p(["提供网格边界绘制与调整、网格员管理、巡查打卡与轨迹落图、网格台账（户数、地数、机数、事件数）等功能，支撑“人在格中、事在格中办”。"]));
items.push(H2("11.3  双向校验引擎"));
items.push(p(["实现R01—R18规则配置、批量校验、疑点工单、三级处置、月报输出（详见第八章）。校验引擎以定时任务＋事件触发双模式运行，规则阈值可由管理员在线调整。"]));
items.push(H2("11.4  管控驾驶舱"));
items.push(p(["面向管理部门提供基地总览（5000亩、1600户、网格与装备一张图）、预警总览（长势/病虫/灾害/校验疑点四色图）、进度总览（备案、去雄、收购进度条）、考核总览（网格月度评分排名）。驾驶舱数据每10分钟刷新，支持大屏与电脑端双形态。"]));
items.push(H2("11.5  预警处置与工单系统"));
items.push(p(["统一承接模型预警（M1—M8输出）与校验疑点，生成工单派发至网格员/企业/运维，处置结果回传销号，全流程留痕，形成“发现—派单—处置—复核—销号”闭环。"]));
items.push(H2("11.6  考核报表系统"));
items.push(p(["内置月报、季报、年报模板28种（数据资源、网格运行、校验质量、模型服务、装备运维、产加销调度等六个系列），一键生成、一键导出，支撑采购人对项目成效的年度考核与示范总结。"]));
items.push(H2("11.7  管控应用功能点清单"));
items.push(tbl(["子系统", "功能点", "用户", "上线批次"], [
  ["建档立卡", { text: "户档登记/变更/年度复核/户档卡生成", align: "left" }, { text: "管理/网格", align: "left" }, { text: "首年6月", align: "center" }],
  ["建档立卡", { text: "地块绑定与批量导入、疑点协助处理", align: "left" }, { text: "管理/网格", align: "left" }, { text: "首年6月", align: "center" }],
  ["网格管理", { text: "网格绘制调整、网格员管理、巡查打卡", align: "left" }, { text: "管理/网格", align: "left" }, { text: "首年6月", align: "center" }],
  ["网格管理", { text: "网格台账与考核评分", align: "left" }, { text: "管理部门", align: "left" }, { text: "首年7月", align: "center" }],
  ["校验引擎", { text: "R01—R18规则配置、批量校验、工单", align: "left" }, { text: "管理", align: "left" }, { text: "首年6月", align: "center" }],
  ["校验引擎", { text: "月报输出与阈值管理", align: "left" }, { text: "管理", align: "left" }, { text: "首年7月", align: "center" }],
  ["驾驶舱", { text: "基地/预警/进度/考核四总览", align: "left" }, { text: "管理", align: "left" }, { text: "首年6月", align: "center" }],
  ["工单系统", { text: "统一工单派发、处置、复核、销号", align: "left" }, { text: "管理/网格/运维", align: "left" }, { text: "首年6月", align: "center" }],
  ["考核报表", { text: "28种报告模板配置与一键生成", align: "left" }, { text: "管理", align: "left" }, { text: "首年8月起分批", align: "center" }],
  ["企业协同", { text: "委托确认、核验查询、填报衔接", align: "left" }, { text: "制种企业", align: "left" }, { text: "首年7月", align: "center" }],
  ["小程序扩展", { text: "我的户档/我的校验/我的地块报告", align: "left" }, { text: "农户1600户", align: "left" }, { text: "首年8月", align: "center" }],
  ["作业协同", { text: "任务接收、轨迹回传、面积核算、评价", align: "left" }, { text: "服务队伍", align: "left" }, { text: "首年9月", align: "center" }],
], [1600, 3600, 2000, 1826]));

module.exports = items;
