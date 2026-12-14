(window.FIN = window.FIN || {units:{}}).units.U03 = {
 "id": "U03",
 "title": "描述统计与相关性",
 "subtitle": "Statistical Measures & Correlation",
 "tagline": "案例推演与计算练习",
 "opening": "2020年3月的流动性冲击中，有人同时抛售多类资产。股票和黄金连续两天同跌，能否直接把组合相关系数设为1？",
 "points": [
  "QM-3"
 ],
 "lessons": [
  {
   "id": "U03-L01",
   "title": "中位数",
   "minutes": 5,
   "html": "<div class=\"def\"><b>median</b><br>One outlier barely moved the median.</div><div class=\"hook\"><p>2020年3月的流动性冲击中，有人同时抛售多类资产。股票和黄金连续两天同跌，能否直接把组合相关系数设为1？</p></div><p>把样本排序后取中间位置，偶数个时取中间两项均值。</p><p>收益为1%、2%、30%时，典型水平用2%比均值11%更不易受异常值影响。</p><h3>动手算 · 教学模拟</h3><p>三期收益依次为−2%、2%、9%，算术平均是多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">(9) ÷ 3 ≈ 3 %</div></details><div class=\"muted small\">所属知识点 · 描述统计与相关性</div>",
   "checks": [
    "U03-CP-01"
   ]
  },
  {
   "id": "U03-L02",
   "title": "样本方差",
   "minutes": 4,
   "html": "<div class=\"def\"><b>sample variance</b><br>Sample variance uses one fewer degree of freedom.</div><p>先算各项与均值的差，再把平方和除以样本数减一。</p><p>两期收益为0和4个百分点，均值2，平方离差合计8，结果单位是百分点的平方。</p><h3>模拟案例 · 阅读数据</h3><p>两个资产三天的收益分别为（−1，−2，−3）和（−3，−2，−1），单位均为百分点。</p><details class=\"card\"><summary>回忆上一节 · 中位数</summary><p>把样本排序后取中间位置，偶数个时取中间两项均值。收益为1%、2%、30%时，典型水平用2%比均值11%更不易受异常值影响。</p></details><div class=\"muted small\">所属知识点 · 描述统计与相关性</div>",
   "checks": [
    "U03-CP-02"
   ]
  },
  {
   "id": "U03-L03",
   "title": "标准差",
   "minutes": 4,
   "html": "<div class=\"def\"><b>standard deviation</b><br>The standard deviation rose in March.</div><p>方差开平方后回到原始单位，常用来衡量波动。</p><p>涨跌各10%的两个等概率结果，平均为零仍有10%的总体波动，不能当作无风险。</p><h3>想一想</h3><p>两列收益一个用百分数，一个用小数，会不会改变相关性？</p><details class=\"card\"><summary>对照推理过程</summary><p>把一列乘100，协方差与该列标准差都乘100，标准化时刚好抵消。若乘以负数，方向则会反转。</p></details><details class=\"card\"><summary>回忆上一节 · 样本方差</summary><p>先算各项与均值的差，再把平方和除以样本数减一。两期收益为0和4个百分点，均值2，平方离差合计8，结果单位是百分点的平方。</p></details><div class=\"muted small\">所属知识点 · 描述统计与相关性</div>",
   "checks": [
    "U03-CP-03"
   ]
  },
  {
   "id": "U03-L04",
   "title": "下行偏差",
   "minutes": 4,
   "html": "<div class=\"def\"><b>downside deviation</b><br>Downside deviation ignores upside surprises.</div><p>只累计低于目标的差额平方，再取平均和平方根。</p><p>以零为目标，涨8%不贡献损失，跌6%计入；报告要说明分母用全部还是下行期数。</p><details class=\"card\"><summary>回忆上一节 · 标准差</summary><p>方差开平方后回到原始单位，常用来衡量波动。涨跌各10%的两个等概率结果，平均为零仍有10%的总体波动，不能当作无风险。</p></details><div class=\"muted small\">所属知识点 · 描述统计与相关性</div>",
   "checks": [
    "U03-CP-04"
   ]
  },
  {
   "id": "U03-L05",
   "title": "偏度",
   "minutes": 4,
   "html": "<div class=\"def\"><b>skewness</b><br>Negative skewness can hide behind frequent gains.</div><p>用标准化三阶中心矩描述分布的不对称。</p><p>卖保险式策略常见许多小盈利夹杂一次巨亏，左尾拉长，单看胜率会过分乐观。</p><h3>模拟案例 · 拆解问题</h3><details class=\"card\"><summary>回看前面的推演</summary><p>两个资产三天的收益分别为（−1，−2，−3）和（−3，−2，−1），单位均为百分点。</p></details><p>先不算公式。三个交易日都亏了，但甲越跌越多时乙恰好越跌越少。</p><details class=\"card\"><summary>回忆上一节 · 下行偏差</summary><p>只累计低于目标的差额平方，再取平均和平方根。以零为目标，涨8%不贡献损失，跌6%计入；报告要说明分母用全部还是下行期数。</p></details><div class=\"muted small\">所属知识点 · 描述统计与相关性</div>",
   "checks": [
    "U03-CP-05"
   ]
  },
  {
   "id": "U03-L06",
   "title": "峰度",
   "minutes": 4,
   "html": "<div class=\"def\"><b>kurtosis</b><br>Extreme losses can increase kurtosis.</div><p>用标准化四阶矩衡量极端偏离的影响。</p><p>正态分布的普通口径为3，超额口径为0，两个软件相差3时先查定义。</p><h3>想一想</h3><p>下行偏差如何手算？</p><details class=\"card\"><summary>对照推理过程</summary><p>以零为最低目标，三次收益为−3、0、4个百分点，负偏差平方和为9。按全部三期平均后开方，得到约1.73个百分点。</p></details><details class=\"card\"><summary>回忆上一节 · 偏度</summary><p>用标准化三阶中心矩描述分布的不对称。卖保险式策略常见许多小盈利夹杂一次巨亏，左尾拉长，单看胜率会过分乐观。</p></details><div class=\"muted small\">所属知识点 · 描述统计与相关性</div>",
   "checks": [
    "U03-CP-06"
   ]
  },
  {
   "id": "U03-L07",
   "title": "协方差",
   "minutes": 4,
   "html": "<div class=\"def\"><b>covariance</b><br>Covariance depends on measurement units.</div><p>两组同步数据各自减均值后，将对应偏差乘积求平均或作样本修正。</p><p>同方向偏离贡献正数；把收益从小数改写成百分数会改变数值尺度。</p><h3>模拟案例 · 验证假设</h3><details class=\"card\"><summary>回看前面的推演</summary><p>两个资产三天的收益分别为（−1，−2，−3）和（−3，−2，−1），单位均为百分点。</p><p>先不算公式。三个交易日都亏了，但甲越跌越多时乙恰好越跌越少。</p></details><p>两列均值都是−2，去均值后分别得到（1，0，−1）和（−1，0，1），相关系数恰好为−1。</p><details class=\"card\"><summary>回忆上一节 · 峰度</summary><p>用标准化四阶矩衡量极端偏离的影响。正态分布的普通口径为3，超额口径为0，两个软件相差3时先查定义。</p></details><div class=\"muted small\">所属知识点 · 描述统计与相关性</div>",
   "checks": [
    "U03-CP-07"
   ]
  },
  {
   "id": "U03-L08",
   "title": "相关系数",
   "minutes": 5,
   "html": "<div class=\"def\"><b>correlation coefficient</b><br>A correlation coefficient cannot establish causality.</div><p>把协方差除以两列标准差的乘积，刻画线性联动。</p><p>两列都在波动且一列恰好是另一列的正倍数时才可见完全正相关的一种特例，常数列则无法计算。</p><h3>想一想</h3><p>如何识别极端值主导的结论？</p><details class=\"card\"><summary>对照推理过程</summary><p>同时报告原始样本与去掉最大冲击日的结果。若结论翻转，保留异常日并说明其贡献，不应直接删除危机数据。</p></details><h3>动手算 · 教学模拟</h3><p>两资产标准差分别为10%和20%，协方差为0.012，相关系数是多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">(0.012) ÷ (0.1 × 0.2) ≈ 0.6 倍</div></details><div class=\"muted small\">所属知识点 · 描述统计与相关性</div>",
   "checks": [
    "U03-CP-08"
   ]
  },
  {
   "id": "U03-L09",
   "title": "滚动窗口",
   "minutes": 4,
   "html": "<div class=\"def\"><b>rolling window</b><br>A shorter rolling window reacts faster.</div><p>固定每次纳入的观察长度，向前移动终点重新计算。</p><p>用最近20日与最近250日分别估计股债联动，可以看见短期冲击与长期关系的差别。</p><details class=\"card\"><summary>回忆上一节 · 相关系数</summary><p>把协方差除以两列标准差的乘积，刻画线性联动。两列都在波动且一列恰好是另一列的正倍数时才可见完全正相关的一种特例，常数列则无法计算。</p></details><div class=\"muted small\">所属知识点 · 描述统计与相关性</div>",
   "checks": [
    "U03-CP-09"
   ]
  },
  {
   "id": "U03-L10",
   "title": "伪相关",
   "minutes": 5,
   "html": "<div class=\"def\"><b>spurious correlation</b><br>Shared trends may create spurious correlation.</div><p>共同趋势、第三变量或反复筛选都能制造看似可靠的联系。</p><p>两个持续增长的价格水平可能高度同步，改用同期变化率后关系消失，应再检验经济机制。</p><h3>模拟案例 · 形成判断</h3><details class=\"card\"><summary>回看前面的推演</summary><p>两个资产三天的收益分别为（−1，−2，−3）和（−3，−2，−1），单位均为百分点。</p><p>先不算公式。三个交易日都亏了，但甲越跌越多时乙恰好越跌越少。</p><p>两列均值都是−2，去均值后分别得到（1，0，−1）和（−1，0，1），相关系数恰好为−1。</p></details><p>同跌不等于完全正相关。此例样本太短，不能外推危机表现。另用长短窗口估算并对比相关性接近1时的组合损失。</p><h3>回到开场问题</h3><p>2020年3月的流动性冲击中，有人同时抛售多类资产。股票和黄金连续两天同跌，能否直接把组合相关系数设为1？</p><div class=\"tip\">检查同步收益和窗口，另算压力情景。</div><p>复盘时排除两种误读：① 同跌就能证明完全正相关；② 历史均值足以覆盖任何危机。用本节笔记记录你的判断依据。</p><div class=\"muted small\">所属知识点 · 描述统计与相关性</div>",
   "checks": [
    "U03-CP-10"
   ]
  }
 ],
 "questions": [
  {
   "id": "U03-CP-01",
   "type": "mc",
   "lesson": "U03-L01",
   "kp": "QM-3",
   "diff": 1,
   "stem": "哪一项最能解释 median（中位数）？",
   "options": [
    "用标准化三阶中心矩描述分布的不对称",
    "共同趋势、第三变量或反复筛选都能制造看似可靠的联系",
    "把样本排序后取中间位置，偶数个时取中间两项均值"
   ],
   "answer": 2,
   "explain": "把样本排序后取中间位置，偶数个时取中间两项均值。收益为1%、2%、30%时，典型水平用2%比均值11%更不易受异常值影响。",
   "check": true
  },
  {
   "id": "U03-CP-02",
   "type": "mc",
   "lesson": "U03-L02",
   "kp": "QM-3",
   "diff": 1,
   "stem": "哪一项最能解释 sample variance（样本方差）？",
   "options": [
    "固定每次纳入的观察长度，向前移动终点重新计算",
    "先算各项与均值的差，再把平方和除以样本数减一",
    "共同趋势、第三变量或反复筛选都能制造看似可靠的联系"
   ],
   "answer": 1,
   "explain": "先算各项与均值的差，再把平方和除以样本数减一。两期收益为0和4个百分点，均值2，平方离差合计8，结果单位是百分点的平方。",
   "check": true
  },
  {
   "id": "U03-CP-03",
   "type": "mc",
   "lesson": "U03-L03",
   "kp": "QM-3",
   "diff": 1,
   "stem": "哪一项最能解释 standard deviation（标准差）？",
   "options": [
    "方差开平方后回到原始单位，常用来衡量波动",
    "用标准化三阶中心矩描述分布的不对称",
    "只累计低于目标的差额平方，再取平均和平方根"
   ],
   "answer": 0,
   "explain": "方差开平方后回到原始单位，常用来衡量波动。涨跌各10%的两个等概率结果，平均为零仍有10%的总体波动，不能当作无风险。",
   "check": true
  },
  {
   "id": "U03-CP-04",
   "type": "mc",
   "lesson": "U03-L04",
   "kp": "QM-3",
   "diff": 1,
   "stem": "哪一项最能解释 downside deviation（下行偏差）？",
   "options": [
    "把样本排序后取中间位置，偶数个时取中间两项均值",
    "先算各项与均值的差，再把平方和除以样本数减一",
    "只累计低于目标的差额平方，再取平均和平方根"
   ],
   "answer": 2,
   "explain": "只累计低于目标的差额平方，再取平均和平方根。以零为目标，涨8%不贡献损失，跌6%计入；报告要说明分母用全部还是下行期数。",
   "check": true
  },
  {
   "id": "U03-CP-05",
   "type": "mc",
   "lesson": "U03-L05",
   "kp": "QM-3",
   "diff": 1,
   "stem": "哪一项最能解释 skewness（偏度）？",
   "options": [
    "用标准化三阶中心矩描述分布的不对称",
    "把样本排序后取中间位置，偶数个时取中间两项均值",
    "用标准化四阶矩衡量极端偏离的影响"
   ],
   "answer": 0,
   "explain": "用标准化三阶中心矩描述分布的不对称。卖保险式策略常见许多小盈利夹杂一次巨亏，左尾拉长，单看胜率会过分乐观。",
   "check": true
  },
  {
   "id": "U03-CP-06",
   "type": "mc",
   "lesson": "U03-L06",
   "kp": "QM-3",
   "diff": 1,
   "stem": "哪一项最能解释 kurtosis（峰度）？",
   "options": [
    "用标准化四阶矩衡量极端偏离的影响",
    "共同趋势、第三变量或反复筛选都能制造看似可靠的联系",
    "把协方差除以两列标准差的乘积，刻画线性联动"
   ],
   "answer": 0,
   "explain": "用标准化四阶矩衡量极端偏离的影响。正态分布的普通口径为3，超额口径为0，两个软件相差3时先查定义。",
   "check": true
  },
  {
   "id": "U03-CP-07",
   "type": "mc",
   "lesson": "U03-L07",
   "kp": "QM-3",
   "diff": 1,
   "stem": "哪一项最能解释 covariance（协方差）？",
   "options": [
    "方差开平方后回到原始单位，常用来衡量波动",
    "用标准化四阶矩衡量极端偏离的影响",
    "两组同步数据各自减均值后，将对应偏差乘积求平均或作样本修正"
   ],
   "answer": 2,
   "explain": "两组同步数据各自减均值后，将对应偏差乘积求平均或作样本修正。同方向偏离贡献正数；把收益从小数改写成百分数会改变数值尺度。",
   "check": true
  },
  {
   "id": "U03-CP-08",
   "type": "mc",
   "lesson": "U03-L08",
   "kp": "QM-3",
   "diff": 1,
   "stem": "哪一项最能解释 correlation coefficient（相关系数）？",
   "options": [
    "固定每次纳入的观察长度，向前移动终点重新计算",
    "方差开平方后回到原始单位，常用来衡量波动",
    "把协方差除以两列标准差的乘积，刻画线性联动"
   ],
   "answer": 2,
   "explain": "把协方差除以两列标准差的乘积，刻画线性联动。两列都在波动且一列恰好是另一列的正倍数时才可见完全正相关的一种特例，常数列则无法计算。",
   "check": true
  },
  {
   "id": "U03-CP-09",
   "type": "mc",
   "lesson": "U03-L09",
   "kp": "QM-3",
   "diff": 1,
   "stem": "哪一项最能解释 rolling window（滚动窗口）？",
   "options": [
    "固定每次纳入的观察长度，向前移动终点重新计算",
    "用标准化三阶中心矩描述分布的不对称",
    "两组同步数据各自减均值后，将对应偏差乘积求平均或作样本修正"
   ],
   "answer": 0,
   "explain": "固定每次纳入的观察长度，向前移动终点重新计算。用最近20日与最近250日分别估计股债联动，可以看见短期冲击与长期关系的差别。",
   "check": true
  },
  {
   "id": "U03-CP-10",
   "type": "mc",
   "lesson": "U03-L10",
   "kp": "QM-3",
   "diff": 1,
   "stem": "哪一项最能解释 spurious correlation（伪相关）？",
   "options": [
    "用标准化四阶矩衡量极端偏离的影响",
    "共同趋势、第三变量或反复筛选都能制造看似可靠的联系",
    "两组同步数据各自减均值后，将对应偏差乘积求平均或作样本修正"
   ],
   "answer": 1,
   "explain": "共同趋势、第三变量或反复筛选都能制造看似可靠的联系。两个持续增长的价格水平可能高度同步，改用同期变化率后关系消失，应再检验经济机制。",
   "check": true
  },
  {
   "id": "U03-MC-01",
   "type": "mc",
   "lesson": "U03-L01",
   "kp": "QM-3",
   "diff": 2,
   "stem": "收益为1%、2%、30%时，典型水平用2%比均值11%更不易受异常值影响。<br>这段话对应哪个概念？",
   "options": [
    "中位数",
    "样本方差",
    "协方差"
   ],
   "answer": 0,
   "explain": "<b>中位数</b>。收益为1%、2%、30%时，典型水平用2%比均值11%更不易受异常值影响。<br>中位数：把样本排序后取中间位置，偶数个时取中间两项均值。<br>样本方差：先算各项与均值的差，再把平方和除以样本数减一。<br>协方差：两组同步数据各自减均值后，将对应偏差乘积求平均或作样本修正。"
  },
  {
   "id": "U03-MC-02",
   "type": "mc",
   "lesson": "U03-L02",
   "kp": "QM-3",
   "diff": 2,
   "stem": "两期收益为0和4个百分点，均值2，平方离差合计8，结果单位是百分点的平方。<br>这段话对应哪个概念？",
   "options": [
    "样本方差",
    "协方差",
    "标准差"
   ],
   "answer": 0,
   "explain": "<b>样本方差</b>。两期收益为0和4个百分点，均值2，平方离差合计8，结果单位是百分点的平方。<br>样本方差：先算各项与均值的差，再把平方和除以样本数减一。<br>标准差：方差开平方后回到原始单位，常用来衡量波动。<br>协方差：两组同步数据各自减均值后，将对应偏差乘积求平均或作样本修正。"
  },
  {
   "id": "U03-MC-03",
   "type": "mc",
   "lesson": "U03-L03",
   "kp": "QM-3",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>The standard deviation rose in March.</i><br>其中的核心术语指什么？",
   "options": [
    "峰度",
    "伪相关",
    "标准差"
   ],
   "answer": 2,
   "explain": "<b>标准差</b>。涨跌各10%的两个等概率结果，平均为零仍有10%的总体波动，不能当作无风险。<br>标准差：方差开平方后回到原始单位，常用来衡量波动。<br>峰度：用标准化四阶矩衡量极端偏离的影响。<br>伪相关：共同趋势、第三变量或反复筛选都能制造看似可靠的联系。"
  },
  {
   "id": "U03-MC-04",
   "type": "mc",
   "lesson": "U03-L04",
   "kp": "QM-3",
   "diff": 2,
   "stem": "以零为目标，涨8%不贡献损失，跌6%计入；报告要说明分母用全部还是下行期数。<br>这段话对应哪个概念？",
   "options": [
    "伪相关",
    "滚动窗口",
    "下行偏差"
   ],
   "answer": 2,
   "explain": "<b>下行偏差</b>。以零为目标，涨8%不贡献损失，跌6%计入；报告要说明分母用全部还是下行期数。<br>下行偏差：只累计低于目标的差额平方，再取平均和平方根。<br>滚动窗口：固定每次纳入的观察长度，向前移动终点重新计算。<br>伪相关：共同趋势、第三变量或反复筛选都能制造看似可靠的联系。"
  },
  {
   "id": "U03-MC-05",
   "type": "mc",
   "lesson": "U03-L05",
   "kp": "QM-3",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Asymmetry of a distribution.",
   "options": [
    "sample variance",
    "correlation coefficient",
    "skewness"
   ],
   "answer": 2,
   "explain": "<b>偏度</b>。卖保险式策略常见许多小盈利夹杂一次巨亏，左尾拉长，单看胜率会过分乐观。<br>样本方差：先算各项与均值的差，再把平方和除以样本数减一。<br>偏度：用标准化三阶中心矩描述分布的不对称。<br>相关系数：把协方差除以两列标准差的乘积，刻画线性联动。"
  },
  {
   "id": "U03-MC-06",
   "type": "mc",
   "lesson": "U03-L06",
   "kp": "QM-3",
   "diff": 2,
   "stem": "正态分布的普通口径为3，超额口径为0，两个软件相差3时先查定义。<br>这段话对应哪个概念？",
   "options": [
    "相关系数",
    "峰度",
    "偏度"
   ],
   "answer": 1,
   "explain": "<b>峰度</b>。正态分布的普通口径为3，超额口径为0，两个软件相差3时先查定义。<br>偏度：用标准化三阶中心矩描述分布的不对称。<br>峰度：用标准化四阶矩衡量极端偏离的影响。<br>相关系数：把协方差除以两列标准差的乘积，刻画线性联动。"
  },
  {
   "id": "U03-MC-07",
   "type": "mc",
   "lesson": "U03-L07",
   "kp": "QM-3",
   "diff": 2,
   "stem": "同方向偏离贡献正数；把收益从小数改写成百分数会改变数值尺度。<br>这段话对应哪个概念？",
   "options": [
    "伪相关",
    "协方差",
    "中位数"
   ],
   "answer": 1,
   "explain": "<b>协方差</b>。同方向偏离贡献正数；把收益从小数改写成百分数会改变数值尺度。<br>中位数：把样本排序后取中间位置，偶数个时取中间两项均值。<br>协方差：两组同步数据各自减均值后，将对应偏差乘积求平均或作样本修正。<br>伪相关：共同趋势、第三变量或反复筛选都能制造看似可靠的联系。"
  },
  {
   "id": "U03-MC-08",
   "type": "mc",
   "lesson": "U03-L08",
   "kp": "QM-3",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>A correlation coefficient cannot establish causality.</i><br>其中的核心术语指什么？",
   "options": [
    "伪相关",
    "相关系数",
    "偏度"
   ],
   "answer": 1,
   "explain": "<b>相关系数</b>。两列都在波动且一列恰好是另一列的正倍数时才可见完全正相关的一种特例，常数列则无法计算。<br>偏度：用标准化三阶中心矩描述分布的不对称。<br>相关系数：把协方差除以两列标准差的乘积，刻画线性联动。<br>伪相关：共同趋势、第三变量或反复筛选都能制造看似可靠的联系。"
  },
  {
   "id": "U03-MC-09",
   "type": "mc",
   "lesson": "U03-L09",
   "kp": "QM-3",
   "diff": 2,
   "stem": "用最近20日与最近250日分别估计股债联动，可以看见短期冲击与长期关系的差别。<br>这段话对应哪个概念？",
   "options": [
    "滚动窗口",
    "中位数",
    "偏度"
   ],
   "answer": 0,
   "explain": "<b>滚动窗口</b>。用最近20日与最近250日分别估计股债联动，可以看见短期冲击与长期关系的差别。<br>中位数：把样本排序后取中间位置，偶数个时取中间两项均值。<br>偏度：用标准化三阶中心矩描述分布的不对称。<br>滚动窗口：固定每次纳入的观察长度，向前移动终点重新计算。"
  },
  {
   "id": "U03-MC-10",
   "type": "mc",
   "lesson": "U03-L10",
   "kp": "QM-3",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Misleading association without the presumed link.",
   "options": [
    "spurious correlation",
    "median",
    "sample variance"
   ],
   "answer": 0,
   "explain": "<b>伪相关</b>。两个持续增长的价格水平可能高度同步，改用同期变化率后关系消失，应再检验经济机制。<br>中位数：把样本排序后取中间位置，偶数个时取中间两项均值。<br>样本方差：先算各项与均值的差，再把平方和除以样本数减一。<br>伪相关：共同趋势、第三变量或反复筛选都能制造看似可靠的联系。"
  },
  {
   "id": "U03-CS-01",
   "type": "mc",
   "lesson": "U03-L10",
   "kp": "QM-3",
   "diff": 3,
   "stem": "对本案例「描述统计与相关性」，最合理的判断是什么？",
   "options": [
    "历史均值足以覆盖任何危机",
    "检查同步收益和窗口，另算压力情景",
    "同跌就能证明完全正相关"
   ],
   "answer": 1,
   "explain": "检查同步收益和窗口，另算压力情景。把样本排序后取中间位置，偶数个时取中间两项均值。收益为1%、2%、30%时，典型水平用2%比均值11%更不易受异常值影响。",
   "caseId": "main"
  },
  {
   "id": "U03-CS-02",
   "type": "mc",
   "lesson": "U03-L08",
   "kp": "QM-3",
   "diff": 2,
   "stem": "两资产标准差分别为10%和20%，协方差为0.012，相关系数是多少？",
   "options": [
    "0.72倍",
    "0.84倍",
    "0.6倍"
   ],
   "answer": 2,
   "explain": "(0.012) ÷ (0.1 × 0.2) ≈ 0.6 倍",
   "caseId": "main"
  },
  {
   "id": "U03-NUM-01",
   "kp": "QM-3",
   "type": "num",
   "lesson": "U03-L08",
   "stem": "两资产标准差分别为10%和20%，协方差为0.006，相关系数是多少？ 输入数值，保留两位小数。",
   "answer": 0.3,
   "tol": 0.00501,
   "unit": "倍",
   "explain": "(0.006) ÷ (0.1 × 0.2) ≈ 0.3 倍",
   "diff": 2
  },
  {
   "id": "U03-CS-03",
   "type": "mc",
   "lesson": "U03-L01",
   "kp": "QM-3",
   "diff": 2,
   "stem": "三期收益依次为−2%、2%、9%，算术平均是多少？",
   "options": [
    "3%",
    "3.6%",
    "2.4%"
   ],
   "answer": 0,
   "explain": "(9) ÷ 3 ≈ 3 %",
   "caseId": "main"
  },
  {
   "id": "U03-NUM-02",
   "kp": "QM-3",
   "type": "num",
   "lesson": "U03-L01",
   "stem": "三期收益依次为−2%、2%、15%，算术平均是多少？ 输入数值，保留两位小数。",
   "answer": 5.0,
   "tol": 0.00501,
   "unit": "%",
   "explain": "(15) ÷ 3 ≈ 5 %",
   "diff": 2
  },
  {
   "id": "U03-OPEN-01",
   "type": "open",
   "kp": "QM-3",
   "lesson": "U03-L10",
   "diff": 3,
   "stem": "2020年3月的流动性冲击中，有人同时抛售多类资产。股票和黄金连续两天同跌，能否直接把组合相关系数设为1？请用两条证据回应「同跌就能证明完全正相关」，并指出还需要哪些数据。",
   "reference": "检查同步收益和窗口，另算压力情景。<br>两个资产三天的收益分别为（−1，−2，−3）和（−3，−2，−1），单位均为百分点。<br>先不算公式。三个交易日都亏了，但甲越跌越多时乙恰好越跌越少。<br>两列均值都是−2，去均值后分别得到（1，0，−1）和（−1，0，1），相关系数恰好为−1。<br>同跌不等于完全正相关。此例样本太短，不能外推危机表现。另用长短窗口估算并对比相关性接近1时的组合损失。<br>可交付成果：滚动相关系数矩阵 + 热力图；观察危机期间相关性跳变"
  }
 ],
 "cards": [
  {
   "id": "U03-C-01",
   "lesson": "U03-L01",
   "front": "收益为1%、2%、30%时，典型水平用2%比均值11%更不易受异常值影响。<br>这里最相关的概念是什么？",
   "back": "<b>中位数</b> · median /ˈmidiən/<br>把样本排序后取中间位置，偶数个时取中间两项均值。"
  },
  {
   "id": "U03-C-02",
   "lesson": "U03-L02",
   "front": "两期收益为0和4个百分点，均值2，平方离差合计8，结果单位是百分点的平方。<br>这里最相关的概念是什么？",
   "back": "<b>样本方差</b> · sample variance /ˈsæmpəl ˈvɛɹiəns/<br>先算各项与均值的差，再把平方和除以样本数减一。"
  },
  {
   "id": "U03-C-03",
   "lesson": "U03-L03",
   "front": "涨跌各10%的两个等概率结果，平均为零仍有10%的总体波动，不能当作无风险。<br>这里最相关的概念是什么？",
   "back": "<b>标准差</b> · standard deviation /ˈstændɝd ˌdiviˈeɪʃən/<br>方差开平方后回到原始单位，常用来衡量波动。"
  },
  {
   "id": "U03-C-04",
   "lesson": "U03-L04",
   "front": "以零为目标，涨8%不贡献损失，跌6%计入；报告要说明分母用全部还是下行期数。<br>这里最相关的概念是什么？",
   "back": "<b>下行偏差</b> · downside deviation /ˈdaʊnˌsaɪd ˌdiviˈeɪʃən/<br>只累计低于目标的差额平方，再取平均和平方根。"
  },
  {
   "id": "U03-C-05",
   "lesson": "U03-L05",
   "front": "卖保险式策略常见许多小盈利夹杂一次巨亏，左尾拉长，单看胜率会过分乐观。<br>这里最相关的概念是什么？",
   "back": "<b>偏度</b> · skewness /ˈskjunəs/<br>用标准化三阶中心矩描述分布的不对称。"
  },
  {
   "id": "U03-C-06",
   "lesson": "U03-L06",
   "front": "正态分布的普通口径为3，超额口径为0，两个软件相差3时先查定义。<br>这里最相关的概念是什么？",
   "back": "<b>峰度</b> · kurtosis /kɝˈtoʊsɪs/<br>用标准化四阶矩衡量极端偏离的影响。"
  },
  {
   "id": "U03-C-07",
   "lesson": "U03-L07",
   "front": "同方向偏离贡献正数；把收益从小数改写成百分数会改变数值尺度。<br>这里最相关的概念是什么？",
   "back": "<b>协方差</b> · covariance /ˌkoʊˈvɑˌɹiəns/<br>两组同步数据各自减均值后，将对应偏差乘积求平均或作样本修正。"
  },
  {
   "id": "U03-C-08",
   "lesson": "U03-L08",
   "front": "两列都在波动且一列恰好是另一列的正倍数时才可见完全正相关的一种特例，常数列则无法计算。<br>这里最相关的概念是什么？",
   "back": "<b>相关系数</b> · correlation coefficient /ˌkɔɹəˈleɪʃən ˌkoʊəˈfɪʃənt/<br>把协方差除以两列标准差的乘积，刻画线性联动。"
  },
  {
   "id": "U03-C-09",
   "lesson": "U03-L09",
   "front": "用最近20日与最近250日分别估计股债联动，可以看见短期冲击与长期关系的差别。<br>这里最相关的概念是什么？",
   "back": "<b>滚动窗口</b> · rolling window /ˈɹoʊlɪŋ ˈwɪndoʊ/<br>固定每次纳入的观察长度，向前移动终点重新计算。"
  },
  {
   "id": "U03-C-10",
   "lesson": "U03-L10",
   "front": "两个持续增长的价格水平可能高度同步，改用同期变化率后关系消失，应再检验经济机制。<br>这里最相关的概念是什么？",
   "back": "<b>伪相关</b> · spurious correlation /ˈspɝiəs ˌkɔɹəˈleɪʃən/<br>共同趋势、第三变量或反复筛选都能制造看似可靠的联系。"
  }
 ],
 "terms": [
  {
   "id": "T-U03-01",
   "kp": "QM-3",
   "lesson": "U03-L01",
   "zh": "中位数",
   "en": "median",
   "ipa": "/ˈmidiən/",
   "def_zh": "把样本排序后取中间位置，偶数个时取中间两项均值。收益为1%、2%、30%时，典型水平用2%比均值11%更不易受异常值影响。",
   "def_en": "Middle of ordered data.",
   "ex": "One outlier barely moved the median."
  },
  {
   "id": "T-U03-02",
   "kp": "QM-3",
   "lesson": "U03-L02",
   "zh": "样本方差",
   "en": "sample variance",
   "ipa": "/ˈsæmpəl ˈvɛɹiəns/",
   "def_zh": "先算各项与均值的差，再把平方和除以样本数减一。两期收益为0和4个百分点，均值2，平方离差合计8，结果单位是百分点的平方。",
   "def_en": "Squared dispersion estimated from a sample.",
   "ex": "Sample variance uses one fewer degree of freedom."
  },
  {
   "id": "T-U03-03",
   "kp": "QM-3",
   "lesson": "U03-L03",
   "zh": "标准差",
   "en": "standard deviation",
   "ipa": "/ˈstændɝd ˌdiviˈeɪʃən/",
   "def_zh": "方差开平方后回到原始单位，常用来衡量波动。涨跌各10%的两个等概率结果，平均为零仍有10%的总体波动，不能当作无风险。",
   "def_en": "Square root of variance.",
   "ex": "The standard deviation rose in March."
  },
  {
   "id": "T-U03-04",
   "kp": "QM-3",
   "lesson": "U03-L04",
   "zh": "下行偏差",
   "en": "downside deviation",
   "ipa": "/ˈdaʊnˌsaɪd ˌdiviˈeɪʃən/",
   "def_zh": "只累计低于目标的差额平方，再取平均和平方根。以零为目标，涨8%不贡献损失，跌6%计入；报告要说明分母用全部还是下行期数。",
   "def_en": "Root mean square shortfall below a target.",
   "ex": "Downside deviation ignores upside surprises."
  },
  {
   "id": "T-U03-05",
   "kp": "QM-3",
   "lesson": "U03-L05",
   "zh": "偏度",
   "en": "skewness",
   "ipa": "/ˈskjunəs/",
   "def_zh": "用标准化三阶中心矩描述分布的不对称。卖保险式策略常见许多小盈利夹杂一次巨亏，左尾拉长，单看胜率会过分乐观。",
   "def_en": "Asymmetry of a distribution.",
   "ex": "Negative skewness can hide behind frequent gains."
  },
  {
   "id": "T-U03-06",
   "kp": "QM-3",
   "lesson": "U03-L06",
   "zh": "峰度",
   "en": "kurtosis",
   "ipa": "/kɝˈtoʊsɪs/",
   "def_zh": "用标准化四阶矩衡量极端偏离的影响。正态分布的普通口径为3，超额口径为0，两个软件相差3时先查定义。",
   "def_en": "Standardized fourth central moment.",
   "ex": "Extreme losses can increase kurtosis."
  },
  {
   "id": "T-U03-07",
   "kp": "QM-3",
   "lesson": "U03-L07",
   "zh": "协方差",
   "en": "covariance",
   "ipa": "/ˌkoʊˈvɑˌɹiəns/",
   "def_zh": "两组同步数据各自减均值后，将对应偏差乘积求平均或作样本修正。同方向偏离贡献正数；把收益从小数改写成百分数会改变数值尺度。",
   "def_en": "Joint variation around two means.",
   "ex": "Covariance depends on measurement units."
  },
  {
   "id": "T-U03-08",
   "kp": "QM-3",
   "lesson": "U03-L08",
   "zh": "相关系数",
   "en": "correlation coefficient",
   "ipa": "/ˌkɔɹəˈleɪʃən ˌkoʊəˈfɪʃənt/",
   "def_zh": "把协方差除以两列标准差的乘积，刻画线性联动。两列都在波动且一列恰好是另一列的正倍数时才可见完全正相关的一种特例，常数列则无法计算。",
   "def_en": "Standardized linear association.",
   "ex": "A correlation coefficient cannot establish causality."
  },
  {
   "id": "T-U03-09",
   "kp": "QM-3",
   "lesson": "U03-L09",
   "zh": "滚动窗口",
   "en": "rolling window",
   "ipa": "/ˈɹoʊlɪŋ ˈwɪndoʊ/",
   "def_zh": "固定每次纳入的观察长度，向前移动终点重新计算。用最近20日与最近250日分别估计股债联动，可以看见短期冲击与长期关系的差别。",
   "def_en": "Moving subset of recent observations.",
   "ex": "A shorter rolling window reacts faster."
  },
  {
   "id": "T-U03-10",
   "kp": "QM-3",
   "lesson": "U03-L10",
   "zh": "伪相关",
   "en": "spurious correlation",
   "ipa": "/ˈspɝiəs ˌkɔɹəˈleɪʃən/",
   "def_zh": "共同趋势、第三变量或反复筛选都能制造看似可靠的联系。两个持续增长的价格水平可能高度同步，改用同期变化率后关系消失，应再检验经济机制。",
   "def_en": "Misleading association without the presumed link.",
   "ex": "Shared trends may create spurious correlation."
  }
 ],
 "cases": {
  "main": "2020年3月的流动性冲击中，有人同时抛售多类资产。股票和黄金连续两天同跌，能否直接把组合相关系数设为1？<br>以下为教学模拟，按各题独立给定的数据作答。"
 },
 "summary": "<h1>描述统计与相关性</h1><p>2020年3月的流动性冲击中，有人同时抛售多类资产。股票和黄金连续两天同跌，能否直接把组合相关系数设为1？</p><div class=\"tip\">检查同步收益和窗口，另算压力情景。</div><p><b>中位数</b>　把样本排序后取中间位置，偶数个时取中间两项均值。</p><p><b>样本方差</b>　先算各项与均值的差，再把平方和除以样本数减一。</p><p><b>标准差</b>　方差开平方后回到原始单位，常用来衡量波动。</p><p><b>下行偏差</b>　只累计低于目标的差额平方，再取平均和平方根。</p><p><b>偏度</b>　用标准化三阶中心矩描述分布的不对称。</p><p><b>峰度</b>　用标准化四阶矩衡量极端偏离的影响。</p><p><b>协方差</b>　两组同步数据各自减均值后，将对应偏差乘积求平均或作样本修正。</p><p><b>相关系数</b>　把协方差除以两列标准差的乘积，刻画线性联动。</p><p><b>滚动窗口</b>　固定每次纳入的观察长度，向前移动终点重新计算。</p><p><b>伪相关</b>　共同趋势、第三变量或反复筛选都能制造看似可靠的联系。</p><p>两资产标准差分别为10%和20%，协方差为0.012，相关系数是多少？</p><div class=\"formula\">(0.012) ÷ (0.1 × 0.2) ≈ 0.6 倍</div><p>三期收益依次为−2%、2%、9%，算术平均是多少？</p><div class=\"formula\">(9) ÷ 3 ≈ 3 %</div><h3>案例复盘 · 教学模拟</h3><p>两个资产三天的收益分别为（−1，−2，−3）和（−3，−2，−1），单位均为百分点。</p><p>先不算公式。三个交易日都亏了，但甲越跌越多时乙恰好越跌越少。</p><p>两列均值都是−2，去均值后分别得到（1，0，−1）和（−1，0，1），相关系数恰好为−1。</p><p>同跌不等于完全正相关。此例样本太短，不能外推危机表现。另用长短窗口估算并对比相关性接近1时的组合损失。</p>",
 "weekend": {
  "minutes": 90,
  "html": "<h3>滚动相关系数矩阵 + 热力图；观察危机期间相关性跳变</h3><p>先用以下模拟数据做两个独立的单元测试，再接入真实材料。公式中 x 代表题目变化的参数，** 表示乘方。</p><p>两资产标准差分别为10%和20%，协方差为0.012，相关系数是多少？</p><pre>x/(0.1*0.2)</pre><p>(0.012) ÷ (0.1 × 0.2) ≈ 0.6 倍</p><details><summary>两资产标准差分别为10%和20%，协方差为0.006，相关系数是多少？</summary>(0.006) ÷ (0.1 × 0.2) ≈ 0.3 倍</details><p>三期收益依次为−2%、2%、9%，算术平均是多少？</p><pre>x/3</pre><p>(9) ÷ 3 ≈ 3 %</p><details><summary>三期收益依次为−2%、2%、15%，算术平均是多少？</summary>(15) ÷ 3 ≈ 5 %</details><h3>研究记录</h3><p>2020年3月的流动性冲击中，有人同时抛售多类资产。股票和黄金连续两天同跌，能否直接把组合相关系数设为1？</p><p>列出原始数据、观察日期、计量单位和缺失项。改变一个假设，比较结论。将计算与解释分开保存，记录哪条证据会使你改变判断。</p>"
 },
 "sources": [
  [
   "I. A global sudden stop",
   "https://www.bis.org/publications/aer-2020/global-sudden-stop"
  ]
 ],
 "refs": "链接供案例背景或方法延伸阅读。练习数据均为模拟，未代表实际成交或投资建议。"
};
