(window.FIN = window.FIN || {units:{}}).units.U28 = {
 "id": "U28",
 "title": "债券基础：特征、定价与收益率",
 "subtitle": "Fixed-Income Instruments & Markets · Bond Pricing, Yields & Term Structure Basics",
 "tagline": "案例推演与计算练习",
 "opening": "同一天两张相同面值国债，票息较高的报价也更高。选票息最高的那张就能得到最高收益吗？",
 "points": [
  "FI-1",
  "FI-2"
 ],
 "lessons": [
  {
   "id": "U28-L01",
   "title": "面值",
   "minutes": 4,
   "html": "<div class=\"def\"><b>face value</b><br>Face value differs from market price.</div><div class=\"hook\"><p>同一天两张相同面值国债，票息较高的报价也更高。选票息最高的那张就能得到最高收益吗？</p></div><p>债券约定作为计息或到期偿还依据的本金金额。</p><p>按100元面值发行的普通债可在二级市场以95元成交，合同本金不会因此改成95元。</p><div class=\"muted small\">所属知识点 · 债券特征与市场</div>",
   "checks": [
    "U28-CP-01"
   ]
  },
  {
   "id": "U28-L02",
   "title": "票面利率",
   "minutes": 4,
   "html": "<div class=\"def\"><b>coupon rate</b><br>The coupon rate determines promised interest.</div><p>计算合同年度票息相对面值的比例。</p><p>面值100元、年票息率4%、半年付息时通常每次付2元，购买价格不影响约定票息。</p><h3>模拟案例 · 阅读数据</h3><p>两张债一年后到期，面值都为100元。甲付息5元，现价105元；乙付息2元，现价100元，无其他收付。</p><details class=\"card\"><summary>回忆上一节 · 面值</summary><p>债券约定作为计息或到期偿还依据的本金金额。按100元面值发行的普通债可在二级市场以95元成交，合同本金不会因此改成95元。</p></details><div class=\"muted small\">所属知识点 · 债券特征与市场</div>",
   "checks": [
    "U28-CP-02"
   ]
  },
  {
   "id": "U28-L03",
   "title": "到期日",
   "minutes": 4,
   "html": "<div class=\"def\"><b>maturity date</b><br>The maturity date appears in the contract.</div><p>合约规定偿还剩余本金的日期。</p><p>若附提前赎回或分期还本条款，实际现金流可能早于这一日结束。</p><h3>想一想</h3><p>两年票息债怎么用零息曲线估价？</p><details class=\"card\"><summary>对照推理过程</summary><p>面值100、年票息4，一年零息率3%、两年4%，价格等于4÷1.03加104÷1.04²，约100.04。每笔按匹配期限折现。</p></details><details class=\"card\"><summary>回忆上一节 · 票面利率</summary><p>计算合同年度票息相对面值的比例。面值100元、年票息率4%、半年付息时通常每次付2元，购买价格不影响约定票息。</p></details><div class=\"muted small\">所属知识点 · 债券特征与市场</div>",
   "checks": [
    "U28-CP-03"
   ]
  },
  {
   "id": "U28-L04",
   "title": "债券契约条款",
   "minutes": 4,
   "html": "<div class=\"def\"><b>covenant</b><br>A covenant limits additional borrowing.</div><p>要求发行人履行承诺或限制特定行为的约定。</p><p>发行时核对新增担保债限制，二级市场转手后仍要关注触发条件。</p><details class=\"card\"><summary>回忆上一节 · 到期日</summary><p>合约规定偿还剩余本金的日期。若附提前赎回或分期还本条款，实际现金流可能早于这一日结束。</p></details><div class=\"muted small\">所属知识点 · 债券特征与市场</div>",
   "checks": [
    "U28-CP-04"
   ]
  },
  {
   "id": "U28-L05",
   "title": "可赎回债",
   "minutes": 4,
   "html": "<div class=\"def\"><b>callable bond</b><br>A callable bond may mature early.</div><p>发行人在约定条件下可提前偿还的债券。</p><p>市场利率下降时发行人可能再融资，持有人将面临以更低利率重新配置的风险。</p><h3>模拟案例 · 拆解问题</h3><details class=\"card\"><summary>回看前面的推演</summary><p>两张债一年后到期，面值都为100元。甲付息5元，现价105元；乙付息2元，现价100元，无其他收付。</p></details><p>甲到期收105元，回报为零。乙到期收102元，回报为2%。高票息没有抵消购买时支付的溢价。</p><details class=\"card\"><summary>回忆上一节 · 债券契约条款</summary><p>要求发行人履行承诺或限制特定行为的约定。发行时核对新增担保债限制，二级市场转手后仍要关注触发条件。</p></details><div class=\"muted small\">所属知识点 · 债券特征与市场</div>",
   "checks": [
    "U28-CP-05"
   ]
  },
  {
   "id": "U28-L06",
   "title": "到期收益率",
   "minutes": 5,
   "html": "<div class=\"def\"><b>yield to maturity</b><br>Yield to maturity falls when price rises.</div><p>使未来承诺现金流现值等于买入全价的单一折现率。</p><p>若发生违约、提前出售或票息再投资利率变化，实际复合收益可能偏离它。</p><h3>想一想</h3><p>净价和全价如何对账？</p><details class=\"card\"><summary>对照推理过程</summary><p>半年付息3元，已过半个计息期，按简化等比例计息，应计约1.5元。净价99元时全价100.5元，实际计算要查日数规则。</p></details><h3>动手算 · 教学模拟</h3><p>一年后唯一收款105元，今日全价100元，持有至到期且足额偿付，收益率多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">(105 ÷ (100)-1) × 100 ≈ 5 %</div></details><div class=\"muted small\">所属知识点 · 债券定价、收益率与利率曲线</div>",
   "checks": [
    "U28-CP-06"
   ]
  },
  {
   "id": "U28-L07",
   "title": "应计利息",
   "minutes": 4,
   "html": "<div class=\"def\"><b>accrued interest</b><br>Accrued interest increases between coupon dates.</div><p>从上次付息日到结算日按约定日数规则累积的利息。</p><p>正常含息交易中买方先补给卖方，再于付息日取得整期票息。</p><h3>模拟案例 · 验证假设</h3><details class=\"card\"><summary>回看前面的推演</summary><p>两张债一年后到期，面值都为100元。甲付息5元，现价105元；乙付息2元，现价100元，无其他收付。</p><p>甲到期收105元，回报为零。乙到期收102元，回报为2%。高票息没有抵消购买时支付的溢价。</p></details><p>把期限拉长后，需逐笔按时间折现并检查再投资。二级市场还要用含息成交价而非只用净价。</p><details class=\"card\"><summary>回忆上一节 · 到期收益率</summary><p>使未来承诺现金流现值等于买入全价的单一折现率。若发生违约、提前出售或票息再投资利率变化，实际复合收益可能偏离它。</p></details><div class=\"muted small\">所属知识点 · 债券定价、收益率与利率曲线</div>",
   "checks": [
    "U28-CP-07"
   ]
  },
  {
   "id": "U28-L08",
   "title": "净价",
   "minutes": 4,
   "html": "<div class=\"def\"><b>clean price</b><br>Clean price excludes accrued interest.</div><p>不含应计利息的债券报价，便于比较不同时点的市场变动。</p><p>报价99元且应计利息1.2元时，全价为100.2元。</p><h3>想一想</h3><p>为什么高票息债可能提前结束？</p><details class=\"card\"><summary>对照推理过程</summary><p>若发行人有赎回权，降息后可能按条款提前偿还。比较到期与可赎回情景，分别计算时间和收款，不把合同最长期限当保证。</p></details><details class=\"card\"><summary>回忆上一节 · 应计利息</summary><p>从上次付息日到结算日按约定日数规则累积的利息。正常含息交易中买方先补给卖方，再于付息日取得整期票息。</p></details><div class=\"muted small\">所属知识点 · 债券定价、收益率与利率曲线</div>",
   "checks": [
    "U28-CP-08"
   ]
  },
  {
   "id": "U28-L09",
   "title": "全价",
   "minutes": 4,
   "html": "<div class=\"def\"><b>dirty price</b><br>Dirty price includes accrued interest.</div><p>实际结算口径下包含应计利息的价格。</p><p>用未来票息和本金折现时要对齐结算日，计算结果先与含息价格比较。</p><details class=\"card\"><summary>回忆上一节 · 净价</summary><p>不含应计利息的债券报价，便于比较不同时点的市场变动。报价99元且应计利息1.2元时，全价为100.2元。</p></details><div class=\"muted small\">所属知识点 · 债券定价、收益率与利率曲线</div>",
   "checks": [
    "U28-CP-09"
   ]
  },
  {
   "id": "U28-L10",
   "title": "收益率利差",
   "minutes": 5,
   "html": "<div class=\"def\"><b>yield spread</b><br>The yield spread widened during stress.</div><p>某券收益率超过可比基准收益率的差额。</p><p>比较期限、币种或嵌入期权不一致的债券时，利差不能全部解释为信用风险。</p><h3>模拟案例 · 形成判断</h3><details class=\"card\"><summary>回看前面的推演</summary><p>两张债一年后到期，面值都为100元。甲付息5元，现价105元；乙付息2元，现价100元，无其他收付。</p><p>甲到期收105元，回报为零。乙到期收102元，回报为2%。高票息没有抵消购买时支付的溢价。</p><p>把期限拉长后，需逐笔按时间折现并检查再投资。二级市场还要用含息成交价而非只用净价。</p></details><p>记录发行时的合同条件与今天的市场条件，判断报价变化来自基准利率、信用利差还是嵌入期权。</p><h3>动手算 · 教学模拟</h3><p>债券净价99元，结算应计利息1.2元，全价多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">99+(1.2) ≈ 100.2 元</div></details><div class=\"muted small\">所属知识点 · 债券定价、收益率与利率曲线</div>",
   "checks": [
    "U28-CP-10"
   ]
  }
 ],
 "questions": [
  {
   "id": "U28-CP-01",
   "type": "mc",
   "lesson": "U28-L01",
   "kp": "FI-1",
   "diff": 1,
   "stem": "哪一项最能解释 face value（面值）？",
   "options": [
    "要求发行人履行承诺或限制特定行为的约定",
    "不含应计利息的债券报价，便于比较不同时点的市场变动",
    "债券约定作为计息或到期偿还依据的本金金额"
   ],
   "answer": 2,
   "explain": "债券约定作为计息或到期偿还依据的本金金额。按100元面值发行的普通债可在二级市场以95元成交，合同本金不会因此改成95元。",
   "check": true
  },
  {
   "id": "U28-CP-02",
   "type": "mc",
   "lesson": "U28-L02",
   "kp": "FI-1",
   "diff": 1,
   "stem": "哪一项最能解释 coupon rate（票面利率）？",
   "options": [
    "某券收益率超过可比基准收益率的差额",
    "发行人在约定条件下可提前偿还的债券",
    "计算合同年度票息相对面值的比例"
   ],
   "answer": 2,
   "explain": "计算合同年度票息相对面值的比例。面值100元、年票息率4%、半年付息时通常每次付2元，购买价格不影响约定票息。",
   "check": true
  },
  {
   "id": "U28-CP-03",
   "type": "mc",
   "lesson": "U28-L03",
   "kp": "FI-1",
   "diff": 1,
   "stem": "哪一项最能解释 maturity date（到期日）？",
   "options": [
    "计算合同年度票息相对面值的比例",
    "发行人在约定条件下可提前偿还的债券",
    "合约规定偿还剩余本金的日期"
   ],
   "answer": 2,
   "explain": "合约规定偿还剩余本金的日期。若附提前赎回或分期还本条款，实际现金流可能早于这一日结束。",
   "check": true
  },
  {
   "id": "U28-CP-04",
   "type": "mc",
   "lesson": "U28-L04",
   "kp": "FI-1",
   "diff": 1,
   "stem": "哪一项最能解释 covenant（债券契约条款）？",
   "options": [
    "合约规定偿还剩余本金的日期",
    "从上次付息日到结算日按约定日数规则累积的利息",
    "要求发行人履行承诺或限制特定行为的约定"
   ],
   "answer": 2,
   "explain": "要求发行人履行承诺或限制特定行为的约定。发行时核对新增担保债限制，二级市场转手后仍要关注触发条件。",
   "check": true
  },
  {
   "id": "U28-CP-05",
   "type": "mc",
   "lesson": "U28-L05",
   "kp": "FI-1",
   "diff": 1,
   "stem": "哪一项最能解释 callable bond（可赎回债）？",
   "options": [
    "要求发行人履行承诺或限制特定行为的约定",
    "实际结算口径下包含应计利息的价格",
    "发行人在约定条件下可提前偿还的债券"
   ],
   "answer": 2,
   "explain": "发行人在约定条件下可提前偿还的债券。市场利率下降时发行人可能再融资，持有人将面临以更低利率重新配置的风险。",
   "check": true
  },
  {
   "id": "U28-CP-06",
   "type": "mc",
   "lesson": "U28-L06",
   "kp": "FI-2",
   "diff": 1,
   "stem": "哪一项最能解释 yield to maturity（到期收益率）？",
   "options": [
    "使未来承诺现金流现值等于买入全价的单一折现率",
    "债券约定作为计息或到期偿还依据的本金金额",
    "发行人在约定条件下可提前偿还的债券"
   ],
   "answer": 0,
   "explain": "使未来承诺现金流现值等于买入全价的单一折现率。若发生违约、提前出售或票息再投资利率变化，实际复合收益可能偏离它。",
   "check": true
  },
  {
   "id": "U28-CP-07",
   "type": "mc",
   "lesson": "U28-L07",
   "kp": "FI-2",
   "diff": 1,
   "stem": "哪一项最能解释 accrued interest（应计利息）？",
   "options": [
    "计算合同年度票息相对面值的比例",
    "从上次付息日到结算日按约定日数规则累积的利息",
    "发行人在约定条件下可提前偿还的债券"
   ],
   "answer": 1,
   "explain": "从上次付息日到结算日按约定日数规则累积的利息。正常含息交易中买方先补给卖方，再于付息日取得整期票息。",
   "check": true
  },
  {
   "id": "U28-CP-08",
   "type": "mc",
   "lesson": "U28-L08",
   "kp": "FI-2",
   "diff": 1,
   "stem": "哪一项最能解释 clean price（净价）？",
   "options": [
    "合约规定偿还剩余本金的日期",
    "从上次付息日到结算日按约定日数规则累积的利息",
    "不含应计利息的债券报价，便于比较不同时点的市场变动"
   ],
   "answer": 2,
   "explain": "不含应计利息的债券报价，便于比较不同时点的市场变动。报价99元且应计利息1.2元时，全价为100.2元。",
   "check": true
  },
  {
   "id": "U28-CP-09",
   "type": "mc",
   "lesson": "U28-L09",
   "kp": "FI-2",
   "diff": 1,
   "stem": "哪一项最能解释 dirty price（全价）？",
   "options": [
    "实际结算口径下包含应计利息的价格",
    "债券约定作为计息或到期偿还依据的本金金额",
    "计算合同年度票息相对面值的比例"
   ],
   "answer": 0,
   "explain": "实际结算口径下包含应计利息的价格。用未来票息和本金折现时要对齐结算日，计算结果先与含息价格比较。",
   "check": true
  },
  {
   "id": "U28-CP-10",
   "type": "mc",
   "lesson": "U28-L10",
   "kp": "FI-2",
   "diff": 1,
   "stem": "哪一项最能解释 yield spread（收益率利差）？",
   "options": [
    "某券收益率超过可比基准收益率的差额",
    "合约规定偿还剩余本金的日期",
    "使未来承诺现金流现值等于买入全价的单一折现率"
   ],
   "answer": 0,
   "explain": "某券收益率超过可比基准收益率的差额。比较期限、币种或嵌入期权不一致的债券时，利差不能全部解释为信用风险。",
   "check": true
  },
  {
   "id": "U28-MC-01",
   "type": "mc",
   "lesson": "U28-L01",
   "kp": "FI-1",
   "diff": 2,
   "stem": "按100元面值发行的普通债可在二级市场以95元成交，合同本金不会因此改成95元。<br>这段话对应哪个概念？",
   "options": [
    "净价",
    "债券契约条款",
    "面值"
   ],
   "answer": 2,
   "explain": "<b>面值</b>。按100元面值发行的普通债可在二级市场以95元成交，合同本金不会因此改成95元。<br>面值：债券约定作为计息或到期偿还依据的本金金额。<br>债券契约条款：要求发行人履行承诺或限制特定行为的约定。<br>净价：不含应计利息的债券报价，便于比较不同时点的市场变动。"
  },
  {
   "id": "U28-MC-02",
   "type": "mc",
   "lesson": "U28-L02",
   "kp": "FI-1",
   "diff": 2,
   "stem": "面值100元、年票息率4%、半年付息时通常每次付2元，购买价格不影响约定票息。<br>这段话对应哪个概念？",
   "options": [
    "票面利率",
    "到期收益率",
    "可赎回债"
   ],
   "answer": 0,
   "explain": "<b>票面利率</b>。面值100元、年票息率4%、半年付息时通常每次付2元，购买价格不影响约定票息。<br>票面利率：计算合同年度票息相对面值的比例。<br>可赎回债：发行人在约定条件下可提前偿还的债券。<br>到期收益率：使未来承诺现金流现值等于买入全价的单一折现率。"
  },
  {
   "id": "U28-MC-03",
   "type": "mc",
   "lesson": "U28-L03",
   "kp": "FI-1",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>The maturity date appears in the contract.</i><br>其中的核心术语指什么？",
   "options": [
    "到期日",
    "面值",
    "可赎回债"
   ],
   "answer": 0,
   "explain": "<b>到期日</b>。若附提前赎回或分期还本条款，实际现金流可能早于这一日结束。<br>面值：债券约定作为计息或到期偿还依据的本金金额。<br>到期日：合约规定偿还剩余本金的日期。<br>可赎回债：发行人在约定条件下可提前偿还的债券。"
  },
  {
   "id": "U28-MC-04",
   "type": "mc",
   "lesson": "U28-L04",
   "kp": "FI-1",
   "diff": 2,
   "stem": "发行时核对新增担保债限制，二级市场转手后仍要关注触发条件。<br>这段话对应哪个概念？",
   "options": [
    "债券契约条款",
    "应计利息",
    "收益率利差"
   ],
   "answer": 0,
   "explain": "<b>债券契约条款</b>。发行时核对新增担保债限制，二级市场转手后仍要关注触发条件。<br>债券契约条款：要求发行人履行承诺或限制特定行为的约定。<br>应计利息：从上次付息日到结算日按约定日数规则累积的利息。<br>收益率利差：某券收益率超过可比基准收益率的差额。"
  },
  {
   "id": "U28-MC-05",
   "type": "mc",
   "lesson": "U28-L05",
   "kp": "FI-1",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Bond redeemable early by its issuer.",
   "options": [
    "dirty price",
    "coupon rate",
    "callable bond"
   ],
   "answer": 2,
   "explain": "<b>可赎回债</b>。市场利率下降时发行人可能再融资，持有人将面临以更低利率重新配置的风险。<br>票面利率：计算合同年度票息相对面值的比例。<br>可赎回债：发行人在约定条件下可提前偿还的债券。<br>全价：实际结算口径下包含应计利息的价格。"
  },
  {
   "id": "U28-MC-06",
   "type": "mc",
   "lesson": "U28-L06",
   "kp": "FI-2",
   "diff": 2,
   "stem": "若发生违约、提前出售或票息再投资利率变化，实际复合收益可能偏离它。<br>这段话对应哪个概念？",
   "options": [
    "收益率利差",
    "到期收益率",
    "债券契约条款"
   ],
   "answer": 1,
   "explain": "<b>到期收益率</b>。若发生违约、提前出售或票息再投资利率变化，实际复合收益可能偏离它。<br>债券契约条款：要求发行人履行承诺或限制特定行为的约定。<br>到期收益率：使未来承诺现金流现值等于买入全价的单一折现率。<br>收益率利差：某券收益率超过可比基准收益率的差额。"
  },
  {
   "id": "U28-MC-07",
   "type": "mc",
   "lesson": "U28-L07",
   "kp": "FI-2",
   "diff": 2,
   "stem": "正常含息交易中买方先补给卖方，再于付息日取得整期票息。<br>这段话对应哪个概念？",
   "options": [
    "净价",
    "应计利息",
    "到期日"
   ],
   "answer": 1,
   "explain": "<b>应计利息</b>。正常含息交易中买方先补给卖方，再于付息日取得整期票息。<br>到期日：合约规定偿还剩余本金的日期。<br>应计利息：从上次付息日到结算日按约定日数规则累积的利息。<br>净价：不含应计利息的债券报价，便于比较不同时点的市场变动。"
  },
  {
   "id": "U28-MC-08",
   "type": "mc",
   "lesson": "U28-L08",
   "kp": "FI-2",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>Clean price excludes accrued interest.</i><br>其中的核心术语指什么？",
   "options": [
    "净价",
    "全价",
    "债券契约条款"
   ],
   "answer": 0,
   "explain": "<b>净价</b>。报价99元且应计利息1.2元时，全价为100.2元。<br>债券契约条款：要求发行人履行承诺或限制特定行为的约定。<br>净价：不含应计利息的债券报价，便于比较不同时点的市场变动。<br>全价：实际结算口径下包含应计利息的价格。"
  },
  {
   "id": "U28-MC-09",
   "type": "mc",
   "lesson": "U28-L09",
   "kp": "FI-2",
   "diff": 2,
   "stem": "用未来票息和本金折现时要对齐结算日，计算结果先与含息价格比较。<br>这段话对应哪个概念？",
   "options": [
    "债券契约条款",
    "收益率利差",
    "全价"
   ],
   "answer": 2,
   "explain": "<b>全价</b>。用未来票息和本金折现时要对齐结算日，计算结果先与含息价格比较。<br>债券契约条款：要求发行人履行承诺或限制特定行为的约定。<br>全价：实际结算口径下包含应计利息的价格。<br>收益率利差：某券收益率超过可比基准收益率的差额。"
  },
  {
   "id": "U28-MC-10",
   "type": "mc",
   "lesson": "U28-L10",
   "kp": "FI-2",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Yield difference against a reference.",
   "options": [
    "accrued interest",
    "dirty price",
    "yield spread"
   ],
   "answer": 2,
   "explain": "<b>收益率利差</b>。比较期限、币种或嵌入期权不一致的债券时，利差不能全部解释为信用风险。<br>应计利息：从上次付息日到结算日按约定日数规则累积的利息。<br>全价：实际结算口径下包含应计利息的价格。<br>收益率利差：某券收益率超过可比基准收益率的差额。"
  },
  {
   "id": "U28-CS-01",
   "type": "mc",
   "lesson": "U28-L10",
   "kp": "FI-2",
   "diff": 3,
   "stem": "对本案例「债券基础：特征、定价与收益率」，最合理的判断是什么？",
   "options": [
    "把面值当作今日成交价",
    "按实际买价和全部收付计算到期收益率",
    "只比较每年收到的利息"
   ],
   "answer": 1,
   "explain": "按实际买价和全部收付计算到期收益率。债券约定作为计息或到期偿还依据的本金金额。按100元面值发行的普通债可在二级市场以95元成交，合同本金不会因此改成95元。",
   "caseId": "main"
  },
  {
   "id": "U28-CS-02",
   "type": "mc",
   "lesson": "U28-L06",
   "kp": "FI-2",
   "diff": 2,
   "stem": "一年后唯一收款105元，今日全价100元，持有至到期且足额偿付，收益率多少？",
   "options": [
    "4%",
    "5%",
    "3%"
   ],
   "answer": 1,
   "explain": "(105 ÷ (100)-1) × 100 ≈ 5 %",
   "caseId": "main"
  },
  {
   "id": "U28-NUM-01",
   "kp": "FI-2",
   "type": "num",
   "lesson": "U28-L06",
   "stem": "一年后唯一收款105元，今日全价98元，持有至到期且足额偿付，收益率多少？ 输入数值，保留两位小数。",
   "answer": 7.142857,
   "tol": 0.00501,
   "unit": "%",
   "explain": "(105 ÷ (98)-1) × 100 ≈ 7.1429 %",
   "diff": 2
  },
  {
   "id": "U28-CS-03",
   "type": "mc",
   "lesson": "U28-L10",
   "kp": "FI-2",
   "diff": 2,
   "stem": "债券净价99元，结算应计利息1.2元，全价多少？",
   "options": [
    "60.12元",
    "100.2元",
    "80.16元"
   ],
   "answer": 1,
   "explain": "99+(1.2) ≈ 100.2 元",
   "caseId": "main"
  },
  {
   "id": "U28-NUM-02",
   "kp": "FI-2",
   "type": "num",
   "lesson": "U28-L10",
   "stem": "债券净价99元，结算应计利息0.6元，全价多少？ 输入数值，保留两位小数。",
   "answer": 99.6,
   "tol": 0.00501,
   "unit": "元",
   "explain": "99+(0.6) ≈ 99.6 元",
   "diff": 2
  },
  {
   "id": "U28-OPEN-01",
   "type": "open",
   "kp": "FI-2",
   "lesson": "U28-L10",
   "diff": 3,
   "stem": "同一天两张相同面值国债，票息较高的报价也更高。选票息最高的那张就能得到最高收益吗？请用两条证据回应「只比较每年收到的利息」，并指出还需要哪些数据。",
   "reference": "按实际买价和全部收付计算到期收益率。<br>两张债一年后到期，面值都为100元。甲付息5元，现价105元；乙付息2元，现价100元，无其他收付。<br>甲到期收105元，回报为零。乙到期收102元，回报为2%。高票息没有抵消购买时支付的溢价。<br>把期限拉长后，需逐笔按时间折现并检查再投资。二级市场还要用含息成交价而非只用净价。<br>记录发行时的合同条件与今天的市场条件，判断报价变化来自基准利率、信用利差还是嵌入期权。<br>可交付成果：★ 债券定价/YTM 求解器；即期/远期利率推导"
  }
 ],
 "cards": [
  {
   "id": "U28-C-01",
   "lesson": "U28-L01",
   "front": "按100元面值发行的普通债可在二级市场以95元成交，合同本金不会因此改成95元。<br>这里最相关的概念是什么？",
   "back": "<b>面值</b> · face value /ˈfeɪs ˈvælju/<br>债券约定作为计息或到期偿还依据的本金金额。"
  },
  {
   "id": "U28-C-02",
   "lesson": "U28-L02",
   "front": "面值100元、年票息率4%、半年付息时通常每次付2元，购买价格不影响约定票息。<br>这里最相关的概念是什么？",
   "back": "<b>票面利率</b> · coupon rate /ˈkjuˌpɔn ˈɹeɪt/<br>计算合同年度票息相对面值的比例。"
  },
  {
   "id": "U28-C-03",
   "lesson": "U28-L03",
   "front": "若附提前赎回或分期还本条款，实际现金流可能早于这一日结束。<br>这里最相关的概念是什么？",
   "back": "<b>到期日</b> · maturity date /məˈtʃʊɹəti ˈdeɪt/<br>合约规定偿还剩余本金的日期。"
  },
  {
   "id": "U28-C-04",
   "lesson": "U28-L04",
   "front": "发行时核对新增担保债限制，二级市场转手后仍要关注触发条件。<br>这里最相关的概念是什么？",
   "back": "<b>债券契约条款</b> · covenant /ˈkəvənənt/<br>要求发行人履行承诺或限制特定行为的约定。"
  },
  {
   "id": "U28-C-05",
   "lesson": "U28-L05",
   "front": "市场利率下降时发行人可能再融资，持有人将面临以更低利率重新配置的风险。<br>这里最相关的概念是什么？",
   "back": "<b>可赎回债</b> · callable bond /ˈkɔləbəl ˈbɑnd/<br>发行人在约定条件下可提前偿还的债券。"
  },
  {
   "id": "U28-C-06",
   "lesson": "U28-L06",
   "front": "若发生违约、提前出售或票息再投资利率变化，实际复合收益可能偏离它。<br>这里最相关的概念是什么？",
   "back": "<b>到期收益率</b> · yield to maturity /ˈjild tə məˈtʃʊɹəti/<br>使未来承诺现金流现值等于买入全价的单一折现率。"
  },
  {
   "id": "U28-C-07",
   "lesson": "U28-L07",
   "front": "正常含息交易中买方先补给卖方，再于付息日取得整期票息。<br>这里最相关的概念是什么？",
   "back": "<b>应计利息</b> · accrued interest /əˈkɹud ˈɪntɹəst/<br>从上次付息日到结算日按约定日数规则累积的利息。"
  },
  {
   "id": "U28-C-08",
   "lesson": "U28-L08",
   "front": "报价99元且应计利息1.2元时，全价为100.2元。<br>这里最相关的概念是什么？",
   "back": "<b>净价</b> · clean price /ˈklin ˈpɹaɪs/<br>不含应计利息的债券报价，便于比较不同时点的市场变动。"
  },
  {
   "id": "U28-C-09",
   "lesson": "U28-L09",
   "front": "用未来票息和本金折现时要对齐结算日，计算结果先与含息价格比较。<br>这里最相关的概念是什么？",
   "back": "<b>全价</b> · dirty price /ˈdɝti ˈpɹaɪs/<br>实际结算口径下包含应计利息的价格。"
  },
  {
   "id": "U28-C-10",
   "lesson": "U28-L10",
   "front": "比较期限、币种或嵌入期权不一致的债券时，利差不能全部解释为信用风险。<br>这里最相关的概念是什么？",
   "back": "<b>收益率利差</b> · yield spread /ˈjild ˈspɹɛd/<br>某券收益率超过可比基准收益率的差额。"
  }
 ],
 "terms": [
  {
   "id": "T-U28-01",
   "kp": "FI-1",
   "lesson": "U28-L01",
   "zh": "面值",
   "en": "face value",
   "ipa": "/ˈfeɪs ˈvælju/",
   "def_zh": "债券约定作为计息或到期偿还依据的本金金额。按100元面值发行的普通债可在二级市场以95元成交，合同本金不会因此改成95元。",
   "def_en": "Contractual principal amount.",
   "ex": "Face value differs from market price."
  },
  {
   "id": "T-U28-02",
   "kp": "FI-1",
   "lesson": "U28-L02",
   "zh": "票面利率",
   "en": "coupon rate",
   "ipa": "/ˈkjuˌpɔn ˈɹeɪt/",
   "def_zh": "计算合同年度票息相对面值的比例。面值100元、年票息率4%、半年付息时通常每次付2元，购买价格不影响约定票息。",
   "def_en": "Annual stated interest relative to par.",
   "ex": "The coupon rate determines promised interest."
  },
  {
   "id": "T-U28-03",
   "kp": "FI-1",
   "lesson": "U28-L03",
   "zh": "到期日",
   "en": "maturity date",
   "ipa": "/məˈtʃʊɹəti ˈdeɪt/",
   "def_zh": "合约规定偿还剩余本金的日期。若附提前赎回或分期还本条款，实际现金流可能早于这一日结束。",
   "def_en": "Scheduled date of final repayment.",
   "ex": "The maturity date appears in the contract."
  },
  {
   "id": "T-U28-04",
   "kp": "FI-1",
   "lesson": "U28-L04",
   "zh": "债券契约条款",
   "en": "covenant",
   "ipa": "/ˈkəvənənt/",
   "def_zh": "要求发行人履行承诺或限制特定行为的约定。发行时核对新增担保债限制，二级市场转手后仍要关注触发条件。",
   "def_en": "Contractual protection or restriction.",
   "ex": "A covenant limits additional borrowing."
  },
  {
   "id": "T-U28-05",
   "kp": "FI-1",
   "lesson": "U28-L05",
   "zh": "可赎回债",
   "en": "callable bond",
   "ipa": "/ˈkɔləbəl ˈbɑnd/",
   "def_zh": "发行人在约定条件下可提前偿还的债券。市场利率下降时发行人可能再融资，持有人将面临以更低利率重新配置的风险。",
   "def_en": "Bond redeemable early by its issuer.",
   "ex": "A callable bond may mature early."
  },
  {
   "id": "T-U28-06",
   "kp": "FI-2",
   "lesson": "U28-L06",
   "zh": "到期收益率",
   "en": "yield to maturity",
   "ipa": "/ˈjild tə məˈtʃʊɹəti/",
   "def_zh": "使未来承诺现金流现值等于买入全价的单一折现率。若发生违约、提前出售或票息再投资利率变化，实际复合收益可能偏离它。",
   "def_en": "Discount rate equating promised payments with price.",
   "ex": "Yield to maturity falls when price rises."
  },
  {
   "id": "T-U28-07",
   "kp": "FI-2",
   "lesson": "U28-L07",
   "zh": "应计利息",
   "en": "accrued interest",
   "ipa": "/əˈkɹud ˈɪntɹəst/",
   "def_zh": "从上次付息日到结算日按约定日数规则累积的利息。正常含息交易中买方先补给卖方，再于付息日取得整期票息。",
   "def_en": "Interest earned since the previous coupon.",
   "ex": "Accrued interest increases between coupon dates."
  },
  {
   "id": "T-U28-08",
   "kp": "FI-2",
   "lesson": "U28-L08",
   "zh": "净价",
   "en": "clean price",
   "ipa": "/ˈklin ˈpɹaɪs/",
   "def_zh": "不含应计利息的债券报价，便于比较不同时点的市场变动。报价99元且应计利息1.2元时，全价为100.2元。",
   "def_en": "Bond quotation excluding accrued interest.",
   "ex": "Clean price excludes accrued interest."
  },
  {
   "id": "T-U28-09",
   "kp": "FI-2",
   "lesson": "U28-L09",
   "zh": "全价",
   "en": "dirty price",
   "ipa": "/ˈdɝti ˈpɹaɪs/",
   "def_zh": "实际结算口径下包含应计利息的价格。用未来票息和本金折现时要对齐结算日，计算结果先与含息价格比较。",
   "def_en": "Full settlement price including accrued interest.",
   "ex": "Dirty price includes accrued interest."
  },
  {
   "id": "T-U28-10",
   "kp": "FI-2",
   "lesson": "U28-L10",
   "zh": "收益率利差",
   "en": "yield spread",
   "ipa": "/ˈjild ˈspɹɛd/",
   "def_zh": "某券收益率超过可比基准收益率的差额。比较期限、币种或嵌入期权不一致的债券时，利差不能全部解释为信用风险。",
   "def_en": "Yield difference against a reference.",
   "ex": "The yield spread widened during stress."
  }
 ],
 "cases": {
  "main": "同一天两张相同面值国债，票息较高的报价也更高。选票息最高的那张就能得到最高收益吗？<br>以下为教学模拟，按各题独立给定的数据作答。"
 },
 "summary": "<h1>债券基础：特征、定价与收益率</h1><p>同一天两张相同面值国债，票息较高的报价也更高。选票息最高的那张就能得到最高收益吗？</p><div class=\"tip\">按实际买价和全部收付计算到期收益率。</div><p><b>面值</b>　债券约定作为计息或到期偿还依据的本金金额。</p><p><b>票面利率</b>　计算合同年度票息相对面值的比例。</p><p><b>到期日</b>　合约规定偿还剩余本金的日期。</p><p><b>债券契约条款</b>　要求发行人履行承诺或限制特定行为的约定。</p><p><b>可赎回债</b>　发行人在约定条件下可提前偿还的债券。</p><p><b>到期收益率</b>　使未来承诺现金流现值等于买入全价的单一折现率。</p><p><b>应计利息</b>　从上次付息日到结算日按约定日数规则累积的利息。</p><p><b>净价</b>　不含应计利息的债券报价，便于比较不同时点的市场变动。</p><p><b>全价</b>　实际结算口径下包含应计利息的价格。</p><p><b>收益率利差</b>　某券收益率超过可比基准收益率的差额。</p><p>一年后唯一收款105元，今日全价100元，持有至到期且足额偿付，收益率多少？</p><div class=\"formula\">(105 ÷ (100)-1) × 100 ≈ 5 %</div><p>债券净价99元，结算应计利息1.2元，全价多少？</p><div class=\"formula\">99+(1.2) ≈ 100.2 元</div><h3>案例复盘 · 教学模拟</h3><p>两张债一年后到期，面值都为100元。甲付息5元，现价105元；乙付息2元，现价100元，无其他收付。</p><p>甲到期收105元，回报为零。乙到期收102元，回报为2%。高票息没有抵消购买时支付的溢价。</p><p>把期限拉长后，需逐笔按时间折现并检查再投资。二级市场还要用含息成交价而非只用净价。</p><p>记录发行时的合同条件与今天的市场条件，判断报价变化来自基准利率、信用利差还是嵌入期权。</p>",
 "weekend": {
  "minutes": 90,
  "html": "<h3>★ 债券定价/YTM 求解器；即期/远期利率推导</h3><p>先用以下模拟数据做两个独立的单元测试，再接入真实材料。公式中 x 代表题目变化的参数，** 表示乘方。</p><p>一年后唯一收款105元，今日全价100元，持有至到期且足额偿付，收益率多少？</p><pre>(105/x-1)*100</pre><p>(105 ÷ (100)-1) × 100 ≈ 5 %</p><details><summary>一年后唯一收款105元，今日全价98元，持有至到期且足额偿付，收益率多少？</summary>(105 ÷ (98)-1) × 100 ≈ 7.1429 %</details><p>债券净价99元，结算应计利息1.2元，全价多少？</p><pre>99+x</pre><p>99+(1.2) ≈ 100.2 元</p><details><summary>债券净价99元，结算应计利息0.6元，全价多少？</summary>99+(0.6) ≈ 99.6 元</details><h3>研究记录</h3><p>同一天两张相同面值国债，票息较高的报价也更高。选票息最高的那张就能得到最高收益吗？</p><p>列出原始数据、观察日期、计量单位和缺失项。改变一个假设，比较结论。将计算与解释分开保存，记录哪条证据会使你改变判断。</p>"
 },
 "sources": [
  [
   "Understanding Pricing and Interest Rates — TreasuryDirect",
   "https://treasurydirect.gov/marketable-securities/understanding-pricing/"
  ]
 ],
 "refs": "链接供案例背景或方法延伸阅读。练习数据均为模拟，未代表实际成交或投资建议。"
};
