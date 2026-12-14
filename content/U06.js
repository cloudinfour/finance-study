(window.FIN = window.FIN || {units:{}}).units.U06 = {
 "id": "U06",
 "title": "CAPM 与贝塔",
 "subtitle": "CAPM & Beta",
 "tagline": "案例推演与计算练习",
 "opening": "市场下跌2%，一家企业跌5%。能凭这一天把它的贝塔写成2.5吗？",
 "points": [
  "PM-3"
 ],
 "lessons": [
  {
   "id": "U06-L01",
   "title": "系统性风险",
   "minutes": 4,
   "html": "<div class=\"def\"><b>systematic risk</b><br>Systematic risk survives broad diversification.</div><div class=\"hook\"><p>市场下跌2%，一家企业跌5%。能凭这一天把它的贝塔写成2.5吗？</p></div><p>共同影响众多资产且难靠增加持仓数量消除的风险。</p><p>市场整体融资成本上升时，持股分散的组合也可能普遍承压。</p><div class=\"muted small\">所属知识点 · CAPM 与贝塔</div>",
   "checks": [
    "U06-CP-01"
   ]
  },
  {
   "id": "U06-L02",
   "title": "特有风险",
   "minutes": 4,
   "html": "<div class=\"def\"><b>specific risk</b><br>A factory closure creates specific risk.</div><p>来自单家公司或个别项目的冲击。</p><p>某工厂停产但同行订单增加时，跨公司持有可以抵消部分损失，市场指数未必同步下降。</p><h3>模拟案例 · 阅读数据</h3><p>三个月的市场超额收益为−2%、0、2%，股票超额收益为−2%、1%、4%。</p><details class=\"card\"><summary>回忆上一节 · 系统性风险</summary><p>共同影响众多资产且难靠增加持仓数量消除的风险。市场整体融资成本上升时，持股分散的组合也可能普遍承压。</p></details><div class=\"muted small\">所属知识点 · CAPM 与贝塔</div>",
   "checks": [
    "U06-CP-02"
   ]
  },
  {
   "id": "U06-L03",
   "title": "市场组合",
   "minutes": 4,
   "html": "<div class=\"def\"><b>market portfolio</b><br>An index approximates the market portfolio.</div><p>理论上按市值持有所有风险资产的组合。</p><p>实际用宽基指数代替时会遗漏未上市资产，换一个指数可能改变估出的敏感度。</p><h3>想一想</h3><p>总风险如何分出市场成分？</p><details class=\"card\"><summary>对照推理过程</summary><p>若市场模型残差与市场正交，资产方差可拆成贝塔平方乘市场方差，再加残差方差。贝塔低的资产也可能因为残差很大而剧烈波动。</p></details><details class=\"card\"><summary>回忆上一节 · 特有风险</summary><p>来自单家公司或个别项目的冲击。某工厂停产但同行订单增加时，跨公司持有可以抵消部分损失，市场指数未必同步下降。</p></details><div class=\"muted small\">所属知识点 · CAPM 与贝塔</div>",
   "checks": [
    "U06-CP-03"
   ]
  },
  {
   "id": "U06-L04",
   "title": "贝塔",
   "minutes": 4,
   "html": "<div class=\"def\"><b>beta</b><br>Beta measures sensitivity to the market.</div><p>资产与市场收益协方差除以市场方差，表示拟合直线的斜率。</p><p>数值1.5表示市场多涨1个百分点时拟合收益多约1.5个百分点，单日实际结果还受其他冲击影响。</p><details class=\"card\"><summary>回忆上一节 · 市场组合</summary><p>理论上按市值持有所有风险资产的组合。实际用宽基指数代替时会遗漏未上市资产，换一个指数可能改变估出的敏感度。</p></details><div class=\"muted small\">所属知识点 · CAPM 与贝塔</div>",
   "checks": [
    "U06-CP-04"
   ]
  },
  {
   "id": "U06-L05",
   "title": "超额收益",
   "minutes": 4,
   "html": "<div class=\"def\"><b>excess return</b><br>The excess return depends on the benchmark.</div><p>资产收益扣除指定基准后的差额，报告必须说明减去的对象。</p><p>市场模型中通常减同期无风险收益，主动管理中也常比较业绩基准。</p><h3>模拟案例 · 拆解问题</h3><details class=\"card\"><summary>回看前面的推演</summary><p>三个月的市场超额收益为−2%、0、2%，股票超额收益为−2%、1%、4%。</p></details><p>市场均值为零，股票均值为1%。把每项偏差相乘再求和，得到12个平方百分点。</p><details class=\"card\"><summary>回忆上一节 · 贝塔</summary><p>资产与市场收益协方差除以市场方差，表示拟合直线的斜率。数值1.5表示市场多涨1个百分点时拟合收益多约1.5个百分点，单日实际结果还受其他冲击影响。</p></details><div class=\"muted small\">所属知识点 · CAPM 与贝塔</div>",
   "checks": [
    "U06-CP-05"
   ]
  },
  {
   "id": "U06-L06",
   "title": "资本资产定价模型",
   "minutes": 5,
   "html": "<div class=\"def\"><b>capital asset pricing model</b><br>The capital asset pricing model prices market exposure.</div><p>在简化均衡假设下，要求回报等于无风险利率加贝塔乘市场风险溢价。</p><p>若贝塔为零，模型给出无风险利率，但资产仍可能有特有风险。</p><h3>想一想</h3><p>截距如何检查？</p><details class=\"card\"><summary>对照推理过程</summary><p>先把个股与市场收益都减去同期无风险利率。个股平均超额收益减去斜率乘市场平均超额收益，就是带截距回归的截距。</p></details><h3>动手算 · 教学模拟</h3><p>无风险利率2%，市场预期收益8%，贝塔1.5。按单因子均衡模型要求回报多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">2+6 × (1.5) ≈ 11 %</div></details><div class=\"muted small\">所属知识点 · CAPM 与贝塔</div>",
   "checks": [
    "U06-CP-06"
   ]
  },
  {
   "id": "U06-L07",
   "title": "证券市场线",
   "minutes": 4,
   "html": "<div class=\"def\"><b>security market line</b><br>The security market line slopes upward with a positive premium.</div><p>横轴为贝塔、纵轴为要求收益率的定价关系。</p><p>点落在线上方时，先检查预测误差和基准选择，再判断是否有异常补偿。</p><h3>模拟案例 · 验证假设</h3><details class=\"card\"><summary>回看前面的推演</summary><p>三个月的市场超额收益为−2%、0、2%，股票超额收益为−2%、1%、4%。</p><p>市场均值为零，股票均值为1%。把每项偏差相乘再求和，得到12个平方百分点。</p></details><p>市场离差平方和为8，因此斜率为1.5、截距为1个百分点。若市场下月跌2%，拟合值为−2%而非−3%。</p><details class=\"card\"><summary>回忆上一节 · 资本资产定价模型</summary><p>在简化均衡假设下，要求回报等于无风险利率加贝塔乘市场风险溢价。若贝塔为零，模型给出无风险利率，但资产仍可能有特有风险。</p></details><div class=\"muted small\">所属知识点 · CAPM 与贝塔</div>",
   "checks": [
    "U06-CP-07"
   ]
  },
  {
   "id": "U06-L08",
   "title": "夏普比率",
   "minutes": 5,
   "html": "<div class=\"def\"><b>Sharpe ratio</b><br>The Sharpe ratio penalizes total volatility.</div><p>平均超额收益除以超额收益的标准差，衡量每单位总波动的补偿。</p><p>比较两只基金前统一收益频率、年化方式及无风险利率。</p><h3>想一想</h3><p>两位经理应当用哪个比率比较？</p><details class=\"card\"><summary>对照推理过程</summary><p>若组合是投资人的全部风险资产，总波动更有解释力。若只评价已经分散的市场暴露，可同时观察单位贝塔补偿和风险调整后的截距。</p></details><h3>动手算 · 教学模拟</h3><p>年均超额收益6%，年化波动12%。夏普比率是多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">(6) ÷ 12 ≈ 0.5 倍</div></details><div class=\"muted small\">所属知识点 · CAPM 与贝塔</div>",
   "checks": [
    "U06-CP-08"
   ]
  },
  {
   "id": "U06-L09",
   "title": "特雷诺比率",
   "minutes": 4,
   "html": "<div class=\"def\"><b>Treynor ratio</b><br>The Treynor ratio uses beta.</div><p>平均超额收益除以市场贝塔，适合关注已分散组合的市场风险补偿。</p><p>贝塔接近零时结果会异常放大，负贝塔时也不宜机械排名。</p><details class=\"card\"><summary>回忆上一节 · 夏普比率</summary><p>平均超额收益除以超额收益的标准差，衡量每单位总波动的补偿。比较两只基金前统一收益频率、年化方式及无风险利率。</p></details><div class=\"muted small\">所属知识点 · CAPM 与贝塔</div>",
   "checks": [
    "U06-CP-09"
   ]
  },
  {
   "id": "U06-L10",
   "title": "詹森阿尔法",
   "minutes": 5,
   "html": "<div class=\"def\"><b>Jensen alpha</b><br>Jensen alpha depends on the selected model.</div><p>实际超额收益扣除贝塔能解释的部分，常用超额收益回归截距估计。</p><p>正截距也可能来自遗漏的风格暴露，需检查置信区间和费用。</p><h3>模拟案例 · 形成判断</h3><details class=\"card\"><summary>回看前面的推演</summary><p>三个月的市场超额收益为−2%、0、2%，股票超额收益为−2%、1%、4%。</p><p>市场均值为零，股票均值为1%。把每项偏差相乘再求和，得到12个平方百分点。</p><p>市场离差平方和为8，因此斜率为1.5、截距为1个百分点。若市场下月跌2%，拟合值为−2%而非−3%。</p></details><p>真实样本不会完美落在直线上。按相同频率加入更多时期，比较换基准和删除极端日后的系数变化。</p><h3>回到开场问题</h3><p>市场下跌2%，一家企业跌5%。能凭这一天把它的贝塔写成2.5吗？</p><div class=\"tip\">用多期同频数据估计斜率并检查残差。</div><p>复盘时排除两种误读：① 一天的涨跌比就是稳定贝塔；② 只要市值大贝塔必等于1。用本节笔记记录你的判断依据。</p><div class=\"muted small\">所属知识点 · CAPM 与贝塔</div>",
   "checks": [
    "U06-CP-10"
   ]
  }
 ],
 "questions": [
  {
   "id": "U06-CP-01",
   "type": "mc",
   "lesson": "U06-L01",
   "kp": "PM-3",
   "diff": 1,
   "stem": "哪一项最能解释 systematic risk（系统性风险）？",
   "options": [
    "共同影响众多资产且难靠增加持仓数量消除的风险",
    "来自单家公司或个别项目的冲击",
    "横轴为贝塔、纵轴为要求收益率的定价关系"
   ],
   "answer": 0,
   "explain": "共同影响众多资产且难靠增加持仓数量消除的风险。市场整体融资成本上升时，持股分散的组合也可能普遍承压。",
   "check": true
  },
  {
   "id": "U06-CP-02",
   "type": "mc",
   "lesson": "U06-L02",
   "kp": "PM-3",
   "diff": 1,
   "stem": "哪一项最能解释 specific risk（特有风险）？",
   "options": [
    "资产收益扣除指定基准后的差额，报告必须说明减去的对象",
    "来自单家公司或个别项目的冲击",
    "平均超额收益除以超额收益的标准差，衡量每单位总波动的补偿"
   ],
   "answer": 1,
   "explain": "来自单家公司或个别项目的冲击。某工厂停产但同行订单增加时，跨公司持有可以抵消部分损失，市场指数未必同步下降。",
   "check": true
  },
  {
   "id": "U06-CP-03",
   "type": "mc",
   "lesson": "U06-L03",
   "kp": "PM-3",
   "diff": 1,
   "stem": "哪一项最能解释 market portfolio（市场组合）？",
   "options": [
    "资产收益扣除指定基准后的差额，报告必须说明减去的对象",
    "理论上按市值持有所有风险资产的组合",
    "在简化均衡假设下，要求回报等于无风险利率加贝塔乘市场风险溢价"
   ],
   "answer": 1,
   "explain": "理论上按市值持有所有风险资产的组合。实际用宽基指数代替时会遗漏未上市资产，换一个指数可能改变估出的敏感度。",
   "check": true
  },
  {
   "id": "U06-CP-04",
   "type": "mc",
   "lesson": "U06-L04",
   "kp": "PM-3",
   "diff": 1,
   "stem": "哪一项最能解释 beta（贝塔）？",
   "options": [
    "横轴为贝塔、纵轴为要求收益率的定价关系",
    "平均超额收益除以超额收益的标准差，衡量每单位总波动的补偿",
    "资产与市场收益协方差除以市场方差，表示拟合直线的斜率"
   ],
   "answer": 2,
   "explain": "资产与市场收益协方差除以市场方差，表示拟合直线的斜率。数值1.5表示市场多涨1个百分点时拟合收益多约1.5个百分点，单日实际结果还受其他冲击影响。",
   "check": true
  },
  {
   "id": "U06-CP-05",
   "type": "mc",
   "lesson": "U06-L05",
   "kp": "PM-3",
   "diff": 1,
   "stem": "哪一项最能解释 excess return（超额收益）？",
   "options": [
    "在简化均衡假设下，要求回报等于无风险利率加贝塔乘市场风险溢价",
    "资产收益扣除指定基准后的差额，报告必须说明减去的对象",
    "平均超额收益除以超额收益的标准差，衡量每单位总波动的补偿"
   ],
   "answer": 1,
   "explain": "资产收益扣除指定基准后的差额，报告必须说明减去的对象。市场模型中通常减同期无风险收益，主动管理中也常比较业绩基准。",
   "check": true
  },
  {
   "id": "U06-CP-06",
   "type": "mc",
   "lesson": "U06-L06",
   "kp": "PM-3",
   "diff": 1,
   "stem": "哪一项最能解释 capital asset pricing model（资本资产定价模型）？",
   "options": [
    "资产与市场收益协方差除以市场方差，表示拟合直线的斜率",
    "资产收益扣除指定基准后的差额，报告必须说明减去的对象",
    "在简化均衡假设下，要求回报等于无风险利率加贝塔乘市场风险溢价"
   ],
   "answer": 2,
   "explain": "在简化均衡假设下，要求回报等于无风险利率加贝塔乘市场风险溢价。若贝塔为零，模型给出无风险利率，但资产仍可能有特有风险。",
   "check": true
  },
  {
   "id": "U06-CP-07",
   "type": "mc",
   "lesson": "U06-L07",
   "kp": "PM-3",
   "diff": 1,
   "stem": "哪一项最能解释 security market line（证券市场线）？",
   "options": [
    "在简化均衡假设下，要求回报等于无风险利率加贝塔乘市场风险溢价",
    "横轴为贝塔、纵轴为要求收益率的定价关系",
    "资产与市场收益协方差除以市场方差，表示拟合直线的斜率"
   ],
   "answer": 1,
   "explain": "横轴为贝塔、纵轴为要求收益率的定价关系。点落在线上方时，先检查预测误差和基准选择，再判断是否有异常补偿。",
   "check": true
  },
  {
   "id": "U06-CP-08",
   "type": "mc",
   "lesson": "U06-L08",
   "kp": "PM-3",
   "diff": 1,
   "stem": "哪一项最能解释 Sharpe ratio（夏普比率）？",
   "options": [
    "平均超额收益除以超额收益的标准差，衡量每单位总波动的补偿",
    "实际超额收益扣除贝塔能解释的部分，常用超额收益回归截距估计",
    "共同影响众多资产且难靠增加持仓数量消除的风险"
   ],
   "answer": 0,
   "explain": "平均超额收益除以超额收益的标准差，衡量每单位总波动的补偿。比较两只基金前统一收益频率、年化方式及无风险利率。",
   "check": true
  },
  {
   "id": "U06-CP-09",
   "type": "mc",
   "lesson": "U06-L09",
   "kp": "PM-3",
   "diff": 1,
   "stem": "哪一项最能解释 Treynor ratio（特雷诺比率）？",
   "options": [
    "平均超额收益除以市场贝塔，适合关注已分散组合的市场风险补偿",
    "横轴为贝塔、纵轴为要求收益率的定价关系",
    "资产与市场收益协方差除以市场方差，表示拟合直线的斜率"
   ],
   "answer": 0,
   "explain": "平均超额收益除以市场贝塔，适合关注已分散组合的市场风险补偿。贝塔接近零时结果会异常放大，负贝塔时也不宜机械排名。",
   "check": true
  },
  {
   "id": "U06-CP-10",
   "type": "mc",
   "lesson": "U06-L10",
   "kp": "PM-3",
   "diff": 1,
   "stem": "哪一项最能解释 Jensen alpha（詹森阿尔法）？",
   "options": [
    "来自单家公司或个别项目的冲击",
    "实际超额收益扣除贝塔能解释的部分，常用超额收益回归截距估计",
    "平均超额收益除以市场贝塔，适合关注已分散组合的市场风险补偿"
   ],
   "answer": 1,
   "explain": "实际超额收益扣除贝塔能解释的部分，常用超额收益回归截距估计。正截距也可能来自遗漏的风格暴露，需检查置信区间和费用。",
   "check": true
  },
  {
   "id": "U06-MC-01",
   "type": "mc",
   "lesson": "U06-L01",
   "kp": "PM-3",
   "diff": 2,
   "stem": "市场整体融资成本上升时，持股分散的组合也可能普遍承压。<br>这段话对应哪个概念？",
   "options": [
    "系统性风险",
    "资本资产定价模型",
    "市场组合"
   ],
   "answer": 0,
   "explain": "<b>系统性风险</b>。市场整体融资成本上升时，持股分散的组合也可能普遍承压。<br>系统性风险：共同影响众多资产且难靠增加持仓数量消除的风险。<br>市场组合：理论上按市值持有所有风险资产的组合。<br>资本资产定价模型：在简化均衡假设下，要求回报等于无风险利率加贝塔乘市场风险溢价。"
  },
  {
   "id": "U06-MC-02",
   "type": "mc",
   "lesson": "U06-L02",
   "kp": "PM-3",
   "diff": 2,
   "stem": "某工厂停产但同行订单增加时，跨公司持有可以抵消部分损失，市场指数未必同步下降。<br>这段话对应哪个概念？",
   "options": [
    "特有风险",
    "夏普比率",
    "特雷诺比率"
   ],
   "answer": 0,
   "explain": "<b>特有风险</b>。某工厂停产但同行订单增加时，跨公司持有可以抵消部分损失，市场指数未必同步下降。<br>特有风险：来自单家公司或个别项目的冲击。<br>夏普比率：平均超额收益除以超额收益的标准差，衡量每单位总波动的补偿。<br>特雷诺比率：平均超额收益除以市场贝塔，适合关注已分散组合的市场风险补偿。"
  },
  {
   "id": "U06-MC-03",
   "type": "mc",
   "lesson": "U06-L03",
   "kp": "PM-3",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>An index approximates the market portfolio.</i><br>其中的核心术语指什么？",
   "options": [
    "超额收益",
    "市场组合",
    "系统性风险"
   ],
   "answer": 1,
   "explain": "<b>市场组合</b>。实际用宽基指数代替时会遗漏未上市资产，换一个指数可能改变估出的敏感度。<br>系统性风险：共同影响众多资产且难靠增加持仓数量消除的风险。<br>市场组合：理论上按市值持有所有风险资产的组合。<br>超额收益：资产收益扣除指定基准后的差额，报告必须说明减去的对象。"
  },
  {
   "id": "U06-MC-04",
   "type": "mc",
   "lesson": "U06-L04",
   "kp": "PM-3",
   "diff": 2,
   "stem": "数值1.5表示市场多涨1个百分点时拟合收益多约1.5个百分点，单日实际结果还受其他冲击影响。<br>这段话对应哪个概念？",
   "options": [
    "系统性风险",
    "贝塔",
    "证券市场线"
   ],
   "answer": 1,
   "explain": "<b>贝塔</b>。数值1.5表示市场多涨1个百分点时拟合收益多约1.5个百分点，单日实际结果还受其他冲击影响。<br>系统性风险：共同影响众多资产且难靠增加持仓数量消除的风险。<br>贝塔：资产与市场收益协方差除以市场方差，表示拟合直线的斜率。<br>证券市场线：横轴为贝塔、纵轴为要求收益率的定价关系。"
  },
  {
   "id": "U06-MC-05",
   "type": "mc",
   "lesson": "U06-L05",
   "kp": "PM-3",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Return above a specified reference.",
   "options": [
    "security market line",
    "excess return",
    "Sharpe ratio"
   ],
   "answer": 1,
   "explain": "<b>超额收益</b>。市场模型中通常减同期无风险收益，主动管理中也常比较业绩基准。<br>超额收益：资产收益扣除指定基准后的差额，报告必须说明减去的对象。<br>证券市场线：横轴为贝塔、纵轴为要求收益率的定价关系。<br>夏普比率：平均超额收益除以超额收益的标准差，衡量每单位总波动的补偿。"
  },
  {
   "id": "U06-MC-06",
   "type": "mc",
   "lesson": "U06-L06",
   "kp": "PM-3",
   "diff": 2,
   "stem": "若贝塔为零，模型给出无风险利率，但资产仍可能有特有风险。<br>这段话对应哪个概念？",
   "options": [
    "资本资产定价模型",
    "超额收益",
    "市场组合"
   ],
   "answer": 0,
   "explain": "<b>资本资产定价模型</b>。若贝塔为零，模型给出无风险利率，但资产仍可能有特有风险。<br>市场组合：理论上按市值持有所有风险资产的组合。<br>超额收益：资产收益扣除指定基准后的差额，报告必须说明减去的对象。<br>资本资产定价模型：在简化均衡假设下，要求回报等于无风险利率加贝塔乘市场风险溢价。"
  },
  {
   "id": "U06-MC-07",
   "type": "mc",
   "lesson": "U06-L07",
   "kp": "PM-3",
   "diff": 2,
   "stem": "点落在线上方时，先检查预测误差和基准选择，再判断是否有异常补偿。<br>这段话对应哪个概念？",
   "options": [
    "市场组合",
    "系统性风险",
    "证券市场线"
   ],
   "answer": 2,
   "explain": "<b>证券市场线</b>。点落在线上方时，先检查预测误差和基准选择，再判断是否有异常补偿。<br>系统性风险：共同影响众多资产且难靠增加持仓数量消除的风险。<br>市场组合：理论上按市值持有所有风险资产的组合。<br>证券市场线：横轴为贝塔、纵轴为要求收益率的定价关系。"
  },
  {
   "id": "U06-MC-08",
   "type": "mc",
   "lesson": "U06-L08",
   "kp": "PM-3",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>The Sharpe ratio penalizes total volatility.</i><br>其中的核心术语指什么？",
   "options": [
    "特有风险",
    "夏普比率",
    "特雷诺比率"
   ],
   "answer": 1,
   "explain": "<b>夏普比率</b>。比较两只基金前统一收益频率、年化方式及无风险利率。<br>特有风险：来自单家公司或个别项目的冲击。<br>夏普比率：平均超额收益除以超额收益的标准差，衡量每单位总波动的补偿。<br>特雷诺比率：平均超额收益除以市场贝塔，适合关注已分散组合的市场风险补偿。"
  },
  {
   "id": "U06-MC-09",
   "type": "mc",
   "lesson": "U06-L09",
   "kp": "PM-3",
   "diff": 2,
   "stem": "贝塔接近零时结果会异常放大，负贝塔时也不宜机械排名。<br>这段话对应哪个概念？",
   "options": [
    "詹森阿尔法",
    "夏普比率",
    "特雷诺比率"
   ],
   "answer": 2,
   "explain": "<b>特雷诺比率</b>。贝塔接近零时结果会异常放大，负贝塔时也不宜机械排名。<br>夏普比率：平均超额收益除以超额收益的标准差，衡量每单位总波动的补偿。<br>特雷诺比率：平均超额收益除以市场贝塔，适合关注已分散组合的市场风险补偿。<br>詹森阿尔法：实际超额收益扣除贝塔能解释的部分，常用超额收益回归截距估计。"
  },
  {
   "id": "U06-MC-10",
   "type": "mc",
   "lesson": "U06-L10",
   "kp": "PM-3",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Abnormal return relative to the market model.",
   "options": [
    "Jensen alpha",
    "security market line",
    "Treynor ratio"
   ],
   "answer": 0,
   "explain": "<b>詹森阿尔法</b>。正截距也可能来自遗漏的风格暴露，需检查置信区间和费用。<br>证券市场线：横轴为贝塔、纵轴为要求收益率的定价关系。<br>特雷诺比率：平均超额收益除以市场贝塔，适合关注已分散组合的市场风险补偿。<br>詹森阿尔法：实际超额收益扣除贝塔能解释的部分，常用超额收益回归截距估计。"
  },
  {
   "id": "U06-CS-01",
   "type": "mc",
   "lesson": "U06-L10",
   "kp": "PM-3",
   "diff": 3,
   "stem": "对本案例「CAPM 与贝塔」，最合理的判断是什么？",
   "options": [
    "一天的涨跌比就是稳定贝塔",
    "只要市值大贝塔必等于1",
    "用多期同频数据估计斜率并检查残差"
   ],
   "answer": 2,
   "explain": "用多期同频数据估计斜率并检查残差。共同影响众多资产且难靠增加持仓数量消除的风险。市场整体融资成本上升时，持股分散的组合也可能普遍承压。",
   "caseId": "main"
  },
  {
   "id": "U06-CS-02",
   "type": "mc",
   "lesson": "U06-L06",
   "kp": "PM-3",
   "diff": 2,
   "stem": "无风险利率2%，市场预期收益8%，贝塔1.5。按单因子均衡模型要求回报多少？",
   "options": [
    "15.4%",
    "13.2%",
    "11%"
   ],
   "answer": 2,
   "explain": "2+6 × (1.5) ≈ 11 %",
   "caseId": "main"
  },
  {
   "id": "U06-NUM-01",
   "kp": "PM-3",
   "type": "num",
   "lesson": "U06-L06",
   "stem": "无风险利率2%，市场预期收益8%，贝塔0.5。按单因子均衡模型要求回报多少？ 输入数值，保留两位小数。",
   "answer": 5.0,
   "tol": 0.00501,
   "unit": "%",
   "explain": "2+6 × (0.5) ≈ 5 %",
   "diff": 2
  },
  {
   "id": "U06-CS-03",
   "type": "mc",
   "lesson": "U06-L08",
   "kp": "PM-3",
   "diff": 2,
   "stem": "年均超额收益6%，年化波动12%。夏普比率是多少？",
   "options": [
    "0.5倍",
    "0.6倍",
    "0.4倍"
   ],
   "answer": 0,
   "explain": "(6) ÷ 12 ≈ 0.5 倍",
   "caseId": "main"
  },
  {
   "id": "U06-NUM-02",
   "kp": "PM-3",
   "type": "num",
   "lesson": "U06-L08",
   "stem": "年均超额收益9%，年化波动12%。夏普比率是多少？ 输入数值，保留两位小数。",
   "answer": 0.75,
   "tol": 0.00501,
   "unit": "倍",
   "explain": "(9) ÷ 12 ≈ 0.75 倍",
   "diff": 2
  },
  {
   "id": "U06-OPEN-01",
   "type": "open",
   "kp": "PM-3",
   "lesson": "U06-L10",
   "diff": 3,
   "stem": "市场下跌2%，一家企业跌5%。能凭这一天把它的贝塔写成2.5吗？请用两条证据回应「一天的涨跌比就是稳定贝塔」，并指出还需要哪些数据。",
   "reference": "用多期同频数据估计斜率并检查残差。<br>三个月的市场超额收益为−2%、0、2%，股票超额收益为−2%、1%、4%。<br>市场均值为零，股票均值为1%。把每项偏差相乘再求和，得到12个平方百分点。<br>市场离差平方和为8，因此斜率为1.5、截距为1个百分点。若市场下月跌2%，拟合值为−2%而非−3%。<br>真实样本不会完美落在直线上。按相同频率加入更多时期，比较换基准和删除极端日后的系数变化。<br>可交付成果：★ 用 OLS 估计贝塔与 α，计算夏普/特雷诺/詹森 α"
  }
 ],
 "cards": [
  {
   "id": "U06-C-01",
   "lesson": "U06-L01",
   "front": "市场整体融资成本上升时，持股分散的组合也可能普遍承压。<br>这里最相关的概念是什么？",
   "back": "<b>系统性风险</b> · systematic risk /ˌsɪstəˈmætɪk ɹɪsk/<br>共同影响众多资产且难靠增加持仓数量消除的风险。"
  },
  {
   "id": "U06-C-02",
   "lesson": "U06-L02",
   "front": "某工厂停产但同行订单增加时，跨公司持有可以抵消部分损失，市场指数未必同步下降。<br>这里最相关的概念是什么？",
   "back": "<b>特有风险</b> · specific risk /spəˈsɪfɪk ɹɪsk/<br>来自单家公司或个别项目的冲击。"
  },
  {
   "id": "U06-C-03",
   "lesson": "U06-L03",
   "front": "实际用宽基指数代替时会遗漏未上市资产，换一个指数可能改变估出的敏感度。<br>这里最相关的概念是什么？",
   "back": "<b>市场组合</b> · market portfolio /ˈmɑɹkɪt pɔɹtˈfoʊliˌoʊ/<br>理论上按市值持有所有风险资产的组合。"
  },
  {
   "id": "U06-C-04",
   "lesson": "U06-L04",
   "front": "数值1.5表示市场多涨1个百分点时拟合收益多约1.5个百分点，单日实际结果还受其他冲击影响。<br>这里最相关的概念是什么？",
   "back": "<b>贝塔</b> · beta /ˈbeɪtə/<br>资产与市场收益协方差除以市场方差，表示拟合直线的斜率。"
  },
  {
   "id": "U06-C-05",
   "lesson": "U06-L05",
   "front": "市场模型中通常减同期无风险收益，主动管理中也常比较业绩基准。<br>这里最相关的概念是什么？",
   "back": "<b>超额收益</b> · excess return /ˈɛkˌsɛs ɹɪˈtɝn/<br>资产收益扣除指定基准后的差额，报告必须说明减去的对象。"
  },
  {
   "id": "U06-C-06",
   "lesson": "U06-L06",
   "front": "若贝塔为零，模型给出无风险利率，但资产仍可能有特有风险。<br>这里最相关的概念是什么？",
   "back": "<b>资本资产定价模型</b> · capital asset pricing model /ˈkæpətəl ˈæsɛt ˈpɹaɪsɪŋ ˈmɑdəl/<br>在简化均衡假设下，要求回报等于无风险利率加贝塔乘市场风险溢价。"
  },
  {
   "id": "U06-C-07",
   "lesson": "U06-L07",
   "front": "点落在线上方时，先检查预测误差和基准选择，再判断是否有异常补偿。<br>这里最相关的概念是什么？",
   "back": "<b>证券市场线</b> · security market line /sɪkˈjʊɹəti ˈmɑɹkɪt ˈlaɪn/<br>横轴为贝塔、纵轴为要求收益率的定价关系。"
  },
  {
   "id": "U06-C-08",
   "lesson": "U06-L08",
   "front": "比较两只基金前统一收益频率、年化方式及无风险利率。<br>这里最相关的概念是什么？",
   "back": "<b>夏普比率</b> · Sharpe ratio /ˈʃɑɹp ˈɹeɪʃiˌoʊ/<br>平均超额收益除以超额收益的标准差，衡量每单位总波动的补偿。"
  },
  {
   "id": "U06-C-09",
   "lesson": "U06-L09",
   "front": "贝塔接近零时结果会异常放大，负贝塔时也不宜机械排名。<br>这里最相关的概念是什么？",
   "back": "<b>特雷诺比率</b> · Treynor ratio /ˈtɹeɪnɚ ˈɹeɪʃiˌoʊ/<br>平均超额收益除以市场贝塔，适合关注已分散组合的市场风险补偿。"
  },
  {
   "id": "U06-C-10",
   "lesson": "U06-L10",
   "front": "正截距也可能来自遗漏的风格暴露，需检查置信区间和费用。<br>这里最相关的概念是什么？",
   "back": "<b>詹森阿尔法</b> · Jensen alpha /ˈdʒɛnsən ˈælfə/<br>实际超额收益扣除贝塔能解释的部分，常用超额收益回归截距估计。"
  }
 ],
 "terms": [
  {
   "id": "T-U06-01",
   "kp": "PM-3",
   "lesson": "U06-L01",
   "zh": "系统性风险",
   "en": "systematic risk",
   "ipa": "/ˌsɪstəˈmætɪk ɹɪsk/",
   "def_zh": "共同影响众多资产且难靠增加持仓数量消除的风险。市场整体融资成本上升时，持股分散的组合也可能普遍承压。",
   "def_en": "Risk shared across the market.",
   "ex": "Systematic risk survives broad diversification."
  },
  {
   "id": "T-U06-02",
   "kp": "PM-3",
   "lesson": "U06-L02",
   "zh": "特有风险",
   "en": "specific risk",
   "ipa": "/spəˈsɪfɪk ɹɪsk/",
   "def_zh": "来自单家公司或个别项目的冲击。某工厂停产但同行订单增加时，跨公司持有可以抵消部分损失，市场指数未必同步下降。",
   "def_en": "Risk unique to particular holdings.",
   "ex": "A factory closure creates specific risk."
  },
  {
   "id": "T-U06-03",
   "kp": "PM-3",
   "lesson": "U06-L03",
   "zh": "市场组合",
   "en": "market portfolio",
   "ipa": "/ˈmɑɹkɪt pɔɹtˈfoʊliˌoʊ/",
   "def_zh": "理论上按市值持有所有风险资产的组合。实际用宽基指数代替时会遗漏未上市资产，换一个指数可能改变估出的敏感度。",
   "def_en": "Value weighted collection of risky assets.",
   "ex": "An index approximates the market portfolio."
  },
  {
   "id": "T-U06-04",
   "kp": "PM-3",
   "lesson": "U06-L04",
   "zh": "贝塔",
   "en": "beta",
   "ipa": "/ˈbeɪtə/",
   "def_zh": "资产与市场收益协方差除以市场方差，表示拟合直线的斜率。数值1.5表示市场多涨1个百分点时拟合收益多约1.5个百分点，单日实际结果还受其他冲击影响。",
   "def_en": "Sensitivity to market returns.",
   "ex": "Beta measures sensitivity to the market."
  },
  {
   "id": "T-U06-05",
   "kp": "PM-3",
   "lesson": "U06-L05",
   "zh": "超额收益",
   "en": "excess return",
   "ipa": "/ˈɛkˌsɛs ɹɪˈtɝn/",
   "def_zh": "资产收益扣除指定基准后的差额，报告必须说明减去的对象。市场模型中通常减同期无风险收益，主动管理中也常比较业绩基准。",
   "def_en": "Return above a specified reference.",
   "ex": "The excess return depends on the benchmark."
  },
  {
   "id": "T-U06-06",
   "kp": "PM-3",
   "lesson": "U06-L06",
   "zh": "资本资产定价模型",
   "en": "capital asset pricing model",
   "ipa": "/ˈkæpətəl ˈæsɛt ˈpɹaɪsɪŋ ˈmɑdəl/",
   "def_zh": "在简化均衡假设下，要求回报等于无风险利率加贝塔乘市场风险溢价。若贝塔为零，模型给出无风险利率，但资产仍可能有特有风险。",
   "def_en": "Equilibrium model linking required returns to beta.",
   "ex": "The capital asset pricing model prices market exposure."
  },
  {
   "id": "T-U06-07",
   "kp": "PM-3",
   "lesson": "U06-L07",
   "zh": "证券市场线",
   "en": "security market line",
   "ipa": "/sɪkˈjʊɹəti ˈmɑɹkɪt ˈlaɪn/",
   "def_zh": "横轴为贝塔、纵轴为要求收益率的定价关系。点落在线上方时，先检查预测误差和基准选择，再判断是否有异常补偿。",
   "def_en": "Relation between beta and required return.",
   "ex": "The security market line slopes upward with a positive premium."
  },
  {
   "id": "T-U06-08",
   "kp": "PM-3",
   "lesson": "U06-L08",
   "zh": "夏普比率",
   "en": "Sharpe ratio",
   "ipa": "/ˈʃɑɹp ˈɹeɪʃiˌoʊ/",
   "def_zh": "平均超额收益除以超额收益的标准差，衡量每单位总波动的补偿。比较两只基金前统一收益频率、年化方式及无风险利率。",
   "def_en": "Excess return per unit of volatility.",
   "ex": "The Sharpe ratio penalizes total volatility."
  },
  {
   "id": "T-U06-09",
   "kp": "PM-3",
   "lesson": "U06-L09",
   "zh": "特雷诺比率",
   "en": "Treynor ratio",
   "ipa": "/ˈtɹeɪnɚ ˈɹeɪʃiˌoʊ/",
   "def_zh": "平均超额收益除以市场贝塔，适合关注已分散组合的市场风险补偿。贝塔接近零时结果会异常放大，负贝塔时也不宜机械排名。",
   "def_en": "Excess return per unit of beta.",
   "ex": "The Treynor ratio uses beta."
  },
  {
   "id": "T-U06-10",
   "kp": "PM-3",
   "lesson": "U06-L10",
   "zh": "詹森阿尔法",
   "en": "Jensen alpha",
   "ipa": "/ˈdʒɛnsən ˈælfə/",
   "def_zh": "实际超额收益扣除贝塔能解释的部分，常用超额收益回归截距估计。正截距也可能来自遗漏的风格暴露，需检查置信区间和费用。",
   "def_en": "Abnormal return relative to the market model.",
   "ex": "Jensen alpha depends on the selected model."
  }
 ],
 "cases": {
  "main": "市场下跌2%，一家企业跌5%。能凭这一天把它的贝塔写成2.5吗？<br>以下为教学模拟，按各题独立给定的数据作答。"
 },
 "summary": "<h1>CAPM 与贝塔</h1><p>市场下跌2%，一家企业跌5%。能凭这一天把它的贝塔写成2.5吗？</p><div class=\"tip\">用多期同频数据估计斜率并检查残差。</div><p><b>系统性风险</b>　共同影响众多资产且难靠增加持仓数量消除的风险。</p><p><b>特有风险</b>　来自单家公司或个别项目的冲击。</p><p><b>市场组合</b>　理论上按市值持有所有风险资产的组合。</p><p><b>贝塔</b>　资产与市场收益协方差除以市场方差，表示拟合直线的斜率。</p><p><b>超额收益</b>　资产收益扣除指定基准后的差额，报告必须说明减去的对象。</p><p><b>资本资产定价模型</b>　在简化均衡假设下，要求回报等于无风险利率加贝塔乘市场风险溢价。</p><p><b>证券市场线</b>　横轴为贝塔、纵轴为要求收益率的定价关系。</p><p><b>夏普比率</b>　平均超额收益除以超额收益的标准差，衡量每单位总波动的补偿。</p><p><b>特雷诺比率</b>　平均超额收益除以市场贝塔，适合关注已分散组合的市场风险补偿。</p><p><b>詹森阿尔法</b>　实际超额收益扣除贝塔能解释的部分，常用超额收益回归截距估计。</p><p>无风险利率2%，市场预期收益8%，贝塔1.5。按单因子均衡模型要求回报多少？</p><div class=\"formula\">2+6 × (1.5) ≈ 11 %</div><p>年均超额收益6%，年化波动12%。夏普比率是多少？</p><div class=\"formula\">(6) ÷ 12 ≈ 0.5 倍</div><h3>案例复盘 · 教学模拟</h3><p>三个月的市场超额收益为−2%、0、2%，股票超额收益为−2%、1%、4%。</p><p>市场均值为零，股票均值为1%。把每项偏差相乘再求和，得到12个平方百分点。</p><p>市场离差平方和为8，因此斜率为1.5、截距为1个百分点。若市场下月跌2%，拟合值为−2%而非−3%。</p><p>真实样本不会完美落在直线上。按相同频率加入更多时期，比较换基准和删除极端日后的系数变化。</p>",
 "weekend": {
  "minutes": 90,
  "html": "<h3>★ 用 OLS 估计贝塔与 α，计算夏普/特雷诺/詹森 α</h3><p>先用以下模拟数据做两个独立的单元测试，再接入真实材料。公式中 x 代表题目变化的参数，** 表示乘方。</p><p>无风险利率2%，市场预期收益8%，贝塔1.5。按单因子均衡模型要求回报多少？</p><pre>2+6*x</pre><p>2+6 × (1.5) ≈ 11 %</p><details><summary>无风险利率2%，市场预期收益8%，贝塔0.5。按单因子均衡模型要求回报多少？</summary>2+6 × (0.5) ≈ 5 %</details><p>年均超额收益6%，年化波动12%。夏普比率是多少？</p><pre>x/12</pre><p>(6) ÷ 12 ≈ 0.5 倍</p><details><summary>年均超额收益9%，年化波动12%。夏普比率是多少？</summary>(9) ÷ 12 ≈ 0.75 倍</details><h3>研究记录</h3><p>市场下跌2%，一家企业跌5%。能凭这一天把它的贝塔写成2.5吗？</p><p>列出原始数据、观察日期、计量单位和缺失项。改变一个假设，比较结论。将计算与解释分开保存，记录哪条证据会使你改变判断。</p>"
 },
 "sources": [
  [
   "Portfolio Risk and Return: Part II",
   "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/portfolio-risk-return-part-2"
  ]
 ],
 "refs": "链接供案例背景或方法延伸阅读。练习数据均为模拟，未代表实际成交或投资建议。"
};
