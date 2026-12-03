// 第二部分 信息数据服务方案 第五章~第七章
const { t, ph, H1, H2, H3, H4, p, pn, b, b2, note, caption, tbl, tgap } = require("./helpers");

const items = [];

items.push(H1("第五章  数据治理与质量控制方案"));
items.push(H2("5.1  治理目标"));
items.push(p(["建立“入库前校验、入库后稽核、使用前复核”的治理体系，实现数据资产四年持续可用：主体建档准确率≥99%、地块上图准确率≥99%、监测数据完整率≥95%、疑点整改率100%。"]));
items.push(H2("5.2  数据清洗与标准化"));
items.push(tbl(["治理环节", "内容", "工具/方法"], [
  ["格式标准化", { text: "字段类型、码值、单位、坐标系统一（CGCS2000）", align: "left" }, { text: "标准化程序＋模板约束", align: "left" }],
  ["重复数据处理", { text: "重复主体、重复地块、重复申报识别合并", align: "left" }, { text: "R17规则＋人工裁定", align: "left" }],
  ["缺失补全", { text: "关键字段缺失清单化，限期补采", align: "left" }, { text: "缺失台账＋补采任务", align: "left" }],
  ["拓扑处理", { text: "地块重叠、裂缝、跨网格修正", align: "left" }, { text: "GIS拓扑检查工具", align: "left" }],
  ["历史衔接", { text: "存量编码与新三码映射清洗", align: "left" }, { text: "编码映射表（S01）", align: "left" }],
], [2200, 4200, 2626]));
items.push(tgap());
items.push(H2("5.3  数据稽核"));
items.push(p(["每月开展一次数据稽核：抽样比例不低于总量的5%，稽核维度包括完整性、一致性、时效性、逻辑合理性；稽核结果形成《数据质量月报》，与双向校验月报合并报送。"]));
items.push(H3("5.3.1  清洗规则细则"));
items.push(tbl(["规则编号", "规则内容", "处理方式"], [
  ["Q01", { text: "日期字段统一为YYYY-MM-DD格式", align: "left" }, { text: "自动转换", align: "left" }],
  ["Q02", { text: "面积单位统一为亩（保留2位小数）", align: "left" }, { text: "自动换算", align: "left" }],
  ["Q03", { text: "坐标统一为CGCS2000度分秒/米制", align: "left" }, { text: "投影转换", align: "left" }],
  ["Q04", { text: "品种名称与品种代号一一对应校核", align: "left" }, { text: "码值表核对", align: "left" }],
  ["Q05", { text: "身份证号校验位验证", align: "left" }, { text: "自动校验，错误退回补采", align: "left" }],
  ["Q06", { text: "手机号格式与空值检查", align: "left" }, { text: "自动校验，错误退回补采", align: "left" }],
  ["Q07", { text: "地块面积与图斑几何面积偏差>5%复核", align: "left" }, { text: "疑点工单", align: "left" }],
  ["Q08", { text: "同一主体多处签名笔迹/照片重复检测", align: "left" }, { text: "相似度检查，人工裁定", align: "left" }],
], [1300, 4800, 2926]));
items.push(H2("5.4  数据血缘与留痕"));
items.push(p(["全部数据记录采集来源（人/设备/系统）、时间、位置、加工过程，血缘关系可追溯；修改留版本、删除留标记，四年数据可按年度切片复原。"]));

items.push(H1("第六章  人工采集作业方案"));
items.push(H2("6.1  采集内容与频次"));
items.push(tbl(["采集事项", "内容", "频次", "责任"], [
  ["建档采集", { text: "1600户身份、承包关系、地块确认", align: "left" }, { text: "首年集中、此后年度复核", align: "left" }, { text: "我方数据组＋网格员", align: "left" }],
  ["地块巡查", { text: "种植核实、长势异常、灾害上报", align: "left" }, { text: "生长期每周1次", align: "left" }, { text: "网格员", align: "left" }],
  ["农事记录", { text: "播期、水肥、植保、去雄、收获", align: "left" }, { text: "随农事即时", align: "left" }, { text: "农户自助＋网格员补录", align: "left" }],
  ["专项核查", { text: "去雄质量、去杂情况、校验疑点现场核实", align: "left" }, { text: "按专项任务", align: "left" }, { text: "网格员＋片区负责人", align: "left" }],
  ["装备巡检配合", { text: "点位核查、状态拍照", align: "left" }, { text: "每月1次", align: "left" }, { text: "装备运维＋网格员", align: "left" }],
], [1800, 3200, 2400, 1626]));
items.push(tgap());
items.push(H2("6.2  采集队伍与作业定额"));
items.push(p(["采集队伍按“我方数据组＋片区网格员”组织。按约1600户、5000亩测算作业定额：单组·日（采集组·工作日）按入户建档15—20户或地块确认60—80块测算，全量建档首轮约需80—110个采集组·工作日；配置3—4个采集小组并行作业，约1—1.5个月可完成1600户首轮建档与地块绑定（与第一部分3.4地块细碎化特征匹配，入户节奏按村组集中安排）。"]));
items.push(tbl(["作业项目", "作业量", "定额基准", "组·日估算"], [
  ["建档信息采集", { text: "约1600户", align: "center" }, { text: "15—20户/组·日", align: "center" }, { text: "80—107组·日", align: "center" }],
  ["地块现场绑定", { text: "约1600户全部地块", align: "center" }, { text: "与建档合并进行（指界确认）", align: "center" }, { text: "含于上项", align: "center" }],
  ["年度复核（第二年起）", { text: "约1600户", align: "center" }, { text: "25—30户/组·日（信息变化户优先）", align: "center" }, { text: "53—64组·日", align: "center" }],
  ["生长期巡查", { text: "40—60网格×约20周", align: "center" }, { text: "每网格每周1次", align: "center" }, { text: "网格员职责内", align: "center" }],
], [2600, 2200, 2600, 1626]));
items.push(tgap());
items.push(note("注：定额按户均约3.1亩、地块细碎、村组集中作业测算；实际以《建档主体分布台账》核定后微调，采集组织按台账动态调整。"));
items.push(H2("6.3  采集作业流程"));
items.push(p(["采集作业实行“任务派发—现场采集—当日回传—次日复核”闭环：片区负责人按台账派发任务清单；采集人移动端按模板采集（拍照、定位、签名）；数据当日回传入库；次日片区负责人复核并触发校验，疑点返回整改。"]));
items.push(H3("6.3.1  建档采集模板（示例）"));
items.push(tbl(["模板字段", "填写要求", "校验"], [
  ["户主姓名", { text: "与身份证一致", align: "left" }, { text: "R01", align: "center" }],
  ["身份证号", { text: "18位，拍照上传原件", align: "left" }, { text: "Q05", align: "center" }],
  ["联系电话", { text: "常用手机号", align: "left" }, { text: "Q06", align: "center" }],
  ["所在乡镇村", { text: "下拉选择码值", align: "left" }, { text: "码值表", align: "center" }],
  ["地块清单", { text: "逐块录入：名称、面积、四至、指界照片", align: "left" }, { text: "R02/R03/Q07", align: "center" }],
  ["种植意向", { text: "年度品种代号、委托企业", align: "left" }, { text: "R07", align: "center" }],
  ["确认签名", { text: "现场电子签名或按手印照片", align: "left" }, { text: "必填", align: "center" }],
  ["定位信息", { text: "采集点定位自动记录", align: "left" }, { text: "自动", align: "center" }],
], [1800, 4400, 2826]));
items.push(tgap());
items.push(H2("6.4  农户自助采集"));
items.push(p(["引导农户通过“我来办”自助完成信息确认、农事填报、照片上传；自助率纳入网格考核，网格员对未自助户上门补录，确保采集覆盖率100%。"]));

items.push(H1("第七章  遥感与无人机数据服务方案"));
items.push(H2("7.1  服务基础"));
items.push(p(["采购人已建成遥感应用服务系统（卫星＋无人机）并配备无人机机场与长势监测无人机，本项目直接复用该能力组织遥感数据服务，不重复建设遥感基础设施。"]));
items.push(H2("7.2  年度遥感服务计划"));
items.push(tbl(["期次", "时窗", "内容", "用途"], [
  ["第一期", { text: "春播后（5月）", align: "center" }, { text: "种植结构识别、地块种植核实", align: "left" }, { text: "底图年度更新、备案面积核查", align: "left" }],
  ["第二期", { text: "拔节—大喇叭口（6—7月）", align: "center" }, { text: "长势遥感指数、密度辅助判断", align: "left" }, { text: "M1/M7模型输入", align: "left" }],
  ["第三期", { text: "去雄期（7—8月）", align: "center" }, { text: "无人机高分影像＋去雄进度识别", align: "left" }, { text: "M6去雄监管", align: "left" }],
  ["第四期", { text: "收获前（9月）", align: "center" }, { text: "产量遥感预估", align: "left" }, { text: "M5/M8验证", align: "left" }],
], [1200, 2400, 3200, 2226]));
items.push(tgap());
items.push(H2("7.3  无人机巡田常态服务"));
items.push(p(["无人机机场按预设航线对5000亩基地自动巡田，巡田周期≤3天；巡田影像按网格自动归集入库，异常区域（长势异常、疑似去雄不彻底、灾害痕迹）自动推送网格员核查。飞行任务、轨迹、影像全部留档。"]));
items.push(H2("7.4  遥感成果产品"));
items.push(p(["每期遥感作业交付：正射影像底图（分幅）、地块识别矢量、面积核查表、异常图斑清单，全部成果挂接地块码入库，供双向校验（R06）与模型服务调用。"]));
items.push(H3("7.4.1  成果规格"));
items.push(tbl(["成果", "规格", "说明"], [
  ["正射影像", { text: "分辨率优于1米（无人机）、0.8—2米（卫星）", align: "left" }, { text: "分幅GeoTIFF，坐标CGCS2000", align: "left" }],
  ["识别矢量", { text: "地块级矢量与属性（作物/置信度）", align: "left" }, { text: "挂接地块码", align: "left" }],
  ["面积核查表", { text: "图斑—地块—备案三对照", align: "left" }, { text: "Excel台账", align: "left" }],
  ["异常图斑清单", { text: "异常类型、位置、影像证据", align: "left" }, { text: "生成校验疑点", align: "left" }],
], [2000, 4200, 2826]));

module.exports = items;
