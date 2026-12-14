(window.FIN = window.FIN || {units:{}}).units.U58 = {
 "id": "U58",
 "title": "个人财富管理与机构投资者",
 "subtitle": "Private Wealth Management · Institutional Investors",
 "tagline": "案例推演与计算练习",
 "opening": "家庭想照搬挪威主权基金的长期配置。相同的长期回报目标，能否忽略退休取款与治理结构差异？",
 "points": [
  "PM-12",
  "PM-13"
 ],
 "lessons": [
  {
   "id": "U58-L01",
   "title": "生命周期",
   "minutes": 4,
   "html": "<div class=\"def\"><b>life cycle</b><br>Liquidity needs vary over the life cycle.</div><div class=\"hook\"><p>家庭想照搬挪威主权基金的长期配置。相同的长期回报目标，能否忽略退休取款与治理结构差异？</p></div><p>家庭收入、储蓄、风险和支出随教育、工作与退休阶段变化的过程。</p><p>年轻人未来工资价值可能较高，但就业不稳定也会限制流动性承受力。</p><div class=\"muted small\">所属知识点 · 个人财富管理</div>",
   "checks": [
    "U58-CP-01"
   ]
  },
  {
   "id": "U58-L02",
   "title": "金融资本",
   "minutes": 4,
   "html": "<div class=\"def\"><b>financial capital</b><br>Savings add to financial capital.</div><p>已经积累并可通过金融或实物资产配置的财富。</p><p>工资未来价值不等于今天可用存款，计算应急支付能力时应分开处理。</p><h3>模拟案例 · 阅读数据</h3><p>模拟退休账户起点100万元，两年分别涨20%和跌20%，每年末取10万元。</p><details class=\"card\"><summary>回忆上一节 · 生命周期</summary><p>家庭收入、储蓄、风险和支出随教育、工作与退休阶段变化的过程。年轻人未来工资价值可能较高，但就业不稳定也会限制流动性承受力。</p></details><div class=\"muted small\">所属知识点 · 个人财富管理</div>",
   "checks": [
    "U58-CP-02"
   ]
  },
  {
   "id": "U58-L03",
   "title": "提取率",
   "minutes": 5,
   "html": "<div class=\"def\"><b>withdrawal rate</b><br>The withdrawal rate affects portfolio longevity.</div><p>提取金额相对于选定资产基数的比例。</p><p>首年按初始资产4%再随通胀调整，与每年按当年余额4%取款是不同规则，均无普遍保证。</p><h3>想一想</h3><p>退休取款如何随通胀变化？</p><details class=\"card\"><summary>对照推理过程</summary><p>首年取4万元，次年物价涨3%，保持相同购买力需4.12万元。若资产余额已降到80万元，实际提取比例便超过5%，并非仍固定4%。</p></details><h3>动手算 · 教学模拟</h3><p>退休初始资产200万元，示例首年提取率4%，首年提取多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">2 × (4) ≈ 8 万元</div></details><div class=\"muted small\">所属知识点 · 个人财富管理</div>",
   "checks": [
    "U58-CP-03"
   ]
  },
  {
   "id": "U58-L04",
   "title": "收益顺序风险",
   "minutes": 5,
   "html": "<div class=\"def\"><b>sequence risk</b><br>Early withdrawals amplify sequence risk.</div><p>有持续取款或投入时，相同的各期回报换序可能导致不同终值。</p><p>退休初期大跌后还要卖出支付生活费，剩余可参与反弹的份额更少。</p><h3>动手算 · 教学模拟</h3><p>年初100万元，首年回报率-20%，年末取10万元，次年涨20%，第二次取款前剩多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">(90+(-20)) × 1.2 ≈ 84 万元</div></details><div class=\"muted small\">所属知识点 · 个人财富管理</div>",
   "checks": [
    "U58-CP-04"
   ]
  },
  {
   "id": "U58-L05",
   "title": "长寿风险",
   "minutes": 4,
   "html": "<div class=\"def\"><b>longevity risk</b><br>Longer retirement increases longevity risk.</div><p>生存时间超过原来资金安排所覆盖年限的可能。</p><p>以平均寿命作为唯一终止时点会忽略更长寿者的支出，需要检验延长十年的情景。</p><h3>模拟案例 · 拆解问题</h3><details class=\"card\"><summary>回看前面的推演</summary><p>模拟退休账户起点100万元，两年分别涨20%和跌20%，每年末取10万元。</p></details><p>先涨后跌路径为第一年余110万元，第二年余78万元。先跌后涨路径为第一年余70万元，第二年余74万元。</p><details class=\"card\"><summary>回忆上一节 · 收益顺序风险</summary><p>有持续取款或投入时，相同的各期回报换序可能导致不同终值。退休初期大跌后还要卖出支付生活费，剩余可参与反弹的份额更少。</p></details><div class=\"muted small\">所属知识点 · 个人财富管理</div>",
   "checks": [
    "U58-CP-05"
   ]
  },
  {
   "id": "U58-L06",
   "title": "资产账户安排",
   "minutes": 4,
   "html": "<div class=\"def\"><b>asset location</b><br>Asset location affects access to savings.</div><p>根据账户规则、税务、取用限制和资产收入特征决定放在哪个账户。</p><p>两户合并看权重可能相同，提前取用的可行性却不同。</p><h3>想一想</h3><p>保险如何与投资计划配合？</p><details class=\"card\"><summary>对照推理过程</summary><p>把家庭必要支出、债务和未来教育义务加总，再减可用资产及现有保障，得到情景下的缺口。另查等待期、除外责任和保费可持续性。</p></details><details class=\"card\"><summary>回忆上一节 · 长寿风险</summary><p>生存时间超过原来资金安排所覆盖年限的可能。以平均寿命作为唯一终止时点会忽略更长寿者的支出，需要检验延长十年的情景。</p></details><div class=\"muted small\">所属知识点 · 个人财富管理</div>",
   "checks": [
    "U58-CP-06"
   ]
  },
  {
   "id": "U58-L07",
   "title": "保险保费",
   "minutes": 4,
   "html": "<div class=\"def\"><b>insurance premium</b><br>Broader coverage raised the insurance premium.</div><p>为获得合同约定保障而支付的费用。</p><p>比较两份保单要对齐保障期限、免赔额、赔付上限和除外责任，不能只比报价。</p><h3>模拟案例 · 验证假设</h3><details class=\"card\"><summary>回看前面的推演</summary><p>模拟退休账户起点100万元，两年分别涨20%和跌20%，每年末取10万元。</p><p>先涨后跌路径为第一年余110万元，第二年余78万元。先跌后涨路径为第一年余70万元，第二年余74万元。</p></details><p>不取款时两种顺序都剩96万元。差异来自早期取款改变了后来能参与反弹的本金。</p><details class=\"card\"><summary>回忆上一节 · 资产账户安排</summary><p>根据账户规则、税务、取用限制和资产收入特征决定放在哪个账户。两户合并看权重可能相同，提前取用的可行性却不同。</p></details><div class=\"muted small\">所属知识点 · 个人财富管理</div>",
   "checks": [
    "U58-CP-07"
   ]
  },
  {
   "id": "U58-L08",
   "title": "捐赠基金",
   "minutes": 4,
   "html": "<div class=\"def\"><b>endowment</b><br>The endowment supports annual scholarships.</div><p>为大学或公益机构长期支出提供资金的资产池。</p><p>支出政策常要平衡本期预算和未来受益人购买力，捐赠用途也可能受限。</p><h3>想一想</h3><p>同样的长期资金有何不同？</p><details class=\"card\"><summary>对照推理过程</summary><p>大学捐赠基金要平衡代际支出，养老金看给付缺口，保险机构看理赔与资本，银行看存款流出，主权基金看公共授权。先比责任，再比回报。</p></details><details class=\"card\"><summary>回忆上一节 · 保险保费</summary><p>为获得合同约定保障而支付的费用。比较两份保单要对齐保障期限、免赔额、赔付上限和除外责任，不能只比报价。</p></details><div class=\"muted small\">所属知识点 · 机构投资者</div>",
   "checks": [
    "U58-CP-08"
   ]
  },
  {
   "id": "U58-L09",
   "title": "主权财富基金",
   "minutes": 4,
   "html": "<div class=\"def\"><b>sovereign wealth fund</b><br>A sovereign wealth fund follows a public mandate.</div><p>由国家设立并按授权管理公共财富的投资载体。</p><p>阅读挪威基金授权时应区分所有者、管理人、参考指数和允许偏离范围。</p><details class=\"card\"><summary>回忆上一节 · 捐赠基金</summary><p>为大学或公益机构长期支出提供资金的资产池。支出政策常要平衡本期预算和未来受益人购买力，捐赠用途也可能受限。</p></details><div class=\"muted small\">所属知识点 · 机构投资者</div>",
   "checks": [
    "U58-CP-09"
   ]
  },
  {
   "id": "U58-L10",
   "title": "养老金基金",
   "minutes": 5,
   "html": "<div class=\"def\"><b>pension fund</b><br>A pension fund estimates future benefits.</div><p>为未来退休给付积累和管理资金的安排。</p><p>与保险公司和银行相比，关注的现金流期限、资金稳定性和监管约束不同，不能共用一套目标。</p><h3>模拟案例 · 形成判断</h3><details class=\"card\"><summary>回看前面的推演</summary><p>模拟退休账户起点100万元，两年分别涨20%和跌20%，每年末取10万元。</p><p>先涨后跌路径为第一年余110万元，第二年余78万元。先跌后涨路径为第一年余70万元，第二年余74万元。</p><p>不取款时两种顺序都剩96万元。差异来自早期取款改变了后来能参与反弹的本金。</p></details><p>将同样演练扩展为较长寿命和不同通胀假设。再比较家庭、养老金与主权基金的现金来源和委托权限，避免直接照搬配置。</p><h3>回到开场问题</h3><p>家庭想照搬挪威主权基金的长期配置。相同的长期回报目标，能否忽略退休取款与治理结构差异？</p><div class=\"tip\">先比较收入、支出、投资期限和风险授权。</div><p>复盘时排除两种误读：① 规模大小不会影响任何约束；② 历史平均收益直接决定安全提取额。用本节笔记记录你的判断依据。</p><div class=\"muted small\">所属知识点 · 机构投资者</div>",
   "checks": [
    "U58-CP-10"
   ]
  }
 ],
 "questions": [
  {
   "id": "U58-CP-01",
   "type": "mc",
   "lesson": "U58-L01",
   "kp": "PM-12",
   "diff": 1,
   "stem": "哪一项最能解释 life cycle（生命周期）？",
   "options": [
    "为大学或公益机构长期支出提供资金的资产池",
    "家庭收入、储蓄、风险和支出随教育、工作与退休阶段变化的过程",
    "根据账户规则、税务、取用限制和资产收入特征决定放在哪个账户"
   ],
   "answer": 1,
   "explain": "家庭收入、储蓄、风险和支出随教育、工作与退休阶段变化的过程。年轻人未来工资价值可能较高，但就业不稳定也会限制流动性承受力。",
   "check": true
  },
  {
   "id": "U58-CP-02",
   "type": "mc",
   "lesson": "U58-L02",
   "kp": "PM-12",
   "diff": 1,
   "stem": "哪一项最能解释 financial capital（金融资本）？",
   "options": [
    "由国家设立并按授权管理公共财富的投资载体",
    "家庭收入、储蓄、风险和支出随教育、工作与退休阶段变化的过程",
    "已经积累并可通过金融或实物资产配置的财富"
   ],
   "answer": 2,
   "explain": "已经积累并可通过金融或实物资产配置的财富。工资未来价值不等于今天可用存款，计算应急支付能力时应分开处理。",
   "check": true
  },
  {
   "id": "U58-CP-03",
   "type": "mc",
   "lesson": "U58-L03",
   "kp": "PM-12",
   "diff": 1,
   "stem": "哪一项最能解释 withdrawal rate（提取率）？",
   "options": [
    "提取金额相对于选定资产基数的比例",
    "已经积累并可通过金融或实物资产配置的财富",
    "由国家设立并按授权管理公共财富的投资载体"
   ],
   "answer": 0,
   "explain": "提取金额相对于选定资产基数的比例。首年按初始资产4%再随通胀调整，与每年按当年余额4%取款是不同规则，均无普遍保证。",
   "check": true
  },
  {
   "id": "U58-CP-04",
   "type": "mc",
   "lesson": "U58-L04",
   "kp": "PM-12",
   "diff": 1,
   "stem": "哪一项最能解释 sequence risk（收益顺序风险）？",
   "options": [
    "为获得合同约定保障而支付的费用",
    "家庭收入、储蓄、风险和支出随教育、工作与退休阶段变化的过程",
    "有持续取款或投入时，相同的各期回报换序可能导致不同终值"
   ],
   "answer": 2,
   "explain": "有持续取款或投入时，相同的各期回报换序可能导致不同终值。退休初期大跌后还要卖出支付生活费，剩余可参与反弹的份额更少。",
   "check": true
  },
  {
   "id": "U58-CP-05",
   "type": "mc",
   "lesson": "U58-L05",
   "kp": "PM-12",
   "diff": 1,
   "stem": "哪一项最能解释 longevity risk（长寿风险）？",
   "options": [
    "家庭收入、储蓄、风险和支出随教育、工作与退休阶段变化的过程",
    "根据账户规则、税务、取用限制和资产收入特征决定放在哪个账户",
    "生存时间超过原来资金安排所覆盖年限的可能"
   ],
   "answer": 2,
   "explain": "生存时间超过原来资金安排所覆盖年限的可能。以平均寿命作为唯一终止时点会忽略更长寿者的支出，需要检验延长十年的情景。",
   "check": true
  },
  {
   "id": "U58-CP-06",
   "type": "mc",
   "lesson": "U58-L06",
   "kp": "PM-12",
   "diff": 1,
   "stem": "哪一项最能解释 asset location（资产账户安排）？",
   "options": [
    "生存时间超过原来资金安排所覆盖年限的可能",
    "根据账户规则、税务、取用限制和资产收入特征决定放在哪个账户",
    "提取金额相对于选定资产基数的比例"
   ],
   "answer": 1,
   "explain": "根据账户规则、税务、取用限制和资产收入特征决定放在哪个账户。两户合并看权重可能相同，提前取用的可行性却不同。",
   "check": true
  },
  {
   "id": "U58-CP-07",
   "type": "mc",
   "lesson": "U58-L07",
   "kp": "PM-12",
   "diff": 1,
   "stem": "哪一项最能解释 insurance premium（保险保费）？",
   "options": [
    "提取金额相对于选定资产基数的比例",
    "已经积累并可通过金融或实物资产配置的财富",
    "为获得合同约定保障而支付的费用"
   ],
   "answer": 2,
   "explain": "为获得合同约定保障而支付的费用。比较两份保单要对齐保障期限、免赔额、赔付上限和除外责任，不能只比报价。",
   "check": true
  },
  {
   "id": "U58-CP-08",
   "type": "mc",
   "lesson": "U58-L08",
   "kp": "PM-13",
   "diff": 1,
   "stem": "哪一项最能解释 endowment（捐赠基金）？",
   "options": [
    "提取金额相对于选定资产基数的比例",
    "为未来退休给付积累和管理资金的安排",
    "为大学或公益机构长期支出提供资金的资产池"
   ],
   "answer": 2,
   "explain": "为大学或公益机构长期支出提供资金的资产池。支出政策常要平衡本期预算和未来受益人购买力，捐赠用途也可能受限。",
   "check": true
  },
  {
   "id": "U58-CP-09",
   "type": "mc",
   "lesson": "U58-L09",
   "kp": "PM-13",
   "diff": 1,
   "stem": "哪一项最能解释 sovereign wealth fund（主权财富基金）？",
   "options": [
    "生存时间超过原来资金安排所覆盖年限的可能",
    "由国家设立并按授权管理公共财富的投资载体",
    "家庭收入、储蓄、风险和支出随教育、工作与退休阶段变化的过程"
   ],
   "answer": 1,
   "explain": "由国家设立并按授权管理公共财富的投资载体。阅读挪威基金授权时应区分所有者、管理人、参考指数和允许偏离范围。",
   "check": true
  },
  {
   "id": "U58-CP-10",
   "type": "mc",
   "lesson": "U58-L10",
   "kp": "PM-13",
   "diff": 1,
   "stem": "哪一项最能解释 pension fund（养老金基金）？",
   "options": [
    "为未来退休给付积累和管理资金的安排",
    "为大学或公益机构长期支出提供资金的资产池",
    "生存时间超过原来资金安排所覆盖年限的可能"
   ],
   "answer": 0,
   "explain": "为未来退休给付积累和管理资金的安排。与保险公司和银行相比，关注的现金流期限、资金稳定性和监管约束不同，不能共用一套目标。",
   "check": true
  },
  {
   "id": "U58-MC-01",
   "type": "mc",
   "lesson": "U58-L01",
   "kp": "PM-12",
   "diff": 2,
   "stem": "年轻人未来工资价值可能较高，但就业不稳定也会限制流动性承受力。<br>这段话对应哪个概念？",
   "options": [
    "收益顺序风险",
    "生命周期",
    "捐赠基金"
   ],
   "answer": 1,
   "explain": "<b>生命周期</b>。年轻人未来工资价值可能较高，但就业不稳定也会限制流动性承受力。<br>生命周期：家庭收入、储蓄、风险和支出随教育、工作与退休阶段变化的过程。<br>收益顺序风险：有持续取款或投入时，相同的各期回报换序可能导致不同终值。<br>捐赠基金：为大学或公益机构长期支出提供资金的资产池。"
  },
  {
   "id": "U58-MC-02",
   "type": "mc",
   "lesson": "U58-L02",
   "kp": "PM-12",
   "diff": 2,
   "stem": "工资未来价值不等于今天可用存款，计算应急支付能力时应分开处理。<br>这段话对应哪个概念？",
   "options": [
    "长寿风险",
    "金融资本",
    "主权财富基金"
   ],
   "answer": 1,
   "explain": "<b>金融资本</b>。工资未来价值不等于今天可用存款，计算应急支付能力时应分开处理。<br>金融资本：已经积累并可通过金融或实物资产配置的财富。<br>长寿风险：生存时间超过原来资金安排所覆盖年限的可能。<br>主权财富基金：由国家设立并按授权管理公共财富的投资载体。"
  },
  {
   "id": "U58-MC-03",
   "type": "mc",
   "lesson": "U58-L03",
   "kp": "PM-12",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>The withdrawal rate affects portfolio longevity.</i><br>其中的核心术语指什么？",
   "options": [
    "提取率",
    "主权财富基金",
    "金融资本"
   ],
   "answer": 0,
   "explain": "<b>提取率</b>。首年按初始资产4%再随通胀调整，与每年按当年余额4%取款是不同规则，均无普遍保证。<br>金融资本：已经积累并可通过金融或实物资产配置的财富。<br>提取率：提取金额相对于选定资产基数的比例。<br>主权财富基金：由国家设立并按授权管理公共财富的投资载体。"
  },
  {
   "id": "U58-MC-04",
   "type": "mc",
   "lesson": "U58-L04",
   "kp": "PM-12",
   "diff": 2,
   "stem": "退休初期大跌后还要卖出支付生活费，剩余可参与反弹的份额更少。<br>这段话对应哪个概念？",
   "options": [
    "资产账户安排",
    "主权财富基金",
    "收益顺序风险"
   ],
   "answer": 2,
   "explain": "<b>收益顺序风险</b>。退休初期大跌后还要卖出支付生活费，剩余可参与反弹的份额更少。<br>收益顺序风险：有持续取款或投入时，相同的各期回报换序可能导致不同终值。<br>资产账户安排：根据账户规则、税务、取用限制和资产收入特征决定放在哪个账户。<br>主权财富基金：由国家设立并按授权管理公共财富的投资载体。"
  },
  {
   "id": "U58-MC-05",
   "type": "mc",
   "lesson": "U58-L05",
   "kp": "PM-12",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Risk of outliving available resources.",
   "options": [
    "sovereign wealth fund",
    "longevity risk",
    "asset location"
   ],
   "answer": 1,
   "explain": "<b>长寿风险</b>。以平均寿命作为唯一终止时点会忽略更长寿者的支出，需要检验延长十年的情景。<br>长寿风险：生存时间超过原来资金安排所覆盖年限的可能。<br>资产账户安排：根据账户规则、税务、取用限制和资产收入特征决定放在哪个账户。<br>主权财富基金：由国家设立并按授权管理公共财富的投资载体。"
  },
  {
   "id": "U58-MC-06",
   "type": "mc",
   "lesson": "U58-L06",
   "kp": "PM-12",
   "diff": 2,
   "stem": "两户合并看权重可能相同，提前取用的可行性却不同。<br>这段话对应哪个概念？",
   "options": [
    "提取率",
    "资产账户安排",
    "金融资本"
   ],
   "answer": 1,
   "explain": "<b>资产账户安排</b>。两户合并看权重可能相同，提前取用的可行性却不同。<br>金融资本：已经积累并可通过金融或实物资产配置的财富。<br>提取率：提取金额相对于选定资产基数的比例。<br>资产账户安排：根据账户规则、税务、取用限制和资产收入特征决定放在哪个账户。"
  },
  {
   "id": "U58-MC-07",
   "type": "mc",
   "lesson": "U58-L07",
   "kp": "PM-12",
   "diff": 2,
   "stem": "比较两份保单要对齐保障期限、免赔额、赔付上限和除外责任，不能只比报价。<br>这段话对应哪个概念？",
   "options": [
    "收益顺序风险",
    "养老金基金",
    "保险保费"
   ],
   "answer": 2,
   "explain": "<b>保险保费</b>。比较两份保单要对齐保障期限、免赔额、赔付上限和除外责任，不能只比报价。<br>收益顺序风险：有持续取款或投入时，相同的各期回报换序可能导致不同终值。<br>保险保费：为获得合同约定保障而支付的费用。<br>养老金基金：为未来退休给付积累和管理资金的安排。"
  },
  {
   "id": "U58-MC-08",
   "type": "mc",
   "lesson": "U58-L08",
   "kp": "PM-13",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>The endowment supports annual scholarships.</i><br>其中的核心术语指什么？",
   "options": [
    "生命周期",
    "捐赠基金",
    "养老金基金"
   ],
   "answer": 1,
   "explain": "<b>捐赠基金</b>。支出政策常要平衡本期预算和未来受益人购买力，捐赠用途也可能受限。<br>生命周期：家庭收入、储蓄、风险和支出随教育、工作与退休阶段变化的过程。<br>捐赠基金：为大学或公益机构长期支出提供资金的资产池。<br>养老金基金：为未来退休给付积累和管理资金的安排。"
  },
  {
   "id": "U58-MC-09",
   "type": "mc",
   "lesson": "U58-L09",
   "kp": "PM-13",
   "diff": 2,
   "stem": "阅读挪威基金授权时应区分所有者、管理人、参考指数和允许偏离范围。<br>这段话对应哪个概念？",
   "options": [
    "主权财富基金",
    "生命周期",
    "金融资本"
   ],
   "answer": 0,
   "explain": "<b>主权财富基金</b>。阅读挪威基金授权时应区分所有者、管理人、参考指数和允许偏离范围。<br>生命周期：家庭收入、储蓄、风险和支出随教育、工作与退休阶段变化的过程。<br>金融资本：已经积累并可通过金融或实物资产配置的财富。<br>主权财富基金：由国家设立并按授权管理公共财富的投资载体。"
  },
  {
   "id": "U58-MC-10",
   "type": "mc",
   "lesson": "U58-L10",
   "kp": "PM-13",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Pool of assets supporting retirement obligations.",
   "options": [
    "sovereign wealth fund",
    "longevity risk",
    "pension fund"
   ],
   "answer": 2,
   "explain": "<b>养老金基金</b>。与保险公司和银行相比，关注的现金流期限、资金稳定性和监管约束不同，不能共用一套目标。<br>长寿风险：生存时间超过原来资金安排所覆盖年限的可能。<br>主权财富基金：由国家设立并按授权管理公共财富的投资载体。<br>养老金基金：为未来退休给付积累和管理资金的安排。"
  },
  {
   "id": "U58-CS-01",
   "type": "mc",
   "lesson": "U58-L10",
   "kp": "PM-13",
   "diff": 3,
   "stem": "对本案例「个人财富管理与机构投资者」，最合理的判断是什么？",
   "options": [
    "规模大小不会影响任何约束",
    "历史平均收益直接决定安全提取额",
    "先比较收入、支出、投资期限和风险授权"
   ],
   "answer": 2,
   "explain": "先比较收入、支出、投资期限和风险授权。家庭收入、储蓄、风险和支出随教育、工作与退休阶段变化的过程。年轻人未来工资价值可能较高，但就业不稳定也会限制流动性承受力。",
   "caseId": "main"
  },
  {
   "id": "U58-CS-02",
   "type": "mc",
   "lesson": "U58-L03",
   "kp": "PM-12",
   "diff": 2,
   "stem": "退休初始资产200万元，示例首年提取率4%，首年提取多少？",
   "options": [
    "8万元",
    "6.4万元",
    "9.6万元"
   ],
   "answer": 0,
   "explain": "2 × (4) ≈ 8 万元",
   "caseId": "main"
  },
  {
   "id": "U58-NUM-01",
   "kp": "PM-12",
   "type": "num",
   "lesson": "U58-L03",
   "stem": "退休初始资产200万元，示例首年提取率3%，首年提取多少？ 输入数值，保留两位小数。",
   "answer": 6.0,
   "tol": 0.00501,
   "unit": "万元",
   "explain": "2 × (3) ≈ 6 万元",
   "diff": 2
  },
  {
   "id": "U58-CS-03",
   "type": "mc",
   "lesson": "U58-L04",
   "kp": "PM-12",
   "diff": 2,
   "stem": "年初100万元，首年回报率-20%，年末取10万元，次年涨20%，第二次取款前剩多少？",
   "options": [
    "84万元",
    "67.2万元",
    "100.8万元"
   ],
   "answer": 0,
   "explain": "(90+(-20)) × 1.2 ≈ 84 万元",
   "caseId": "main"
  },
  {
   "id": "U58-NUM-02",
   "kp": "PM-12",
   "type": "num",
   "lesson": "U58-L04",
   "stem": "年初100万元，首年回报率10%，年末取10万元，次年涨20%，第二次取款前剩多少？ 输入数值，保留两位小数。",
   "answer": 120.0,
   "tol": 0.00501,
   "unit": "万元",
   "explain": "(90+(10)) × 1.2 ≈ 120 万元",
   "diff": 2
  },
  {
   "id": "U58-OPEN-01",
   "type": "open",
   "kp": "PM-13",
   "lesson": "U58-L10",
   "diff": 3,
   "stem": "家庭想照搬挪威主权基金的长期配置。相同的长期回报目标，能否忽略退休取款与治理结构差异？请用两条证据回应「规模大小不会影响任何约束」，并指出还需要哪些数据。",
   "reference": "先比较收入、支出、投资期限和风险授权。<br>模拟退休账户起点100万元，两年分别涨20%和跌20%，每年末取10万元。<br>先涨后跌路径为第一年余110万元，第二年余78万元。先跌后涨路径为第一年余70万元，第二年余74万元。<br>不取款时两种顺序都剩96万元。差异来自早期取款改变了后来能参与反弹的本金。<br>将同样演练扩展为较长寿命和不同通胀假设。再比较家庭、养老金与主权基金的现金来源和委托权限，避免直接照搬配置。<br>可交付成果：退休提取率蒙特卡洛模拟"
  }
 ],
 "cards": [
  {
   "id": "U58-C-01",
   "lesson": "U58-L01",
   "front": "年轻人未来工资价值可能较高，但就业不稳定也会限制流动性承受力。<br>这里最相关的概念是什么？",
   "back": "<b>生命周期</b> · life cycle /ˈlaɪf ˈsaɪkəl/<br>家庭收入、储蓄、风险和支出随教育、工作与退休阶段变化的过程。"
  },
  {
   "id": "U58-C-02",
   "lesson": "U58-L02",
   "front": "工资未来价值不等于今天可用存款，计算应急支付能力时应分开处理。<br>这里最相关的概念是什么？",
   "back": "<b>金融资本</b> · financial capital /ˌfaɪˈnænʃəl ˈkæpətəl/<br>已经积累并可通过金融或实物资产配置的财富。"
  },
  {
   "id": "U58-C-03",
   "lesson": "U58-L03",
   "front": "首年按初始资产4%再随通胀调整，与每年按当年余额4%取款是不同规则，均无普遍保证。<br>这里最相关的概念是什么？",
   "back": "<b>提取率</b> · withdrawal rate /wɪðˈdɹɔəl ˈɹeɪt/<br>提取金额相对于选定资产基数的比例。"
  },
  {
   "id": "U58-C-04",
   "lesson": "U58-L04",
   "front": "退休初期大跌后还要卖出支付生活费，剩余可参与反弹的份额更少。<br>这里最相关的概念是什么？",
   "back": "<b>收益顺序风险</b> · sequence risk /ˈsikwəns ɹɪsk/<br>有持续取款或投入时，相同的各期回报换序可能导致不同终值。"
  },
  {
   "id": "U58-C-05",
   "lesson": "U58-L05",
   "front": "以平均寿命作为唯一终止时点会忽略更长寿者的支出，需要检验延长十年的情景。<br>这里最相关的概念是什么？",
   "back": "<b>长寿风险</b> · longevity risk /lɔnˈdʒɛvəti ɹɪsk/<br>生存时间超过原来资金安排所覆盖年限的可能。"
  },
  {
   "id": "U58-C-06",
   "lesson": "U58-L06",
   "front": "两户合并看权重可能相同，提前取用的可行性却不同。<br>这里最相关的概念是什么？",
   "back": "<b>资产账户安排</b> · asset location /ˈæsɛt loʊˈkeɪʃən/<br>根据账户规则、税务、取用限制和资产收入特征决定放在哪个账户。"
  },
  {
   "id": "U58-C-07",
   "lesson": "U58-L07",
   "front": "比较两份保单要对齐保障期限、免赔额、赔付上限和除外责任，不能只比报价。<br>这里最相关的概念是什么？",
   "back": "<b>保险保费</b> · insurance premium /ˌɪnˈʃʊɹəns ˈpɹimiəm/<br>为获得合同约定保障而支付的费用。"
  },
  {
   "id": "U58-C-08",
   "lesson": "U58-L08",
   "front": "支出政策常要平衡本期预算和未来受益人购买力，捐赠用途也可能受限。<br>这里最相关的概念是什么？",
   "back": "<b>捐赠基金</b> · endowment /ɛnˈdaʊmənt/<br>为大学或公益机构长期支出提供资金的资产池。"
  },
  {
   "id": "U58-C-09",
   "lesson": "U58-L09",
   "front": "阅读挪威基金授权时应区分所有者、管理人、参考指数和允许偏离范围。<br>这里最相关的概念是什么？",
   "back": "<b>主权财富基金</b> · sovereign wealth fund /ˈsɑvɹən ˈwɛlθ fʌnd/<br>由国家设立并按授权管理公共财富的投资载体。"
  },
  {
   "id": "U58-C-10",
   "lesson": "U58-L10",
   "front": "与保险公司和银行相比，关注的现金流期限、资金稳定性和监管约束不同，不能共用一套目标。<br>这里最相关的概念是什么？",
   "back": "<b>养老金基金</b> · pension fund /ˈpɛnʃən fʌnd/<br>为未来退休给付积累和管理资金的安排。"
  }
 ],
 "terms": [
  {
   "id": "T-U58-01",
   "kp": "PM-12",
   "lesson": "U58-L01",
   "zh": "生命周期",
   "en": "life cycle",
   "ipa": "/ˈlaɪf ˈsaɪkəl/",
   "def_zh": "家庭收入、储蓄、风险和支出随教育、工作与退休阶段变化的过程。年轻人未来工资价值可能较高，但就业不稳定也会限制流动性承受力。",
   "def_en": "Evolution of household resources and needs.",
   "ex": "Liquidity needs vary over the life cycle."
  },
  {
   "id": "T-U58-02",
   "kp": "PM-12",
   "lesson": "U58-L02",
   "zh": "金融资本",
   "en": "financial capital",
   "ipa": "/ˌfaɪˈnænʃəl ˈkæpətəl/",
   "def_zh": "已经积累并可通过金融或实物资产配置的财富。工资未来价值不等于今天可用存款，计算应急支付能力时应分开处理。",
   "def_en": "Accumulated investable wealth.",
   "ex": "Savings add to financial capital."
  },
  {
   "id": "T-U58-03",
   "kp": "PM-12",
   "lesson": "U58-L03",
   "zh": "提取率",
   "en": "withdrawal rate",
   "ipa": "/wɪðˈdɹɔəl ˈɹeɪt/",
   "def_zh": "提取金额相对于选定资产基数的比例。首年按初始资产4%再随通胀调整，与每年按当年余额4%取款是不同规则，均无普遍保证。",
   "def_en": "Withdrawal relative to a stated asset base.",
   "ex": "The withdrawal rate affects portfolio longevity."
  },
  {
   "id": "T-U58-04",
   "kp": "PM-12",
   "lesson": "U58-L04",
   "zh": "收益顺序风险",
   "en": "sequence risk",
   "ipa": "/ˈsikwəns ɹɪsk/",
   "def_zh": "有持续取款或投入时，相同的各期回报换序可能导致不同终值。退休初期大跌后还要卖出支付生活费，剩余可参与反弹的份额更少。",
   "def_en": "Sensitivity to the order of realized returns.",
   "ex": "Early withdrawals amplify sequence risk."
  },
  {
   "id": "T-U58-05",
   "kp": "PM-12",
   "lesson": "U58-L05",
   "zh": "长寿风险",
   "en": "longevity risk",
   "ipa": "/lɔnˈdʒɛvəti ɹɪsk/",
   "def_zh": "生存时间超过原来资金安排所覆盖年限的可能。以平均寿命作为唯一终止时点会忽略更长寿者的支出，需要检验延长十年的情景。",
   "def_en": "Risk of outliving available resources.",
   "ex": "Longer retirement increases longevity risk."
  },
  {
   "id": "T-U58-06",
   "kp": "PM-12",
   "lesson": "U58-L06",
   "zh": "资产账户安排",
   "en": "asset location",
   "ipa": "/ˈæsɛt loʊˈkeɪʃən/",
   "def_zh": "根据账户规则、税务、取用限制和资产收入特征决定放在哪个账户。两户合并看权重可能相同，提前取用的可行性却不同。",
   "def_en": "Placement of holdings among account types.",
   "ex": "Asset location affects access to savings."
  },
  {
   "id": "T-U58-07",
   "kp": "PM-12",
   "lesson": "U58-L07",
   "zh": "保险保费",
   "en": "insurance premium",
   "ipa": "/ˌɪnˈʃʊɹəns ˈpɹimiəm/",
   "def_zh": "为获得合同约定保障而支付的费用。比较两份保单要对齐保障期限、免赔额、赔付上限和除外责任，不能只比报价。",
   "def_en": "Payment for contractual insurance coverage.",
   "ex": "Broader coverage raised the insurance premium."
  },
  {
   "id": "T-U58-08",
   "kp": "PM-13",
   "lesson": "U58-L08",
   "zh": "捐赠基金",
   "en": "endowment",
   "ipa": "/ɛnˈdaʊmənt/",
   "def_zh": "为大学或公益机构长期支出提供资金的资产池。支出政策常要平衡本期预算和未来受益人购买力，捐赠用途也可能受限。",
   "def_en": "Long term capital supporting an institution.",
   "ex": "The endowment supports annual scholarships."
  },
  {
   "id": "T-U58-09",
   "kp": "PM-13",
   "lesson": "U58-L09",
   "zh": "主权财富基金",
   "en": "sovereign wealth fund",
   "ipa": "/ˈsɑvɹən ˈwɛlθ fʌnd/",
   "def_zh": "由国家设立并按授权管理公共财富的投资载体。阅读挪威基金授权时应区分所有者、管理人、参考指数和允许偏离范围。",
   "def_en": "Public investment vehicle managing national wealth.",
   "ex": "A sovereign wealth fund follows a public mandate."
  },
  {
   "id": "T-U58-10",
   "kp": "PM-13",
   "lesson": "U58-L10",
   "zh": "养老金基金",
   "en": "pension fund",
   "ipa": "/ˈpɛnʃən fʌnd/",
   "def_zh": "为未来退休给付积累和管理资金的安排。与保险公司和银行相比，关注的现金流期限、资金稳定性和监管约束不同，不能共用一套目标。",
   "def_en": "Pool of assets supporting retirement obligations.",
   "ex": "A pension fund estimates future benefits."
  }
 ],
 "cases": {
  "main": "家庭想照搬挪威主权基金的长期配置。相同的长期回报目标，能否忽略退休取款与治理结构差异？<br>以下为教学模拟，按各题独立给定的数据作答。"
 },
 "summary": "<h1>个人财富管理与机构投资者</h1><p>家庭想照搬挪威主权基金的长期配置。相同的长期回报目标，能否忽略退休取款与治理结构差异？</p><div class=\"tip\">先比较收入、支出、投资期限和风险授权。</div><p><b>生命周期</b>　家庭收入、储蓄、风险和支出随教育、工作与退休阶段变化的过程。</p><p><b>金融资本</b>　已经积累并可通过金融或实物资产配置的财富。</p><p><b>提取率</b>　提取金额相对于选定资产基数的比例。</p><p><b>收益顺序风险</b>　有持续取款或投入时，相同的各期回报换序可能导致不同终值。</p><p><b>长寿风险</b>　生存时间超过原来资金安排所覆盖年限的可能。</p><p><b>资产账户安排</b>　根据账户规则、税务、取用限制和资产收入特征决定放在哪个账户。</p><p><b>保险保费</b>　为获得合同约定保障而支付的费用。</p><p><b>捐赠基金</b>　为大学或公益机构长期支出提供资金的资产池。</p><p><b>主权财富基金</b>　由国家设立并按授权管理公共财富的投资载体。</p><p><b>养老金基金</b>　为未来退休给付积累和管理资金的安排。</p><p>退休初始资产200万元，示例首年提取率4%，首年提取多少？</p><div class=\"formula\">2 × (4) ≈ 8 万元</div><p>年初100万元，首年回报率-20%，年末取10万元，次年涨20%，第二次取款前剩多少？</p><div class=\"formula\">(90+(-20)) × 1.2 ≈ 84 万元</div><h3>案例复盘 · 教学模拟</h3><p>模拟退休账户起点100万元，两年分别涨20%和跌20%，每年末取10万元。</p><p>先涨后跌路径为第一年余110万元，第二年余78万元。先跌后涨路径为第一年余70万元，第二年余74万元。</p><p>不取款时两种顺序都剩96万元。差异来自早期取款改变了后来能参与反弹的本金。</p><p>将同样演练扩展为较长寿命和不同通胀假设。再比较家庭、养老金与主权基金的现金来源和委托权限，避免直接照搬配置。</p>",
 "weekend": {
  "minutes": 90,
  "html": "<h3>退休提取率蒙特卡洛模拟</h3><p>先用以下模拟数据做两个独立的单元测试，再接入真实材料。公式中 x 代表题目变化的参数，** 表示乘方。</p><p>退休初始资产200万元，示例首年提取率4%，首年提取多少？</p><pre>2*x</pre><p>2 × (4) ≈ 8 万元</p><details><summary>退休初始资产200万元，示例首年提取率3%，首年提取多少？</summary>2 × (3) ≈ 6 万元</details><p>年初100万元，首年回报率-20%，年末取10万元，次年涨20%，第二次取款前剩多少？</p><pre>(90+x)*1.2</pre><p>(90+(-20)) × 1.2 ≈ 84 万元</p><details><summary>年初100万元，首年回报率10%，年末取10万元，次年涨20%，第二次取款前剩多少？</summary>(90+(10)) × 1.2 ≈ 120 万元</details><h3>研究记录</h3><p>家庭想照搬挪威主权基金的长期配置。相同的长期回报目标，能否忽略退休取款与治理结构差异？</p><p>列出原始数据、观察日期、计量单位和缺失项。改变一个假设，比较结论。将计算与解释分开保存，记录哪条证据会使你改变判断。</p>"
 },
 "sources": [
  [
   "Investment mandate Government Pension Fund Global",
   "https://www.nbim.no/en/about-us/about-the-fund/governance-structure/executive-board-documents/investment-mandate---government-pension-fund-global/"
  ]
 ],
 "refs": "链接供案例背景或方法延伸阅读。练习数据均为模拟，未代表实际成交或投资建议。"
};
