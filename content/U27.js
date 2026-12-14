(window.FIN = window.FIN || {units:{}}).units.U27 = {
 "id": "U27",
 "title": "估值入门",
 "subtitle": "Equity Valuation: Concepts & Basic Tools",
 "tagline": "案例推演与计算练习",
 "opening": "两家公司市盈率分别为8倍与40倍。低倍数就一定更便宜吗？",
 "points": [
  "EQ-6"
 ],
 "lessons": [
  {
   "id": "U27-L01",
   "title": "内在价值",
   "minutes": 4,
   "html": "<div class=\"def\"><b>intrinsic value</b><br>Intrinsic value depends on future cash flows.</div><div class=\"hook\"><p>两家公司市盈率分别为8倍与40倍。低倍数就一定更便宜吗？</p></div><p>依据未来可获得现金流及风险估计的当前经济价值。</p><p>它依赖假设，给出多个增长情景比单一精确数字更能展示不确定性。</p><div class=\"muted small\">所属知识点 · 估值入门</div>",
   "checks": [
    "U27-CP-01"
   ]
  },
  {
   "id": "U27-L02",
   "title": "市场价格",
   "minutes": 4,
   "html": "<div class=\"def\"><b>market price</b><br>Market price reflects current trading conditions.</div><p>特定时点买卖双方实际成交或报价的金额。</p><p>停牌前最后一笔成交可能已经过时，比较估值前先对齐时点与股份类别。</p><h3>模拟案例 · 阅读数据</h3><p>甲公司股价80元、当年盈利10元，其中一次性收益6元。乙公司股价80元、稳定盈利5元。</p><details class=\"card\"><summary>回忆上一节 · 内在价值</summary><p>依据未来可获得现金流及风险估计的当前经济价值。它依赖假设，给出多个增长情景比单一精确数字更能展示不确定性。</p></details><div class=\"muted small\">所属知识点 · 估值入门</div>",
   "checks": [
    "U27-CP-02"
   ]
  },
  {
   "id": "U27-L03",
   "title": "股利折现模型",
   "minutes": 4,
   "html": "<div class=\"def\"><b>dividend discount model</b><br>The dividend discount model values future payouts.</div><p>把未来股东收到的股利折算到今天。</p><p>若企业长期留存现金且分红偏离可分配能力，直接外推低股利可能遗漏潜在价值。</p><h3>想一想</h3><p>为什么增长率差一点估值差很多？</p><details class=\"card\"><summary>对照推理过程</summary><p>下一年股利3元、要求回报9%，增长3%时价值50元，增长4%时变为60元。分母越小，微小变化的放大越强。</p></details><details class=\"card\"><summary>回忆上一节 · 市场价格</summary><p>特定时点买卖双方实际成交或报价的金额。停牌前最后一笔成交可能已经过时，比较估值前先对齐时点与股份类别。</p></details><div class=\"muted small\">所属知识点 · 估值入门</div>",
   "checks": [
    "U27-CP-03"
   ]
  },
  {
   "id": "U27-L04",
   "title": "稳定增长模型",
   "minutes": 5,
   "html": "<div class=\"def\"><b>constant growth model</b><br>A constant growth model needs sustainable assumptions.</div><p>假定股利持续按固定速度增长，用下一期股利除以要求回报率减增长率。</p><p>只有要求回报率严格大于增长率时该永续公式才收敛。</p><h3>动手算 · 教学模拟</h3><p>下一年每股股利3元，要求回报率9%，永久增速3%，稳定增长估值多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">(3) ÷ 0.06 ≈ 50 元</div></details><div class=\"muted small\">所属知识点 · 估值入门</div>",
   "checks": [
    "U27-CP-04"
   ]
  },
  {
   "id": "U27-L05",
   "title": "股利支付率",
   "minutes": 4,
   "html": "<div class=\"def\"><b>payout ratio</b><br>The payout ratio rose as profits fell.</div><p>分配给普通股东的股利相对相应盈利的比例。</p><p>利润暂时接近零时支付率可能超过百分之百，需查现金储备与分配政策。</p><h3>模拟案例 · 拆解问题</h3><details class=\"card\"><summary>回看前面的推演</summary><p>甲公司股价80元、当年盈利10元，其中一次性收益6元。乙公司股价80元、稳定盈利5元。</p></details><p>按报表甲只有8倍，乙为16倍。剔除一次收益，甲按4元持续盈利计算已是20倍。</p><details class=\"card\"><summary>回忆上一节 · 稳定增长模型</summary><p>假定股利持续按固定速度增长，用下一期股利除以要求回报率减增长率。只有要求回报率严格大于增长率时该永续公式才收敛。</p></details><div class=\"muted small\">所属知识点 · 估值入门</div>",
   "checks": [
    "U27-CP-05"
   ]
  },
  {
   "id": "U27-L06",
   "title": "市盈率",
   "minutes": 4,
   "html": "<div class=\"def\"><b>price earnings ratio</b><br>A cyclical peak lowered the price earnings ratio.</div><p>每股价格除以每股盈利，对应市场为一单位盈利愿付的价格。</p><p>亏损时负倍数缺少通常的比较意义，周期峰值盈利也会压低表观倍数。</p><h3>想一想</h3><p>市销率低能说明便宜吗？</p><details class=\"card\"><summary>对照推理过程</summary><p>市销率同为1倍，净利率10%对应市盈率10倍，净利率2%却对应50倍。若盈利为负，还要回到现金消耗和改善条件。</p></details><details class=\"card\"><summary>回忆上一节 · 股利支付率</summary><p>分配给普通股东的股利相对相应盈利的比例。利润暂时接近零时支付率可能超过百分之百，需查现金储备与分配政策。</p></details><div class=\"muted small\">所属知识点 · 估值入门</div>",
   "checks": [
    "U27-CP-06"
   ]
  },
  {
   "id": "U27-L07",
   "title": "市净率",
   "minutes": 4,
   "html": "<div class=\"def\"><b>price book ratio</b><br>Weak profitability can depress the price book ratio.</div><p>股价相对每股账面权益的倍数。</p><p>长期资本回报低于权益成本可能导致折价，不能只凭低于一倍就认定存在套利。</p><h3>模拟案例 · 验证假设</h3><details class=\"card\"><summary>回看前面的推演</summary><p>甲公司股价80元、当年盈利10元，其中一次性收益6元。乙公司股价80元、稳定盈利5元。</p><p>按报表甲只有8倍，乙为16倍。剔除一次收益，甲按4元持续盈利计算已是20倍。</p></details><p>若甲还需重资产更新，能够分给股东的现金可能更少。此时再比较增长、资本开支和债务，而非只换一个倍数。</p><details class=\"card\"><summary>回忆上一节 · 市盈率</summary><p>每股价格除以每股盈利，对应市场为一单位盈利愿付的价格。亏损时负倍数缺少通常的比较意义，周期峰值盈利也会压低表观倍数。</p></details><div class=\"muted small\">所属知识点 · 估值入门</div>",
   "checks": [
    "U27-CP-07"
   ]
  },
  {
   "id": "U27-L08",
   "title": "市销率",
   "minutes": 4,
   "html": "<div class=\"def\"><b>price sales ratio</b><br>Margins matter for the price sales ratio.</div><p>权益市值与销售收入之比。</p><p>两家公司收入相同但毛利和债务不同，给它们同样倍数会忽略成本与债权人优先权。</p><h3>想一想</h3><p>资产基础估值怎样保守处理？</p><details class=\"card\"><summary>对照推理过程</summary><p>把现金、应收、库存和设备分别乘可回收比例，扣掉债务与处置费用。清算和持续经营是两种不同情景，不能把两者价值重复加总。</p></details><details class=\"card\"><summary>回忆上一节 · 市净率</summary><p>股价相对每股账面权益的倍数。长期资本回报低于权益成本可能导致折价，不能只凭低于一倍就认定存在套利。</p></details><div class=\"muted small\">所属知识点 · 估值入门</div>",
   "checks": [
    "U27-CP-08"
   ]
  },
  {
   "id": "U27-L09",
   "title": "资产基础估值",
   "minutes": 4,
   "html": "<div class=\"def\"><b>asset based valuation</b><br>Asset based valuation requires liability checks.</div><p>将资产调整到适合估值目的的价值后扣除负债。</p><p>处置情景要另外扣税费和折售成本，持续经营的客户关系也可能未反映。</p><details class=\"card\"><summary>回忆上一节 · 市销率</summary><p>权益市值与销售收入之比。两家公司收入相同但毛利和债务不同，给它们同样倍数会忽略成本与债权人优先权。</p></details><div class=\"muted small\">所属知识点 · 估值入门</div>",
   "checks": [
    "U27-CP-09"
   ]
  },
  {
   "id": "U27-L10",
   "title": "安全边际",
   "minutes": 5,
   "html": "<div class=\"def\"><b>margin of safety</b><br>A margin of safety cannot eliminate uncertainty.</div><p>估计内在价值高于支付价格的差额相对估值的比例。</p><p>估值100元、报价75元对应25%折让，若估值错误仍会遭受损失。</p><h3>模拟案例 · 形成判断</h3><details class=\"card\"><summary>回看前面的推演</summary><p>甲公司股价80元、当年盈利10元，其中一次性收益6元。乙公司股价80元、稳定盈利5元。</p><p>按报表甲只有8倍，乙为16倍。剔除一次收益，甲按4元持续盈利计算已是20倍。</p><p>若甲还需重资产更新，能够分给股东的现金可能更少。此时再比较增长、资本开支和债务，而非只换一个倍数。</p></details><p>用保守、基准和乐观三种现金流估算价值区间，并注明何种证据支持盈利恢复。</p><h3>动手算 · 教学模拟</h3><p>内在价值估计80元，报价60元，以估值为分母的安全边际多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">(80-(60)) ÷ 80 × 100 ≈ 25 %</div></details><div class=\"muted small\">所属知识点 · 估值入门</div>",
   "checks": [
    "U27-CP-10"
   ]
  }
 ],
 "questions": [
  {
   "id": "U27-CP-01",
   "type": "mc",
   "lesson": "U27-L01",
   "kp": "EQ-6",
   "diff": 1,
   "stem": "哪一项最能解释 intrinsic value（内在价值）？",
   "options": [
    "权益市值与销售收入之比",
    "假定股利持续按固定速度增长，用下一期股利除以要求回报率减增长率",
    "依据未来可获得现金流及风险估计的当前经济价值"
   ],
   "answer": 2,
   "explain": "依据未来可获得现金流及风险估计的当前经济价值。它依赖假设，给出多个增长情景比单一精确数字更能展示不确定性。",
   "check": true
  },
  {
   "id": "U27-CP-02",
   "type": "mc",
   "lesson": "U27-L02",
   "kp": "EQ-6",
   "diff": 1,
   "stem": "哪一项最能解释 market price（市场价格）？",
   "options": [
    "将资产调整到适合估值目的的价值后扣除负债",
    "特定时点买卖双方实际成交或报价的金额",
    "把未来股东收到的股利折算到今天"
   ],
   "answer": 1,
   "explain": "特定时点买卖双方实际成交或报价的金额。停牌前最后一笔成交可能已经过时，比较估值前先对齐时点与股份类别。",
   "check": true
  },
  {
   "id": "U27-CP-03",
   "type": "mc",
   "lesson": "U27-L03",
   "kp": "EQ-6",
   "diff": 1,
   "stem": "哪一项最能解释 dividend discount model（股利折现模型）？",
   "options": [
    "权益市值与销售收入之比",
    "把未来股东收到的股利折算到今天",
    "估计内在价值高于支付价格的差额相对估值的比例"
   ],
   "answer": 1,
   "explain": "把未来股东收到的股利折算到今天。若企业长期留存现金且分红偏离可分配能力，直接外推低股利可能遗漏潜在价值。",
   "check": true
  },
  {
   "id": "U27-CP-04",
   "type": "mc",
   "lesson": "U27-L04",
   "kp": "EQ-6",
   "diff": 1,
   "stem": "哪一项最能解释 constant growth model（稳定增长模型）？",
   "options": [
    "股价相对每股账面权益的倍数",
    "将资产调整到适合估值目的的价值后扣除负债",
    "假定股利持续按固定速度增长，用下一期股利除以要求回报率减增长率"
   ],
   "answer": 2,
   "explain": "假定股利持续按固定速度增长，用下一期股利除以要求回报率减增长率。只有要求回报率严格大于增长率时该永续公式才收敛。",
   "check": true
  },
  {
   "id": "U27-CP-05",
   "type": "mc",
   "lesson": "U27-L05",
   "kp": "EQ-6",
   "diff": 1,
   "stem": "哪一项最能解释 payout ratio（股利支付率）？",
   "options": [
    "分配给普通股东的股利相对相应盈利的比例",
    "每股价格除以每股盈利，对应市场为一单位盈利愿付的价格",
    "把未来股东收到的股利折算到今天"
   ],
   "answer": 0,
   "explain": "分配给普通股东的股利相对相应盈利的比例。利润暂时接近零时支付率可能超过百分之百，需查现金储备与分配政策。",
   "check": true
  },
  {
   "id": "U27-CP-06",
   "type": "mc",
   "lesson": "U27-L06",
   "kp": "EQ-6",
   "diff": 1,
   "stem": "哪一项最能解释 price earnings ratio（市盈率）？",
   "options": [
    "把未来股东收到的股利折算到今天",
    "假定股利持续按固定速度增长，用下一期股利除以要求回报率减增长率",
    "每股价格除以每股盈利，对应市场为一单位盈利愿付的价格"
   ],
   "answer": 2,
   "explain": "每股价格除以每股盈利，对应市场为一单位盈利愿付的价格。亏损时负倍数缺少通常的比较意义，周期峰值盈利也会压低表观倍数。",
   "check": true
  },
  {
   "id": "U27-CP-07",
   "type": "mc",
   "lesson": "U27-L07",
   "kp": "EQ-6",
   "diff": 1,
   "stem": "哪一项最能解释 price book ratio（市净率）？",
   "options": [
    "分配给普通股东的股利相对相应盈利的比例",
    "股价相对每股账面权益的倍数",
    "依据未来可获得现金流及风险估计的当前经济价值"
   ],
   "answer": 1,
   "explain": "股价相对每股账面权益的倍数。长期资本回报低于权益成本可能导致折价，不能只凭低于一倍就认定存在套利。",
   "check": true
  },
  {
   "id": "U27-CP-08",
   "type": "mc",
   "lesson": "U27-L08",
   "kp": "EQ-6",
   "diff": 1,
   "stem": "哪一项最能解释 price sales ratio（市销率）？",
   "options": [
    "把未来股东收到的股利折算到今天",
    "权益市值与销售收入之比",
    "将资产调整到适合估值目的的价值后扣除负债"
   ],
   "answer": 1,
   "explain": "权益市值与销售收入之比。两家公司收入相同但毛利和债务不同，给它们同样倍数会忽略成本与债权人优先权。",
   "check": true
  },
  {
   "id": "U27-CP-09",
   "type": "mc",
   "lesson": "U27-L09",
   "kp": "EQ-6",
   "diff": 1,
   "stem": "哪一项最能解释 asset based valuation（资产基础估值）？",
   "options": [
    "分配给普通股东的股利相对相应盈利的比例",
    "依据未来可获得现金流及风险估计的当前经济价值",
    "将资产调整到适合估值目的的价值后扣除负债"
   ],
   "answer": 2,
   "explain": "将资产调整到适合估值目的的价值后扣除负债。处置情景要另外扣税费和折售成本，持续经营的客户关系也可能未反映。",
   "check": true
  },
  {
   "id": "U27-CP-10",
   "type": "mc",
   "lesson": "U27-L10",
   "kp": "EQ-6",
   "diff": 1,
   "stem": "哪一项最能解释 margin of safety（安全边际）？",
   "options": [
    "估计内在价值高于支付价格的差额相对估值的比例",
    "把未来股东收到的股利折算到今天",
    "权益市值与销售收入之比"
   ],
   "answer": 0,
   "explain": "估计内在价值高于支付价格的差额相对估值的比例。估值100元、报价75元对应25%折让，若估值错误仍会遭受损失。",
   "check": true
  },
  {
   "id": "U27-MC-01",
   "type": "mc",
   "lesson": "U27-L01",
   "kp": "EQ-6",
   "diff": 2,
   "stem": "它依赖假设，给出多个增长情景比单一精确数字更能展示不确定性。<br>这段话对应哪个概念？",
   "options": [
    "市盈率",
    "内在价值",
    "股利折现模型"
   ],
   "answer": 1,
   "explain": "<b>内在价值</b>。它依赖假设，给出多个增长情景比单一精确数字更能展示不确定性。<br>内在价值：依据未来可获得现金流及风险估计的当前经济价值。<br>股利折现模型：把未来股东收到的股利折算到今天。<br>市盈率：每股价格除以每股盈利，对应市场为一单位盈利愿付的价格。"
  },
  {
   "id": "U27-MC-02",
   "type": "mc",
   "lesson": "U27-L02",
   "kp": "EQ-6",
   "diff": 2,
   "stem": "停牌前最后一笔成交可能已经过时，比较估值前先对齐时点与股份类别。<br>这段话对应哪个概念？",
   "options": [
    "内在价值",
    "市场价格",
    "市净率"
   ],
   "answer": 1,
   "explain": "<b>市场价格</b>。停牌前最后一笔成交可能已经过时，比较估值前先对齐时点与股份类别。<br>内在价值：依据未来可获得现金流及风险估计的当前经济价值。<br>市场价格：特定时点买卖双方实际成交或报价的金额。<br>市净率：股价相对每股账面权益的倍数。"
  },
  {
   "id": "U27-MC-03",
   "type": "mc",
   "lesson": "U27-L03",
   "kp": "EQ-6",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>The dividend discount model values future payouts.</i><br>其中的核心术语指什么？",
   "options": [
    "稳定增长模型",
    "股利折现模型",
    "市盈率"
   ],
   "answer": 1,
   "explain": "<b>股利折现模型</b>。若企业长期留存现金且分红偏离可分配能力，直接外推低股利可能遗漏潜在价值。<br>股利折现模型：把未来股东收到的股利折算到今天。<br>稳定增长模型：假定股利持续按固定速度增长，用下一期股利除以要求回报率减增长率。<br>市盈率：每股价格除以每股盈利，对应市场为一单位盈利愿付的价格。"
  },
  {
   "id": "U27-MC-04",
   "type": "mc",
   "lesson": "U27-L04",
   "kp": "EQ-6",
   "diff": 2,
   "stem": "只有要求回报率严格大于增长率时该永续公式才收敛。<br>这段话对应哪个概念？",
   "options": [
    "稳定增长模型",
    "安全边际",
    "内在价值"
   ],
   "answer": 0,
   "explain": "<b>稳定增长模型</b>。只有要求回报率严格大于增长率时该永续公式才收敛。<br>内在价值：依据未来可获得现金流及风险估计的当前经济价值。<br>稳定增长模型：假定股利持续按固定速度增长，用下一期股利除以要求回报率减增长率。<br>安全边际：估计内在价值高于支付价格的差额相对估值的比例。"
  },
  {
   "id": "U27-MC-05",
   "type": "mc",
   "lesson": "U27-L05",
   "kp": "EQ-6",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Dividends relative to earnings.",
   "options": [
    "payout ratio",
    "dividend discount model",
    "constant growth model"
   ],
   "answer": 0,
   "explain": "<b>股利支付率</b>。利润暂时接近零时支付率可能超过百分之百，需查现金储备与分配政策。<br>股利折现模型：把未来股东收到的股利折算到今天。<br>稳定增长模型：假定股利持续按固定速度增长，用下一期股利除以要求回报率减增长率。<br>股利支付率：分配给普通股东的股利相对相应盈利的比例。"
  },
  {
   "id": "U27-MC-06",
   "type": "mc",
   "lesson": "U27-L06",
   "kp": "EQ-6",
   "diff": 2,
   "stem": "亏损时负倍数缺少通常的比较意义，周期峰值盈利也会压低表观倍数。<br>这段话对应哪个概念？",
   "options": [
    "市场价格",
    "市盈率",
    "安全边际"
   ],
   "answer": 1,
   "explain": "<b>市盈率</b>。亏损时负倍数缺少通常的比较意义，周期峰值盈利也会压低表观倍数。<br>市场价格：特定时点买卖双方实际成交或报价的金额。<br>市盈率：每股价格除以每股盈利，对应市场为一单位盈利愿付的价格。<br>安全边际：估计内在价值高于支付价格的差额相对估值的比例。"
  },
  {
   "id": "U27-MC-07",
   "type": "mc",
   "lesson": "U27-L07",
   "kp": "EQ-6",
   "diff": 2,
   "stem": "长期资本回报低于权益成本可能导致折价，不能只凭低于一倍就认定存在套利。<br>这段话对应哪个概念？",
   "options": [
    "市净率",
    "市销率",
    "内在价值"
   ],
   "answer": 0,
   "explain": "<b>市净率</b>。长期资本回报低于权益成本可能导致折价，不能只凭低于一倍就认定存在套利。<br>内在价值：依据未来可获得现金流及风险估计的当前经济价值。<br>市净率：股价相对每股账面权益的倍数。<br>市销率：权益市值与销售收入之比。"
  },
  {
   "id": "U27-MC-08",
   "type": "mc",
   "lesson": "U27-L08",
   "kp": "EQ-6",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>Margins matter for the price sales ratio.</i><br>其中的核心术语指什么？",
   "options": [
    "股利支付率",
    "安全边际",
    "市销率"
   ],
   "answer": 2,
   "explain": "<b>市销率</b>。两家公司收入相同但毛利和债务不同，给它们同样倍数会忽略成本与债权人优先权。<br>股利支付率：分配给普通股东的股利相对相应盈利的比例。<br>市销率：权益市值与销售收入之比。<br>安全边际：估计内在价值高于支付价格的差额相对估值的比例。"
  },
  {
   "id": "U27-MC-09",
   "type": "mc",
   "lesson": "U27-L09",
   "kp": "EQ-6",
   "diff": 2,
   "stem": "处置情景要另外扣税费和折售成本，持续经营的客户关系也可能未反映。<br>这段话对应哪个概念？",
   "options": [
    "资产基础估值",
    "市销率",
    "股利支付率"
   ],
   "answer": 0,
   "explain": "<b>资产基础估值</b>。处置情景要另外扣税费和折售成本，持续经营的客户关系也可能未反映。<br>股利支付率：分配给普通股东的股利相对相应盈利的比例。<br>市销率：权益市值与销售收入之比。<br>资产基础估值：将资产调整到适合估值目的的价值后扣除负债。"
  },
  {
   "id": "U27-MC-10",
   "type": "mc",
   "lesson": "U27-L10",
   "kp": "EQ-6",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Discount of price below estimated worth.",
   "options": [
    "asset based valuation",
    "market price",
    "margin of safety"
   ],
   "answer": 2,
   "explain": "<b>安全边际</b>。估值100元、报价75元对应25%折让，若估值错误仍会遭受损失。<br>市场价格：特定时点买卖双方实际成交或报价的金额。<br>资产基础估值：将资产调整到适合估值目的的价值后扣除负债。<br>安全边际：估计内在价值高于支付价格的差额相对估值的比例。"
  },
  {
   "id": "U27-CS-01",
   "type": "mc",
   "lesson": "U27-L10",
   "kp": "EQ-6",
   "diff": 3,
   "stem": "对本案例「估值入门」，最合理的判断是什么？",
   "options": [
    "只需比较过去一年涨幅",
    "倍数越低内在价值越高",
    "统一盈利质量并比较可持续增长与资本需求"
   ],
   "answer": 2,
   "explain": "统一盈利质量并比较可持续增长与资本需求。依据未来可获得现金流及风险估计的当前经济价值。它依赖假设，给出多个增长情景比单一精确数字更能展示不确定性。",
   "caseId": "main"
  },
  {
   "id": "U27-CS-02",
   "type": "mc",
   "lesson": "U27-L04",
   "kp": "EQ-6",
   "diff": 2,
   "stem": "下一年每股股利3元，要求回报率9%，永久增速3%，稳定增长估值多少？",
   "options": [
    "40元",
    "60元",
    "50元"
   ],
   "answer": 2,
   "explain": "(3) ÷ 0.06 ≈ 50 元",
   "caseId": "main"
  },
  {
   "id": "U27-NUM-01",
   "kp": "EQ-6",
   "type": "num",
   "lesson": "U27-L04",
   "stem": "下一年每股股利2.4元，要求回报率9%，永久增速3%，稳定增长估值多少？ 输入数值，保留两位小数。",
   "answer": 40.0,
   "tol": 0.00501,
   "unit": "元",
   "explain": "(2.4) ÷ 0.06 ≈ 40 元",
   "diff": 2
  },
  {
   "id": "U27-CS-03",
   "type": "mc",
   "lesson": "U27-L10",
   "kp": "EQ-6",
   "diff": 2,
   "stem": "内在价值估计80元，报价60元，以估值为分母的安全边际多少？",
   "options": [
    "25%",
    "30%",
    "35%"
   ],
   "answer": 0,
   "explain": "(80-(60)) ÷ 80 × 100 ≈ 25 %",
   "caseId": "main"
  },
  {
   "id": "U27-NUM-02",
   "kp": "EQ-6",
   "type": "num",
   "lesson": "U27-L10",
   "stem": "内在价值估计80元，报价68元，以估值为分母的安全边际多少？ 输入数值，保留两位小数。",
   "answer": 15.0,
   "tol": 0.00501,
   "unit": "%",
   "explain": "(80-(68)) ÷ 80 × 100 ≈ 15 %",
   "diff": 2
  },
  {
   "id": "U27-OPEN-01",
   "type": "open",
   "kp": "EQ-6",
   "lesson": "U27-L10",
   "diff": 3,
   "stem": "两家公司市盈率分别为8倍与40倍。低倍数就一定更便宜吗？请用两条证据回应「倍数越低内在价值越高」，并指出还需要哪些数据。",
   "reference": "统一盈利质量并比较可持续增长与资本需求。<br>甲公司股价80元、当年盈利10元，其中一次性收益6元。乙公司股价80元、稳定盈利5元。<br>按报表甲只有8倍，乙为16倍。剔除一次收益，甲按4元持续盈利计算已是20倍。<br>若甲还需重资产更新，能够分给股东的现金可能更少。此时再比较增长、资本开支和债务，而非只换一个倍数。<br>用保守、基准和乐观三种现金流估算价值区间，并注明何种证据支持盈利恢复。<br>可交付成果：★ 戈登模型 + 乘数估值计算器；反推市场隐含增长率"
  }
 ],
 "cards": [
  {
   "id": "U27-C-01",
   "lesson": "U27-L01",
   "front": "它依赖假设，给出多个增长情景比单一精确数字更能展示不确定性。<br>这里最相关的概念是什么？",
   "back": "<b>内在价值</b> · intrinsic value /ˌɪnˈtɹɪnsɪk ˈvælju/<br>依据未来可获得现金流及风险估计的当前经济价值。"
  },
  {
   "id": "U27-C-02",
   "lesson": "U27-L02",
   "front": "停牌前最后一笔成交可能已经过时，比较估值前先对齐时点与股份类别。<br>这里最相关的概念是什么？",
   "back": "<b>市场价格</b> · market price /ˈmɑɹkɪt ˈpɹaɪs/<br>特定时点买卖双方实际成交或报价的金额。"
  },
  {
   "id": "U27-C-03",
   "lesson": "U27-L03",
   "front": "若企业长期留存现金且分红偏离可分配能力，直接外推低股利可能遗漏潜在价值。<br>这里最相关的概念是什么？",
   "back": "<b>股利折现模型</b> · dividend discount model /ˈdɪvɪdɛnd ˈdɪskaʊnt ˈmɑdəl/<br>把未来股东收到的股利折算到今天。"
  },
  {
   "id": "U27-C-04",
   "lesson": "U27-L04",
   "front": "只有要求回报率严格大于增长率时该永续公式才收敛。<br>这里最相关的概念是什么？",
   "back": "<b>稳定增长模型</b> · constant growth model /ˈkɑnstənt ˈɡɹoʊθ ˈmɑdəl/<br>假定股利持续按固定速度增长，用下一期股利除以要求回报率减增长率。"
  },
  {
   "id": "U27-C-05",
   "lesson": "U27-L05",
   "front": "利润暂时接近零时支付率可能超过百分之百，需查现金储备与分配政策。<br>这里最相关的概念是什么？",
   "back": "<b>股利支付率</b> · payout ratio /ˈpeɪˌaʊt ˈɹeɪʃiˌoʊ/<br>分配给普通股东的股利相对相应盈利的比例。"
  },
  {
   "id": "U27-C-06",
   "lesson": "U27-L06",
   "front": "亏损时负倍数缺少通常的比较意义，周期峰值盈利也会压低表观倍数。<br>这里最相关的概念是什么？",
   "back": "<b>市盈率</b> · price earnings ratio /ˈpɹaɪs ˈɝnɪŋz ˈɹeɪʃiˌoʊ/<br>每股价格除以每股盈利，对应市场为一单位盈利愿付的价格。"
  },
  {
   "id": "U27-C-07",
   "lesson": "U27-L07",
   "front": "长期资本回报低于权益成本可能导致折价，不能只凭低于一倍就认定存在套利。<br>这里最相关的概念是什么？",
   "back": "<b>市净率</b> · price book ratio /ˈpɹaɪs ˈbʊk ˈɹeɪʃiˌoʊ/<br>股价相对每股账面权益的倍数。"
  },
  {
   "id": "U27-C-08",
   "lesson": "U27-L08",
   "front": "两家公司收入相同但毛利和债务不同，给它们同样倍数会忽略成本与债权人优先权。<br>这里最相关的概念是什么？",
   "back": "<b>市销率</b> · price sales ratio /ˈpɹaɪs ˈseɪlz ˈɹeɪʃiˌoʊ/<br>权益市值与销售收入之比。"
  },
  {
   "id": "U27-C-09",
   "lesson": "U27-L09",
   "front": "处置情景要另外扣税费和折售成本，持续经营的客户关系也可能未反映。<br>这里最相关的概念是什么？",
   "back": "<b>资产基础估值</b> · asset based valuation /ˈæsɛt ˈbeɪst væljuˈeɪʃən/<br>将资产调整到适合估值目的的价值后扣除负债。"
  },
  {
   "id": "U27-C-10",
   "lesson": "U27-L10",
   "front": "估值100元、报价75元对应25%折让，若估值错误仍会遭受损失。<br>这里最相关的概念是什么？",
   "back": "<b>安全边际</b> · margin of safety /ˈmɑɹdʒən əv ˈseɪfti/<br>估计内在价值高于支付价格的差额相对估值的比例。"
  }
 ],
 "terms": [
  {
   "id": "T-U27-01",
   "kp": "EQ-6",
   "lesson": "U27-L01",
   "zh": "内在价值",
   "en": "intrinsic value",
   "ipa": "/ˌɪnˈtɹɪnsɪk ˈvælju/",
   "def_zh": "依据未来可获得现金流及风险估计的当前经济价值。它依赖假设，给出多个增长情景比单一精确数字更能展示不确定性。",
   "def_en": "Estimated economic worth of future benefits.",
   "ex": "Intrinsic value depends on future cash flows."
  },
  {
   "id": "T-U27-02",
   "kp": "EQ-6",
   "lesson": "U27-L02",
   "zh": "市场价格",
   "en": "market price",
   "ipa": "/ˈmɑɹkɪt ˈpɹaɪs/",
   "def_zh": "特定时点买卖双方实际成交或报价的金额。停牌前最后一笔成交可能已经过时，比较估值前先对齐时点与股份类别。",
   "def_en": "Observed trading or quoted price.",
   "ex": "Market price reflects current trading conditions."
  },
  {
   "id": "T-U27-03",
   "kp": "EQ-6",
   "lesson": "U27-L03",
   "zh": "股利折现模型",
   "en": "dividend discount model",
   "ipa": "/ˈdɪvɪdɛnd ˈdɪskaʊnt ˈmɑdəl/",
   "def_zh": "把未来股东收到的股利折算到今天。若企业长期留存现金且分红偏离可分配能力，直接外推低股利可能遗漏潜在价值。",
   "def_en": "Valuation by discounting future dividends.",
   "ex": "The dividend discount model values future payouts."
  },
  {
   "id": "T-U27-04",
   "kp": "EQ-6",
   "lesson": "U27-L04",
   "zh": "稳定增长模型",
   "en": "constant growth model",
   "ipa": "/ˈkɑnstənt ˈɡɹoʊθ ˈmɑdəl/",
   "def_zh": "假定股利持续按固定速度增长，用下一期股利除以要求回报率减增长率。只有要求回报率严格大于增长率时该永续公式才收敛。",
   "def_en": "Valuation assuming perpetual stable growth.",
   "ex": "A constant growth model needs sustainable assumptions."
  },
  {
   "id": "T-U27-05",
   "kp": "EQ-6",
   "lesson": "U27-L05",
   "zh": "股利支付率",
   "en": "payout ratio",
   "ipa": "/ˈpeɪˌaʊt ˈɹeɪʃiˌoʊ/",
   "def_zh": "分配给普通股东的股利相对相应盈利的比例。利润暂时接近零时支付率可能超过百分之百，需查现金储备与分配政策。",
   "def_en": "Dividends relative to earnings.",
   "ex": "The payout ratio rose as profits fell."
  },
  {
   "id": "T-U27-06",
   "kp": "EQ-6",
   "lesson": "U27-L06",
   "zh": "市盈率",
   "en": "price earnings ratio",
   "ipa": "/ˈpɹaɪs ˈɝnɪŋz ˈɹeɪʃiˌoʊ/",
   "def_zh": "每股价格除以每股盈利，对应市场为一单位盈利愿付的价格。亏损时负倍数缺少通常的比较意义，周期峰值盈利也会压低表观倍数。",
   "def_en": "Price relative to earnings per share.",
   "ex": "A cyclical peak lowered the price earnings ratio."
  },
  {
   "id": "T-U27-07",
   "kp": "EQ-6",
   "lesson": "U27-L07",
   "zh": "市净率",
   "en": "price book ratio",
   "ipa": "/ˈpɹaɪs ˈbʊk ˈɹeɪʃiˌoʊ/",
   "def_zh": "股价相对每股账面权益的倍数。长期资本回报低于权益成本可能导致折价，不能只凭低于一倍就认定存在套利。",
   "def_en": "Price relative to book equity per share.",
   "ex": "Weak profitability can depress the price book ratio."
  },
  {
   "id": "T-U27-08",
   "kp": "EQ-6",
   "lesson": "U27-L08",
   "zh": "市销率",
   "en": "price sales ratio",
   "ipa": "/ˈpɹaɪs ˈseɪlz ˈɹeɪʃiˌoʊ/",
   "def_zh": "权益市值与销售收入之比。两家公司收入相同但毛利和债务不同，给它们同样倍数会忽略成本与债权人优先权。",
   "def_en": "Equity value relative to sales.",
   "ex": "Margins matter for the price sales ratio."
  },
  {
   "id": "T-U27-09",
   "kp": "EQ-6",
   "lesson": "U27-L09",
   "zh": "资产基础估值",
   "en": "asset based valuation",
   "ipa": "/ˈæsɛt ˈbeɪst væljuˈeɪʃən/",
   "def_zh": "将资产调整到适合估值目的的价值后扣除负债。处置情景要另外扣税费和折售成本，持续经营的客户关系也可能未反映。",
   "def_en": "Valuation from adjusted assets less obligations.",
   "ex": "Asset based valuation requires liability checks."
  },
  {
   "id": "T-U27-10",
   "kp": "EQ-6",
   "lesson": "U27-L10",
   "zh": "安全边际",
   "en": "margin of safety",
   "ipa": "/ˈmɑɹdʒən əv ˈseɪfti/",
   "def_zh": "估计内在价值高于支付价格的差额相对估值的比例。估值100元、报价75元对应25%折让，若估值错误仍会遭受损失。",
   "def_en": "Discount of price below estimated worth.",
   "ex": "A margin of safety cannot eliminate uncertainty."
  }
 ],
 "cases": {
  "main": "两家公司市盈率分别为8倍与40倍。低倍数就一定更便宜吗？<br>以下为教学模拟，按各题独立给定的数据作答。"
 },
 "summary": "<h1>估值入门</h1><p>两家公司市盈率分别为8倍与40倍。低倍数就一定更便宜吗？</p><div class=\"tip\">统一盈利质量并比较可持续增长与资本需求。</div><p><b>内在价值</b>　依据未来可获得现金流及风险估计的当前经济价值。</p><p><b>市场价格</b>　特定时点买卖双方实际成交或报价的金额。</p><p><b>股利折现模型</b>　把未来股东收到的股利折算到今天。</p><p><b>稳定增长模型</b>　假定股利持续按固定速度增长，用下一期股利除以要求回报率减增长率。</p><p><b>股利支付率</b>　分配给普通股东的股利相对相应盈利的比例。</p><p><b>市盈率</b>　每股价格除以每股盈利，对应市场为一单位盈利愿付的价格。</p><p><b>市净率</b>　股价相对每股账面权益的倍数。</p><p><b>市销率</b>　权益市值与销售收入之比。</p><p><b>资产基础估值</b>　将资产调整到适合估值目的的价值后扣除负债。</p><p><b>安全边际</b>　估计内在价值高于支付价格的差额相对估值的比例。</p><p>下一年每股股利3元，要求回报率9%，永久增速3%，稳定增长估值多少？</p><div class=\"formula\">(3) ÷ 0.06 ≈ 50 元</div><p>内在价值估计80元，报价60元，以估值为分母的安全边际多少？</p><div class=\"formula\">(80-(60)) ÷ 80 × 100 ≈ 25 %</div><h3>案例复盘 · 教学模拟</h3><p>甲公司股价80元、当年盈利10元，其中一次性收益6元。乙公司股价80元、稳定盈利5元。</p><p>按报表甲只有8倍，乙为16倍。剔除一次收益，甲按4元持续盈利计算已是20倍。</p><p>若甲还需重资产更新，能够分给股东的现金可能更少。此时再比较增长、资本开支和债务，而非只换一个倍数。</p><p>用保守、基准和乐观三种现金流估算价值区间，并注明何种证据支持盈利恢复。</p>",
 "weekend": {
  "minutes": 90,
  "html": "<h3>★ 戈登模型 + 乘数估值计算器；反推市场隐含增长率</h3><p>先用以下模拟数据做两个独立的单元测试，再接入真实材料。公式中 x 代表题目变化的参数，** 表示乘方。</p><p>下一年每股股利3元，要求回报率9%，永久增速3%，稳定增长估值多少？</p><pre>x/0.06</pre><p>(3) ÷ 0.06 ≈ 50 元</p><details><summary>下一年每股股利2.4元，要求回报率9%，永久增速3%，稳定增长估值多少？</summary>(2.4) ÷ 0.06 ≈ 40 元</details><p>内在价值估计80元，报价60元，以估值为分母的安全边际多少？</p><pre>(80-x)/80*100</pre><p>(80-(60)) ÷ 80 × 100 ≈ 25 %</p><details><summary>内在价值估计80元，报价68元，以估值为分母的安全边际多少？</summary>(80-(68)) ÷ 80 × 100 ≈ 15 %</details><h3>研究记录</h3><p>两家公司市盈率分别为8倍与40倍。低倍数就一定更便宜吗？</p><p>列出原始数据、观察日期、计量单位和缺失项。改变一个假设，比较结论。将计算与解释分开保存，记录哪条证据会使你改变判断。</p>"
 },
 "sources": [
  [
   "Equity Valuation: Concepts and Basic Tools",
   "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/equity-valuation-concepts-basic-tools"
  ]
 ],
 "refs": "链接供案例背景或方法延伸阅读。练习数据均为模拟，未代表实际成交或投资建议。"
};
