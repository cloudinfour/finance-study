(window.FIN = window.FIN || {units:{}}).units.U04 = {
 "id": "U04",
 "title": "概率、分布与模拟",
 "subtitle": "Probability, Distributions & Simulation",
 "tagline": "案例推演与计算练习",
 "opening": "1998年长期资本管理公司陷入困境。一个模型连续几年没遇到大亏，风险团队应如何处理极端情景？",
 "points": [
  "QM-4"
 ],
 "lessons": [
  {
   "id": "U04-L01",
   "title": "期望值",
   "minutes": 5,
   "html": "<div class=\"def\"><b>expected value</b><br>A frequent win can coexist with negative expected value.</div><div class=\"hook\"><p>1998年长期资本管理公司陷入困境。一个模型连续几年没遇到大亏，风险团队应如何处理极端情景？</p></div><p>把每个可能结果乘以对应概率再相加。</p><p>若九成机会赚1元、一成机会亏12元，平均每次亏0.3元；最常出现的盈利并不代表长期平均。</p><h3>动手算 · 教学模拟</h3><p>盈利10元的概率为60%，其余情况下亏5元。单次期望损益多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">15 × (60) ÷ 100-5 ≈ 4 元</div></details><div class=\"muted small\">所属知识点 · 概率、分布与模拟</div>",
   "checks": [
    "U04-CP-01"
   ]
  },
  {
   "id": "U04-L02",
   "title": "条件概率",
   "minutes": 4,
   "html": "<div class=\"def\"><b>conditional probability</b><br>Conditional probability changes with the evidence.</div><p>把观察范围限定在已发生指定事件的样本内。</p><p>100家公司中20家降级，其中4家违约，已降级条件下的违约比例为4除以20。</p><h3>模拟案例 · 阅读数据</h3><p>某组合平时一天最多亏2万元。模型假设两类头寸出现严重损失的概率各1%，且相互独立。</p><details class=\"card\"><summary>回忆上一节 · 期望值</summary><p>把每个可能结果乘以对应概率再相加。若九成机会赚1元、一成机会亏12元，平均每次亏0.3元；最常出现的盈利并不代表长期平均。</p></details><div class=\"muted small\">所属知识点 · 概率、分布与模拟</div>",
   "checks": [
    "U04-CP-02"
   ]
  },
  {
   "id": "U04-L03",
   "title": "基础概率",
   "minutes": 4,
   "html": "<div class=\"def\"><b>base rate</b><br>Start with the base rate.</div><p>在引入新信号前，目标事件在有关群体中出现的频率。</p><p>违约本来很少时，哪怕报警系统误报率低，所有报警里仍可能多数为误报。</p><h3>想一想</h3><p>已知违约率2%，模型能识别九成违约客户，同时对正常客户有5%的误报率。报警后违约概率有多高？</p><details class=\"card\"><summary>对照推理过程</summary><p>想象10000名客户，真报警180次，误报490次。报警后违约概率为180÷670，约26.87%。先验很低，报警也不等于定论。</p></details><details class=\"card\"><summary>回忆上一节 · 条件概率</summary><p>把观察范围限定在已发生指定事件的样本内。100家公司中20家降级，其中4家违约，已降级条件下的违约比例为4除以20。</p></details><div class=\"muted small\">所属知识点 · 概率、分布与模拟</div>",
   "checks": [
    "U04-CP-03"
   ]
  },
  {
   "id": "U04-L04",
   "title": "全概率",
   "minutes": 5,
   "html": "<div class=\"def\"><b>total probability</b><br>Total probability combines all scenarios.</div><p>把样本划成互斥且穷尽的情景，再用情景概率加权各条件概率。</p><p>繁荣占八成、衰退占两成时，不能把两种环境的损失率简单各算一半。</p><h3>动手算 · 教学模拟</h3><p>正常期违约率1%，衰退期11%，衰退概率20%，无其他状态。无条件违约概率多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">1+0.1 × (20) ≈ 3 %</div></details><div class=\"muted small\">所属知识点 · 概率、分布与模拟</div>",
   "checks": [
    "U04-CP-04"
   ]
  },
  {
   "id": "U04-L05",
   "title": "后验概率",
   "minutes": 4,
   "html": "<div class=\"def\"><b>posterior probability</b><br>The alert changed our posterior probability.</div><p>用贝叶斯规则把基础概率与新证据结合。</p><p>100次报警中只有8次对应真实违约，看到报警后的经验违约概率就是8%，不是系统对违约的检出率。</p><h3>模拟案例 · 拆解问题</h3><details class=\"card\"><summary>回看前面的推演</summary><p>某组合平时一天最多亏2万元。模型假设两类头寸出现严重损失的概率各1%，且相互独立。</p></details><p>独立时两项同时受损概率为0.01%。若第一项受损时第二项受损概率升到40%，联合概率会怎样？</p><details class=\"card\"><summary>回忆上一节 · 全概率</summary><p>把样本划成互斥且穷尽的情景，再用情景概率加权各条件概率。繁荣占八成、衰退占两成时，不能把两种环境的损失率简单各算一半。</p></details><div class=\"muted small\">所属知识点 · 概率、分布与模拟</div>",
   "checks": [
    "U04-CP-05"
   ]
  },
  {
   "id": "U04-L06",
   "title": "二项分布",
   "minutes": 4,
   "html": "<div class=\"def\"><b>binomial distribution</b><br>A binomial distribution models the count of defaults.</div><p>描述固定次数独立试验中事件发生的总次数，每次概率相同。</p><p>十笔互不影响且风险相同的贷款可作简化示例，共同经济冲击会破坏独立性。</p><h3>想一想</h3><p>两个独立客户违约概率均为10%，恰好一人违约的概率是多少？</p><details class=\"card\"><summary>对照推理过程</summary><p>两种互斥路径各为0.1×0.9，合计18%。若两人同受一家雇主影响，独立假设就值得怀疑。</p></details><details class=\"card\"><summary>回忆上一节 · 后验概率</summary><p>用贝叶斯规则把基础概率与新证据结合。100次报警中只有8次对应真实违约，看到报警后的经验违约概率就是8%，不是系统对违约的检出率。</p></details><div class=\"muted small\">所属知识点 · 概率、分布与模拟</div>",
   "checks": [
    "U04-CP-06"
   ]
  },
  {
   "id": "U04-L07",
   "title": "正态分布",
   "minutes": 4,
   "html": "<div class=\"def\"><b>normal distribution</b><br>A normal distribution has symmetric tails.</div><p>关于均值对称的钟形分布，由均值和方差决定形状。</p><p>已知参数时约95%的观测落在均值两侧1.96个标准差内，别把它当均值的置信区间。</p><h3>模拟案例 · 验证假设</h3><details class=\"card\"><summary>回看前面的推演</summary><p>某组合平时一天最多亏2万元。模型假设两类头寸出现严重损失的概率各1%，且相互独立。</p><p>独立时两项同时受损概率为0.01%。若第一项受损时第二项受损概率升到40%，联合概率会怎样？</p></details><p>用第一项概率乘条件概率，得到0.4%，是原值的40倍。单项概率相同，组合尾部却完全不同。</p><details class=\"card\"><summary>回忆上一节 · 二项分布</summary><p>描述固定次数独立试验中事件发生的总次数，每次概率相同。十笔互不影响且风险相同的贷款可作简化示例，共同经济冲击会破坏独立性。</p></details><div class=\"muted small\">所属知识点 · 概率、分布与模拟</div>",
   "checks": [
    "U04-CP-07"
   ]
  },
  {
   "id": "U04-L08",
   "title": "对数正态分布",
   "minutes": 4,
   "html": "<div class=\"def\"><b>lognormal distribution</b><br>A lognormal distribution excludes negative prices.</div><p>变量取自然对数后服从正态分布，原变量只能为正。</p><p>若累计对数收益正态，正的初始价格乘以其指数后仍为正，但模型没有直接容纳归零。</p><h3>想一想</h3><p>置信区间和收益区间有何不同？</p><details class=\"card\"><summary>对照推理过程</summary><p>均值的近似区间用样本均值加减临界值乘标准误；单期收益的分散程度取决于收益标准差。增加样本能改善均值估计，却不会自动降低下一期风险。</p></details><details class=\"card\"><summary>回忆上一节 · 正态分布</summary><p>关于均值对称的钟形分布，由均值和方差决定形状。已知参数时约95%的观测落在均值两侧1.96个标准差内，别把它当均值的置信区间。</p></details><div class=\"muted small\">所属知识点 · 概率、分布与模拟</div>",
   "checks": [
    "U04-CP-08"
   ]
  },
  {
   "id": "U04-L09",
   "title": "肥尾",
   "minutes": 4,
   "html": "<div class=\"def\"><b>fat tails</b><br>Fat tails increase extreme event risk.</div><p>相对选定基准，远离中心的极端结果出现得更频繁。</p><p>用相同方差的正态模型拟合危机损失时，最坏几个观测可能被严重低估。</p><details class=\"card\"><summary>回忆上一节 · 对数正态分布</summary><p>变量取自然对数后服从正态分布，原变量只能为正。若累计对数收益正态，正的初始价格乘以其指数后仍为正，但模型没有直接容纳归零。</p></details><div class=\"muted small\">所属知识点 · 概率、分布与模拟</div>",
   "checks": [
    "U04-CP-09"
   ]
  },
  {
   "id": "U04-L10",
   "title": "蒙特卡洛模拟",
   "minutes": 5,
   "html": "<div class=\"def\"><b>Monte Carlo simulation</b><br>Monte Carlo simulation needs explicit assumptions.</div><p>按设定的分布和依赖关系反复生成路径，统计结果分位数。</p><p>历史模拟则重用过去的冲击；比较两者时固定期限、头寸与随机种子，并单列模型外压力。</p><h3>模拟案例 · 形成判断</h3><details class=\"card\"><summary>回看前面的推演</summary><p>某组合平时一天最多亏2万元。模型假设两类头寸出现严重损失的概率各1%，且相互独立。</p><p>独立时两项同时受损概率为0.01%。若第一项受损时第二项受损概率升到40%，联合概率会怎样？</p><p>用第一项概率乘条件概率，得到0.4%，是原值的40倍。单项概率相同，组合尾部却完全不同。</p></details><p>重采样时保留同日各头寸的联合变动，再模拟融资收紧。随机模拟跑得更多只会减小抽样误差，不能修正错误的独立性假设。</p><h3>回到开场问题</h3><p>1998年长期资本管理公司陷入困境。一个模型连续几年没遇到大亏，风险团队应如何处理极端情景？</p><div class=\"tip\">保留超出历史样本的联合冲击。</div><p>复盘时排除两种误读：① 给没见过的结果赋零概率；② 增加同一正态模型的抽样次数即可。用本节笔记记录你的判断依据。</p><div class=\"muted small\">所属知识点 · 概率、分布与模拟</div>",
   "checks": [
    "U04-CP-10"
   ]
  }
 ],
 "questions": [
  {
   "id": "U04-CP-01",
   "type": "mc",
   "lesson": "U04-L01",
   "kp": "QM-4",
   "diff": 1,
   "stem": "哪一项最能解释 expected value（期望值）？",
   "options": [
    "把每个可能结果乘以对应概率再相加",
    "把观察范围限定在已发生指定事件的样本内",
    "用贝叶斯规则把基础概率与新证据结合"
   ],
   "answer": 0,
   "explain": "把每个可能结果乘以对应概率再相加。若九成机会赚1元、一成机会亏12元，平均每次亏0.3元；最常出现的盈利并不代表长期平均。",
   "check": true
  },
  {
   "id": "U04-CP-02",
   "type": "mc",
   "lesson": "U04-L02",
   "kp": "QM-4",
   "diff": 1,
   "stem": "哪一项最能解释 conditional probability（条件概率）？",
   "options": [
    "把样本划成互斥且穷尽的情景，再用情景概率加权各条件概率",
    "描述固定次数独立试验中事件发生的总次数，每次概率相同",
    "把观察范围限定在已发生指定事件的样本内"
   ],
   "answer": 2,
   "explain": "把观察范围限定在已发生指定事件的样本内。100家公司中20家降级，其中4家违约，已降级条件下的违约比例为4除以20。",
   "check": true
  },
  {
   "id": "U04-CP-03",
   "type": "mc",
   "lesson": "U04-L03",
   "kp": "QM-4",
   "diff": 1,
   "stem": "哪一项最能解释 base rate（基础概率）？",
   "options": [
    "在引入新信号前，目标事件在有关群体中出现的频率",
    "用贝叶斯规则把基础概率与新证据结合",
    "把每个可能结果乘以对应概率再相加"
   ],
   "answer": 0,
   "explain": "在引入新信号前，目标事件在有关群体中出现的频率。违约本来很少时，哪怕报警系统误报率低，所有报警里仍可能多数为误报。",
   "check": true
  },
  {
   "id": "U04-CP-04",
   "type": "mc",
   "lesson": "U04-L04",
   "kp": "QM-4",
   "diff": 1,
   "stem": "哪一项最能解释 total probability（全概率）？",
   "options": [
    "用贝叶斯规则把基础概率与新证据结合",
    "描述固定次数独立试验中事件发生的总次数，每次概率相同",
    "把样本划成互斥且穷尽的情景，再用情景概率加权各条件概率"
   ],
   "answer": 2,
   "explain": "把样本划成互斥且穷尽的情景，再用情景概率加权各条件概率。繁荣占八成、衰退占两成时，不能把两种环境的损失率简单各算一半。",
   "check": true
  },
  {
   "id": "U04-CP-05",
   "type": "mc",
   "lesson": "U04-L05",
   "kp": "QM-4",
   "diff": 1,
   "stem": "哪一项最能解释 posterior probability（后验概率）？",
   "options": [
    "关于均值对称的钟形分布，由均值和方差决定形状",
    "描述固定次数独立试验中事件发生的总次数，每次概率相同",
    "用贝叶斯规则把基础概率与新证据结合"
   ],
   "answer": 2,
   "explain": "用贝叶斯规则把基础概率与新证据结合。100次报警中只有8次对应真实违约，看到报警后的经验违约概率就是8%，不是系统对违约的检出率。",
   "check": true
  },
  {
   "id": "U04-CP-06",
   "type": "mc",
   "lesson": "U04-L06",
   "kp": "QM-4",
   "diff": 1,
   "stem": "哪一项最能解释 binomial distribution（二项分布）？",
   "options": [
    "变量取自然对数后服从正态分布，原变量只能为正",
    "把样本划成互斥且穷尽的情景，再用情景概率加权各条件概率",
    "描述固定次数独立试验中事件发生的总次数，每次概率相同"
   ],
   "answer": 2,
   "explain": "描述固定次数独立试验中事件发生的总次数，每次概率相同。十笔互不影响且风险相同的贷款可作简化示例，共同经济冲击会破坏独立性。",
   "check": true
  },
  {
   "id": "U04-CP-07",
   "type": "mc",
   "lesson": "U04-L07",
   "kp": "QM-4",
   "diff": 1,
   "stem": "哪一项最能解释 normal distribution（正态分布）？",
   "options": [
    "用贝叶斯规则把基础概率与新证据结合",
    "相对选定基准，远离中心的极端结果出现得更频繁",
    "关于均值对称的钟形分布，由均值和方差决定形状"
   ],
   "answer": 2,
   "explain": "关于均值对称的钟形分布，由均值和方差决定形状。已知参数时约95%的观测落在均值两侧1.96个标准差内，别把它当均值的置信区间。",
   "check": true
  },
  {
   "id": "U04-CP-08",
   "type": "mc",
   "lesson": "U04-L08",
   "kp": "QM-4",
   "diff": 1,
   "stem": "哪一项最能解释 lognormal distribution（对数正态分布）？",
   "options": [
    "变量取自然对数后服从正态分布，原变量只能为正",
    "把每个可能结果乘以对应概率再相加",
    "用贝叶斯规则把基础概率与新证据结合"
   ],
   "answer": 0,
   "explain": "变量取自然对数后服从正态分布，原变量只能为正。若累计对数收益正态，正的初始价格乘以其指数后仍为正，但模型没有直接容纳归零。",
   "check": true
  },
  {
   "id": "U04-CP-09",
   "type": "mc",
   "lesson": "U04-L09",
   "kp": "QM-4",
   "diff": 1,
   "stem": "哪一项最能解释 fat tails（肥尾）？",
   "options": [
    "相对选定基准，远离中心的极端结果出现得更频繁",
    "把样本划成互斥且穷尽的情景，再用情景概率加权各条件概率",
    "按设定的分布和依赖关系反复生成路径，统计结果分位数"
   ],
   "answer": 0,
   "explain": "相对选定基准，远离中心的极端结果出现得更频繁。用相同方差的正态模型拟合危机损失时，最坏几个观测可能被严重低估。",
   "check": true
  },
  {
   "id": "U04-CP-10",
   "type": "mc",
   "lesson": "U04-L10",
   "kp": "QM-4",
   "diff": 1,
   "stem": "哪一项最能解释 Monte Carlo simulation（蒙特卡洛模拟）？",
   "options": [
    "关于均值对称的钟形分布，由均值和方差决定形状",
    "按设定的分布和依赖关系反复生成路径，统计结果分位数",
    "用贝叶斯规则把基础概率与新证据结合"
   ],
   "answer": 1,
   "explain": "按设定的分布和依赖关系反复生成路径，统计结果分位数。历史模拟则重用过去的冲击；比较两者时固定期限、头寸与随机种子，并单列模型外压力。",
   "check": true
  },
  {
   "id": "U04-MC-01",
   "type": "mc",
   "lesson": "U04-L01",
   "kp": "QM-4",
   "diff": 2,
   "stem": "若九成机会赚1元、一成机会亏12元，平均每次亏0.3元；最常出现的盈利并不代表长期平均。<br>这段话对应哪个概念？",
   "options": [
    "二项分布",
    "期望值",
    "后验概率"
   ],
   "answer": 1,
   "explain": "<b>期望值</b>。若九成机会赚1元、一成机会亏12元，平均每次亏0.3元；最常出现的盈利并不代表长期平均。<br>期望值：把每个可能结果乘以对应概率再相加。<br>后验概率：用贝叶斯规则把基础概率与新证据结合。<br>二项分布：描述固定次数独立试验中事件发生的总次数，每次概率相同。"
  },
  {
   "id": "U04-MC-02",
   "type": "mc",
   "lesson": "U04-L02",
   "kp": "QM-4",
   "diff": 2,
   "stem": "100家公司中20家降级，其中4家违约，已降级条件下的违约比例为4除以20。<br>这段话对应哪个概念？",
   "options": [
    "期望值",
    "基础概率",
    "条件概率"
   ],
   "answer": 2,
   "explain": "<b>条件概率</b>。100家公司中20家降级，其中4家违约，已降级条件下的违约比例为4除以20。<br>期望值：把每个可能结果乘以对应概率再相加。<br>条件概率：把观察范围限定在已发生指定事件的样本内。<br>基础概率：在引入新信号前，目标事件在有关群体中出现的频率。"
  },
  {
   "id": "U04-MC-03",
   "type": "mc",
   "lesson": "U04-L03",
   "kp": "QM-4",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>Start with the base rate.</i><br>其中的核心术语指什么？",
   "options": [
    "蒙特卡洛模拟",
    "肥尾",
    "基础概率"
   ],
   "answer": 2,
   "explain": "<b>基础概率</b>。违约本来很少时，哪怕报警系统误报率低，所有报警里仍可能多数为误报。<br>基础概率：在引入新信号前，目标事件在有关群体中出现的频率。<br>肥尾：相对选定基准，远离中心的极端结果出现得更频繁。<br>蒙特卡洛模拟：按设定的分布和依赖关系反复生成路径，统计结果分位数。"
  },
  {
   "id": "U04-MC-04",
   "type": "mc",
   "lesson": "U04-L04",
   "kp": "QM-4",
   "diff": 2,
   "stem": "繁荣占八成、衰退占两成时，不能把两种环境的损失率简单各算一半。<br>这段话对应哪个概念？",
   "options": [
    "后验概率",
    "全概率",
    "基础概率"
   ],
   "answer": 1,
   "explain": "<b>全概率</b>。繁荣占八成、衰退占两成时，不能把两种环境的损失率简单各算一半。<br>基础概率：在引入新信号前，目标事件在有关群体中出现的频率。<br>全概率：把样本划成互斥且穷尽的情景，再用情景概率加权各条件概率。<br>后验概率：用贝叶斯规则把基础概率与新证据结合。"
  },
  {
   "id": "U04-MC-05",
   "type": "mc",
   "lesson": "U04-L05",
   "kp": "QM-4",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Probability updated with evidence.",
   "options": [
    "fat tails",
    "total probability",
    "posterior probability"
   ],
   "answer": 2,
   "explain": "<b>后验概率</b>。100次报警中只有8次对应真实违约，看到报警后的经验违约概率就是8%，不是系统对违约的检出率。<br>全概率：把样本划成互斥且穷尽的情景，再用情景概率加权各条件概率。<br>后验概率：用贝叶斯规则把基础概率与新证据结合。<br>肥尾：相对选定基准，远离中心的极端结果出现得更频繁。"
  },
  {
   "id": "U04-MC-06",
   "type": "mc",
   "lesson": "U04-L06",
   "kp": "QM-4",
   "diff": 2,
   "stem": "十笔互不影响且风险相同的贷款可作简化示例，共同经济冲击会破坏独立性。<br>这段话对应哪个概念？",
   "options": [
    "二项分布",
    "正态分布",
    "对数正态分布"
   ],
   "answer": 0,
   "explain": "<b>二项分布</b>。十笔互不影响且风险相同的贷款可作简化示例，共同经济冲击会破坏独立性。<br>二项分布：描述固定次数独立试验中事件发生的总次数，每次概率相同。<br>正态分布：关于均值对称的钟形分布，由均值和方差决定形状。<br>对数正态分布：变量取自然对数后服从正态分布，原变量只能为正。"
  },
  {
   "id": "U04-MC-07",
   "type": "mc",
   "lesson": "U04-L07",
   "kp": "QM-4",
   "diff": 2,
   "stem": "已知参数时约95%的观测落在均值两侧1.96个标准差内，别把它当均值的置信区间。<br>这段话对应哪个概念？",
   "options": [
    "全概率",
    "正态分布",
    "蒙特卡洛模拟"
   ],
   "answer": 1,
   "explain": "<b>正态分布</b>。已知参数时约95%的观测落在均值两侧1.96个标准差内，别把它当均值的置信区间。<br>全概率：把样本划成互斥且穷尽的情景，再用情景概率加权各条件概率。<br>正态分布：关于均值对称的钟形分布，由均值和方差决定形状。<br>蒙特卡洛模拟：按设定的分布和依赖关系反复生成路径，统计结果分位数。"
  },
  {
   "id": "U04-MC-08",
   "type": "mc",
   "lesson": "U04-L08",
   "kp": "QM-4",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>A lognormal distribution excludes negative prices.</i><br>其中的核心术语指什么？",
   "options": [
    "全概率",
    "对数正态分布",
    "期望值"
   ],
   "answer": 1,
   "explain": "<b>对数正态分布</b>。若累计对数收益正态，正的初始价格乘以其指数后仍为正，但模型没有直接容纳归零。<br>期望值：把每个可能结果乘以对应概率再相加。<br>全概率：把样本划成互斥且穷尽的情景，再用情景概率加权各条件概率。<br>对数正态分布：变量取自然对数后服从正态分布，原变量只能为正。"
  },
  {
   "id": "U04-MC-09",
   "type": "mc",
   "lesson": "U04-L09",
   "kp": "QM-4",
   "diff": 2,
   "stem": "用相同方差的正态模型拟合危机损失时，最坏几个观测可能被严重低估。<br>这段话对应哪个概念？",
   "options": [
    "肥尾",
    "二项分布",
    "条件概率"
   ],
   "answer": 0,
   "explain": "<b>肥尾</b>。用相同方差的正态模型拟合危机损失时，最坏几个观测可能被严重低估。<br>条件概率：把观察范围限定在已发生指定事件的样本内。<br>二项分布：描述固定次数独立试验中事件发生的总次数，每次概率相同。<br>肥尾：相对选定基准，远离中心的极端结果出现得更频繁。"
  },
  {
   "id": "U04-MC-10",
   "type": "mc",
   "lesson": "U04-L10",
   "kp": "QM-4",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Repeated sampling from a specified model.",
   "options": [
    "expected value",
    "Monte Carlo simulation",
    "lognormal distribution"
   ],
   "answer": 1,
   "explain": "<b>蒙特卡洛模拟</b>。历史模拟则重用过去的冲击；比较两者时固定期限、头寸与随机种子，并单列模型外压力。<br>期望值：把每个可能结果乘以对应概率再相加。<br>对数正态分布：变量取自然对数后服从正态分布，原变量只能为正。<br>蒙特卡洛模拟：按设定的分布和依赖关系反复生成路径，统计结果分位数。"
  },
  {
   "id": "U04-CS-01",
   "type": "mc",
   "lesson": "U04-L10",
   "kp": "QM-4",
   "diff": 3,
   "stem": "对本案例「概率、分布与模拟」，最合理的判断是什么？",
   "options": [
    "保留超出历史样本的联合冲击",
    "给没见过的结果赋零概率",
    "增加同一正态模型的抽样次数即可"
   ],
   "answer": 0,
   "explain": "保留超出历史样本的联合冲击。把每个可能结果乘以对应概率再相加。若九成机会赚1元、一成机会亏12元，平均每次亏0.3元；最常出现的盈利并不代表长期平均。",
   "caseId": "main"
  },
  {
   "id": "U04-CS-02",
   "type": "mc",
   "lesson": "U04-L04",
   "kp": "QM-4",
   "diff": 2,
   "stem": "正常期违约率1%，衰退期11%，衰退概率20%，无其他状态。无条件违约概率多少？",
   "options": [
    "2.4%",
    "3.6%",
    "3%"
   ],
   "answer": 2,
   "explain": "1+0.1 × (20) ≈ 3 %",
   "caseId": "main"
  },
  {
   "id": "U04-NUM-01",
   "kp": "QM-4",
   "type": "num",
   "lesson": "U04-L04",
   "stem": "正常期违约率1%，衰退期11%，衰退概率40%，无其他状态。无条件违约概率多少？ 输入数值，保留两位小数。",
   "answer": 5.0,
   "tol": 0.00501,
   "unit": "%",
   "explain": "1+0.1 × (40) ≈ 5 %",
   "diff": 2
  },
  {
   "id": "U04-CS-03",
   "type": "mc",
   "lesson": "U04-L01",
   "kp": "QM-4",
   "diff": 2,
   "stem": "盈利10元的概率为60%，其余情况下亏5元。单次期望损益多少？",
   "options": [
    "4元",
    "5.6元",
    "4.8元"
   ],
   "answer": 0,
   "explain": "15 × (60) ÷ 100-5 ≈ 4 元",
   "caseId": "main"
  },
  {
   "id": "U04-NUM-02",
   "kp": "QM-4",
   "type": "num",
   "lesson": "U04-L01",
   "stem": "盈利10元的概率为80%，其余情况下亏5元。单次期望损益多少？ 输入数值，保留两位小数。",
   "answer": 7.0,
   "tol": 0.00501,
   "unit": "元",
   "explain": "15 × (80) ÷ 100-5 ≈ 7 元",
   "diff": 2
  },
  {
   "id": "U04-OPEN-01",
   "type": "open",
   "kp": "QM-4",
   "lesson": "U04-L10",
   "diff": 3,
   "stem": "1998年长期资本管理公司陷入困境。一个模型连续几年没遇到大亏，风险团队应如何处理极端情景？请用两条证据回应「给没见过的结果赋零概率」，并指出还需要哪些数据。",
   "reference": "保留超出历史样本的联合冲击。<br>某组合平时一天最多亏2万元。模型假设两类头寸出现严重损失的概率各1%，且相互独立。<br>独立时两项同时受损概率为0.01%。若第一项受损时第二项受损概率升到40%，联合概率会怎样？<br>用第一项概率乘条件概率，得到0.4%，是原值的40倍。单项概率相同，组合尾部却完全不同。<br>重采样时保留同日各头寸的联合变动，再模拟融资收紧。随机模拟跑得更多只会减小抽样误差，不能修正错误的独立性假设。<br>可交付成果：★ 蒙特卡洛模拟：正态 vs 肥尾假设下的退休资金耗尽概率"
  }
 ],
 "cards": [
  {
   "id": "U04-C-01",
   "lesson": "U04-L01",
   "front": "若九成机会赚1元、一成机会亏12元，平均每次亏0.3元；最常出现的盈利并不代表长期平均。<br>这里最相关的概念是什么？",
   "back": "<b>期望值</b> · expected value /ɪkˈspɛktɪd ˈvælju/<br>把每个可能结果乘以对应概率再相加。"
  },
  {
   "id": "U04-C-02",
   "lesson": "U04-L02",
   "front": "100家公司中20家降级，其中4家违约，已降级条件下的违约比例为4除以20。<br>这里最相关的概念是什么？",
   "back": "<b>条件概率</b> · conditional probability /kənˈdɪʃənəl ˌpɹɑbəˈbɪləˌti/<br>把观察范围限定在已发生指定事件的样本内。"
  },
  {
   "id": "U04-C-03",
   "lesson": "U04-L03",
   "front": "违约本来很少时，哪怕报警系统误报率低，所有报警里仍可能多数为误报。<br>这里最相关的概念是什么？",
   "back": "<b>基础概率</b> · base rate /ˈbeɪs ˈɹeɪt/<br>在引入新信号前，目标事件在有关群体中出现的频率。"
  },
  {
   "id": "U04-C-04",
   "lesson": "U04-L04",
   "front": "繁荣占八成、衰退占两成时，不能把两种环境的损失率简单各算一半。<br>这里最相关的概念是什么？",
   "back": "<b>全概率</b> · total probability /ˈtoʊtəl ˌpɹɑbəˈbɪləˌti/<br>把样本划成互斥且穷尽的情景，再用情景概率加权各条件概率。"
  },
  {
   "id": "U04-C-05",
   "lesson": "U04-L05",
   "front": "100次报警中只有8次对应真实违约，看到报警后的经验违约概率就是8%，不是系统对违约的检出率。<br>这里最相关的概念是什么？",
   "back": "<b>后验概率</b> · posterior probability /ˌpɔˈstɪɹjɝ ˌpɹɑbəˈbɪləˌti/<br>用贝叶斯规则把基础概率与新证据结合。"
  },
  {
   "id": "U04-C-06",
   "lesson": "U04-L06",
   "front": "十笔互不影响且风险相同的贷款可作简化示例，共同经济冲击会破坏独立性。<br>这里最相关的概念是什么？",
   "back": "<b>二项分布</b> · binomial distribution /baɪˈnoʊmiəl ˌdɪstɹəbˈjuʃən/<br>描述固定次数独立试验中事件发生的总次数，每次概率相同。"
  },
  {
   "id": "U04-C-07",
   "lesson": "U04-L07",
   "front": "已知参数时约95%的观测落在均值两侧1.96个标准差内，别把它当均值的置信区间。<br>这里最相关的概念是什么？",
   "back": "<b>正态分布</b> · normal distribution /ˈnɔɹməl ˌdɪstɹəbˈjuʃən/<br>关于均值对称的钟形分布，由均值和方差决定形状。"
  },
  {
   "id": "U04-C-08",
   "lesson": "U04-L08",
   "front": "若累计对数收益正态，正的初始价格乘以其指数后仍为正，但模型没有直接容纳归零。<br>这里最相关的概念是什么？",
   "back": "<b>对数正态分布</b> · lognormal distribution /ˌlɔɡˈnɔɹməl ˌdɪstɹəbˈjuʃən/<br>变量取自然对数后服从正态分布，原变量只能为正。"
  },
  {
   "id": "U04-C-09",
   "lesson": "U04-L09",
   "front": "用相同方差的正态模型拟合危机损失时，最坏几个观测可能被严重低估。<br>这里最相关的概念是什么？",
   "back": "<b>肥尾</b> · fat tails /ˈfæt ˈteɪlz/<br>相对选定基准，远离中心的极端结果出现得更频繁。"
  },
  {
   "id": "U04-C-10",
   "lesson": "U04-L10",
   "front": "历史模拟则重用过去的冲击；比较两者时固定期限、头寸与随机种子，并单列模型外压力。<br>这里最相关的概念是什么？",
   "back": "<b>蒙特卡洛模拟</b> · Monte Carlo simulation /ˈmɑnti ˈkɑɹloʊ ˌsɪmjəˈleɪʃən/<br>按设定的分布和依赖关系反复生成路径，统计结果分位数。"
  }
 ],
 "terms": [
  {
   "id": "T-U04-01",
   "kp": "QM-4",
   "lesson": "U04-L01",
   "zh": "期望值",
   "en": "expected value",
   "ipa": "/ɪkˈspɛktɪd ˈvælju/",
   "def_zh": "把每个可能结果乘以对应概率再相加。若九成机会赚1元、一成机会亏12元，平均每次亏0.3元；最常出现的盈利并不代表长期平均。",
   "def_en": "Probability weighted average outcome.",
   "ex": "A frequent win can coexist with negative expected value."
  },
  {
   "id": "T-U04-02",
   "kp": "QM-4",
   "lesson": "U04-L02",
   "zh": "条件概率",
   "en": "conditional probability",
   "ipa": "/kənˈdɪʃənəl ˌpɹɑbəˈbɪləˌti/",
   "def_zh": "把观察范围限定在已发生指定事件的样本内。100家公司中20家降级，其中4家违约，已降级条件下的违约比例为4除以20。",
   "def_en": "Chance of an event given evidence.",
   "ex": "Conditional probability changes with the evidence."
  },
  {
   "id": "T-U04-03",
   "kp": "QM-4",
   "lesson": "U04-L03",
   "zh": "基础概率",
   "en": "base rate",
   "ipa": "/ˈbeɪs ˈɹeɪt/",
   "def_zh": "在引入新信号前，目标事件在有关群体中出现的频率。违约本来很少时，哪怕报警系统误报率低，所有报警里仍可能多数为误报。",
   "def_en": "Frequency before observing new evidence.",
   "ex": "Start with the base rate."
  },
  {
   "id": "T-U04-04",
   "kp": "QM-4",
   "lesson": "U04-L04",
   "zh": "全概率",
   "en": "total probability",
   "ipa": "/ˈtoʊtəl ˌpɹɑbəˈbɪləˌti/",
   "def_zh": "把样本划成互斥且穷尽的情景，再用情景概率加权各条件概率。繁荣占八成、衰退占两成时，不能把两种环境的损失率简单各算一半。",
   "def_en": "Probability summed across exhaustive scenarios.",
   "ex": "Total probability combines all scenarios."
  },
  {
   "id": "T-U04-05",
   "kp": "QM-4",
   "lesson": "U04-L05",
   "zh": "后验概率",
   "en": "posterior probability",
   "ipa": "/ˌpɔˈstɪɹjɝ ˌpɹɑbəˈbɪləˌti/",
   "def_zh": "用贝叶斯规则把基础概率与新证据结合。100次报警中只有8次对应真实违约，看到报警后的经验违约概率就是8%，不是系统对违约的检出率。",
   "def_en": "Probability updated with evidence.",
   "ex": "The alert changed our posterior probability."
  },
  {
   "id": "T-U04-06",
   "kp": "QM-4",
   "lesson": "U04-L06",
   "zh": "二项分布",
   "en": "binomial distribution",
   "ipa": "/baɪˈnoʊmiəl ˌdɪstɹəbˈjuʃən/",
   "def_zh": "描述固定次数独立试验中事件发生的总次数，每次概率相同。十笔互不影响且风险相同的贷款可作简化示例，共同经济冲击会破坏独立性。",
   "def_en": "Success count in independent identical trials.",
   "ex": "A binomial distribution models the count of defaults."
  },
  {
   "id": "T-U04-07",
   "kp": "QM-4",
   "lesson": "U04-L07",
   "zh": "正态分布",
   "en": "normal distribution",
   "ipa": "/ˈnɔɹməl ˌdɪstɹəbˈjuʃən/",
   "def_zh": "关于均值对称的钟形分布，由均值和方差决定形状。已知参数时约95%的观测落在均值两侧1.96个标准差内，别把它当均值的置信区间。",
   "def_en": "Symmetric bell shaped probability law.",
   "ex": "A normal distribution has symmetric tails."
  },
  {
   "id": "T-U04-08",
   "kp": "QM-4",
   "lesson": "U04-L08",
   "zh": "对数正态分布",
   "en": "lognormal distribution",
   "ipa": "/ˌlɔɡˈnɔɹməl ˌdɪstɹəbˈjuʃən/",
   "def_zh": "变量取自然对数后服从正态分布，原变量只能为正。若累计对数收益正态，正的初始价格乘以其指数后仍为正，但模型没有直接容纳归零。",
   "def_en": "Distribution with normally distributed logarithms.",
   "ex": "A lognormal distribution excludes negative prices."
  },
  {
   "id": "T-U04-09",
   "kp": "QM-4",
   "lesson": "U04-L09",
   "zh": "肥尾",
   "en": "fat tails",
   "ipa": "/ˈfæt ˈteɪlz/",
   "def_zh": "相对选定基准，远离中心的极端结果出现得更频繁。用相同方差的正态模型拟合危机损失时，最坏几个观测可能被严重低估。",
   "def_en": "Relatively high probabilities of extreme outcomes.",
   "ex": "Fat tails increase extreme event risk."
  },
  {
   "id": "T-U04-10",
   "kp": "QM-4",
   "lesson": "U04-L10",
   "zh": "蒙特卡洛模拟",
   "en": "Monte Carlo simulation",
   "ipa": "/ˈmɑnti ˈkɑɹloʊ ˌsɪmjəˈleɪʃən/",
   "def_zh": "按设定的分布和依赖关系反复生成路径，统计结果分位数。历史模拟则重用过去的冲击；比较两者时固定期限、头寸与随机种子，并单列模型外压力。",
   "def_en": "Repeated sampling from a specified model.",
   "ex": "Monte Carlo simulation needs explicit assumptions."
  }
 ],
 "cases": {
  "main": "1998年长期资本管理公司陷入困境。一个模型连续几年没遇到大亏，风险团队应如何处理极端情景？<br>以下为教学模拟，按各题独立给定的数据作答。"
 },
 "summary": "<h1>概率、分布与模拟</h1><p>1998年长期资本管理公司陷入困境。一个模型连续几年没遇到大亏，风险团队应如何处理极端情景？</p><div class=\"tip\">保留超出历史样本的联合冲击。</div><p><b>期望值</b>　把每个可能结果乘以对应概率再相加。</p><p><b>条件概率</b>　把观察范围限定在已发生指定事件的样本内。</p><p><b>基础概率</b>　在引入新信号前，目标事件在有关群体中出现的频率。</p><p><b>全概率</b>　把样本划成互斥且穷尽的情景，再用情景概率加权各条件概率。</p><p><b>后验概率</b>　用贝叶斯规则把基础概率与新证据结合。</p><p><b>二项分布</b>　描述固定次数独立试验中事件发生的总次数，每次概率相同。</p><p><b>正态分布</b>　关于均值对称的钟形分布，由均值和方差决定形状。</p><p><b>对数正态分布</b>　变量取自然对数后服从正态分布，原变量只能为正。</p><p><b>肥尾</b>　相对选定基准，远离中心的极端结果出现得更频繁。</p><p><b>蒙特卡洛模拟</b>　按设定的分布和依赖关系反复生成路径，统计结果分位数。</p><p>正常期违约率1%，衰退期11%，衰退概率20%，无其他状态。无条件违约概率多少？</p><div class=\"formula\">1+0.1 × (20) ≈ 3 %</div><p>盈利10元的概率为60%，其余情况下亏5元。单次期望损益多少？</p><div class=\"formula\">15 × (60) ÷ 100-5 ≈ 4 元</div><h3>案例复盘 · 教学模拟</h3><p>某组合平时一天最多亏2万元。模型假设两类头寸出现严重损失的概率各1%，且相互独立。</p><p>独立时两项同时受损概率为0.01%。若第一项受损时第二项受损概率升到40%，联合概率会怎样？</p><p>用第一项概率乘条件概率，得到0.4%，是原值的40倍。单项概率相同，组合尾部却完全不同。</p><p>重采样时保留同日各头寸的联合变动，再模拟融资收紧。随机模拟跑得更多只会减小抽样误差，不能修正错误的独立性假设。</p>",
 "weekend": {
  "minutes": 90,
  "html": "<h3>★ 蒙特卡洛模拟：正态 vs 肥尾假设下的退休资金耗尽概率</h3><p>先用以下模拟数据做两个独立的单元测试，再接入真实材料。公式中 x 代表题目变化的参数，** 表示乘方。</p><p>正常期违约率1%，衰退期11%，衰退概率20%，无其他状态。无条件违约概率多少？</p><pre>1+0.1*x</pre><p>1+0.1 × (20) ≈ 3 %</p><details><summary>正常期违约率1%，衰退期11%，衰退概率40%，无其他状态。无条件违约概率多少？</summary>1+0.1 × (40) ≈ 5 %</details><p>盈利10元的概率为60%，其余情况下亏5元。单次期望损益多少？</p><pre>15*x/100-5</pre><p>15 × (60) ÷ 100-5 ≈ 4 元</p><details><summary>盈利10元的概率为80%，其余情况下亏5元。单次期望损益多少？</summary>15 × (80) ÷ 100-5 ≈ 7 元</details><h3>研究记录</h3><p>1998年长期资本管理公司陷入困境。一个模型连续几年没遇到大亏，风险团队应如何处理极端情景？</p><p>列出原始数据、观察日期、计量单位和缺失项。改变一个假设，比较结论。将计算与解释分开保存，记录哪条证据会使你改变判断。</p>"
 },
 "sources": [
  [
   "Federal Reserve · Long-Term Capital Management",
   "https://www.federalreserve.gov/boarddocs/testimony/1998/19981001.htm"
  ]
 ],
 "refs": "链接供案例背景或方法延伸阅读。练习数据均为模拟，未代表实际成交或投资建议。"
};
