(window.FIN = window.FIN || {units:{}}).units.U08 = {
 "id": "U08",
 "title": "抽样、假设检验与简单回归",
 "subtitle": "Sampling & Hypothesis Testing · Simple Linear Regression",
 "tagline": "案例推演与计算练习",
 "opening": "研究员从数百个体育赛果指标中挑出一个能预测市场的规则。如何判断它是否只赢在筛选次数多？",
 "points": [
  "QM-5",
  "QM-6"
 ],
 "lessons": [
  {
   "id": "U08-L01",
   "title": "随机样本",
   "minutes": 4,
   "html": "<div class=\"def\"><b>random sample</b><br>A random sample reduces selection problems.</div><div class=\"hook\"><p>研究员从数百个体育赛果指标中挑出一个能预测市场的规则。如何判断它是否只赢在筛选次数多？</p></div><p>按明确的随机机制从总体抽取观察对象。</p><p>只找活跃用户回答满意度问卷会漏掉离开的客户，可按账户类型分层后分别随机抽取。</p><div class=\"muted small\">所属知识点 · 抽样与假设检验</div>",
   "checks": [
    "U08-CP-01"
   ]
  },
  {
   "id": "U08-L02",
   "title": "中心极限定理",
   "minutes": 4,
   "html": "<div class=\"def\"><b>central limit theorem</b><br>The central limit theorem concerns sample averages.</div><p>在独立同分布且方差有限等条件下，标准化的样本均值随样本扩大趋近正态。</p><p>它描述均值的抽样分布，原始收益仍可偏斜。</p><h3>模拟案例 · 阅读数据</h3><p>假设200个候选指标实际都没有预测力，每个按5%水平检验，研究员只公布最好的一个。</p><details class=\"card\"><summary>回忆上一节 · 随机样本</summary><p>按明确的随机机制从总体抽取观察对象。只找活跃用户回答满意度问卷会漏掉离开的客户，可按账户类型分层后分别随机抽取。</p></details><div class=\"muted small\">所属知识点 · 抽样与假设检验</div>",
   "checks": [
    "U08-CP-02"
   ]
  },
  {
   "id": "U08-L03",
   "title": "标准误",
   "minutes": 5,
   "html": "<div class=\"def\"><b>standard error</b><br>Dependence can increase the standard error.</div><p>估计量在重复抽样中的波动尺度。</p><p>独立样本均值的估计标准误等于样本标准差除以样本数平方根，样本翻四倍才约减半。</p><h3>想一想</h3><p>均值高出零两个标准误就一定显著吗？</p><details class=\"card\"><summary>对照推理过程</summary><p>例如25个独立观测的均值为2、样本标准差为5，标准误为1，t值为2。双侧5%检验在24个自由度下临界值约2.064，因此尚不能拒绝均值为零。</p></details><h3>动手算 · 教学模拟</h3><p>独立样本的标准差为12个百分点，样本量36，均值标准误是多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">12 ÷ (36)^0.5 ≈ 2 个百分点</div></details><div class=\"muted small\">所属知识点 · 抽样与假设检验</div>",
   "checks": [
    "U08-CP-03"
   ]
  },
  {
   "id": "U08-L04",
   "title": "原假设",
   "minutes": 4,
   "html": "<div class=\"def\"><b>null hypothesis</b><br>The null hypothesis sets a baseline.</div><p>把待检验的基准说法写成可计算的条件，例如平均超额收益为零。</p><p>未拒绝可能源于样本太少，不能据此证明策略完全无效。</p><details class=\"card\"><summary>回忆上一节 · 标准误</summary><p>估计量在重复抽样中的波动尺度。独立样本均值的估计标准误等于样本标准差除以样本数平方根，样本翻四倍才约减半。</p></details><div class=\"muted small\">所属知识点 · 抽样与假设检验</div>",
   "checks": [
    "U08-CP-04"
   ]
  },
  {
   "id": "U08-L05",
   "title": "显著性水平",
   "minutes": 4,
   "html": "<div class=\"def\"><b>significance level</b><br>Choose the significance level before testing.</div><p>在原假设成立时预设的误拒概率上限。</p><p>设为5%仍可能误报，收紧门槛则可能增加漏掉真实效应的机会。</p><h3>模拟案例 · 拆解问题</h3><details class=\"card\"><summary>回看前面的推演</summary><p>假设200个候选指标实际都没有预测力，每个按5%水平检验，研究员只公布最好的一个。</p></details><p>即使彼此相关，按各检验的名义误报概率相加，也预期约有10个误报。</p><details class=\"card\"><summary>回忆上一节 · 原假设</summary><p>把待检验的基准说法写成可计算的条件，例如平均超额收益为零。未拒绝可能源于样本太少，不能据此证明策略完全无效。</p></details><div class=\"muted small\">所属知识点 · 抽样与假设检验</div>",
   "checks": [
    "U08-CP-05"
   ]
  },
  {
   "id": "U08-L06",
   "title": "检验概率",
   "minutes": 4,
   "html": "<div class=\"def\"><b>p-value</b><br>A small p-value invites further scrutiny.</div><p>原假设及统计模型成立时，出现当前这么极端或更极端统计量的概率。</p><p>得到0.03不能读成策略有97%概率赚钱，还要检查多重检验。</p><h3>想一想</h3><p>怎样区分两类错误？</p><details class=\"card\"><summary>对照推理过程</summary><p>把无效规律误认成有效是第一类错误，把真实有效的规律漏掉是第二类错误。比较策略时还需问扣费后的收益幅度是否值得关心。</p></details><details class=\"card\"><summary>回忆上一节 · 显著性水平</summary><p>在原假设成立时预设的误拒概率上限。设为5%仍可能误报，收紧门槛则可能增加漏掉真实效应的机会。</p></details><div class=\"muted small\">所属知识点 · 抽样与假设检验</div>",
   "checks": [
    "U08-CP-06"
   ]
  },
  {
   "id": "U08-L07",
   "title": "前视偏差",
   "minutes": 4,
   "html": "<div class=\"def\"><b>look-ahead bias</b><br>Publication delays can create look-ahead bias.</div><p>在过去决策里用到当时尚未公开的事实。</p><p>年报会计年度截止日早于披露日，回测信号应按真实公告可用时间进入。</p><h3>模拟案例 · 验证假设</h3><details class=\"card\"><summary>回看前面的推演</summary><p>假设200个候选指标实际都没有预测力，每个按5%水平检验，研究员只公布最好的一个。</p><p>即使彼此相关，按各检验的名义误报概率相加，也预期约有10个误报。</p></details><p>若各检验还相互独立，至少一次误报概率为1−0.95的200次方，超过99.99%。</p><details class=\"card\"><summary>回忆上一节 · 检验概率</summary><p>原假设及统计模型成立时，出现当前这么极端或更极端统计量的概率。得到0.03不能读成策略有97%概率赚钱，还要检查多重检验。</p></details><div class=\"muted small\">所属知识点 · 抽样与假设检验</div>",
   "checks": [
    "U08-CP-07"
   ]
  },
  {
   "id": "U08-L08",
   "title": "最小二乘法",
   "minutes": 4,
   "html": "<div class=\"def\"><b>least squares</b><br>Least squares gives large errors more weight.</div><p>选择系数令预测误差的平方和最小。</p><p>用市场解释个股收益时，斜率对应敏感度，极端观测会因平方惩罚而格外有影响。</p><h3>想一想</h3><p>为何回归还要看F检验？</p><details class=\"card\"><summary>对照推理过程</summary><p>它能检验一组斜率同时为零的约束。简单含截距回归在相同常规假设下，单个斜率的双侧t检验与相应F检验满足F等于t的平方。</p></details><details class=\"card\"><summary>回忆上一节 · 前视偏差</summary><p>在过去决策里用到当时尚未公开的事实。年报会计年度截止日早于披露日，回测信号应按真实公告可用时间进入。</p></details><div class=\"muted small\">所属知识点 · 简单线性回归</div>",
   "checks": [
    "U08-CP-08"
   ]
  },
  {
   "id": "U08-L09",
   "title": "残差",
   "minutes": 4,
   "html": "<div class=\"def\"><b>residual</b><br>The residual reveals a missed shock.</div><p>观测值减去拟合值后剩余的部分。</p><p>实际涨3%、拟合涨2%时残差为1个百分点；若连续同向偏离，可能漏掉了动态结构。</p><details class=\"card\"><summary>回忆上一节 · 最小二乘法</summary><p>选择系数令预测误差的平方和最小。用市场解释个股收益时，斜率对应敏感度，极端观测会因平方惩罚而格外有影响。</p></details><div class=\"muted small\">所属知识点 · 简单线性回归</div>",
   "checks": [
    "U08-CP-09"
   ]
  },
  {
   "id": "U08-L10",
   "title": "决定系数",
   "minutes": 5,
   "html": "<div class=\"def\"><b>coefficient of determination</b><br>The coefficient of determination measures fit.</div><p>含截距的样本内线性回归中，一减残差平方和除以总离差平方和。</p><p>高值说明拟合解释了较多变异，不能单独证明预测或因果。</p><h3>模拟案例 · 形成判断</h3><details class=\"card\"><summary>回看前面的推演</summary><p>假设200个候选指标实际都没有预测力，每个按5%水平检验，研究员只公布最好的一个。</p><p>即使彼此相关，按各检验的名义误报概率相加，也预期约有10个误报。</p><p>若各检验还相互独立，至少一次误报概率为1−0.95的200次方，超过99.99%。</p></details><p>预先登记候选集和留出期。检验均值时用估计值与原假设之差除以标准误得到t统计量，回归中还可用F检验联合限制。</p><h3>动手算 · 教学模拟</h3><p>含截距回归总离差平方和100，残差平方和25，决定系数按百分数报多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">100-(25) ≈ 75 %</div></details><div class=\"muted small\">所属知识点 · 简单线性回归</div>",
   "checks": [
    "U08-CP-10"
   ]
  }
 ],
 "questions": [
  {
   "id": "U08-CP-01",
   "type": "mc",
   "lesson": "U08-L01",
   "kp": "QM-5",
   "diff": 1,
   "stem": "哪一项最能解释 random sample（随机样本）？",
   "options": [
    "按明确的随机机制从总体抽取观察对象",
    "含截距的样本内线性回归中，一减残差平方和除以总离差平方和",
    "观测值减去拟合值后剩余的部分"
   ],
   "answer": 0,
   "explain": "按明确的随机机制从总体抽取观察对象。只找活跃用户回答满意度问卷会漏掉离开的客户，可按账户类型分层后分别随机抽取。",
   "check": true
  },
  {
   "id": "U08-CP-02",
   "type": "mc",
   "lesson": "U08-L02",
   "kp": "QM-5",
   "diff": 1,
   "stem": "哪一项最能解释 central limit theorem（中心极限定理）？",
   "options": [
    "在原假设成立时预设的误拒概率上限",
    "在独立同分布且方差有限等条件下，标准化的样本均值随样本扩大趋近正态",
    "观测值减去拟合值后剩余的部分"
   ],
   "answer": 1,
   "explain": "在独立同分布且方差有限等条件下，标准化的样本均值随样本扩大趋近正态。它描述均值的抽样分布，原始收益仍可偏斜。",
   "check": true
  },
  {
   "id": "U08-CP-03",
   "type": "mc",
   "lesson": "U08-L03",
   "kp": "QM-5",
   "diff": 1,
   "stem": "哪一项最能解释 standard error（标准误）？",
   "options": [
    "在原假设成立时预设的误拒概率上限",
    "观测值减去拟合值后剩余的部分",
    "估计量在重复抽样中的波动尺度"
   ],
   "answer": 2,
   "explain": "估计量在重复抽样中的波动尺度。独立样本均值的估计标准误等于样本标准差除以样本数平方根，样本翻四倍才约减半。",
   "check": true
  },
  {
   "id": "U08-CP-04",
   "type": "mc",
   "lesson": "U08-L04",
   "kp": "QM-5",
   "diff": 1,
   "stem": "哪一项最能解释 null hypothesis（原假设）？",
   "options": [
    "把待检验的基准说法写成可计算的条件，例如平均超额收益为零",
    "选择系数令预测误差的平方和最小",
    "含截距的样本内线性回归中，一减残差平方和除以总离差平方和"
   ],
   "answer": 0,
   "explain": "把待检验的基准说法写成可计算的条件，例如平均超额收益为零。未拒绝可能源于样本太少，不能据此证明策略完全无效。",
   "check": true
  },
  {
   "id": "U08-CP-05",
   "type": "mc",
   "lesson": "U08-L05",
   "kp": "QM-5",
   "diff": 1,
   "stem": "哪一项最能解释 significance level（显著性水平）？",
   "options": [
    "在独立同分布且方差有限等条件下，标准化的样本均值随样本扩大趋近正态",
    "原假设及统计模型成立时，出现当前这么极端或更极端统计量的概率",
    "在原假设成立时预设的误拒概率上限"
   ],
   "answer": 2,
   "explain": "在原假设成立时预设的误拒概率上限。设为5%仍可能误报，收紧门槛则可能增加漏掉真实效应的机会。",
   "check": true
  },
  {
   "id": "U08-CP-06",
   "type": "mc",
   "lesson": "U08-L06",
   "kp": "QM-5",
   "diff": 1,
   "stem": "哪一项最能解释 p-value（检验概率）？",
   "options": [
    "选择系数令预测误差的平方和最小",
    "含截距的样本内线性回归中，一减残差平方和除以总离差平方和",
    "原假设及统计模型成立时，出现当前这么极端或更极端统计量的概率"
   ],
   "answer": 2,
   "explain": "原假设及统计模型成立时，出现当前这么极端或更极端统计量的概率。得到0.03不能读成策略有97%概率赚钱，还要检查多重检验。",
   "check": true
  },
  {
   "id": "U08-CP-07",
   "type": "mc",
   "lesson": "U08-L07",
   "kp": "QM-5",
   "diff": 1,
   "stem": "哪一项最能解释 look-ahead bias（前视偏差）？",
   "options": [
    "原假设及统计模型成立时，出现当前这么极端或更极端统计量的概率",
    "在过去决策里用到当时尚未公开的事实",
    "把待检验的基准说法写成可计算的条件，例如平均超额收益为零"
   ],
   "answer": 1,
   "explain": "在过去决策里用到当时尚未公开的事实。年报会计年度截止日早于披露日，回测信号应按真实公告可用时间进入。",
   "check": true
  },
  {
   "id": "U08-CP-08",
   "type": "mc",
   "lesson": "U08-L08",
   "kp": "QM-6",
   "diff": 1,
   "stem": "哪一项最能解释 least squares（最小二乘法）？",
   "options": [
    "观测值减去拟合值后剩余的部分",
    "选择系数令预测误差的平方和最小",
    "把待检验的基准说法写成可计算的条件，例如平均超额收益为零"
   ],
   "answer": 1,
   "explain": "选择系数令预测误差的平方和最小。用市场解释个股收益时，斜率对应敏感度，极端观测会因平方惩罚而格外有影响。",
   "check": true
  },
  {
   "id": "U08-CP-09",
   "type": "mc",
   "lesson": "U08-L09",
   "kp": "QM-6",
   "diff": 1,
   "stem": "哪一项最能解释 residual（残差）？",
   "options": [
    "按明确的随机机制从总体抽取观察对象",
    "观测值减去拟合值后剩余的部分",
    "在独立同分布且方差有限等条件下，标准化的样本均值随样本扩大趋近正态"
   ],
   "answer": 1,
   "explain": "观测值减去拟合值后剩余的部分。实际涨3%、拟合涨2%时残差为1个百分点；若连续同向偏离，可能漏掉了动态结构。",
   "check": true
  },
  {
   "id": "U08-CP-10",
   "type": "mc",
   "lesson": "U08-L10",
   "kp": "QM-6",
   "diff": 1,
   "stem": "哪一项最能解释 coefficient of determination（决定系数）？",
   "options": [
    "含截距的样本内线性回归中，一减残差平方和除以总离差平方和",
    "估计量在重复抽样中的波动尺度",
    "选择系数令预测误差的平方和最小"
   ],
   "answer": 0,
   "explain": "含截距的样本内线性回归中，一减残差平方和除以总离差平方和。高值说明拟合解释了较多变异，不能单独证明预测或因果。",
   "check": true
  },
  {
   "id": "U08-MC-01",
   "type": "mc",
   "lesson": "U08-L01",
   "kp": "QM-5",
   "diff": 2,
   "stem": "只找活跃用户回答满意度问卷会漏掉离开的客户，可按账户类型分层后分别随机抽取。<br>这段话对应哪个概念？",
   "options": [
    "前视偏差",
    "检验概率",
    "随机样本"
   ],
   "answer": 2,
   "explain": "<b>随机样本</b>。只找活跃用户回答满意度问卷会漏掉离开的客户，可按账户类型分层后分别随机抽取。<br>随机样本：按明确的随机机制从总体抽取观察对象。<br>检验概率：原假设及统计模型成立时，出现当前这么极端或更极端统计量的概率。<br>前视偏差：在过去决策里用到当时尚未公开的事实。"
  },
  {
   "id": "U08-MC-02",
   "type": "mc",
   "lesson": "U08-L02",
   "kp": "QM-5",
   "diff": 2,
   "stem": "它描述均值的抽样分布，原始收益仍可偏斜。<br>这段话对应哪个概念？",
   "options": [
    "原假设",
    "中心极限定理",
    "标准误"
   ],
   "answer": 1,
   "explain": "<b>中心极限定理</b>。它描述均值的抽样分布，原始收益仍可偏斜。<br>中心极限定理：在独立同分布且方差有限等条件下，标准化的样本均值随样本扩大趋近正态。<br>标准误：估计量在重复抽样中的波动尺度。<br>原假设：把待检验的基准说法写成可计算的条件，例如平均超额收益为零。"
  },
  {
   "id": "U08-MC-03",
   "type": "mc",
   "lesson": "U08-L03",
   "kp": "QM-5",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>Dependence can increase the standard error.</i><br>其中的核心术语指什么？",
   "options": [
    "前视偏差",
    "残差",
    "标准误"
   ],
   "answer": 2,
   "explain": "<b>标准误</b>。独立样本均值的估计标准误等于样本标准差除以样本数平方根，样本翻四倍才约减半。<br>标准误：估计量在重复抽样中的波动尺度。<br>前视偏差：在过去决策里用到当时尚未公开的事实。<br>残差：观测值减去拟合值后剩余的部分。"
  },
  {
   "id": "U08-MC-04",
   "type": "mc",
   "lesson": "U08-L04",
   "kp": "QM-5",
   "diff": 2,
   "stem": "未拒绝可能源于样本太少，不能据此证明策略完全无效。<br>这段话对应哪个概念？",
   "options": [
    "标准误",
    "原假设",
    "检验概率"
   ],
   "answer": 1,
   "explain": "<b>原假设</b>。未拒绝可能源于样本太少，不能据此证明策略完全无效。<br>标准误：估计量在重复抽样中的波动尺度。<br>原假设：把待检验的基准说法写成可计算的条件，例如平均超额收益为零。<br>检验概率：原假设及统计模型成立时，出现当前这么极端或更极端统计量的概率。"
  },
  {
   "id": "U08-MC-05",
   "type": "mc",
   "lesson": "U08-L05",
   "kp": "QM-5",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Chosen probability bound on false rejection.",
   "options": [
    "coefficient of determination",
    "central limit theorem",
    "significance level"
   ],
   "answer": 2,
   "explain": "<b>显著性水平</b>。设为5%仍可能误报，收紧门槛则可能增加漏掉真实效应的机会。<br>中心极限定理：在独立同分布且方差有限等条件下，标准化的样本均值随样本扩大趋近正态。<br>显著性水平：在原假设成立时预设的误拒概率上限。<br>决定系数：含截距的样本内线性回归中，一减残差平方和除以总离差平方和。"
  },
  {
   "id": "U08-MC-06",
   "type": "mc",
   "lesson": "U08-L06",
   "kp": "QM-5",
   "diff": 2,
   "stem": "得到0.03不能读成策略有97%概率赚钱，还要检查多重检验。<br>这段话对应哪个概念？",
   "options": [
    "原假设",
    "前视偏差",
    "检验概率"
   ],
   "answer": 2,
   "explain": "<b>检验概率</b>。得到0.03不能读成策略有97%概率赚钱，还要检查多重检验。<br>原假设：把待检验的基准说法写成可计算的条件，例如平均超额收益为零。<br>检验概率：原假设及统计模型成立时，出现当前这么极端或更极端统计量的概率。<br>前视偏差：在过去决策里用到当时尚未公开的事实。"
  },
  {
   "id": "U08-MC-07",
   "type": "mc",
   "lesson": "U08-L07",
   "kp": "QM-5",
   "diff": 2,
   "stem": "年报会计年度截止日早于披露日，回测信号应按真实公告可用时间进入。<br>这段话对应哪个概念？",
   "options": [
    "前视偏差",
    "原假设",
    "检验概率"
   ],
   "answer": 0,
   "explain": "<b>前视偏差</b>。年报会计年度截止日早于披露日，回测信号应按真实公告可用时间进入。<br>原假设：把待检验的基准说法写成可计算的条件，例如平均超额收益为零。<br>检验概率：原假设及统计模型成立时，出现当前这么极端或更极端统计量的概率。<br>前视偏差：在过去决策里用到当时尚未公开的事实。"
  },
  {
   "id": "U08-MC-08",
   "type": "mc",
   "lesson": "U08-L08",
   "kp": "QM-6",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>Least squares gives large errors more weight.</i><br>其中的核心术语指什么？",
   "options": [
    "最小二乘法",
    "显著性水平",
    "前视偏差"
   ],
   "answer": 0,
   "explain": "<b>最小二乘法</b>。用市场解释个股收益时，斜率对应敏感度，极端观测会因平方惩罚而格外有影响。<br>显著性水平：在原假设成立时预设的误拒概率上限。<br>前视偏差：在过去决策里用到当时尚未公开的事实。<br>最小二乘法：选择系数令预测误差的平方和最小。"
  },
  {
   "id": "U08-MC-09",
   "type": "mc",
   "lesson": "U08-L09",
   "kp": "QM-6",
   "diff": 2,
   "stem": "实际涨3%、拟合涨2%时残差为1个百分点；若连续同向偏离，可能漏掉了动态结构。<br>这段话对应哪个概念？",
   "options": [
    "前视偏差",
    "残差",
    "标准误"
   ],
   "answer": 1,
   "explain": "<b>残差</b>。实际涨3%、拟合涨2%时残差为1个百分点；若连续同向偏离，可能漏掉了动态结构。<br>标准误：估计量在重复抽样中的波动尺度。<br>前视偏差：在过去决策里用到当时尚未公开的事实。<br>残差：观测值减去拟合值后剩余的部分。"
  },
  {
   "id": "U08-MC-10",
   "type": "mc",
   "lesson": "U08-L10",
   "kp": "QM-6",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Share of variation explained by a fitted model.",
   "options": [
    "coefficient of determination",
    "central limit theorem",
    "standard error"
   ],
   "answer": 0,
   "explain": "<b>决定系数</b>。高值说明拟合解释了较多变异，不能单独证明预测或因果。<br>中心极限定理：在独立同分布且方差有限等条件下，标准化的样本均值随样本扩大趋近正态。<br>标准误：估计量在重复抽样中的波动尺度。<br>决定系数：含截距的样本内线性回归中，一减残差平方和除以总离差平方和。"
  },
  {
   "id": "U08-CS-01",
   "type": "mc",
   "lesson": "U08-L10",
   "kp": "QM-6",
   "diff": 3,
   "stem": "对本案例「抽样、假设检验与简单回归」，最合理的判断是什么？",
   "options": [
    "只报告最高胜率",
    "冻结规则后用未参与筛选的时期验证",
    "不断改动验证期直到显著"
   ],
   "answer": 1,
   "explain": "冻结规则后用未参与筛选的时期验证。按明确的随机机制从总体抽取观察对象。只找活跃用户回答满意度问卷会漏掉离开的客户，可按账户类型分层后分别随机抽取。",
   "caseId": "main"
  },
  {
   "id": "U08-CS-02",
   "type": "mc",
   "lesson": "U08-L03",
   "kp": "QM-5",
   "diff": 2,
   "stem": "独立样本的标准差为12个百分点，样本量36，均值标准误是多少？",
   "options": [
    "2个百分点",
    "1.6个百分点",
    "2.4个百分点"
   ],
   "answer": 0,
   "explain": "12 ÷ (36)^0.5 ≈ 2 个百分点",
   "caseId": "main"
  },
  {
   "id": "U08-NUM-01",
   "kp": "QM-5",
   "type": "num",
   "lesson": "U08-L03",
   "stem": "独立样本的标准差为12个百分点，样本量144，均值标准误是多少？ 输入数值，保留两位小数。",
   "answer": 1.0,
   "tol": 0.00501,
   "unit": "个百分点",
   "explain": "12 ÷ (144)^0.5 ≈ 1 个百分点",
   "diff": 2
  },
  {
   "id": "U08-CS-03",
   "type": "mc",
   "lesson": "U08-L10",
   "kp": "QM-6",
   "diff": 2,
   "stem": "含截距回归总离差平方和100，残差平方和25，决定系数按百分数报多少？",
   "options": [
    "90%",
    "60%",
    "75%"
   ],
   "answer": 2,
   "explain": "100-(25) ≈ 75 %",
   "caseId": "main"
  },
  {
   "id": "U08-NUM-02",
   "kp": "QM-6",
   "type": "num",
   "lesson": "U08-L10",
   "stem": "含截距回归总离差平方和100，残差平方和60，决定系数按百分数报多少？ 输入数值，保留两位小数。",
   "answer": 40.0,
   "tol": 0.00501,
   "unit": "%",
   "explain": "100-(60) ≈ 40 %",
   "diff": 2
  },
  {
   "id": "U08-OPEN-01",
   "type": "open",
   "kp": "QM-6",
   "lesson": "U08-L10",
   "diff": 3,
   "stem": "研究员从数百个体育赛果指标中挑出一个能预测市场的规则。如何判断它是否只赢在筛选次数多？请用两条证据回应「只报告最高胜率」，并指出还需要哪些数据。",
   "reference": "冻结规则后用未参与筛选的时期验证。<br>假设200个候选指标实际都没有预测力，每个按5%水平检验，研究员只公布最好的一个。<br>即使彼此相关，按各检验的名义误报概率相加，也预期约有10个误报。<br>若各检验还相互独立，至少一次误报概率为1−0.95的200次方，超过99.99%。<br>预先登记候选集和留出期。检验均值时用估计值与原假设之差除以标准误得到t统计量，回归中还可用F检验联合限制。<br>可交付成果：做一次 p-hacking 实验：随机因子里能「发现」多少显著规律"
  }
 ],
 "cards": [
  {
   "id": "U08-C-01",
   "lesson": "U08-L01",
   "front": "只找活跃用户回答满意度问卷会漏掉离开的客户，可按账户类型分层后分别随机抽取。<br>这里最相关的概念是什么？",
   "back": "<b>随机样本</b> · random sample /ˈɹændəm ˈsæmpəl/<br>按明确的随机机制从总体抽取观察对象。"
  },
  {
   "id": "U08-C-02",
   "lesson": "U08-L02",
   "front": "它描述均值的抽样分布，原始收益仍可偏斜。<br>这里最相关的概念是什么？",
   "back": "<b>中心极限定理</b> · central limit theorem /ˈsɛntɹəl ˈlɪmət ˈθɪɹəm/<br>在独立同分布且方差有限等条件下，标准化的样本均值随样本扩大趋近正态。"
  },
  {
   "id": "U08-C-03",
   "lesson": "U08-L03",
   "front": "独立样本均值的估计标准误等于样本标准差除以样本数平方根，样本翻四倍才约减半。<br>这里最相关的概念是什么？",
   "back": "<b>标准误</b> · standard error /ˈstændɝd ˈɛɹɝ/<br>估计量在重复抽样中的波动尺度。"
  },
  {
   "id": "U08-C-04",
   "lesson": "U08-L04",
   "front": "未拒绝可能源于样本太少，不能据此证明策略完全无效。<br>这里最相关的概念是什么？",
   "back": "<b>原假设</b> · null hypothesis /ˈnəl haɪˈpɑθəsəs/<br>把待检验的基准说法写成可计算的条件，例如平均超额收益为零。"
  },
  {
   "id": "U08-C-05",
   "lesson": "U08-L05",
   "front": "设为5%仍可能误报，收紧门槛则可能增加漏掉真实效应的机会。<br>这里最相关的概念是什么？",
   "back": "<b>显著性水平</b> · significance level /səɡˈnɪfɪkəns ˈlɛvəl/<br>在原假设成立时预设的误拒概率上限。"
  },
  {
   "id": "U08-C-06",
   "lesson": "U08-L06",
   "front": "得到0.03不能读成策略有97%概率赚钱，还要检查多重检验。<br>这里最相关的概念是什么？",
   "back": "<b>检验概率</b> · p-value /ˈpi ˈvælju/<br>原假设及统计模型成立时，出现当前这么极端或更极端统计量的概率。"
  },
  {
   "id": "U08-C-07",
   "lesson": "U08-L07",
   "front": "年报会计年度截止日早于披露日，回测信号应按真实公告可用时间进入。<br>这里最相关的概念是什么？",
   "back": "<b>前视偏差</b> · look-ahead bias /ˈlʊk əˈhɛd ˈbaɪəs/<br>在过去决策里用到当时尚未公开的事实。"
  },
  {
   "id": "U08-C-08",
   "lesson": "U08-L08",
   "front": "用市场解释个股收益时，斜率对应敏感度，极端观测会因平方惩罚而格外有影响。<br>这里最相关的概念是什么？",
   "back": "<b>最小二乘法</b> · least squares /ˈlist ˈskwɛɹz/<br>选择系数令预测误差的平方和最小。"
  },
  {
   "id": "U08-C-09",
   "lesson": "U08-L09",
   "front": "实际涨3%、拟合涨2%时残差为1个百分点；若连续同向偏离，可能漏掉了动态结构。<br>这里最相关的概念是什么？",
   "back": "<b>残差</b> · residual /ɹɪˈzɪdʒuəl/<br>观测值减去拟合值后剩余的部分。"
  },
  {
   "id": "U08-C-10",
   "lesson": "U08-L10",
   "front": "高值说明拟合解释了较多变异，不能单独证明预测或因果。<br>这里最相关的概念是什么？",
   "back": "<b>决定系数</b> · coefficient of determination /ˌkoʊəˈfɪʃənt əv dɪˌtɝməˈneɪʃən/<br>含截距的样本内线性回归中，一减残差平方和除以总离差平方和。"
  }
 ],
 "terms": [
  {
   "id": "T-U08-01",
   "kp": "QM-5",
   "lesson": "U08-L01",
   "zh": "随机样本",
   "en": "random sample",
   "ipa": "/ˈɹændəm ˈsæmpəl/",
   "def_zh": "按明确的随机机制从总体抽取观察对象。只找活跃用户回答满意度问卷会漏掉离开的客户，可按账户类型分层后分别随机抽取。",
   "def_en": "Observations selected by chance.",
   "ex": "A random sample reduces selection problems."
  },
  {
   "id": "T-U08-02",
   "kp": "QM-5",
   "lesson": "U08-L02",
   "zh": "中心极限定理",
   "en": "central limit theorem",
   "ipa": "/ˈsɛntɹəl ˈlɪmət ˈθɪɹəm/",
   "def_zh": "在独立同分布且方差有限等条件下，标准化的样本均值随样本扩大趋近正态。它描述均值的抽样分布，原始收益仍可偏斜。",
   "def_en": "Normal approximation for standardized sample means.",
   "ex": "The central limit theorem concerns sample averages."
  },
  {
   "id": "T-U08-03",
   "kp": "QM-5",
   "lesson": "U08-L03",
   "zh": "标准误",
   "en": "standard error",
   "ipa": "/ˈstændɝd ˈɛɹɝ/",
   "def_zh": "估计量在重复抽样中的波动尺度。独立样本均值的估计标准误等于样本标准差除以样本数平方根，样本翻四倍才约减半。",
   "def_en": "Sampling variability of an estimator.",
   "ex": "Dependence can increase the standard error."
  },
  {
   "id": "T-U08-04",
   "kp": "QM-5",
   "lesson": "U08-L04",
   "zh": "原假设",
   "en": "null hypothesis",
   "ipa": "/ˈnəl haɪˈpɑθəsəs/",
   "def_zh": "把待检验的基准说法写成可计算的条件，例如平均超额收益为零。未拒绝可能源于样本太少，不能据此证明策略完全无效。",
   "def_en": "Baseline claim under examination.",
   "ex": "The null hypothesis sets a baseline."
  },
  {
   "id": "T-U08-05",
   "kp": "QM-5",
   "lesson": "U08-L05",
   "zh": "显著性水平",
   "en": "significance level",
   "ipa": "/səɡˈnɪfɪkəns ˈlɛvəl/",
   "def_zh": "在原假设成立时预设的误拒概率上限。设为5%仍可能误报，收紧门槛则可能增加漏掉真实效应的机会。",
   "def_en": "Chosen probability bound on false rejection.",
   "ex": "Choose the significance level before testing."
  },
  {
   "id": "T-U08-06",
   "kp": "QM-5",
   "lesson": "U08-L06",
   "zh": "检验概率",
   "en": "p-value",
   "ipa": "/ˈpi ˈvælju/",
   "def_zh": "原假设及统计模型成立时，出现当前这么极端或更极端统计量的概率。得到0.03不能读成策略有97%概率赚钱，还要检查多重检验。",
   "def_en": "Tail probability under the null model.",
   "ex": "A small p-value invites further scrutiny."
  },
  {
   "id": "T-U08-07",
   "kp": "QM-5",
   "lesson": "U08-L07",
   "zh": "前视偏差",
   "en": "look-ahead bias",
   "ipa": "/ˈlʊk əˈhɛd ˈbaɪəs/",
   "def_zh": "在过去决策里用到当时尚未公开的事实。年报会计年度截止日早于披露日，回测信号应按真实公告可用时间进入。",
   "def_en": "Use of future information in past decisions.",
   "ex": "Publication delays can create look-ahead bias."
  },
  {
   "id": "T-U08-08",
   "kp": "QM-6",
   "lesson": "U08-L08",
   "zh": "最小二乘法",
   "en": "least squares",
   "ipa": "/ˈlist ˈskwɛɹz/",
   "def_zh": "选择系数令预测误差的平方和最小。用市场解释个股收益时，斜率对应敏感度，极端观测会因平方惩罚而格外有影响。",
   "def_en": "Fitting by minimizing squared errors.",
   "ex": "Least squares gives large errors more weight."
  },
  {
   "id": "T-U08-09",
   "kp": "QM-6",
   "lesson": "U08-L09",
   "zh": "残差",
   "en": "residual",
   "ipa": "/ɹɪˈzɪdʒuəl/",
   "def_zh": "观测值减去拟合值后剩余的部分。实际涨3%、拟合涨2%时残差为1个百分点；若连续同向偏离，可能漏掉了动态结构。",
   "def_en": "Observed value less fitted value.",
   "ex": "The residual reveals a missed shock."
  },
  {
   "id": "T-U08-10",
   "kp": "QM-6",
   "lesson": "U08-L10",
   "zh": "决定系数",
   "en": "coefficient of determination",
   "ipa": "/ˌkoʊəˈfɪʃənt əv dɪˌtɝməˈneɪʃən/",
   "def_zh": "含截距的样本内线性回归中，一减残差平方和除以总离差平方和。高值说明拟合解释了较多变异，不能单独证明预测或因果。",
   "def_en": "Share of variation explained by a fitted model.",
   "ex": "The coefficient of determination measures fit."
  }
 ],
 "cases": {
  "main": "研究员从数百个体育赛果指标中挑出一个能预测市场的规则。如何判断它是否只赢在筛选次数多？<br>以下为教学模拟，按各题独立给定的数据作答。"
 },
 "summary": "<h1>抽样、假设检验与简单回归</h1><p>研究员从数百个体育赛果指标中挑出一个能预测市场的规则。如何判断它是否只赢在筛选次数多？</p><div class=\"tip\">冻结规则后用未参与筛选的时期验证。</div><p><b>随机样本</b>　按明确的随机机制从总体抽取观察对象。</p><p><b>中心极限定理</b>　在独立同分布且方差有限等条件下，标准化的样本均值随样本扩大趋近正态。</p><p><b>标准误</b>　估计量在重复抽样中的波动尺度。</p><p><b>原假设</b>　把待检验的基准说法写成可计算的条件，例如平均超额收益为零。</p><p><b>显著性水平</b>　在原假设成立时预设的误拒概率上限。</p><p><b>检验概率</b>　原假设及统计模型成立时，出现当前这么极端或更极端统计量的概率。</p><p><b>前视偏差</b>　在过去决策里用到当时尚未公开的事实。</p><p><b>最小二乘法</b>　选择系数令预测误差的平方和最小。</p><p><b>残差</b>　观测值减去拟合值后剩余的部分。</p><p><b>决定系数</b>　含截距的样本内线性回归中，一减残差平方和除以总离差平方和。</p><p>独立样本的标准差为12个百分点，样本量36，均值标准误是多少？</p><div class=\"formula\">12 ÷ (36)^0.5 ≈ 2 个百分点</div><p>含截距回归总离差平方和100，残差平方和25，决定系数按百分数报多少？</p><div class=\"formula\">100-(25) ≈ 75 %</div><h3>案例复盘 · 教学模拟</h3><p>假设200个候选指标实际都没有预测力，每个按5%水平检验，研究员只公布最好的一个。</p><p>即使彼此相关，按各检验的名义误报概率相加，也预期约有10个误报。</p><p>若各检验还相互独立，至少一次误报概率为1−0.95的200次方，超过99.99%。</p><p>预先登记候选集和留出期。检验均值时用估计值与原假设之差除以标准误得到t统计量，回归中还可用F检验联合限制。</p>",
 "weekend": {
  "minutes": 90,
  "html": "<h3>做一次 p-hacking 实验：随机因子里能「发现」多少显著规律</h3><p>先用以下模拟数据做两个独立的单元测试，再接入真实材料。公式中 x 代表题目变化的参数，** 表示乘方。</p><p>独立样本的标准差为12个百分点，样本量36，均值标准误是多少？</p><pre>12/x**0.5</pre><p>12 ÷ (36)^0.5 ≈ 2 个百分点</p><details><summary>独立样本的标准差为12个百分点，样本量144，均值标准误是多少？</summary>12 ÷ (144)^0.5 ≈ 1 个百分点</details><p>含截距回归总离差平方和100，残差平方和25，决定系数按百分数报多少？</p><pre>100-x</pre><p>100-(25) ≈ 75 %</p><details><summary>含截距回归总离差平方和100，残差平方和60，决定系数按百分数报多少？</summary>100-(60) ≈ 40 %</details><h3>研究记录</h3><p>研究员从数百个体育赛果指标中挑出一个能预测市场的规则。如何判断它是否只赢在筛选次数多？</p><p>列出原始数据、观察日期、计量单位和缺失项。改变一个假设，比较结论。将计算与解释分开保存，记录哪条证据会使你改变判断。</p>"
 },
 "sources": [
  [
   "Hypothesis Testing",
   "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/hypothesis-testing"
  ]
 ],
 "refs": "链接供案例背景或方法延伸阅读。练习数据均为模拟，未代表实际成交或投资建议。"
};
