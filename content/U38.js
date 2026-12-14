(window.FIN = window.FIN || {units:{}}).units.U38 = {
 "id": "U38",
 "title": "财务建模与预测",
 "subtitle": "Financial Modeling & Forecasting",
 "tagline": "案例推演与计算练习",
 "opening": "给主线消费公司预测明年报表。收入增长20%却出现现金缺口，模型应该先改哪里？",
 "points": [
  "FSA-15"
 ],
 "lessons": [
  {
   "id": "U38-L01",
   "title": "收入驱动因素",
   "minutes": 4,
   "html": "<div class=\"def\"><b>revenue driver</b><br>Customer traffic is a revenue driver.</div><div class=\"hook\"><p>给主线消费公司预测明年报表。收入增长20%却出现现金缺口，模型应该先改哪里？</p></div><p>能解释收入变化的具体业务量或定价变量。</p><p>把销售拆成门店数、每店客流和客单价，能区分开店扩张和存量改善。</p><div class=\"muted small\">所属知识点 · 财务建模与预测</div>",
   "checks": [
    "U38-CP-01"
   ]
  },
  {
   "id": "U38-L02",
   "title": "销量增长",
   "minutes": 5,
   "html": "<div class=\"def\"><b>volume growth</b><br>Volume growth lifted revenue.</div><p>同口径售出数量相对上期的变化比例。</p><p>销量涨10%、单价涨5%时收入涨15.5%，两项增长存在交叉项。</p><h3>模拟案例 · 阅读数据</h3><p>起始现金20万元，计划本年净利35万元，折旧10万元，应收增加30万元，存货增加15万元，应付增加5万元。</p><h3>动手算 · 教学模拟</h3><p>去年收入100万元，今年销量增长10%，单价增长5%，本年收入多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">100 × (1+(10) ÷ 100) × 1.05 ≈ 115.5 万元</div></details><div class=\"muted small\">所属知识点 · 财务建模与预测</div>",
   "checks": [
    "U38-CP-02"
   ]
  },
  {
   "id": "U38-L03",
   "title": "毛利率",
   "minutes": 4,
   "html": "<div class=\"def\"><b>gross margin</b><br>Higher input prices compressed gross margin.</div><p>营业收入减营业成本后除以收入。</p><p>预测时将原料、人工和产品结构分开，避免把一次性的低价库存优势永久外推。</p><h3>想一想</h3><p>为什么不能把收入增速直接当现金增速？</p><details class=\"card\"><summary>对照推理过程</summary><p>销量和价格决定收入，回款天数与预付条件影响收现。先算收入，再按期初应收加赊销减期末应收推算回款。</p></details><details class=\"card\"><summary>回忆上一节 · 销量增长</summary><p>同口径售出数量相对上期的变化比例。销量涨10%、单价涨5%时收入涨15.5%，两项增长存在交叉项。</p></details><div class=\"muted small\">所属知识点 · 财务建模与预测</div>",
   "checks": [
    "U38-CP-03"
   ]
  },
  {
   "id": "U38-L04",
   "title": "经营费用",
   "minutes": 4,
   "html": "<div class=\"def\"><b>operating expense</b><br>Rent is an operating expense.</div><p>为维持销售、管理和研发等经营活动发生的费用。</p><p>固定总部开支与按订单产生的佣金应采用不同预测驱动。</p><details class=\"card\"><summary>回忆上一节 · 毛利率</summary><p>营业收入减营业成本后除以收入。预测时将原料、人工和产品结构分开，避免把一次性的低价库存优势永久外推。</p></details><div class=\"muted small\">所属知识点 · 财务建模与预测</div>",
   "checks": [
    "U38-CP-04"
   ]
  },
  {
   "id": "U38-L05",
   "title": "应收预测",
   "minutes": 5,
   "html": "<div class=\"def\"><b>receivables forecast</b><br>Longer credit terms raise the receivables forecast.</div><p>根据赊销规模和预计收款速度估算未来应收占用。</p><p>若全年销售均匀，日均赊销乘回款天数可近似期末应收，旺季集中时要重算。</p><h3>模拟案例 · 拆解问题</h3><details class=\"card\"><summary>回看前面的推演</summary><p>起始现金20万元，计划本年净利35万元，折旧10万元，应收增加30万元，存货增加15万元，应付增加5万元。</p></details><p>经营现金为35+10−30−15+5=5万元。支付40万元设备款且没有融资时，模型期末现金为负15万元。</p><h3>动手算 · 教学模拟</h3><p>全年均匀赊销730万元，回款期45天，按365天估计占用资金多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">2 × (45) ≈ 90 万元</div></details><div class=\"muted small\">所属知识点 · 财务建模与预测</div>",
   "checks": [
    "U38-CP-05"
   ]
  },
  {
   "id": "U38-L06",
   "title": "折旧明细表",
   "minutes": 4,
   "html": "<div class=\"def\"><b>depreciation schedule</b><br>The depreciation schedule tracks asset additions.</div><p>按资产批次记录期初余额、新增、处置、寿命和当期折旧。</p><p>年中投产通常只覆盖部分年度，直接按年末原值计全年可能高估费用。</p><h3>想一想</h3><p>一条设备采购怎样影响三张表？</p><details class=\"card\"><summary>对照推理过程</summary><p>现金购买100万元设备时，现金减少、固定资产增加、投资现金流流出。此后折旧减少利润与资产账面额，间接法经营现金再加回非现金费用。</p></details><details class=\"card\"><summary>回忆上一节 · 应收预测</summary><p>根据赊销规模和预计收款速度估算未来应收占用。若全年销售均匀，日均赊销乘回款天数可近似期末应收，旺季集中时要重算。</p></details><div class=\"muted small\">所属知识点 · 财务建模与预测</div>",
   "checks": [
    "U38-CP-06"
   ]
  },
  {
   "id": "U38-L07",
   "title": "现金预算",
   "minutes": 4,
   "html": "<div class=\"def\"><b>cash budget</b><br>The cash budget revealed a temporary deficit.</div><p>按时间列出预计现金流入、流出与余额的表格。</p><p>年末仍有结余不代表五月能支付设备款，需逐月寻找最低余额。</p><h3>模拟案例 · 验证假设</h3><details class=\"card\"><summary>回看前面的推演</summary><p>起始现金20万元，计划本年净利35万元，折旧10万元，应收增加30万元，存货增加15万元，应付增加5万元。</p><p>经营现金为35+10−30−15+5=5万元。支付40万元设备款且没有融资时，模型期末现金为负15万元。</p></details><p>若要求保留10万元余额，需要补足25万元。下期还要把融资费用回填利润表，并在负债表登记借款。</p><details class=\"card\"><summary>回忆上一节 · 折旧明细表</summary><p>按资产批次记录期初余额、新增、处置、寿命和当期折旧。年中投产通常只覆盖部分年度，直接按年末原值计全年可能高估费用。</p></details><div class=\"muted small\">所属知识点 · 财务建模与预测</div>",
   "checks": [
    "U38-CP-07"
   ]
  },
  {
   "id": "U38-L08",
   "title": "平衡校验",
   "minutes": 4,
   "html": "<div class=\"def\"><b>balance check</b><br>A balance check caught a missing entry.</div><p>核对资产与负债加权益之差是否为零的模型控制。</p><p>差额恰等于折旧时应查固定资产滚动与现金流加回是否同步。</p><h3>想一想</h3><p>怎样避免循环引用？</p><details class=\"card\"><summary>对照推理过程</summary><p>新增借款影响利息，利息又改变现金缺口。可先明确借款发生在期末、用期初余额计息；若使用平均余额则显式求解或设定收敛检查。</p></details><details class=\"card\"><summary>回忆上一节 · 现金预算</summary><p>按时间列出预计现金流入、流出与余额的表格。年末仍有结余不代表五月能支付设备款，需逐月寻找最低余额。</p></details><div class=\"muted small\">所属知识点 · 财务建模与预测</div>",
   "checks": [
    "U38-CP-08"
   ]
  },
  {
   "id": "U38-L09",
   "title": "情景分析",
   "minutes": 4,
   "html": "<div class=\"def\"><b>scenario analysis</b><br>Scenario analysis links demand and collections.</div><p>同时改变一组有经济联系的假设来比较结果。</p><p>衰退情景可同时降低销量、延迟回款并改变融资成本，避免参数组合相互冲突。</p><details class=\"card\"><summary>回忆上一节 · 平衡校验</summary><p>核对资产与负债加权益之差是否为零的模型控制。差额恰等于折旧时应查固定资产滚动与现金流加回是否同步。</p></details><div class=\"muted small\">所属知识点 · 财务建模与预测</div>",
   "checks": [
    "U38-CP-09"
   ]
  },
  {
   "id": "U38-L10",
   "title": "敏感性分析",
   "minutes": 5,
   "html": "<div class=\"def\"><b>sensitivity analysis</b><br>Sensitivity analysis isolates a single driver.</div><p>固定其他条件，观察一个或几个关键输入变化如何影响结果。</p><p>单独延长回款天数可以量化现金缺口对信用政策的敏感程度。</p><h3>模拟案例 · 形成判断</h3><details class=\"card\"><summary>回看前面的推演</summary><p>起始现金20万元，计划本年净利35万元，折旧10万元，应收增加30万元，存货增加15万元，应付增加5万元。</p><p>经营现金为35+10−30−15+5=5万元。支付40万元设备款且没有融资时，模型期末现金为负15万元。</p><p>若要求保留10万元余额，需要补足25万元。下期还要把融资费用回填利润表，并在负债表登记借款。</p></details><p>检查固定资产、留存收益、现金三张滚动表。以回款延后和毛利下滑做联合情景，找出最先触发的约束。</p><h3>回到开场问题</h3><p>给主线消费公司预测明年报表。收入增长20%却出现现金缺口，模型应该先改哪里？</p><div class=\"tip\">核对应收、备货、资本开支和融资时间。</div><p>复盘时排除两种误读：① 直接把现金填成平衡数；② 假设利润全部立即收现。用本节笔记记录你的判断依据。</p><div class=\"muted small\">所属知识点 · 财务建模与预测</div>",
   "checks": [
    "U38-CP-10"
   ]
  }
 ],
 "questions": [
  {
   "id": "U38-CP-01",
   "type": "mc",
   "lesson": "U38-L01",
   "kp": "FSA-15",
   "diff": 1,
   "stem": "哪一项最能解释 revenue driver（收入驱动因素）？",
   "options": [
    "能解释收入变化的具体业务量或定价变量",
    "固定其他条件，观察一个或几个关键输入变化如何影响结果",
    "按时间列出预计现金流入、流出与余额的表格"
   ],
   "answer": 0,
   "explain": "能解释收入变化的具体业务量或定价变量。把销售拆成门店数、每店客流和客单价，能区分开店扩张和存量改善。",
   "check": true
  },
  {
   "id": "U38-CP-02",
   "type": "mc",
   "lesson": "U38-L02",
   "kp": "FSA-15",
   "diff": 1,
   "stem": "哪一项最能解释 volume growth（销量增长）？",
   "options": [
    "同口径售出数量相对上期的变化比例",
    "按资产批次记录期初余额、新增、处置、寿命和当期折旧",
    "同时改变一组有经济联系的假设来比较结果"
   ],
   "answer": 0,
   "explain": "同口径售出数量相对上期的变化比例。销量涨10%、单价涨5%时收入涨15.5%，两项增长存在交叉项。",
   "check": true
  },
  {
   "id": "U38-CP-03",
   "type": "mc",
   "lesson": "U38-L03",
   "kp": "FSA-15",
   "diff": 1,
   "stem": "哪一项最能解释 gross margin（毛利率）？",
   "options": [
    "营业收入减营业成本后除以收入",
    "根据赊销规模和预计收款速度估算未来应收占用",
    "同口径售出数量相对上期的变化比例"
   ],
   "answer": 0,
   "explain": "营业收入减营业成本后除以收入。预测时将原料、人工和产品结构分开，避免把一次性的低价库存优势永久外推。",
   "check": true
  },
  {
   "id": "U38-CP-04",
   "type": "mc",
   "lesson": "U38-L04",
   "kp": "FSA-15",
   "diff": 1,
   "stem": "哪一项最能解释 operating expense（经营费用）？",
   "options": [
    "营业收入减营业成本后除以收入",
    "为维持销售、管理和研发等经营活动发生的费用",
    "核对资产与负债加权益之差是否为零的模型控制"
   ],
   "answer": 1,
   "explain": "为维持销售、管理和研发等经营活动发生的费用。固定总部开支与按订单产生的佣金应采用不同预测驱动。",
   "check": true
  },
  {
   "id": "U38-CP-05",
   "type": "mc",
   "lesson": "U38-L05",
   "kp": "FSA-15",
   "diff": 1,
   "stem": "哪一项最能解释 receivables forecast（应收预测）？",
   "options": [
    "核对资产与负债加权益之差是否为零的模型控制",
    "根据赊销规模和预计收款速度估算未来应收占用",
    "能解释收入变化的具体业务量或定价变量"
   ],
   "answer": 1,
   "explain": "根据赊销规模和预计收款速度估算未来应收占用。若全年销售均匀，日均赊销乘回款天数可近似期末应收，旺季集中时要重算。",
   "check": true
  },
  {
   "id": "U38-CP-06",
   "type": "mc",
   "lesson": "U38-L06",
   "kp": "FSA-15",
   "diff": 1,
   "stem": "哪一项最能解释 depreciation schedule（折旧明细表）？",
   "options": [
    "同时改变一组有经济联系的假设来比较结果",
    "营业收入减营业成本后除以收入",
    "按资产批次记录期初余额、新增、处置、寿命和当期折旧"
   ],
   "answer": 2,
   "explain": "按资产批次记录期初余额、新增、处置、寿命和当期折旧。年中投产通常只覆盖部分年度，直接按年末原值计全年可能高估费用。",
   "check": true
  },
  {
   "id": "U38-CP-07",
   "type": "mc",
   "lesson": "U38-L07",
   "kp": "FSA-15",
   "diff": 1,
   "stem": "哪一项最能解释 cash budget（现金预算）？",
   "options": [
    "营业收入减营业成本后除以收入",
    "按时间列出预计现金流入、流出与余额的表格",
    "同口径售出数量相对上期的变化比例"
   ],
   "answer": 1,
   "explain": "按时间列出预计现金流入、流出与余额的表格。年末仍有结余不代表五月能支付设备款，需逐月寻找最低余额。",
   "check": true
  },
  {
   "id": "U38-CP-08",
   "type": "mc",
   "lesson": "U38-L08",
   "kp": "FSA-15",
   "diff": 1,
   "stem": "哪一项最能解释 balance check（平衡校验）？",
   "options": [
    "按时间列出预计现金流入、流出与余额的表格",
    "核对资产与负债加权益之差是否为零的模型控制",
    "同口径售出数量相对上期的变化比例"
   ],
   "answer": 1,
   "explain": "核对资产与负债加权益之差是否为零的模型控制。差额恰等于折旧时应查固定资产滚动与现金流加回是否同步。",
   "check": true
  },
  {
   "id": "U38-CP-09",
   "type": "mc",
   "lesson": "U38-L09",
   "kp": "FSA-15",
   "diff": 1,
   "stem": "哪一项最能解释 scenario analysis（情景分析）？",
   "options": [
    "同时改变一组有经济联系的假设来比较结果",
    "核对资产与负债加权益之差是否为零的模型控制",
    "按资产批次记录期初余额、新增、处置、寿命和当期折旧"
   ],
   "answer": 0,
   "explain": "同时改变一组有经济联系的假设来比较结果。衰退情景可同时降低销量、延迟回款并改变融资成本，避免参数组合相互冲突。",
   "check": true
  },
  {
   "id": "U38-CP-10",
   "type": "mc",
   "lesson": "U38-L10",
   "kp": "FSA-15",
   "diff": 1,
   "stem": "哪一项最能解释 sensitivity analysis（敏感性分析）？",
   "options": [
    "同时改变一组有经济联系的假设来比较结果",
    "根据赊销规模和预计收款速度估算未来应收占用",
    "固定其他条件，观察一个或几个关键输入变化如何影响结果"
   ],
   "answer": 2,
   "explain": "固定其他条件，观察一个或几个关键输入变化如何影响结果。单独延长回款天数可以量化现金缺口对信用政策的敏感程度。",
   "check": true
  },
  {
   "id": "U38-MC-01",
   "type": "mc",
   "lesson": "U38-L01",
   "kp": "FSA-15",
   "diff": 2,
   "stem": "把销售拆成门店数、每店客流和客单价，能区分开店扩张和存量改善。<br>这段话对应哪个概念？",
   "options": [
    "收入驱动因素",
    "折旧明细表",
    "经营费用"
   ],
   "answer": 0,
   "explain": "<b>收入驱动因素</b>。把销售拆成门店数、每店客流和客单价，能区分开店扩张和存量改善。<br>收入驱动因素：能解释收入变化的具体业务量或定价变量。<br>经营费用：为维持销售、管理和研发等经营活动发生的费用。<br>折旧明细表：按资产批次记录期初余额、新增、处置、寿命和当期折旧。"
  },
  {
   "id": "U38-MC-02",
   "type": "mc",
   "lesson": "U38-L02",
   "kp": "FSA-15",
   "diff": 2,
   "stem": "销量涨10%、单价涨5%时收入涨15.5%，两项增长存在交叉项。<br>这段话对应哪个概念？",
   "options": [
    "毛利率",
    "应收预测",
    "销量增长"
   ],
   "answer": 2,
   "explain": "<b>销量增长</b>。销量涨10%、单价涨5%时收入涨15.5%，两项增长存在交叉项。<br>销量增长：同口径售出数量相对上期的变化比例。<br>毛利率：营业收入减营业成本后除以收入。<br>应收预测：根据赊销规模和预计收款速度估算未来应收占用。"
  },
  {
   "id": "U38-MC-03",
   "type": "mc",
   "lesson": "U38-L03",
   "kp": "FSA-15",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>Higher input prices compressed gross margin.</i><br>其中的核心术语指什么？",
   "options": [
    "收入驱动因素",
    "毛利率",
    "折旧明细表"
   ],
   "answer": 1,
   "explain": "<b>毛利率</b>。预测时将原料、人工和产品结构分开，避免把一次性的低价库存优势永久外推。<br>收入驱动因素：能解释收入变化的具体业务量或定价变量。<br>毛利率：营业收入减营业成本后除以收入。<br>折旧明细表：按资产批次记录期初余额、新增、处置、寿命和当期折旧。"
  },
  {
   "id": "U38-MC-04",
   "type": "mc",
   "lesson": "U38-L04",
   "kp": "FSA-15",
   "diff": 2,
   "stem": "固定总部开支与按订单产生的佣金应采用不同预测驱动。<br>这段话对应哪个概念？",
   "options": [
    "经营费用",
    "应收预测",
    "现金预算"
   ],
   "answer": 0,
   "explain": "<b>经营费用</b>。固定总部开支与按订单产生的佣金应采用不同预测驱动。<br>经营费用：为维持销售、管理和研发等经营活动发生的费用。<br>应收预测：根据赊销规模和预计收款速度估算未来应收占用。<br>现金预算：按时间列出预计现金流入、流出与余额的表格。"
  },
  {
   "id": "U38-MC-05",
   "type": "mc",
   "lesson": "U38-L05",
   "kp": "FSA-15",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Estimate of unpaid customer balances.",
   "options": [
    "sensitivity analysis",
    "cash budget",
    "receivables forecast"
   ],
   "answer": 2,
   "explain": "<b>应收预测</b>。若全年销售均匀，日均赊销乘回款天数可近似期末应收，旺季集中时要重算。<br>应收预测：根据赊销规模和预计收款速度估算未来应收占用。<br>现金预算：按时间列出预计现金流入、流出与余额的表格。<br>敏感性分析：固定其他条件，观察一个或几个关键输入变化如何影响结果。"
  },
  {
   "id": "U38-MC-06",
   "type": "mc",
   "lesson": "U38-L06",
   "kp": "FSA-15",
   "diff": 2,
   "stem": "年中投产通常只覆盖部分年度，直接按年末原值计全年可能高估费用。<br>这段话对应哪个概念？",
   "options": [
    "平衡校验",
    "折旧明细表",
    "经营费用"
   ],
   "answer": 1,
   "explain": "<b>折旧明细表</b>。年中投产通常只覆盖部分年度，直接按年末原值计全年可能高估费用。<br>经营费用：为维持销售、管理和研发等经营活动发生的费用。<br>折旧明细表：按资产批次记录期初余额、新增、处置、寿命和当期折旧。<br>平衡校验：核对资产与负债加权益之差是否为零的模型控制。"
  },
  {
   "id": "U38-MC-07",
   "type": "mc",
   "lesson": "U38-L07",
   "kp": "FSA-15",
   "diff": 2,
   "stem": "年末仍有结余不代表五月能支付设备款，需逐月寻找最低余额。<br>这段话对应哪个概念？",
   "options": [
    "现金预算",
    "销量增长",
    "毛利率"
   ],
   "answer": 0,
   "explain": "<b>现金预算</b>。年末仍有结余不代表五月能支付设备款，需逐月寻找最低余额。<br>销量增长：同口径售出数量相对上期的变化比例。<br>毛利率：营业收入减营业成本后除以收入。<br>现金预算：按时间列出预计现金流入、流出与余额的表格。"
  },
  {
   "id": "U38-MC-08",
   "type": "mc",
   "lesson": "U38-L08",
   "kp": "FSA-15",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>A balance check caught a missing entry.</i><br>其中的核心术语指什么？",
   "options": [
    "敏感性分析",
    "情景分析",
    "平衡校验"
   ],
   "answer": 2,
   "explain": "<b>平衡校验</b>。差额恰等于折旧时应查固定资产滚动与现金流加回是否同步。<br>平衡校验：核对资产与负债加权益之差是否为零的模型控制。<br>情景分析：同时改变一组有经济联系的假设来比较结果。<br>敏感性分析：固定其他条件，观察一个或几个关键输入变化如何影响结果。"
  },
  {
   "id": "U38-MC-09",
   "type": "mc",
   "lesson": "U38-L09",
   "kp": "FSA-15",
   "diff": 2,
   "stem": "衰退情景可同时降低销量、延迟回款并改变融资成本，避免参数组合相互冲突。<br>这段话对应哪个概念？",
   "options": [
    "现金预算",
    "情景分析",
    "毛利率"
   ],
   "answer": 1,
   "explain": "<b>情景分析</b>。衰退情景可同时降低销量、延迟回款并改变融资成本，避免参数组合相互冲突。<br>毛利率：营业收入减营业成本后除以收入。<br>现金预算：按时间列出预计现金流入、流出与余额的表格。<br>情景分析：同时改变一组有经济联系的假设来比较结果。"
  },
  {
   "id": "U38-MC-10",
   "type": "mc",
   "lesson": "U38-L10",
   "kp": "FSA-15",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Measurement of output response to input changes.",
   "options": [
    "revenue driver",
    "operating expense",
    "sensitivity analysis"
   ],
   "answer": 2,
   "explain": "<b>敏感性分析</b>。单独延长回款天数可以量化现金缺口对信用政策的敏感程度。<br>收入驱动因素：能解释收入变化的具体业务量或定价变量。<br>经营费用：为维持销售、管理和研发等经营活动发生的费用。<br>敏感性分析：固定其他条件，观察一个或几个关键输入变化如何影响结果。"
  },
  {
   "id": "U38-CS-01",
   "type": "mc",
   "lesson": "U38-L10",
   "kp": "FSA-15",
   "diff": 3,
   "stem": "对本案例「财务建模与预测」，最合理的判断是什么？",
   "options": [
    "核对应收、备货、资本开支和融资时间",
    "直接把现金填成平衡数",
    "假设利润全部立即收现"
   ],
   "answer": 0,
   "explain": "核对应收、备货、资本开支和融资时间。能解释收入变化的具体业务量或定价变量。把销售拆成门店数、每店客流和客单价，能区分开店扩张和存量改善。",
   "caseId": "main"
  },
  {
   "id": "U38-CS-02",
   "type": "mc",
   "lesson": "U38-L02",
   "kp": "FSA-15",
   "diff": 2,
   "stem": "去年收入100万元，今年销量增长10%，单价增长5%，本年收入多少？",
   "options": [
    "161.7万元",
    "138.6万元",
    "115.5万元"
   ],
   "answer": 2,
   "explain": "100 × (1+(10) ÷ 100) × 1.05 ≈ 115.5 万元",
   "caseId": "main"
  },
  {
   "id": "U38-NUM-01",
   "kp": "FSA-15",
   "type": "num",
   "lesson": "U38-L02",
   "stem": "去年收入100万元，今年销量增长20%，单价增长5%，本年收入多少？ 输入数值，保留两位小数。",
   "answer": 126.0,
   "tol": 0.00501,
   "unit": "万元",
   "explain": "100 × (1+(20) ÷ 100) × 1.05 ≈ 126 万元",
   "diff": 2
  },
  {
   "id": "U38-CS-03",
   "type": "mc",
   "lesson": "U38-L05",
   "kp": "FSA-15",
   "diff": 2,
   "stem": "全年均匀赊销730万元，回款期45天，按365天估计占用资金多少？",
   "options": [
    "108万元",
    "90万元",
    "72万元"
   ],
   "answer": 1,
   "explain": "2 × (45) ≈ 90 万元",
   "caseId": "main"
  },
  {
   "id": "U38-NUM-02",
   "kp": "FSA-15",
   "type": "num",
   "lesson": "U38-L05",
   "stem": "全年均匀赊销730万元，回款期60天，按365天估计占用资金多少？ 输入数值，保留两位小数。",
   "answer": 120.0,
   "tol": 0.00501,
   "unit": "万元",
   "explain": "2 × (60) ≈ 120 万元",
   "diff": 2
  },
  {
   "id": "U38-OPEN-01",
   "type": "open",
   "kp": "FSA-15",
   "lesson": "U38-L10",
   "diff": 3,
   "stem": "给主线消费公司预测明年报表。收入增长20%却出现现金缺口，模型应该先改哪里？请用两条证据回应「直接把现金填成平衡数」，并指出还需要哪些数据。",
   "reference": "核对应收、备货、资本开支和融资时间。<br>起始现金20万元，计划本年净利35万元，折旧10万元，应收增加30万元，存货增加15万元，应付增加5万元。<br>经营现金为35+10−30−15+5=5万元。支付40万元设备款且没有融资时，模型期末现金为负15万元。<br>若要求保留10万元余额，需要补足25万元。下期还要把融资费用回填利润表，并在负债表登记借款。<br>检查固定资产、留存收益、现金三张滚动表。以回款延后和毛利下滑做联合情景，找出最先触发的约束。<br>可交付成果：★ 用代码实现三表联动预测（驱动因素 → 三表 → 现金流）"
  }
 ],
 "cards": [
  {
   "id": "U38-C-01",
   "lesson": "U38-L01",
   "front": "把销售拆成门店数、每店客流和客单价，能区分开店扩张和存量改善。<br>这里最相关的概念是什么？",
   "back": "<b>收入驱动因素</b> · revenue driver /ˈɹɛvəˌnu ˈdɹaɪvɝ/<br>能解释收入变化的具体业务量或定价变量。"
  },
  {
   "id": "U38-C-02",
   "lesson": "U38-L02",
   "front": "销量涨10%、单价涨5%时收入涨15.5%，两项增长存在交叉项。<br>这里最相关的概念是什么？",
   "back": "<b>销量增长</b> · volume growth /ˈvɑljum ˈɡɹoʊθ/<br>同口径售出数量相对上期的变化比例。"
  },
  {
   "id": "U38-C-03",
   "lesson": "U38-L03",
   "front": "预测时将原料、人工和产品结构分开，避免把一次性的低价库存优势永久外推。<br>这里最相关的概念是什么？",
   "back": "<b>毛利率</b> · gross margin /ˈɡɹoʊs ˈmɑɹdʒən/<br>营业收入减营业成本后除以收入。"
  },
  {
   "id": "U38-C-04",
   "lesson": "U38-L04",
   "front": "固定总部开支与按订单产生的佣金应采用不同预测驱动。<br>这里最相关的概念是什么？",
   "back": "<b>经营费用</b> · operating expense /ˈɑpɝˌeɪtɪŋ ɪkˈspɛns/<br>为维持销售、管理和研发等经营活动发生的费用。"
  },
  {
   "id": "U38-C-05",
   "lesson": "U38-L05",
   "front": "若全年销售均匀，日均赊销乘回款天数可近似期末应收，旺季集中时要重算。<br>这里最相关的概念是什么？",
   "back": "<b>应收预测</b> · receivables forecast /ɹɪˈsivəbəlz ˈfɔɹˌkæst/<br>根据赊销规模和预计收款速度估算未来应收占用。"
  },
  {
   "id": "U38-C-06",
   "lesson": "U38-L06",
   "front": "年中投产通常只覆盖部分年度，直接按年末原值计全年可能高估费用。<br>这里最相关的概念是什么？",
   "back": "<b>折旧明细表</b> · depreciation schedule /dɪˌpɹiʃiˈeɪʃən ˈskɛdʒul/<br>按资产批次记录期初余额、新增、处置、寿命和当期折旧。"
  },
  {
   "id": "U38-C-07",
   "lesson": "U38-L07",
   "front": "年末仍有结余不代表五月能支付设备款，需逐月寻找最低余额。<br>这里最相关的概念是什么？",
   "back": "<b>现金预算</b> · cash budget /ˈkæʃ ˈbʌdʒɪt/<br>按时间列出预计现金流入、流出与余额的表格。"
  },
  {
   "id": "U38-C-08",
   "lesson": "U38-L08",
   "front": "差额恰等于折旧时应查固定资产滚动与现金流加回是否同步。<br>这里最相关的概念是什么？",
   "back": "<b>平衡校验</b> · balance check /ˈbæləns ˈtʃɛk/<br>核对资产与负债加权益之差是否为零的模型控制。"
  },
  {
   "id": "U38-C-09",
   "lesson": "U38-L09",
   "front": "衰退情景可同时降低销量、延迟回款并改变融资成本，避免参数组合相互冲突。<br>这里最相关的概念是什么？",
   "back": "<b>情景分析</b> · scenario analysis /sɪˈnɛɹioʊ əˈnæləsəs/<br>同时改变一组有经济联系的假设来比较结果。"
  },
  {
   "id": "U38-C-10",
   "lesson": "U38-L10",
   "front": "单独延长回款天数可以量化现金缺口对信用政策的敏感程度。<br>这里最相关的概念是什么？",
   "back": "<b>敏感性分析</b> · sensitivity analysis /ˌsɛnsɪˈtɪvɪti əˈnæləsəs/<br>固定其他条件，观察一个或几个关键输入变化如何影响结果。"
  }
 ],
 "terms": [
  {
   "id": "T-U38-01",
   "kp": "FSA-15",
   "lesson": "U38-L01",
   "zh": "收入驱动因素",
   "en": "revenue driver",
   "ipa": "/ˈɹɛvəˌnu ˈdɹaɪvɝ/",
   "def_zh": "能解释收入变化的具体业务量或定价变量。把销售拆成门店数、每店客流和客单价，能区分开店扩张和存量改善。",
   "def_en": "Operating variable determining sales.",
   "ex": "Customer traffic is a revenue driver."
  },
  {
   "id": "T-U38-02",
   "kp": "FSA-15",
   "lesson": "U38-L02",
   "zh": "销量增长",
   "en": "volume growth",
   "ipa": "/ˈvɑljum ˈɡɹoʊθ/",
   "def_zh": "同口径售出数量相对上期的变化比例。销量涨10%、单价涨5%时收入涨15.5%，两项增长存在交叉项。",
   "def_en": "Relative change in units sold.",
   "ex": "Volume growth lifted revenue."
  },
  {
   "id": "T-U38-03",
   "kp": "FSA-15",
   "lesson": "U38-L03",
   "zh": "毛利率",
   "en": "gross margin",
   "ipa": "/ˈɡɹoʊs ˈmɑɹdʒən/",
   "def_zh": "营业收入减营业成本后除以收入。预测时将原料、人工和产品结构分开，避免把一次性的低价库存优势永久外推。",
   "def_en": "Gross profit as a share of revenue.",
   "ex": "Higher input prices compressed gross margin."
  },
  {
   "id": "T-U38-04",
   "kp": "FSA-15",
   "lesson": "U38-L04",
   "zh": "经营费用",
   "en": "operating expense",
   "ipa": "/ˈɑpɝˌeɪtɪŋ ɪkˈspɛns/",
   "def_zh": "为维持销售、管理和研发等经营活动发生的费用。固定总部开支与按订单产生的佣金应采用不同预测驱动。",
   "def_en": "Cost of running business operations.",
   "ex": "Rent is an operating expense."
  },
  {
   "id": "T-U38-05",
   "kp": "FSA-15",
   "lesson": "U38-L05",
   "zh": "应收预测",
   "en": "receivables forecast",
   "ipa": "/ɹɪˈsivəbəlz ˈfɔɹˌkæst/",
   "def_zh": "根据赊销规模和预计收款速度估算未来应收占用。若全年销售均匀，日均赊销乘回款天数可近似期末应收，旺季集中时要重算。",
   "def_en": "Estimate of unpaid customer balances.",
   "ex": "Longer credit terms raise the receivables forecast."
  },
  {
   "id": "T-U38-06",
   "kp": "FSA-15",
   "lesson": "U38-L06",
   "zh": "折旧明细表",
   "en": "depreciation schedule",
   "ipa": "/dɪˌpɹiʃiˈeɪʃən ˈskɛdʒul/",
   "def_zh": "按资产批次记录期初余额、新增、处置、寿命和当期折旧。年中投产通常只覆盖部分年度，直接按年末原值计全年可能高估费用。",
   "def_en": "Asset cost allocation by period.",
   "ex": "The depreciation schedule tracks asset additions."
  },
  {
   "id": "T-U38-07",
   "kp": "FSA-15",
   "lesson": "U38-L07",
   "zh": "现金预算",
   "en": "cash budget",
   "ipa": "/ˈkæʃ ˈbʌdʒɪt/",
   "def_zh": "按时间列出预计现金流入、流出与余额的表格。年末仍有结余不代表五月能支付设备款，需逐月寻找最低余额。",
   "def_en": "Timeline of expected cash movements.",
   "ex": "The cash budget revealed a temporary deficit."
  },
  {
   "id": "T-U38-08",
   "kp": "FSA-15",
   "lesson": "U38-L08",
   "zh": "平衡校验",
   "en": "balance check",
   "ipa": "/ˈbæləns ˈtʃɛk/",
   "def_zh": "核对资产与负债加权益之差是否为零的模型控制。差额恰等于折旧时应查固定资产滚动与现金流加回是否同步。",
   "def_en": "Test of the accounting identity.",
   "ex": "A balance check caught a missing entry."
  },
  {
   "id": "T-U38-09",
   "kp": "FSA-15",
   "lesson": "U38-L09",
   "zh": "情景分析",
   "en": "scenario analysis",
   "ipa": "/sɪˈnɛɹioʊ əˈnæləsəs/",
   "def_zh": "同时改变一组有经济联系的假设来比较结果。衰退情景可同时降低销量、延迟回款并改变融资成本，避免参数组合相互冲突。",
   "def_en": "Assessment of jointly changing assumptions.",
   "ex": "Scenario analysis links demand and collections."
  },
  {
   "id": "T-U38-10",
   "kp": "FSA-15",
   "lesson": "U38-L10",
   "zh": "敏感性分析",
   "en": "sensitivity analysis",
   "ipa": "/ˌsɛnsɪˈtɪvɪti əˈnæləsəs/",
   "def_zh": "固定其他条件，观察一个或几个关键输入变化如何影响结果。单独延长回款天数可以量化现金缺口对信用政策的敏感程度。",
   "def_en": "Measurement of output response to input changes.",
   "ex": "Sensitivity analysis isolates a single driver."
  }
 ],
 "cases": {
  "main": "给主线消费公司预测明年报表。收入增长20%却出现现金缺口，模型应该先改哪里？<br>以下为教学模拟，按各题独立给定的数据作答。"
 },
 "summary": "<h1>财务建模与预测</h1><p>给主线消费公司预测明年报表。收入增长20%却出现现金缺口，模型应该先改哪里？</p><div class=\"tip\">核对应收、备货、资本开支和融资时间。</div><p><b>收入驱动因素</b>　能解释收入变化的具体业务量或定价变量。</p><p><b>销量增长</b>　同口径售出数量相对上期的变化比例。</p><p><b>毛利率</b>　营业收入减营业成本后除以收入。</p><p><b>经营费用</b>　为维持销售、管理和研发等经营活动发生的费用。</p><p><b>应收预测</b>　根据赊销规模和预计收款速度估算未来应收占用。</p><p><b>折旧明细表</b>　按资产批次记录期初余额、新增、处置、寿命和当期折旧。</p><p><b>现金预算</b>　按时间列出预计现金流入、流出与余额的表格。</p><p><b>平衡校验</b>　核对资产与负债加权益之差是否为零的模型控制。</p><p><b>情景分析</b>　同时改变一组有经济联系的假设来比较结果。</p><p><b>敏感性分析</b>　固定其他条件，观察一个或几个关键输入变化如何影响结果。</p><p>去年收入100万元，今年销量增长10%，单价增长5%，本年收入多少？</p><div class=\"formula\">100 × (1+(10) ÷ 100) × 1.05 ≈ 115.5 万元</div><p>全年均匀赊销730万元，回款期45天，按365天估计占用资金多少？</p><div class=\"formula\">2 × (45) ≈ 90 万元</div><h3>案例复盘 · 教学模拟</h3><p>起始现金20万元，计划本年净利35万元，折旧10万元，应收增加30万元，存货增加15万元，应付增加5万元。</p><p>经营现金为35+10−30−15+5=5万元。支付40万元设备款且没有融资时，模型期末现金为负15万元。</p><p>若要求保留10万元余额，需要补足25万元。下期还要把融资费用回填利润表，并在负债表登记借款。</p><p>检查固定资产、留存收益、现金三张滚动表。以回款延后和毛利下滑做联合情景，找出最先触发的约束。</p>",
 "weekend": {
  "minutes": 90,
  "html": "<h3>★ 用代码实现三表联动预测（驱动因素 → 三表 → 现金流）</h3><p>先用以下模拟数据做两个独立的单元测试，再接入真实材料。公式中 x 代表题目变化的参数，** 表示乘方。</p><p>去年收入100万元，今年销量增长10%，单价增长5%，本年收入多少？</p><pre>100*(1+x/100)*1.05</pre><p>100 × (1+(10) ÷ 100) × 1.05 ≈ 115.5 万元</p><details><summary>去年收入100万元，今年销量增长20%，单价增长5%，本年收入多少？</summary>100 × (1+(20) ÷ 100) × 1.05 ≈ 126 万元</details><p>全年均匀赊销730万元，回款期45天，按365天估计占用资金多少？</p><pre>2*x</pre><p>2 × (45) ≈ 90 万元</p><details><summary>全年均匀赊销730万元，回款期60天，按365天估计占用资金多少？</summary>2 × (60) ≈ 120 万元</details><h3>研究记录</h3><p>给主线消费公司预测明年报表。收入增长20%却出现现金缺口，模型应该先改哪里？</p><p>列出原始数据、观察日期、计量单位和缺失项。改变一个假设，比较结论。将计算与解释分开保存，记录哪条证据会使你改变判断。</p>"
 },
 "sources": [
  [
   "Introduction to Financial Statement Modeling",
   "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/introduction-to-financial-statement-modeling"
  ]
 ],
 "refs": "链接供案例背景或方法延伸阅读。练习数据均为模拟，未代表实际成交或投资建议。"
};
