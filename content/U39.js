(window.FIN = window.FIN || {units:{}}).units.U39 = {
 "id": "U39",
 "title": "股权要求回报率",
 "subtitle": "Return Concepts",
 "tagline": "案例推演与计算练习",
 "opening": "股票盈利收益率高于国债收益率，差额就等于未来股权风险补偿吗？",
 "points": [
  "EQ-7"
 ],
 "lessons": [
  {
   "id": "U39-L01",
   "title": "要求回报率",
   "minutes": 4,
   "html": "<div class=\"def\"><b>required return</b><br>Greater uncertainty raised the required return.</div><div class=\"hook\"><p>股票盈利收益率高于国债收益率，差额就等于未来股权风险补偿吗？</p></div><p>为承担特定风险而要求的最低预期补偿，常用于估值折现。</p><p>若现金流预测不变，提高这一门槛会压低正现金流的现值。</p><div class=\"muted small\">所属知识点 · 股权要求回报率</div>",
   "checks": [
    "U39-CP-01"
   ]
  },
  {
   "id": "U39-L02",
   "title": "预测回报率",
   "minutes": 4,
   "html": "<div class=\"def\"><b>forecast return</b><br>The forecast return includes dividends.</div><p>按预期价格变化及期间现金收入推算的收益。</p><p>若结果低于要求回报，应核查价格与假设是否匹配，真实回报仍可能偏离。</p><h3>模拟案例 · 阅读数据</h3><p>模拟指数盈利收益率6%，国债收益率3%，企业只分配一半盈利，假设未来每股股利稳定增长2%。</p><details class=\"card\"><summary>回忆上一节 · 要求回报率</summary><p>为承担特定风险而要求的最低预期补偿，常用于估值折现。若现金流预测不变，提高这一门槛会压低正现金流的现值。</p></details><div class=\"muted small\">所属知识点 · 股权要求回报率</div>",
   "checks": [
    "U39-CP-02"
   ]
  },
  {
   "id": "U39-L03",
   "title": "股权风险溢价",
   "minutes": 4,
   "html": "<div class=\"def\"><b>equity risk premium</b><br>The equity risk premium varies through time.</div><p>承担股票市场整体风险相对于无风险回报所要求的补偿。</p><p>观察历史时要明确地区、币种、期限和平均方法，不能直接当作未来保证。</p><h3>想一想</h3><p>历史市场溢价用哪种均值？</p><details class=\"card\"><summary>对照推理过程</summary><p>若研究独立单期预期，可比较同期间超额收益的算术均值；若描述长期财富差异，应报告复合增长。两种用途不要混写。</p></details><details class=\"card\"><summary>回忆上一节 · 预测回报率</summary><p>按预期价格变化及期间现金收入推算的收益。若结果低于要求回报，应核查价格与假设是否匹配，真实回报仍可能偏离。</p></details><div class=\"muted small\">所属知识点 · 股权要求回报率</div>",
   "checks": [
    "U39-CP-03"
   ]
  },
  {
   "id": "U39-L04",
   "title": "历史溢价",
   "minutes": 4,
   "html": "<div class=\"def\"><b>historical premium</b><br>Sample dates affect the historical premium.</div><p>同期股票与基准资产已实现收益之差的统计估计。</p><p>改用短期国库券或长期国债会改变比较结果，还应注意幸存市场偏差。</p><details class=\"card\"><summary>回忆上一节 · 股权风险溢价</summary><p>承担股票市场整体风险相对于无风险回报所要求的补偿。观察历史时要明确地区、币种、期限和平均方法，不能直接当作未来保证。</p></details><div class=\"muted small\">所属知识点 · 股权要求回报率</div>",
   "checks": [
    "U39-CP-04"
   ]
  },
  {
   "id": "U39-L05",
   "title": "隐含溢价",
   "minutes": 4,
   "html": "<div class=\"def\"><b>implied premium</b><br>Higher growth raised the implied premium.</div><p>由市场现价及未来分配预测反解要求回报后，再扣除无风险利率得到的估计。</p><p>若增长假设过高，反解的补偿也可能虚高。</p><h3>模拟案例 · 拆解问题</h3><details class=\"card\"><summary>回看前面的推演</summary><p>模拟指数盈利收益率6%，国债收益率3%，企业只分配一半盈利，假设未来每股股利稳定增长2%。</p></details><p>简单股债差为3个百分点。若6%对应下一年盈利，现金股息率却只有3%。</p><details class=\"card\"><summary>回忆上一节 · 历史溢价</summary><p>同期股票与基准资产已实现收益之差的统计估计。改用短期国库券或长期国债会改变比较结果，还应注意幸存市场偏差。</p></details><div class=\"muted small\">所属知识点 · 股权要求回报率</div>",
   "checks": [
    "U39-CP-05"
   ]
  },
  {
   "id": "U39-L06",
   "title": "盈利收益率",
   "minutes": 5,
   "html": "<div class=\"def\"><b>earnings yield</b><br>Earnings yield is not a promised coupon.</div><p>每股盈利除以股价，在盈利为正时是市盈率倒数。</p><p>二十倍市盈率对应5%，企业可能留存大部分利润，因此该比例不同于现金收益。</p><h3>想一想</h3><p>如何避免国家风险重复计价？</p><details class=\"card\"><summary>对照推理过程</summary><p>若基准债券收益率本身含明显主权违约成分，再直接加完整国家风险补偿可能重复。先拆出同币种基准，再按业务地区估算暴露。</p></details><h3>动手算 · 教学模拟</h3><p>每股收益3元，股价50元，盈利收益率多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">2 × (3) ≈ 6 %</div></details><div class=\"muted small\">所属知识点 · 股权要求回报率</div>",
   "checks": [
    "U39-CP-06"
   ]
  },
  {
   "id": "U39-L07",
   "title": "国家风险溢价",
   "minutes": 4,
   "html": "<div class=\"def\"><b>country risk premium</b><br>Foreign operations affect the country risk premium.</div><p>为承担特定市场政治、制度或经济风险而加的补偿。</p><p>跨国公司应考虑收入与资产所在地区，不能只按注册地给整个集团加点。</p><h3>模拟案例 · 验证假设</h3><details class=\"card\"><summary>回看前面的推演</summary><p>模拟指数盈利收益率6%，国债收益率3%，企业只分配一半盈利，假设未来每股股利稳定增长2%。</p><p>简单股债差为3个百分点。若6%对应下一年盈利，现金股息率却只有3%。</p></details><p>按稳定股利模型，隐含要求回报约为3%+2%=5%，对应无风险利率之上的补偿约2个百分点。</p><details class=\"card\"><summary>回忆上一节 · 盈利收益率</summary><p>每股盈利除以股价，在盈利为正时是市盈率倒数。二十倍市盈率对应5%，企业可能留存大部分利润，因此该比例不同于现金收益。</p></details><div class=\"muted small\">所属知识点 · 股权要求回报率</div>",
   "checks": [
    "U39-CP-07"
   ]
  },
  {
   "id": "U39-L08",
   "title": "因子载荷",
   "minutes": 5,
   "html": "<div class=\"def\"><b>factor loading</b><br>The factor loading measures exposure.</div><p>资产收益对某类系统因子变化的估计敏感度。</p><p>若价值因子载荷为0.5、溢价为4%，在线性模型中贡献2个百分点。</p><h3>想一想</h3><p>多因子估计怎么对账？</p><details class=\"card\"><summary>对照推理过程</summary><p>把每个因子的载荷乘对应溢价后求和，再加基准利率。若模型使用已减去无风险收益的因子，不能对每一项再次加无风险利率。</p></details><h3>动手算 · 教学模拟</h3><p>模型中基准利率2%，市场风险补偿5%，市场载荷0.8，另有独立风格补偿1个百分点，股权成本多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">3+5 × (0.8) ≈ 7 %</div></details><div class=\"muted small\">所属知识点 · 股权要求回报率</div>",
   "checks": [
    "U39-CP-08"
   ]
  },
  {
   "id": "U39-L09",
   "title": "累加法",
   "minutes": 4,
   "html": "<div class=\"def\"><b>build up method</b><br>The build up method requires distinct risk adjustments.</div><p>在基准利率上逐项加入明确风险补偿的估算方法。</p><p>给非上市企业估资本成本时，若规模与流动性指标反映同一约束，要防止重复加点。</p><details class=\"card\"><summary>回忆上一节 · 因子载荷</summary><p>资产收益对某类系统因子变化的估计敏感度。若价值因子载荷为0.5、溢价为4%，在线性模型中贡献2个百分点。</p></details><div class=\"muted small\">所属知识点 · 股权要求回报率</div>",
   "checks": [
    "U39-CP-09"
   ]
  },
  {
   "id": "U39-L10",
   "title": "股权成本",
   "minutes": 5,
   "html": "<div class=\"def\"><b>cost of equity</b><br>The cost of equity discounts shareholder cash flows.</div><p>股东提供风险资本所要求的回报，是股权现金流的折现依据。</p><p>它不等于企业实际发放的股利，也不应直接用于含债权人份额的现金流。</p><h3>模拟案例 · 形成判断</h3><details class=\"card\"><summary>回看前面的推演</summary><p>模拟指数盈利收益率6%，国债收益率3%，企业只分配一半盈利，假设未来每股股利稳定增长2%。</p><p>简单股债差为3个百分点。若6%对应下一年盈利，现金股息率却只有3%。</p><p>按稳定股利模型，隐含要求回报约为3%+2%=5%，对应无风险利率之上的补偿约2个百分点。</p></details><p>换用其他增长率或留存回报，结果还会变化。报告中把盈利收益率差、历史溢价和模型隐含溢价分别命名。</p><h3>回到开场问题</h3><p>股票盈利收益率高于国债收益率，差额就等于未来股权风险补偿吗？</p><div class=\"tip\">另估未来增长、现金分配和风险暴露。</div><p>复盘时排除两种误读：① 两个比率相减必然是未来超额收益；② 把盈利全部视为现金股息。用本节笔记记录你的判断依据。</p><div class=\"muted small\">所属知识点 · 股权要求回报率</div>",
   "checks": [
    "U39-CP-10"
   ]
  }
 ],
 "questions": [
  {
   "id": "U39-CP-01",
   "type": "mc",
   "lesson": "U39-L01",
   "kp": "EQ-7",
   "diff": 1,
   "stem": "哪一项最能解释 required return（要求回报率）？",
   "options": [
    "同期股票与基准资产已实现收益之差的统计估计",
    "为承担特定市场政治、制度或经济风险而加的补偿",
    "为承担特定风险而要求的最低预期补偿，常用于估值折现"
   ],
   "answer": 2,
   "explain": "为承担特定风险而要求的最低预期补偿，常用于估值折现。若现金流预测不变，提高这一门槛会压低正现金流的现值。",
   "check": true
  },
  {
   "id": "U39-CP-02",
   "type": "mc",
   "lesson": "U39-L02",
   "kp": "EQ-7",
   "diff": 1,
   "stem": "哪一项最能解释 forecast return（预测回报率）？",
   "options": [
    "承担股票市场整体风险相对于无风险回报所要求的补偿",
    "为承担特定市场政治、制度或经济风险而加的补偿",
    "按预期价格变化及期间现金收入推算的收益"
   ],
   "answer": 2,
   "explain": "按预期价格变化及期间现金收入推算的收益。若结果低于要求回报，应核查价格与假设是否匹配，真实回报仍可能偏离。",
   "check": true
  },
  {
   "id": "U39-CP-03",
   "type": "mc",
   "lesson": "U39-L03",
   "kp": "EQ-7",
   "diff": 1,
   "stem": "哪一项最能解释 equity risk premium（股权风险溢价）？",
   "options": [
    "为承担特定市场政治、制度或经济风险而加的补偿",
    "承担股票市场整体风险相对于无风险回报所要求的补偿",
    "资产收益对某类系统因子变化的估计敏感度"
   ],
   "answer": 1,
   "explain": "承担股票市场整体风险相对于无风险回报所要求的补偿。观察历史时要明确地区、币种、期限和平均方法，不能直接当作未来保证。",
   "check": true
  },
  {
   "id": "U39-CP-04",
   "type": "mc",
   "lesson": "U39-L04",
   "kp": "EQ-7",
   "diff": 1,
   "stem": "哪一项最能解释 historical premium（历史溢价）？",
   "options": [
    "每股盈利除以股价，在盈利为正时是市盈率倒数",
    "同期股票与基准资产已实现收益之差的统计估计",
    "资产收益对某类系统因子变化的估计敏感度"
   ],
   "answer": 1,
   "explain": "同期股票与基准资产已实现收益之差的统计估计。改用短期国库券或长期国债会改变比较结果，还应注意幸存市场偏差。",
   "check": true
  },
  {
   "id": "U39-CP-05",
   "type": "mc",
   "lesson": "U39-L05",
   "kp": "EQ-7",
   "diff": 1,
   "stem": "哪一项最能解释 implied premium（隐含溢价）？",
   "options": [
    "由市场现价及未来分配预测反解要求回报后，再扣除无风险利率得到的估计",
    "资产收益对某类系统因子变化的估计敏感度",
    "在基准利率上逐项加入明确风险补偿的估算方法"
   ],
   "answer": 0,
   "explain": "由市场现价及未来分配预测反解要求回报后，再扣除无风险利率得到的估计。若增长假设过高，反解的补偿也可能虚高。",
   "check": true
  },
  {
   "id": "U39-CP-06",
   "type": "mc",
   "lesson": "U39-L06",
   "kp": "EQ-7",
   "diff": 1,
   "stem": "哪一项最能解释 earnings yield（盈利收益率）？",
   "options": [
    "为承担特定风险而要求的最低预期补偿，常用于估值折现",
    "每股盈利除以股价，在盈利为正时是市盈率倒数",
    "股东提供风险资本所要求的回报，是股权现金流的折现依据"
   ],
   "answer": 1,
   "explain": "每股盈利除以股价，在盈利为正时是市盈率倒数。二十倍市盈率对应5%，企业可能留存大部分利润，因此该比例不同于现金收益。",
   "check": true
  },
  {
   "id": "U39-CP-07",
   "type": "mc",
   "lesson": "U39-L07",
   "kp": "EQ-7",
   "diff": 1,
   "stem": "哪一项最能解释 country risk premium（国家风险溢价）？",
   "options": [
    "为承担特定市场政治、制度或经济风险而加的补偿",
    "资产收益对某类系统因子变化的估计敏感度",
    "在基准利率上逐项加入明确风险补偿的估算方法"
   ],
   "answer": 0,
   "explain": "为承担特定市场政治、制度或经济风险而加的补偿。跨国公司应考虑收入与资产所在地区，不能只按注册地给整个集团加点。",
   "check": true
  },
  {
   "id": "U39-CP-08",
   "type": "mc",
   "lesson": "U39-L08",
   "kp": "EQ-7",
   "diff": 1,
   "stem": "哪一项最能解释 factor loading（因子载荷）？",
   "options": [
    "每股盈利除以股价，在盈利为正时是市盈率倒数",
    "资产收益对某类系统因子变化的估计敏感度",
    "为承担特定市场政治、制度或经济风险而加的补偿"
   ],
   "answer": 1,
   "explain": "资产收益对某类系统因子变化的估计敏感度。若价值因子载荷为0.5、溢价为4%，在线性模型中贡献2个百分点。",
   "check": true
  },
  {
   "id": "U39-CP-09",
   "type": "mc",
   "lesson": "U39-L09",
   "kp": "EQ-7",
   "diff": 1,
   "stem": "哪一项最能解释 build up method（累加法）？",
   "options": [
    "股东提供风险资本所要求的回报，是股权现金流的折现依据",
    "为承担特定市场政治、制度或经济风险而加的补偿",
    "在基准利率上逐项加入明确风险补偿的估算方法"
   ],
   "answer": 2,
   "explain": "在基准利率上逐项加入明确风险补偿的估算方法。给非上市企业估资本成本时，若规模与流动性指标反映同一约束，要防止重复加点。",
   "check": true
  },
  {
   "id": "U39-CP-10",
   "type": "mc",
   "lesson": "U39-L10",
   "kp": "EQ-7",
   "diff": 1,
   "stem": "哪一项最能解释 cost of equity（股权成本）？",
   "options": [
    "由市场现价及未来分配预测反解要求回报后，再扣除无风险利率得到的估计",
    "在基准利率上逐项加入明确风险补偿的估算方法",
    "股东提供风险资本所要求的回报，是股权现金流的折现依据"
   ],
   "answer": 2,
   "explain": "股东提供风险资本所要求的回报，是股权现金流的折现依据。它不等于企业实际发放的股利，也不应直接用于含债权人份额的现金流。",
   "check": true
  },
  {
   "id": "U39-MC-01",
   "type": "mc",
   "lesson": "U39-L01",
   "kp": "EQ-7",
   "diff": 2,
   "stem": "若现金流预测不变，提高这一门槛会压低正现金流的现值。<br>这段话对应哪个概念？",
   "options": [
    "要求回报率",
    "因子载荷",
    "累加法"
   ],
   "answer": 0,
   "explain": "<b>要求回报率</b>。若现金流预测不变，提高这一门槛会压低正现金流的现值。<br>要求回报率：为承担特定风险而要求的最低预期补偿，常用于估值折现。<br>因子载荷：资产收益对某类系统因子变化的估计敏感度。<br>累加法：在基准利率上逐项加入明确风险补偿的估算方法。"
  },
  {
   "id": "U39-MC-02",
   "type": "mc",
   "lesson": "U39-L02",
   "kp": "EQ-7",
   "diff": 2,
   "stem": "若结果低于要求回报，应核查价格与假设是否匹配，真实回报仍可能偏离。<br>这段话对应哪个概念？",
   "options": [
    "要求回报率",
    "预测回报率",
    "因子载荷"
   ],
   "answer": 1,
   "explain": "<b>预测回报率</b>。若结果低于要求回报，应核查价格与假设是否匹配，真实回报仍可能偏离。<br>要求回报率：为承担特定风险而要求的最低预期补偿，常用于估值折现。<br>预测回报率：按预期价格变化及期间现金收入推算的收益。<br>因子载荷：资产收益对某类系统因子变化的估计敏感度。"
  },
  {
   "id": "U39-MC-03",
   "type": "mc",
   "lesson": "U39-L03",
   "kp": "EQ-7",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>The equity risk premium varies through time.</i><br>其中的核心术语指什么？",
   "options": [
    "股权风险溢价",
    "要求回报率",
    "因子载荷"
   ],
   "answer": 0,
   "explain": "<b>股权风险溢价</b>。观察历史时要明确地区、币种、期限和平均方法，不能直接当作未来保证。<br>要求回报率：为承担特定风险而要求的最低预期补偿，常用于估值折现。<br>股权风险溢价：承担股票市场整体风险相对于无风险回报所要求的补偿。<br>因子载荷：资产收益对某类系统因子变化的估计敏感度。"
  },
  {
   "id": "U39-MC-04",
   "type": "mc",
   "lesson": "U39-L04",
   "kp": "EQ-7",
   "diff": 2,
   "stem": "改用短期国库券或长期国债会改变比较结果，还应注意幸存市场偏差。<br>这段话对应哪个概念？",
   "options": [
    "历史溢价",
    "隐含溢价",
    "股权成本"
   ],
   "answer": 0,
   "explain": "<b>历史溢价</b>。改用短期国库券或长期国债会改变比较结果，还应注意幸存市场偏差。<br>历史溢价：同期股票与基准资产已实现收益之差的统计估计。<br>隐含溢价：由市场现价及未来分配预测反解要求回报后，再扣除无风险利率得到的估计。<br>股权成本：股东提供风险资本所要求的回报，是股权现金流的折现依据。"
  },
  {
   "id": "U39-MC-05",
   "type": "mc",
   "lesson": "U39-L05",
   "kp": "EQ-7",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Compensation inferred from current valuations.",
   "options": [
    "implied premium",
    "historical premium",
    "cost of equity"
   ],
   "answer": 0,
   "explain": "<b>隐含溢价</b>。若增长假设过高，反解的补偿也可能虚高。<br>历史溢价：同期股票与基准资产已实现收益之差的统计估计。<br>隐含溢价：由市场现价及未来分配预测反解要求回报后，再扣除无风险利率得到的估计。<br>股权成本：股东提供风险资本所要求的回报，是股权现金流的折现依据。"
  },
  {
   "id": "U39-MC-06",
   "type": "mc",
   "lesson": "U39-L06",
   "kp": "EQ-7",
   "diff": 2,
   "stem": "二十倍市盈率对应5%，企业可能留存大部分利润，因此该比例不同于现金收益。<br>这段话对应哪个概念？",
   "options": [
    "股权风险溢价",
    "预测回报率",
    "盈利收益率"
   ],
   "answer": 2,
   "explain": "<b>盈利收益率</b>。二十倍市盈率对应5%，企业可能留存大部分利润，因此该比例不同于现金收益。<br>预测回报率：按预期价格变化及期间现金收入推算的收益。<br>股权风险溢价：承担股票市场整体风险相对于无风险回报所要求的补偿。<br>盈利收益率：每股盈利除以股价，在盈利为正时是市盈率倒数。"
  },
  {
   "id": "U39-MC-07",
   "type": "mc",
   "lesson": "U39-L07",
   "kp": "EQ-7",
   "diff": 2,
   "stem": "跨国公司应考虑收入与资产所在地区，不能只按注册地给整个集团加点。<br>这段话对应哪个概念？",
   "options": [
    "盈利收益率",
    "国家风险溢价",
    "隐含溢价"
   ],
   "answer": 1,
   "explain": "<b>国家风险溢价</b>。跨国公司应考虑收入与资产所在地区，不能只按注册地给整个集团加点。<br>隐含溢价：由市场现价及未来分配预测反解要求回报后，再扣除无风险利率得到的估计。<br>盈利收益率：每股盈利除以股价，在盈利为正时是市盈率倒数。<br>国家风险溢价：为承担特定市场政治、制度或经济风险而加的补偿。"
  },
  {
   "id": "U39-MC-08",
   "type": "mc",
   "lesson": "U39-L08",
   "kp": "EQ-7",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>The factor loading measures exposure.</i><br>其中的核心术语指什么？",
   "options": [
    "股权成本",
    "历史溢价",
    "因子载荷"
   ],
   "answer": 2,
   "explain": "<b>因子载荷</b>。若价值因子载荷为0.5、溢价为4%，在线性模型中贡献2个百分点。<br>历史溢价：同期股票与基准资产已实现收益之差的统计估计。<br>因子载荷：资产收益对某类系统因子变化的估计敏感度。<br>股权成本：股东提供风险资本所要求的回报，是股权现金流的折现依据。"
  },
  {
   "id": "U39-MC-09",
   "type": "mc",
   "lesson": "U39-L09",
   "kp": "EQ-7",
   "diff": 2,
   "stem": "给非上市企业估资本成本时，若规模与流动性指标反映同一约束，要防止重复加点。<br>这段话对应哪个概念？",
   "options": [
    "股权成本",
    "股权风险溢价",
    "累加法"
   ],
   "answer": 2,
   "explain": "<b>累加法</b>。给非上市企业估资本成本时，若规模与流动性指标反映同一约束，要防止重复加点。<br>股权风险溢价：承担股票市场整体风险相对于无风险回报所要求的补偿。<br>累加法：在基准利率上逐项加入明确风险补偿的估算方法。<br>股权成本：股东提供风险资本所要求的回报，是股权现金流的折现依据。"
  },
  {
   "id": "U39-MC-10",
   "type": "mc",
   "lesson": "U39-L10",
   "kp": "EQ-7",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Required return of equity investors.",
   "options": [
    "cost of equity",
    "implied premium",
    "equity risk premium"
   ],
   "answer": 0,
   "explain": "<b>股权成本</b>。它不等于企业实际发放的股利，也不应直接用于含债权人份额的现金流。<br>股权风险溢价：承担股票市场整体风险相对于无风险回报所要求的补偿。<br>隐含溢价：由市场现价及未来分配预测反解要求回报后，再扣除无风险利率得到的估计。<br>股权成本：股东提供风险资本所要求的回报，是股权现金流的折现依据。"
  },
  {
   "id": "U39-CS-01",
   "type": "mc",
   "lesson": "U39-L10",
   "kp": "EQ-7",
   "diff": 3,
   "stem": "对本案例「股权要求回报率」，最合理的判断是什么？",
   "options": [
    "两个比率相减必然是未来超额收益",
    "把盈利全部视为现金股息",
    "另估未来增长、现金分配和风险暴露"
   ],
   "answer": 2,
   "explain": "另估未来增长、现金分配和风险暴露。为承担特定风险而要求的最低预期补偿，常用于估值折现。若现金流预测不变，提高这一门槛会压低正现金流的现值。",
   "caseId": "main"
  },
  {
   "id": "U39-CS-02",
   "type": "mc",
   "lesson": "U39-L06",
   "kp": "EQ-7",
   "diff": 2,
   "stem": "每股收益3元，股价50元，盈利收益率多少？",
   "options": [
    "7.2%",
    "6%",
    "8.4%"
   ],
   "answer": 1,
   "explain": "2 × (3) ≈ 6 %",
   "caseId": "main"
  },
  {
   "id": "U39-NUM-01",
   "kp": "EQ-7",
   "type": "num",
   "lesson": "U39-L06",
   "stem": "每股收益4元，股价50元，盈利收益率多少？ 输入数值，保留两位小数。",
   "answer": 8.0,
   "tol": 0.00501,
   "unit": "%",
   "explain": "2 × (4) ≈ 8 %",
   "diff": 2
  },
  {
   "id": "U39-CS-03",
   "type": "mc",
   "lesson": "U39-L08",
   "kp": "EQ-7",
   "diff": 2,
   "stem": "模型中基准利率2%，市场风险补偿5%，市场载荷0.8，另有独立风格补偿1个百分点，股权成本多少？",
   "options": [
    "5.6%",
    "7%",
    "4.2%"
   ],
   "answer": 1,
   "explain": "3+5 × (0.8) ≈ 7 %",
   "caseId": "main"
  },
  {
   "id": "U39-NUM-02",
   "kp": "EQ-7",
   "type": "num",
   "lesson": "U39-L08",
   "stem": "模型中基准利率2%，市场风险补偿5%，市场载荷1.2，另有独立风格补偿1个百分点，股权成本多少？ 输入数值，保留两位小数。",
   "answer": 9.0,
   "tol": 0.00501,
   "unit": "%",
   "explain": "3+5 × (1.2) ≈ 9 %",
   "diff": 2
  },
  {
   "id": "U39-OPEN-01",
   "type": "open",
   "kp": "EQ-7",
   "lesson": "U39-L10",
   "diff": 3,
   "stem": "股票盈利收益率高于国债收益率，差额就等于未来股权风险补偿吗？请用两条证据回应「两个比率相减必然是未来超额收益」，并指出还需要哪些数据。",
   "reference": "另估未来增长、现金分配和风险暴露。<br>模拟指数盈利收益率6%，国债收益率3%，企业只分配一半盈利，假设未来每股股利稳定增长2%。<br>简单股债差为3个百分点。若6%对应下一年盈利，现金股息率却只有3%。<br>按稳定股利模型，隐含要求回报约为3%+2%=5%，对应无风险利率之上的补偿约2个百分点。<br>换用其他增长率或留存回报，结果还会变化。报告中把盈利收益率差、历史溢价和模型隐含溢价分别命名。<br>可交付成果：★ 股权风险溢价与要求回报率计算模块"
  }
 ],
 "cards": [
  {
   "id": "U39-C-01",
   "lesson": "U39-L01",
   "front": "若现金流预测不变，提高这一门槛会压低正现金流的现值。<br>这里最相关的概念是什么？",
   "back": "<b>要求回报率</b> · required return /ɹiˈkwaɪɝd ɹɪˈtɝn/<br>为承担特定风险而要求的最低预期补偿，常用于估值折现。"
  },
  {
   "id": "U39-C-02",
   "lesson": "U39-L02",
   "front": "若结果低于要求回报，应核查价格与假设是否匹配，真实回报仍可能偏离。<br>这里最相关的概念是什么？",
   "back": "<b>预测回报率</b> · forecast return /ˈfɔɹˌkæst ɹɪˈtɝn/<br>按预期价格变化及期间现金收入推算的收益。"
  },
  {
   "id": "U39-C-03",
   "lesson": "U39-L03",
   "front": "观察历史时要明确地区、币种、期限和平均方法，不能直接当作未来保证。<br>这里最相关的概念是什么？",
   "back": "<b>股权风险溢价</b> · equity risk premium /ˈɛkwəti ɹɪsk ˈpɹimiəm/<br>承担股票市场整体风险相对于无风险回报所要求的补偿。"
  },
  {
   "id": "U39-C-04",
   "lesson": "U39-L04",
   "front": "改用短期国库券或长期国债会改变比较结果，还应注意幸存市场偏差。<br>这里最相关的概念是什么？",
   "back": "<b>历史溢价</b> · historical premium /hɪˈstɔɹɪkəl ˈpɹimiəm/<br>同期股票与基准资产已实现收益之差的统计估计。"
  },
  {
   "id": "U39-C-05",
   "lesson": "U39-L05",
   "front": "若增长假设过高，反解的补偿也可能虚高。<br>这里最相关的概念是什么？",
   "back": "<b>隐含溢价</b> · implied premium /ˌɪmˈplaɪd ˈpɹimiəm/<br>由市场现价及未来分配预测反解要求回报后，再扣除无风险利率得到的估计。"
  },
  {
   "id": "U39-C-06",
   "lesson": "U39-L06",
   "front": "二十倍市盈率对应5%，企业可能留存大部分利润，因此该比例不同于现金收益。<br>这里最相关的概念是什么？",
   "back": "<b>盈利收益率</b> · earnings yield /ˈɝnɪŋz ˈjild/<br>每股盈利除以股价，在盈利为正时是市盈率倒数。"
  },
  {
   "id": "U39-C-07",
   "lesson": "U39-L07",
   "front": "跨国公司应考虑收入与资产所在地区，不能只按注册地给整个集团加点。<br>这里最相关的概念是什么？",
   "back": "<b>国家风险溢价</b> · country risk premium /ˈkʌntɹi ɹɪsk ˈpɹimiəm/<br>为承担特定市场政治、制度或经济风险而加的补偿。"
  },
  {
   "id": "U39-C-08",
   "lesson": "U39-L08",
   "front": "若价值因子载荷为0.5、溢价为4%，在线性模型中贡献2个百分点。<br>这里最相关的概念是什么？",
   "back": "<b>因子载荷</b> · factor loading /ˈfæktɝ ˈloʊdɪŋ/<br>资产收益对某类系统因子变化的估计敏感度。"
  },
  {
   "id": "U39-C-09",
   "lesson": "U39-L09",
   "front": "给非上市企业估资本成本时，若规模与流动性指标反映同一约束，要防止重复加点。<br>这里最相关的概念是什么？",
   "back": "<b>累加法</b> · build up method /ˈbɪld ʌp ˈmɛθəd/<br>在基准利率上逐项加入明确风险补偿的估算方法。"
  },
  {
   "id": "U39-C-10",
   "lesson": "U39-L10",
   "front": "它不等于企业实际发放的股利，也不应直接用于含债权人份额的现金流。<br>这里最相关的概念是什么？",
   "back": "<b>股权成本</b> · cost of equity /ˈkɑst əv ˈɛkwəti/<br>股东提供风险资本所要求的回报，是股权现金流的折现依据。"
  }
 ],
 "terms": [
  {
   "id": "T-U39-01",
   "kp": "EQ-7",
   "lesson": "U39-L01",
   "zh": "要求回报率",
   "en": "required return",
   "ipa": "/ɹiˈkwaɪɝd ɹɪˈtɝn/",
   "def_zh": "为承担特定风险而要求的最低预期补偿，常用于估值折现。若现金流预测不变，提高这一门槛会压低正现金流的现值。",
   "def_en": "Minimum expected compensation for risk.",
   "ex": "Greater uncertainty raised the required return."
  },
  {
   "id": "T-U39-02",
   "kp": "EQ-7",
   "lesson": "U39-L02",
   "zh": "预测回报率",
   "en": "forecast return",
   "ipa": "/ˈfɔɹˌkæst ɹɪˈtɝn/",
   "def_zh": "按预期价格变化及期间现金收入推算的收益。若结果低于要求回报，应核查价格与假设是否匹配，真实回报仍可能偏离。",
   "def_en": "Estimated prospective investment performance.",
   "ex": "The forecast return includes dividends."
  },
  {
   "id": "T-U39-03",
   "kp": "EQ-7",
   "lesson": "U39-L03",
   "zh": "股权风险溢价",
   "en": "equity risk premium",
   "ipa": "/ˈɛkwəti ɹɪsk ˈpɹimiəm/",
   "def_zh": "承担股票市场整体风险相对于无风险回报所要求的补偿。观察历史时要明确地区、币种、期限和平均方法，不能直接当作未来保证。",
   "def_en": "Expected stock market return above a safe rate.",
   "ex": "The equity risk premium varies through time."
  },
  {
   "id": "T-U39-04",
   "kp": "EQ-7",
   "lesson": "U39-L04",
   "zh": "历史溢价",
   "en": "historical premium",
   "ipa": "/hɪˈstɔɹɪkəl ˈpɹimiəm/",
   "def_zh": "同期股票与基准资产已实现收益之差的统计估计。改用短期国库券或长期国债会改变比较结果，还应注意幸存市场偏差。",
   "def_en": "Past realized return over a benchmark.",
   "ex": "Sample dates affect the historical premium."
  },
  {
   "id": "T-U39-05",
   "kp": "EQ-7",
   "lesson": "U39-L05",
   "zh": "隐含溢价",
   "en": "implied premium",
   "ipa": "/ˌɪmˈplaɪd ˈpɹimiəm/",
   "def_zh": "由市场现价及未来分配预测反解要求回报后，再扣除无风险利率得到的估计。若增长假设过高，反解的补偿也可能虚高。",
   "def_en": "Compensation inferred from current valuations.",
   "ex": "Higher growth raised the implied premium."
  },
  {
   "id": "T-U39-06",
   "kp": "EQ-7",
   "lesson": "U39-L06",
   "zh": "盈利收益率",
   "en": "earnings yield",
   "ipa": "/ˈɝnɪŋz ˈjild/",
   "def_zh": "每股盈利除以股价，在盈利为正时是市盈率倒数。二十倍市盈率对应5%，企业可能留存大部分利润，因此该比例不同于现金收益。",
   "def_en": "Earnings per share divided by price.",
   "ex": "Earnings yield is not a promised coupon."
  },
  {
   "id": "T-U39-07",
   "kp": "EQ-7",
   "lesson": "U39-L07",
   "zh": "国家风险溢价",
   "en": "country risk premium",
   "ipa": "/ˈkʌntɹi ɹɪsk ˈpɹimiəm/",
   "def_zh": "为承担特定市场政治、制度或经济风险而加的补偿。跨国公司应考虑收入与资产所在地区，不能只按注册地给整个集团加点。",
   "def_en": "Additional return for country specific risks.",
   "ex": "Foreign operations affect the country risk premium."
  },
  {
   "id": "T-U39-08",
   "kp": "EQ-7",
   "lesson": "U39-L08",
   "zh": "因子载荷",
   "en": "factor loading",
   "ipa": "/ˈfæktɝ ˈloʊdɪŋ/",
   "def_zh": "资产收益对某类系统因子变化的估计敏感度。若价值因子载荷为0.5、溢价为4%，在线性模型中贡献2个百分点。",
   "def_en": "Sensitivity to a systematic driver.",
   "ex": "The factor loading measures exposure."
  },
  {
   "id": "T-U39-09",
   "kp": "EQ-7",
   "lesson": "U39-L09",
   "zh": "累加法",
   "en": "build up method",
   "ipa": "/ˈbɪld ʌp ˈmɛθəd/",
   "def_zh": "在基准利率上逐项加入明确风险补偿的估算方法。给非上市企业估资本成本时，若规模与流动性指标反映同一约束，要防止重复加点。",
   "def_en": "Estimation by adding distinct risk adjustments.",
   "ex": "The build up method requires distinct risk adjustments."
  },
  {
   "id": "T-U39-10",
   "kp": "EQ-7",
   "lesson": "U39-L10",
   "zh": "股权成本",
   "en": "cost of equity",
   "ipa": "/ˈkɑst əv ˈɛkwəti/",
   "def_zh": "股东提供风险资本所要求的回报，是股权现金流的折现依据。它不等于企业实际发放的股利，也不应直接用于含债权人份额的现金流。",
   "def_en": "Required return of equity investors.",
   "ex": "The cost of equity discounts shareholder cash flows."
  }
 ],
 "cases": {
  "main": "股票盈利收益率高于国债收益率，差额就等于未来股权风险补偿吗？<br>以下为教学模拟，按各题独立给定的数据作答。"
 },
 "summary": "<h1>股权要求回报率</h1><p>股票盈利收益率高于国债收益率，差额就等于未来股权风险补偿吗？</p><div class=\"tip\">另估未来增长、现金分配和风险暴露。</div><p><b>要求回报率</b>　为承担特定风险而要求的最低预期补偿，常用于估值折现。</p><p><b>预测回报率</b>　按预期价格变化及期间现金收入推算的收益。</p><p><b>股权风险溢价</b>　承担股票市场整体风险相对于无风险回报所要求的补偿。</p><p><b>历史溢价</b>　同期股票与基准资产已实现收益之差的统计估计。</p><p><b>隐含溢价</b>　由市场现价及未来分配预测反解要求回报后，再扣除无风险利率得到的估计。</p><p><b>盈利收益率</b>　每股盈利除以股价，在盈利为正时是市盈率倒数。</p><p><b>国家风险溢价</b>　为承担特定市场政治、制度或经济风险而加的补偿。</p><p><b>因子载荷</b>　资产收益对某类系统因子变化的估计敏感度。</p><p><b>累加法</b>　在基准利率上逐项加入明确风险补偿的估算方法。</p><p><b>股权成本</b>　股东提供风险资本所要求的回报，是股权现金流的折现依据。</p><p>每股收益3元，股价50元，盈利收益率多少？</p><div class=\"formula\">2 × (3) ≈ 6 %</div><p>模型中基准利率2%，市场风险补偿5%，市场载荷0.8，另有独立风格补偿1个百分点，股权成本多少？</p><div class=\"formula\">3+5 × (0.8) ≈ 7 %</div><h3>案例复盘 · 教学模拟</h3><p>模拟指数盈利收益率6%，国债收益率3%，企业只分配一半盈利，假设未来每股股利稳定增长2%。</p><p>简单股债差为3个百分点。若6%对应下一年盈利，现金股息率却只有3%。</p><p>按稳定股利模型，隐含要求回报约为3%+2%=5%，对应无风险利率之上的补偿约2个百分点。</p><p>换用其他增长率或留存回报，结果还会变化。报告中把盈利收益率差、历史溢价和模型隐含溢价分别命名。</p>",
 "weekend": {
  "minutes": 90,
  "html": "<h3>★ 股权风险溢价与要求回报率计算模块</h3><p>先用以下模拟数据做两个独立的单元测试，再接入真实材料。公式中 x 代表题目变化的参数，** 表示乘方。</p><p>每股收益3元，股价50元，盈利收益率多少？</p><pre>2*x</pre><p>2 × (3) ≈ 6 %</p><details><summary>每股收益4元，股价50元，盈利收益率多少？</summary>2 × (4) ≈ 8 %</details><p>模型中基准利率2%，市场风险补偿5%，市场载荷0.8，另有独立风格补偿1个百分点，股权成本多少？</p><pre>3+5*x</pre><p>3+5 × (0.8) ≈ 7 %</p><details><summary>模型中基准利率2%，市场风险补偿5%，市场载荷1.2，另有独立风格补偿1个百分点，股权成本多少？</summary>3+5 × (1.2) ≈ 9 %</details><h3>研究记录</h3><p>股票盈利收益率高于国债收益率，差额就等于未来股权风险补偿吗？</p><p>列出原始数据、观察日期、计量单位和缺失项。改变一个假设，比较结论。将计算与解释分开保存，记录哪条证据会使你改变判断。</p>"
 },
 "sources": [
  [
   "Damodaran On-line Home Page",
   "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/home.htm"
  ]
 ],
 "refs": "链接供案例背景或方法延伸阅读。练习数据均为模拟，未代表实际成交或投资建议。"
};
