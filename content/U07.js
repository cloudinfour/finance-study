(window.FIN = window.FIN || {units:{}}).units.U07 = {
 "id": "U07",
 "title": "数据工具实操 + 实验一启动",
 "subtitle": "Data Tools in Practice · Experiment 1: Historical Backtesting",
 "tagline": "案例推演与计算练习",
 "opening": "从2007年高点开始定投沪深300，是否一定跑赢一次投入？先用一条价格先跌后涨的短路径做实验。",
 "points": [
  "QM-10",
  "EX-1"
 ],
 "lessons": [
  {
   "id": "U07-L01",
   "title": "复权价",
   "minutes": 4,
   "html": "<div class=\"def\"><b>adjusted price</b><br>The adjusted price accounts for the split.</div><div class=\"hook\"><p>从2007年高点开始定投沪深300，是否一定跑赢一次投入？先用一条价格先跌后涨的短路径做实验。</p></div><p>为消除拆股分红等事件造成的机械跳动而调整的历史价格。</p><p>拆股后单价减半但份额翻倍，用原价计算会虚构一半损失。</p><div class=\"muted small\">所属知识点 · 数据工具实操</div>",
   "checks": [
    "U07-CP-01"
   ]
  },
  {
   "id": "U07-L02",
   "title": "全收益指数",
   "minutes": 4,
   "html": "<div class=\"def\"><b>total return index</b><br>The total return index reinvests dividends.</div><p>假设分配按规定再投资后追踪财富变化的序列。</p><p>与价格指数比较时要检查股息税口径，已含股息就别再加一次。</p><h3>模拟案例 · 阅读数据</h3><p>模拟指数三期价格为10、5、8元。起点有300元，闲置资金无息，不计费用，允许零股。</p><details class=\"card\"><summary>回忆上一节 · 复权价</summary><p>为消除拆股分红等事件造成的机械跳动而调整的历史价格。拆股后单价减半但份额翻倍，用原价计算会虚构一半损失。</p></details><div class=\"muted small\">所属知识点 · 数据工具实操</div>",
   "checks": [
    "U07-CP-02"
   ]
  },
  {
   "id": "U07-L03",
   "title": "缺失值",
   "minutes": 4,
   "html": "<div class=\"def\"><b>missing value</b><br>A missing value needs a reason.</div><p>应有记录却没有有效数值的观察点。</p><p>先查停牌、休市或接口错误；盲目向前填充会制造零收益并压低估计波动。</p><h3>想一想</h3><p>如何搭建不会提前知道未来的表格？</p><details class=\"card\"><summary>对照推理过程</summary><p>每行保留日期、可用时间、复权价格、现金、份额与费用。先用昨日持仓计算当日变动，再按预先规定的可成交时间处理新增资金。</p></details><details class=\"card\"><summary>回忆上一节 · 全收益指数</summary><p>假设分配按规定再投资后追踪财富变化的序列。与价格指数比较时要检查股息税口径，已含股息就别再加一次。</p></details><div class=\"muted small\">所属知识点 · 数据工具实操</div>",
   "checks": [
    "U07-CP-03"
   ]
  },
  {
   "id": "U07-L04",
   "title": "回撤",
   "minutes": 5,
   "html": "<div class=\"def\"><b>drawdown</b><br>The drawdown ended at a new high.</div><p>从此前最高净值到当前净值的相对跌幅。</p><p>路径100、120、90、110中，最深处相对120损失25%，即使末值高于起点也经历过回撤。</p><h3>动手算 · 教学模拟</h3><p>净值峰值120，随后降至90，回撤幅度按正数报多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">(1-(90) ÷ 120) × 100 ≈ 25 %</div></details><div class=\"muted small\">所属知识点 · 数据工具实操</div>",
   "checks": [
    "U07-CP-04"
   ]
  },
  {
   "id": "U07-L05",
   "title": "相关矩阵",
   "minutes": 4,
   "html": "<div class=\"def\"><b>correlation matrix</b><br>The correlation matrix uses aligned dates.</div><p>所有资产两两相关系数组成的对称表。</p><p>先按共同交易日对齐收益；用不同时间段拼接可能得到无法用于组合优化的矩阵。</p><h3>模拟案例 · 拆解问题</h3><details class=\"card\"><summary>回看前面的推演</summary><p>模拟指数三期价格为10、5、8元。起点有300元，闲置资金无息，不计费用，允许零股。</p></details><p>方案甲起点一次买入30份。方案乙每期投入100元，共取得10+20+12.5份。</p><details class=\"card\"><summary>回忆上一节 · 回撤</summary><p>从此前最高净值到当前净值的相对跌幅。路径100、120、90、110中，最深处相对120损失25%，即使末值高于起点也经历过回撤。</p></details><div class=\"muted small\">所属知识点 · 数据工具实操</div>",
   "checks": [
    "U07-CP-05"
   ]
  },
  {
   "id": "U07-L06",
   "title": "历史回测",
   "minutes": 4,
   "html": "<div class=\"def\"><b>backtest</b><br>The backtest includes trading costs.</div><p>假装回到每个决策日，只用当时已知的信息执行规则。</p><p>把信号日期、成交价格和成本分别记录，避免用收盘后才知道的信号按当天收盘价成交。</p><h3>想一想</h3><p>如何复算累计回报和回撤？</p><details class=\"card\"><summary>对照推理过程</summary><p>从首日净值1开始连乘每日增长倍数，同时维护历史最高净值。当天净值除以历史最高值再减一得到带负号的回撤，取最小值报告最深跌幅。</p></details><details class=\"card\"><summary>回忆上一节 · 相关矩阵</summary><p>所有资产两两相关系数组成的对称表。先按共同交易日对齐收益；用不同时间段拼接可能得到无法用于组合优化的矩阵。</p></details><div class=\"muted small\">所属知识点 · 实验一：历史回测</div>",
   "checks": [
    "U07-CP-06"
   ]
  },
  {
   "id": "U07-L07",
   "title": "定额投资",
   "minutes": 5,
   "html": "<div class=\"def\"><b>dollar cost averaging</b><br>Dollar cost averaging changes the purchase schedule.</div><p>按固定时间间隔投入相同金额，价格低时买到更多份额。</p><p>每次投100元，价格10元和5元时共买30份，平均成本约6.67元，仍可能亏损。</p><h3>模拟案例 · 验证假设</h3><details class=\"card\"><summary>回看前面的推演</summary><p>模拟指数三期价格为10、5、8元。起点有300元，闲置资金无息，不计费用，允许零股。</p><p>方案甲起点一次买入30份。方案乙每期投入100元，共取得10+20+12.5份。</p></details><p>终点甲为240元，乙为340元。若价格改成10、15、20元，甲为600元，乙约433.33元。</p><h3>动手算 · 教学模拟</h3><p>两次各投100元，价格先10元再5元，平均每份成本多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">200 ÷ (10+100 ÷ (5)) ≈ 6.6667 元</div></details><div class=\"muted small\">所属知识点 · 实验一：历史回测</div>",
   "checks": [
    "U07-CP-07"
   ]
  },
  {
   "id": "U07-L08",
   "title": "一次性投入",
   "minutes": 4,
   "html": "<div class=\"def\"><b>lump sum</b><br>A lump sum enters at the start.</div><p>在起始日把可用预算一次配置完毕。</p><p>若比较分批投入，应把尚未投入的现金及利息计入另一方案，避免漏掉资金占用。</p><h3>想一想</h3><p>如何检验分散和再平衡？</p><details class=\"card\"><summary>对照推理过程</summary><p>使用相同区间分别跑单一指数、初始六四后不调整、定期恢复六四三条曲线。统一费用与入金口径，比较最深回撤、波动和换手。</p></details><details class=\"card\"><summary>回忆上一节 · 定额投资</summary><p>按固定时间间隔投入相同金额，价格低时买到更多份额。每次投100元，价格10元和5元时共买30份，平均成本约6.67元，仍可能亏损。</p></details><div class=\"muted small\">所属知识点 · 实验一：历史回测</div>",
   "checks": [
    "U07-CP-08"
   ]
  },
  {
   "id": "U07-L09",
   "title": "再平衡",
   "minutes": 4,
   "html": "<div class=\"def\"><b>rebalancing</b><br>Rebalancing restores target weights.</div><p>在固定日期或偏离阈值后调整持仓，使权重回到目标。</p><p>股债从六四变为七三时，先计算调整金额，再扣除交易成本。</p><details class=\"card\"><summary>回忆上一节 · 一次性投入</summary><p>在起始日把可用预算一次配置完毕。若比较分批投入，应把尚未投入的现金及利息计入另一方案，避免漏掉资金占用。</p></details><div class=\"muted small\">所属知识点 · 实验一：历史回测</div>",
   "checks": [
    "U07-CP-09"
   ]
  },
  {
   "id": "U07-L10",
   "title": "幸存者偏差",
   "minutes": 5,
   "html": "<div class=\"def\"><b>survivorship bias</b><br>Survivorship bias can inflate performance.</div><p>只观察今天仍存续的对象，遗漏已退市或清盘的历史成员。</p><p>用今日成分股倒推十年前的组合，会让当时无法预知的存活信息进入结果。</p><h3>模拟案例 · 形成判断</h3><details class=\"card\"><summary>回看前面的推演</summary><p>模拟指数三期价格为10、5、8元。起点有300元，闲置资金无息，不计费用，允许零股。</p><p>方案甲起点一次买入30份。方案乙每期投入100元，共取得10+20+12.5份。</p><p>终点甲为240元，乙为340元。若价格改成10、15、20元，甲为600元，乙约433.33元。</p></details><p>进入历史实验时换成可核验的沪深300全收益序列，记录高点日期、每次投入日、分红和手续费。两条模拟路径不能代替真实历史结论。</p><h3>回到开场问题</h3><p>从2007年高点开始定投沪深300，是否一定跑赢一次投入？先用一条价格先跌后涨的短路径做实验。</p><div class=\"tip\">统一可用资金和终点并计入闲置现金。</div><p>复盘时排除两种误读：① 只比较期末持有份额；② 只保留最终上涨的指数。用本节笔记记录你的判断依据。</p><div class=\"muted small\">所属知识点 · 实验一：历史回测</div>",
   "checks": [
    "U07-CP-10"
   ]
  }
 ],
 "questions": [
  {
   "id": "U07-CP-01",
   "type": "mc",
   "lesson": "U07-L01",
   "kp": "QM-10",
   "diff": 1,
   "stem": "哪一项最能解释 adjusted price（复权价）？",
   "options": [
    "在起始日把可用预算一次配置完毕",
    "只观察今天仍存续的对象，遗漏已退市或清盘的历史成员",
    "为消除拆股分红等事件造成的机械跳动而调整的历史价格"
   ],
   "answer": 2,
   "explain": "为消除拆股分红等事件造成的机械跳动而调整的历史价格。拆股后单价减半但份额翻倍，用原价计算会虚构一半损失。",
   "check": true
  },
  {
   "id": "U07-CP-02",
   "type": "mc",
   "lesson": "U07-L02",
   "kp": "QM-10",
   "diff": 1,
   "stem": "哪一项最能解释 total return index（全收益指数）？",
   "options": [
    "应有记录却没有有效数值的观察点",
    "在起始日把可用预算一次配置完毕",
    "假设分配按规定再投资后追踪财富变化的序列"
   ],
   "answer": 2,
   "explain": "假设分配按规定再投资后追踪财富变化的序列。与价格指数比较时要检查股息税口径，已含股息就别再加一次。",
   "check": true
  },
  {
   "id": "U07-CP-03",
   "type": "mc",
   "lesson": "U07-L03",
   "kp": "QM-10",
   "diff": 1,
   "stem": "哪一项最能解释 missing value（缺失值）？",
   "options": [
    "应有记录却没有有效数值的观察点",
    "所有资产两两相关系数组成的对称表",
    "为消除拆股分红等事件造成的机械跳动而调整的历史价格"
   ],
   "answer": 0,
   "explain": "应有记录却没有有效数值的观察点。先查停牌、休市或接口错误；盲目向前填充会制造零收益并压低估计波动。",
   "check": true
  },
  {
   "id": "U07-CP-04",
   "type": "mc",
   "lesson": "U07-L04",
   "kp": "QM-10",
   "diff": 1,
   "stem": "哪一项最能解释 drawdown（回撤）？",
   "options": [
    "为消除拆股分红等事件造成的机械跳动而调整的历史价格",
    "所有资产两两相关系数组成的对称表",
    "从此前最高净值到当前净值的相对跌幅"
   ],
   "answer": 2,
   "explain": "从此前最高净值到当前净值的相对跌幅。路径100、120、90、110中，最深处相对120损失25%，即使末值高于起点也经历过回撤。",
   "check": true
  },
  {
   "id": "U07-CP-05",
   "type": "mc",
   "lesson": "U07-L05",
   "kp": "QM-10",
   "diff": 1,
   "stem": "哪一项最能解释 correlation matrix（相关矩阵）？",
   "options": [
    "假装回到每个决策日，只用当时已知的信息执行规则",
    "在起始日把可用预算一次配置完毕",
    "所有资产两两相关系数组成的对称表"
   ],
   "answer": 2,
   "explain": "所有资产两两相关系数组成的对称表。先按共同交易日对齐收益；用不同时间段拼接可能得到无法用于组合优化的矩阵。",
   "check": true
  },
  {
   "id": "U07-CP-06",
   "type": "mc",
   "lesson": "U07-L06",
   "kp": "EX-1",
   "diff": 1,
   "stem": "哪一项最能解释 backtest（历史回测）？",
   "options": [
    "所有资产两两相关系数组成的对称表",
    "应有记录却没有有效数值的观察点",
    "假装回到每个决策日，只用当时已知的信息执行规则"
   ],
   "answer": 2,
   "explain": "假装回到每个决策日，只用当时已知的信息执行规则。把信号日期、成交价格和成本分别记录，避免用收盘后才知道的信号按当天收盘价成交。",
   "check": true
  },
  {
   "id": "U07-CP-07",
   "type": "mc",
   "lesson": "U07-L07",
   "kp": "EX-1",
   "diff": 1,
   "stem": "哪一项最能解释 dollar cost averaging（定额投资）？",
   "options": [
    "假装回到每个决策日，只用当时已知的信息执行规则",
    "按固定时间间隔投入相同金额，价格低时买到更多份额",
    "假设分配按规定再投资后追踪财富变化的序列"
   ],
   "answer": 1,
   "explain": "按固定时间间隔投入相同金额，价格低时买到更多份额。每次投100元，价格10元和5元时共买30份，平均成本约6.67元，仍可能亏损。",
   "check": true
  },
  {
   "id": "U07-CP-08",
   "type": "mc",
   "lesson": "U07-L08",
   "kp": "EX-1",
   "diff": 1,
   "stem": "哪一项最能解释 lump sum（一次性投入）？",
   "options": [
    "在起始日把可用预算一次配置完毕",
    "从此前最高净值到当前净值的相对跌幅",
    "为消除拆股分红等事件造成的机械跳动而调整的历史价格"
   ],
   "answer": 0,
   "explain": "在起始日把可用预算一次配置完毕。若比较分批投入，应把尚未投入的现金及利息计入另一方案，避免漏掉资金占用。",
   "check": true
  },
  {
   "id": "U07-CP-09",
   "type": "mc",
   "lesson": "U07-L09",
   "kp": "EX-1",
   "diff": 1,
   "stem": "哪一项最能解释 rebalancing（再平衡）？",
   "options": [
    "在固定日期或偏离阈值后调整持仓，使权重回到目标",
    "假装回到每个决策日，只用当时已知的信息执行规则",
    "在起始日把可用预算一次配置完毕"
   ],
   "answer": 0,
   "explain": "在固定日期或偏离阈值后调整持仓，使权重回到目标。股债从六四变为七三时，先计算调整金额，再扣除交易成本。",
   "check": true
  },
  {
   "id": "U07-CP-10",
   "type": "mc",
   "lesson": "U07-L10",
   "kp": "EX-1",
   "diff": 1,
   "stem": "哪一项最能解释 survivorship bias（幸存者偏差）？",
   "options": [
    "假装回到每个决策日，只用当时已知的信息执行规则",
    "所有资产两两相关系数组成的对称表",
    "只观察今天仍存续的对象，遗漏已退市或清盘的历史成员"
   ],
   "answer": 2,
   "explain": "只观察今天仍存续的对象，遗漏已退市或清盘的历史成员。用今日成分股倒推十年前的组合，会让当时无法预知的存活信息进入结果。",
   "check": true
  },
  {
   "id": "U07-MC-01",
   "type": "mc",
   "lesson": "U07-L01",
   "kp": "QM-10",
   "diff": 2,
   "stem": "拆股后单价减半但份额翻倍，用原价计算会虚构一半损失。<br>这段话对应哪个概念？",
   "options": [
    "复权价",
    "相关矩阵",
    "缺失值"
   ],
   "answer": 0,
   "explain": "<b>复权价</b>。拆股后单价减半但份额翻倍，用原价计算会虚构一半损失。<br>复权价：为消除拆股分红等事件造成的机械跳动而调整的历史价格。<br>缺失值：应有记录却没有有效数值的观察点。<br>相关矩阵：所有资产两两相关系数组成的对称表。"
  },
  {
   "id": "U07-MC-02",
   "type": "mc",
   "lesson": "U07-L02",
   "kp": "QM-10",
   "diff": 2,
   "stem": "与价格指数比较时要检查股息税口径，已含股息就别再加一次。<br>这段话对应哪个概念？",
   "options": [
    "全收益指数",
    "再平衡",
    "幸存者偏差"
   ],
   "answer": 0,
   "explain": "<b>全收益指数</b>。与价格指数比较时要检查股息税口径，已含股息就别再加一次。<br>全收益指数：假设分配按规定再投资后追踪财富变化的序列。<br>再平衡：在固定日期或偏离阈值后调整持仓，使权重回到目标。<br>幸存者偏差：只观察今天仍存续的对象，遗漏已退市或清盘的历史成员。"
  },
  {
   "id": "U07-MC-03",
   "type": "mc",
   "lesson": "U07-L03",
   "kp": "QM-10",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>A missing value needs a reason.</i><br>其中的核心术语指什么？",
   "options": [
    "全收益指数",
    "缺失值",
    "历史回测"
   ],
   "answer": 1,
   "explain": "<b>缺失值</b>。先查停牌、休市或接口错误；盲目向前填充会制造零收益并压低估计波动。<br>全收益指数：假设分配按规定再投资后追踪财富变化的序列。<br>缺失值：应有记录却没有有效数值的观察点。<br>历史回测：假装回到每个决策日，只用当时已知的信息执行规则。"
  },
  {
   "id": "U07-MC-04",
   "type": "mc",
   "lesson": "U07-L04",
   "kp": "QM-10",
   "diff": 2,
   "stem": "路径100、120、90、110中，最深处相对120损失25%，即使末值高于起点也经历过回撤。<br>这段话对应哪个概念？",
   "options": [
    "定额投资",
    "回撤",
    "缺失值"
   ],
   "answer": 1,
   "explain": "<b>回撤</b>。路径100、120、90、110中，最深处相对120损失25%，即使末值高于起点也经历过回撤。<br>缺失值：应有记录却没有有效数值的观察点。<br>回撤：从此前最高净值到当前净值的相对跌幅。<br>定额投资：按固定时间间隔投入相同金额，价格低时买到更多份额。"
  },
  {
   "id": "U07-MC-05",
   "type": "mc",
   "lesson": "U07-L05",
   "kp": "QM-10",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Table of pairwise linear associations.",
   "options": [
    "lump sum",
    "adjusted price",
    "correlation matrix"
   ],
   "answer": 2,
   "explain": "<b>相关矩阵</b>。先按共同交易日对齐收益；用不同时间段拼接可能得到无法用于组合优化的矩阵。<br>复权价：为消除拆股分红等事件造成的机械跳动而调整的历史价格。<br>相关矩阵：所有资产两两相关系数组成的对称表。<br>一次性投入：在起始日把可用预算一次配置完毕。"
  },
  {
   "id": "U07-MC-06",
   "type": "mc",
   "lesson": "U07-L06",
   "kp": "EX-1",
   "diff": 2,
   "stem": "把信号日期、成交价格和成本分别记录，避免用收盘后才知道的信号按当天收盘价成交。<br>这段话对应哪个概念？",
   "options": [
    "历史回测",
    "定额投资",
    "幸存者偏差"
   ],
   "answer": 0,
   "explain": "<b>历史回测</b>。把信号日期、成交价格和成本分别记录，避免用收盘后才知道的信号按当天收盘价成交。<br>历史回测：假装回到每个决策日，只用当时已知的信息执行规则。<br>定额投资：按固定时间间隔投入相同金额，价格低时买到更多份额。<br>幸存者偏差：只观察今天仍存续的对象，遗漏已退市或清盘的历史成员。"
  },
  {
   "id": "U07-MC-07",
   "type": "mc",
   "lesson": "U07-L07",
   "kp": "EX-1",
   "diff": 2,
   "stem": "每次投100元，价格10元和5元时共买30份，平均成本约6.67元，仍可能亏损。<br>这段话对应哪个概念？",
   "options": [
    "定额投资",
    "再平衡",
    "幸存者偏差"
   ],
   "answer": 0,
   "explain": "<b>定额投资</b>。每次投100元，价格10元和5元时共买30份，平均成本约6.67元，仍可能亏损。<br>定额投资：按固定时间间隔投入相同金额，价格低时买到更多份额。<br>再平衡：在固定日期或偏离阈值后调整持仓，使权重回到目标。<br>幸存者偏差：只观察今天仍存续的对象，遗漏已退市或清盘的历史成员。"
  },
  {
   "id": "U07-MC-08",
   "type": "mc",
   "lesson": "U07-L08",
   "kp": "EX-1",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>A lump sum enters at the start.</i><br>其中的核心术语指什么？",
   "options": [
    "相关矩阵",
    "再平衡",
    "一次性投入"
   ],
   "answer": 2,
   "explain": "<b>一次性投入</b>。若比较分批投入，应把尚未投入的现金及利息计入另一方案，避免漏掉资金占用。<br>相关矩阵：所有资产两两相关系数组成的对称表。<br>一次性投入：在起始日把可用预算一次配置完毕。<br>再平衡：在固定日期或偏离阈值后调整持仓，使权重回到目标。"
  },
  {
   "id": "U07-MC-09",
   "type": "mc",
   "lesson": "U07-L09",
   "kp": "EX-1",
   "diff": 2,
   "stem": "股债从六四变为七三时，先计算调整金额，再扣除交易成本。<br>这段话对应哪个概念？",
   "options": [
    "复权价",
    "再平衡",
    "相关矩阵"
   ],
   "answer": 1,
   "explain": "<b>再平衡</b>。股债从六四变为七三时，先计算调整金额，再扣除交易成本。<br>复权价：为消除拆股分红等事件造成的机械跳动而调整的历史价格。<br>相关矩阵：所有资产两两相关系数组成的对称表。<br>再平衡：在固定日期或偏离阈值后调整持仓，使权重回到目标。"
  },
  {
   "id": "U07-MC-10",
   "type": "mc",
   "lesson": "U07-L10",
   "kp": "EX-1",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Distortion from excluding failed investments.",
   "options": [
    "correlation matrix",
    "dollar cost averaging",
    "survivorship bias"
   ],
   "answer": 2,
   "explain": "<b>幸存者偏差</b>。用今日成分股倒推十年前的组合，会让当时无法预知的存活信息进入结果。<br>相关矩阵：所有资产两两相关系数组成的对称表。<br>定额投资：按固定时间间隔投入相同金额，价格低时买到更多份额。<br>幸存者偏差：只观察今天仍存续的对象，遗漏已退市或清盘的历史成员。"
  },
  {
   "id": "U07-CS-01",
   "type": "mc",
   "lesson": "U07-L10",
   "kp": "EX-1",
   "diff": 3,
   "stem": "对本案例「数据工具实操 + 实验一启动」，最合理的判断是什么？",
   "options": [
    "只保留最终上涨的指数",
    "统一可用资金和终点并计入闲置现金",
    "只比较期末持有份额"
   ],
   "answer": 1,
   "explain": "统一可用资金和终点并计入闲置现金。为消除拆股分红等事件造成的机械跳动而调整的历史价格。拆股后单价减半但份额翻倍，用原价计算会虚构一半损失。",
   "caseId": "main"
  },
  {
   "id": "U07-CS-02",
   "type": "mc",
   "lesson": "U07-L04",
   "kp": "QM-10",
   "diff": 2,
   "stem": "净值峰值120，随后降至90，回撤幅度按正数报多少？",
   "options": [
    "20%",
    "30%",
    "25%"
   ],
   "answer": 2,
   "explain": "(1-(90) ÷ 120) × 100 ≈ 25 %",
   "caseId": "main"
  },
  {
   "id": "U07-NUM-01",
   "kp": "QM-10",
   "type": "num",
   "lesson": "U07-L04",
   "stem": "净值峰值120，随后降至96，回撤幅度按正数报多少？ 输入数值，保留两位小数。",
   "answer": 20.0,
   "tol": 0.00501,
   "unit": "%",
   "explain": "(1-(96) ÷ 120) × 100 ≈ 20 %",
   "diff": 2
  },
  {
   "id": "U07-CS-03",
   "type": "mc",
   "lesson": "U07-L07",
   "kp": "EX-1",
   "diff": 2,
   "stem": "两次各投100元，价格先10元再5元，平均每份成本多少？",
   "options": [
    "5.3333元",
    "6.6667元",
    "8元"
   ],
   "answer": 1,
   "explain": "200 ÷ (10+100 ÷ (5)) ≈ 6.6667 元",
   "caseId": "main"
  },
  {
   "id": "U07-NUM-02",
   "kp": "EX-1",
   "type": "num",
   "lesson": "U07-L07",
   "stem": "两次各投100元，价格先10元再20元，平均每份成本多少？ 输入数值，保留两位小数。",
   "answer": 13.333333,
   "tol": 0.00501,
   "unit": "元",
   "explain": "200 ÷ (10+100 ÷ (20)) ≈ 13.3333 元",
   "diff": 2
  },
  {
   "id": "U07-OPEN-01",
   "type": "open",
   "kp": "EX-1",
   "lesson": "U07-L10",
   "diff": 3,
   "stem": "从2007年高点开始定投沪深300，是否一定跑赢一次投入？先用一条价格先跌后涨的短路径做实验。请用两条证据回应「只比较期末持有份额」，并指出还需要哪些数据。",
   "reference": "统一可用资金和终点并计入闲置现金。<br>模拟指数三期价格为10、5、8元。起点有300元，闲置资金无息，不计费用，允许零股。<br>方案甲起点一次买入30份。方案乙每期投入100元，共取得10+20+12.5份。<br>终点甲为240元，乙为340元。若价格改成10、15、20元，甲为600元，乙约433.33元。<br>进入历史实验时换成可核验的沪深300全收益序列，记录高点日期、每次投入日、分红和手续费。两条模拟路径不能代替真实历史结论。<br>可交付成果：★ 回测引擎 v0：数据加载、复权、定投/一次性/再平衡策略、指标报告"
  }
 ],
 "cards": [
  {
   "id": "U07-C-01",
   "lesson": "U07-L01",
   "front": "拆股后单价减半但份额翻倍，用原价计算会虚构一半损失。<br>这里最相关的概念是什么？",
   "back": "<b>复权价</b> · adjusted price /əˈdʒʌstɪd ˈpɹaɪs/<br>为消除拆股分红等事件造成的机械跳动而调整的历史价格。"
  },
  {
   "id": "U07-C-02",
   "lesson": "U07-L02",
   "front": "与价格指数比较时要检查股息税口径，已含股息就别再加一次。<br>这里最相关的概念是什么？",
   "back": "<b>全收益指数</b> · total return index /ˈtoʊtəl ɹɪˈtɝn ˈɪndɛks/<br>假设分配按规定再投资后追踪财富变化的序列。"
  },
  {
   "id": "U07-C-03",
   "lesson": "U07-L03",
   "front": "先查停牌、休市或接口错误；盲目向前填充会制造零收益并压低估计波动。<br>这里最相关的概念是什么？",
   "back": "<b>缺失值</b> · missing value /ˈmɪsɪŋ ˈvælju/<br>应有记录却没有有效数值的观察点。"
  },
  {
   "id": "U07-C-04",
   "lesson": "U07-L04",
   "front": "路径100、120、90、110中，最深处相对120损失25%，即使末值高于起点也经历过回撤。<br>这里最相关的概念是什么？",
   "back": "<b>回撤</b> · drawdown /ˈdɹɔˌdaʊn/<br>从此前最高净值到当前净值的相对跌幅。"
  },
  {
   "id": "U07-C-05",
   "lesson": "U07-L05",
   "front": "先按共同交易日对齐收益；用不同时间段拼接可能得到无法用于组合优化的矩阵。<br>这里最相关的概念是什么？",
   "back": "<b>相关矩阵</b> · correlation matrix /ˌkɔɹəˈleɪʃən ˈmeɪtɹɪks/<br>所有资产两两相关系数组成的对称表。"
  },
  {
   "id": "U07-C-06",
   "lesson": "U07-L06",
   "front": "把信号日期、成交价格和成本分别记录，避免用收盘后才知道的信号按当天收盘价成交。<br>这里最相关的概念是什么？",
   "back": "<b>历史回测</b> · backtest /ˈbækˌtɛst/<br>假装回到每个决策日，只用当时已知的信息执行规则。"
  },
  {
   "id": "U07-C-07",
   "lesson": "U07-L07",
   "front": "每次投100元，价格10元和5元时共买30份，平均成本约6.67元，仍可能亏损。<br>这里最相关的概念是什么？",
   "back": "<b>定额投资</b> · dollar cost averaging /ˈdɑlɝ ˈkɑst ˈævɹɪdʒɪŋ/<br>按固定时间间隔投入相同金额，价格低时买到更多份额。"
  },
  {
   "id": "U07-C-08",
   "lesson": "U07-L08",
   "front": "若比较分批投入，应把尚未投入的现金及利息计入另一方案，避免漏掉资金占用。<br>这里最相关的概念是什么？",
   "back": "<b>一次性投入</b> · lump sum /lʌmp ˈsəm/<br>在起始日把可用预算一次配置完毕。"
  },
  {
   "id": "U07-C-09",
   "lesson": "U07-L09",
   "front": "股债从六四变为七三时，先计算调整金额，再扣除交易成本。<br>这里最相关的概念是什么？",
   "back": "<b>再平衡</b> · rebalancing /ɹiˈbælənsɪŋ/<br>在固定日期或偏离阈值后调整持仓，使权重回到目标。"
  },
  {
   "id": "U07-C-10",
   "lesson": "U07-L10",
   "front": "用今日成分股倒推十年前的组合，会让当时无法预知的存活信息进入结果。<br>这里最相关的概念是什么？",
   "back": "<b>幸存者偏差</b> · survivorship bias /sɚˈvaɪvɚʃɪp ˈbaɪəs/<br>只观察今天仍存续的对象，遗漏已退市或清盘的历史成员。"
  }
 ],
 "terms": [
  {
   "id": "T-U07-01",
   "kp": "QM-10",
   "lesson": "U07-L01",
   "zh": "复权价",
   "en": "adjusted price",
   "ipa": "/əˈdʒʌstɪd ˈpɹaɪs/",
   "def_zh": "为消除拆股分红等事件造成的机械跳动而调整的历史价格。拆股后单价减半但份额翻倍，用原价计算会虚构一半损失。",
   "def_en": "Price corrected for corporate actions.",
   "ex": "The adjusted price accounts for the split."
  },
  {
   "id": "T-U07-02",
   "kp": "QM-10",
   "lesson": "U07-L02",
   "zh": "全收益指数",
   "en": "total return index",
   "ipa": "/ˈtoʊtəl ɹɪˈtɝn ˈɪndɛks/",
   "def_zh": "假设分配按规定再投资后追踪财富变化的序列。与价格指数比较时要检查股息税口径，已含股息就别再加一次。",
   "def_en": "Index incorporating reinvested distributions.",
   "ex": "The total return index reinvests dividends."
  },
  {
   "id": "T-U07-03",
   "kp": "QM-10",
   "lesson": "U07-L03",
   "zh": "缺失值",
   "en": "missing value",
   "ipa": "/ˈmɪsɪŋ ˈvælju/",
   "def_zh": "应有记录却没有有效数值的观察点。先查停牌、休市或接口错误；盲目向前填充会制造零收益并压低估计波动。",
   "def_en": "An unavailable observation.",
   "ex": "A missing value needs a reason."
  },
  {
   "id": "T-U07-04",
   "kp": "QM-10",
   "lesson": "U07-L04",
   "zh": "回撤",
   "en": "drawdown",
   "ipa": "/ˈdɹɔˌdaʊn/",
   "def_zh": "从此前最高净值到当前净值的相对跌幅。路径100、120、90、110中，最深处相对120损失25%，即使末值高于起点也经历过回撤。",
   "def_en": "Decline from a running peak.",
   "ex": "The drawdown ended at a new high."
  },
  {
   "id": "T-U07-05",
   "kp": "QM-10",
   "lesson": "U07-L05",
   "zh": "相关矩阵",
   "en": "correlation matrix",
   "ipa": "/ˌkɔɹəˈleɪʃən ˈmeɪtɹɪks/",
   "def_zh": "所有资产两两相关系数组成的对称表。先按共同交易日对齐收益；用不同时间段拼接可能得到无法用于组合优化的矩阵。",
   "def_en": "Table of pairwise linear associations.",
   "ex": "The correlation matrix uses aligned dates."
  },
  {
   "id": "T-U07-06",
   "kp": "EX-1",
   "lesson": "U07-L06",
   "zh": "历史回测",
   "en": "backtest",
   "ipa": "/ˈbækˌtɛst/",
   "def_zh": "假装回到每个决策日，只用当时已知的信息执行规则。把信号日期、成交价格和成本分别记录，避免用收盘后才知道的信号按当天收盘价成交。",
   "def_en": "Historical simulation of predefined rules.",
   "ex": "The backtest includes trading costs."
  },
  {
   "id": "T-U07-07",
   "kp": "EX-1",
   "lesson": "U07-L07",
   "zh": "定额投资",
   "en": "dollar cost averaging",
   "ipa": "/ˈdɑlɝ ˈkɑst ˈævɹɪdʒɪŋ/",
   "def_zh": "按固定时间间隔投入相同金额，价格低时买到更多份额。每次投100元，价格10元和5元时共买30份，平均成本约6.67元，仍可能亏损。",
   "def_en": "Regular investment of a fixed amount.",
   "ex": "Dollar cost averaging changes the purchase schedule."
  },
  {
   "id": "T-U07-08",
   "kp": "EX-1",
   "lesson": "U07-L08",
   "zh": "一次性投入",
   "en": "lump sum",
   "ipa": "/lʌmp ˈsəm/",
   "def_zh": "在起始日把可用预算一次配置完毕。若比较分批投入，应把尚未投入的现金及利息计入另一方案，避免漏掉资金占用。",
   "def_en": "Single upfront payment.",
   "ex": "A lump sum enters at the start."
  },
  {
   "id": "T-U07-09",
   "kp": "EX-1",
   "lesson": "U07-L09",
   "zh": "再平衡",
   "en": "rebalancing",
   "ipa": "/ɹiˈbælənsɪŋ/",
   "def_zh": "在固定日期或偏离阈值后调整持仓，使权重回到目标。股债从六四变为七三时，先计算调整金额，再扣除交易成本。",
   "def_en": "Restoration of target portfolio weights.",
   "ex": "Rebalancing restores target weights."
  },
  {
   "id": "T-U07-10",
   "kp": "EX-1",
   "lesson": "U07-L10",
   "zh": "幸存者偏差",
   "en": "survivorship bias",
   "ipa": "/sɚˈvaɪvɚʃɪp ˈbaɪəs/",
   "def_zh": "只观察今天仍存续的对象，遗漏已退市或清盘的历史成员。用今日成分股倒推十年前的组合，会让当时无法预知的存活信息进入结果。",
   "def_en": "Distortion from excluding failed investments.",
   "ex": "Survivorship bias can inflate performance."
  }
 ],
 "cases": {
  "main": "从2007年高点开始定投沪深300，是否一定跑赢一次投入？先用一条价格先跌后涨的短路径做实验。<br>以下为教学模拟，按各题独立给定的数据作答。"
 },
 "summary": "<h1>数据工具实操 + 实验一启动</h1><p>从2007年高点开始定投沪深300，是否一定跑赢一次投入？先用一条价格先跌后涨的短路径做实验。</p><div class=\"tip\">统一可用资金和终点并计入闲置现金。</div><p><b>复权价</b>　为消除拆股分红等事件造成的机械跳动而调整的历史价格。</p><p><b>全收益指数</b>　假设分配按规定再投资后追踪财富变化的序列。</p><p><b>缺失值</b>　应有记录却没有有效数值的观察点。</p><p><b>回撤</b>　从此前最高净值到当前净值的相对跌幅。</p><p><b>相关矩阵</b>　所有资产两两相关系数组成的对称表。</p><p><b>历史回测</b>　假装回到每个决策日，只用当时已知的信息执行规则。</p><p><b>定额投资</b>　按固定时间间隔投入相同金额，价格低时买到更多份额。</p><p><b>一次性投入</b>　在起始日把可用预算一次配置完毕。</p><p><b>再平衡</b>　在固定日期或偏离阈值后调整持仓，使权重回到目标。</p><p><b>幸存者偏差</b>　只观察今天仍存续的对象，遗漏已退市或清盘的历史成员。</p><p>净值峰值120，随后降至90，回撤幅度按正数报多少？</p><div class=\"formula\">(1-(90) ÷ 120) × 100 ≈ 25 %</div><p>两次各投100元，价格先10元再5元，平均每份成本多少？</p><div class=\"formula\">200 ÷ (10+100 ÷ (5)) ≈ 6.6667 元</div><h3>案例复盘 · 教学模拟</h3><p>模拟指数三期价格为10、5、8元。起点有300元，闲置资金无息，不计费用，允许零股。</p><p>方案甲起点一次买入30份。方案乙每期投入100元，共取得10+20+12.5份。</p><p>终点甲为240元，乙为340元。若价格改成10、15、20元，甲为600元，乙约433.33元。</p><p>进入历史实验时换成可核验的沪深300全收益序列，记录高点日期、每次投入日、分红和手续费。两条模拟路径不能代替真实历史结论。</p>",
 "weekend": {
  "minutes": 90,
  "html": "<h3>★ 回测引擎 v0：数据加载、复权、定投/一次性/再平衡策略、指标报告</h3><p>先用以下模拟数据做两个独立的单元测试，再接入真实材料。公式中 x 代表题目变化的参数，** 表示乘方。</p><p>净值峰值120，随后降至90，回撤幅度按正数报多少？</p><pre>(1-x/120)*100</pre><p>(1-(90) ÷ 120) × 100 ≈ 25 %</p><details><summary>净值峰值120，随后降至96，回撤幅度按正数报多少？</summary>(1-(96) ÷ 120) × 100 ≈ 20 %</details><p>两次各投100元，价格先10元再5元，平均每份成本多少？</p><pre>200/(10+100/x)</pre><p>200 ÷ (10+100 ÷ (5)) ≈ 6.6667 元</p><details><summary>两次各投100元，价格先10元再20元，平均每份成本多少？</summary>200 ÷ (10+100 ÷ (20)) ≈ 13.3333 元</details><h3>研究记录</h3><p>从2007年高点开始定投沪深300，是否一定跑赢一次投入？先用一条价格先跌后涨的短路径做实验。</p><p>列出原始数据、观察日期、计量单位和缺失项。改变一个假设，比较结论。将计算与解释分开保存，记录哪条证据会使你改变判断。</p>"
 },
 "sources": [
  [
   "Dollar Cost Averaging",
   "https://www.investor.gov/introduction-investing/investing-basics/glossary/dollar-cost-averaging"
  ]
 ],
 "refs": "链接供案例背景或方法延伸阅读。练习数据均为模拟，未代表实际成交或投资建议。"
};
