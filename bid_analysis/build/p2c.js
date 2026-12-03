// 第二部分 信息数据服务方案 第八章~第十章
const { t, ph, H1, H2, H3, H4, p, pn, b, b2, note, caption, tbl, tgap } = require("./helpers");

const items = [];

items.push(H1("第八章  物联监测数据服务方案"));
items.push(H2("8.1  存量装备数据接入"));
items.push(p(["存量五情监测站数据全部接入统一数据底座：全景长势监测5套（视频流与抓拍图像）、虫情测报2套（虫情计数曲线与图像）、病害孢子1套（孢子图像与数量序列）、墒肥情4套（10/20/40cm三层温湿度与氮磷钾等）、气象站2套（9要素）、无人机机场1套（状态与影像）。接入按设备码归档，数据即入库即校验（R11/R12）。"]));
items.push(H2("8.2  新增装备数据接入"));
items.push(p(["新购作业类智能装备按《装备接入与运维规范》（S06）接入：位置与轨迹、作业参数（面积、深度、流量等）、状态告警三类数据回传；不具备直连接口的装备经作业终端采集回传。新增装备数据与存量监测数据统一存储、统一服务。"]));
items.push(H2("8.3  监测数据产品"));
items.push(tbl(["产品", "内容", "频率"], [
  ["网格监测日报", { text: "各网格气象、墒情、虫情、孢子概要", align: "left" }, { text: "每日", align: "center" }],
  ["监测周报", { text: "变化趋势、异常事件、设备完整率", align: "left" }, { text: "每周", align: "center" }],
  ["关键期专报", { text: "去雄期、汛期、收获期专项监测", align: "left" }, { text: "按农时", align: "center" }],
  ["年度数据集", { text: "全年监测序列整理归档", align: "left" }, { text: "每年", align: "center" }],
], [2400, 4600, 2026]));
items.push(tgap());
items.push(H2("8.4  数据异常处置"));
items.push(p(["离线、缺数、超量程、恒值等异常由平台自动识别并生成运维工单，24小时内处置；连续异常设备启动备件预案，确保关键农时监测不断档。"]));
items.push(H3("8.4.1  采样与回传频率配置"));
items.push(tbl(["数据类别", "采样/回传频率", "存储策略"], [
  ["气象要素", { text: "分钟级采样、小时级入库汇总", align: "left" }, { text: "原始序列保留2年、汇总长期保留", align: "left" }],
  ["土壤墒情养分", { text: "按设备设定间隔（默认小时级）", align: "left" }, { text: "同上", align: "left" }],
  ["虫情测报", { text: "按测报周期计数与拍照", align: "left" }, { text: "图像按农时抽样保留", align: "left" }],
  ["孢子监测", { text: "每日定时采集", align: "left" }, { text: "图像按周抽样保留", align: "left" }],
  ["长势影像", { text: "抓拍定时＋巡田按架次", align: "left" }, { text: "关键期全量、常态抽样", align: "left" }],
  ["作业轨迹", { text: "作业期实时回传", align: "left" }, { text: "全程保留", align: "left" }],
], [2200, 3400, 3426]));

items.push(H1("第九章  数据库建设与上图入库方案"));
items.push(H2("9.1  数据库总体设计"));
items.push(p(["在现有国产化数据库环境上建设五类主题库：一张网空间库（地块、网格、点位）、主体户档库（1600户）、装备台账库、校验规则库（R01—R18）、分析产品库（模型输出与报表）。全部表结构纳入《数据字典》（S02）。"]));
items.push(H2("9.2  坐标系与精度"));
items.push(p(["空间数据统一采用CGCS2000坐标系；地块边界精度以2025年度上图成果为基础，年度更新时采用高分影像纠正；设备点位采用RTK/手持终端采集，精度≤5米。"]));
items.push(H2("9.3  上图入库流程"));
items.push(tbl(["步骤", "内容", "质量控制"], [
  ["数据准备", { text: "底图成果、年度更新数据、新增地块资料", align: "left" }, { text: "资料完整性检查", align: "left" }],
  ["几何检查", { text: "重叠、裂缝、自相交、跨网格", align: "left" }, { text: "GIS拓扑工具＋R03/R09", align: "left" }],
  ["属性挂接", { text: "地块名称、农户、面积、品种、委托企业、四至", align: "left" }, { text: "字段完整性校验＋R02", align: "left" }],
  ["三码绑定", { text: "地块码赋码、主体码关联、设备码落图", align: "left" }, { text: "关联完整性检查", align: "left" }],
  ["复核发布", { text: "抽查不低于5%、采购人确认", align: "left" }, { text: "版本发布＋备案", align: "left" }],
], [1600, 4200, 3226]));
items.push(tgap());
items.push(H2("9.4  年度上图更新"));
items.push(p(["每年春播后30日内结合遥感识别与网格核实完成年度底图更新（轮作、流转、改种地块），发布新版本并保留历史版本；四个服务年度形成四版一张网底图。"]));
items.push(H3("9.4.1  主题库表清单"));
items.push(tbl(["主题库", "数据表", "说明"], [
  ["一张网空间库", { text: "地块表、网格表、片区表、点位表", align: "left" }, { text: "空间数据与拓扑", align: "left" }],
  ["主体户档库", { text: "主体户档表、户地关联表、年度复核表", align: "left" }, { text: "1600户建档数据", align: "left" }],
  ["装备台账库", { text: "设备台账表、巡检记录表、故障维修表", align: "left" }, { text: "存量＋新增装备", align: "left" }],
  ["校验规则库", { text: "规则配置表、校验疑点表、处置留痕表", align: "left" }, { text: "R01—R18运行数据", align: "left" }],
  ["分析产品库", { text: "模型产品表、报告索引表、推送记录表", align: "left" }, { text: "M1—M8输出与28种报告", align: "left" }],
], [2200, 3800, 3026]));

items.push(H1("第十章  数据更新机制方案"));
items.push(H2("10.1  更新责任矩阵"));
items.push(tbl(["数据类", "更新频率", "责任方", "校验依据"], [
  ["主体户档", { text: "年度复核＋变更即时", align: "left" }, { text: "我方数据组", align: "left" }, { text: "R01/R02/R17", align: "left" }],
  ["地块底图", { text: "年度更新＋变更即时", align: "left" }, { text: "我方数据组＋网格员", align: "left" }, { text: "R03/R04/R06", align: "left" }],
  ["物联监测", { text: "自动回传", align: "left" }, { text: "装备运维", align: "left" }, { text: "R11/R12", align: "left" }],
  ["备案数据", { text: "实时同步", align: "left" }, { text: "存量备案系统", align: "left" }, { text: "R05", align: "left" }],
  ["产加销数据", { text: "收获季每旬", align: "left" }, { text: "企业填报＋我方审核", align: "left" }, { text: "R15/R16", align: "left" }],
  ["装备台账", { text: "月度巡检更新", align: "left" }, { text: "装备运维", align: "left" }, { text: "R10", align: "left" }],
], [2000, 2600, 2600, 1826]));
items.push(tgap());
items.push(H2("10.2  更新督办"));
items.push(p(["数据更新纳入网格考核与月度通报：更新滞后事项由平台自动提醒责任人，超期未更新升级片区负责人督办，确保四年运行数据持续鲜活。"]));
items.push(H2("10.3  数据归档"));
items.push(p(["按年度形成数据归档集（底图版本、户档版本、监测序列、报表汇编），归档集双重备份，服务期满整体移交采购人。"]));
items.push(H3("10.3.1  年度归档集构成"));
items.push(tbl(["归档项", "内容", "格式"], [
  ["底图归档", { text: "本年度一张网底图版本（地块、网格、点位）", align: "left" }, { text: "空间数据库＋Shapefile", align: "left" }],
  ["户档归档", { text: "本年度建档主体台账与复核记录", align: "left" }, { text: "数据库＋Excel台账", align: "left" }],
  ["监测归档", { text: "全年监测序列与影像索引", align: "left" }, { text: "数据库＋媒体目录", align: "left" }],
  ["业务归档", { text: "备案关联数据、校验疑点处置记录", align: "left" }, { text: "数据库", align: "left" }],
  ["报告归档", { text: "本年度28种报告汇编", align: "left" }, { text: "PDF＋源文件", align: "left" }],
  ["说明文档", { text: "数据说明、口径说明、版本变更说明", align: "left" }, { text: "Word/PDF", align: "left" }],
], [1800, 4600, 2626]));

module.exports = items;
