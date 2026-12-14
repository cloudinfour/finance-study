(window.FIN = window.FIN || {units:{}}).units.U48 = {
 "id": "U48",
 "title": "期权策略与套期保值",
 "subtitle": "Options Strategies · Hedging with Derivatives",
 "tagline": "案例推演与计算练习",
 "opening": "金属企业用交易所合约管理原料风险。参考2022年镍市场压力，经济敞口相互抵消为何仍可能发生资金危机？",
 "points": [
  "DR-5",
  "DR-6"
 ],
 "lessons": [
  {
   "id": "U48-L01",
   "title": "备兑看涨",
   "minutes": 4,
   "html": "<div class=\"def\"><b>covered call</b><br>A covered call limits upside participation.</div><div class=\"hook\"><p>金属企业用交易所合约管理原料风险。参考2022年镍市场压力，经济敞口相互抵消为何仍可能发生资金危机？</p></div><p>持有标的同时承担相应看涨期权卖方义务的组合。</p><p>取得权利金的代价是上行收益受到限制，标的下跌仍会造成损失。</p><div class=\"muted small\">所属知识点 · 期权策略</div>",
   "checks": [
    "U48-CP-01"
   ]
  },
  {
   "id": "U48-L02",
   "title": "保护性看跌",
   "minutes": 5,
   "html": "<div class=\"def\"><b>protective put</b><br>A protective put costs a premium.</div><p>持有资产并拥有相应看跌权利，在到期时为标的价值设置下界。</p><p>实际净结果还要扣除保险成本，期限外没有同样保护。</p><h3>模拟案例 · 阅读数据</h3><p>一家企业持有价值1000万元的金属库存。市场冲击使库存估值上涨150万元，相应合约产生160万元现金支出。</p><h3>动手算 · 教学模拟</h3><p>模拟保护性看跌组合，标的期末80元，执行价90元且高于市价，扣3元权利金后到期价值多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">(90)-3 ≈ 87 元</div></details><div class=\"muted small\">所属知识点 · 期权策略</div>",
   "checks": [
    "U48-CP-02"
   ]
  },
  {
   "id": "U48-L03",
   "title": "垂直价差",
   "minutes": 4,
   "html": "<div class=\"def\"><b>vertical spread</b><br>A vertical spread has two strikes.</div><p>组合相同标的、同到期日和同类型但执行价不同的期权。</p><p>两个执行价之间的距离限制到期支付区间，还需计入初始净费用。</p><h3>想一想</h3><p>领口结构如何看终值？</p><details class=\"card\"><summary>对照推理过程</summary><p>假设持有一单位标的，到期有90元下限和110元上限，忽略净费用。标的分别为75、100、130元时，组合到期价值分别为90、100、110元。</p></details><details class=\"card\"><summary>回忆上一节 · 保护性看跌</summary><p>持有资产并拥有相应看跌权利，在到期时为标的价值设置下界。实际净结果还要扣除保险成本，期限外没有同样保护。</p></details><div class=\"muted small\">所属知识点 · 期权策略</div>",
   "checks": [
    "U48-CP-03"
   ]
  },
  {
   "id": "U48-L04",
   "title": "跨式组合",
   "minutes": 4,
   "html": "<div class=\"def\"><b>straddle</b><br>A long straddle requires substantial movement.</div><p>同一执行价与到期日的看涨和看跌权利组合。</p><p>买方要靠足够大的价格偏移覆盖两份权利金，小幅波动仍可能净亏。</p><details class=\"card\"><summary>回忆上一节 · 垂直价差</summary><p>组合相同标的、同到期日和同类型但执行价不同的期权。两个执行价之间的距离限制到期支付区间，还需计入初始净费用。</p></details><div class=\"muted small\">所属知识点 · 期权策略</div>",
   "checks": [
    "U48-CP-04"
   ]
  },
  {
   "id": "U48-L05",
   "title": "领口组合",
   "minutes": 4,
   "html": "<div class=\"def\"><b>collar</b><br>A collar bounds terminal proceeds.</div><p>持有标的并以看跌保护下方，同时承担较高行权价看涨义务。</p><p>降低净权利金的同时让渡部分上涨空间，成本低并不表示没有代价。</p><h3>模拟案例 · 拆解问题</h3><details class=\"card\"><summary>回看前面的推演</summary><p>一家企业持有价值1000万元的金属库存。市场冲击使库存估值上涨150万元，相应合约产生160万元现金支出。</p></details><p>账面经济变化合计负10万元，但当天出账仍是160万元。库存重估增值不等于银行存款。</p><details class=\"card\"><summary>回忆上一节 · 跨式组合</summary><p>同一执行价与到期日的看涨和看跌权利组合。买方要靠足够大的价格偏移覆盖两份权利金，小幅波动仍可能净亏。</p></details><div class=\"muted small\">所属知识点 · 期权策略</div>",
   "checks": [
    "U48-CP-05"
   ]
  },
  {
   "id": "U48-L06",
   "title": "隐含波动率",
   "minutes": 4,
   "html": "<div class=\"def\"><b>implied volatility</b><br>Implied volatility rose before the announcement.</div><p>将市场期权价格代入给定模型反解出的波动率参数。</p><p>它会包含风险补偿和供求信息，与事后测得的实际波动不同。</p><h3>想一想</h3><p>同样的终价为何出现两种结果？</p><details class=\"card\"><summary>对照推理过程</summary><p>若条款要求观察期间触及80才生效，一条路径最低75、另一条最低85，最后都为95。先确认观察频率，再根据各自触发状态计算。</p></details><details class=\"card\"><summary>回忆上一节 · 领口组合</summary><p>持有标的并以看跌保护下方，同时承担较高行权价看涨义务。降低净权利金的同时让渡部分上涨空间，成本低并不表示没有代价。</p></details><div class=\"muted small\">所属知识点 · 期权策略</div>",
   "checks": [
    "U48-CP-06"
   ]
  },
  {
   "id": "U48-L07",
   "title": "波动率微笑",
   "minutes": 4,
   "html": "<div class=\"def\"><b>volatility smile</b><br>The volatility smile varies across maturities.</div><p>相同到期日下不同执行价对应的隐含波动率呈弯曲形态。</p><p>两端较高意味着统一波动率模型难以同时解释尾部合约价格。</p><h3>模拟案例 · 验证假设</h3><details class=\"card\"><summary>回看前面的推演</summary><p>一家企业持有价值1000万元的金属库存。市场冲击使库存估值上涨150万元，相应合约产生160万元现金支出。</p><p>账面经济变化合计负10万元，但当天出账仍是160万元。库存重估增值不等于银行存款。</p></details><p>若可用现金只有100万元，眼前缺口60万元。即使之后销售可以回款，也要先核对能否按时结算。</p><details class=\"card\"><summary>回忆上一节 · 隐含波动率</summary><p>将市场期权价格代入给定模型反解出的波动率参数。它会包含风险补偿和供求信息，与事后测得的实际波动不同。</p></details><div class=\"muted small\">所属知识点 · 期权策略</div>",
   "checks": [
    "U48-CP-07"
   ]
  },
  {
   "id": "U48-L08",
   "title": "障碍期权",
   "minutes": 4,
   "html": "<div class=\"def\"><b>barrier option</b><br>A barrier option depends on the path.</div><p>是否生效或失效取决于观察期间标的是否触及特定水平的合约。</p><p>分析雪球类结构要逐项读观察日和敲入敲出条件，相同终价也能有不同支付。</p><h3>想一想</h3><p>对冲后还剩哪些成本？</p><details class=\"card\"><summary>对照推理过程</summary><p>分开记录权利金、融资、展期、交易冲击和机会成本。用真实现金支付日核对可动用担保品，不能只验证期末净值波动。</p></details><details class=\"card\"><summary>回忆上一节 · 波动率微笑</summary><p>相同到期日下不同执行价对应的隐含波动率呈弯曲形态。两端较高意味着统一波动率模型难以同时解释尾部合约价格。</p></details><div class=\"muted small\">所属知识点 · 期权策略</div>",
   "checks": [
    "U48-CP-08"
   ]
  },
  {
   "id": "U48-L09",
   "title": "对冲比率",
   "minutes": 5,
   "html": "<div class=\"def\"><b>hedge ratio</b><br>The hedge ratio depends on sensitivity.</div><p>对冲工具规模相对原风险敞口的比例。</p><p>股票应比较贝塔，债券常比较基点价值，外币收款需对齐币种和日期，名义额相同并不充分。</p><h3>动手算 · 教学模拟</h3><p>甲组合利率每升1基点损失900元，乙组合同时补偿700元，净损失多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">(900)-700 ≈ 200 元</div></details><div class=\"muted small\">所属知识点 · 衍生品在风险管理中的应用</div>",
   "checks": [
    "U48-CP-09"
   ]
  },
  {
   "id": "U48-L10",
   "title": "基差风险",
   "minutes": 5,
   "html": "<div class=\"def\"><b>basis risk</b><br>Delivery differences create basis risk.</div><p>原始风险与对冲工具并非完全同步而产生的残余波动。</p><p>原料品级、交付地点或期限不同，现货成本与合约价值可能朝不同幅度变动。</p><h3>模拟案例 · 形成判断</h3><details class=\"card\"><summary>回看前面的推演</summary><p>一家企业持有价值1000万元的金属库存。市场冲击使库存估值上涨150万元，相应合约产生160万元现金支出。</p><p>账面经济变化合计负10万元，但当天出账仍是160万元。库存重估增值不等于银行存款。</p><p>若可用现金只有100万元，眼前缺口60万元。即使之后销售可以回款，也要先核对能否按时结算。</p></details><p>对照实物规格、交货地点、交易所异常安排和授信可用性。对于嵌入障碍期权的结构，再模拟不同路径抵达同一终价。</p><h3>回到开场问题</h3><p>金属企业用交易所合约管理原料风险。参考2022年镍市场压力，经济敞口相互抵消为何仍可能发生资金危机？</p><div class=\"tip\">检查实物规格、结算时点与现金缓冲。</div><p>复盘时排除两种误读：① 合约数量相同就没有剩余风险；② 未出售的存货可以直接支付保证金。用本节笔记记录你的判断依据。</p><div class=\"muted small\">所属知识点 · 衍生品在风险管理中的应用</div>",
   "checks": [
    "U48-CP-10"
   ]
  }
 ],
 "questions": [
  {
   "id": "U48-CP-01",
   "type": "mc",
   "lesson": "U48-L01",
   "kp": "DR-5",
   "diff": 1,
   "stem": "哪一项最能解释 covered call（备兑看涨）？",
   "options": [
    "组合相同标的、同到期日和同类型但执行价不同的期权",
    "持有标的同时承担相应看涨期权卖方义务的组合",
    "对冲工具规模相对原风险敞口的比例"
   ],
   "answer": 1,
   "explain": "持有标的同时承担相应看涨期权卖方义务的组合。取得权利金的代价是上行收益受到限制，标的下跌仍会造成损失。",
   "check": true
  },
  {
   "id": "U48-CP-02",
   "type": "mc",
   "lesson": "U48-L02",
   "kp": "DR-5",
   "diff": 1,
   "stem": "哪一项最能解释 protective put（保护性看跌）？",
   "options": [
    "同一执行价与到期日的看涨和看跌权利组合",
    "持有资产并拥有相应看跌权利，在到期时为标的价值设置下界",
    "持有标的并以看跌保护下方，同时承担较高行权价看涨义务"
   ],
   "answer": 1,
   "explain": "持有资产并拥有相应看跌权利，在到期时为标的价值设置下界。实际净结果还要扣除保险成本，期限外没有同样保护。",
   "check": true
  },
  {
   "id": "U48-CP-03",
   "type": "mc",
   "lesson": "U48-L03",
   "kp": "DR-5",
   "diff": 1,
   "stem": "哪一项最能解释 vertical spread（垂直价差）？",
   "options": [
    "持有资产并拥有相应看跌权利，在到期时为标的价值设置下界",
    "组合相同标的、同到期日和同类型但执行价不同的期权",
    "持有标的同时承担相应看涨期权卖方义务的组合"
   ],
   "answer": 1,
   "explain": "组合相同标的、同到期日和同类型但执行价不同的期权。两个执行价之间的距离限制到期支付区间，还需计入初始净费用。",
   "check": true
  },
  {
   "id": "U48-CP-04",
   "type": "mc",
   "lesson": "U48-L04",
   "kp": "DR-5",
   "diff": 1,
   "stem": "哪一项最能解释 straddle（跨式组合）？",
   "options": [
    "组合相同标的、同到期日和同类型但执行价不同的期权",
    "同一执行价与到期日的看涨和看跌权利组合",
    "对冲工具规模相对原风险敞口的比例"
   ],
   "answer": 1,
   "explain": "同一执行价与到期日的看涨和看跌权利组合。买方要靠足够大的价格偏移覆盖两份权利金，小幅波动仍可能净亏。",
   "check": true
  },
  {
   "id": "U48-CP-05",
   "type": "mc",
   "lesson": "U48-L05",
   "kp": "DR-5",
   "diff": 1,
   "stem": "哪一项最能解释 collar（领口组合）？",
   "options": [
    "持有标的并以看跌保护下方，同时承担较高行权价看涨义务",
    "组合相同标的、同到期日和同类型但执行价不同的期权",
    "持有标的同时承担相应看涨期权卖方义务的组合"
   ],
   "answer": 0,
   "explain": "持有标的并以看跌保护下方，同时承担较高行权价看涨义务。降低净权利金的同时让渡部分上涨空间，成本低并不表示没有代价。",
   "check": true
  },
  {
   "id": "U48-CP-06",
   "type": "mc",
   "lesson": "U48-L06",
   "kp": "DR-5",
   "diff": 1,
   "stem": "哪一项最能解释 implied volatility（隐含波动率）？",
   "options": [
    "相同到期日下不同执行价对应的隐含波动率呈弯曲形态",
    "原始风险与对冲工具并非完全同步而产生的残余波动",
    "将市场期权价格代入给定模型反解出的波动率参数"
   ],
   "answer": 2,
   "explain": "将市场期权价格代入给定模型反解出的波动率参数。它会包含风险补偿和供求信息，与事后测得的实际波动不同。",
   "check": true
  },
  {
   "id": "U48-CP-07",
   "type": "mc",
   "lesson": "U48-L07",
   "kp": "DR-5",
   "diff": 1,
   "stem": "哪一项最能解释 volatility smile（波动率微笑）？",
   "options": [
    "持有标的并以看跌保护下方，同时承担较高行权价看涨义务",
    "相同到期日下不同执行价对应的隐含波动率呈弯曲形态",
    "原始风险与对冲工具并非完全同步而产生的残余波动"
   ],
   "answer": 1,
   "explain": "相同到期日下不同执行价对应的隐含波动率呈弯曲形态。两端较高意味着统一波动率模型难以同时解释尾部合约价格。",
   "check": true
  },
  {
   "id": "U48-CP-08",
   "type": "mc",
   "lesson": "U48-L08",
   "kp": "DR-5",
   "diff": 1,
   "stem": "哪一项最能解释 barrier option（障碍期权）？",
   "options": [
    "是否生效或失效取决于观察期间标的是否触及特定水平的合约",
    "组合相同标的、同到期日和同类型但执行价不同的期权",
    "持有标的并以看跌保护下方，同时承担较高行权价看涨义务"
   ],
   "answer": 0,
   "explain": "是否生效或失效取决于观察期间标的是否触及特定水平的合约。分析雪球类结构要逐项读观察日和敲入敲出条件，相同终价也能有不同支付。",
   "check": true
  },
  {
   "id": "U48-CP-09",
   "type": "mc",
   "lesson": "U48-L09",
   "kp": "DR-6",
   "diff": 1,
   "stem": "哪一项最能解释 hedge ratio（对冲比率）？",
   "options": [
    "对冲工具规模相对原风险敞口的比例",
    "同一执行价与到期日的看涨和看跌权利组合",
    "组合相同标的、同到期日和同类型但执行价不同的期权"
   ],
   "answer": 0,
   "explain": "对冲工具规模相对原风险敞口的比例。股票应比较贝塔，债券常比较基点价值，外币收款需对齐币种和日期，名义额相同并不充分。",
   "check": true
  },
  {
   "id": "U48-CP-10",
   "type": "mc",
   "lesson": "U48-L10",
   "kp": "DR-6",
   "diff": 1,
   "stem": "哪一项最能解释 basis risk（基差风险）？",
   "options": [
    "将市场期权价格代入给定模型反解出的波动率参数",
    "持有标的同时承担相应看涨期权卖方义务的组合",
    "原始风险与对冲工具并非完全同步而产生的残余波动"
   ],
   "answer": 2,
   "explain": "原始风险与对冲工具并非完全同步而产生的残余波动。原料品级、交付地点或期限不同，现货成本与合约价值可能朝不同幅度变动。",
   "check": true
  },
  {
   "id": "U48-MC-01",
   "type": "mc",
   "lesson": "U48-L01",
   "kp": "DR-5",
   "diff": 2,
   "stem": "取得权利金的代价是上行收益受到限制，标的下跌仍会造成损失。<br>这段话对应哪个概念？",
   "options": [
    "隐含波动率",
    "对冲比率",
    "备兑看涨"
   ],
   "answer": 2,
   "explain": "<b>备兑看涨</b>。取得权利金的代价是上行收益受到限制，标的下跌仍会造成损失。<br>备兑看涨：持有标的同时承担相应看涨期权卖方义务的组合。<br>隐含波动率：将市场期权价格代入给定模型反解出的波动率参数。<br>对冲比率：对冲工具规模相对原风险敞口的比例。"
  },
  {
   "id": "U48-MC-02",
   "type": "mc",
   "lesson": "U48-L02",
   "kp": "DR-5",
   "diff": 2,
   "stem": "实际净结果还要扣除保险成本，期限外没有同样保护。<br>这段话对应哪个概念？",
   "options": [
    "领口组合",
    "垂直价差",
    "保护性看跌"
   ],
   "answer": 2,
   "explain": "<b>保护性看跌</b>。实际净结果还要扣除保险成本，期限外没有同样保护。<br>保护性看跌：持有资产并拥有相应看跌权利，在到期时为标的价值设置下界。<br>垂直价差：组合相同标的、同到期日和同类型但执行价不同的期权。<br>领口组合：持有标的并以看跌保护下方，同时承担较高行权价看涨义务。"
  },
  {
   "id": "U48-MC-03",
   "type": "mc",
   "lesson": "U48-L03",
   "kp": "DR-5",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>A vertical spread has two strikes.</i><br>其中的核心术语指什么？",
   "options": [
    "波动率微笑",
    "对冲比率",
    "垂直价差"
   ],
   "answer": 2,
   "explain": "<b>垂直价差</b>。两个执行价之间的距离限制到期支付区间，还需计入初始净费用。<br>垂直价差：组合相同标的、同到期日和同类型但执行价不同的期权。<br>波动率微笑：相同到期日下不同执行价对应的隐含波动率呈弯曲形态。<br>对冲比率：对冲工具规模相对原风险敞口的比例。"
  },
  {
   "id": "U48-MC-04",
   "type": "mc",
   "lesson": "U48-L04",
   "kp": "DR-5",
   "diff": 2,
   "stem": "买方要靠足够大的价格偏移覆盖两份权利金，小幅波动仍可能净亏。<br>这段话对应哪个概念？",
   "options": [
    "跨式组合",
    "波动率微笑",
    "备兑看涨"
   ],
   "answer": 0,
   "explain": "<b>跨式组合</b>。买方要靠足够大的价格偏移覆盖两份权利金，小幅波动仍可能净亏。<br>备兑看涨：持有标的同时承担相应看涨期权卖方义务的组合。<br>跨式组合：同一执行价与到期日的看涨和看跌权利组合。<br>波动率微笑：相同到期日下不同执行价对应的隐含波动率呈弯曲形态。"
  },
  {
   "id": "U48-MC-05",
   "type": "mc",
   "lesson": "U48-L05",
   "kp": "DR-5",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Asset with put protection and an upside cap.",
   "options": [
    "collar",
    "volatility smile",
    "covered call"
   ],
   "answer": 0,
   "explain": "<b>领口组合</b>。降低净权利金的同时让渡部分上涨空间，成本低并不表示没有代价。<br>备兑看涨：持有标的同时承担相应看涨期权卖方义务的组合。<br>领口组合：持有标的并以看跌保护下方，同时承担较高行权价看涨义务。<br>波动率微笑：相同到期日下不同执行价对应的隐含波动率呈弯曲形态。"
  },
  {
   "id": "U48-MC-06",
   "type": "mc",
   "lesson": "U48-L06",
   "kp": "DR-5",
   "diff": 2,
   "stem": "它会包含风险补偿和供求信息，与事后测得的实际波动不同。<br>这段话对应哪个概念？",
   "options": [
    "对冲比率",
    "隐含波动率",
    "障碍期权"
   ],
   "answer": 1,
   "explain": "<b>隐含波动率</b>。它会包含风险补偿和供求信息，与事后测得的实际波动不同。<br>隐含波动率：将市场期权价格代入给定模型反解出的波动率参数。<br>障碍期权：是否生效或失效取决于观察期间标的是否触及特定水平的合约。<br>对冲比率：对冲工具规模相对原风险敞口的比例。"
  },
  {
   "id": "U48-MC-07",
   "type": "mc",
   "lesson": "U48-L07",
   "kp": "DR-5",
   "diff": 2,
   "stem": "两端较高意味着统一波动率模型难以同时解释尾部合约价格。<br>这段话对应哪个概念？",
   "options": [
    "波动率微笑",
    "隐含波动率",
    "垂直价差"
   ],
   "answer": 0,
   "explain": "<b>波动率微笑</b>。两端较高意味着统一波动率模型难以同时解释尾部合约价格。<br>垂直价差：组合相同标的、同到期日和同类型但执行价不同的期权。<br>隐含波动率：将市场期权价格代入给定模型反解出的波动率参数。<br>波动率微笑：相同到期日下不同执行价对应的隐含波动率呈弯曲形态。"
  },
  {
   "id": "U48-MC-08",
   "type": "mc",
   "lesson": "U48-L08",
   "kp": "DR-5",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>A barrier option depends on the path.</i><br>其中的核心术语指什么？",
   "options": [
    "跨式组合",
    "障碍期权",
    "垂直价差"
   ],
   "answer": 1,
   "explain": "<b>障碍期权</b>。分析雪球类结构要逐项读观察日和敲入敲出条件，相同终价也能有不同支付。<br>垂直价差：组合相同标的、同到期日和同类型但执行价不同的期权。<br>跨式组合：同一执行价与到期日的看涨和看跌权利组合。<br>障碍期权：是否生效或失效取决于观察期间标的是否触及特定水平的合约。"
  },
  {
   "id": "U48-MC-09",
   "type": "mc",
   "lesson": "U48-L09",
   "kp": "DR-6",
   "diff": 2,
   "stem": "股票应比较贝塔，债券常比较基点价值，外币收款需对齐币种和日期，名义额相同并不充分。<br>这段话对应哪个概念？",
   "options": [
    "垂直价差",
    "对冲比率",
    "领口组合"
   ],
   "answer": 1,
   "explain": "<b>对冲比率</b>。股票应比较贝塔，债券常比较基点价值，外币收款需对齐币种和日期，名义额相同并不充分。<br>垂直价差：组合相同标的、同到期日和同类型但执行价不同的期权。<br>领口组合：持有标的并以看跌保护下方，同时承担较高行权价看涨义务。<br>对冲比率：对冲工具规模相对原风险敞口的比例。"
  },
  {
   "id": "U48-MC-10",
   "type": "mc",
   "lesson": "U48-L10",
   "kp": "DR-6",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Risk from imperfect price alignment.",
   "options": [
    "basis risk",
    "hedge ratio",
    "volatility smile"
   ],
   "answer": 0,
   "explain": "<b>基差风险</b>。原料品级、交付地点或期限不同，现货成本与合约价值可能朝不同幅度变动。<br>波动率微笑：相同到期日下不同执行价对应的隐含波动率呈弯曲形态。<br>对冲比率：对冲工具规模相对原风险敞口的比例。<br>基差风险：原始风险与对冲工具并非完全同步而产生的残余波动。"
  },
  {
   "id": "U48-CS-01",
   "type": "mc",
   "lesson": "U48-L10",
   "kp": "DR-6",
   "diff": 3,
   "stem": "对本案例「期权策略与套期保值」，最合理的判断是什么？",
   "options": [
    "检查实物规格、结算时点与现金缓冲",
    "合约数量相同就没有剩余风险",
    "未出售的存货可以直接支付保证金"
   ],
   "answer": 0,
   "explain": "检查实物规格、结算时点与现金缓冲。持有标的同时承担相应看涨期权卖方义务的组合。取得权利金的代价是上行收益受到限制，标的下跌仍会造成损失。",
   "caseId": "main"
  },
  {
   "id": "U48-CS-02",
   "type": "mc",
   "lesson": "U48-L02",
   "kp": "DR-5",
   "diff": 2,
   "stem": "模拟保护性看跌组合，标的期末80元，执行价90元且高于市价，扣3元权利金后到期价值多少？",
   "options": [
    "69.6元",
    "87元",
    "104.4元"
   ],
   "answer": 1,
   "explain": "(90)-3 ≈ 87 元",
   "caseId": "main"
  },
  {
   "id": "U48-NUM-01",
   "kp": "DR-5",
   "type": "num",
   "lesson": "U48-L02",
   "stem": "模拟保护性看跌组合，标的期末80元，执行价95元且高于市价，扣3元权利金后到期价值多少？ 输入数值，保留两位小数。",
   "answer": 92.0,
   "tol": 0.00501,
   "unit": "元",
   "explain": "(95)-3 ≈ 92 元",
   "diff": 2
  },
  {
   "id": "U48-CS-03",
   "type": "mc",
   "lesson": "U48-L09",
   "kp": "DR-6",
   "diff": 2,
   "stem": "甲组合利率每升1基点损失900元，乙组合同时补偿700元，净损失多少？",
   "options": [
    "240元",
    "280元",
    "200元"
   ],
   "answer": 2,
   "explain": "(900)-700 ≈ 200 元",
   "caseId": "main"
  },
  {
   "id": "U48-NUM-02",
   "kp": "DR-6",
   "type": "num",
   "lesson": "U48-L09",
   "stem": "甲组合利率每升1基点损失1250元，乙组合同时补偿700元，净损失多少？ 输入数值，保留两位小数。",
   "answer": 550.0,
   "tol": 0.00501,
   "unit": "元",
   "explain": "(1250)-700 ≈ 550 元",
   "diff": 2
  },
  {
   "id": "U48-OPEN-01",
   "type": "open",
   "kp": "DR-6",
   "lesson": "U48-L10",
   "diff": 3,
   "stem": "金属企业用交易所合约管理原料风险。参考2022年镍市场压力，经济敞口相互抵消为何仍可能发生资金危机？请用两条证据回应「合约数量相同就没有剩余风险」，并指出还需要哪些数据。",
   "reference": "检查实物规格、结算时点与现金缓冲。<br>一家企业持有价值1000万元的金属库存。市场冲击使库存估值上涨150万元，相应合约产生160万元现金支出。<br>账面经济变化合计负10万元，但当天出账仍是160万元。库存重估增值不等于银行存款。<br>若可用现金只有100万元，眼前缺口60万元。即使之后销售可以回款，也要先核对能否按时结算。<br>对照实物规格、交货地点、交易所异常安排和授信可用性。对于嵌入障碍期权的结构，再模拟不同路径抵达同一终价。<br>可交付成果：期权策略损益图生成器；雪球结构蒙特卡洛定价"
  }
 ],
 "cards": [
  {
   "id": "U48-C-01",
   "lesson": "U48-L01",
   "front": "取得权利金的代价是上行收益受到限制，标的下跌仍会造成损失。<br>这里最相关的概念是什么？",
   "back": "<b>备兑看涨</b> · covered call /ˈkʌvɚd ˈkɔl/<br>持有标的同时承担相应看涨期权卖方义务的组合。"
  },
  {
   "id": "U48-C-02",
   "lesson": "U48-L02",
   "front": "实际净结果还要扣除保险成本，期限外没有同样保护。<br>这里最相关的概念是什么？",
   "back": "<b>保护性看跌</b> · protective put /pɹəˈtɛktɪv ˈpʊt/<br>持有资产并拥有相应看跌权利，在到期时为标的价值设置下界。"
  },
  {
   "id": "U48-C-03",
   "lesson": "U48-L03",
   "front": "两个执行价之间的距离限制到期支付区间，还需计入初始净费用。<br>这里最相关的概念是什么？",
   "back": "<b>垂直价差</b> · vertical spread /ˈvɝtɪkəl ˈspɹɛd/<br>组合相同标的、同到期日和同类型但执行价不同的期权。"
  },
  {
   "id": "U48-C-04",
   "lesson": "U48-L04",
   "front": "买方要靠足够大的价格偏移覆盖两份权利金，小幅波动仍可能净亏。<br>这里最相关的概念是什么？",
   "back": "<b>跨式组合</b> · straddle /ˈstɹædəl/<br>同一执行价与到期日的看涨和看跌权利组合。"
  },
  {
   "id": "U48-C-05",
   "lesson": "U48-L05",
   "front": "降低净权利金的同时让渡部分上涨空间，成本低并不表示没有代价。<br>这里最相关的概念是什么？",
   "back": "<b>领口组合</b> · collar /ˈkɑlɝ/<br>持有标的并以看跌保护下方，同时承担较高行权价看涨义务。"
  },
  {
   "id": "U48-C-06",
   "lesson": "U48-L06",
   "front": "它会包含风险补偿和供求信息，与事后测得的实际波动不同。<br>这里最相关的概念是什么？",
   "back": "<b>隐含波动率</b> · implied volatility /ˌɪmˈplaɪd ˌvɑləˈtɪləti/<br>将市场期权价格代入给定模型反解出的波动率参数。"
  },
  {
   "id": "U48-C-07",
   "lesson": "U48-L07",
   "front": "两端较高意味着统一波动率模型难以同时解释尾部合约价格。<br>这里最相关的概念是什么？",
   "back": "<b>波动率微笑</b> · volatility smile /ˌvɑləˈtɪləti ˈsmaɪl/<br>相同到期日下不同执行价对应的隐含波动率呈弯曲形态。"
  },
  {
   "id": "U48-C-08",
   "lesson": "U48-L08",
   "front": "分析雪球类结构要逐项读观察日和敲入敲出条件，相同终价也能有不同支付。<br>这里最相关的概念是什么？",
   "back": "<b>障碍期权</b> · barrier option /ˈbæɹiɝ ˈɑpʃən/<br>是否生效或失效取决于观察期间标的是否触及特定水平的合约。"
  },
  {
   "id": "U48-C-09",
   "lesson": "U48-L09",
   "front": "股票应比较贝塔，债券常比较基点价值，外币收款需对齐币种和日期，名义额相同并不充分。<br>这里最相关的概念是什么？",
   "back": "<b>对冲比率</b> · hedge ratio /ˈhɛdʒ ˈɹeɪʃiˌoʊ/<br>对冲工具规模相对原风险敞口的比例。"
  },
  {
   "id": "U48-C-10",
   "lesson": "U48-L10",
   "front": "原料品级、交付地点或期限不同，现货成本与合约价值可能朝不同幅度变动。<br>这里最相关的概念是什么？",
   "back": "<b>基差风险</b> · basis risk /ˈbeɪsəs ɹɪsk/<br>原始风险与对冲工具并非完全同步而产生的残余波动。"
  }
 ],
 "terms": [
  {
   "id": "T-U48-01",
   "kp": "DR-5",
   "lesson": "U48-L01",
   "zh": "备兑看涨",
   "en": "covered call",
   "ipa": "/ˈkʌvɚd ˈkɔl/",
   "def_zh": "持有标的同时承担相应看涨期权卖方义务的组合。取得权利金的代价是上行收益受到限制，标的下跌仍会造成损失。",
   "def_en": "Long underlying position with a written call.",
   "ex": "A covered call limits upside participation."
  },
  {
   "id": "T-U48-02",
   "kp": "DR-5",
   "lesson": "U48-L02",
   "zh": "保护性看跌",
   "en": "protective put",
   "ipa": "/pɹəˈtɛktɪv ˈpʊt/",
   "def_zh": "持有资产并拥有相应看跌权利，在到期时为标的价值设置下界。实际净结果还要扣除保险成本，期限外没有同样保护。",
   "def_en": "Asset held alongside a downside option.",
   "ex": "A protective put costs a premium."
  },
  {
   "id": "T-U48-03",
   "kp": "DR-5",
   "lesson": "U48-L03",
   "zh": "垂直价差",
   "en": "vertical spread",
   "ipa": "/ˈvɝtɪkəl ˈspɹɛd/",
   "def_zh": "组合相同标的、同到期日和同类型但执行价不同的期权。两个执行价之间的距离限制到期支付区间，还需计入初始净费用。",
   "def_en": "Options at different strikes with a common expiry.",
   "ex": "A vertical spread has two strikes."
  },
  {
   "id": "T-U48-04",
   "kp": "DR-5",
   "lesson": "U48-L04",
   "zh": "跨式组合",
   "en": "straddle",
   "ipa": "/ˈstɹædəl/",
   "def_zh": "同一执行价与到期日的看涨和看跌权利组合。买方要靠足够大的价格偏移覆盖两份权利金，小幅波动仍可能净亏。",
   "def_en": "Call and put with identical strike and expiry.",
   "ex": "A long straddle requires substantial movement."
  },
  {
   "id": "T-U48-05",
   "kp": "DR-5",
   "lesson": "U48-L05",
   "zh": "领口组合",
   "en": "collar",
   "ipa": "/ˈkɑlɝ/",
   "def_zh": "持有标的并以看跌保护下方，同时承担较高行权价看涨义务。降低净权利金的同时让渡部分上涨空间，成本低并不表示没有代价。",
   "def_en": "Asset with put protection and an upside cap.",
   "ex": "A collar bounds terminal proceeds."
  },
  {
   "id": "T-U48-06",
   "kp": "DR-5",
   "lesson": "U48-L06",
   "zh": "隐含波动率",
   "en": "implied volatility",
   "ipa": "/ˌɪmˈplaɪd ˌvɑləˈtɪləti/",
   "def_zh": "将市场期权价格代入给定模型反解出的波动率参数。它会包含风险补偿和供求信息，与事后测得的实际波动不同。",
   "def_en": "Model volatility inferred from a quoted price.",
   "ex": "Implied volatility rose before the announcement."
  },
  {
   "id": "T-U48-07",
   "kp": "DR-5",
   "lesson": "U48-L07",
   "zh": "波动率微笑",
   "en": "volatility smile",
   "ipa": "/ˌvɑləˈtɪləti ˈsmaɪl/",
   "def_zh": "相同到期日下不同执行价对应的隐含波动率呈弯曲形态。两端较高意味着统一波动率模型难以同时解释尾部合约价格。",
   "def_en": "Curvature of implied volatility across strikes.",
   "ex": "The volatility smile varies across maturities."
  },
  {
   "id": "T-U48-08",
   "kp": "DR-5",
   "lesson": "U48-L08",
   "zh": "障碍期权",
   "en": "barrier option",
   "ipa": "/ˈbæɹiɝ ˈɑpʃən/",
   "def_zh": "是否生效或失效取决于观察期间标的是否触及特定水平的合约。分析雪球类结构要逐项读观察日和敲入敲出条件，相同终价也能有不同支付。",
   "def_en": "Option activated or cancelled by a price threshold.",
   "ex": "A barrier option depends on the path."
  },
  {
   "id": "T-U48-09",
   "kp": "DR-6",
   "lesson": "U48-L09",
   "zh": "对冲比率",
   "en": "hedge ratio",
   "ipa": "/ˈhɛdʒ ˈɹeɪʃiˌoʊ/",
   "def_zh": "对冲工具规模相对原风险敞口的比例。股票应比较贝塔，债券常比较基点价值，外币收款需对齐币种和日期，名义额相同并不充分。",
   "def_en": "Offsetting exposure relative to the original risk.",
   "ex": "The hedge ratio depends on sensitivity."
  },
  {
   "id": "T-U48-10",
   "kp": "DR-6",
   "lesson": "U48-L10",
   "zh": "基差风险",
   "en": "basis risk",
   "ipa": "/ˈbeɪsəs ɹɪsk/",
   "def_zh": "原始风险与对冲工具并非完全同步而产生的残余波动。原料品级、交付地点或期限不同，现货成本与合约价值可能朝不同幅度变动。",
   "def_en": "Risk from imperfect price alignment.",
   "ex": "Delivery differences create basis risk."
  }
 ],
 "cases": {
  "main": "金属企业用交易所合约管理原料风险。参考2022年镍市场压力，经济敞口相互抵消为何仍可能发生资金危机？<br>以下为教学模拟，按各题独立给定的数据作答。"
 },
 "summary": "<h1>期权策略与套期保值</h1><p>金属企业用交易所合约管理原料风险。参考2022年镍市场压力，经济敞口相互抵消为何仍可能发生资金危机？</p><div class=\"tip\">检查实物规格、结算时点与现金缓冲。</div><p><b>备兑看涨</b>　持有标的同时承担相应看涨期权卖方义务的组合。</p><p><b>保护性看跌</b>　持有资产并拥有相应看跌权利，在到期时为标的价值设置下界。</p><p><b>垂直价差</b>　组合相同标的、同到期日和同类型但执行价不同的期权。</p><p><b>跨式组合</b>　同一执行价与到期日的看涨和看跌权利组合。</p><p><b>领口组合</b>　持有标的并以看跌保护下方，同时承担较高行权价看涨义务。</p><p><b>隐含波动率</b>　将市场期权价格代入给定模型反解出的波动率参数。</p><p><b>波动率微笑</b>　相同到期日下不同执行价对应的隐含波动率呈弯曲形态。</p><p><b>障碍期权</b>　是否生效或失效取决于观察期间标的是否触及特定水平的合约。</p><p><b>对冲比率</b>　对冲工具规模相对原风险敞口的比例。</p><p><b>基差风险</b>　原始风险与对冲工具并非完全同步而产生的残余波动。</p><p>模拟保护性看跌组合，标的期末80元，执行价90元且高于市价，扣3元权利金后到期价值多少？</p><div class=\"formula\">(90)-3 ≈ 87 元</div><p>甲组合利率每升1基点损失900元，乙组合同时补偿700元，净损失多少？</p><div class=\"formula\">(900)-700 ≈ 200 元</div><h3>案例复盘 · 教学模拟</h3><p>一家企业持有价值1000万元的金属库存。市场冲击使库存估值上涨150万元，相应合约产生160万元现金支出。</p><p>账面经济变化合计负10万元，但当天出账仍是160万元。库存重估增值不等于银行存款。</p><p>若可用现金只有100万元，眼前缺口60万元。即使之后销售可以回款，也要先核对能否按时结算。</p><p>对照实物规格、交货地点、交易所异常安排和授信可用性。对于嵌入障碍期权的结构，再模拟不同路径抵达同一终价。</p>",
 "weekend": {
  "minutes": 90,
  "html": "<h3>期权策略损益图生成器；雪球结构蒙特卡洛定价</h3><p>先用以下模拟数据做两个独立的单元测试，再接入真实材料。公式中 x 代表题目变化的参数，** 表示乘方。</p><p>模拟保护性看跌组合，标的期末80元，执行价90元且高于市价，扣3元权利金后到期价值多少？</p><pre>x-3</pre><p>(90)-3 ≈ 87 元</p><details><summary>模拟保护性看跌组合，标的期末80元，执行价95元且高于市价，扣3元权利金后到期价值多少？</summary>(95)-3 ≈ 92 元</details><p>甲组合利率每升1基点损失900元，乙组合同时补偿700元，净损失多少？</p><pre>x-700</pre><p>(900)-700 ≈ 200 元</p><details><summary>甲组合利率每升1基点损失1250元，乙组合同时补偿700元，净损失多少？</summary>(1250)-700 ≈ 550 元</details><h3>研究记录</h3><p>金属企业用交易所合约管理原料风险。参考2022年镍市场压力，经济敞口相互抵消为何仍可能发生资金危机？</p><p>列出原始数据、观察日期、计量单位和缺失项。改变一个假设，比较结论。将计算与解释分开保存，记录哪条证据会使你改变判断。</p>"
 },
 "sources": [
  [
   "Financial Stability Report - July 2022",
   "https://www.bankofengland.co.uk/financial-stability-report/2022/july-2022"
  ]
 ],
 "refs": "链接供案例背景或方法延伸阅读。练习数据均为模拟，未代表实际成交或投资建议。"
};
