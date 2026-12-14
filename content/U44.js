(window.FIN = window.FIN || {units:{}}).units.U44 = {
 "id": "U44",
 "title": "衍生品基础：远期、期货与互换",
 "subtitle": "Derivative Markets & Instruments · Pricing Forwards & Futures · Swaps",
 "tagline": "案例推演与计算练习",
 "opening": "一家用油企业签了价格合约后仍需临时融资。即使最终采购价格风险被抵消，为什么中途还可能缺现金？",
 "points": [
  "DR-1",
  "DR-2",
  "DR-3"
 ],
 "lessons": [
  {
   "id": "U44-L01",
   "title": "衍生合约",
   "minutes": 4,
   "html": "<div class=\"def\"><b>derivative</b><br>A derivative references an underlying variable.</div><div class=\"hook\"><p>一家用油企业签了价格合约后仍需临时融资。即使最终采购价格风险被抵消，为什么中途还可能缺现金？</p></div><p>合约价值随约定标的价格、利率或指数等变化。</p><p>分析燃料采购预算时，先画出原业务风险，再检查合约现金流能否在同一期间抵消。</p><div class=\"muted small\">所属知识点 · 衍生品市场与工具</div>",
   "checks": [
    "U44-CP-01"
   ]
  },
  {
   "id": "U44-L02",
   "title": "远期合约",
   "minutes": 4,
   "html": "<div class=\"def\"><b>forward contract</b><br>A forward contract fixes a future exchange price.</div><p>双方约定未来日期以约定价格交换标的或结算差额。</p><p>期初公平价格可使合约价值接近零，但后续市场变化会产生正负价值。</p><h3>模拟案例 · 阅读数据</h3><p>企业三个月后采购100单位原料。模拟一份与现货完全对应的合约，锁定每单位100元，暂忽略基差、利息和费用。</p><details class=\"card\"><summary>回忆上一节 · 衍生合约</summary><p>合约价值随约定标的价格、利率或指数等变化。分析燃料采购预算时，先画出原业务风险，再检查合约现金流能否在同一期间抵消。</p></details><div class=\"muted small\">所属知识点 · 衍生品市场与工具</div>",
   "checks": [
    "U44-CP-02"
   ]
  },
  {
   "id": "U44-L03",
   "title": "期货合约",
   "minutes": 4,
   "html": "<div class=\"def\"><b>futures contract</b><br>A futures contract uses standardized terms.</div><p>在交易所交易的标准化合约，通常有保证金和每日结算安排。</p><p>即使远期经济风险相似，实际收付时间仍可能明显不同。</p><h3>想一想</h3><p>合约公平交付价与持有价值相同吗？</p><details class=\"card\"><summary>对照推理过程</summary><p>新合约交付价格可使初始价值为零。旧合约的交付价格已经固定，市场条件变化后，用新旧交付价差及剩余期限估计当前价值。</p></details><details class=\"card\"><summary>回忆上一节 · 远期合约</summary><p>双方约定未来日期以约定价格交换标的或结算差额。期初公平价格可使合约价值接近零，但后续市场变化会产生正负价值。</p></details><div class=\"muted small\">所属知识点 · 衍生品市场与工具</div>",
   "checks": [
    "U44-CP-03"
   ]
  },
  {
   "id": "U44-L04",
   "title": "名义本金",
   "minutes": 4,
   "html": "<div class=\"def\"><b>notional amount</b><br>The notional amount scales interest payments.</div><p>用来计算合约收付款的参照规模。</p><p>在普通同币种利率互换中，双方通常只交换利息差额，不转移整笔参照本金。</p><details class=\"card\"><summary>回忆上一节 · 期货合约</summary><p>在交易所交易的标准化合约，通常有保证金和每日结算安排。即使远期经济风险相似，实际收付时间仍可能明显不同。</p></details><div class=\"muted small\">所属知识点 · 衍生品市场与工具</div>",
   "checks": [
    "U44-CP-04"
   ]
  },
  {
   "id": "U44-L05",
   "title": "持有成本",
   "minutes": 5,
   "html": "<div class=\"def\"><b>cost of carry</b><br>Storage adds to the cost of carry.</div><p>到未来交付日持续持有标的的融资和储存等成本，扣除期间收益。</p><p>无收益资产在简单单期假设下远期价为现价乘资金增长倍数。</p><h3>模拟案例 · 拆解问题</h3><details class=\"card\"><summary>回看前面的推演</summary><p>企业三个月后采购100单位原料。模拟一份与现货完全对应的合约，锁定每单位100元，暂忽略基差、利息和费用。</p></details><p>若期间价格从100下跌到85，采购端未来可少付1500元，但衍生合约可能先出现1500元现金结算压力。</p><h3>动手算 · 教学模拟</h3><p>无收入和储存费的资产现价100元，一年融资利率5%，无摩擦下一年远期公平价格多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">(100) × 1.05 ≈ 105 元</div></details><div class=\"muted small\">所属知识点 · 远期与期货定价</div>",
   "checks": [
    "U44-CP-05"
   ]
  },
  {
   "id": "U44-L06",
   "title": "基差",
   "minutes": 4,
   "html": "<div class=\"def\"><b>basis</b><br>The basis narrowed near delivery.</div><p>现货价格与期货价格的差，本课采用现货减期货。</p><p>货物等级、地点或时间不匹配时，差额变化会使套保后的净成本仍然波动。</p><h3>想一想</h3><p>现货和远期的套利关系如何理解？</p><details class=\"card\"><summary>对照推理过程</summary><p>忽略税费和限制时，今天买入并持有到交付，与到期取得相同标的应有一致的净成本；融资、存储和持有收入都会改变比较。</p></details><details class=\"card\"><summary>回忆上一节 · 持有成本</summary><p>到未来交付日持续持有标的的融资和储存等成本，扣除期间收益。无收益资产在简单单期假设下远期价为现价乘资金增长倍数。</p></details><div class=\"muted small\">所属知识点 · 远期与期货定价</div>",
   "checks": [
    "U44-CP-06"
   ]
  },
  {
   "id": "U44-L07",
   "title": "每日结算",
   "minutes": 4,
   "html": "<div class=\"def\"><b>daily settlement</b><br>Daily settlement creates interim cash flows.</div><p>根据结算价格逐日划转盈亏的安排。</p><p>经济上另一端的实物价值可能上升，但尚未变现时无法直接支付当天的现金要求。</p><h3>模拟案例 · 验证假设</h3><details class=\"card\"><summary>回看前面的推演</summary><p>企业三个月后采购100单位原料。模拟一份与现货完全对应的合约，锁定每单位100元，暂忽略基差、利息和费用。</p><p>若期间价格从100下跌到85，采购端未来可少付1500元，但衍生合约可能先出现1500元现金结算压力。</p></details><p>即使到交货日两边合并后总成本仍约为1万元，企业也必须先能支付中间现金要求。</p><details class=\"card\"><summary>回忆上一节 · 基差</summary><p>现货价格与期货价格的差，本课采用现货减期货。货物等级、地点或时间不匹配时，差额变化会使套保后的净成本仍然波动。</p></details><div class=\"muted small\">所属知识点 · 远期与期货定价</div>",
   "checks": [
    "U44-CP-07"
   ]
  },
  {
   "id": "U44-L08",
   "title": "利率互换",
   "minutes": 5,
   "html": "<div class=\"def\"><b>interest rate swap</b><br>An interest rate swap changes payment exposure.</div><p>同一币种下按约定本金交换两套利息现金流，常见为固定对浮动。</p><p>比较每期收付前要对齐计息天数、重置日和参考利率。</p><h3>想一想</h3><p>利率互换第一次付款如何核算？</p><details class=\"card\"><summary>对照推理过程</summary><p>名义本金1000万元，固定与浮动年利率差1个百分点，计息期按半年简化，则净利息差约5万元。真实合同需按日数约定和重置日计算。</p></details><h3>动手算 · 教学模拟</h3><p>某一年互换收固定4%、付浮动3%，名义本金1000万元，全年净收款多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">10 × (4-(3)) ≈ 10 万元</div></details><div class=\"muted small\">所属知识点 · 互换</div>",
   "checks": [
    "U44-CP-08"
   ]
  },
  {
   "id": "U44-L09",
   "title": "货币互换",
   "minutes": 4,
   "html": "<div class=\"def\"><b>currency swap</b><br>A currency swap involves two currencies.</div><p>在两种币种之间按约定交换资金及相关利息现金流的安排。</p><p>与单币种互换相比，还需明确期初和期末是否交换本金。</p><details class=\"card\"><summary>回忆上一节 · 利率互换</summary><p>同一币种下按约定本金交换两套利息现金流，常见为固定对浮动。比较每期收付前要对齐计息天数、重置日和参考利率。</p></details><div class=\"muted small\">所属知识点 · 互换</div>",
   "checks": [
    "U44-CP-09"
   ]
  },
  {
   "id": "U44-L10",
   "title": "对手方风险",
   "minutes": 5,
   "html": "<div class=\"def\"><b>counterparty risk</b><br>Collateral reduces counterparty risk.</div><p>合同对方不能履约而使正价值难以收回的可能。</p><p>测算需要关注重置成本、净额结算和担保品，而非简单采用全部名义本金。</p><h3>模拟案例 · 形成判断</h3><details class=\"card\"><summary>回看前面的推演</summary><p>企业三个月后采购100单位原料。模拟一份与现货完全对应的合约，锁定每单位100元，暂忽略基差、利息和费用。</p><p>若期间价格从100下跌到85，采购端未来可少付1500元，但衍生合约可能先出现1500元现金结算压力。</p><p>即使到交货日两边合并后总成本仍约为1万元，企业也必须先能支付中间现金要求。</p></details><p>把采购、保证金和融资放在同一条时间轴。再把品级和交货日改为不一致，观察基差怎样留下风险。</p><h3>回到开场问题</h3><p>一家用油企业签了价格合约后仍需临时融资。即使最终采购价格风险被抵消，为什么中途还可能缺现金？</p><div class=\"tip\">逐日结算与真实采购付款日期不同。</div><p>复盘时排除两种误读：① 所有衍生合同只在到期结算；② 名义金额就是合约当前价值。用本节笔记记录你的判断依据。</p><div class=\"muted small\">所属知识点 · 互换</div>",
   "checks": [
    "U44-CP-10"
   ]
  }
 ],
 "questions": [
  {
   "id": "U44-CP-01",
   "type": "mc",
   "lesson": "U44-L01",
   "kp": "DR-1",
   "diff": 1,
   "stem": "哪一项最能解释 derivative（衍生合约）？",
   "options": [
    "合约价值随约定标的价格、利率或指数等变化",
    "在交易所交易的标准化合约，通常有保证金和每日结算安排",
    "用来计算合约收付款的参照规模"
   ],
   "answer": 0,
   "explain": "合约价值随约定标的价格、利率或指数等变化。分析燃料采购预算时，先画出原业务风险，再检查合约现金流能否在同一期间抵消。",
   "check": true
  },
  {
   "id": "U44-CP-02",
   "type": "mc",
   "lesson": "U44-L02",
   "kp": "DR-1",
   "diff": 1,
   "stem": "哪一项最能解释 forward contract（远期合约）？",
   "options": [
    "双方约定未来日期以约定价格交换标的或结算差额",
    "同一币种下按约定本金交换两套利息现金流，常见为固定对浮动",
    "合同对方不能履约而使正价值难以收回的可能"
   ],
   "answer": 0,
   "explain": "双方约定未来日期以约定价格交换标的或结算差额。期初公平价格可使合约价值接近零，但后续市场变化会产生正负价值。",
   "check": true
  },
  {
   "id": "U44-CP-03",
   "type": "mc",
   "lesson": "U44-L03",
   "kp": "DR-1",
   "diff": 1,
   "stem": "哪一项最能解释 futures contract（期货合约）？",
   "options": [
    "在交易所交易的标准化合约，通常有保证金和每日结算安排",
    "双方约定未来日期以约定价格交换标的或结算差额",
    "根据结算价格逐日划转盈亏的安排"
   ],
   "answer": 0,
   "explain": "在交易所交易的标准化合约，通常有保证金和每日结算安排。即使远期经济风险相似，实际收付时间仍可能明显不同。",
   "check": true
  },
  {
   "id": "U44-CP-04",
   "type": "mc",
   "lesson": "U44-L04",
   "kp": "DR-1",
   "diff": 1,
   "stem": "哪一项最能解释 notional amount（名义本金）？",
   "options": [
    "在交易所交易的标准化合约，通常有保证金和每日结算安排",
    "用来计算合约收付款的参照规模",
    "双方约定未来日期以约定价格交换标的或结算差额"
   ],
   "answer": 1,
   "explain": "用来计算合约收付款的参照规模。在普通同币种利率互换中，双方通常只交换利息差额，不转移整笔参照本金。",
   "check": true
  },
  {
   "id": "U44-CP-05",
   "type": "mc",
   "lesson": "U44-L05",
   "kp": "DR-2",
   "diff": 1,
   "stem": "哪一项最能解释 cost of carry（持有成本）？",
   "options": [
    "现货价格与期货价格的差，本课采用现货减期货",
    "到未来交付日持续持有标的的融资和储存等成本，扣除期间收益",
    "双方约定未来日期以约定价格交换标的或结算差额"
   ],
   "answer": 1,
   "explain": "到未来交付日持续持有标的的融资和储存等成本，扣除期间收益。无收益资产在简单单期假设下远期价为现价乘资金增长倍数。",
   "check": true
  },
  {
   "id": "U44-CP-06",
   "type": "mc",
   "lesson": "U44-L06",
   "kp": "DR-2",
   "diff": 1,
   "stem": "哪一项最能解释 basis（基差）？",
   "options": [
    "现货价格与期货价格的差，本课采用现货减期货",
    "合约价值随约定标的价格、利率或指数等变化",
    "到未来交付日持续持有标的的融资和储存等成本，扣除期间收益"
   ],
   "answer": 0,
   "explain": "现货价格与期货价格的差，本课采用现货减期货。货物等级、地点或时间不匹配时，差额变化会使套保后的净成本仍然波动。",
   "check": true
  },
  {
   "id": "U44-CP-07",
   "type": "mc",
   "lesson": "U44-L07",
   "kp": "DR-2",
   "diff": 1,
   "stem": "哪一项最能解释 daily settlement（每日结算）？",
   "options": [
    "在两种币种之间按约定交换资金及相关利息现金流的安排",
    "根据结算价格逐日划转盈亏的安排",
    "双方约定未来日期以约定价格交换标的或结算差额"
   ],
   "answer": 1,
   "explain": "根据结算价格逐日划转盈亏的安排。经济上另一端的实物价值可能上升，但尚未变现时无法直接支付当天的现金要求。",
   "check": true
  },
  {
   "id": "U44-CP-08",
   "type": "mc",
   "lesson": "U44-L08",
   "kp": "DR-3",
   "diff": 1,
   "stem": "哪一项最能解释 interest rate swap（利率互换）？",
   "options": [
    "在交易所交易的标准化合约，通常有保证金和每日结算安排",
    "同一币种下按约定本金交换两套利息现金流，常见为固定对浮动",
    "用来计算合约收付款的参照规模"
   ],
   "answer": 1,
   "explain": "同一币种下按约定本金交换两套利息现金流，常见为固定对浮动。比较每期收付前要对齐计息天数、重置日和参考利率。",
   "check": true
  },
  {
   "id": "U44-CP-09",
   "type": "mc",
   "lesson": "U44-L09",
   "kp": "DR-3",
   "diff": 1,
   "stem": "哪一项最能解释 currency swap（货币互换）？",
   "options": [
    "在两种币种之间按约定交换资金及相关利息现金流的安排",
    "合约价值随约定标的价格、利率或指数等变化",
    "合同对方不能履约而使正价值难以收回的可能"
   ],
   "answer": 0,
   "explain": "在两种币种之间按约定交换资金及相关利息现金流的安排。与单币种互换相比，还需明确期初和期末是否交换本金。",
   "check": true
  },
  {
   "id": "U44-CP-10",
   "type": "mc",
   "lesson": "U44-L10",
   "kp": "DR-3",
   "diff": 1,
   "stem": "哪一项最能解释 counterparty risk（对手方风险）？",
   "options": [
    "合同对方不能履约而使正价值难以收回的可能",
    "现货价格与期货价格的差，本课采用现货减期货",
    "合约价值随约定标的价格、利率或指数等变化"
   ],
   "answer": 0,
   "explain": "合同对方不能履约而使正价值难以收回的可能。测算需要关注重置成本、净额结算和担保品，而非简单采用全部名义本金。",
   "check": true
  },
  {
   "id": "U44-MC-01",
   "type": "mc",
   "lesson": "U44-L01",
   "kp": "DR-1",
   "diff": 2,
   "stem": "分析燃料采购预算时，先画出原业务风险，再检查合约现金流能否在同一期间抵消。<br>这段话对应哪个概念？",
   "options": [
    "名义本金",
    "货币互换",
    "衍生合约"
   ],
   "answer": 2,
   "explain": "<b>衍生合约</b>。分析燃料采购预算时，先画出原业务风险，再检查合约现金流能否在同一期间抵消。<br>衍生合约：合约价值随约定标的价格、利率或指数等变化。<br>名义本金：用来计算合约收付款的参照规模。<br>货币互换：在两种币种之间按约定交换资金及相关利息现金流的安排。"
  },
  {
   "id": "U44-MC-02",
   "type": "mc",
   "lesson": "U44-L02",
   "kp": "DR-1",
   "diff": 2,
   "stem": "期初公平价格可使合约价值接近零，但后续市场变化会产生正负价值。<br>这段话对应哪个概念？",
   "options": [
    "货币互换",
    "远期合约",
    "每日结算"
   ],
   "answer": 1,
   "explain": "<b>远期合约</b>。期初公平价格可使合约价值接近零，但后续市场变化会产生正负价值。<br>远期合约：双方约定未来日期以约定价格交换标的或结算差额。<br>每日结算：根据结算价格逐日划转盈亏的安排。<br>货币互换：在两种币种之间按约定交换资金及相关利息现金流的安排。"
  },
  {
   "id": "U44-MC-03",
   "type": "mc",
   "lesson": "U44-L03",
   "kp": "DR-1",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>A futures contract uses standardized terms.</i><br>其中的核心术语指什么？",
   "options": [
    "基差",
    "期货合约",
    "名义本金"
   ],
   "answer": 1,
   "explain": "<b>期货合约</b>。即使远期经济风险相似，实际收付时间仍可能明显不同。<br>期货合约：在交易所交易的标准化合约，通常有保证金和每日结算安排。<br>名义本金：用来计算合约收付款的参照规模。<br>基差：现货价格与期货价格的差，本课采用现货减期货。"
  },
  {
   "id": "U44-MC-04",
   "type": "mc",
   "lesson": "U44-L04",
   "kp": "DR-1",
   "diff": 2,
   "stem": "在普通同币种利率互换中，双方通常只交换利息差额，不转移整笔参照本金。<br>这段话对应哪个概念？",
   "options": [
    "名义本金",
    "基差",
    "衍生合约"
   ],
   "answer": 0,
   "explain": "<b>名义本金</b>。在普通同币种利率互换中，双方通常只交换利息差额，不转移整笔参照本金。<br>衍生合约：合约价值随约定标的价格、利率或指数等变化。<br>名义本金：用来计算合约收付款的参照规模。<br>基差：现货价格与期货价格的差，本课采用现货减期货。"
  },
  {
   "id": "U44-MC-05",
   "type": "mc",
   "lesson": "U44-L05",
   "kp": "DR-2",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Net cost of holding an asset until delivery.",
   "options": [
    "forward contract",
    "cost of carry",
    "interest rate swap"
   ],
   "answer": 1,
   "explain": "<b>持有成本</b>。无收益资产在简单单期假设下远期价为现价乘资金增长倍数。<br>远期合约：双方约定未来日期以约定价格交换标的或结算差额。<br>持有成本：到未来交付日持续持有标的的融资和储存等成本，扣除期间收益。<br>利率互换：同一币种下按约定本金交换两套利息现金流，常见为固定对浮动。"
  },
  {
   "id": "U44-MC-06",
   "type": "mc",
   "lesson": "U44-L06",
   "kp": "DR-2",
   "diff": 2,
   "stem": "货物等级、地点或时间不匹配时，差额变化会使套保后的净成本仍然波动。<br>这段话对应哪个概念？",
   "options": [
    "远期合约",
    "名义本金",
    "基差"
   ],
   "answer": 2,
   "explain": "<b>基差</b>。货物等级、地点或时间不匹配时，差额变化会使套保后的净成本仍然波动。<br>远期合约：双方约定未来日期以约定价格交换标的或结算差额。<br>名义本金：用来计算合约收付款的参照规模。<br>基差：现货价格与期货价格的差，本课采用现货减期货。"
  },
  {
   "id": "U44-MC-07",
   "type": "mc",
   "lesson": "U44-L07",
   "kp": "DR-2",
   "diff": 2,
   "stem": "经济上另一端的实物价值可能上升，但尚未变现时无法直接支付当天的现金要求。<br>这段话对应哪个概念？",
   "options": [
    "利率互换",
    "衍生合约",
    "每日结算"
   ],
   "answer": 2,
   "explain": "<b>每日结算</b>。经济上另一端的实物价值可能上升，但尚未变现时无法直接支付当天的现金要求。<br>衍生合约：合约价值随约定标的价格、利率或指数等变化。<br>每日结算：根据结算价格逐日划转盈亏的安排。<br>利率互换：同一币种下按约定本金交换两套利息现金流，常见为固定对浮动。"
  },
  {
   "id": "U44-MC-08",
   "type": "mc",
   "lesson": "U44-L08",
   "kp": "DR-3",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>An interest rate swap changes payment exposure.</i><br>其中的核心术语指什么？",
   "options": [
    "利率互换",
    "远期合约",
    "期货合约"
   ],
   "answer": 0,
   "explain": "<b>利率互换</b>。比较每期收付前要对齐计息天数、重置日和参考利率。<br>远期合约：双方约定未来日期以约定价格交换标的或结算差额。<br>期货合约：在交易所交易的标准化合约，通常有保证金和每日结算安排。<br>利率互换：同一币种下按约定本金交换两套利息现金流，常见为固定对浮动。"
  },
  {
   "id": "U44-MC-09",
   "type": "mc",
   "lesson": "U44-L09",
   "kp": "DR-3",
   "diff": 2,
   "stem": "与单币种互换相比，还需明确期初和期末是否交换本金。<br>这段话对应哪个概念？",
   "options": [
    "远期合约",
    "持有成本",
    "货币互换"
   ],
   "answer": 2,
   "explain": "<b>货币互换</b>。与单币种互换相比，还需明确期初和期末是否交换本金。<br>远期合约：双方约定未来日期以约定价格交换标的或结算差额。<br>持有成本：到未来交付日持续持有标的的融资和储存等成本，扣除期间收益。<br>货币互换：在两种币种之间按约定交换资金及相关利息现金流的安排。"
  },
  {
   "id": "U44-MC-10",
   "type": "mc",
   "lesson": "U44-L10",
   "kp": "DR-3",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Loss exposure from contractual nonperformance.",
   "options": [
    "counterparty risk",
    "daily settlement",
    "derivative"
   ],
   "answer": 0,
   "explain": "<b>对手方风险</b>。测算需要关注重置成本、净额结算和担保品，而非简单采用全部名义本金。<br>衍生合约：合约价值随约定标的价格、利率或指数等变化。<br>每日结算：根据结算价格逐日划转盈亏的安排。<br>对手方风险：合同对方不能履约而使正价值难以收回的可能。"
  },
  {
   "id": "U44-CS-01",
   "type": "mc",
   "lesson": "U44-L10",
   "kp": "DR-3",
   "diff": 3,
   "stem": "对本案例「衍生品基础：远期、期货与互换」，最合理的判断是什么？",
   "options": [
    "逐日结算与真实采购付款日期不同",
    "所有衍生合同只在到期结算",
    "名义金额就是合约当前价值"
   ],
   "answer": 0,
   "explain": "逐日结算与真实采购付款日期不同。合约价值随约定标的价格、利率或指数等变化。分析燃料采购预算时，先画出原业务风险，再检查合约现金流能否在同一期间抵消。",
   "caseId": "main"
  },
  {
   "id": "U44-CS-02",
   "type": "mc",
   "lesson": "U44-L05",
   "kp": "DR-2",
   "diff": 2,
   "stem": "无收入和储存费的资产现价100元，一年融资利率5%，无摩擦下一年远期公平价格多少？",
   "options": [
    "147元",
    "105元",
    "126元"
   ],
   "answer": 1,
   "explain": "(100) × 1.05 ≈ 105 元",
   "caseId": "main"
  },
  {
   "id": "U44-NUM-01",
   "kp": "DR-2",
   "type": "num",
   "lesson": "U44-L05",
   "stem": "无收入和储存费的资产现价120元，一年融资利率5%，无摩擦下一年远期公平价格多少？ 输入数值，保留两位小数。",
   "answer": 126.0,
   "tol": 0.00501,
   "unit": "元",
   "explain": "(120) × 1.05 ≈ 126 元",
   "diff": 2
  },
  {
   "id": "U44-CS-03",
   "type": "mc",
   "lesson": "U44-L08",
   "kp": "DR-3",
   "diff": 2,
   "stem": "某一年互换收固定4%、付浮动3%，名义本金1000万元，全年净收款多少？",
   "options": [
    "12万元",
    "8万元",
    "10万元"
   ],
   "answer": 2,
   "explain": "10 × (4-(3)) ≈ 10 万元",
   "caseId": "main"
  },
  {
   "id": "U44-NUM-02",
   "kp": "DR-3",
   "type": "num",
   "lesson": "U44-L08",
   "stem": "某一年互换收固定4%、付浮动5%，名义本金1000万元，全年净收款多少？ 输入数值，保留两位小数。",
   "answer": -10.0,
   "tol": 0.00501,
   "unit": "万元",
   "explain": "10 × (4-(5)) ≈ -10 万元",
   "diff": 2
  },
  {
   "id": "U44-OPEN-01",
   "type": "open",
   "kp": "DR-3",
   "lesson": "U44-L10",
   "diff": 3,
   "stem": "一家用油企业签了价格合约后仍需临时融资。即使最终采购价格风险被抵消，为什么中途还可能缺现金？请用两条证据回应「所有衍生合同只在到期结算」，并指出还需要哪些数据。",
   "reference": "逐日结算与真实采购付款日期不同。<br>企业三个月后采购100单位原料。模拟一份与现货完全对应的合约，锁定每单位100元，暂忽略基差、利息和费用。<br>若期间价格从100下跌到85，采购端未来可少付1500元，但衍生合约可能先出现1500元现金结算压力。<br>即使到交货日两边合并后总成本仍约为1万元，企业也必须先能支付中间现金要求。<br>把采购、保证金和融资放在同一条时间轴。再把品级和交货日改为不一致，观察基差怎样留下风险。<br>可交付成果：★ 远期/期货定价 + 逐日盯市保证金模拟"
  }
 ],
 "cards": [
  {
   "id": "U44-C-01",
   "lesson": "U44-L01",
   "front": "分析燃料采购预算时，先画出原业务风险，再检查合约现金流能否在同一期间抵消。<br>这里最相关的概念是什么？",
   "back": "<b>衍生合约</b> · derivative /dɝˈɪvətɪv/<br>合约价值随约定标的价格、利率或指数等变化。"
  },
  {
   "id": "U44-C-02",
   "lesson": "U44-L02",
   "front": "期初公平价格可使合约价值接近零，但后续市场变化会产生正负价值。<br>这里最相关的概念是什么？",
   "back": "<b>远期合约</b> · forward contract /ˈfɔɹwɝd ˈkɑnˌtɹækt/<br>双方约定未来日期以约定价格交换标的或结算差额。"
  },
  {
   "id": "U44-C-03",
   "lesson": "U44-L03",
   "front": "即使远期经济风险相似，实际收付时间仍可能明显不同。<br>这里最相关的概念是什么？",
   "back": "<b>期货合约</b> · futures contract /ˈfjutʃɝz ˈkɑnˌtɹækt/<br>在交易所交易的标准化合约，通常有保证金和每日结算安排。"
  },
  {
   "id": "U44-C-04",
   "lesson": "U44-L04",
   "front": "在普通同币种利率互换中，双方通常只交换利息差额，不转移整笔参照本金。<br>这里最相关的概念是什么？",
   "back": "<b>名义本金</b> · notional amount /ˈnoʊʃənəl əˈmaʊnt/<br>用来计算合约收付款的参照规模。"
  },
  {
   "id": "U44-C-05",
   "lesson": "U44-L05",
   "front": "无收益资产在简单单期假设下远期价为现价乘资金增长倍数。<br>这里最相关的概念是什么？",
   "back": "<b>持有成本</b> · cost of carry /ˈkɑst əv ˈkæɹi/<br>到未来交付日持续持有标的的融资和储存等成本，扣除期间收益。"
  },
  {
   "id": "U44-C-06",
   "lesson": "U44-L06",
   "front": "货物等级、地点或时间不匹配时，差额变化会使套保后的净成本仍然波动。<br>这里最相关的概念是什么？",
   "back": "<b>基差</b> · basis /ˈbeɪsəs/<br>现货价格与期货价格的差，本课采用现货减期货。"
  },
  {
   "id": "U44-C-07",
   "lesson": "U44-L07",
   "front": "经济上另一端的实物价值可能上升，但尚未变现时无法直接支付当天的现金要求。<br>这里最相关的概念是什么？",
   "back": "<b>每日结算</b> · daily settlement /ˈdeɪli ˈsɛtəlmənt/<br>根据结算价格逐日划转盈亏的安排。"
  },
  {
   "id": "U44-C-08",
   "lesson": "U44-L08",
   "front": "比较每期收付前要对齐计息天数、重置日和参考利率。<br>这里最相关的概念是什么？",
   "back": "<b>利率互换</b> · interest rate swap /ˈɪntɹəst ˈɹeɪt ˈswɑp/<br>同一币种下按约定本金交换两套利息现金流，常见为固定对浮动。"
  },
  {
   "id": "U44-C-09",
   "lesson": "U44-L09",
   "front": "与单币种互换相比，还需明确期初和期末是否交换本金。<br>这里最相关的概念是什么？",
   "back": "<b>货币互换</b> · currency swap /ˈkɝənsi ˈswɑp/<br>在两种币种之间按约定交换资金及相关利息现金流的安排。"
  },
  {
   "id": "U44-C-10",
   "lesson": "U44-L10",
   "front": "测算需要关注重置成本、净额结算和担保品，而非简单采用全部名义本金。<br>这里最相关的概念是什么？",
   "back": "<b>对手方风险</b> · counterparty risk /ˈkaʊntɝˌpɑɹti ɹɪsk/<br>合同对方不能履约而使正价值难以收回的可能。"
  }
 ],
 "terms": [
  {
   "id": "T-U44-01",
   "kp": "DR-1",
   "lesson": "U44-L01",
   "zh": "衍生合约",
   "en": "derivative",
   "ipa": "/dɝˈɪvətɪv/",
   "def_zh": "合约价值随约定标的价格、利率或指数等变化。分析燃料采购预算时，先画出原业务风险，再检查合约现金流能否在同一期间抵消。",
   "def_en": "Contract linked to an underlying variable.",
   "ex": "A derivative references an underlying variable."
  },
  {
   "id": "T-U44-02",
   "kp": "DR-1",
   "lesson": "U44-L02",
   "zh": "远期合约",
   "en": "forward contract",
   "ipa": "/ˈfɔɹwɝd ˈkɑnˌtɹækt/",
   "def_zh": "双方约定未来日期以约定价格交换标的或结算差额。期初公平价格可使合约价值接近零，但后续市场变化会产生正负价值。",
   "def_en": "Agreement for future exchange at specified terms.",
   "ex": "A forward contract fixes a future exchange price."
  },
  {
   "id": "T-U44-03",
   "kp": "DR-1",
   "lesson": "U44-L03",
   "zh": "期货合约",
   "en": "futures contract",
   "ipa": "/ˈfjutʃɝz ˈkɑnˌtɹækt/",
   "def_zh": "在交易所交易的标准化合约，通常有保证金和每日结算安排。即使远期经济风险相似，实际收付时间仍可能明显不同。",
   "def_en": "Standardized exchange traded future commitment.",
   "ex": "A futures contract uses standardized terms."
  },
  {
   "id": "T-U44-04",
   "kp": "DR-1",
   "lesson": "U44-L04",
   "zh": "名义本金",
   "en": "notional amount",
   "ipa": "/ˈnoʊʃənəl əˈmaʊnt/",
   "def_zh": "用来计算合约收付款的参照规模。在普通同币种利率互换中，双方通常只交换利息差额，不转移整笔参照本金。",
   "def_en": "Reference amount for contractual calculations.",
   "ex": "The notional amount scales interest payments."
  },
  {
   "id": "T-U44-05",
   "kp": "DR-2",
   "lesson": "U44-L05",
   "zh": "持有成本",
   "en": "cost of carry",
   "ipa": "/ˈkɑst əv ˈkæɹi/",
   "def_zh": "到未来交付日持续持有标的的融资和储存等成本，扣除期间收益。无收益资产在简单单期假设下远期价为现价乘资金增长倍数。",
   "def_en": "Net cost of holding an asset until delivery.",
   "ex": "Storage adds to the cost of carry."
  },
  {
   "id": "T-U44-06",
   "kp": "DR-2",
   "lesson": "U44-L06",
   "zh": "基差",
   "en": "basis",
   "ipa": "/ˈbeɪsəs/",
   "def_zh": "现货价格与期货价格的差，本课采用现货减期货。货物等级、地点或时间不匹配时，差额变化会使套保后的净成本仍然波动。",
   "def_en": "Spot price less futures price under this convention.",
   "ex": "The basis narrowed near delivery."
  },
  {
   "id": "T-U44-07",
   "kp": "DR-2",
   "lesson": "U44-L07",
   "zh": "每日结算",
   "en": "daily settlement",
   "ipa": "/ˈdeɪli ˈsɛtəlmənt/",
   "def_zh": "根据结算价格逐日划转盈亏的安排。经济上另一端的实物价值可能上升，但尚未变现时无法直接支付当天的现金要求。",
   "def_en": "Regular realization of contract gains and losses.",
   "ex": "Daily settlement creates interim cash flows."
  },
  {
   "id": "T-U44-08",
   "kp": "DR-3",
   "lesson": "U44-L08",
   "zh": "利率互换",
   "en": "interest rate swap",
   "ipa": "/ˈɪntɹəst ˈɹeɪt ˈswɑp/",
   "def_zh": "同一币种下按约定本金交换两套利息现金流，常见为固定对浮动。比较每期收付前要对齐计息天数、重置日和参考利率。",
   "def_en": "Exchange of interest payment streams.",
   "ex": "An interest rate swap changes payment exposure."
  },
  {
   "id": "T-U44-09",
   "kp": "DR-3",
   "lesson": "U44-L09",
   "zh": "货币互换",
   "en": "currency swap",
   "ipa": "/ˈkɝənsi ˈswɑp/",
   "def_zh": "在两种币种之间按约定交换资金及相关利息现金流的安排。与单币种互换相比，还需明确期初和期末是否交换本金。",
   "def_en": "Exchange of cash flows in different currencies.",
   "ex": "A currency swap involves two currencies."
  },
  {
   "id": "T-U44-10",
   "kp": "DR-3",
   "lesson": "U44-L10",
   "zh": "对手方风险",
   "en": "counterparty risk",
   "ipa": "/ˈkaʊntɝˌpɑɹti ɹɪsk/",
   "def_zh": "合同对方不能履约而使正价值难以收回的可能。测算需要关注重置成本、净额结算和担保品，而非简单采用全部名义本金。",
   "def_en": "Loss exposure from contractual nonperformance.",
   "ex": "Collateral reduces counterparty risk."
  }
 ],
 "cases": {
  "main": "一家用油企业签了价格合约后仍需临时融资。即使最终采购价格风险被抵消，为什么中途还可能缺现金？<br>以下为教学模拟，按各题独立给定的数据作答。"
 },
 "summary": "<h1>衍生品基础：远期、期货与互换</h1><p>一家用油企业签了价格合约后仍需临时融资。即使最终采购价格风险被抵消，为什么中途还可能缺现金？</p><div class=\"tip\">逐日结算与真实采购付款日期不同。</div><p><b>衍生合约</b>　合约价值随约定标的价格、利率或指数等变化。</p><p><b>远期合约</b>　双方约定未来日期以约定价格交换标的或结算差额。</p><p><b>期货合约</b>　在交易所交易的标准化合约，通常有保证金和每日结算安排。</p><p><b>名义本金</b>　用来计算合约收付款的参照规模。</p><p><b>持有成本</b>　到未来交付日持续持有标的的融资和储存等成本，扣除期间收益。</p><p><b>基差</b>　现货价格与期货价格的差，本课采用现货减期货。</p><p><b>每日结算</b>　根据结算价格逐日划转盈亏的安排。</p><p><b>利率互换</b>　同一币种下按约定本金交换两套利息现金流，常见为固定对浮动。</p><p><b>货币互换</b>　在两种币种之间按约定交换资金及相关利息现金流的安排。</p><p><b>对手方风险</b>　合同对方不能履约而使正价值难以收回的可能。</p><p>无收入和储存费的资产现价100元，一年融资利率5%，无摩擦下一年远期公平价格多少？</p><div class=\"formula\">(100) × 1.05 ≈ 105 元</div><p>某一年互换收固定4%、付浮动3%，名义本金1000万元，全年净收款多少？</p><div class=\"formula\">10 × (4-(3)) ≈ 10 万元</div><h3>案例复盘 · 教学模拟</h3><p>企业三个月后采购100单位原料。模拟一份与现货完全对应的合约，锁定每单位100元，暂忽略基差、利息和费用。</p><p>若期间价格从100下跌到85，采购端未来可少付1500元，但衍生合约可能先出现1500元现金结算压力。</p><p>即使到交货日两边合并后总成本仍约为1万元，企业也必须先能支付中间现金要求。</p><p>把采购、保证金和融资放在同一条时间轴。再把品级和交货日改为不一致，观察基差怎样留下风险。</p>",
 "weekend": {
  "minutes": 90,
  "html": "<h3>★ 远期/期货定价 + 逐日盯市保证金模拟</h3><p>先用以下模拟数据做两个独立的单元测试，再接入真实材料。公式中 x 代表题目变化的参数，** 表示乘方。</p><p>无收入和储存费的资产现价100元，一年融资利率5%，无摩擦下一年远期公平价格多少？</p><pre>x*1.05</pre><p>(100) × 1.05 ≈ 105 元</p><details><summary>无收入和储存费的资产现价120元，一年融资利率5%，无摩擦下一年远期公平价格多少？</summary>(120) × 1.05 ≈ 126 元</details><p>某一年互换收固定4%、付浮动3%，名义本金1000万元，全年净收款多少？</p><pre>10*(4-x)</pre><p>10 × (4-(3)) ≈ 10 万元</p><details><summary>某一年互换收固定4%、付浮动5%，名义本金1000万元，全年净收款多少？</summary>10 × (4-(5)) ≈ -10 万元</details><h3>研究记录</h3><p>一家用油企业签了价格合约后仍需临时融资。即使最终采购价格风险被抵消，为什么中途还可能缺现金？</p><p>列出原始数据、观察日期、计量单位和缺失项。改变一个假设，比较结论。将计算与解释分开保存，记录哪条证据会使你改变判断。</p>"
 },
 "sources": [
  [
   "About Settlements - CME Group",
   "https://www.cmegroup.com/trading/about-settlements.html"
  ]
 ],
 "refs": "链接供案例背景或方法延伸阅读。练习数据均为模拟，未代表实际成交或投资建议。"
};
