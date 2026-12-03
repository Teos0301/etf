// 第一部分 总体方案 第十八章~第二十章
const { t, ph, H1, H2, H3, H4, p, pn, b, b2, note, caption, tbl, tgap } = require("./helpers");

const items = [];

items.push(H1("第十八章  性能指标与质量承诺"));
items.push(H2("18.1  平台性能指标"));
items.push(tbl(["指标项", "承诺值", "保障措施"], [
  ["并发用户数", "≥500（四类用户合计）", { text: "应用集群化部署＋缓存优化", align: "left" }],
  ["页面响应时间", "常规页面≤3秒", { text: "接口压测调优", align: "left" }],
  ["空间查询响应", "一张图加载≤5秒", { text: "矢量切片＋索引优化", align: "left" }],
  ["校验批处理", "1600户全量校验≤30分钟", { text: "批量任务异步执行", align: "left" }],
  ["系统可用性", "≥99.5%（年度）", { text: "冗余部署＋监控告警", align: "left" }],
  ["数据完整率", "物联数据≥95%", { text: "R11规则＋断链补传", align: "left" }],
], [2400, 2800, 3826]));
items.push(tgap());
items.push(H2("18.2  数据质量指标"));
items.push(p(["数据质量按双向校验体系考核：主体建档准确率≥99%、地块上图准确率≥99%、备案面积偏差率≤5%、疑点整改率100%、报表口径差异率≤2%（详见第一部分8.5）。"]));
items.push(H2("18.3  模型精度指标"));
items.push(p(["八类模型精度承诺详见第一部分9.3：长势判别一致率≥90%、病虫害预警准确率≥85%、灾害预警提前量≥2小时、生育期误差≤±3天、产量相对误差≤10%、去雄疑点召回率≥85%、密度相对误差≤8%、产加销报表差异率≤2%。"]));
items.push(H2("18.4  服务响应承诺"));
items.push(tbl(["事件级别", "响应时限", "恢复时限"], [
  ["紧急（平台不可用）", "30分钟内响应", "8小时内恢复"],
  ["重要（功能故障/装备离线）", "2小时内响应", "24小时内恢复"],
  ["一般（咨询/数据修正）", "4小时内响应", "3个工作日内办结"],
], [3200, 2800, 3026]));
items.push(tgap());
items.push(H2("18.5  文档质量承诺"));
items.push(tbl(["文档类别", "质量要求", "交付形式"], [
  ["技术文档", { text: "版本受控、三级审签、可编辑源文件", align: "left" }, { text: "Word/PDF双格式", align: "left" }],
  ["数据文档", { text: "字典与实际库结构一致性校验", align: "left" }, { text: "Word＋SQL/Excel", align: "left" }],
  ["培训材料", { text: "随版本更新、通俗化面向农户", align: "left" }, { text: "PPT＋短视频＋明白纸", align: "left" }],
  ["管理文档", { text: "制度可执行、责任到岗", align: "left" }, { text: "Word＋公示版", align: "left" }],
  ["记录文档", { text: "巡检、培训、处置记录完整留痕", align: "left" }, { text: "平台电子记录＋台账", align: "left" }],
], [2400, 4200, 2426]));
items.push(tgap());

items.push(H1("第十九章  系统集成与测试方案"));
items.push(H2("19.1  集成范围"));
items.push(p(["集成工作包括：新增应用与存量平台集成（用户、底图、编码、数据四个统一）、新购装备接入集成、八类模型服务集成、小程序扩展模块集成。每一项集成均形成接口清单与联调用例，报采购人确认后实施。"]));
items.push(H2("19.2  测试体系"));
items.push(tbl(["测试类型", "内容", "组织方式"], [
  ["单元测试", { text: "核心功能代码级验证", align: "left" }, { text: "开发自测＋评审", align: "left" }],
  ["集成测试", { text: "接口联通、数据一致、流程贯通", align: "left" }, { text: "测试组专项执行", align: "left" }],
  ["性能测试", { text: "并发、响应、批处理指标验证", align: "left" }, { text: "按18.1指标实测", align: "left" }],
  ["安全测试", { text: "漏洞扫描、越权与注入检测", align: "left" }, { text: "上线前必测", align: "left" }],
  ["用户验收测试", { text: "管理部门、企业、网格员代表参与", align: "left" }, { text: "场景化用例验收", align: "left" }],
  ["校验规则测试", { text: "R01—R18全规则触发用例", align: "left" }, { text: "疑点样例回放验证", align: "left" }],
], [2200, 3800, 3026]));
items.push(tgap());
items.push(H3("19.2.1  测试用例规模与通过标准"));
items.push(tbl(["测试项", "用例规模（估）", "通过标准"], [
  ["功能用例（管控核心）", { text: "≥420条", align: "center" }, { text: "一次通过率≥95%", align: "left" }],
  ["功能用例（协同应用＋小程序）", { text: "≥180条", align: "center" }, { text: "一次通过率≥95%", align: "left" }],
  ["接口用例（7类对接）", { text: "≥90条", align: "center" }, { text: "100%通过", align: "left" }],
  ["校验规则用例（R01—R18）", { text: "≥54条（每规则3条）", align: "center" }, { text: "100%触发符合预期", align: "left" }],
  ["模型产品用例（M1—M8）", { text: "≥48条", align: "center" }, { text: "输出格式与粒度符合规范", align: "left" }],
  ["性能场景", { text: "6项（对应18.1指标）", align: "center" }, { text: "全部达标", align: "left" }],
  ["安全用例", { text: "≥40条", align: "center" }, { text: "高危漏洞为零", align: "left" }],
], [3200, 2600, 3226]));
items.push(H2("19.3  上线与试运行"));
items.push(p(["按“测试环境验证→生产环境灰度（选取1—2个网格试点两周）→全量上线→一个月试运行”推进；试运行期每日巡检、每周通报，问题清零后申请阶段验收。"]));

items.push(H1("第二十章  培训与知识转移方案"));
items.push(H2("20.1  培训对象与内容"));
items.push(tbl(["对象", "人数（估）", "培训内容", "方式"], [
  ["管理部门用户", { text: "20—40人", align: "center" }, { text: "管控驾驶舱、校验督办、考核报表、系统管理", align: "left" }, { text: "集中面授＋实操", align: "center" }],
  ["网格员", { text: "40—60人", align: "center" }, { text: "巡查打卡、疑点处置、采集协助、移动端", align: "left" }, { text: "分乡镇轮训", align: "center" }],
  ["制种企业用户", { text: "10—20人", align: "center" }, { text: "协同确认、我来报填报、台账查询", align: "left" }, { text: "集中培训", align: "center" }],
  ["社会化服务队伍", { text: "20—30人", align: "center" }, { text: "作业任务接收、轨迹回传、装备操作", align: "left" }, { text: "现场培训", align: "center" }],
  ["农户代表", { text: "覆盖1600户宣传", align: "center" }, { text: "我来办小程序使用、户档查询、备案申报", align: "left" }, { text: "村组宣讲＋短视频＋明白纸", align: "center" }],
], [2200, 1700, 3600, 1526]));
items.push(tgap());
items.push(H2("20.2  培训组织"));
items.push(p(["每年度培训计划与采购人协商确定，按“春播前集中培训＋关键农时现场指导”组织；每次培训签到留痕、印发操作手册；年度培训不少于4期，服务期四年累计不少于16期。培训材料随版本更新同步修订。"]));
items.push(H2("20.3  培训课程大纲"));
items.push(tbl(["课程编号", "课程名称", "学时", "对象", "考核方式"], [
  ["C01", { text: "平台总体功能与权限体系", align: "left" }, { text: "2", align: "center" }, { text: "全部PC端用户", align: "left" }, { text: "签到＋问答", align: "left" }],
  ["C02", { text: "建档立卡与三码关联操作", align: "left" }, { text: "3", align: "center" }, { text: "管理/网格", align: "left" }, { text: "实操", align: "left" }],
  ["C03", { text: "双向校验与疑点处置", align: "left" }, { text: "3", align: "center" }, { text: "管理/网格", align: "left" }, { text: "实操", align: "left" }],
  ["C04", { text: "网格巡查与移动端采集", align: "left" }, { text: "3", align: "center" }, { text: "网格员", align: "left" }, { text: "实操", align: "left" }],
  ["C05", { text: "驾驶舱与报表应用", align: "left" }, { text: "2", align: "center" }, { text: "管理部门", align: "left" }, { text: "实操", align: "left" }],
  ["C06", { text: "企业协同与我来报填报", align: "left" }, { text: "2", align: "center" }, { text: "制种企业", align: "left" }, { text: "实操", align: "left" }],
  ["C07", { text: "装备作业操作与轨迹回传", align: "left" }, { text: "4", align: "center" }, { text: "服务队伍", align: "left" }, { text: "现场实操", align: "left" }],
  ["C08", { text: "我来办小程序使用（农户版）", align: "left" }, { text: "1.5", align: "center" }, { text: "农户代表/村组宣讲", align: "left" }, { text: "现场演示", align: "left" }],
  ["C09", { text: "数据安全与个人信息保护", align: "left" }, { text: "1", align: "center" }, { text: "全员", align: "left" }, { text: "问答", align: "left" }],
], [1300, 3200, 900, 2200, 1426]));
items.push(tgap());
items.push(H2("20.4  知识转移"));
items.push(p(["服务期各年度滚动移交：第一年度移交全套技术文档与源代码清单，第二年度起逐年移交运行经验手册与模型样本库，第四年度完成全部知识资产移交（源代码、数据字典、规则库、模型资产、运维手册、培训教材），确保服务期满后采购人可自主运营或另行委托运营。"]));

module.exports = items;
