(window.FIN = window.FIN || {units:{}}).units.U60 = {
 "id": "U60",
 "title": "跨市场配置：美港股、汇率与 QDII",
 "subtitle": "Cross-Market Allocation",
 "tagline": "案例推演与计算练习",
 "opening": "境内跨境基金盘中比昨晚净值贵8%。是确定的高溢价，还是境外行情与汇率已经变动？",
 "points": [
  "PM-19"
 ],
 "lessons": [
  {
   "id": "U60-L01",
   "title": "本位计价货币",
   "minutes": 4,
   "html": "<div class=\"def\"><b>home currency</b><br>Choose a home currency for reporting.</div><div class=\"hook\"><p>境内跨境基金盘中比昨晚净值贵8%。是确定的高溢价，还是境外行情与汇率已经变动？</p></div><p>报告资产和未来支出时选定的参照币种。</p><p>若学费按美元支付，仅看人民币账户增值可能遗漏未来美元负债同步上涨。</p><div class=\"muted small\">所属知识点 · 跨市场配置：美港股、汇率与 QDII</div>",
   "checks": [
    "U60-CP-01"
   ]
  },
  {
   "id": "U60-L02",
   "title": "当地币种收益",
   "minutes": 4,
   "html": "<div class=\"def\"><b>local return</b><br>Local return excludes translation into home currency.</div><p>先按资产交易所在地币种计算的期间总回报。</p><p>美股美元收益为正时，若美元相对报告货币走弱，折算后仍可能亏损。</p><h3>模拟案例 · 阅读数据</h3><p>昨日单位净值1元，今日成交1.08元。假定截至同一估值时点底层资产涨5%，外币相对人民币涨2%，忽略费用。</p><details class=\"card\"><summary>回忆上一节 · 本位计价货币</summary><p>报告资产和未来支出时选定的参照币种。若学费按美元支付，仅看人民币账户增值可能遗漏未来美元负债同步上涨。</p></details><div class=\"muted small\">所属知识点 · 跨市场配置：美港股、汇率与 QDII</div>",
   "checks": [
    "U60-CP-02"
   ]
  },
  {
   "id": "U60-L03",
   "title": "汇率收益",
   "minutes": 5,
   "html": "<div class=\"def\"><b>currency return</b><br>Currency return affects foreign holdings.</div><p>按每单位外币对应本币的报价计算汇率变化率。</p><p>把资产本地增长倍数乘汇率增长倍数再减一，得到未对冲的本币回报。</p><h3>想一想</h3><p>如何把境外资产收益拆成三项？</p><details class=\"card\"><summary>对照推理过程</summary><p>资产涨8%，外币跌5%，本币总回报为8%−5%−0.4%=2.6%。最后一项是两种涨跌相乘，不能在大波动时忽略。</p></details><h3>动手算 · 教学模拟</h3><p>境外资产本币涨10%，每单位外币折人民币的报价变化-5%，不对冲，人民币回报多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">(1.1 × (1+(-5) ÷ 100)-1) × 100 ≈ 4.5 %</div></details><div class=\"muted small\">所属知识点 · 跨市场配置：美港股、汇率与 QDII</div>",
   "checks": [
    "U60-CP-03"
   ]
  },
  {
   "id": "U60-L04",
   "title": "汇率对冲",
   "minutes": 4,
   "html": "<div class=\"def\"><b>currency hedge</b><br>A currency hedge reduces exchange rate exposure.</div><p>利用与原有货币敞口相反的现金流降低汇率波动影响。</p><p>要检查覆盖比例、展期成本和资产市值变化，不能假定锁汇消除了股票波动。</p><details class=\"card\"><summary>回忆上一节 · 汇率收益</summary><p>按每单位外币对应本币的报价计算汇率变化率。把资产本地增长倍数乘汇率增长倍数再减一，得到未对冲的本币回报。</p></details><div class=\"muted small\">所属知识点 · 跨市场配置：美港股、汇率与 QDII</div>",
   "checks": [
    "U60-CP-04"
   ]
  },
  {
   "id": "U60-L05",
   "title": "跨市场上市",
   "minutes": 4,
   "html": "<div class=\"def\"><b>cross listing</b><br>Cross listing creates multiple price references.</div><p>同一企业的证券在多个市场交易的安排。</p><p>比较港股与美国存托凭证时要校正股数、币种和交易时间，并核实可否转换。</p><h3>模拟案例 · 拆解问题</h3><details class=\"card\"><summary>回看前面的推演</summary><p>昨日单位净值1元，今日成交1.08元。假定截至同一估值时点底层资产涨5%，外币相对人民币涨2%，忽略费用。</p></details><p>用同步估值估算单位价值为1×1.05×1.02=1.071元，参考溢价约0.84%，与相对昨日净值的8%差别很大。</p><details class=\"card\"><summary>回忆上一节 · 汇率对冲</summary><p>利用与原有货币敞口相反的现金流降低汇率波动影响。要检查覆盖比例、展期成本和资产市值变化，不能假定锁汇消除了股票波动。</p></details><div class=\"muted small\">所属知识点 · 跨市场配置：美港股、汇率与 QDII</div>",
   "checks": [
    "U60-CP-05"
   ]
  },
  {
   "id": "U60-L06",
   "title": "互联互通机制",
   "minutes": 4,
   "html": "<div class=\"def\"><b>stock connect</b><br>Stock connect links trading venues.</div><p>通过市场间制度安排让符合条件的参与者交易规定范围内的证券。</p><p>核对标的资格、交易日、结算及公司行动时，以当期交易所公告为准。</p><h3>想一想</h3><p>跨市场分散怎么检验？</p><details class=\"card\"><summary>对照推理过程</summary><p>统一成本口径、时区和币种，再按共同周末估值计算相关性。比较未对冲与假设对冲结果，单列换汇成本和休市错位影响。</p></details><details class=\"card\"><summary>回忆上一节 · 跨市场上市</summary><p>同一企业的证券在多个市场交易的安排。比较港股与美国存托凭证时要校正股数、币种和交易时间，并核实可否转换。</p></details><div class=\"muted small\">所属知识点 · 跨市场配置：美港股、汇率与 QDII</div>",
   "checks": [
    "U60-CP-06"
   ]
  },
  {
   "id": "U60-L07",
   "title": "合格境内机构投资者",
   "minutes": 4,
   "html": "<div class=\"def\"><b>qualified domestic institutional investor</b><br>A qualified domestic institutional investor manages overseas exposure.</div><p>获准在相应制度框架内开展境外证券投资的境内机构。</p><p>通过相关基金投资时需查看基金合同、申购限制和底层资产，额度变化可能影响新增份额。</p><h3>模拟案例 · 验证假设</h3><details class=\"card\"><summary>回看前面的推演</summary><p>昨日单位净值1元，今日成交1.08元。假定截至同一估值时点底层资产涨5%，外币相对人民币涨2%，忽略费用。</p><p>用同步估值估算单位价值为1×1.05×1.02=1.071元，参考溢价约0.84%，与相对昨日净值的8%差别很大。</p></details><p>若境外市场交易中断或产品限制申购，估算值和交易价格可能长期不同。要记录每个数据的时间戳。</p><details class=\"card\"><summary>回忆上一节 · 互联互通机制</summary><p>通过市场间制度安排让符合条件的参与者交易规定范围内的证券。核对标的资格、交易日、结算及公司行动时，以当期交易所公告为准。</p></details><div class=\"muted small\">所属知识点 · 跨市场配置：美港股、汇率与 QDII</div>",
   "checks": [
    "U60-CP-07"
   ]
  },
  {
   "id": "U60-L08",
   "title": "参考估值",
   "minutes": 4,
   "html": "<div class=\"def\"><b>indicative value</b><br>Stale quotes distort indicative value.</div><p>根据可获得的持仓、最新报价及汇率估计的盘中每份价值。</p><p>境外市场休市时部分价格可能滞后，它无法保证能以同一价格申赎。</p><h3>想一想</h3><p>怎样读美国年度申报表？</p><details class=\"card\"><summary>对照推理过程</summary><p>在10-K里依次追踪业务、风险、管理层讨论与财务附注。若比较境外上市的外国发行人，先确认实际提交的文件类型和适用会计准则。</p></details><details class=\"card\"><summary>回忆上一节 · 合格境内机构投资者</summary><p>获准在相应制度框架内开展境外证券投资的境内机构。通过相关基金投资时需查看基金合同、申购限制和底层资产，额度变化可能影响新增份额。</p></details><div class=\"muted small\">所属知识点 · 跨市场配置：美港股、汇率与 QDII</div>",
   "checks": [
    "U60-CP-08"
   ]
  },
  {
   "id": "U60-L09",
   "title": "净值溢价",
   "minutes": 5,
   "html": "<div class=\"def\"><b>premium to net asset value</b><br>A premium to net asset value can disappear.</div><p>市场成交价高出同一时点单位净值的比例。</p><p>即使底层资产不变，曾经支付的溢价消失也会使持有人亏损。</p><h3>动手算 · 教学模拟</h3><p>同一时点估计单位净值1.2元，场内价格1.26元，溢价多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">((1.26) ÷ 1.2-1) × 100 ≈ 5 %</div></details><div class=\"muted small\">所属知识点 · 跨市场配置：美港股、汇率与 QDII</div>",
   "checks": [
    "U60-CP-09"
   ]
  },
  {
   "id": "U60-L10",
   "title": "年度申报文件",
   "minutes": 5,
   "html": "<div class=\"def\"><b>annual filing</b><br>The annual filing describes currency risks.</div><p>公司依适用监管制度提交的年度信息披露。</p><p>研究美国境内发行人的年度表格时可定位业务、风险因素、管理层分析与审计报表，外国发行人可能采用其他表格。</p><h3>模拟案例 · 形成判断</h3><details class=\"card\"><summary>回看前面的推演</summary><p>昨日单位净值1元，今日成交1.08元。假定截至同一估值时点底层资产涨5%，外币相对人民币涨2%，忽略费用。</p><p>用同步估值估算单位价值为1×1.05×1.02=1.071元，参考溢价约0.84%，与相对昨日净值的8%差别很大。</p><p>若境外市场交易中断或产品限制申购，估算值和交易价格可能长期不同。要记录每个数据的时间戳。</p></details><p>将境外年度报告、基金公告与持仓日期对齐。分解资产本身、汇率、费用和场内溢价变化，标出无法同步估值的部分。</p><h3>回到开场问题</h3><p>境内跨境基金盘中比昨晚净值贵8%。是确定的高溢价，还是境外行情与汇率已经变动？</p><div class=\"tip\">把底层价格与汇率更新到可比时点再判断。</div><p>复盘时排除两种误读：① 昨日净值可直接代表实时价值；② 跨市场价格差都能立刻消除。用本节笔记记录你的判断依据。</p><div class=\"muted small\">所属知识点 · 跨市场配置：美港股、汇率与 QDII</div>",
   "checks": [
    "U60-CP-10"
   ]
  }
 ],
 "questions": [
  {
   "id": "U60-CP-01",
   "type": "mc",
   "lesson": "U60-L01",
   "kp": "PM-19",
   "diff": 1,
   "stem": "哪一项最能解释 home currency（本位计价货币）？",
   "options": [
    "公司依适用监管制度提交的年度信息披露",
    "报告资产和未来支出时选定的参照币种",
    "利用与原有货币敞口相反的现金流降低汇率波动影响"
   ],
   "answer": 1,
   "explain": "报告资产和未来支出时选定的参照币种。若学费按美元支付，仅看人民币账户增值可能遗漏未来美元负债同步上涨。",
   "check": true
  },
  {
   "id": "U60-CP-02",
   "type": "mc",
   "lesson": "U60-L02",
   "kp": "PM-19",
   "diff": 1,
   "stem": "哪一项最能解释 local return（当地币种收益）？",
   "options": [
    "报告资产和未来支出时选定的参照币种",
    "先按资产交易所在地币种计算的期间总回报",
    "同一企业的证券在多个市场交易的安排"
   ],
   "answer": 1,
   "explain": "先按资产交易所在地币种计算的期间总回报。美股美元收益为正时，若美元相对报告货币走弱，折算后仍可能亏损。",
   "check": true
  },
  {
   "id": "U60-CP-03",
   "type": "mc",
   "lesson": "U60-L03",
   "kp": "PM-19",
   "diff": 1,
   "stem": "哪一项最能解释 currency return（汇率收益）？",
   "options": [
    "利用与原有货币敞口相反的现金流降低汇率波动影响",
    "按每单位外币对应本币的报价计算汇率变化率",
    "通过市场间制度安排让符合条件的参与者交易规定范围内的证券"
   ],
   "answer": 1,
   "explain": "按每单位外币对应本币的报价计算汇率变化率。把资产本地增长倍数乘汇率增长倍数再减一，得到未对冲的本币回报。",
   "check": true
  },
  {
   "id": "U60-CP-04",
   "type": "mc",
   "lesson": "U60-L04",
   "kp": "PM-19",
   "diff": 1,
   "stem": "哪一项最能解释 currency hedge（汇率对冲）？",
   "options": [
    "公司依适用监管制度提交的年度信息披露",
    "利用与原有货币敞口相反的现金流降低汇率波动影响",
    "报告资产和未来支出时选定的参照币种"
   ],
   "answer": 1,
   "explain": "利用与原有货币敞口相反的现金流降低汇率波动影响。要检查覆盖比例、展期成本和资产市值变化，不能假定锁汇消除了股票波动。",
   "check": true
  },
  {
   "id": "U60-CP-05",
   "type": "mc",
   "lesson": "U60-L05",
   "kp": "PM-19",
   "diff": 1,
   "stem": "哪一项最能解释 cross listing（跨市场上市）？",
   "options": [
    "通过市场间制度安排让符合条件的参与者交易规定范围内的证券",
    "按每单位外币对应本币的报价计算汇率变化率",
    "同一企业的证券在多个市场交易的安排"
   ],
   "answer": 2,
   "explain": "同一企业的证券在多个市场交易的安排。比较港股与美国存托凭证时要校正股数、币种和交易时间，并核实可否转换。",
   "check": true
  },
  {
   "id": "U60-CP-06",
   "type": "mc",
   "lesson": "U60-L06",
   "kp": "PM-19",
   "diff": 1,
   "stem": "哪一项最能解释 stock connect（互联互通机制）？",
   "options": [
    "通过市场间制度安排让符合条件的参与者交易规定范围内的证券",
    "同一企业的证券在多个市场交易的安排",
    "利用与原有货币敞口相反的现金流降低汇率波动影响"
   ],
   "answer": 0,
   "explain": "通过市场间制度安排让符合条件的参与者交易规定范围内的证券。核对标的资格、交易日、结算及公司行动时，以当期交易所公告为准。",
   "check": true
  },
  {
   "id": "U60-CP-07",
   "type": "mc",
   "lesson": "U60-L07",
   "kp": "PM-19",
   "diff": 1,
   "stem": "哪一项最能解释 qualified domestic institutional investor（合格境内机构投资者）？",
   "options": [
    "利用与原有货币敞口相反的现金流降低汇率波动影响",
    "先按资产交易所在地币种计算的期间总回报",
    "获准在相应制度框架内开展境外证券投资的境内机构"
   ],
   "answer": 2,
   "explain": "获准在相应制度框架内开展境外证券投资的境内机构。通过相关基金投资时需查看基金合同、申购限制和底层资产，额度变化可能影响新增份额。",
   "check": true
  },
  {
   "id": "U60-CP-08",
   "type": "mc",
   "lesson": "U60-L08",
   "kp": "PM-19",
   "diff": 1,
   "stem": "哪一项最能解释 indicative value（参考估值）？",
   "options": [
    "利用与原有货币敞口相反的现金流降低汇率波动影响",
    "根据可获得的持仓、最新报价及汇率估计的盘中每份价值",
    "公司依适用监管制度提交的年度信息披露"
   ],
   "answer": 1,
   "explain": "根据可获得的持仓、最新报价及汇率估计的盘中每份价值。境外市场休市时部分价格可能滞后，它无法保证能以同一价格申赎。",
   "check": true
  },
  {
   "id": "U60-CP-09",
   "type": "mc",
   "lesson": "U60-L09",
   "kp": "PM-19",
   "diff": 1,
   "stem": "哪一项最能解释 premium to net asset value（净值溢价）？",
   "options": [
    "市场成交价高出同一时点单位净值的比例",
    "通过市场间制度安排让符合条件的参与者交易规定范围内的证券",
    "公司依适用监管制度提交的年度信息披露"
   ],
   "answer": 0,
   "explain": "市场成交价高出同一时点单位净值的比例。即使底层资产不变，曾经支付的溢价消失也会使持有人亏损。",
   "check": true
  },
  {
   "id": "U60-CP-10",
   "type": "mc",
   "lesson": "U60-L10",
   "kp": "PM-19",
   "diff": 1,
   "stem": "哪一项最能解释 annual filing（年度申报文件）？",
   "options": [
    "获准在相应制度框架内开展境外证券投资的境内机构",
    "公司依适用监管制度提交的年度信息披露",
    "先按资产交易所在地币种计算的期间总回报"
   ],
   "answer": 1,
   "explain": "公司依适用监管制度提交的年度信息披露。研究美国境内发行人的年度表格时可定位业务、风险因素、管理层分析与审计报表，外国发行人可能采用其他表格。",
   "check": true
  },
  {
   "id": "U60-MC-01",
   "type": "mc",
   "lesson": "U60-L01",
   "kp": "PM-19",
   "diff": 2,
   "stem": "若学费按美元支付，仅看人民币账户增值可能遗漏未来美元负债同步上涨。<br>这段话对应哪个概念？",
   "options": [
    "当地币种收益",
    "本位计价货币",
    "年度申报文件"
   ],
   "answer": 1,
   "explain": "<b>本位计价货币</b>。若学费按美元支付，仅看人民币账户增值可能遗漏未来美元负债同步上涨。<br>本位计价货币：报告资产和未来支出时选定的参照币种。<br>当地币种收益：先按资产交易所在地币种计算的期间总回报。<br>年度申报文件：公司依适用监管制度提交的年度信息披露。"
  },
  {
   "id": "U60-MC-02",
   "type": "mc",
   "lesson": "U60-L02",
   "kp": "PM-19",
   "diff": 2,
   "stem": "美股美元收益为正时，若美元相对报告货币走弱，折算后仍可能亏损。<br>这段话对应哪个概念？",
   "options": [
    "当地币种收益",
    "汇率对冲",
    "汇率收益"
   ],
   "answer": 0,
   "explain": "<b>当地币种收益</b>。美股美元收益为正时，若美元相对报告货币走弱，折算后仍可能亏损。<br>当地币种收益：先按资产交易所在地币种计算的期间总回报。<br>汇率收益：按每单位外币对应本币的报价计算汇率变化率。<br>汇率对冲：利用与原有货币敞口相反的现金流降低汇率波动影响。"
  },
  {
   "id": "U60-MC-03",
   "type": "mc",
   "lesson": "U60-L03",
   "kp": "PM-19",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>Currency return affects foreign holdings.</i><br>其中的核心术语指什么？",
   "options": [
    "汇率收益",
    "年度申报文件",
    "参考估值"
   ],
   "answer": 0,
   "explain": "<b>汇率收益</b>。把资产本地增长倍数乘汇率增长倍数再减一，得到未对冲的本币回报。<br>汇率收益：按每单位外币对应本币的报价计算汇率变化率。<br>参考估值：根据可获得的持仓、最新报价及汇率估计的盘中每份价值。<br>年度申报文件：公司依适用监管制度提交的年度信息披露。"
  },
  {
   "id": "U60-MC-04",
   "type": "mc",
   "lesson": "U60-L04",
   "kp": "PM-19",
   "diff": 2,
   "stem": "要检查覆盖比例、展期成本和资产市值变化，不能假定锁汇消除了股票波动。<br>这段话对应哪个概念？",
   "options": [
    "汇率收益",
    "年度申报文件",
    "汇率对冲"
   ],
   "answer": 2,
   "explain": "<b>汇率对冲</b>。要检查覆盖比例、展期成本和资产市值变化，不能假定锁汇消除了股票波动。<br>汇率收益：按每单位外币对应本币的报价计算汇率变化率。<br>汇率对冲：利用与原有货币敞口相反的现金流降低汇率波动影响。<br>年度申报文件：公司依适用监管制度提交的年度信息披露。"
  },
  {
   "id": "U60-MC-05",
   "type": "mc",
   "lesson": "U60-L05",
   "kp": "PM-19",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Listing of securities in multiple markets.",
   "options": [
    "premium to net asset value",
    "local return",
    "cross listing"
   ],
   "answer": 2,
   "explain": "<b>跨市场上市</b>。比较港股与美国存托凭证时要校正股数、币种和交易时间，并核实可否转换。<br>当地币种收益：先按资产交易所在地币种计算的期间总回报。<br>跨市场上市：同一企业的证券在多个市场交易的安排。<br>净值溢价：市场成交价高出同一时点单位净值的比例。"
  },
  {
   "id": "U60-MC-06",
   "type": "mc",
   "lesson": "U60-L06",
   "kp": "PM-19",
   "diff": 2,
   "stem": "核对标的资格、交易日、结算及公司行动时，以当期交易所公告为准。<br>这段话对应哪个概念？",
   "options": [
    "互联互通机制",
    "净值溢价",
    "本位计价货币"
   ],
   "answer": 0,
   "explain": "<b>互联互通机制</b>。核对标的资格、交易日、结算及公司行动时，以当期交易所公告为准。<br>本位计价货币：报告资产和未来支出时选定的参照币种。<br>互联互通机制：通过市场间制度安排让符合条件的参与者交易规定范围内的证券。<br>净值溢价：市场成交价高出同一时点单位净值的比例。"
  },
  {
   "id": "U60-MC-07",
   "type": "mc",
   "lesson": "U60-L07",
   "kp": "PM-19",
   "diff": 2,
   "stem": "通过相关基金投资时需查看基金合同、申购限制和底层资产，额度变化可能影响新增份额。<br>这段话对应哪个概念？",
   "options": [
    "合格境内机构投资者",
    "汇率对冲",
    "当地币种收益"
   ],
   "answer": 0,
   "explain": "<b>合格境内机构投资者</b>。通过相关基金投资时需查看基金合同、申购限制和底层资产，额度变化可能影响新增份额。<br>当地币种收益：先按资产交易所在地币种计算的期间总回报。<br>汇率对冲：利用与原有货币敞口相反的现金流降低汇率波动影响。<br>合格境内机构投资者：获准在相应制度框架内开展境外证券投资的境内机构。"
  },
  {
   "id": "U60-MC-08",
   "type": "mc",
   "lesson": "U60-L08",
   "kp": "PM-19",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>Stale quotes distort indicative value.</i><br>其中的核心术语指什么？",
   "options": [
    "合格境内机构投资者",
    "参考估值",
    "年度申报文件"
   ],
   "answer": 1,
   "explain": "<b>参考估值</b>。境外市场休市时部分价格可能滞后，它无法保证能以同一价格申赎。<br>合格境内机构投资者：获准在相应制度框架内开展境外证券投资的境内机构。<br>参考估值：根据可获得的持仓、最新报价及汇率估计的盘中每份价值。<br>年度申报文件：公司依适用监管制度提交的年度信息披露。"
  },
  {
   "id": "U60-MC-09",
   "type": "mc",
   "lesson": "U60-L09",
   "kp": "PM-19",
   "diff": 2,
   "stem": "即使底层资产不变，曾经支付的溢价消失也会使持有人亏损。<br>这段话对应哪个概念？",
   "options": [
    "本位计价货币",
    "合格境内机构投资者",
    "净值溢价"
   ],
   "answer": 2,
   "explain": "<b>净值溢价</b>。即使底层资产不变，曾经支付的溢价消失也会使持有人亏损。<br>本位计价货币：报告资产和未来支出时选定的参照币种。<br>合格境内机构投资者：获准在相应制度框架内开展境外证券投资的境内机构。<br>净值溢价：市场成交价高出同一时点单位净值的比例。"
  },
  {
   "id": "U60-MC-10",
   "type": "mc",
   "lesson": "U60-L10",
   "kp": "PM-19",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Yearly disclosure submitted to a regulator.",
   "options": [
    "local return",
    "annual filing",
    "currency hedge"
   ],
   "answer": 1,
   "explain": "<b>年度申报文件</b>。研究美国境内发行人的年度表格时可定位业务、风险因素、管理层分析与审计报表，外国发行人可能采用其他表格。<br>当地币种收益：先按资产交易所在地币种计算的期间总回报。<br>汇率对冲：利用与原有货币敞口相反的现金流降低汇率波动影响。<br>年度申报文件：公司依适用监管制度提交的年度信息披露。"
  },
  {
   "id": "U60-CS-01",
   "type": "mc",
   "lesson": "U60-L10",
   "kp": "PM-19",
   "diff": 3,
   "stem": "对本案例「跨市场配置：美港股、汇率与 QDII」，最合理的判断是什么？",
   "options": [
    "把底层价格与汇率更新到可比时点再判断",
    "昨日净值可直接代表实时价值",
    "跨市场价格差都能立刻消除"
   ],
   "answer": 0,
   "explain": "把底层价格与汇率更新到可比时点再判断。报告资产和未来支出时选定的参照币种。若学费按美元支付，仅看人民币账户增值可能遗漏未来美元负债同步上涨。",
   "caseId": "main"
  },
  {
   "id": "U60-CS-02",
   "type": "mc",
   "lesson": "U60-L03",
   "kp": "PM-19",
   "diff": 2,
   "stem": "境外资产本币涨10%，每单位外币折人民币的报价变化-5%，不对冲，人民币回报多少？",
   "options": [
    "3.6%",
    "5.4%",
    "4.5%"
   ],
   "answer": 2,
   "explain": "(1.1 × (1+(-5) ÷ 100)-1) × 100 ≈ 4.5 %",
   "caseId": "main"
  },
  {
   "id": "U60-NUM-01",
   "kp": "PM-19",
   "type": "num",
   "lesson": "U60-L03",
   "stem": "境外资产本币涨10%，每单位外币折人民币的报价变化3%，不对冲，人民币回报多少？ 输入数值，保留两位小数。",
   "answer": 13.3,
   "tol": 0.00501,
   "unit": "%",
   "explain": "(1.1 × (1+(3) ÷ 100)-1) × 100 ≈ 13.3 %",
   "diff": 2
  },
  {
   "id": "U60-CS-03",
   "type": "mc",
   "lesson": "U60-L09",
   "kp": "PM-19",
   "diff": 2,
   "stem": "同一时点估计单位净值1.2元，场内价格1.26元，溢价多少？",
   "options": [
    "3%",
    "5%",
    "4%"
   ],
   "answer": 1,
   "explain": "((1.26) ÷ 1.2-1) × 100 ≈ 5 %",
   "caseId": "main"
  },
  {
   "id": "U60-NUM-02",
   "kp": "PM-19",
   "type": "num",
   "lesson": "U60-L09",
   "stem": "同一时点估计单位净值1.2元，场内价格1.32元，溢价多少？ 输入数值，保留两位小数。",
   "answer": 10.0,
   "tol": 0.00501,
   "unit": "%",
   "explain": "((1.32) ÷ 1.2-1) × 100 ≈ 10 %",
   "diff": 2
  },
  {
   "id": "U60-OPEN-01",
   "type": "open",
   "kp": "PM-19",
   "lesson": "U60-L10",
   "diff": 3,
   "stem": "境内跨境基金盘中比昨晚净值贵8%。是确定的高溢价，还是境外行情与汇率已经变动？请用两条证据回应「昨日净值可直接代表实时价值」，并指出还需要哪些数据。",
   "reference": "把底层价格与汇率更新到可比时点再判断。<br>昨日单位净值1元，今日成交1.08元。假定截至同一估值时点底层资产涨5%，外币相对人民币涨2%，忽略费用。<br>用同步估值估算单位价值为1×1.05×1.02=1.071元，参考溢价约0.84%，与相对昨日净值的8%差别很大。<br>若境外市场交易中断或产品限制申购，估算值和交易价格可能长期不同。要记录每个数据的时间戳。<br>将境外年度报告、基金公告与持仓日期对齐。分解资产本身、汇率、费用和场内溢价变化，标出无法同步估值的部分。<br>可交付成果：汇率对冲与否的回报对比；跨市场相关性分析"
  }
 ],
 "cards": [
  {
   "id": "U60-C-01",
   "lesson": "U60-L01",
   "front": "若学费按美元支付，仅看人民币账户增值可能遗漏未来美元负债同步上涨。<br>这里最相关的概念是什么？",
   "back": "<b>本位计价货币</b> · home currency /ˈhoʊm ˈkɝənsi/<br>报告资产和未来支出时选定的参照币种。"
  },
  {
   "id": "U60-C-02",
   "lesson": "U60-L02",
   "front": "美股美元收益为正时，若美元相对报告货币走弱，折算后仍可能亏损。<br>这里最相关的概念是什么？",
   "back": "<b>当地币种收益</b> · local return /ˈloʊkəl ɹɪˈtɝn/<br>先按资产交易所在地币种计算的期间总回报。"
  },
  {
   "id": "U60-C-03",
   "lesson": "U60-L03",
   "front": "把资产本地增长倍数乘汇率增长倍数再减一，得到未对冲的本币回报。<br>这里最相关的概念是什么？",
   "back": "<b>汇率收益</b> · currency return /ˈkɝənsi ɹɪˈtɝn/<br>按每单位外币对应本币的报价计算汇率变化率。"
  },
  {
   "id": "U60-C-04",
   "lesson": "U60-L04",
   "front": "要检查覆盖比例、展期成本和资产市值变化，不能假定锁汇消除了股票波动。<br>这里最相关的概念是什么？",
   "back": "<b>汇率对冲</b> · currency hedge /ˈkɝənsi ˈhɛdʒ/<br>利用与原有货币敞口相反的现金流降低汇率波动影响。"
  },
  {
   "id": "U60-C-05",
   "lesson": "U60-L05",
   "front": "比较港股与美国存托凭证时要校正股数、币种和交易时间，并核实可否转换。<br>这里最相关的概念是什么？",
   "back": "<b>跨市场上市</b> · cross listing /ˈkɹɔs ˈlɪstɪŋ/<br>同一企业的证券在多个市场交易的安排。"
  },
  {
   "id": "U60-C-06",
   "lesson": "U60-L06",
   "front": "核对标的资格、交易日、结算及公司行动时，以当期交易所公告为准。<br>这里最相关的概念是什么？",
   "back": "<b>互联互通机制</b> · stock connect /ˈstɑk kəˈnɛkt/<br>通过市场间制度安排让符合条件的参与者交易规定范围内的证券。"
  },
  {
   "id": "U60-C-07",
   "lesson": "U60-L07",
   "front": "通过相关基金投资时需查看基金合同、申购限制和底层资产，额度变化可能影响新增份额。<br>这里最相关的概念是什么？",
   "back": "<b>合格境内机构投资者</b> · qualified domestic institutional investor /ˈkwɑləˌfaɪd dəˈmɛstɪk ˌɪnstɪˈtuʃənəl ɪnˈvɛstɚ/<br>获准在相应制度框架内开展境外证券投资的境内机构。"
  },
  {
   "id": "U60-C-08",
   "lesson": "U60-L08",
   "front": "境外市场休市时部分价格可能滞后，它无法保证能以同一价格申赎。<br>这里最相关的概念是什么？",
   "back": "<b>参考估值</b> · indicative value /ˌɪnˈdɪkətɪv ˈvælju/<br>根据可获得的持仓、最新报价及汇率估计的盘中每份价值。"
  },
  {
   "id": "U60-C-09",
   "lesson": "U60-L09",
   "front": "即使底层资产不变，曾经支付的溢价消失也会使持有人亏损。<br>这里最相关的概念是什么？",
   "back": "<b>净值溢价</b> · premium to net asset value /ˈpɹimiəm tə ˈnɛt ˈæsɛt ˈvælju/<br>市场成交价高出同一时点单位净值的比例。"
  },
  {
   "id": "U60-C-10",
   "lesson": "U60-L10",
   "front": "研究美国境内发行人的年度表格时可定位业务、风险因素、管理层分析与审计报表，外国发行人可能采用其他表格。<br>这里最相关的概念是什么？",
   "back": "<b>年度申报文件</b> · annual filing /ˈænjuəl ˈfaɪlɪŋ/<br>公司依适用监管制度提交的年度信息披露。"
  }
 ],
 "terms": [
  {
   "id": "T-U60-01",
   "kp": "PM-19",
   "lesson": "U60-L01",
   "zh": "本位计价货币",
   "en": "home currency",
   "ipa": "/ˈhoʊm ˈkɝənsi/",
   "def_zh": "报告资产和未来支出时选定的参照币种。若学费按美元支付，仅看人民币账户增值可能遗漏未来美元负债同步上涨。",
   "def_en": "Currency chosen for reporting wealth.",
   "ex": "Choose a home currency for reporting."
  },
  {
   "id": "T-U60-02",
   "kp": "PM-19",
   "lesson": "U60-L02",
   "zh": "当地币种收益",
   "en": "local return",
   "ipa": "/ˈloʊkəl ɹɪˈtɝn/",
   "def_zh": "先按资产交易所在地币种计算的期间总回报。美股美元收益为正时，若美元相对报告货币走弱，折算后仍可能亏损。",
   "def_en": "Performance in the original asset currency.",
   "ex": "Local return excludes translation into home currency."
  },
  {
   "id": "T-U60-03",
   "kp": "PM-19",
   "lesson": "U60-L03",
   "zh": "汇率收益",
   "en": "currency return",
   "ipa": "/ˈkɝənsi ɹɪˈtɝn/",
   "def_zh": "按每单位外币对应本币的报价计算汇率变化率。把资产本地增长倍数乘汇率增长倍数再减一，得到未对冲的本币回报。",
   "def_en": "Return from exchange rate movements.",
   "ex": "Currency return affects foreign holdings."
  },
  {
   "id": "T-U60-04",
   "kp": "PM-19",
   "lesson": "U60-L04",
   "zh": "汇率对冲",
   "en": "currency hedge",
   "ipa": "/ˈkɝənsi ˈhɛdʒ/",
   "def_zh": "利用与原有货币敞口相反的现金流降低汇率波动影响。要检查覆盖比例、展期成本和资产市值变化，不能假定锁汇消除了股票波动。",
   "def_en": "Offsetting exposure to exchange rate changes.",
   "ex": "A currency hedge reduces exchange rate exposure."
  },
  {
   "id": "T-U60-05",
   "kp": "PM-19",
   "lesson": "U60-L05",
   "zh": "跨市场上市",
   "en": "cross listing",
   "ipa": "/ˈkɹɔs ˈlɪstɪŋ/",
   "def_zh": "同一企业的证券在多个市场交易的安排。比较港股与美国存托凭证时要校正股数、币种和交易时间，并核实可否转换。",
   "def_en": "Listing of securities in multiple markets.",
   "ex": "Cross listing creates multiple price references."
  },
  {
   "id": "T-U60-06",
   "kp": "PM-19",
   "lesson": "U60-L06",
   "zh": "互联互通机制",
   "en": "stock connect",
   "ipa": "/ˈstɑk kəˈnɛkt/",
   "def_zh": "通过市场间制度安排让符合条件的参与者交易规定范围内的证券。核对标的资格、交易日、结算及公司行动时，以当期交易所公告为准。",
   "def_en": "Framework linking eligible trading venues.",
   "ex": "Stock connect links trading venues."
  },
  {
   "id": "T-U60-07",
   "kp": "PM-19",
   "lesson": "U60-L07",
   "zh": "合格境内机构投资者",
   "en": "qualified domestic institutional investor",
   "ipa": "/ˈkwɑləˌfaɪd dəˈmɛstɪk ˌɪnstɪˈtuʃənəl ɪnˈvɛstɚ/",
   "def_zh": "获准在相应制度框架内开展境外证券投资的境内机构。通过相关基金投资时需查看基金合同、申购限制和底层资产，额度变化可能影响新增份额。",
   "def_en": "Domestic institution permitted to invest overseas.",
   "ex": "A qualified domestic institutional investor manages overseas exposure."
  },
  {
   "id": "T-U60-08",
   "kp": "PM-19",
   "lesson": "U60-L08",
   "zh": "参考估值",
   "en": "indicative value",
   "ipa": "/ˌɪnˈdɪkətɪv ˈvælju/",
   "def_zh": "根据可获得的持仓、最新报价及汇率估计的盘中每份价值。境外市场休市时部分价格可能滞后，它无法保证能以同一价格申赎。",
   "def_en": "Estimated current value based on available inputs.",
   "ex": "Stale quotes distort indicative value."
  },
  {
   "id": "T-U60-09",
   "kp": "PM-19",
   "lesson": "U60-L09",
   "zh": "净值溢价",
   "en": "premium to net asset value",
   "ipa": "/ˈpɹimiəm tə ˈnɛt ˈæsɛt ˈvælju/",
   "def_zh": "市场成交价高出同一时点单位净值的比例。即使底层资产不变，曾经支付的溢价消失也会使持有人亏损。",
   "def_en": "Excess of trading price over net asset value.",
   "ex": "A premium to net asset value can disappear."
  },
  {
   "id": "T-U60-10",
   "kp": "PM-19",
   "lesson": "U60-L10",
   "zh": "年度申报文件",
   "en": "annual filing",
   "ipa": "/ˈænjuəl ˈfaɪlɪŋ/",
   "def_zh": "公司依适用监管制度提交的年度信息披露。研究美国境内发行人的年度表格时可定位业务、风险因素、管理层分析与审计报表，外国发行人可能采用其他表格。",
   "def_en": "Yearly disclosure submitted to a regulator.",
   "ex": "The annual filing describes currency risks."
  }
 ],
 "cases": {
  "main": "境内跨境基金盘中比昨晚净值贵8%。是确定的高溢价，还是境外行情与汇率已经变动？<br>以下为教学模拟，按各题独立给定的数据作答。"
 },
 "summary": "<h1>跨市场配置：美港股、汇率与 QDII</h1><p>境内跨境基金盘中比昨晚净值贵8%。是确定的高溢价，还是境外行情与汇率已经变动？</p><div class=\"tip\">把底层价格与汇率更新到可比时点再判断。</div><p><b>本位计价货币</b>　报告资产和未来支出时选定的参照币种。</p><p><b>当地币种收益</b>　先按资产交易所在地币种计算的期间总回报。</p><p><b>汇率收益</b>　按每单位外币对应本币的报价计算汇率变化率。</p><p><b>汇率对冲</b>　利用与原有货币敞口相反的现金流降低汇率波动影响。</p><p><b>跨市场上市</b>　同一企业的证券在多个市场交易的安排。</p><p><b>互联互通机制</b>　通过市场间制度安排让符合条件的参与者交易规定范围内的证券。</p><p><b>合格境内机构投资者</b>　获准在相应制度框架内开展境外证券投资的境内机构。</p><p><b>参考估值</b>　根据可获得的持仓、最新报价及汇率估计的盘中每份价值。</p><p><b>净值溢价</b>　市场成交价高出同一时点单位净值的比例。</p><p><b>年度申报文件</b>　公司依适用监管制度提交的年度信息披露。</p><p>境外资产本币涨10%，每单位外币折人民币的报价变化-5%，不对冲，人民币回报多少？</p><div class=\"formula\">(1.1 × (1+(-5) ÷ 100)-1) × 100 ≈ 4.5 %</div><p>同一时点估计单位净值1.2元，场内价格1.26元，溢价多少？</p><div class=\"formula\">((1.26) ÷ 1.2-1) × 100 ≈ 5 %</div><h3>案例复盘 · 教学模拟</h3><p>昨日单位净值1元，今日成交1.08元。假定截至同一估值时点底层资产涨5%，外币相对人民币涨2%，忽略费用。</p><p>用同步估值估算单位价值为1×1.05×1.02=1.071元，参考溢价约0.84%，与相对昨日净值的8%差别很大。</p><p>若境外市场交易中断或产品限制申购，估算值和交易价格可能长期不同。要记录每个数据的时间戳。</p><p>将境外年度报告、基金公告与持仓日期对齐。分解资产本身、汇率、费用和场内溢价变化，标出无法同步估值的部分。</p>",
 "weekend": {
  "minutes": 90,
  "html": "<h3>汇率对冲与否的回报对比；跨市场相关性分析</h3><p>先用以下模拟数据做两个独立的单元测试，再接入真实材料。公式中 x 代表题目变化的参数，** 表示乘方。</p><p>境外资产本币涨10%，每单位外币折人民币的报价变化-5%，不对冲，人民币回报多少？</p><pre>(1.1*(1+x/100)-1)*100</pre><p>(1.1 × (1+(-5) ÷ 100)-1) × 100 ≈ 4.5 %</p><details><summary>境外资产本币涨10%，每单位外币折人民币的报价变化3%，不对冲，人民币回报多少？</summary>(1.1 × (1+(3) ÷ 100)-1) × 100 ≈ 13.3 %</details><p>同一时点估计单位净值1.2元，场内价格1.26元，溢价多少？</p><pre>(x/1.2-1)*100</pre><p>((1.26) ÷ 1.2-1) × 100 ≈ 5 %</p><details><summary>同一时点估计单位净值1.2元，场内价格1.32元，溢价多少？</summary>((1.32) ÷ 1.2-1) × 100 ≈ 10 %</details><h3>研究记录</h3><p>境内跨境基金盘中比昨晚净值贵8%。是确定的高溢价，还是境外行情与汇率已经变动？</p><p>列出原始数据、观察日期、计量单位和缺失项。改变一个假设，比较结论。将计算与解释分开保存，记录哪条证据会使你改变判断。</p>"
 },
 "sources": [
  [
   "International Investing",
   "https://www.investor.gov/introduction-investing/investing-basics/investment-products/international-investing"
  ]
 ],
 "refs": "链接供案例背景或方法延伸阅读。练习数据均为模拟，未代表实际成交或投资建议。"
};
