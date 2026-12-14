(window.FIN = window.FIN || {units:{}}).units.U47 = {
 "id": "U47",
 "title": "信用分析模型与 CDS",
 "subtitle": "Credit Analysis Models · Credit Default Swaps",
 "tagline": "案例推演与计算练习",
 "opening": "一家保险机构出售大量信用保护，参考资产尚未实际违约，为什么也可能需要现金？",
 "points": [
  "FI-8",
  "FI-9"
 ],
 "lessons": [
  {
   "id": "U47-L01",
   "title": "结构模型",
   "minutes": 4,
   "html": "<div class=\"def\"><b>structural model</b><br>A structural model connects assets and default.</div><div class=\"hook\"><p>一家保险机构出售大量信用保护，参考资产尚未实际违约，为什么也可能需要现金？</p></div><p>从企业资产价值与债务门槛的关系解释信用风险。</p><p>简单到期模型中资产不足以覆盖承诺债务时发生违约，现实还需考虑提前触发。</p><div class=\"muted small\">所属知识点 · 信用分析模型</div>",
   "checks": [
    "U47-CP-01"
   ]
  },
  {
   "id": "U47-L02",
   "title": "违约边界",
   "minutes": 4,
   "html": "<div class=\"def\"><b>default barrier</b><br>Asset value approached the default barrier.</div><p>模型中用于判断偿付状态的资产价值门槛。</p><p>即便资产均值不变，波动扩大也可能提高跌破该水平的机会。</p><h3>模拟案例 · 阅读数据</h3><p>保护合约名义规模1000万元，假设信用事件发生时回收率40%，年度保费为名义金额的1%。</p><details class=\"card\"><summary>回忆上一节 · 结构模型</summary><p>从企业资产价值与债务门槛的关系解释信用风险。简单到期模型中资产不足以覆盖承诺债务时发生违约，现实还需考虑提前触发。</p></details><div class=\"muted small\">所属知识点 · 信用分析模型</div>",
   "checks": [
    "U47-CP-02"
   ]
  },
  {
   "id": "U47-L03",
   "title": "简约模型",
   "minutes": 4,
   "html": "<div class=\"def\"><b>reduced form model</b><br>A reduced form model uses default intensity.</div><p>把违约当作具有一定发生强度的随机事件，直接从市场或历史数据估计。</p><p>它便于拟合期限结构，但不一定解释企业内部原因。</p><h3>想一想</h3><p>为何信用利差不等于违约概率？</p><details class=\"card\"><summary>对照推理过程</summary><p>简化小概率模型下利差约为违约强度乘损失率。利差120基点、损失率60%时，粗略隐含强度约2%，但报价还包含风险补偿和流动性因素。</p></details><details class=\"card\"><summary>回忆上一节 · 违约边界</summary><p>模型中用于判断偿付状态的资产价值门槛。即便资产均值不变，波动扩大也可能提高跌破该水平的机会。</p></details><div class=\"muted small\">所属知识点 · 信用分析模型</div>",
   "checks": [
    "U47-CP-03"
   ]
  },
  {
   "id": "U47-L04",
   "title": "风险强度",
   "minutes": 4,
   "html": "<div class=\"def\"><b>hazard rate</b><br>A higher hazard rate lowers survival probability.</div><p>在此前仍存续的条件下，单位时间内发生违约的瞬时速率。</p><p>恒定强度下存续概率按指数衰减，不能直接把多年强度相加当概率。</p><details class=\"card\"><summary>回忆上一节 · 简约模型</summary><p>把违约当作具有一定发生强度的随机事件，直接从市场或历史数据估计。它便于拟合期限结构，但不一定解释企业内部原因。</p></details><div class=\"muted small\">所属知识点 · 信用分析模型</div>",
   "checks": [
    "U47-CP-04"
   ]
  },
  {
   "id": "U47-L05",
   "title": "回收率",
   "minutes": 4,
   "html": "<div class=\"def\"><b>recovery rate</b><br>Collateral quality affects the recovery rate.</div><p>违约后可收回金额相对风险敞口的比例。</p><p>若清算耗时多年，计算经济损失还需考虑回收现值与法律成本。</p><h3>模拟案例 · 拆解问题</h3><details class=\"card\"><summary>回看前面的推演</summary><p>保护合约名义规模1000万元，假设信用事件发生时回收率40%，年度保费为名义金额的1%。</p></details><p>完整一年保费为10万元，若按假设发生事件则损失补偿为600万元。比较二者必须考虑发生概率、时间和保费停止条款。</p><details class=\"card\"><summary>回忆上一节 · 风险强度</summary><p>在此前仍存续的条件下，单位时间内发生违约的瞬时速率。恒定强度下存续概率按指数衰减，不能直接把多年强度相加当概率。</p></details><div class=\"muted small\">所属知识点 · 信用分析模型</div>",
   "checks": [
    "U47-CP-05"
   ]
  },
  {
   "id": "U47-L06",
   "title": "信用曲线",
   "minutes": 4,
   "html": "<div class=\"def\"><b>credit curve</b><br>Near term stress inverted the credit curve.</div><p>同一发行人不同期限信用利差或风险度量形成的结构。</p><p>短期再融资压力集中时，短端利差可能高于长端，不能只用一个评级解释。</p><h3>想一想</h3><p>结构模型与强度模型各用什么输入？</p><details class=\"card\"><summary>对照推理过程</summary><p>前者关注公司资产、杠杆和资产波动，后者可从不同期限的信用报价拟合存续概率。二者都要说明使用真实世界概率还是定价概率。</p></details><details class=\"card\"><summary>回忆上一节 · 回收率</summary><p>违约后可收回金额相对风险敞口的比例。若清算耗时多年，计算经济损失还需考虑回收现值与法律成本。</p></details><div class=\"muted small\">所属知识点 · 信用分析模型</div>",
   "checks": [
    "U47-CP-06"
   ]
  },
  {
   "id": "U47-L07",
   "title": "信用估值调整",
   "minutes": 4,
   "html": "<div class=\"def\"><b>credit valuation adjustment</b><br>Collateral can reduce the credit valuation adjustment.</div><p>为反映交易对手可能违约而对无违约合约价值所做的调整。</p><p>需结合未来正敞口、违约概率、回收和折现，敞口与违约还可能相关。</p><h3>模拟案例 · 验证假设</h3><details class=\"card\"><summary>回看前面的推演</summary><p>保护合约名义规模1000万元，假设信用事件发生时回收率40%，年度保费为名义金额的1%。</p><p>完整一年保费为10万元，若按假设发生事件则损失补偿为600万元。比较二者必须考虑发生概率、时间和保费停止条款。</p></details><p>若信用风险恶化导致合约市值对卖方不利，担保协议可能在实际违约前就要求增加抵押品。</p><details class=\"card\"><summary>回忆上一节 · 信用曲线</summary><p>同一发行人不同期限信用利差或风险度量形成的结构。短期再融资压力集中时，短端利差可能高于长端，不能只用一个评级解释。</p></details><div class=\"muted small\">所属知识点 · 信用分析模型</div>",
   "checks": [
    "U47-CP-07"
   ]
  },
  {
   "id": "U47-L08",
   "title": "信用违约互换",
   "minutes": 5,
   "html": "<div class=\"def\"><b>credit default swap</b><br>A credit default swap transfers specified credit risk.</div><p>保护买方按约定支付费用，发生合同定义的信用事件时由卖方按约定补偿。</p><p>标的股价下跌本身通常不等于触发信用事件。</p><h3>想一想</h3><p>保护合同如何核对？</p><details class=\"card\"><summary>对照推理过程</summary><p>确认参考实体、债务层级、事件定义、结算方式与支付币种。合同标的若与原债务不一致，即使发生经济损失也可能无法完全补偿。</p></details><h3>动手算 · 教学模拟</h3><p>已发生约定信用事件，名义本金1000万元，回收率35%，按面值损失结算，赔付多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">1000-10 × (35) ≈ 650 万元</div></details><div class=\"muted small\">所属知识点 · 信用违约互换</div>",
   "checks": [
    "U47-CP-08"
   ]
  },
  {
   "id": "U47-L09",
   "title": "参考实体",
   "minutes": 4,
   "html": "<div class=\"def\"><b>reference entity</b><br>The reference entity issued the debt.</div><p>信用合约所指向的债务主体。</p><p>参考公司与保护卖方可能是两家机构，前者违约触发合约，后者违约会影响赔付能力。</p><details class=\"card\"><summary>回忆上一节 · 信用违约互换</summary><p>保护买方按约定支付费用，发生合同定义的信用事件时由卖方按约定补偿。标的股价下跌本身通常不等于触发信用事件。</p></details><div class=\"muted small\">所属知识点 · 信用违约互换</div>",
   "checks": [
    "U47-CP-09"
   ]
  },
  {
   "id": "U47-L10",
   "title": "保费端",
   "minutes": 5,
   "html": "<div class=\"def\"><b>premium leg</b><br>The premium leg ends after a qualifying default.</div><p>信用保护买方在合约存续期间按约定支付费用的现金流。</p><p>公平定价需比较它和违约赔付端的预期现值，还要考虑违约后停止支付。</p><h3>模拟案例 · 形成判断</h3><details class=\"card\"><summary>回看前面的推演</summary><p>保护合约名义规模1000万元，假设信用事件发生时回收率40%，年度保费为名义金额的1%。</p><p>完整一年保费为10万元，若按假设发生事件则损失补偿为600万元。比较二者必须考虑发生概率、时间和保费停止条款。</p><p>若信用风险恶化导致合约市值对卖方不利，担保协议可能在实际违约前就要求增加抵押品。</p></details><p>把最终损失、期间资金占用和保护卖方信用分开建模。若卖方与参考实体共同承压，保护的可得性也可能下降。</p><h3>动手算 · 教学模拟</h3><p>名义本金500万元，全年未违约，保费120基点，无其他费用，年度合计保费多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">500 × (120) ÷ 10000 ≈ 6 万元</div></details><div class=\"muted small\">所属知识点 · 信用违约互换</div>",
   "checks": [
    "U47-CP-10"
   ]
  }
 ],
 "questions": [
  {
   "id": "U47-CP-01",
   "type": "mc",
   "lesson": "U47-L01",
   "kp": "FI-8",
   "diff": 1,
   "stem": "哪一项最能解释 structural model（结构模型）？",
   "options": [
    "保护买方按约定支付费用，发生合同定义的信用事件时由卖方按约定补偿",
    "模型中用于判断偿付状态的资产价值门槛",
    "从企业资产价值与债务门槛的关系解释信用风险"
   ],
   "answer": 2,
   "explain": "从企业资产价值与债务门槛的关系解释信用风险。简单到期模型中资产不足以覆盖承诺债务时发生违约，现实还需考虑提前触发。",
   "check": true
  },
  {
   "id": "U47-CP-02",
   "type": "mc",
   "lesson": "U47-L02",
   "kp": "FI-8",
   "diff": 1,
   "stem": "哪一项最能解释 default barrier（违约边界）？",
   "options": [
    "同一发行人不同期限信用利差或风险度量形成的结构",
    "模型中用于判断偿付状态的资产价值门槛",
    "信用合约所指向的债务主体"
   ],
   "answer": 1,
   "explain": "模型中用于判断偿付状态的资产价值门槛。即便资产均值不变，波动扩大也可能提高跌破该水平的机会。",
   "check": true
  },
  {
   "id": "U47-CP-03",
   "type": "mc",
   "lesson": "U47-L03",
   "kp": "FI-8",
   "diff": 1,
   "stem": "哪一项最能解释 reduced form model（简约模型）？",
   "options": [
    "为反映交易对手可能违约而对无违约合约价值所做的调整",
    "保护买方按约定支付费用，发生合同定义的信用事件时由卖方按约定补偿",
    "把违约当作具有一定发生强度的随机事件，直接从市场或历史数据估计"
   ],
   "answer": 2,
   "explain": "把违约当作具有一定发生强度的随机事件，直接从市场或历史数据估计。它便于拟合期限结构，但不一定解释企业内部原因。",
   "check": true
  },
  {
   "id": "U47-CP-04",
   "type": "mc",
   "lesson": "U47-L04",
   "kp": "FI-8",
   "diff": 1,
   "stem": "哪一项最能解释 hazard rate（风险强度）？",
   "options": [
    "为反映交易对手可能违约而对无违约合约价值所做的调整",
    "在此前仍存续的条件下，单位时间内发生违约的瞬时速率",
    "信用保护买方在合约存续期间按约定支付费用的现金流"
   ],
   "answer": 1,
   "explain": "在此前仍存续的条件下，单位时间内发生违约的瞬时速率。恒定强度下存续概率按指数衰减，不能直接把多年强度相加当概率。",
   "check": true
  },
  {
   "id": "U47-CP-05",
   "type": "mc",
   "lesson": "U47-L05",
   "kp": "FI-8",
   "diff": 1,
   "stem": "哪一项最能解释 recovery rate（回收率）？",
   "options": [
    "违约后可收回金额相对风险敞口的比例",
    "从企业资产价值与债务门槛的关系解释信用风险",
    "为反映交易对手可能违约而对无违约合约价值所做的调整"
   ],
   "answer": 0,
   "explain": "违约后可收回金额相对风险敞口的比例。若清算耗时多年，计算经济损失还需考虑回收现值与法律成本。",
   "check": true
  },
  {
   "id": "U47-CP-06",
   "type": "mc",
   "lesson": "U47-L06",
   "kp": "FI-8",
   "diff": 1,
   "stem": "哪一项最能解释 credit curve（信用曲线）？",
   "options": [
    "为反映交易对手可能违约而对无违约合约价值所做的调整",
    "在此前仍存续的条件下，单位时间内发生违约的瞬时速率",
    "同一发行人不同期限信用利差或风险度量形成的结构"
   ],
   "answer": 2,
   "explain": "同一发行人不同期限信用利差或风险度量形成的结构。短期再融资压力集中时，短端利差可能高于长端，不能只用一个评级解释。",
   "check": true
  },
  {
   "id": "U47-CP-07",
   "type": "mc",
   "lesson": "U47-L07",
   "kp": "FI-8",
   "diff": 1,
   "stem": "哪一项最能解释 credit valuation adjustment（信用估值调整）？",
   "options": [
    "同一发行人不同期限信用利差或风险度量形成的结构",
    "把违约当作具有一定发生强度的随机事件，直接从市场或历史数据估计",
    "为反映交易对手可能违约而对无违约合约价值所做的调整"
   ],
   "answer": 2,
   "explain": "为反映交易对手可能违约而对无违约合约价值所做的调整。需结合未来正敞口、违约概率、回收和折现，敞口与违约还可能相关。",
   "check": true
  },
  {
   "id": "U47-CP-08",
   "type": "mc",
   "lesson": "U47-L08",
   "kp": "FI-9",
   "diff": 1,
   "stem": "哪一项最能解释 credit default swap（信用违约互换）？",
   "options": [
    "为反映交易对手可能违约而对无违约合约价值所做的调整",
    "违约后可收回金额相对风险敞口的比例",
    "保护买方按约定支付费用，发生合同定义的信用事件时由卖方按约定补偿"
   ],
   "answer": 2,
   "explain": "保护买方按约定支付费用，发生合同定义的信用事件时由卖方按约定补偿。标的股价下跌本身通常不等于触发信用事件。",
   "check": true
  },
  {
   "id": "U47-CP-09",
   "type": "mc",
   "lesson": "U47-L09",
   "kp": "FI-9",
   "diff": 1,
   "stem": "哪一项最能解释 reference entity（参考实体）？",
   "options": [
    "在此前仍存续的条件下，单位时间内发生违约的瞬时速率",
    "信用合约所指向的债务主体",
    "同一发行人不同期限信用利差或风险度量形成的结构"
   ],
   "answer": 1,
   "explain": "信用合约所指向的债务主体。参考公司与保护卖方可能是两家机构，前者违约触发合约，后者违约会影响赔付能力。",
   "check": true
  },
  {
   "id": "U47-CP-10",
   "type": "mc",
   "lesson": "U47-L10",
   "kp": "FI-9",
   "diff": 1,
   "stem": "哪一项最能解释 premium leg（保费端）？",
   "options": [
    "信用保护买方在合约存续期间按约定支付费用的现金流",
    "为反映交易对手可能违约而对无违约合约价值所做的调整",
    "同一发行人不同期限信用利差或风险度量形成的结构"
   ],
   "answer": 0,
   "explain": "信用保护买方在合约存续期间按约定支付费用的现金流。公平定价需比较它和违约赔付端的预期现值，还要考虑违约后停止支付。",
   "check": true
  },
  {
   "id": "U47-MC-01",
   "type": "mc",
   "lesson": "U47-L01",
   "kp": "FI-8",
   "diff": 2,
   "stem": "简单到期模型中资产不足以覆盖承诺债务时发生违约，现实还需考虑提前触发。<br>这段话对应哪个概念？",
   "options": [
    "信用曲线",
    "结构模型",
    "回收率"
   ],
   "answer": 1,
   "explain": "<b>结构模型</b>。简单到期模型中资产不足以覆盖承诺债务时发生违约，现实还需考虑提前触发。<br>结构模型：从企业资产价值与债务门槛的关系解释信用风险。<br>回收率：违约后可收回金额相对风险敞口的比例。<br>信用曲线：同一发行人不同期限信用利差或风险度量形成的结构。"
  },
  {
   "id": "U47-MC-02",
   "type": "mc",
   "lesson": "U47-L02",
   "kp": "FI-8",
   "diff": 2,
   "stem": "即便资产均值不变，波动扩大也可能提高跌破该水平的机会。<br>这段话对应哪个概念？",
   "options": [
    "违约边界",
    "参考实体",
    "信用曲线"
   ],
   "answer": 0,
   "explain": "<b>违约边界</b>。即便资产均值不变，波动扩大也可能提高跌破该水平的机会。<br>违约边界：模型中用于判断偿付状态的资产价值门槛。<br>信用曲线：同一发行人不同期限信用利差或风险度量形成的结构。<br>参考实体：信用合约所指向的债务主体。"
  },
  {
   "id": "U47-MC-03",
   "type": "mc",
   "lesson": "U47-L03",
   "kp": "FI-8",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>A reduced form model uses default intensity.</i><br>其中的核心术语指什么？",
   "options": [
    "信用曲线",
    "回收率",
    "简约模型"
   ],
   "answer": 2,
   "explain": "<b>简约模型</b>。它便于拟合期限结构，但不一定解释企业内部原因。<br>简约模型：把违约当作具有一定发生强度的随机事件，直接从市场或历史数据估计。<br>回收率：违约后可收回金额相对风险敞口的比例。<br>信用曲线：同一发行人不同期限信用利差或风险度量形成的结构。"
  },
  {
   "id": "U47-MC-04",
   "type": "mc",
   "lesson": "U47-L04",
   "kp": "FI-8",
   "diff": 2,
   "stem": "恒定强度下存续概率按指数衰减，不能直接把多年强度相加当概率。<br>这段话对应哪个概念？",
   "options": [
    "信用违约互换",
    "风险强度",
    "回收率"
   ],
   "answer": 1,
   "explain": "<b>风险强度</b>。恒定强度下存续概率按指数衰减，不能直接把多年强度相加当概率。<br>风险强度：在此前仍存续的条件下，单位时间内发生违约的瞬时速率。<br>回收率：违约后可收回金额相对风险敞口的比例。<br>信用违约互换：保护买方按约定支付费用，发生合同定义的信用事件时由卖方按约定补偿。"
  },
  {
   "id": "U47-MC-05",
   "type": "mc",
   "lesson": "U47-L05",
   "kp": "FI-8",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Fraction of exposure recovered after default.",
   "options": [
    "recovery rate",
    "reduced form model",
    "premium leg"
   ],
   "answer": 0,
   "explain": "<b>回收率</b>。若清算耗时多年，计算经济损失还需考虑回收现值与法律成本。<br>简约模型：把违约当作具有一定发生强度的随机事件，直接从市场或历史数据估计。<br>回收率：违约后可收回金额相对风险敞口的比例。<br>保费端：信用保护买方在合约存续期间按约定支付费用的现金流。"
  },
  {
   "id": "U47-MC-06",
   "type": "mc",
   "lesson": "U47-L06",
   "kp": "FI-8",
   "diff": 2,
   "stem": "短期再融资压力集中时，短端利差可能高于长端，不能只用一个评级解释。<br>这段话对应哪个概念？",
   "options": [
    "违约边界",
    "简约模型",
    "信用曲线"
   ],
   "answer": 2,
   "explain": "<b>信用曲线</b>。短期再融资压力集中时，短端利差可能高于长端，不能只用一个评级解释。<br>违约边界：模型中用于判断偿付状态的资产价值门槛。<br>简约模型：把违约当作具有一定发生强度的随机事件，直接从市场或历史数据估计。<br>信用曲线：同一发行人不同期限信用利差或风险度量形成的结构。"
  },
  {
   "id": "U47-MC-07",
   "type": "mc",
   "lesson": "U47-L07",
   "kp": "FI-8",
   "diff": 2,
   "stem": "需结合未来正敞口、违约概率、回收和折现，敞口与违约还可能相关。<br>这段话对应哪个概念？",
   "options": [
    "参考实体",
    "信用估值调整",
    "保费端"
   ],
   "answer": 1,
   "explain": "<b>信用估值调整</b>。需结合未来正敞口、违约概率、回收和折现，敞口与违约还可能相关。<br>信用估值调整：为反映交易对手可能违约而对无违约合约价值所做的调整。<br>参考实体：信用合约所指向的债务主体。<br>保费端：信用保护买方在合约存续期间按约定支付费用的现金流。"
  },
  {
   "id": "U47-MC-08",
   "type": "mc",
   "lesson": "U47-L08",
   "kp": "FI-9",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>A credit default swap transfers specified credit risk.</i><br>其中的核心术语指什么？",
   "options": [
    "信用违约互换",
    "结构模型",
    "回收率"
   ],
   "answer": 0,
   "explain": "<b>信用违约互换</b>。标的股价下跌本身通常不等于触发信用事件。<br>结构模型：从企业资产价值与债务门槛的关系解释信用风险。<br>回收率：违约后可收回金额相对风险敞口的比例。<br>信用违约互换：保护买方按约定支付费用，发生合同定义的信用事件时由卖方按约定补偿。"
  },
  {
   "id": "U47-MC-09",
   "type": "mc",
   "lesson": "U47-L09",
   "kp": "FI-9",
   "diff": 2,
   "stem": "参考公司与保护卖方可能是两家机构，前者违约触发合约，后者违约会影响赔付能力。<br>这段话对应哪个概念？",
   "options": [
    "信用曲线",
    "结构模型",
    "参考实体"
   ],
   "answer": 2,
   "explain": "<b>参考实体</b>。参考公司与保护卖方可能是两家机构，前者违约触发合约，后者违约会影响赔付能力。<br>结构模型：从企业资产价值与债务门槛的关系解释信用风险。<br>信用曲线：同一发行人不同期限信用利差或风险度量形成的结构。<br>参考实体：信用合约所指向的债务主体。"
  },
  {
   "id": "U47-MC-10",
   "type": "mc",
   "lesson": "U47-L10",
   "kp": "FI-9",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Stream of fees paid for protection.",
   "options": [
    "credit curve",
    "hazard rate",
    "premium leg"
   ],
   "answer": 2,
   "explain": "<b>保费端</b>。公平定价需比较它和违约赔付端的预期现值，还要考虑违约后停止支付。<br>风险强度：在此前仍存续的条件下，单位时间内发生违约的瞬时速率。<br>信用曲线：同一发行人不同期限信用利差或风险度量形成的结构。<br>保费端：信用保护买方在合约存续期间按约定支付费用的现金流。"
  },
  {
   "id": "U47-CS-01",
   "type": "mc",
   "lesson": "U47-L10",
   "kp": "FI-9",
   "diff": 3,
   "stem": "对本案例「信用分析模型与 CDS」，最合理的判断是什么？",
   "options": [
    "市值变化和抵押品条款可能提前触发资金需求",
    "收到保费等于无条件利润",
    "只有最终违约日才会发生任何收付"
   ],
   "answer": 0,
   "explain": "市值变化和抵押品条款可能提前触发资金需求。从企业资产价值与债务门槛的关系解释信用风险。简单到期模型中资产不足以覆盖承诺债务时发生违约，现实还需考虑提前触发。",
   "caseId": "main"
  },
  {
   "id": "U47-CS-02",
   "type": "mc",
   "lesson": "U47-L08",
   "kp": "FI-9",
   "diff": 2,
   "stem": "已发生约定信用事件，名义本金1000万元，回收率35%，按面值损失结算，赔付多少？",
   "options": [
    "780万元",
    "910万元",
    "650万元"
   ],
   "answer": 2,
   "explain": "1000-10 × (35) ≈ 650 万元",
   "caseId": "main"
  },
  {
   "id": "U47-NUM-01",
   "kp": "FI-9",
   "type": "num",
   "lesson": "U47-L08",
   "stem": "已发生约定信用事件，名义本金1000万元，回收率60%，按面值损失结算，赔付多少？ 输入数值，保留两位小数。",
   "answer": 400.0,
   "tol": 0.00501,
   "unit": "万元",
   "explain": "1000-10 × (60) ≈ 400 万元",
   "diff": 2
  },
  {
   "id": "U47-CS-03",
   "type": "mc",
   "lesson": "U47-L10",
   "kp": "FI-9",
   "diff": 2,
   "stem": "名义本金500万元，全年未违约，保费120基点，无其他费用，年度合计保费多少？",
   "options": [
    "7.2万元",
    "6万元",
    "8.4万元"
   ],
   "answer": 1,
   "explain": "500 × (120) ÷ 10000 ≈ 6 万元",
   "caseId": "main"
  },
  {
   "id": "U47-NUM-02",
   "kp": "FI-9",
   "type": "num",
   "lesson": "U47-L10",
   "stem": "名义本金500万元，全年未违约，保费250基点，无其他费用，年度合计保费多少？ 输入数值，保留两位小数。",
   "answer": 12.5,
   "tol": 0.00501,
   "unit": "万元",
   "explain": "500 × (250) ÷ 10000 ≈ 12.5 万元",
   "diff": 2
  },
  {
   "id": "U47-OPEN-01",
   "type": "open",
   "kp": "FI-9",
   "lesson": "U47-L10",
   "diff": 3,
   "stem": "一家保险机构出售大量信用保护，参考资产尚未实际违约，为什么也可能需要现金？请用两条证据回应「只有最终违约日才会发生任何收付」，并指出还需要哪些数据。",
   "reference": "市值变化和抵押品条款可能提前触发资金需求。<br>保护合约名义规模1000万元，假设信用事件发生时回收率40%，年度保费为名义金额的1%。<br>完整一年保费为10万元，若按假设发生事件则损失补偿为600万元。比较二者必须考虑发生概率、时间和保费停止条款。<br>若信用风险恶化导致合约市值对卖方不利，担保协议可能在实际违约前就要求增加抵押品。<br>把最终损失、期间资金占用和保护卖方信用分开建模。若卖方与参考实体共同承压，保护的可得性也可能下降。<br>可交付成果：简约模型违约概率 + CDS 利差估算"
  }
 ],
 "cards": [
  {
   "id": "U47-C-01",
   "lesson": "U47-L01",
   "front": "简单到期模型中资产不足以覆盖承诺债务时发生违约，现实还需考虑提前触发。<br>这里最相关的概念是什么？",
   "back": "<b>结构模型</b> · structural model /ˈstɹəktʃɝəl ˈmɑdəl/<br>从企业资产价值与债务门槛的关系解释信用风险。"
  },
  {
   "id": "U47-C-02",
   "lesson": "U47-L02",
   "front": "即便资产均值不变，波动扩大也可能提高跌破该水平的机会。<br>这里最相关的概念是什么？",
   "back": "<b>违约边界</b> · default barrier /dɪˈfɔlt ˈbæɹiɝ/<br>模型中用于判断偿付状态的资产价值门槛。"
  },
  {
   "id": "U47-C-03",
   "lesson": "U47-L03",
   "front": "它便于拟合期限结构，但不一定解释企业内部原因。<br>这里最相关的概念是什么？",
   "back": "<b>简约模型</b> · reduced form model /ɹəˈdust ˈfɔɹm ˈmɑdəl/<br>把违约当作具有一定发生强度的随机事件，直接从市场或历史数据估计。"
  },
  {
   "id": "U47-C-04",
   "lesson": "U47-L04",
   "front": "恒定强度下存续概率按指数衰减，不能直接把多年强度相加当概率。<br>这里最相关的概念是什么？",
   "back": "<b>风险强度</b> · hazard rate /ˈhæzɝd ˈɹeɪt/<br>在此前仍存续的条件下，单位时间内发生违约的瞬时速率。"
  },
  {
   "id": "U47-C-05",
   "lesson": "U47-L05",
   "front": "若清算耗时多年，计算经济损失还需考虑回收现值与法律成本。<br>这里最相关的概念是什么？",
   "back": "<b>回收率</b> · recovery rate /ɹɪˈkəvɝi ˈɹeɪt/<br>违约后可收回金额相对风险敞口的比例。"
  },
  {
   "id": "U47-C-06",
   "lesson": "U47-L06",
   "front": "短期再融资压力集中时，短端利差可能高于长端，不能只用一个评级解释。<br>这里最相关的概念是什么？",
   "back": "<b>信用曲线</b> · credit curve /ˈkɹɛdət ˈkɝv/<br>同一发行人不同期限信用利差或风险度量形成的结构。"
  },
  {
   "id": "U47-C-07",
   "lesson": "U47-L07",
   "front": "需结合未来正敞口、违约概率、回收和折现，敞口与违约还可能相关。<br>这里最相关的概念是什么？",
   "back": "<b>信用估值调整</b> · credit valuation adjustment /ˈkɹɛdət væljuˈeɪʃən əˈdʒʌstmənt/<br>为反映交易对手可能违约而对无违约合约价值所做的调整。"
  },
  {
   "id": "U47-C-08",
   "lesson": "U47-L08",
   "front": "标的股价下跌本身通常不等于触发信用事件。<br>这里最相关的概念是什么？",
   "back": "<b>信用违约互换</b> · credit default swap /ˈkɹɛdət dɪˈfɔlt ˈswɑp/<br>保护买方按约定支付费用，发生合同定义的信用事件时由卖方按约定补偿。"
  },
  {
   "id": "U47-C-09",
   "lesson": "U47-L09",
   "front": "参考公司与保护卖方可能是两家机构，前者违约触发合约，后者违约会影响赔付能力。<br>这里最相关的概念是什么？",
   "back": "<b>参考实体</b> · reference entity /ˈɹɛfɝəns ˈɛntəti/<br>信用合约所指向的债务主体。"
  },
  {
   "id": "U47-C-10",
   "lesson": "U47-L10",
   "front": "公平定价需比较它和违约赔付端的预期现值，还要考虑违约后停止支付。<br>这里最相关的概念是什么？",
   "back": "<b>保费端</b> · premium leg /ˈpɹimiəm ˈlɛɡ/<br>信用保护买方在合约存续期间按约定支付费用的现金流。"
  }
 ],
 "terms": [
  {
   "id": "T-U47-01",
   "kp": "FI-8",
   "lesson": "U47-L01",
   "zh": "结构模型",
   "en": "structural model",
   "ipa": "/ˈstɹəktʃɝəl ˈmɑdəl/",
   "def_zh": "从企业资产价值与债务门槛的关系解释信用风险。简单到期模型中资产不足以覆盖承诺债务时发生违约，现实还需考虑提前触发。",
   "def_en": "Credit model based on borrower asset values.",
   "ex": "A structural model connects assets and default."
  },
  {
   "id": "T-U47-02",
   "kp": "FI-8",
   "lesson": "U47-L02",
   "zh": "违约边界",
   "en": "default barrier",
   "ipa": "/dɪˈfɔlt ˈbæɹiɝ/",
   "def_zh": "模型中用于判断偿付状态的资产价值门槛。即便资产均值不变，波动扩大也可能提高跌破该水平的机会。",
   "def_en": "Asset threshold used to model default.",
   "ex": "Asset value approached the default barrier."
  },
  {
   "id": "T-U47-03",
   "kp": "FI-8",
   "lesson": "U47-L03",
   "zh": "简约模型",
   "en": "reduced form model",
   "ipa": "/ɹəˈdust ˈfɔɹm ˈmɑdəl/",
   "def_zh": "把违约当作具有一定发生强度的随机事件，直接从市场或历史数据估计。它便于拟合期限结构，但不一定解释企业内部原因。",
   "def_en": "Credit model based on event intensity.",
   "ex": "A reduced form model uses default intensity."
  },
  {
   "id": "T-U47-04",
   "kp": "FI-8",
   "lesson": "U47-L04",
   "zh": "风险强度",
   "en": "hazard rate",
   "ipa": "/ˈhæzɝd ˈɹeɪt/",
   "def_zh": "在此前仍存续的条件下，单位时间内发生违约的瞬时速率。恒定强度下存续概率按指数衰减，不能直接把多年强度相加当概率。",
   "def_en": "Conditional instantaneous rate of default.",
   "ex": "A higher hazard rate lowers survival probability."
  },
  {
   "id": "T-U47-05",
   "kp": "FI-8",
   "lesson": "U47-L05",
   "zh": "回收率",
   "en": "recovery rate",
   "ipa": "/ɹɪˈkəvɝi ˈɹeɪt/",
   "def_zh": "违约后可收回金额相对风险敞口的比例。若清算耗时多年，计算经济损失还需考虑回收现值与法律成本。",
   "def_en": "Fraction of exposure recovered after default.",
   "ex": "Collateral quality affects the recovery rate."
  },
  {
   "id": "T-U47-06",
   "kp": "FI-8",
   "lesson": "U47-L06",
   "zh": "信用曲线",
   "en": "credit curve",
   "ipa": "/ˈkɹɛdət ˈkɝv/",
   "def_zh": "同一发行人不同期限信用利差或风险度量形成的结构。短期再融资压力集中时，短端利差可能高于长端，不能只用一个评级解释。",
   "def_en": "Relation between credit spreads and maturity.",
   "ex": "Near term stress inverted the credit curve."
  },
  {
   "id": "T-U47-07",
   "kp": "FI-8",
   "lesson": "U47-L07",
   "zh": "信用估值调整",
   "en": "credit valuation adjustment",
   "ipa": "/ˈkɹɛdət væljuˈeɪʃən əˈdʒʌstmənt/",
   "def_zh": "为反映交易对手可能违约而对无违约合约价值所做的调整。需结合未来正敞口、违约概率、回收和折现，敞口与违约还可能相关。",
   "def_en": "Adjustment for potential counterparty default.",
   "ex": "Collateral can reduce the credit valuation adjustment."
  },
  {
   "id": "T-U47-08",
   "kp": "FI-9",
   "lesson": "U47-L08",
   "zh": "信用违约互换",
   "en": "credit default swap",
   "ipa": "/ˈkɹɛdət dɪˈfɔlt ˈswɑp/",
   "def_zh": "保护买方按约定支付费用，发生合同定义的信用事件时由卖方按约定补偿。标的股价下跌本身通常不等于触发信用事件。",
   "def_en": "Contract transferring defined credit event risk.",
   "ex": "A credit default swap transfers specified credit risk."
  },
  {
   "id": "T-U47-09",
   "kp": "FI-9",
   "lesson": "U47-L09",
   "zh": "参考实体",
   "en": "reference entity",
   "ipa": "/ˈɹɛfɝəns ˈɛntəti/",
   "def_zh": "信用合约所指向的债务主体。参考公司与保护卖方可能是两家机构，前者违约触发合约，后者违约会影响赔付能力。",
   "def_en": "Borrower named in a credit contract.",
   "ex": "The reference entity issued the debt."
  },
  {
   "id": "T-U47-10",
   "kp": "FI-9",
   "lesson": "U47-L10",
   "zh": "保费端",
   "en": "premium leg",
   "ipa": "/ˈpɹimiəm ˈlɛɡ/",
   "def_zh": "信用保护买方在合约存续期间按约定支付费用的现金流。公平定价需比较它和违约赔付端的预期现值，还要考虑违约后停止支付。",
   "def_en": "Stream of fees paid for protection.",
   "ex": "The premium leg ends after a qualifying default."
  }
 ],
 "cases": {
  "main": "一家保险机构出售大量信用保护，参考资产尚未实际违约，为什么也可能需要现金？<br>以下为教学模拟，按各题独立给定的数据作答。"
 },
 "summary": "<h1>信用分析模型与 CDS</h1><p>一家保险机构出售大量信用保护，参考资产尚未实际违约，为什么也可能需要现金？</p><div class=\"tip\">市值变化和抵押品条款可能提前触发资金需求。</div><p><b>结构模型</b>　从企业资产价值与债务门槛的关系解释信用风险。</p><p><b>违约边界</b>　模型中用于判断偿付状态的资产价值门槛。</p><p><b>简约模型</b>　把违约当作具有一定发生强度的随机事件，直接从市场或历史数据估计。</p><p><b>风险强度</b>　在此前仍存续的条件下，单位时间内发生违约的瞬时速率。</p><p><b>回收率</b>　违约后可收回金额相对风险敞口的比例。</p><p><b>信用曲线</b>　同一发行人不同期限信用利差或风险度量形成的结构。</p><p><b>信用估值调整</b>　为反映交易对手可能违约而对无违约合约价值所做的调整。</p><p><b>信用违约互换</b>　保护买方按约定支付费用，发生合同定义的信用事件时由卖方按约定补偿。</p><p><b>参考实体</b>　信用合约所指向的债务主体。</p><p><b>保费端</b>　信用保护买方在合约存续期间按约定支付费用的现金流。</p><p>已发生约定信用事件，名义本金1000万元，回收率35%，按面值损失结算，赔付多少？</p><div class=\"formula\">1000-10 × (35) ≈ 650 万元</div><p>名义本金500万元，全年未违约，保费120基点，无其他费用，年度合计保费多少？</p><div class=\"formula\">500 × (120) ÷ 10000 ≈ 6 万元</div><h3>案例复盘 · 教学模拟</h3><p>保护合约名义规模1000万元，假设信用事件发生时回收率40%，年度保费为名义金额的1%。</p><p>完整一年保费为10万元，若按假设发生事件则损失补偿为600万元。比较二者必须考虑发生概率、时间和保费停止条款。</p><p>若信用风险恶化导致合约市值对卖方不利，担保协议可能在实际违约前就要求增加抵押品。</p><p>把最终损失、期间资金占用和保护卖方信用分开建模。若卖方与参考实体共同承压，保护的可得性也可能下降。</p>",
 "weekend": {
  "minutes": 90,
  "html": "<h3>简约模型违约概率 + CDS 利差估算</h3><p>先用以下模拟数据做两个独立的单元测试，再接入真实材料。公式中 x 代表题目变化的参数，** 表示乘方。</p><p>已发生约定信用事件，名义本金1000万元，回收率35%，按面值损失结算，赔付多少？</p><pre>1000-10*x</pre><p>1000-10 × (35) ≈ 650 万元</p><details><summary>已发生约定信用事件，名义本金1000万元，回收率60%，按面值损失结算，赔付多少？</summary>1000-10 × (60) ≈ 400 万元</details><p>名义本金500万元，全年未违约，保费120基点，无其他费用，年度合计保费多少？</p><pre>500*x/10000</pre><p>500 × (120) ÷ 10000 ≈ 6 万元</p><details><summary>名义本金500万元，全年未违约，保费250基点，无其他费用，年度合计保费多少？</summary>500 × (250) ÷ 10000 ≈ 12.5 万元</details><h3>研究记录</h3><p>一家保险机构出售大量信用保护，参考资产尚未实际违约，为什么也可能需要现金？</p><p>列出原始数据、观察日期、计量单位和缺失项。改变一个假设，比较结论。将计算与解释分开保存，记录哪条证据会使你改变判断。</p>"
 },
 "sources": [
  [
   "Glossary",
   "https://data.bis.org/help/glossary?item=Credit+default+swaps"
  ]
 ],
 "refs": "链接供案例背景或方法延伸阅读。练习数据均为模拟，未代表实际成交或投资建议。"
};
