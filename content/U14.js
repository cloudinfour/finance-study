(window.FIN = window.FIN || {units:{}}).units.U14 = {
 "id": "U14",
 "title": "行为金融与道德框架",
 "subtitle": "Behavioral Finance · Ethics & Code of Standards Overview · Spotting Conflicts of Interest",
 "tagline": "案例推演与计算练习",
 "opening": "参考麦道夫案，面对长期平稳的高回报和熟人背书，尽调时最需要什么？",
 "points": [
  "PM-6",
  "ET-1",
  "ET-2"
 ],
 "lessons": [
  {
   "id": "U14-L01",
   "title": "锚定偏差",
   "minutes": 4,
   "html": "<div class=\"def\"><b>anchoring</b><br>Anchoring kept the old forecast alive.</div><div class=\"hook\"><p>参考麦道夫案，面对长期平稳的高回报和熟人背书，尽调时最需要什么？</p></div><p>初始数字对之后判断产生过强影响。</p><p>买入价100元并不能证明跌至70元就便宜，应从最新可验证现金流重新估值。</p><div class=\"muted small\">所属知识点 · 行为金融</div>",
   "checks": [
    "U14-CP-01"
   ]
  },
  {
   "id": "U14-L02",
   "title": "确认偏差",
   "minutes": 4,
   "html": "<div class=\"def\"><b>confirmation bias</b><br>Confirmation bias narrowed the search.</div><p>主动选择支持原观点的信息，对相反证据降低权重。</p><p>写研究笔记时先列一条能推翻论点的事实，再查反方材料。</p><h3>模拟案例 · 阅读数据</h3><p>某顾问连续公布每月小幅盈利，拒绝提供独立托管报告，同时可从新申购中获得额外报酬。</p><details class=\"card\"><summary>回忆上一节 · 锚定偏差</summary><p>初始数字对之后判断产生过强影响。买入价100元并不能证明跌至70元就便宜，应从最新可验证现金流重新估值。</p></details><div class=\"muted small\">所属知识点 · 行为金融</div>",
   "checks": [
    "U14-CP-02"
   ]
  },
  {
   "id": "U14-L03",
   "title": "后见之明偏差",
   "minutes": 4,
   "html": "<div class=\"def\"><b>hindsight bias</b><br>Dated notes reveal hindsight bias.</div><p>得知结果后高估自己事前判断的准确性。</p><p>保留带日期的预测、概率和原始资料，能避免复盘时把犹豫改写为笃定。</p><h3>想一想</h3><p>认识一家公司多年就能免于偏差吗？</p><details class=\"card\"><summary>对照推理过程</summary><p>把历史买入价遮住，独立给出估值区间，再记录需要下调估值的条件。若只有支持材料、没有反例，说明研究流程还未主动寻找反证。</p></details><details class=\"card\"><summary>回忆上一节 · 确认偏差</summary><p>主动选择支持原观点的信息，对相反证据降低权重。写研究笔记时先列一条能推翻论点的事实，再查反方材料。</p></details><div class=\"muted small\">所属知识点 · 行为金融</div>",
   "checks": [
    "U14-CP-03"
   ]
  },
  {
   "id": "U14-L04",
   "title": "损失厌恶",
   "minutes": 4,
   "html": "<div class=\"def\"><b>loss aversion</b><br>Loss aversion delayed the decision.</div><p>同等金额损失带来的负面感受强于获利的满足。</p><p>拒绝卖出只为不确认账面亏损时，可反问若今天持有现金是否仍会买入。</p><details class=\"card\"><summary>回忆上一节 · 后见之明偏差</summary><p>得知结果后高估自己事前判断的准确性。保留带日期的预测、概率和原始资料，能避免复盘时把犹豫改写为笃定。</p></details><div class=\"muted small\">所属知识点 · 行为金融</div>",
   "checks": [
    "U14-CP-04"
   ]
  },
  {
   "id": "U14-L05",
   "title": "过度自信",
   "minutes": 5,
   "html": "<div class=\"def\"><b>overconfidence</b><br>Overconfidence led to narrow estimates.</div><p>高估信息质量、预测精度或自身技能。</p><p>连续几次成功后缩窄预测区间，应回查此前区间实际覆盖了多少结果。</p><h3>模拟案例 · 拆解问题</h3><details class=\"card\"><summary>回看前面的推演</summary><p>某顾问连续公布每月小幅盈利，拒绝提供独立托管报告，同时可从新申购中获得额外报酬。</p></details><p>先列两套假说：策略确实低波动，或估值与披露不完整。仅凭收益平滑不能区分这两种情况。</p><h3>动手算 · 教学模拟</h3><p>记录50次区间预测，实际结果落入区间32次，经验覆盖率多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">2 × (32) ≈ 64 %</div></details><div class=\"muted small\">所属知识点 · 行为金融</div>",
   "checks": [
    "U14-CP-05"
   ]
  },
  {
   "id": "U14-L06",
   "title": "禀赋效应",
   "minutes": 4,
   "html": "<div class=\"def\"><b>endowment effect</b><br>Ownership can create an endowment effect.</div><p>仅因为已经拥有，就给同一资产更高估值。</p><p>比较自己愿意买入与愿意卖出的价格时，还要剔除税费和交易摩擦。</p><h3>想一想</h3><p>如何处理研究激励冲突？</p><details class=\"card\"><summary>对照推理过程</summary><p>写清谁付费、报酬与什么结果挂钩、谁能改结论。对无法通过披露充分控制的冲突，记录独立复核或退出决策的安排。</p></details><details class=\"card\"><summary>回忆上一节 · 过度自信</summary><p>高估信息质量、预测精度或自身技能。连续几次成功后缩窄预测区间，应回查此前区间实际覆盖了多少结果。</p></details><div class=\"muted small\">所属知识点 · 行为金融</div>",
   "checks": [
    "U14-CP-06"
   ]
  },
  {
   "id": "U14-L07",
   "title": "受托责任",
   "minutes": 4,
   "html": "<div class=\"def\"><b>fiduciary duty</b><br>A fiduciary duty demands care.</div><p>在适用的委托和规则下，以忠实与审慎态度为受益人处理事务。</p><p>评估方案时记录费用、利益关系和替代选项，具体义务以适用规则为准。</p><h3>模拟案例 · 验证假设</h3><details class=\"card\"><summary>回看前面的推演</summary><p>某顾问连续公布每月小幅盈利，拒绝提供独立托管报告，同时可从新申购中获得额外报酬。</p><p>先列两套假说：策略确实低波动，或估值与披露不完整。仅凭收益平滑不能区分这两种情况。</p></details><p>向独立渠道核对持仓、资金流与成交时间，抽取随机月份重建净值；记录谁计算、谁保管和谁有权改账。</p><details class=\"card\"><summary>回忆上一节 · 禀赋效应</summary><p>仅因为已经拥有，就给同一资产更高估值。比较自己愿意买入与愿意卖出的价格时，还要剔除税费和交易摩擦。</p></details><div class=\"muted small\">所属知识点 · 道德与职业准则概要</div>",
   "checks": [
    "U14-CP-07"
   ]
  },
  {
   "id": "U14-L08",
   "title": "利益冲突",
   "minutes": 5,
   "html": "<div class=\"def\"><b>conflict of interest</b><br>Sales incentives created a conflict of interest.</div><p>个人利益或激励可能干扰对客户的客观判断。</p><p>两种产品功能相同但佣金不同，需披露差异并说明推荐依据，必要时回避。</p><h3>想一想</h3><p>怎样从规则走向行动？</p><details class=\"card\"><summary>对照推理过程</summary><p>先列受影响的人和适用职责，再比较备选方案。对异常收益承诺保留原始文件并核实事实；证据不足时暂缓判断，复查后更新记录。</p></details><h3>动手算 · 教学模拟</h3><p>两产品投入均10万元，销售报酬率相差0.8个百分点，报酬差多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">1000 × (0.8) ≈ 800 元</div></details><div class=\"muted small\">所属知识点 · 投资者视角：识别利益冲突</div>",
   "checks": [
    "U14-CP-08"
   ]
  },
  {
   "id": "U14-L09",
   "title": "适当性",
   "minutes": 4,
   "html": "<div class=\"def\"><b>suitability</b><br>Suitability depends on client needs.</div><p>结合目标、经验、财务能力和期限判断产品是否匹配。</p><p>短期要用的钱被安排进长期锁定产品，即使历史回报高也有流动性错配。</p><details class=\"card\"><summary>回忆上一节 · 利益冲突</summary><p>个人利益或激励可能干扰对客户的客观判断。两种产品功能相同但佣金不同，需披露差异并说明推荐依据，必要时回避。</p></details><div class=\"muted small\">所属知识点 · 投资者视角：识别利益冲突</div>",
   "checks": [
    "U14-CP-09"
   ]
  },
  {
   "id": "U14-L10",
   "title": "职业诚信",
   "minutes": 5,
   "html": "<div class=\"def\"><b>professional integrity</b><br>Professional integrity requires honest reporting.</div><p>在信息披露、研究和业绩展示中遵守真实独立的原则。</p><p>复核职业行为、市场诚信、客户责任、雇主责任、研究、冲突及会员义务，保留决策证据。</p><h3>模拟案例 · 形成判断</h3><details class=\"card\"><summary>回看前面的推演</summary><p>某顾问连续公布每月小幅盈利，拒绝提供独立托管报告，同时可从新申购中获得额外报酬。</p><p>先列两套假说：策略确实低波动，或估值与披露不完整。仅凭收益平滑不能区分这两种情况。</p><p>向独立渠道核对持仓、资金流与成交时间，抽取随机月份重建净值；记录谁计算、谁保管和谁有权改账。</p></details><p>若关键证据始终缺失，就把结论写成无法验证。声誉、熟人推荐和过去顺利赎回均无法替代独立证据。</p><h3>回到开场问题</h3><p>参考麦道夫案，面对长期平稳的高回报和熟人背书，尽调时最需要什么？</p><div class=\"tip\">独立托管及可对账的底层交易证据。</div><p>复盘时排除两种误读：① 更多成功者的口头推荐；② 只比较过去一个月排名。用本节笔记记录你的判断依据。</p><div class=\"muted small\">所属知识点 · 道德与职业准则概要</div>",
   "checks": [
    "U14-CP-10"
   ]
  }
 ],
 "questions": [
  {
   "id": "U14-CP-01",
   "type": "mc",
   "lesson": "U14-L01",
   "kp": "PM-6",
   "diff": 1,
   "stem": "哪一项最能解释 anchoring（锚定偏差）？",
   "options": [
    "初始数字对之后判断产生过强影响",
    "仅因为已经拥有，就给同一资产更高估值",
    "结合目标、经验、财务能力和期限判断产品是否匹配"
   ],
   "answer": 0,
   "explain": "初始数字对之后判断产生过强影响。买入价100元并不能证明跌至70元就便宜，应从最新可验证现金流重新估值。",
   "check": true
  },
  {
   "id": "U14-CP-02",
   "type": "mc",
   "lesson": "U14-L02",
   "kp": "PM-6",
   "diff": 1,
   "stem": "哪一项最能解释 confirmation bias（确认偏差）？",
   "options": [
    "得知结果后高估自己事前判断的准确性",
    "主动选择支持原观点的信息，对相反证据降低权重",
    "个人利益或激励可能干扰对客户的客观判断"
   ],
   "answer": 1,
   "explain": "主动选择支持原观点的信息，对相反证据降低权重。写研究笔记时先列一条能推翻论点的事实，再查反方材料。",
   "check": true
  },
  {
   "id": "U14-CP-03",
   "type": "mc",
   "lesson": "U14-L03",
   "kp": "PM-6",
   "diff": 1,
   "stem": "哪一项最能解释 hindsight bias（后见之明偏差）？",
   "options": [
    "得知结果后高估自己事前判断的准确性",
    "在信息披露、研究和业绩展示中遵守真实独立的原则",
    "在适用的委托和规则下，以忠实与审慎态度为受益人处理事务"
   ],
   "answer": 0,
   "explain": "得知结果后高估自己事前判断的准确性。保留带日期的预测、概率和原始资料，能避免复盘时把犹豫改写为笃定。",
   "check": true
  },
  {
   "id": "U14-CP-04",
   "type": "mc",
   "lesson": "U14-L04",
   "kp": "PM-6",
   "diff": 1,
   "stem": "哪一项最能解释 loss aversion（损失厌恶）？",
   "options": [
    "得知结果后高估自己事前判断的准确性",
    "在信息披露、研究和业绩展示中遵守真实独立的原则",
    "同等金额损失带来的负面感受强于获利的满足"
   ],
   "answer": 2,
   "explain": "同等金额损失带来的负面感受强于获利的满足。拒绝卖出只为不确认账面亏损时，可反问若今天持有现金是否仍会买入。",
   "check": true
  },
  {
   "id": "U14-CP-05",
   "type": "mc",
   "lesson": "U14-L05",
   "kp": "PM-6",
   "diff": 1,
   "stem": "哪一项最能解释 overconfidence（过度自信）？",
   "options": [
    "得知结果后高估自己事前判断的准确性",
    "高估信息质量、预测精度或自身技能",
    "初始数字对之后判断产生过强影响"
   ],
   "answer": 1,
   "explain": "高估信息质量、预测精度或自身技能。连续几次成功后缩窄预测区间，应回查此前区间实际覆盖了多少结果。",
   "check": true
  },
  {
   "id": "U14-CP-06",
   "type": "mc",
   "lesson": "U14-L06",
   "kp": "PM-6",
   "diff": 1,
   "stem": "哪一项最能解释 endowment effect（禀赋效应）？",
   "options": [
    "主动选择支持原观点的信息，对相反证据降低权重",
    "在适用的委托和规则下，以忠实与审慎态度为受益人处理事务",
    "仅因为已经拥有，就给同一资产更高估值"
   ],
   "answer": 2,
   "explain": "仅因为已经拥有，就给同一资产更高估值。比较自己愿意买入与愿意卖出的价格时，还要剔除税费和交易摩擦。",
   "check": true
  },
  {
   "id": "U14-CP-07",
   "type": "mc",
   "lesson": "U14-L07",
   "kp": "ET-1",
   "diff": 1,
   "stem": "哪一项最能解释 fiduciary duty（受托责任）？",
   "options": [
    "在适用的委托和规则下，以忠实与审慎态度为受益人处理事务",
    "同等金额损失带来的负面感受强于获利的满足",
    "高估信息质量、预测精度或自身技能"
   ],
   "answer": 0,
   "explain": "在适用的委托和规则下，以忠实与审慎态度为受益人处理事务。评估方案时记录费用、利益关系和替代选项，具体义务以适用规则为准。",
   "check": true
  },
  {
   "id": "U14-CP-08",
   "type": "mc",
   "lesson": "U14-L08",
   "kp": "ET-2",
   "diff": 1,
   "stem": "哪一项最能解释 conflict of interest（利益冲突）？",
   "options": [
    "结合目标、经验、财务能力和期限判断产品是否匹配",
    "个人利益或激励可能干扰对客户的客观判断",
    "主动选择支持原观点的信息，对相反证据降低权重"
   ],
   "answer": 1,
   "explain": "个人利益或激励可能干扰对客户的客观判断。两种产品功能相同但佣金不同，需披露差异并说明推荐依据，必要时回避。",
   "check": true
  },
  {
   "id": "U14-CP-09",
   "type": "mc",
   "lesson": "U14-L09",
   "kp": "ET-2",
   "diff": 1,
   "stem": "哪一项最能解释 suitability（适当性）？",
   "options": [
    "得知结果后高估自己事前判断的准确性",
    "仅因为已经拥有，就给同一资产更高估值",
    "结合目标、经验、财务能力和期限判断产品是否匹配"
   ],
   "answer": 2,
   "explain": "结合目标、经验、财务能力和期限判断产品是否匹配。短期要用的钱被安排进长期锁定产品，即使历史回报高也有流动性错配。",
   "check": true
  },
  {
   "id": "U14-CP-10",
   "type": "mc",
   "lesson": "U14-L10",
   "kp": "ET-1",
   "diff": 1,
   "stem": "哪一项最能解释 professional integrity（职业诚信）？",
   "options": [
    "在信息披露、研究和业绩展示中遵守真实独立的原则",
    "同等金额损失带来的负面感受强于获利的满足",
    "结合目标、经验、财务能力和期限判断产品是否匹配"
   ],
   "answer": 0,
   "explain": "在信息披露、研究和业绩展示中遵守真实独立的原则。复核职业行为、市场诚信、客户责任、雇主责任、研究、冲突及会员义务，保留决策证据。",
   "check": true
  },
  {
   "id": "U14-MC-01",
   "type": "mc",
   "lesson": "U14-L01",
   "kp": "PM-6",
   "diff": 2,
   "stem": "买入价100元并不能证明跌至70元就便宜，应从最新可验证现金流重新估值。<br>这段话对应哪个概念？",
   "options": [
    "锚定偏差",
    "适当性",
    "过度自信"
   ],
   "answer": 0,
   "explain": "<b>锚定偏差</b>。买入价100元并不能证明跌至70元就便宜，应从最新可验证现金流重新估值。<br>锚定偏差：初始数字对之后判断产生过强影响。<br>过度自信：高估信息质量、预测精度或自身技能。<br>适当性：结合目标、经验、财务能力和期限判断产品是否匹配。"
  },
  {
   "id": "U14-MC-02",
   "type": "mc",
   "lesson": "U14-L02",
   "kp": "PM-6",
   "diff": 2,
   "stem": "写研究笔记时先列一条能推翻论点的事实，再查反方材料。<br>这段话对应哪个概念？",
   "options": [
    "职业诚信",
    "后见之明偏差",
    "确认偏差"
   ],
   "answer": 2,
   "explain": "<b>确认偏差</b>。写研究笔记时先列一条能推翻论点的事实，再查反方材料。<br>确认偏差：主动选择支持原观点的信息，对相反证据降低权重。<br>后见之明偏差：得知结果后高估自己事前判断的准确性。<br>职业诚信：在信息披露、研究和业绩展示中遵守真实独立的原则。"
  },
  {
   "id": "U14-MC-03",
   "type": "mc",
   "lesson": "U14-L03",
   "kp": "PM-6",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>Dated notes reveal hindsight bias.</i><br>其中的核心术语指什么？",
   "options": [
    "后见之明偏差",
    "禀赋效应",
    "确认偏差"
   ],
   "answer": 0,
   "explain": "<b>后见之明偏差</b>。保留带日期的预测、概率和原始资料，能避免复盘时把犹豫改写为笃定。<br>确认偏差：主动选择支持原观点的信息，对相反证据降低权重。<br>后见之明偏差：得知结果后高估自己事前判断的准确性。<br>禀赋效应：仅因为已经拥有，就给同一资产更高估值。"
  },
  {
   "id": "U14-MC-04",
   "type": "mc",
   "lesson": "U14-L04",
   "kp": "PM-6",
   "diff": 2,
   "stem": "拒绝卖出只为不确认账面亏损时，可反问若今天持有现金是否仍会买入。<br>这段话对应哪个概念？",
   "options": [
    "利益冲突",
    "损失厌恶",
    "确认偏差"
   ],
   "answer": 1,
   "explain": "<b>损失厌恶</b>。拒绝卖出只为不确认账面亏损时，可反问若今天持有现金是否仍会买入。<br>确认偏差：主动选择支持原观点的信息，对相反证据降低权重。<br>损失厌恶：同等金额损失带来的负面感受强于获利的满足。<br>利益冲突：个人利益或激励可能干扰对客户的客观判断。"
  },
  {
   "id": "U14-MC-05",
   "type": "mc",
   "lesson": "U14-L05",
   "kp": "PM-6",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Excessive faith in personal judgment.",
   "options": [
    "conflict of interest",
    "suitability",
    "overconfidence"
   ],
   "answer": 2,
   "explain": "<b>过度自信</b>。连续几次成功后缩窄预测区间，应回查此前区间实际覆盖了多少结果。<br>过度自信：高估信息质量、预测精度或自身技能。<br>利益冲突：个人利益或激励可能干扰对客户的客观判断。<br>适当性：结合目标、经验、财务能力和期限判断产品是否匹配。"
  },
  {
   "id": "U14-MC-06",
   "type": "mc",
   "lesson": "U14-L06",
   "kp": "PM-6",
   "diff": 2,
   "stem": "比较自己愿意买入与愿意卖出的价格时，还要剔除税费和交易摩擦。<br>这段话对应哪个概念？",
   "options": [
    "禀赋效应",
    "利益冲突",
    "职业诚信"
   ],
   "answer": 0,
   "explain": "<b>禀赋效应</b>。比较自己愿意买入与愿意卖出的价格时，还要剔除税费和交易摩擦。<br>禀赋效应：仅因为已经拥有，就给同一资产更高估值。<br>利益冲突：个人利益或激励可能干扰对客户的客观判断。<br>职业诚信：在信息披露、研究和业绩展示中遵守真实独立的原则。"
  },
  {
   "id": "U14-MC-07",
   "type": "mc",
   "lesson": "U14-L07",
   "kp": "ET-1",
   "diff": 2,
   "stem": "评估方案时记录费用、利益关系和替代选项，具体义务以适用规则为准。<br>这段话对应哪个概念？",
   "options": [
    "职业诚信",
    "受托责任",
    "适当性"
   ],
   "answer": 1,
   "explain": "<b>受托责任</b>。评估方案时记录费用、利益关系和替代选项，具体义务以适用规则为准。<br>受托责任：在适用的委托和规则下，以忠实与审慎态度为受益人处理事务。<br>适当性：结合目标、经验、财务能力和期限判断产品是否匹配。<br>职业诚信：在信息披露、研究和业绩展示中遵守真实独立的原则。"
  },
  {
   "id": "U14-MC-08",
   "type": "mc",
   "lesson": "U14-L08",
   "kp": "ET-2",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>Sales incentives created a conflict of interest.</i><br>其中的核心术语指什么？",
   "options": [
    "过度自信",
    "利益冲突",
    "确认偏差"
   ],
   "answer": 1,
   "explain": "<b>利益冲突</b>。两种产品功能相同但佣金不同，需披露差异并说明推荐依据，必要时回避。<br>确认偏差：主动选择支持原观点的信息，对相反证据降低权重。<br>过度自信：高估信息质量、预测精度或自身技能。<br>利益冲突：个人利益或激励可能干扰对客户的客观判断。"
  },
  {
   "id": "U14-MC-09",
   "type": "mc",
   "lesson": "U14-L09",
   "kp": "ET-2",
   "diff": 2,
   "stem": "短期要用的钱被安排进长期锁定产品，即使历史回报高也有流动性错配。<br>这段话对应哪个概念？",
   "options": [
    "损失厌恶",
    "利益冲突",
    "适当性"
   ],
   "answer": 2,
   "explain": "<b>适当性</b>。短期要用的钱被安排进长期锁定产品，即使历史回报高也有流动性错配。<br>损失厌恶：同等金额损失带来的负面感受强于获利的满足。<br>利益冲突：个人利益或激励可能干扰对客户的客观判断。<br>适当性：结合目标、经验、财务能力和期限判断产品是否匹配。"
  },
  {
   "id": "U14-MC-10",
   "type": "mc",
   "lesson": "U14-L10",
   "kp": "ET-1",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Honesty and consistency in professional conduct.",
   "options": [
    "hindsight bias",
    "confirmation bias",
    "professional integrity"
   ],
   "answer": 2,
   "explain": "<b>职业诚信</b>。复核职业行为、市场诚信、客户责任、雇主责任、研究、冲突及会员义务，保留决策证据。<br>确认偏差：主动选择支持原观点的信息，对相反证据降低权重。<br>后见之明偏差：得知结果后高估自己事前判断的准确性。<br>职业诚信：在信息披露、研究和业绩展示中遵守真实独立的原则。"
  },
  {
   "id": "U14-CS-01",
   "type": "mc",
   "lesson": "U14-L10",
   "kp": "ET-1",
   "diff": 3,
   "stem": "对本案例「行为金融与道德框架」，最合理的判断是什么？",
   "options": [
    "独立托管及可对账的底层交易证据",
    "更多成功者的口头推荐",
    "只比较过去一个月排名"
   ],
   "answer": 0,
   "explain": "独立托管及可对账的底层交易证据。初始数字对之后判断产生过强影响。买入价100元并不能证明跌至70元就便宜，应从最新可验证现金流重新估值。",
   "caseId": "main"
  },
  {
   "id": "U14-CS-02",
   "type": "mc",
   "lesson": "U14-L08",
   "kp": "ET-2",
   "diff": 2,
   "stem": "两产品投入均10万元，销售报酬率相差0.8个百分点，报酬差多少？",
   "options": [
    "960元",
    "1120元",
    "800元"
   ],
   "answer": 2,
   "explain": "1000 × (0.8) ≈ 800 元",
   "caseId": "main"
  },
  {
   "id": "U14-NUM-01",
   "kp": "ET-2",
   "type": "num",
   "lesson": "U14-L08",
   "stem": "两产品投入均10万元，销售报酬率相差1.2个百分点，报酬差多少？ 输入数值，保留两位小数。",
   "answer": 1200.0,
   "tol": 0.00501,
   "unit": "元",
   "explain": "1000 × (1.2) ≈ 1200 元",
   "diff": 2
  },
  {
   "id": "U14-CS-03",
   "type": "mc",
   "lesson": "U14-L05",
   "kp": "PM-6",
   "diff": 2,
   "stem": "记录50次区间预测，实际结果落入区间32次，经验覆盖率多少？",
   "options": [
    "76.8%",
    "64%",
    "51.2%"
   ],
   "answer": 1,
   "explain": "2 × (32) ≈ 64 %",
   "caseId": "main"
  },
  {
   "id": "U14-NUM-02",
   "kp": "PM-6",
   "type": "num",
   "lesson": "U14-L05",
   "stem": "记录50次区间预测，实际结果落入区间41次，经验覆盖率多少？ 输入数值，保留两位小数。",
   "answer": 82.0,
   "tol": 0.00501,
   "unit": "%",
   "explain": "2 × (41) ≈ 82 %",
   "diff": 2
  },
  {
   "id": "U14-OPEN-01",
   "type": "open",
   "kp": "ET-1",
   "lesson": "U14-L10",
   "diff": 3,
   "stem": "参考麦道夫案，面对长期平稳的高回报和熟人背书，尽调时最需要什么？请用两条证据回应「更多成功者的口头推荐」，并指出还需要哪些数据。",
   "reference": "独立托管及可对账的底层交易证据。<br>某顾问连续公布每月小幅盈利，拒绝提供独立托管报告，同时可从新申购中获得额外报酬。<br>先列两套假说：策略确实低波动，或估值与披露不完整。仅凭收益平滑不能区分这两种情况。<br>向独立渠道核对持仓、资金流与成交时间，抽取随机月份重建净值；记录谁计算、谁保管和谁有权改账。<br>若关键证据始终缺失，就把结论写成无法验证。声誉、熟人推荐和过去顺利赎回均无法替代独立证据。<br>可交付成果：★ 给自己的交易记录写一个「行为偏差检测器」规则集"
  }
 ],
 "cards": [
  {
   "id": "U14-C-01",
   "lesson": "U14-L01",
   "front": "买入价100元并不能证明跌至70元就便宜，应从最新可验证现金流重新估值。<br>这里最相关的概念是什么？",
   "back": "<b>锚定偏差</b> · anchoring /ˈæŋkɝɪŋ/<br>初始数字对之后判断产生过强影响。"
  },
  {
   "id": "U14-C-02",
   "lesson": "U14-L02",
   "front": "写研究笔记时先列一条能推翻论点的事实，再查反方材料。<br>这里最相关的概念是什么？",
   "back": "<b>确认偏差</b> · confirmation bias /ˌkɑnfɝˈmeɪʃən ˈbaɪəs/<br>主动选择支持原观点的信息，对相反证据降低权重。"
  },
  {
   "id": "U14-C-03",
   "lesson": "U14-L03",
   "front": "保留带日期的预测、概率和原始资料，能避免复盘时把犹豫改写为笃定。<br>这里最相关的概念是什么？",
   "back": "<b>后见之明偏差</b> · hindsight bias /ˈhaɪnˌsaɪt ˈbaɪəs/<br>得知结果后高估自己事前判断的准确性。"
  },
  {
   "id": "U14-C-04",
   "lesson": "U14-L04",
   "front": "拒绝卖出只为不确认账面亏损时，可反问若今天持有现金是否仍会买入。<br>这里最相关的概念是什么？",
   "back": "<b>损失厌恶</b> · loss aversion /ˈlɔs əˈvɝʒən/<br>同等金额损失带来的负面感受强于获利的满足。"
  },
  {
   "id": "U14-C-05",
   "lesson": "U14-L05",
   "front": "连续几次成功后缩窄预测区间，应回查此前区间实际覆盖了多少结果。<br>这里最相关的概念是什么？",
   "back": "<b>过度自信</b> · overconfidence /ˌoʊvɝˈkɑnfɪdəns/<br>高估信息质量、预测精度或自身技能。"
  },
  {
   "id": "U14-C-06",
   "lesson": "U14-L06",
   "front": "比较自己愿意买入与愿意卖出的价格时，还要剔除税费和交易摩擦。<br>这里最相关的概念是什么？",
   "back": "<b>禀赋效应</b> · endowment effect /ɛnˈdaʊmənt ɪˈfɛkt/<br>仅因为已经拥有，就给同一资产更高估值。"
  },
  {
   "id": "U14-C-07",
   "lesson": "U14-L07",
   "front": "评估方案时记录费用、利益关系和替代选项，具体义务以适用规则为准。<br>这里最相关的概念是什么？",
   "back": "<b>受托责任</b> · fiduciary duty /fəˈduʃiˌɛɹi ˈdjuti/<br>在适用的委托和规则下，以忠实与审慎态度为受益人处理事务。"
  },
  {
   "id": "U14-C-08",
   "lesson": "U14-L08",
   "front": "两种产品功能相同但佣金不同，需披露差异并说明推荐依据，必要时回避。<br>这里最相关的概念是什么？",
   "back": "<b>利益冲突</b> · conflict of interest /ˈkɑnflɪkt əv ˈɪntɹəst/<br>个人利益或激励可能干扰对客户的客观判断。"
  },
  {
   "id": "U14-C-09",
   "lesson": "U14-L09",
   "front": "短期要用的钱被安排进长期锁定产品，即使历史回报高也有流动性错配。<br>这里最相关的概念是什么？",
   "back": "<b>适当性</b> · suitability /ˌsutəˈbɪlɪti/<br>结合目标、经验、财务能力和期限判断产品是否匹配。"
  },
  {
   "id": "U14-C-10",
   "lesson": "U14-L10",
   "front": "复核职业行为、市场诚信、客户责任、雇主责任、研究、冲突及会员义务，保留决策证据。<br>这里最相关的概念是什么？",
   "back": "<b>职业诚信</b> · professional integrity /pɹəˈfɛʃənəl ˌɪnˈtɛɡɹəti/<br>在信息披露、研究和业绩展示中遵守真实独立的原则。"
  }
 ],
 "terms": [
  {
   "id": "T-U14-01",
   "kp": "PM-6",
   "lesson": "U14-L01",
   "zh": "锚定偏差",
   "en": "anchoring",
   "ipa": "/ˈæŋkɝɪŋ/",
   "def_zh": "初始数字对之后判断产生过强影响。买入价100元并不能证明跌至70元就便宜，应从最新可验证现金流重新估值。",
   "def_en": "Excessive reliance on an initial reference.",
   "ex": "Anchoring kept the old forecast alive."
  },
  {
   "id": "T-U14-02",
   "kp": "PM-6",
   "lesson": "U14-L02",
   "zh": "确认偏差",
   "en": "confirmation bias",
   "ipa": "/ˌkɑnfɝˈmeɪʃən ˈbaɪəs/",
   "def_zh": "主动选择支持原观点的信息，对相反证据降低权重。写研究笔记时先列一条能推翻论点的事实，再查反方材料。",
   "def_en": "Preference for evidence supporting existing beliefs.",
   "ex": "Confirmation bias narrowed the search."
  },
  {
   "id": "T-U14-03",
   "kp": "PM-6",
   "lesson": "U14-L03",
   "zh": "后见之明偏差",
   "en": "hindsight bias",
   "ipa": "/ˈhaɪnˌsaɪt ˈbaɪəs/",
   "def_zh": "得知结果后高估自己事前判断的准确性。保留带日期的预测、概率和原始资料，能避免复盘时把犹豫改写为笃定。",
   "def_en": "Overstatement of past predictability.",
   "ex": "Dated notes reveal hindsight bias."
  },
  {
   "id": "T-U14-04",
   "kp": "PM-6",
   "lesson": "U14-L04",
   "zh": "损失厌恶",
   "en": "loss aversion",
   "ipa": "/ˈlɔs əˈvɝʒən/",
   "def_zh": "同等金额损失带来的负面感受强于获利的满足。拒绝卖出只为不确认账面亏损时，可反问若今天持有现金是否仍会买入。",
   "def_en": "Stronger reaction to losses than equivalent gains.",
   "ex": "Loss aversion delayed the decision."
  },
  {
   "id": "T-U14-05",
   "kp": "PM-6",
   "lesson": "U14-L05",
   "zh": "过度自信",
   "en": "overconfidence",
   "ipa": "/ˌoʊvɝˈkɑnfɪdəns/",
   "def_zh": "高估信息质量、预测精度或自身技能。连续几次成功后缩窄预测区间，应回查此前区间实际覆盖了多少结果。",
   "def_en": "Excessive faith in personal judgment.",
   "ex": "Overconfidence led to narrow estimates."
  },
  {
   "id": "T-U14-06",
   "kp": "PM-6",
   "lesson": "U14-L06",
   "zh": "禀赋效应",
   "en": "endowment effect",
   "ipa": "/ɛnˈdaʊmənt ɪˈfɛkt/",
   "def_zh": "仅因为已经拥有，就给同一资产更高估值。比较自己愿意买入与愿意卖出的价格时，还要剔除税费和交易摩擦。",
   "def_en": "Higher valuation induced by ownership.",
   "ex": "Ownership can create an endowment effect."
  },
  {
   "id": "T-U14-07",
   "kp": "ET-1",
   "lesson": "U14-L07",
   "zh": "受托责任",
   "en": "fiduciary duty",
   "ipa": "/fəˈduʃiˌɛɹi ˈdjuti/",
   "def_zh": "在适用的委托和规则下，以忠实与审慎态度为受益人处理事务。评估方案时记录费用、利益关系和替代选项，具体义务以适用规则为准。",
   "def_en": "Obligation to act faithfully for a beneficiary.",
   "ex": "A fiduciary duty demands care."
  },
  {
   "id": "T-U14-08",
   "kp": "ET-2",
   "lesson": "U14-L08",
   "zh": "利益冲突",
   "en": "conflict of interest",
   "ipa": "/ˈkɑnflɪkt əv ˈɪntɹəst/",
   "def_zh": "个人利益或激励可能干扰对客户的客观判断。两种产品功能相同但佣金不同，需披露差异并说明推荐依据，必要时回避。",
   "def_en": "Competing incentives that may impair judgment.",
   "ex": "Sales incentives created a conflict of interest."
  },
  {
   "id": "T-U14-09",
   "kp": "ET-2",
   "lesson": "U14-L09",
   "zh": "适当性",
   "en": "suitability",
   "ipa": "/ˌsutəˈbɪlɪti/",
   "def_zh": "结合目标、经验、财务能力和期限判断产品是否匹配。短期要用的钱被安排进长期锁定产品，即使历史回报高也有流动性错配。",
   "def_en": "Fit between an investment and client needs.",
   "ex": "Suitability depends on client needs."
  },
  {
   "id": "T-U14-10",
   "kp": "ET-1",
   "lesson": "U14-L10",
   "zh": "职业诚信",
   "en": "professional integrity",
   "ipa": "/pɹəˈfɛʃənəl ˌɪnˈtɛɡɹəti/",
   "def_zh": "在信息披露、研究和业绩展示中遵守真实独立的原则。复核职业行为、市场诚信、客户责任、雇主责任、研究、冲突及会员义务，保留决策证据。",
   "def_en": "Honesty and consistency in professional conduct.",
   "ex": "Professional integrity requires honest reporting."
  }
 ],
 "cases": {
  "main": "参考麦道夫案，面对长期平稳的高回报和熟人背书，尽调时最需要什么？<br>以下为教学模拟，按各题独立给定的数据作答。"
 },
 "summary": "<h1>行为金融与道德框架</h1><p>参考麦道夫案，面对长期平稳的高回报和熟人背书，尽调时最需要什么？</p><div class=\"tip\">独立托管及可对账的底层交易证据。</div><p><b>锚定偏差</b>　初始数字对之后判断产生过强影响。</p><p><b>确认偏差</b>　主动选择支持原观点的信息，对相反证据降低权重。</p><p><b>后见之明偏差</b>　得知结果后高估自己事前判断的准确性。</p><p><b>损失厌恶</b>　同等金额损失带来的负面感受强于获利的满足。</p><p><b>过度自信</b>　高估信息质量、预测精度或自身技能。</p><p><b>禀赋效应</b>　仅因为已经拥有，就给同一资产更高估值。</p><p><b>受托责任</b>　在适用的委托和规则下，以忠实与审慎态度为受益人处理事务。</p><p><b>利益冲突</b>　个人利益或激励可能干扰对客户的客观判断。</p><p><b>适当性</b>　结合目标、经验、财务能力和期限判断产品是否匹配。</p><p><b>职业诚信</b>　在信息披露、研究和业绩展示中遵守真实独立的原则。</p><p>两产品投入均10万元，销售报酬率相差0.8个百分点，报酬差多少？</p><div class=\"formula\">1000 × (0.8) ≈ 800 元</div><p>记录50次区间预测，实际结果落入区间32次，经验覆盖率多少？</p><div class=\"formula\">2 × (32) ≈ 64 %</div><h3>案例复盘 · 教学模拟</h3><p>某顾问连续公布每月小幅盈利，拒绝提供独立托管报告，同时可从新申购中获得额外报酬。</p><p>先列两套假说：策略确实低波动，或估值与披露不完整。仅凭收益平滑不能区分这两种情况。</p><p>向独立渠道核对持仓、资金流与成交时间，抽取随机月份重建净值；记录谁计算、谁保管和谁有权改账。</p><p>若关键证据始终缺失，就把结论写成无法验证。声誉、熟人推荐和过去顺利赎回均无法替代独立证据。</p>",
 "weekend": {
  "minutes": 90,
  "html": "<h3>★ 给自己的交易记录写一个「行为偏差检测器」规则集</h3><p>先用以下模拟数据做两个独立的单元测试，再接入真实材料。公式中 x 代表题目变化的参数，** 表示乘方。</p><p>两产品投入均10万元，销售报酬率相差0.8个百分点，报酬差多少？</p><pre>1000*x</pre><p>1000 × (0.8) ≈ 800 元</p><details><summary>两产品投入均10万元，销售报酬率相差1.2个百分点，报酬差多少？</summary>1000 × (1.2) ≈ 1200 元</details><p>记录50次区间预测，实际结果落入区间32次，经验覆盖率多少？</p><pre>2*x</pre><p>2 × (32) ≈ 64 %</p><details><summary>记录50次区间预测，实际结果落入区间41次，经验覆盖率多少？</summary>2 × (41) ≈ 82 %</details><h3>研究记录</h3><p>参考麦道夫案，面对长期平稳的高回报和熟人背书，尽调时最需要什么？</p><p>列出原始数据、观察日期、计量单位和缺失项。改变一个假设，比较结论。将计算与解释分开保存，记录哪条证据会使你改变判断。</p>"
 },
 "sources": [
  [
   "SEC · Bernard Madoff",
   "https://www.sec.gov/newsroom/press-releases/2008-293-sec-charges-bernard-l-madoff-multi-billion-dollar-ponzi-scheme"
  ]
 ],
 "refs": "链接供案例背景或方法延伸阅读。练习数据均为模拟，未代表实际成交或投资建议。"
};
