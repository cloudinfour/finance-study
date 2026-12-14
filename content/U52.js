(window.FIN = window.FIN || {units:{}}).units.U52 = {
 "id": "U52",
 "title": "多因子模型、风险度量与主动管理定律",
 "subtitle": "Multifactor Models & APT · Measuring & Managing Market Risk · Fundamental Law of Active Management",
 "tagline": "案例推演与计算练习",
 "opening": "两只量化组合持股重叠很少，却在同一周大跌。还应在哪个层面检查共同风险？",
 "points": [
  "PM-8",
  "PM-9",
  "PM-16"
 ],
 "lessons": [
  {
   "id": "U52-L01",
   "title": "套利定价理论",
   "minutes": 4,
   "html": "<div class=\"def\"><b>arbitrage pricing theory</b><br>Arbitrage pricing theory allows several risk factors.</div><div class=\"hook\"><p>两只量化组合持股重叠很少，却在同一周大跌。还应在哪个层面检查共同风险？</p></div><p>在无套利和可充分分散等假设下，用多种共同风险暴露解释预期回报。</p><p>模型本身不指定唯一因子清单，需要提供经济依据。</p><div class=\"muted small\">所属知识点 · 多因子模型与套利定价</div>",
   "checks": [
    "U52-CP-01"
   ]
  },
  {
   "id": "U52-L02",
   "title": "因子溢价",
   "minutes": 4,
   "html": "<div class=\"def\"><b>factor premium</b><br>The factor premium varied across decades.</div><p>承担单位系统因子暴露所要求或历史实现的超额回报。</p><p>价值因子的长期均值为正也可能经历多年负贡献，要区分估计期和预测期。</p><h3>模拟案例 · 阅读数据</h3><p>两只基金持仓无重合，但规模因子载荷分别为0.8和1.2。假设该因子突跌10%，其他因子和残差为零。</p><details class=\"card\"><summary>回忆上一节 · 套利定价理论</summary><p>在无套利和可充分分散等假设下，用多种共同风险暴露解释预期回报。模型本身不指定唯一因子清单，需要提供经济依据。</p></details><div class=\"muted small\">所属知识点 · 多因子模型与套利定价</div>",
   "checks": [
    "U52-CP-02"
   ]
  },
  {
   "id": "U52-L03",
   "title": "规模因子",
   "minutes": 4,
   "html": "<div class=\"def\"><b>size factor</b><br>Both funds loaded on the size factor.</div><p>用小市值与大市值股票组合的相对表现描述规模相关风险。</p><p>两只基金即使股票不同，只要共同偏小盘就可能同时受流动性冲击。</p><h3>想一想</h3><p>风险价值有哪些常见估法？</p><details class=\"card\"><summary>对照推理过程</summary><p>参数法依赖分布与协方差，历史法重放实际样本，蒙特卡洛法从指定模型生成冲击。对含权资产比较线性近似和完整重估可定位模型风险。</p></details><details class=\"card\"><summary>回忆上一节 · 因子溢价</summary><p>承担单位系统因子暴露所要求或历史实现的超额回报。价值因子的长期均值为正也可能经历多年负贡献，要区分估计期和预测期。</p></details><div class=\"muted small\">所属知识点 · 多因子模型与套利定价</div>",
   "checks": [
    "U52-CP-03"
   ]
  },
  {
   "id": "U52-L04",
   "title": "风险贡献",
   "minutes": 4,
   "html": "<div class=\"def\"><b>risk contribution</b><br>Correlation affects risk contribution.</div><p>把组合风险分解到资产或因子的份额，取决于权重、波动和相互关系。</p><p>小仓位若与主要风险高度同向，承担的风险可能超过资金占比。</p><details class=\"card\"><summary>回忆上一节 · 规模因子</summary><p>用小市值与大市值股票组合的相对表现描述规模相关风险。两只基金即使股票不同，只要共同偏小盘就可能同时受流动性冲击。</p></details><div class=\"muted small\">所属知识点 · 多因子模型与套利定价</div>",
   "checks": [
    "U52-CP-04"
   ]
  },
  {
   "id": "U52-L05",
   "title": "风险价值",
   "minutes": 4,
   "html": "<div class=\"def\"><b>value at risk</b><br>Value at risk is a quantile.</div><p>指定期限和置信水平下损失分布的分位数。</p><p>一天95%口径为100万元，表示模型下约5%的情形可能损失更多，并未说明尾部平均多深。</p><h3>模拟案例 · 拆解问题</h3><details class=\"card\"><summary>回看前面的推演</summary><p>两只基金持仓无重合，但规模因子载荷分别为0.8和1.2。假设该因子突跌10%，其他因子和残差为零。</p></details><p>线性模型给出的因子损失分别为8%与12%。等权合并后依然有约10%损失，股票数量并未消除共同暴露。</p><details class=\"card\"><summary>回忆上一节 · 风险贡献</summary><p>把组合风险分解到资产或因子的份额，取决于权重、波动和相互关系。小仓位若与主要风险高度同向，承担的风险可能超过资金占比。</p></details><div class=\"muted small\">所属知识点 · 风险度量：VaR 及其他</div>",
   "checks": [
    "U52-CP-05"
   ]
  },
  {
   "id": "U52-L06",
   "title": "预期尾部损失",
   "minutes": 5,
   "html": "<div class=\"def\"><b>expected shortfall</b><br>Expected shortfall describes the loss tail.</div><p>对损失分布最坏的一段概率质量求平均，连续分布下可理解为超过相应分位数后的平均损失。</p><p>离散样本需注意分位点并列和权重。</p><h3>想一想</h3><p>风险贡献如何核算？</p><details class=\"card\"><summary>对照推理过程</summary><p>若组合标准差非零，资产对组合波动的贡献为其权重乘它与组合收益的协方差再除以组合标准差。所有贡献相加应回到总波动。</p></details><h3>动手算 · 教学模拟</h3><p>样本共100天，最大两笔损失分别为20万元和12万元，最坏2%平均损失多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">((20)+12) ÷ 2 ≈ 16 万元</div></details><div class=\"muted small\">所属知识点 · 风险度量：VaR 及其他</div>",
   "checks": [
    "U52-CP-06"
   ]
  },
  {
   "id": "U52-L07",
   "title": "历史模拟",
   "minutes": 4,
   "html": "<div class=\"def\"><b>historical simulation</b><br>Historical simulation replays observed shocks.</div><p>将过去观察到的联合风险冲击作用于当前持仓后重估。</p><p>它保留样本内的共同变化，但无法凭空产生历史窗口从未出现的制度切换。</p><h3>模拟案例 · 验证假设</h3><details class=\"card\"><summary>回看前面的推演</summary><p>两只基金持仓无重合，但规模因子载荷分别为0.8和1.2。假设该因子突跌10%，其他因子和残差为零。</p><p>线性模型给出的因子损失分别为8%与12%。等权合并后依然有约10%损失，股票数量并未消除共同暴露。</p></details><p>若历史模拟窗口没有这一冲击，分位数估计可能低估压力。另列不同跌幅、流动性和赎回强度的联合情景。</p><details class=\"card\"><summary>回忆上一节 · 预期尾部损失</summary><p>对损失分布最坏的一段概率质量求平均，连续分布下可理解为超过相应分位数后的平均损失。离散样本需注意分位点并列和权重。</p></details><div class=\"muted small\">所属知识点 · 风险度量：VaR 及其他</div>",
   "checks": [
    "U52-CP-07"
   ]
  },
  {
   "id": "U52-L08",
   "title": "压力测试",
   "minutes": 4,
   "html": "<div class=\"def\"><b>stress testing</b><br>Stress testing reveals liquidity gaps.</div><p>指定极端但有解释力的联合变化，考察持仓损益、资金和契约承受力。</p><p>可以同时假设价差扩大、成交量减半，不必给情景强加精确概率。</p><h3>想一想</h3><p>一百次交易等于一百次独立判断吗？</p><details class=\"card\"><summary>对照推理过程</summary><p>若全部依赖同一个因子信号，独立广度会小得多。假设信息系数0.05、独立广度100，简化信息比率为0.5；广度只有16时降为0.2。</p></details><details class=\"card\"><summary>回忆上一节 · 历史模拟</summary><p>将过去观察到的联合风险冲击作用于当前持仓后重估。它保留样本内的共同变化，但无法凭空产生历史窗口从未出现的制度切换。</p></details><div class=\"muted small\">所属知识点 · 风险度量：VaR 及其他</div>",
   "checks": [
    "U52-CP-08"
   ]
  },
  {
   "id": "U52-L09",
   "title": "信息比率",
   "minutes": 5,
   "html": "<div class=\"def\"><b>information ratio</b><br>The information ratio uses active risk.</div><p>平均主动收益除以跟踪误差，衡量每单位主动风险获得的补偿。</p><p>更换基准会同时改变分子与分母，比较经理应保持口径一致。</p><h3>动手算 · 教学模拟</h3><p>年化主动收益3%，年化跟踪误差6%，信息比率多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">(3) ÷ 6 ≈ 0.5 倍</div></details><div class=\"muted small\">所属知识点 · 主动管理基本定律</div>",
   "checks": [
    "U52-CP-09"
   ]
  },
  {
   "id": "U52-L10",
   "title": "信息系数",
   "minutes": 5,
   "html": "<div class=\"def\"><b>information coefficient</b><br>The information coefficient measures forecasting skill.</div><p>预测信号与后续实际表现的相关程度。</p><p>简化主动管理定律用它乘独立判断次数的平方根估计信息比率，相关交易不能当成独立次数。</p><h3>模拟案例 · 形成判断</h3><details class=\"card\"><summary>回看前面的推演</summary><p>两只基金持仓无重合，但规模因子载荷分别为0.8和1.2。假设该因子突跌10%，其他因子和残差为零。</p><p>线性模型给出的因子损失分别为8%与12%。等权合并后依然有约10%损失，股票数量并未消除共同暴露。</p><p>若历史模拟窗口没有这一冲击，分位数估计可能低估压力。另列不同跌幅、流动性和赎回强度的联合情景。</p></details><p>将收益分成因子贡献和无法解释的残差，检验信号相关系数和独立判断次数。共同因子驱动的交易不可重复计作独立机会。</p><h3>回到开场问题</h3><p>两只量化组合持股重叠很少，却在同一周大跌。还应在哪个层面检查共同风险？</p><div class=\"tip\">拆解因子载荷并模拟集中去杠杆。</div><p>复盘时排除两种误读：① 只按股票代码去重；② 过去最大损失就是以后损失上限。用本节笔记记录你的判断依据。</p><div class=\"muted small\">所属知识点 · 主动管理基本定律</div>",
   "checks": [
    "U52-CP-10"
   ]
  }
 ],
 "questions": [
  {
   "id": "U52-CP-01",
   "type": "mc",
   "lesson": "U52-L01",
   "kp": "PM-8",
   "diff": 1,
   "stem": "哪一项最能解释 arbitrage pricing theory（套利定价理论）？",
   "options": [
    "承担单位系统因子暴露所要求或历史实现的超额回报",
    "平均主动收益除以跟踪误差，衡量每单位主动风险获得的补偿",
    "在无套利和可充分分散等假设下，用多种共同风险暴露解释预期回报"
   ],
   "answer": 2,
   "explain": "在无套利和可充分分散等假设下，用多种共同风险暴露解释预期回报。模型本身不指定唯一因子清单，需要提供经济依据。",
   "check": true
  },
  {
   "id": "U52-CP-02",
   "type": "mc",
   "lesson": "U52-L02",
   "kp": "PM-8",
   "diff": 1,
   "stem": "哪一项最能解释 factor premium（因子溢价）？",
   "options": [
    "平均主动收益除以跟踪误差，衡量每单位主动风险获得的补偿",
    "在无套利和可充分分散等假设下，用多种共同风险暴露解释预期回报",
    "承担单位系统因子暴露所要求或历史实现的超额回报"
   ],
   "answer": 2,
   "explain": "承担单位系统因子暴露所要求或历史实现的超额回报。价值因子的长期均值为正也可能经历多年负贡献，要区分估计期和预测期。",
   "check": true
  },
  {
   "id": "U52-CP-03",
   "type": "mc",
   "lesson": "U52-L03",
   "kp": "PM-8",
   "diff": 1,
   "stem": "哪一项最能解释 size factor（规模因子）？",
   "options": [
    "预测信号与后续实际表现的相关程度",
    "用小市值与大市值股票组合的相对表现描述规模相关风险",
    "把组合风险分解到资产或因子的份额，取决于权重、波动和相互关系"
   ],
   "answer": 1,
   "explain": "用小市值与大市值股票组合的相对表现描述规模相关风险。两只基金即使股票不同，只要共同偏小盘就可能同时受流动性冲击。",
   "check": true
  },
  {
   "id": "U52-CP-04",
   "type": "mc",
   "lesson": "U52-L04",
   "kp": "PM-8",
   "diff": 1,
   "stem": "哪一项最能解释 risk contribution（风险贡献）？",
   "options": [
    "把组合风险分解到资产或因子的份额，取决于权重、波动和相互关系",
    "平均主动收益除以跟踪误差，衡量每单位主动风险获得的补偿",
    "对损失分布最坏的一段概率质量求平均，连续分布下可理解为超过相应分位数后的平均损失"
   ],
   "answer": 0,
   "explain": "把组合风险分解到资产或因子的份额，取决于权重、波动和相互关系。小仓位若与主要风险高度同向，承担的风险可能超过资金占比。",
   "check": true
  },
  {
   "id": "U52-CP-05",
   "type": "mc",
   "lesson": "U52-L05",
   "kp": "PM-9",
   "diff": 1,
   "stem": "哪一项最能解释 value at risk（风险价值）？",
   "options": [
    "指定期限和置信水平下损失分布的分位数",
    "承担单位系统因子暴露所要求或历史实现的超额回报",
    "在无套利和可充分分散等假设下，用多种共同风险暴露解释预期回报"
   ],
   "answer": 0,
   "explain": "指定期限和置信水平下损失分布的分位数。一天95%口径为100万元，表示模型下约5%的情形可能损失更多，并未说明尾部平均多深。",
   "check": true
  },
  {
   "id": "U52-CP-06",
   "type": "mc",
   "lesson": "U52-L06",
   "kp": "PM-9",
   "diff": 1,
   "stem": "哪一项最能解释 expected shortfall（预期尾部损失）？",
   "options": [
    "对损失分布最坏的一段概率质量求平均，连续分布下可理解为超过相应分位数后的平均损失",
    "承担单位系统因子暴露所要求或历史实现的超额回报",
    "指定极端但有解释力的联合变化，考察持仓损益、资金和契约承受力"
   ],
   "answer": 0,
   "explain": "对损失分布最坏的一段概率质量求平均，连续分布下可理解为超过相应分位数后的平均损失。离散样本需注意分位点并列和权重。",
   "check": true
  },
  {
   "id": "U52-CP-07",
   "type": "mc",
   "lesson": "U52-L07",
   "kp": "PM-9",
   "diff": 1,
   "stem": "哪一项最能解释 historical simulation（历史模拟）？",
   "options": [
    "用小市值与大市值股票组合的相对表现描述规模相关风险",
    "预测信号与后续实际表现的相关程度",
    "将过去观察到的联合风险冲击作用于当前持仓后重估"
   ],
   "answer": 2,
   "explain": "将过去观察到的联合风险冲击作用于当前持仓后重估。它保留样本内的共同变化，但无法凭空产生历史窗口从未出现的制度切换。",
   "check": true
  },
  {
   "id": "U52-CP-08",
   "type": "mc",
   "lesson": "U52-L08",
   "kp": "PM-9",
   "diff": 1,
   "stem": "哪一项最能解释 stress testing（压力测试）？",
   "options": [
    "用小市值与大市值股票组合的相对表现描述规模相关风险",
    "指定极端但有解释力的联合变化，考察持仓损益、资金和契约承受力",
    "预测信号与后续实际表现的相关程度"
   ],
   "answer": 1,
   "explain": "指定极端但有解释力的联合变化，考察持仓损益、资金和契约承受力。可以同时假设价差扩大、成交量减半，不必给情景强加精确概率。",
   "check": true
  },
  {
   "id": "U52-CP-09",
   "type": "mc",
   "lesson": "U52-L09",
   "kp": "PM-16",
   "diff": 1,
   "stem": "哪一项最能解释 information ratio（信息比率）？",
   "options": [
    "平均主动收益除以跟踪误差，衡量每单位主动风险获得的补偿",
    "对损失分布最坏的一段概率质量求平均，连续分布下可理解为超过相应分位数后的平均损失",
    "用小市值与大市值股票组合的相对表现描述规模相关风险"
   ],
   "answer": 0,
   "explain": "平均主动收益除以跟踪误差，衡量每单位主动风险获得的补偿。更换基准会同时改变分子与分母，比较经理应保持口径一致。",
   "check": true
  },
  {
   "id": "U52-CP-10",
   "type": "mc",
   "lesson": "U52-L10",
   "kp": "PM-16",
   "diff": 1,
   "stem": "哪一项最能解释 information coefficient（信息系数）？",
   "options": [
    "将过去观察到的联合风险冲击作用于当前持仓后重估",
    "在无套利和可充分分散等假设下，用多种共同风险暴露解释预期回报",
    "预测信号与后续实际表现的相关程度"
   ],
   "answer": 2,
   "explain": "预测信号与后续实际表现的相关程度。简化主动管理定律用它乘独立判断次数的平方根估计信息比率，相关交易不能当成独立次数。",
   "check": true
  },
  {
   "id": "U52-MC-01",
   "type": "mc",
   "lesson": "U52-L01",
   "kp": "PM-8",
   "diff": 2,
   "stem": "模型本身不指定唯一因子清单，需要提供经济依据。<br>这段话对应哪个概念？",
   "options": [
    "信息比率",
    "风险价值",
    "套利定价理论"
   ],
   "answer": 2,
   "explain": "<b>套利定价理论</b>。模型本身不指定唯一因子清单，需要提供经济依据。<br>套利定价理论：在无套利和可充分分散等假设下，用多种共同风险暴露解释预期回报。<br>风险价值：指定期限和置信水平下损失分布的分位数。<br>信息比率：平均主动收益除以跟踪误差，衡量每单位主动风险获得的补偿。"
  },
  {
   "id": "U52-MC-02",
   "type": "mc",
   "lesson": "U52-L02",
   "kp": "PM-8",
   "diff": 2,
   "stem": "价值因子的长期均值为正也可能经历多年负贡献，要区分估计期和预测期。<br>这段话对应哪个概念？",
   "options": [
    "风险贡献",
    "因子溢价",
    "规模因子"
   ],
   "answer": 1,
   "explain": "<b>因子溢价</b>。价值因子的长期均值为正也可能经历多年负贡献，要区分估计期和预测期。<br>因子溢价：承担单位系统因子暴露所要求或历史实现的超额回报。<br>规模因子：用小市值与大市值股票组合的相对表现描述规模相关风险。<br>风险贡献：把组合风险分解到资产或因子的份额，取决于权重、波动和相互关系。"
  },
  {
   "id": "U52-MC-03",
   "type": "mc",
   "lesson": "U52-L03",
   "kp": "PM-8",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>Both funds loaded on the size factor.</i><br>其中的核心术语指什么？",
   "options": [
    "规模因子",
    "风险价值",
    "风险贡献"
   ],
   "answer": 0,
   "explain": "<b>规模因子</b>。两只基金即使股票不同，只要共同偏小盘就可能同时受流动性冲击。<br>规模因子：用小市值与大市值股票组合的相对表现描述规模相关风险。<br>风险贡献：把组合风险分解到资产或因子的份额，取决于权重、波动和相互关系。<br>风险价值：指定期限和置信水平下损失分布的分位数。"
  },
  {
   "id": "U52-MC-04",
   "type": "mc",
   "lesson": "U52-L04",
   "kp": "PM-8",
   "diff": 2,
   "stem": "小仓位若与主要风险高度同向，承担的风险可能超过资金占比。<br>这段话对应哪个概念？",
   "options": [
    "信息系数",
    "压力测试",
    "风险贡献"
   ],
   "answer": 2,
   "explain": "<b>风险贡献</b>。小仓位若与主要风险高度同向，承担的风险可能超过资金占比。<br>风险贡献：把组合风险分解到资产或因子的份额，取决于权重、波动和相互关系。<br>压力测试：指定极端但有解释力的联合变化，考察持仓损益、资金和契约承受力。<br>信息系数：预测信号与后续实际表现的相关程度。"
  },
  {
   "id": "U52-MC-05",
   "type": "mc",
   "lesson": "U52-L05",
   "kp": "PM-9",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Loss quantile over a specified horizon.",
   "options": [
    "value at risk",
    "risk contribution",
    "size factor"
   ],
   "answer": 0,
   "explain": "<b>风险价值</b>。一天95%口径为100万元，表示模型下约5%的情形可能损失更多，并未说明尾部平均多深。<br>规模因子：用小市值与大市值股票组合的相对表现描述规模相关风险。<br>风险贡献：把组合风险分解到资产或因子的份额，取决于权重、波动和相互关系。<br>风险价值：指定期限和置信水平下损失分布的分位数。"
  },
  {
   "id": "U52-MC-06",
   "type": "mc",
   "lesson": "U52-L06",
   "kp": "PM-9",
   "diff": 2,
   "stem": "离散样本需注意分位点并列和权重。<br>这段话对应哪个概念？",
   "options": [
    "规模因子",
    "预期尾部损失",
    "信息比率"
   ],
   "answer": 1,
   "explain": "<b>预期尾部损失</b>。离散样本需注意分位点并列和权重。<br>规模因子：用小市值与大市值股票组合的相对表现描述规模相关风险。<br>预期尾部损失：对损失分布最坏的一段概率质量求平均，连续分布下可理解为超过相应分位数后的平均损失。<br>信息比率：平均主动收益除以跟踪误差，衡量每单位主动风险获得的补偿。"
  },
  {
   "id": "U52-MC-07",
   "type": "mc",
   "lesson": "U52-L07",
   "kp": "PM-9",
   "diff": 2,
   "stem": "它保留样本内的共同变化，但无法凭空产生历史窗口从未出现的制度切换。<br>这段话对应哪个概念？",
   "options": [
    "历史模拟",
    "信息系数",
    "风险贡献"
   ],
   "answer": 0,
   "explain": "<b>历史模拟</b>。它保留样本内的共同变化，但无法凭空产生历史窗口从未出现的制度切换。<br>风险贡献：把组合风险分解到资产或因子的份额，取决于权重、波动和相互关系。<br>历史模拟：将过去观察到的联合风险冲击作用于当前持仓后重估。<br>信息系数：预测信号与后续实际表现的相关程度。"
  },
  {
   "id": "U52-MC-08",
   "type": "mc",
   "lesson": "U52-L08",
   "kp": "PM-9",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>Stress testing reveals liquidity gaps.</i><br>其中的核心术语指什么？",
   "options": [
    "信息系数",
    "套利定价理论",
    "压力测试"
   ],
   "answer": 2,
   "explain": "<b>压力测试</b>。可以同时假设价差扩大、成交量减半，不必给情景强加精确概率。<br>套利定价理论：在无套利和可充分分散等假设下，用多种共同风险暴露解释预期回报。<br>压力测试：指定极端但有解释力的联合变化，考察持仓损益、资金和契约承受力。<br>信息系数：预测信号与后续实际表现的相关程度。"
  },
  {
   "id": "U52-MC-09",
   "type": "mc",
   "lesson": "U52-L09",
   "kp": "PM-16",
   "diff": 2,
   "stem": "更换基准会同时改变分子与分母，比较经理应保持口径一致。<br>这段话对应哪个概念？",
   "options": [
    "因子溢价",
    "历史模拟",
    "信息比率"
   ],
   "answer": 2,
   "explain": "<b>信息比率</b>。更换基准会同时改变分子与分母，比较经理应保持口径一致。<br>因子溢价：承担单位系统因子暴露所要求或历史实现的超额回报。<br>历史模拟：将过去观察到的联合风险冲击作用于当前持仓后重估。<br>信息比率：平均主动收益除以跟踪误差，衡量每单位主动风险获得的补偿。"
  },
  {
   "id": "U52-MC-10",
   "type": "mc",
   "lesson": "U52-L10",
   "kp": "PM-16",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Correlation of forecasts with realized outcomes.",
   "options": [
    "size factor",
    "information coefficient",
    "information ratio"
   ],
   "answer": 1,
   "explain": "<b>信息系数</b>。简化主动管理定律用它乘独立判断次数的平方根估计信息比率，相关交易不能当成独立次数。<br>规模因子：用小市值与大市值股票组合的相对表现描述规模相关风险。<br>信息比率：平均主动收益除以跟踪误差，衡量每单位主动风险获得的补偿。<br>信息系数：预测信号与后续实际表现的相关程度。"
  },
  {
   "id": "U52-CS-01",
   "type": "mc",
   "lesson": "U52-L10",
   "kp": "PM-16",
   "diff": 3,
   "stem": "对本案例「多因子模型、风险度量与主动管理定律」，最合理的判断是什么？",
   "options": [
    "只按股票代码去重",
    "拆解因子载荷并模拟集中去杠杆",
    "过去最大损失就是以后损失上限"
   ],
   "answer": 1,
   "explain": "拆解因子载荷并模拟集中去杠杆。在无套利和可充分分散等假设下，用多种共同风险暴露解释预期回报。模型本身不指定唯一因子清单，需要提供经济依据。",
   "caseId": "main"
  },
  {
   "id": "U52-CS-02",
   "type": "mc",
   "lesson": "U52-L06",
   "kp": "PM-9",
   "diff": 2,
   "stem": "样本共100天，最大两笔损失分别为20万元和12万元，最坏2%平均损失多少？",
   "options": [
    "22.4万元",
    "16万元",
    "19.2万元"
   ],
   "answer": 1,
   "explain": "((20)+12) ÷ 2 ≈ 16 万元",
   "caseId": "main"
  },
  {
   "id": "U52-NUM-01",
   "kp": "PM-9",
   "type": "num",
   "lesson": "U52-L06",
   "stem": "样本共100天，最大两笔损失分别为30万元和12万元，最坏2%平均损失多少？ 输入数值，保留两位小数。",
   "answer": 21.0,
   "tol": 0.00501,
   "unit": "万元",
   "explain": "((30)+12) ÷ 2 ≈ 21 万元",
   "diff": 2
  },
  {
   "id": "U52-CS-03",
   "type": "mc",
   "lesson": "U52-L09",
   "kp": "PM-16",
   "diff": 2,
   "stem": "年化主动收益3%，年化跟踪误差6%，信息比率多少？",
   "options": [
    "0.5倍",
    "0.6倍",
    "0.7倍"
   ],
   "answer": 0,
   "explain": "(3) ÷ 6 ≈ 0.5 倍",
   "caseId": "main"
  },
  {
   "id": "U52-NUM-02",
   "kp": "PM-16",
   "type": "num",
   "lesson": "U52-L09",
   "stem": "年化主动收益4.8%，年化跟踪误差6%，信息比率多少？ 输入数值，保留两位小数。",
   "answer": 0.8,
   "tol": 0.00501,
   "unit": "倍",
   "explain": "(4.8) ÷ 6 ≈ 0.8 倍",
   "diff": 2
  },
  {
   "id": "U52-OPEN-01",
   "type": "open",
   "kp": "PM-16",
   "lesson": "U52-L10",
   "diff": 3,
   "stem": "两只量化组合持股重叠很少，却在同一周大跌。还应在哪个层面检查共同风险？请用两条证据回应「只按股票代码去重」，并指出还需要哪些数据。",
   "reference": "拆解因子载荷并模拟集中去杠杆。<br>两只基金持仓无重合，但规模因子载荷分别为0.8和1.2。假设该因子突跌10%，其他因子和残差为零。<br>线性模型给出的因子损失分别为8%与12%。等权合并后依然有约10%损失，股票数量并未消除共同暴露。<br>若历史模拟窗口没有这一冲击，分位数估计可能低估压力。另列不同跌幅、流动性和赎回强度的联合情景。<br>将收益分成因子贡献和无法解释的残差，检验信号相关系数和独立判断次数。共同因子驱动的交易不可重复计作独立机会。<br>可交付成果：★ 多因子风险分解 + 三种 VaR + 压力测试"
  }
 ],
 "cards": [
  {
   "id": "U52-C-01",
   "lesson": "U52-L01",
   "front": "模型本身不指定唯一因子清单，需要提供经济依据。<br>这里最相关的概念是什么？",
   "back": "<b>套利定价理论</b> · arbitrage pricing theory /ˈɑɹbɪˌtɹɑʒ ˈpɹaɪsɪŋ ˈθiɝi/<br>在无套利和可充分分散等假设下，用多种共同风险暴露解释预期回报。"
  },
  {
   "id": "U52-C-02",
   "lesson": "U52-L02",
   "front": "价值因子的长期均值为正也可能经历多年负贡献，要区分估计期和预测期。<br>这里最相关的概念是什么？",
   "back": "<b>因子溢价</b> · factor premium /ˈfæktɝ ˈpɹimiəm/<br>承担单位系统因子暴露所要求或历史实现的超额回报。"
  },
  {
   "id": "U52-C-03",
   "lesson": "U52-L03",
   "front": "两只基金即使股票不同，只要共同偏小盘就可能同时受流动性冲击。<br>这里最相关的概念是什么？",
   "back": "<b>规模因子</b> · size factor /ˈsaɪz ˈfæktɝ/<br>用小市值与大市值股票组合的相对表现描述规模相关风险。"
  },
  {
   "id": "U52-C-04",
   "lesson": "U52-L04",
   "front": "小仓位若与主要风险高度同向，承担的风险可能超过资金占比。<br>这里最相关的概念是什么？",
   "back": "<b>风险贡献</b> · risk contribution /ɹɪsk ˌkɑntɹəbˈjuʃən/<br>把组合风险分解到资产或因子的份额，取决于权重、波动和相互关系。"
  },
  {
   "id": "U52-C-05",
   "lesson": "U52-L05",
   "front": "一天95%口径为100万元，表示模型下约5%的情形可能损失更多，并未说明尾部平均多深。<br>这里最相关的概念是什么？",
   "back": "<b>风险价值</b> · value at risk /ˈvælju ˈæt ɹɪsk/<br>指定期限和置信水平下损失分布的分位数。"
  },
  {
   "id": "U52-C-06",
   "lesson": "U52-L06",
   "front": "离散样本需注意分位点并列和权重。<br>这里最相关的概念是什么？",
   "back": "<b>预期尾部损失</b> · expected shortfall /ɪkˈspɛktɪd ˈʃɔɹtˌfɔl/<br>对损失分布最坏的一段概率质量求平均，连续分布下可理解为超过相应分位数后的平均损失。"
  },
  {
   "id": "U52-C-07",
   "lesson": "U52-L07",
   "front": "它保留样本内的共同变化，但无法凭空产生历史窗口从未出现的制度切换。<br>这里最相关的概念是什么？",
   "back": "<b>历史模拟</b> · historical simulation /hɪˈstɔɹɪkəl ˌsɪmjəˈleɪʃən/<br>将过去观察到的联合风险冲击作用于当前持仓后重估。"
  },
  {
   "id": "U52-C-08",
   "lesson": "U52-L08",
   "front": "可以同时假设价差扩大、成交量减半，不必给情景强加精确概率。<br>这里最相关的概念是什么？",
   "back": "<b>压力测试</b> · stress testing /ˈstɹɛs ˈtɛstɪŋ/<br>指定极端但有解释力的联合变化，考察持仓损益、资金和契约承受力。"
  },
  {
   "id": "U52-C-09",
   "lesson": "U52-L09",
   "front": "更换基准会同时改变分子与分母，比较经理应保持口径一致。<br>这里最相关的概念是什么？",
   "back": "<b>信息比率</b> · information ratio /ˌɪnfɝˈmeɪʃən ˈɹeɪʃiˌoʊ/<br>平均主动收益除以跟踪误差，衡量每单位主动风险获得的补偿。"
  },
  {
   "id": "U52-C-10",
   "lesson": "U52-L10",
   "front": "简化主动管理定律用它乘独立判断次数的平方根估计信息比率，相关交易不能当成独立次数。<br>这里最相关的概念是什么？",
   "back": "<b>信息系数</b> · information coefficient /ˌɪnfɝˈmeɪʃən ˌkoʊəˈfɪʃənt/<br>预测信号与后续实际表现的相关程度。"
  }
 ],
 "terms": [
  {
   "id": "T-U52-01",
   "kp": "PM-8",
   "lesson": "U52-L01",
   "zh": "套利定价理论",
   "en": "arbitrage pricing theory",
   "ipa": "/ˈɑɹbɪˌtɹɑʒ ˈpɹaɪsɪŋ ˈθiɝi/",
   "def_zh": "在无套利和可充分分散等假设下，用多种共同风险暴露解释预期回报。模型本身不指定唯一因子清单，需要提供经济依据。",
   "def_en": "Model relating expected returns to common risk exposures.",
   "ex": "Arbitrage pricing theory allows several risk factors."
  },
  {
   "id": "T-U52-02",
   "kp": "PM-8",
   "lesson": "U52-L02",
   "zh": "因子溢价",
   "en": "factor premium",
   "ipa": "/ˈfæktɝ ˈpɹimiəm/",
   "def_zh": "承担单位系统因子暴露所要求或历史实现的超额回报。价值因子的长期均值为正也可能经历多年负贡献，要区分估计期和预测期。",
   "def_en": "Compensation per unit of factor exposure.",
   "ex": "The factor premium varied across decades."
  },
  {
   "id": "T-U52-03",
   "kp": "PM-8",
   "lesson": "U52-L03",
   "zh": "规模因子",
   "en": "size factor",
   "ipa": "/ˈsaɪz ˈfæktɝ/",
   "def_zh": "用小市值与大市值股票组合的相对表现描述规模相关风险。两只基金即使股票不同，只要共同偏小盘就可能同时受流动性冲击。",
   "def_en": "Relative performance of small versus large stocks.",
   "ex": "Both funds loaded on the size factor."
  },
  {
   "id": "T-U52-04",
   "kp": "PM-8",
   "lesson": "U52-L04",
   "zh": "风险贡献",
   "en": "risk contribution",
   "ipa": "/ɹɪsk ˌkɑntɹəbˈjuʃən/",
   "def_zh": "把组合风险分解到资产或因子的份额，取决于权重、波动和相互关系。小仓位若与主要风险高度同向，承担的风险可能超过资金占比。",
   "def_en": "Portion of portfolio risk attributed to a component.",
   "ex": "Correlation affects risk contribution."
  },
  {
   "id": "T-U52-05",
   "kp": "PM-9",
   "lesson": "U52-L05",
   "zh": "风险价值",
   "en": "value at risk",
   "ipa": "/ˈvælju ˈæt ɹɪsk/",
   "def_zh": "指定期限和置信水平下损失分布的分位数。一天95%口径为100万元，表示模型下约5%的情形可能损失更多，并未说明尾部平均多深。",
   "def_en": "Loss quantile over a specified horizon.",
   "ex": "Value at risk is a quantile."
  },
  {
   "id": "T-U52-06",
   "kp": "PM-9",
   "lesson": "U52-L06",
   "zh": "预期尾部损失",
   "en": "expected shortfall",
   "ipa": "/ɪkˈspɛktɪd ˈʃɔɹtˌfɔl/",
   "def_zh": "对损失分布最坏的一段概率质量求平均，连续分布下可理解为超过相应分位数后的平均损失。离散样本需注意分位点并列和权重。",
   "def_en": "Average loss within the worst probability tail.",
   "ex": "Expected shortfall describes the loss tail."
  },
  {
   "id": "T-U52-07",
   "kp": "PM-9",
   "lesson": "U52-L07",
   "zh": "历史模拟",
   "en": "historical simulation",
   "ipa": "/hɪˈstɔɹɪkəl ˌsɪmjəˈleɪʃən/",
   "def_zh": "将过去观察到的联合风险冲击作用于当前持仓后重估。它保留样本内的共同变化，但无法凭空产生历史窗口从未出现的制度切换。",
   "def_en": "Revaluation under observed past shocks.",
   "ex": "Historical simulation replays observed shocks."
  },
  {
   "id": "T-U52-08",
   "kp": "PM-9",
   "lesson": "U52-L08",
   "zh": "压力测试",
   "en": "stress testing",
   "ipa": "/ˈstɹɛs ˈtɛstɪŋ/",
   "def_zh": "指定极端但有解释力的联合变化，考察持仓损益、资金和契约承受力。可以同时假设价差扩大、成交量减半，不必给情景强加精确概率。",
   "def_en": "Assessment under severe specified conditions.",
   "ex": "Stress testing reveals liquidity gaps."
  },
  {
   "id": "T-U52-09",
   "kp": "PM-16",
   "lesson": "U52-L09",
   "zh": "信息比率",
   "en": "information ratio",
   "ipa": "/ˌɪnfɝˈmeɪʃən ˈɹeɪʃiˌoʊ/",
   "def_zh": "平均主动收益除以跟踪误差，衡量每单位主动风险获得的补偿。更换基准会同时改变分子与分母，比较经理应保持口径一致。",
   "def_en": "Active return per unit of tracking error.",
   "ex": "The information ratio uses active risk."
  },
  {
   "id": "T-U52-10",
   "kp": "PM-16",
   "lesson": "U52-L10",
   "zh": "信息系数",
   "en": "information coefficient",
   "ipa": "/ˌɪnfɝˈmeɪʃən ˌkoʊəˈfɪʃənt/",
   "def_zh": "预测信号与后续实际表现的相关程度。简化主动管理定律用它乘独立判断次数的平方根估计信息比率，相关交易不能当成独立次数。",
   "def_en": "Correlation of forecasts with realized outcomes.",
   "ex": "The information coefficient measures forecasting skill."
  }
 ],
 "cases": {
  "main": "两只量化组合持股重叠很少，却在同一周大跌。还应在哪个层面检查共同风险？<br>以下为教学模拟，按各题独立给定的数据作答。"
 },
 "summary": "<h1>多因子模型、风险度量与主动管理定律</h1><p>两只量化组合持股重叠很少，却在同一周大跌。还应在哪个层面检查共同风险？</p><div class=\"tip\">拆解因子载荷并模拟集中去杠杆。</div><p><b>套利定价理论</b>　在无套利和可充分分散等假设下，用多种共同风险暴露解释预期回报。</p><p><b>因子溢价</b>　承担单位系统因子暴露所要求或历史实现的超额回报。</p><p><b>规模因子</b>　用小市值与大市值股票组合的相对表现描述规模相关风险。</p><p><b>风险贡献</b>　把组合风险分解到资产或因子的份额，取决于权重、波动和相互关系。</p><p><b>风险价值</b>　指定期限和置信水平下损失分布的分位数。</p><p><b>预期尾部损失</b>　对损失分布最坏的一段概率质量求平均，连续分布下可理解为超过相应分位数后的平均损失。</p><p><b>历史模拟</b>　将过去观察到的联合风险冲击作用于当前持仓后重估。</p><p><b>压力测试</b>　指定极端但有解释力的联合变化，考察持仓损益、资金和契约承受力。</p><p><b>信息比率</b>　平均主动收益除以跟踪误差，衡量每单位主动风险获得的补偿。</p><p><b>信息系数</b>　预测信号与后续实际表现的相关程度。</p><p>样本共100天，最大两笔损失分别为20万元和12万元，最坏2%平均损失多少？</p><div class=\"formula\">((20)+12) ÷ 2 ≈ 16 万元</div><p>年化主动收益3%，年化跟踪误差6%，信息比率多少？</p><div class=\"formula\">(3) ÷ 6 ≈ 0.5 倍</div><h3>案例复盘 · 教学模拟</h3><p>两只基金持仓无重合，但规模因子载荷分别为0.8和1.2。假设该因子突跌10%，其他因子和残差为零。</p><p>线性模型给出的因子损失分别为8%与12%。等权合并后依然有约10%损失，股票数量并未消除共同暴露。</p><p>若历史模拟窗口没有这一冲击，分位数估计可能低估压力。另列不同跌幅、流动性和赎回强度的联合情景。</p><p>将收益分成因子贡献和无法解释的残差，检验信号相关系数和独立判断次数。共同因子驱动的交易不可重复计作独立机会。</p>",
 "weekend": {
  "minutes": 90,
  "html": "<h3>★ 多因子风险分解 + 三种 VaR + 压力测试</h3><p>先用以下模拟数据做两个独立的单元测试，再接入真实材料。公式中 x 代表题目变化的参数，** 表示乘方。</p><p>样本共100天，最大两笔损失分别为20万元和12万元，最坏2%平均损失多少？</p><pre>(x+12)/2</pre><p>((20)+12) ÷ 2 ≈ 16 万元</p><details><summary>样本共100天，最大两笔损失分别为30万元和12万元，最坏2%平均损失多少？</summary>((30)+12) ÷ 2 ≈ 21 万元</details><p>年化主动收益3%，年化跟踪误差6%，信息比率多少？</p><pre>x/6</pre><p>(3) ÷ 6 ≈ 0.5 倍</p><details><summary>年化主动收益4.8%，年化跟踪误差6%，信息比率多少？</summary>(4.8) ÷ 6 ≈ 0.8 倍</details><h3>研究记录</h3><p>两只量化组合持股重叠很少，却在同一周大跌。还应在哪个层面检查共同风险？</p><p>列出原始数据、观察日期、计量单位和缺失项。改变一个假设，比较结论。将计算与解释分开保存，记录哪条证据会使你改变判断。</p>"
 },
 "sources": [
  [
   "Measuring and Managing Market Risk",
   "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/measuring-managing-market-risk"
  ]
 ],
 "refs": "链接供案例背景或方法延伸阅读。练习数据均为模拟，未代表实际成交或投资建议。"
};
