// 第二部分 信息数据服务方案 第十七章~第十九章
const { t, ph, H1, H2, H3, H4, p, pn, b, b2, note, caption, tbl, tgap } = require("./helpers");

const items = [];

items.push(H1("第十七章  面向制种农户的数据服务"));
items.push(H2("17.1  服务定位"));
items.push(p(["约1600户建档主体是数据服务“最后一公里”的落点。依托已上线的“我来办”小程序扩展入口，让农户不装新应用、不加新负担即可获得数据服务。"]));
items.push(H2("17.2  服务内容"));
items.push(tbl(["服务", "内容", "触达方式"], [
  ["我的户档", { text: "户档信息、地块明细、主体码二维码查询", align: "left" }, { text: "小程序扩展入口", align: "left" }],
  ["我的地块报告", { text: "长势等级、生育期建议、产量预测、农事建议", align: "left" }, { text: "我的服务推送", align: "left" }],
  ["预警提醒", { text: "气象异常、病虫害异常、墒情异常按户推送", align: "left" }, { text: "我的提醒", align: "left" }],
  ["校验反馈", { text: "涉该户疑点清单与整改反馈查询", align: "left" }, { text: "我的校验入口", align: "left" }],
  ["备案申报", { text: "生产备案移动端申报与进度查询（存量功能）", align: "left" }, { text: "我来备案", align: "left" }],
  ["技术咨询", { text: "AI问答（种植技术、病虫害防治、天气）", align: "left" }, { text: "我来问（存量）", align: "left" }],
], [1800, 4600, 2626]));
items.push(tgap());
items.push(H2("17.3  服务到户组织"));
items.push(p(["按“网格员协助＋村组宣讲＋短视频教程＋明白纸”组织服务推广：每个网格员负责本网格农户的手把手教学；每年春播前开展一轮村组宣讲；制作短视频教程12期以上随版本更新；关键功能印发明白纸至户。农户自助使用率纳入网格月度考核。"]));
items.push(H2("17.4  服务可达性保障"));
items.push(p(["针对老年农户等特殊群体提供替代路径：网格员代办查询与反馈、村组纸质报告张贴（长势与预警简报每月一期）、村级公示栏二维码自助查询，确保数据服务覆盖不漏一户。"]));
items.push(H2("17.5  服务效果评估"));
items.push(p(["按“推送触达率、自助查询率、报告阅读率、满意度”四项指标年度评估服务效果，评估结果纳入年度示范成效报告并向采购人提出改进建议。"]));
items.push(H3("17.5.1  到户服务日历"));
items.push(tbl(["农时", "到户服务", "触达方式"], [
  ["春播前", { text: "户档复核确认通知、备案申报提醒", align: "left" }, { text: "网格员＋小程序提醒", align: "left" }],
  ["苗期", { text: "密度与缺苗告警、苗期管理建议", align: "left" }, { text: "我的地块报告", align: "left" }],
  ["穗期", { text: "病虫害防治处方、灾害预警", align: "left" }, { text: "我的提醒＋村组张贴", align: "left" }],
  ["去雄期", { text: "去雄窗口与质量要求提醒", align: "left" }, { text: "我的提醒＋明白纸", align: "left" }],
  ["收获期", { text: "产量预估、收购安排信息", align: "left" }, { text: "小程序＋村组公告", align: "left" }],
  ["农闲期", { text: "年度报告查看、培训预告", align: "left" }, { text: "村组宣讲", align: "left" }],
], [1400, 4400, 3226]));

items.push(H1("第十八章  数据安全与隐私保护方案"));
items.push(H2("18.1  保护范围"));
items.push(p(["重点保护1600户建档主体的个人敏感信息（姓名、身份证、联系方式）、备案业务数据与空间数据成果，执行“最小采集、加密存储、授权使用、审批导出”十六字方针。"]));
items.push(H2("18.2  分级管控措施"));
items.push(tbl(["数据级别", "范围", "管控措施"], [
  ["敏感", { text: "户档身份信息、备案申报材料", align: "left" }, { text: "加密存储、界面脱敏、导出审批、访问留痕", align: "left" }],
  ["内部", { text: "地块矢量、监测序列、模型成果", align: "left" }, { text: "账号授权访问、水印标识、禁止未授权外传", align: "left" }],
  ["公开", { text: "面向农户的自有数据、公示信息", align: "left" }, { text: "本人可见原则、公示内容经采购人审核", align: "left" }],
], [1400, 3600, 4026]));
items.push(tgap());
items.push(H2("18.3  权限模型"));
items.push(p(["按“主体类别×网格范围×功能模块”三维授权：网格员仅本网格、片区负责人本片区、管理部门按科室职能、企业限其委托地块、农户仅本人数据。权限变更走审批流，季度权限复核。"]));
items.push(H3("18.3.1  权限矩阵（摘要）"));
items.push(tbl(["用户角色", "户档数据", "地块数据", "监测数据", "校验疑点", "报表"], [
  ["专班管理人员", { text: "全量（脱敏）", align: "left" }, { text: "全量", align: "left" }, { text: "全量", align: "left" }, { text: "全量＋裁定", align: "left" }, { text: "全量", align: "left" }],
  ["科室/乡镇用户", { text: "辖内（脱敏）", align: "left" }, { text: "辖内", align: "left" }, { text: "辖内", align: "left" }, { text: "辖内处置", align: "left" }, { text: "辖内", align: "left" }],
  ["片区负责人", { text: "片区（脱敏）", align: "left" }, { text: "片区", align: "left" }, { text: "片区", align: "left" }, { text: "片区复核", align: "left" }, { text: "片区", align: "left" }],
  ["网格员", { text: "本网格（完整）", align: "left" }, { text: "本网格", align: "left" }, { text: "本网格", align: "left" }, { text: "本网格处置", align: "left" }, { text: "本网格", align: "left" }],
  ["制种企业", { text: "不可见", align: "left" }, { text: "委托地块", align: "left" }, { text: "委托地块", align: "left" }, { text: "涉己疑点", align: "left" }, { text: "涉己报表", align: "left" }],
  ["农户", { text: "本人", align: "left" }, { text: "本人地块", align: "left" }, { text: "本人地块", align: "left" }, { text: "涉己反馈", align: "left" }, { text: "本人报告", align: "left" }],
  ["运维人员", { text: "不可见", align: "left" }, { text: "点位范围", align: "left" }, { text: "设备运维面", align: "left" }, { text: "设备类疑点", align: "left" }, { text: "运维报表", align: "left" }],
], [1800, 1700, 1500, 1500, 1500, 1026]));
items.push(H2("18.4  安全审计"));
items.push(p(["登录、查询、导出、修改四类操作全量审计；异常行为（批量导出、越权尝试）自动告警；审计日志保存期不少于服务期，年度出具安全审计报告。"]));
items.push(H2("18.5  应急处置"));
items.push(p(["发生数据安全事件时按《安全运行手册》启动应急：即时阻断、影响评估、上报采购人、整改修复、复盘报告；涉及个人信息的事件按国家相关规定处置。"]));
items.push(H3("18.5.1  数据安全事件分级"));
items.push(tbl(["级别", "情形示例", "处置要求"], [
  ["Ⅰ级", { text: "敏感数据批量泄露或系统被入侵", align: "left" }, { text: "立即阻断、1小时内上报采购人", align: "left" }],
  ["Ⅱ级", { text: "局部数据异常导出或越权访问", align: "left" }, { text: "2小时内阻断并评估影响", align: "left" }],
  ["Ⅲ级", { text: "个别数据质量事故（错发错推）", align: "left" }, { text: "24小时内更正并告知当事人", align: "left" }],
  ["Ⅳ级", { text: "一般违规操作（无后果）", align: "left" }, { text: "警告教育并记录", align: "left" }],
], [1000, 4600, 3426]));

items.push(H1("第十九章  数据备份与容灾方案"));
items.push(H2("19.1  备份策略"));
items.push(tbl(["备份对象", "策略", "保留期"], [
  ["业务数据库", { text: "每日增量＋每周全量", align: "left" }, { text: "增量30天/全量1年", align: "center" }],
  ["空间数据", { text: "变更即备份＋版本保留", align: "left" }, { text: "全部版本", align: "center" }],
  ["影像与成果文件", { text: "入库即校验＋副本存储", align: "left" }, { text: "服务期全程", align: "center" }],
  ["配置与代码", { text: "版本库管理", align: "left" }, { text: "永久", align: "center" }],
], [2600, 3600, 2826]));
items.push(tgap());
items.push(H2("19.2  备份验证"));
items.push(p(["每月执行备份可恢复性抽验，每半年执行一次完整恢复演练，演练记录报送采购人；备份介质 异地/异机存放，防范单点损失。"]));
items.push(H2("19.3  容灾预案"));
items.push(p(["针对服务器故障、存储损坏、网络中断、误删除四类场景制定预案：明确RPO≤24小时、RTO≤8小时目标与处置步骤；关键农时（去雄期、收购期）执行冻结变更、加密巡检保障。"]));
items.push(H2("19.4  年度数据移交"));
items.push(p(["每服务年度末向采购人移交年度数据归档集（底图版本、台账、监测序列、报告汇编），实现“逐年可带走”，保障采购人对数据资产的持续掌控。"]));
items.push(H3("19.4.1  恢复演练场景表"));
items.push(tbl(["演练项", "半年/年", "内容", "达标判据"], [
  ["全库恢复", { text: "每年", align: "center" }, { text: "从全量备份完整恢复", align: "left" }, { text: "RTO≤8h", align: "left" }],
  ["增量恢复链", { text: "每半年", align: "center" }, { text: "全量＋增量序列恢复", align: "left" }, { text: "数据零丢失", align: "left" }],
  ["空间数据回退", { text: "每半年", align: "center" }, { text: "回退至指定底图版本", align: "left" }, { text: "版本可回退", align: "left" }],
  ["文件恢复", { text: "每半年", align: "center" }, { text: "影像文件副本恢复", align: "left" }, { text: "校验值一致", align: "left" }],
], [2000, 1400, 3600, 2026]));

module.exports = items;
