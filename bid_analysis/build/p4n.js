// 第四部分 附录R-S：满意度调查问卷模板、SOP手册目录大纲
const { H1, H2, p, note, tbl, tgap } = require("./helpers");

const items = [];

items.push(H1("附录R  年度用户满意度调查问卷模板"));
items.push(p(["每服务年度12月随年度考核组织用户满意度调查，覆盖农户、企业用户、网格员、局方管理人员四类对象，调查结果计入SLA-08配套的用户满意度指标（附录L）与年度运行报告。问卷分四套，采用纸质+小程序电子两种发放方式，回收率目标≥70%。"]));
items.push(H2("R.1  农户卷（约1600户抽样发放）"));
items.push(tbl(["题号", "题目", "选项"], [
  [{ text: "1", align: "center" }, { text: "您对小程序各项功能的总体满意度", align: "left" }, { text: "满意/基本满意/不满意", align: "center" }],
  [{ text: "2", align: "center" }, { text: "您收到预警提醒的及时性", align: "left" }, { text: "及时/一般/不及时", align: "center" }],
  [{ text: "3", align: "center" }, { text: "预警提醒对您安排农事的帮助程度", align: "left" }, { text: "很有帮助/有一定帮助/没帮助", align: "center" }],
  [{ text: "4", align: "center" }, { text: "您在操作小程序时是否遇到困难", align: "left" }, { text: "从未/偶尔/经常", align: "center" }],
  [{ text: "5", align: "center" }, { text: "遇到困难时网格员或热线的帮助效果", align: "left" }, { text: "很快解决/能解决/未解决", align: "center" }],
  [{ text: "6", align: "center" }, { text: "您对长势、虫情等信息展示是否看得懂", align: "left" }, { text: "都能看懂/部分看懂/看不懂", align: "center" }],
  [{ text: "7", align: "center" }, { text: "疑点核实时工作人员的服务态度", align: "left" }, { text: "满意/基本满意/不满意", align: "center" }],
  [{ text: "8", align: "center" }, { text: "您对个人信息安全的放心程度", align: "left" }, { text: "放心/一般/不放心", align: "center" }],
  [{ text: "9", align: "center" }, { text: "您认为数字化管理对制种产量的影响", align: "left" }, { text: "有提升/无明显变化/说不清", align: "center" }],
  [{ text: "10", align: "center" }, { text: "您最希望增加或改进的功能（开放题）", align: "left" }, { text: "文字填写", align: "center" }],
], [800, 4600, 3626]));
items.push(H2("R.2  企业卷"));
items.push(tbl(["题号", "题目", "选项"], [
  [{ text: "1", align: "center" }, { text: "申报填报流程的便捷程度", align: "left" }, { text: "便捷/一般/繁琐", align: "center" }],
  [{ text: "2", align: "center" }, { text: "退回提示与修正指引的清晰度", align: "left" }, { text: "清晰/一般/不清晰", align: "center" }],
  [{ text: "3", align: "center" }, { text: "企业看板数据对生产调度的参考价值", align: "left" }, { text: "很有价值/有价值/价值不大", align: "center" }],
  [{ text: "4", align: "center" }, { text: "花期预报、产量预测等产品对收购安排的帮助", align: "left" }, { text: "很有帮助/有帮助/没帮助", align: "center" }],
  [{ text: "5", align: "center" }, { text: "收购期数据填报与对账的顺畅程度", align: "left" }, { text: "顺畅/一般/不顺畅", align: "center" }],
  [{ text: "6", align: "center" }, { text: "对企业专属问题响应处理的速度", align: "left" }, { text: "满意/基本满意/不满意", align: "center" }],
  [{ text: "7", align: "center" }, { text: "培训对企业人员使用能力的提升效果", align: "left" }, { text: "明显/一般/不明显", align: "center" }],
  [{ text: "8", align: "center" }, { text: "您最希望增加或改进的功能（开放题）", align: "left" }, { text: "文字填写", align: "center" }],
], [800, 4600, 3626]));
items.push(H2("R.3  网格员卷"));
items.push(tbl(["题号", "题目", "选项"], [
  [{ text: "1", align: "center" }, { text: "管理端与小程序对巡查工作的支撑程度", align: "left" }, { text: "充分/基本充分/不充分", align: "center" }],
  [{ text: "2", align: "center" }, { text: "疑点工单派发信息的明确程度", align: "left" }, { text: "明确/一般/不明确", align: "center" }],
  [{ text: "3", align: "center" }, { text: "疑点核实时限要求的合理程度", align: "left" }, { text: "合理/偏紧/偏松", align: "center" }],
  [{ text: "4", align: "center" }, { text: "巡查打卡等功能在田间的稳定性", align: "left" }, { text: "稳定/偶尔异常/经常异常", align: "center" }],
  [{ text: "5", align: "center" }, { text: "培训对您掌握平台操作的提升效果", align: "left" }, { text: "明显/一般/不明显", align: "center" }],
  [{ text: "6", align: "center" }, { text: "运维人员到场处置的及时性", align: "left" }, { text: "及时/一般/不及时", align: "center" }],
  [{ text: "7", align: "center" }, { text: "您对改进疑点核实流程的建议（开放题）", align: "left" }, { text: "文字填写", align: "center" }],
], [800, 4600, 3626]));
items.push(H2("R.4  局方管理人员卷"));
items.push(tbl(["题号", "题目", "选项"], [
  [{ text: "1", align: "center" }, { text: "驾驶舱与考核看板对管理决策的支撑程度", align: "left" }, { text: "充分/基本充分/不充分", align: "center" }],
  [{ text: "2", align: "center" }, { text: "日报、周报、月报、专题报告的质量", align: "left" }, { text: "满意/基本满意/不满意", align: "center" }],
  [{ text: "3", align: "center" }, { text: "临时出数服务响应的及时性", align: "left" }, { text: "及时/一般/不及时", align: "center" }],
  [{ text: "4", align: "center" }, { text: "月度例会与年度考核组织的规范性", align: "left" }, { text: "规范/基本规范/待改进", align: "center" }],
  [{ text: "5", align: "center" }, { text: "本年度SLA整体达标情况的认可度", align: "left" }, { text: "认可/基本认可/不认可", align: "center" }],
  [{ text: "6", align: "center" }, { text: "对下一年度运行重点的建议（开放题）", align: "left" }, { text: "文字填写", align: "center" }],
], [800, 4600, 3626]));
items.push(note("统计口径：满意度=（满意+基本满意）/有效问卷数，按对象分层统计后加权汇总；调查结果、意见清单与改进措施随年度运行报告一并提交。"));
items.push(tgap());

items.push(H1("附录S  标准作业手册（SOP）目录大纲"));
items.push(p(["《设备维护手册》（SOP-A）与《农事操作手册》（SOP-B）于2027年首版发布、每年修订，随制度包发放至运维人员与网格员，并向涉农主体公开农事相关章节。两手册目录大纲如下，正式文本随年度归档移交采购人。"]));
items.push(H2("S.1  《设备维护手册》（SOP-A）目录大纲"));
items.push(tbl(["章节", "标题", "主要内容"], [
  [{ text: "1", align: "center" }, { text: "总则与适用范围", align: "left" }, { text: "目的、适用装备范围、职责分工", align: "left" }],
  [{ text: "2", align: "center" }, { text: "装备档案与身份管理", align: "left" }, { text: "一装备一档、设备码规则、台账字段", align: "left" }],
  [{ text: "3", align: "center" }, { text: "安全作业要求", align: "left" }, { text: "用电、登高、农药环境、恶劣天气作业禁令", align: "left" }],
  [{ text: "4", align: "center" }, { text: "巡检作业规程", align: "left" }, { text: "月巡检项目、路径、记录、照片要求", align: "left" }],
  [{ text: "5", align: "center" }, { text: "保养作业规程", align: "left" }, { text: "季保养项目、耗材更换、润滑清洁", align: "left" }],
  [{ text: "6", align: "center" }, { text: "校准作业规程", align: "left" }, { text: "墒情、气象类传感器校准方法与记录", align: "left" }],
  [{ text: "7", align: "center" }, { text: "无人机与机场专项规程", align: "left" }, { text: "航线管理、电池管理、机场巡检、飞行前检查", align: "left" }],
  [{ text: "8", align: "center" }, { text: "故障处置规程", align: "left" }, { text: "E1—E4分级、速查卡引用、现场处置步骤", align: "left" }],
  [{ text: "9", align: "center" }, { text: "备件与耗材管理", align: "left" }, { text: "出入库、库存策略、盘点要求", align: "left" }],
  [{ text: "10", align: "center" }, { text: "记录与归档", align: "left" }, { text: "表单索引、拍照留痕、归档要求", align: "left" }],
  [{ text: "附录", align: "center" }, { text: "装备参数表、耗材清单、接线图索引", align: "left" }, { text: "随台账更新", align: "left" }],
], [1100, 3600, 4326]));
items.push(H2("S.2  《农事操作手册》（SOP-B）目录大纲"));
items.push(tbl(["章节", "标题", "主要内容"], [
  [{ text: "1", align: "center" }, { text: "总则与使用说明", align: "left" }, { text: "面向农户与网格员的使用指引", align: "left" }],
  [{ text: "2", align: "center" }, { text: "播前准备", align: "left" }, { text: "备案申报、地块确认、播种要求", align: "left" }],
  [{ text: "3", align: "center" }, { text: "播种期操作", align: "left" }, { text: "错期播种建议理解、播种进度填报", align: "left" }],
  [{ text: "4", align: "center" }, { text: "苗期管理", align: "left" }, { text: "苗情观察、密度配合核查、缺苗补报", align: "left" }],
  [{ text: "5", align: "center" }, { text: "水肥管理", align: "left" }, { text: "墒情数据理解、节水节肥操作指引", align: "left" }],
  [{ text: "6", align: "center" }, { text: "病虫草害防治", align: "left" }, { text: "虫情预警响应、防治处方执行与反馈", align: "left" }],
  [{ text: "7", align: "center" }, { text: "灾害应对", align: "left" }, { text: "各类灾害预警的农事应对动作清单", align: "left" }],
  [{ text: "8", align: "center" }, { text: "去雄去杂期操作", align: "left" }, { text: "去雄窗口执行、质量要求、疑点配合整改", align: "left" }],
  [{ text: "9", align: "center" }, { text: "花期辅助管理", align: "left" }, { text: "花期相遇提示的理解与配合措施", align: "left" }],
  [{ text: "10", align: "center" }, { text: "收获期操作", align: "left" }, { text: "收获进度填报、实收配合、交售对账", align: "left" }],
  [{ text: "11", align: "center" }, { text: "装备保护与举报", align: "left" }, { text: "装备保护要求、异常上报与举报流程", align: "left" }],
  [{ text: "12", align: "center" }, { text: "小程序使用图解", align: "left" }, { text: "登录、提醒、备案、反馈功能分步图解", align: "left" }],
  [{ text: "附录", align: "center" }, { text: "农事日历折页、常见问题速查（FAQ索引）", align: "left" }, { text: "年度更新", align: "left" }],
], [1100, 3600, 4326]));
items.push(tgap());

module.exports = items;
