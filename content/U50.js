(window.FIN = window.FIN || {units:{}}).units.U50 = {
 "id": "U50",
 "title": "另类投资（二）：房地产、商品、基础设施、数字资产",
 "subtitle": "Real Estate & REITs · Commodities · Infrastructure · Digital Assets",
 "tagline": "案例推演与计算练习",
 "opening": "近月原油合约在2020年4月出现负价。若只看长期现货需求，会漏掉什么？",
 "points": [
  "AI-4",
  "AI-5",
  "AI-6",
  "AI-7"
 ],
 "lessons": [
  {
   "id": "U50-L01",
   "title": "物业经营净收入",
   "minutes": 5,
   "html": "<div class=\"def\"><b>net operating income</b><br>Vacancy lowered net operating income.</div><div class=\"hook\"><p>近月原油合约在2020年4月出现负价。若只看长期现货需求，会漏掉什么？</p></div><p>出租收入扣除空置损失与物业运营成本后的金额，通常在融资和折旧之前。</p><p>若维修被推迟，本年数字可能高估持续可用现金。</p><h3>动手算 · 教学模拟</h3><p>年租金120万元，空置损失10万元，运营费35万元，不计融资折旧，经营净收入多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">110-(35) ≈ 75 万元</div></details><div class=\"muted small\">所属知识点 · 房地产与 REITs</div>",
   "checks": [
    "U50-CP-01"
   ]
  },
  {
   "id": "U50-L02",
   "title": "资本化率",
   "minutes": 5,
   "html": "<div class=\"def\"><b>capitalization rate</b><br>A higher capitalization rate reduces indicated value.</div><p>稳定期经营净收入相对物业价值的比例。</p><p>年净收入60万元、比率6%时收益法估值1000万元，还应拿类似成交和重建成本交叉验证。</p><h3>模拟案例 · 阅读数据</h3><p>假设临近交割的一桶商品可按20元卖给下游，但临时运输和存储合计要支付25元，且无法无成本放弃交割。</p><h3>动手算 · 教学模拟</h3><p>稳定物业年经营净收入72万元，资本化率6%，简化收益法估值多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">(72) ÷ 0.06 ≈ 1200 万元</div></details><div class=\"muted small\">所属知识点 · 房地产与 REITs</div>",
   "checks": [
    "U50-CP-02"
   ]
  },
  {
   "id": "U50-L03",
   "title": "房地产投资信托",
   "minutes": 4,
   "html": "<div class=\"def\"><b>real estate investment trust</b><br>A real estate investment trust owns income assets.</div><p>通过证券化份额让投资者分享合资格资产运营结果的载体。</p><p>研究境内基础设施公募产品时，要核对底层项目、经营权期限和现金分派来源。</p><h3>想一想</h3><p>房地产估值怎样相互验证？</p><details class=\"card\"><summary>对照推理过程</summary><p>收益法看可持续租金，比较法调整同区位成交，成本法看重建成本扣损耗。若租约将集中到期，三种结果可能因对空置的假设而分化。</p></details><details class=\"card\"><summary>回忆上一节 · 资本化率</summary><p>稳定期经营净收入相对物业价值的比例。年净收入60万元、比率6%时收益法估值1000万元，还应拿类似成交和重建成本交叉验证。</p></details><div class=\"muted small\">所属知识点 · 房地产与 REITs</div>",
   "checks": [
    "U50-CP-03"
   ]
  },
  {
   "id": "U50-L04",
   "title": "营运资金收益",
   "minutes": 4,
   "html": "<div class=\"def\"><b>funds from operations</b><br>Funds from operations excludes selected property gains.</div><p>房地产信托分析中常对净利加回特定房地产折旧摊销并剔除相关处置收益。</p><p>进一步扣除维持性资本开支后更接近可持续分配能力，注意各产品定义。</p><details class=\"card\"><summary>回忆上一节 · 房地产投资信托</summary><p>通过证券化份额让投资者分享合资格资产运营结果的载体。研究境内基础设施公募产品时，要核对底层项目、经营权期限和现金分派来源。</p></details><div class=\"muted small\">所属知识点 · 房地产与 REITs</div>",
   "checks": [
    "U50-CP-04"
   ]
  },
  {
   "id": "U50-L05",
   "title": "远期升水",
   "minutes": 4,
   "html": "<div class=\"def\"><b>contango</b><br>Storage costs can contribute to contango.</div><p>较远到期合约价格高于近月的曲线状态。</p><p>在曲线形状稳定等条件下，持续换入更贵的远月合约可能拖累多头表现。</p><h3>模拟案例 · 拆解问题</h3><details class=\"card\"><summary>回看前面的推演</summary><p>假设临近交割的一桶商品可按20元卖给下游，但临时运输和存储合计要支付25元，且无法无成本放弃交割。</p></details><p>在这些假设下，承担接货义务的净经济价值为负5元。若远月交割能使用正常仓储，价格却可能仍为正。</p><details class=\"card\"><summary>回忆上一节 · 营运资金收益</summary><p>房地产信托分析中常对净利加回特定房地产折旧摊销并剔除相关处置收益。进一步扣除维持性资本开支后更接近可持续分配能力，注意各产品定义。</p></details><div class=\"muted small\">所属知识点 · 大宗商品</div>",
   "checks": [
    "U50-CP-05"
   ]
  },
  {
   "id": "U50-L06",
   "title": "远期贴水",
   "minutes": 4,
   "html": "<div class=\"def\"><b>backwardation</b><br>Scarcity can lead to backwardation.</div><p>较远到期合约报价低于近月的曲线状态。</p><p>近期实物短缺可能提高即时可用商品的价值，曲线形态仍会随库存改变。</p><h3>想一想</h3><p>商品收益和现货涨幅为什么会不同？</p><details class=\"card\"><summary>对照推理过程</summary><p>同时记录现货变化、展期收敛和抵押资金收益。若远月持续升水，现货上涨也可能被负展期影响部分抵消；通胀敏感性还取决于冲击来源。</p></details><details class=\"card\"><summary>回忆上一节 · 远期升水</summary><p>较远到期合约价格高于近月的曲线状态。在曲线形状稳定等条件下，持续换入更贵的远月合约可能拖累多头表现。</p></details><div class=\"muted small\">所属知识点 · 大宗商品</div>",
   "checks": [
    "U50-CP-06"
   ]
  },
  {
   "id": "U50-L07",
   "title": "展期收益",
   "minutes": 4,
   "html": "<div class=\"def\"><b>roll yield</b><br>Roll yield affects commodity index performance.</div><p>持有期货敞口时合约沿期限曲线变化产生的收益成分。</p><p>归因时分开现货变化、合约收敛与抵押资金利息，换月价差本身不等于当天损益。</p><h3>模拟案例 · 验证假设</h3><details class=\"card\"><summary>回看前面的推演</summary><p>假设临近交割的一桶商品可按20元卖给下游，但临时运输和存储合计要支付25元，且无法无成本放弃交割。</p><p>在这些假设下，承担接货义务的净经济价值为负5元。若远月交割能使用正常仓储，价格却可能仍为正。</p></details><p>因此不能把单一期限报价解释为所有实物和远月价值。对比基金持仓时先确认合约月份和换月日历。</p><details class=\"card\"><summary>回忆上一节 · 远期贴水</summary><p>较远到期合约报价低于近月的曲线状态。近期实物短缺可能提高即时可用商品的价值，曲线形态仍会随库存改变。</p></details><div class=\"muted small\">所属知识点 · 大宗商品</div>",
   "checks": [
    "U50-CP-07"
   ]
  },
  {
   "id": "U50-L08",
   "title": "特许经营权",
   "minutes": 4,
   "html": "<div class=\"def\"><b>concession</b><br>The concession expires after thirty years.</div><p>在约定期限与条件下运营公共设施并取得收入的权利。</p><p>收费公路估值要查流量、收费调整和到期移交，不能默认永久收取现金。</p><h3>想一想</h3><p>数字资产如何验证权利？</p><details class=\"card\"><summary>对照推理过程</summary><p>区分原生代币、以储备支持的代币和平台记账权益。分别核实托管、储备、兑付路径与所在地规则，链上转账记录不能代替负债审计。</p></details><details class=\"card\"><summary>回忆上一节 · 展期收益</summary><p>持有期货敞口时合约沿期限曲线变化产生的收益成分。归因时分开现货变化、合约收敛与抵押资金利息，换月价差本身不等于当天损益。</p></details><div class=\"muted small\">所属知识点 · 基础设施</div>",
   "checks": [
    "U50-CP-08"
   ]
  },
  {
   "id": "U50-L09",
   "title": "区块链",
   "minutes": 4,
   "html": "<div class=\"def\"><b>blockchain</b><br>A blockchain records transfers.</div><p>由参与节点按共识规则维护、以密码学方式关联记录的数据结构。</p><p>链上能验证转账不代表链下资产真实存在，还需审查发行与兑付安排。</p><details class=\"card\"><summary>回忆上一节 · 特许经营权</summary><p>在约定期限与条件下运营公共设施并取得收入的权利。收费公路估值要查流量、收费调整和到期移交，不能默认永久收取现金。</p></details><div class=\"muted small\">所属知识点 · 数字资产</div>",
   "checks": [
    "U50-CP-09"
   ]
  },
  {
   "id": "U50-L10",
   "title": "托管风险",
   "minutes": 5,
   "html": "<div class=\"def\"><b>custody risk</b><br>Asset segregation can reduce custody risk.</div><p>因保管资产的机构、账户控制或资产隔离失败而无法取回财产的可能。</p><p>数字资产平台显示余额不能单独证明足额储备和客户所有权。</p><h3>模拟案例 · 形成判断</h3><details class=\"card\"><summary>回看前面的推演</summary><p>假设临近交割的一桶商品可按20元卖给下游，但临时运输和存储合计要支付25元，且无法无成本放弃交割。</p><p>在这些假设下，承担接货义务的净经济价值为负5元。若远月交割能使用正常仓储，价格却可能仍为正。</p><p>因此不能把单一期限报价解释为所有实物和远月价值。对比基金持仓时先确认合约月份和换月日历。</p></details><p>迁移到其他另类资产：物业查运营净收入，基础设施看剩余经营期，数字资产核实托管与兑付，不共用一套估值指标。</p><h3>回到开场问题</h3><p>近月原油合约在2020年4月出现负价。若只看长期现货需求，会漏掉什么？</p><div class=\"tip\">临近交割时的存储容量与展期约束。</div><p>复盘时排除两种误读：① 所有期限原油价值同时归零；② 持有期货产品就必然复制现货收益。用本节笔记记录你的判断依据。</p><div class=\"muted small\">所属知识点 · 数字资产</div>",
   "checks": [
    "U50-CP-10"
   ]
  }
 ],
 "questions": [
  {
   "id": "U50-CP-01",
   "type": "mc",
   "lesson": "U50-L01",
   "kp": "AI-4",
   "diff": 1,
   "stem": "哪一项最能解释 net operating income（物业经营净收入）？",
   "options": [
    "持有期货敞口时合约沿期限曲线变化产生的收益成分",
    "房地产信托分析中常对净利加回特定房地产折旧摊销并剔除相关处置收益",
    "出租收入扣除空置损失与物业运营成本后的金额，通常在融资和折旧之前"
   ],
   "answer": 2,
   "explain": "出租收入扣除空置损失与物业运营成本后的金额，通常在融资和折旧之前。若维修被推迟，本年数字可能高估持续可用现金。",
   "check": true
  },
  {
   "id": "U50-CP-02",
   "type": "mc",
   "lesson": "U50-L02",
   "kp": "AI-4",
   "diff": 1,
   "stem": "哪一项最能解释 capitalization rate（资本化率）？",
   "options": [
    "持有期货敞口时合约沿期限曲线变化产生的收益成分",
    "较远到期合约价格高于近月的曲线状态",
    "稳定期经营净收入相对物业价值的比例"
   ],
   "answer": 2,
   "explain": "稳定期经营净收入相对物业价值的比例。年净收入60万元、比率6%时收益法估值1000万元，还应拿类似成交和重建成本交叉验证。",
   "check": true
  },
  {
   "id": "U50-CP-03",
   "type": "mc",
   "lesson": "U50-L03",
   "kp": "AI-4",
   "diff": 1,
   "stem": "哪一项最能解释 real estate investment trust（房地产投资信托）？",
   "options": [
    "持有期货敞口时合约沿期限曲线变化产生的收益成分",
    "通过证券化份额让投资者分享合资格资产运营结果的载体",
    "在约定期限与条件下运营公共设施并取得收入的权利"
   ],
   "answer": 1,
   "explain": "通过证券化份额让投资者分享合资格资产运营结果的载体。研究境内基础设施公募产品时，要核对底层项目、经营权期限和现金分派来源。",
   "check": true
  },
  {
   "id": "U50-CP-04",
   "type": "mc",
   "lesson": "U50-L04",
   "kp": "AI-4",
   "diff": 1,
   "stem": "哪一项最能解释 funds from operations（营运资金收益）？",
   "options": [
    "房地产信托分析中常对净利加回特定房地产折旧摊销并剔除相关处置收益",
    "稳定期经营净收入相对物业价值的比例",
    "持有期货敞口时合约沿期限曲线变化产生的收益成分"
   ],
   "answer": 0,
   "explain": "房地产信托分析中常对净利加回特定房地产折旧摊销并剔除相关处置收益。进一步扣除维持性资本开支后更接近可持续分配能力，注意各产品定义。",
   "check": true
  },
  {
   "id": "U50-CP-05",
   "type": "mc",
   "lesson": "U50-L05",
   "kp": "AI-5",
   "diff": 1,
   "stem": "哪一项最能解释 contango（远期升水）？",
   "options": [
    "较远到期合约价格高于近月的曲线状态",
    "房地产信托分析中常对净利加回特定房地产折旧摊销并剔除相关处置收益",
    "出租收入扣除空置损失与物业运营成本后的金额，通常在融资和折旧之前"
   ],
   "answer": 0,
   "explain": "较远到期合约价格高于近月的曲线状态。在曲线形状稳定等条件下，持续换入更贵的远月合约可能拖累多头表现。",
   "check": true
  },
  {
   "id": "U50-CP-06",
   "type": "mc",
   "lesson": "U50-L06",
   "kp": "AI-5",
   "diff": 1,
   "stem": "哪一项最能解释 backwardation（远期贴水）？",
   "options": [
    "稳定期经营净收入相对物业价值的比例",
    "在约定期限与条件下运营公共设施并取得收入的权利",
    "较远到期合约报价低于近月的曲线状态"
   ],
   "answer": 2,
   "explain": "较远到期合约报价低于近月的曲线状态。近期实物短缺可能提高即时可用商品的价值，曲线形态仍会随库存改变。",
   "check": true
  },
  {
   "id": "U50-CP-07",
   "type": "mc",
   "lesson": "U50-L07",
   "kp": "AI-5",
   "diff": 1,
   "stem": "哪一项最能解释 roll yield（展期收益）？",
   "options": [
    "由参与节点按共识规则维护、以密码学方式关联记录的数据结构",
    "较远到期合约价格高于近月的曲线状态",
    "持有期货敞口时合约沿期限曲线变化产生的收益成分"
   ],
   "answer": 2,
   "explain": "持有期货敞口时合约沿期限曲线变化产生的收益成分。归因时分开现货变化、合约收敛与抵押资金利息，换月价差本身不等于当天损益。",
   "check": true
  },
  {
   "id": "U50-CP-08",
   "type": "mc",
   "lesson": "U50-L08",
   "kp": "AI-6",
   "diff": 1,
   "stem": "哪一项最能解释 concession（特许经营权）？",
   "options": [
    "稳定期经营净收入相对物业价值的比例",
    "在约定期限与条件下运营公共设施并取得收入的权利",
    "房地产信托分析中常对净利加回特定房地产折旧摊销并剔除相关处置收益"
   ],
   "answer": 1,
   "explain": "在约定期限与条件下运营公共设施并取得收入的权利。收费公路估值要查流量、收费调整和到期移交，不能默认永久收取现金。",
   "check": true
  },
  {
   "id": "U50-CP-09",
   "type": "mc",
   "lesson": "U50-L09",
   "kp": "AI-7",
   "diff": 1,
   "stem": "哪一项最能解释 blockchain（区块链）？",
   "options": [
    "在约定期限与条件下运营公共设施并取得收入的权利",
    "由参与节点按共识规则维护、以密码学方式关联记录的数据结构",
    "因保管资产的机构、账户控制或资产隔离失败而无法取回财产的可能"
   ],
   "answer": 1,
   "explain": "由参与节点按共识规则维护、以密码学方式关联记录的数据结构。链上能验证转账不代表链下资产真实存在，还需审查发行与兑付安排。",
   "check": true
  },
  {
   "id": "U50-CP-10",
   "type": "mc",
   "lesson": "U50-L10",
   "kp": "AI-7",
   "diff": 1,
   "stem": "哪一项最能解释 custody risk（托管风险）？",
   "options": [
    "较远到期合约价格高于近月的曲线状态",
    "在约定期限与条件下运营公共设施并取得收入的权利",
    "因保管资产的机构、账户控制或资产隔离失败而无法取回财产的可能"
   ],
   "answer": 2,
   "explain": "因保管资产的机构、账户控制或资产隔离失败而无法取回财产的可能。数字资产平台显示余额不能单独证明足额储备和客户所有权。",
   "check": true
  },
  {
   "id": "U50-MC-01",
   "type": "mc",
   "lesson": "U50-L01",
   "kp": "AI-4",
   "diff": 2,
   "stem": "若维修被推迟，本年数字可能高估持续可用现金。<br>这段话对应哪个概念？",
   "options": [
    "物业经营净收入",
    "营运资金收益",
    "托管风险"
   ],
   "answer": 0,
   "explain": "<b>物业经营净收入</b>。若维修被推迟，本年数字可能高估持续可用现金。<br>物业经营净收入：出租收入扣除空置损失与物业运营成本后的金额，通常在融资和折旧之前。<br>营运资金收益：房地产信托分析中常对净利加回特定房地产折旧摊销并剔除相关处置收益。<br>托管风险：因保管资产的机构、账户控制或资产隔离失败而无法取回财产的可能。"
  },
  {
   "id": "U50-MC-02",
   "type": "mc",
   "lesson": "U50-L02",
   "kp": "AI-4",
   "diff": 2,
   "stem": "年净收入60万元、比率6%时收益法估值1000万元，还应拿类似成交和重建成本交叉验证。<br>这段话对应哪个概念？",
   "options": [
    "资本化率",
    "特许经营权",
    "物业经营净收入"
   ],
   "answer": 0,
   "explain": "<b>资本化率</b>。年净收入60万元、比率6%时收益法估值1000万元，还应拿类似成交和重建成本交叉验证。<br>物业经营净收入：出租收入扣除空置损失与物业运营成本后的金额，通常在融资和折旧之前。<br>资本化率：稳定期经营净收入相对物业价值的比例。<br>特许经营权：在约定期限与条件下运营公共设施并取得收入的权利。"
  },
  {
   "id": "U50-MC-03",
   "type": "mc",
   "lesson": "U50-L03",
   "kp": "AI-4",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>A real estate investment trust owns income assets.</i><br>其中的核心术语指什么？",
   "options": [
    "资本化率",
    "房地产投资信托",
    "营运资金收益"
   ],
   "answer": 1,
   "explain": "<b>房地产投资信托</b>。研究境内基础设施公募产品时，要核对底层项目、经营权期限和现金分派来源。<br>资本化率：稳定期经营净收入相对物业价值的比例。<br>房地产投资信托：通过证券化份额让投资者分享合资格资产运营结果的载体。<br>营运资金收益：房地产信托分析中常对净利加回特定房地产折旧摊销并剔除相关处置收益。"
  },
  {
   "id": "U50-MC-04",
   "type": "mc",
   "lesson": "U50-L04",
   "kp": "AI-4",
   "diff": 2,
   "stem": "进一步扣除维持性资本开支后更接近可持续分配能力，注意各产品定义。<br>这段话对应哪个概念？",
   "options": [
    "远期升水",
    "特许经营权",
    "营运资金收益"
   ],
   "answer": 2,
   "explain": "<b>营运资金收益</b>。进一步扣除维持性资本开支后更接近可持续分配能力，注意各产品定义。<br>营运资金收益：房地产信托分析中常对净利加回特定房地产折旧摊销并剔除相关处置收益。<br>远期升水：较远到期合约价格高于近月的曲线状态。<br>特许经营权：在约定期限与条件下运营公共设施并取得收入的权利。"
  },
  {
   "id": "U50-MC-05",
   "type": "mc",
   "lesson": "U50-L05",
   "kp": "AI-5",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Higher prices for later futures maturities.",
   "options": [
    "custody risk",
    "net operating income",
    "contango"
   ],
   "answer": 2,
   "explain": "<b>远期升水</b>。在曲线形状稳定等条件下，持续换入更贵的远月合约可能拖累多头表现。<br>物业经营净收入：出租收入扣除空置损失与物业运营成本后的金额，通常在融资和折旧之前。<br>远期升水：较远到期合约价格高于近月的曲线状态。<br>托管风险：因保管资产的机构、账户控制或资产隔离失败而无法取回财产的可能。"
  },
  {
   "id": "U50-MC-06",
   "type": "mc",
   "lesson": "U50-L06",
   "kp": "AI-5",
   "diff": 2,
   "stem": "近期实物短缺可能提高即时可用商品的价值，曲线形态仍会随库存改变。<br>这段话对应哪个概念？",
   "options": [
    "远期贴水",
    "特许经营权",
    "远期升水"
   ],
   "answer": 0,
   "explain": "<b>远期贴水</b>。近期实物短缺可能提高即时可用商品的价值，曲线形态仍会随库存改变。<br>远期升水：较远到期合约价格高于近月的曲线状态。<br>远期贴水：较远到期合约报价低于近月的曲线状态。<br>特许经营权：在约定期限与条件下运营公共设施并取得收入的权利。"
  },
  {
   "id": "U50-MC-07",
   "type": "mc",
   "lesson": "U50-L07",
   "kp": "AI-5",
   "diff": 2,
   "stem": "归因时分开现货变化、合约收敛与抵押资金利息，换月价差本身不等于当天损益。<br>这段话对应哪个概念？",
   "options": [
    "区块链",
    "特许经营权",
    "展期收益"
   ],
   "answer": 2,
   "explain": "<b>展期收益</b>。归因时分开现货变化、合约收敛与抵押资金利息，换月价差本身不等于当天损益。<br>展期收益：持有期货敞口时合约沿期限曲线变化产生的收益成分。<br>特许经营权：在约定期限与条件下运营公共设施并取得收入的权利。<br>区块链：由参与节点按共识规则维护、以密码学方式关联记录的数据结构。"
  },
  {
   "id": "U50-MC-08",
   "type": "mc",
   "lesson": "U50-L08",
   "kp": "AI-6",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>The concession expires after thirty years.</i><br>其中的核心术语指什么？",
   "options": [
    "资本化率",
    "特许经营权",
    "远期贴水"
   ],
   "answer": 1,
   "explain": "<b>特许经营权</b>。收费公路估值要查流量、收费调整和到期移交，不能默认永久收取现金。<br>资本化率：稳定期经营净收入相对物业价值的比例。<br>远期贴水：较远到期合约报价低于近月的曲线状态。<br>特许经营权：在约定期限与条件下运营公共设施并取得收入的权利。"
  },
  {
   "id": "U50-MC-09",
   "type": "mc",
   "lesson": "U50-L09",
   "kp": "AI-7",
   "diff": 2,
   "stem": "链上能验证转账不代表链下资产真实存在，还需审查发行与兑付安排。<br>这段话对应哪个概念？",
   "options": [
    "资本化率",
    "区块链",
    "特许经营权"
   ],
   "answer": 1,
   "explain": "<b>区块链</b>。链上能验证转账不代表链下资产真实存在，还需审查发行与兑付安排。<br>资本化率：稳定期经营净收入相对物业价值的比例。<br>特许经营权：在约定期限与条件下运营公共设施并取得收入的权利。<br>区块链：由参与节点按共识规则维护、以密码学方式关联记录的数据结构。"
  },
  {
   "id": "U50-MC-10",
   "type": "mc",
   "lesson": "U50-L10",
   "kp": "AI-7",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Risk of loss through asset safekeeping failures.",
   "options": [
    "custody risk",
    "backwardation",
    "contango"
   ],
   "answer": 0,
   "explain": "<b>托管风险</b>。数字资产平台显示余额不能单独证明足额储备和客户所有权。<br>远期升水：较远到期合约价格高于近月的曲线状态。<br>远期贴水：较远到期合约报价低于近月的曲线状态。<br>托管风险：因保管资产的机构、账户控制或资产隔离失败而无法取回财产的可能。"
  },
  {
   "id": "U50-CS-01",
   "type": "mc",
   "lesson": "U50-L10",
   "kp": "AI-7",
   "diff": 3,
   "stem": "对本案例「另类投资（二）：房地产、商品、基础设施、数字资产」，最合理的判断是什么？",
   "options": [
    "持有期货产品就必然复制现货收益",
    "临近交割时的存储容量与展期约束",
    "所有期限原油价值同时归零"
   ],
   "answer": 1,
   "explain": "临近交割时的存储容量与展期约束。出租收入扣除空置损失与物业运营成本后的金额，通常在融资和折旧之前。若维修被推迟，本年数字可能高估持续可用现金。",
   "caseId": "main"
  },
  {
   "id": "U50-CS-02",
   "type": "mc",
   "lesson": "U50-L02",
   "kp": "AI-4",
   "diff": 2,
   "stem": "稳定物业年经营净收入72万元，资本化率6%，简化收益法估值多少？",
   "options": [
    "1680万元",
    "1440万元",
    "1200万元"
   ],
   "answer": 2,
   "explain": "(72) ÷ 0.06 ≈ 1200 万元",
   "caseId": "main"
  },
  {
   "id": "U50-NUM-01",
   "kp": "AI-4",
   "type": "num",
   "lesson": "U50-L02",
   "stem": "稳定物业年经营净收入48万元，资本化率6%，简化收益法估值多少？ 输入数值，保留两位小数。",
   "answer": 800.0,
   "tol": 0.00501,
   "unit": "万元",
   "explain": "(48) ÷ 0.06 ≈ 800 万元",
   "diff": 2
  },
  {
   "id": "U50-CS-03",
   "type": "mc",
   "lesson": "U50-L01",
   "kp": "AI-4",
   "diff": 2,
   "stem": "年租金120万元，空置损失10万元，运营费35万元，不计融资折旧，经营净收入多少？",
   "options": [
    "90万元",
    "105万元",
    "75万元"
   ],
   "answer": 2,
   "explain": "110-(35) ≈ 75 万元",
   "caseId": "main"
  },
  {
   "id": "U50-NUM-02",
   "kp": "AI-4",
   "type": "num",
   "lesson": "U50-L01",
   "stem": "年租金120万元，空置损失10万元，运营费45万元，不计融资折旧，经营净收入多少？ 输入数值，保留两位小数。",
   "answer": 65.0,
   "tol": 0.00501,
   "unit": "万元",
   "explain": "110-(45) ≈ 65 万元",
   "diff": 2
  },
  {
   "id": "U50-OPEN-01",
   "type": "open",
   "kp": "AI-7",
   "lesson": "U50-L10",
   "diff": 3,
   "stem": "近月原油合约在2020年4月出现负价。若只看长期现货需求，会漏掉什么？请用两条证据回应「所有期限原油价值同时归零」，并指出还需要哪些数据。",
   "reference": "临近交割时的存储容量与展期约束。<br>假设临近交割的一桶商品可按20元卖给下游，但临时运输和存储合计要支付25元，且无法无成本放弃交割。<br>在这些假设下，承担接货义务的净经济价值为负5元。若远月交割能使用正常仓储，价格却可能仍为正。<br>因此不能把单一期限报价解释为所有实物和远月价值。对比基金持仓时先确认合约月份和换月日历。<br>迁移到其他另类资产：物业查运营净收入，基础设施看剩余经营期，数字资产核实托管与兑付，不共用一套估值指标。<br>可交付成果：期货展期收益分解；REITs 的 FFO/AFFO 估值"
  }
 ],
 "cards": [
  {
   "id": "U50-C-01",
   "lesson": "U50-L01",
   "front": "若维修被推迟，本年数字可能高估持续可用现金。<br>这里最相关的概念是什么？",
   "back": "<b>物业经营净收入</b> · net operating income /ˈnɛt ˈɑpɝˌeɪtɪŋ ˈɪnkʌm/<br>出租收入扣除空置损失与物业运营成本后的金额，通常在融资和折旧之前。"
  },
  {
   "id": "U50-C-02",
   "lesson": "U50-L02",
   "front": "年净收入60万元、比率6%时收益法估值1000万元，还应拿类似成交和重建成本交叉验证。<br>这里最相关的概念是什么？",
   "back": "<b>资本化率</b> · capitalization rate /ˌkæpɪtəlɪˈzeɪʃən ˈɹeɪt/<br>稳定期经营净收入相对物业价值的比例。"
  },
  {
   "id": "U50-C-03",
   "lesson": "U50-L03",
   "front": "研究境内基础设施公募产品时，要核对底层项目、经营权期限和现金分派来源。<br>这里最相关的概念是什么？",
   "back": "<b>房地产投资信托</b> · real estate investment trust /ˈɹil ɪˈsteɪt ɪnˈvɛstmənt tɹʌst/<br>通过证券化份额让投资者分享合资格资产运营结果的载体。"
  },
  {
   "id": "U50-C-04",
   "lesson": "U50-L04",
   "front": "进一步扣除维持性资本开支后更接近可持续分配能力，注意各产品定义。<br>这里最相关的概念是什么？",
   "back": "<b>营运资金收益</b> · funds from operations /fʌndz ˈfɹəm ˌɑpɝˈeɪʃənz/<br>房地产信托分析中常对净利加回特定房地产折旧摊销并剔除相关处置收益。"
  },
  {
   "id": "U50-C-05",
   "lesson": "U50-L05",
   "front": "在曲线形状稳定等条件下，持续换入更贵的远月合约可能拖累多头表现。<br>这里最相关的概念是什么？",
   "back": "<b>远期升水</b> · contango /kənˈtæŋɡoʊ/<br>较远到期合约价格高于近月的曲线状态。"
  },
  {
   "id": "U50-C-06",
   "lesson": "U50-L06",
   "front": "近期实物短缺可能提高即时可用商品的价值，曲线形态仍会随库存改变。<br>这里最相关的概念是什么？",
   "back": "<b>远期贴水</b> · backwardation /ˌbækwɝˈdeɪʃən/<br>较远到期合约报价低于近月的曲线状态。"
  },
  {
   "id": "U50-C-07",
   "lesson": "U50-L07",
   "front": "归因时分开现货变化、合约收敛与抵押资金利息，换月价差本身不等于当天损益。<br>这里最相关的概念是什么？",
   "back": "<b>展期收益</b> · roll yield /ˈɹoʊl ˈjild/<br>持有期货敞口时合约沿期限曲线变化产生的收益成分。"
  },
  {
   "id": "U50-C-08",
   "lesson": "U50-L08",
   "front": "收费公路估值要查流量、收费调整和到期移交，不能默认永久收取现金。<br>这里最相关的概念是什么？",
   "back": "<b>特许经营权</b> · concession /kənˈsɛʃən/<br>在约定期限与条件下运营公共设施并取得收入的权利。"
  },
  {
   "id": "U50-C-09",
   "lesson": "U50-L09",
   "front": "链上能验证转账不代表链下资产真实存在，还需审查发行与兑付安排。<br>这里最相关的概念是什么？",
   "back": "<b>区块链</b> · blockchain /ˈblɑkˌtʃeɪn/<br>由参与节点按共识规则维护、以密码学方式关联记录的数据结构。"
  },
  {
   "id": "U50-C-10",
   "lesson": "U50-L10",
   "front": "数字资产平台显示余额不能单独证明足额储备和客户所有权。<br>这里最相关的概念是什么？",
   "back": "<b>托管风险</b> · custody risk /ˈkəstədi ɹɪsk/<br>因保管资产的机构、账户控制或资产隔离失败而无法取回财产的可能。"
  }
 ],
 "terms": [
  {
   "id": "T-U50-01",
   "kp": "AI-4",
   "lesson": "U50-L01",
   "zh": "物业经营净收入",
   "en": "net operating income",
   "ipa": "/ˈnɛt ˈɑpɝˌeɪtɪŋ ˈɪnkʌm/",
   "def_zh": "出租收入扣除空置损失与物业运营成本后的金额，通常在融资和折旧之前。若维修被推迟，本年数字可能高估持续可用现金。",
   "def_en": "Property income after operating expenses.",
   "ex": "Vacancy lowered net operating income."
  },
  {
   "id": "T-U50-02",
   "kp": "AI-4",
   "lesson": "U50-L02",
   "zh": "资本化率",
   "en": "capitalization rate",
   "ipa": "/ˌkæpɪtəlɪˈzeɪʃən ˈɹeɪt/",
   "def_zh": "稳定期经营净收入相对物业价值的比例。年净收入60万元、比率6%时收益法估值1000万元，还应拿类似成交和重建成本交叉验证。",
   "def_en": "Stabilized operating income relative to property value.",
   "ex": "A higher capitalization rate reduces indicated value."
  },
  {
   "id": "T-U50-03",
   "kp": "AI-4",
   "lesson": "U50-L03",
   "zh": "房地产投资信托",
   "en": "real estate investment trust",
   "ipa": "/ˈɹil ɪˈsteɪt ɪnˈvɛstmənt tɹʌst/",
   "def_zh": "通过证券化份额让投资者分享合资格资产运营结果的载体。研究境内基础设施公募产品时，要核对底层项目、经营权期限和现金分派来源。",
   "def_en": "Vehicle holding qualifying income assets.",
   "ex": "A real estate investment trust owns income assets."
  },
  {
   "id": "T-U50-04",
   "kp": "AI-4",
   "lesson": "U50-L04",
   "zh": "营运资金收益",
   "en": "funds from operations",
   "ipa": "/fʌndz ˈfɹəm ˌɑpɝˈeɪʃənz/",
   "def_zh": "房地产信托分析中常对净利加回特定房地产折旧摊销并剔除相关处置收益。进一步扣除维持性资本开支后更接近可持续分配能力，注意各产品定义。",
   "def_en": "Real estate earnings adjusted for selected noncash and disposal items.",
   "ex": "Funds from operations excludes selected property gains."
  },
  {
   "id": "T-U50-05",
   "kp": "AI-5",
   "lesson": "U50-L05",
   "zh": "远期升水",
   "en": "contango",
   "ipa": "/kənˈtæŋɡoʊ/",
   "def_zh": "较远到期合约价格高于近月的曲线状态。在曲线形状稳定等条件下，持续换入更贵的远月合约可能拖累多头表现。",
   "def_en": "Higher prices for later futures maturities.",
   "ex": "Storage costs can contribute to contango."
  },
  {
   "id": "T-U50-06",
   "kp": "AI-5",
   "lesson": "U50-L06",
   "zh": "远期贴水",
   "en": "backwardation",
   "ipa": "/ˌbækwɝˈdeɪʃən/",
   "def_zh": "较远到期合约报价低于近月的曲线状态。近期实物短缺可能提高即时可用商品的价值，曲线形态仍会随库存改变。",
   "def_en": "Lower prices for later futures maturities.",
   "ex": "Scarcity can lead to backwardation."
  },
  {
   "id": "T-U50-07",
   "kp": "AI-5",
   "lesson": "U50-L07",
   "zh": "展期收益",
   "en": "roll yield",
   "ipa": "/ˈɹoʊl ˈjild/",
   "def_zh": "持有期货敞口时合约沿期限曲线变化产生的收益成分。归因时分开现货变化、合约收敛与抵押资金利息，换月价差本身不等于当天损益。",
   "def_en": "Return component from futures curve convergence.",
   "ex": "Roll yield affects commodity index performance."
  },
  {
   "id": "T-U50-08",
   "kp": "AI-6",
   "lesson": "U50-L08",
   "zh": "特许经营权",
   "en": "concession",
   "ipa": "/kənˈsɛʃən/",
   "def_zh": "在约定期限与条件下运营公共设施并取得收入的权利。收费公路估值要查流量、收费调整和到期移交，不能默认永久收取现金。",
   "def_en": "Time limited right to operate infrastructure.",
   "ex": "The concession expires after thirty years."
  },
  {
   "id": "T-U50-09",
   "kp": "AI-7",
   "lesson": "U50-L09",
   "zh": "区块链",
   "en": "blockchain",
   "ipa": "/ˈblɑkˌtʃeɪn/",
   "def_zh": "由参与节点按共识规则维护、以密码学方式关联记录的数据结构。链上能验证转账不代表链下资产真实存在，还需审查发行与兑付安排。",
   "def_en": "Ledger of linked records maintained by consensus.",
   "ex": "A blockchain records transfers."
  },
  {
   "id": "T-U50-10",
   "kp": "AI-7",
   "lesson": "U50-L10",
   "zh": "托管风险",
   "en": "custody risk",
   "ipa": "/ˈkəstədi ɹɪsk/",
   "def_zh": "因保管资产的机构、账户控制或资产隔离失败而无法取回财产的可能。数字资产平台显示余额不能单独证明足额储备和客户所有权。",
   "def_en": "Risk of loss through asset safekeeping failures.",
   "ex": "Asset segregation can reduce custody risk."
  }
 ],
 "cases": {
  "main": "近月原油合约在2020年4月出现负价。若只看长期现货需求，会漏掉什么？<br>以下为教学模拟，按各题独立给定的数据作答。"
 },
 "summary": "<h1>另类投资（二）：房地产、商品、基础设施、数字资产</h1><p>近月原油合约在2020年4月出现负价。若只看长期现货需求，会漏掉什么？</p><div class=\"tip\">临近交割时的存储容量与展期约束。</div><p><b>物业经营净收入</b>　出租收入扣除空置损失与物业运营成本后的金额，通常在融资和折旧之前。</p><p><b>资本化率</b>　稳定期经营净收入相对物业价值的比例。</p><p><b>房地产投资信托</b>　通过证券化份额让投资者分享合资格资产运营结果的载体。</p><p><b>营运资金收益</b>　房地产信托分析中常对净利加回特定房地产折旧摊销并剔除相关处置收益。</p><p><b>远期升水</b>　较远到期合约价格高于近月的曲线状态。</p><p><b>远期贴水</b>　较远到期合约报价低于近月的曲线状态。</p><p><b>展期收益</b>　持有期货敞口时合约沿期限曲线变化产生的收益成分。</p><p><b>特许经营权</b>　在约定期限与条件下运营公共设施并取得收入的权利。</p><p><b>区块链</b>　由参与节点按共识规则维护、以密码学方式关联记录的数据结构。</p><p><b>托管风险</b>　因保管资产的机构、账户控制或资产隔离失败而无法取回财产的可能。</p><p>稳定物业年经营净收入72万元，资本化率6%，简化收益法估值多少？</p><div class=\"formula\">(72) ÷ 0.06 ≈ 1200 万元</div><p>年租金120万元，空置损失10万元，运营费35万元，不计融资折旧，经营净收入多少？</p><div class=\"formula\">110-(35) ≈ 75 万元</div><h3>案例复盘 · 教学模拟</h3><p>假设临近交割的一桶商品可按20元卖给下游，但临时运输和存储合计要支付25元，且无法无成本放弃交割。</p><p>在这些假设下，承担接货义务的净经济价值为负5元。若远月交割能使用正常仓储，价格却可能仍为正。</p><p>因此不能把单一期限报价解释为所有实物和远月价值。对比基金持仓时先确认合约月份和换月日历。</p><p>迁移到其他另类资产：物业查运营净收入，基础设施看剩余经营期，数字资产核实托管与兑付，不共用一套估值指标。</p>",
 "weekend": {
  "minutes": 90,
  "html": "<h3>期货展期收益分解；REITs 的 FFO/AFFO 估值</h3><p>先用以下模拟数据做两个独立的单元测试，再接入真实材料。公式中 x 代表题目变化的参数，** 表示乘方。</p><p>稳定物业年经营净收入72万元，资本化率6%，简化收益法估值多少？</p><pre>x/0.06</pre><p>(72) ÷ 0.06 ≈ 1200 万元</p><details><summary>稳定物业年经营净收入48万元，资本化率6%，简化收益法估值多少？</summary>(48) ÷ 0.06 ≈ 800 万元</details><p>年租金120万元，空置损失10万元，运营费35万元，不计融资折旧，经营净收入多少？</p><pre>110-x</pre><p>110-(35) ≈ 75 万元</p><details><summary>年租金120万元，空置损失10万元，运营费45万元，不计融资折旧，经营净收入多少？</summary>110-(45) ≈ 65 万元</details><h3>研究记录</h3><p>近月原油合约在2020年4月出现负价。若只看长期现货需求，会漏掉什么？</p><p>列出原始数据、观察日期、计量单位和缺失项。改变一个假设，比较结论。将计算与解释分开保存，记录哪条证据会使你改变判断。</p>"
 },
 "sources": [
  [
   "Fundamentals and Energy Futures - CME Group",
   "https://www.cmegroup.com/education/courses/using-fundamental-analysis-when-evaluating-trades/fundamentals-and-energy-futures"
  ],
  [
   "EIA · WTI crude oil futures below zero",
   "https://www.eia.gov/todayinenergy/detail.php?id=43495"
  ]
 ],
 "refs": "链接供案例背景或方法延伸阅读。练习数据均为模拟，未代表实际成交或投资建议。"
};
