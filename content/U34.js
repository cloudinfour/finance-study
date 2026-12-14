(window.FIN = window.FIN || {units:{}}).units.U34 = {
 "id": "U34",
 "title": "多元回归与时间序列",
 "subtitle": "Multiple Regression & Diagnostics · Time-Series Analysis",
 "tagline": "案例推演与计算练习",
 "opening": "两只股票曾长期同涨，价差却突然持续扩大。用过去的高相关证明价差必然回归，缺少哪一步？",
 "points": [
  "QM-7",
  "QM-8"
 ],
 "lessons": [
  {
   "id": "U34-L01",
   "title": "多元回归",
   "minutes": 4,
   "html": "<div class=\"def\"><b>multiple regression</b><br>Multiple regression controls for several factors.</div><div class=\"hook\"><p>两只股票曾长期同涨，价差却突然持续扩大。用过去的高相关证明价差必然回归，缺少哪一步？</p></div><p>同时用多个解释变量拟合一个结果，每个斜率表示控制其他变量后的线性关系。</p><p>把市场和行业同时纳入后，原先的个股敏感度可能改变。</p><div class=\"muted small\">所属知识点 · 多元回归与模型诊断</div>",
   "checks": [
    "U34-CP-01"
   ]
  },
  {
   "id": "U34-L02",
   "title": "异方差",
   "minutes": 4,
   "html": "<div class=\"def\"><b>heteroskedasticity</b><br>Robust standard errors address heteroskedasticity.</div><p>给定解释变量后误差的方差仍随状态变化。</p><p>高波动期残差明显放大时，常规标准误可能不可靠，可用稳健估计再检验。</p><h3>模拟案例 · 阅读数据</h3><p>两条价格序列由同一市场趋势推动，过去估计甲价约等于1.5倍乙价加5元。今天甲价95、乙价60。</p><details class=\"card\"><summary>回忆上一节 · 多元回归</summary><p>同时用多个解释变量拟合一个结果，每个斜率表示控制其他变量后的线性关系。把市场和行业同时纳入后，原先的个股敏感度可能改变。</p></details><div class=\"muted small\">所属知识点 · 多元回归与模型诊断</div>",
   "checks": [
    "U34-CP-02"
   ]
  },
  {
   "id": "U34-L03",
   "title": "序列相关",
   "minutes": 4,
   "html": "<div class=\"def\"><b>serial correlation</b><br>Serial correlation reduces independent information.</div><p>不同时间的误差或观测存在相关性。</p><p>连续多月预测都偏高时，不能把每次出错当成独立证据，应检查遗漏的滞后动态。</p><h3>想一想</h3><p>虚拟变量的系数怎么解释？</p><details class=\"card\"><summary>对照推理过程</summary><p>在其他解释变量相同的线性模型里，把旺季记为1、淡季记为0，估计系数2表示旺季拟合值比参照组高2个单位。它不自动构成因果证据。</p></details><details class=\"card\"><summary>回忆上一节 · 异方差</summary><p>给定解释变量后误差的方差仍随状态变化。高波动期残差明显放大时，常规标准误可能不可靠，可用稳健估计再检验。</p></details><div class=\"muted small\">所属知识点 · 多元回归与模型诊断</div>",
   "checks": [
    "U34-CP-03"
   ]
  },
  {
   "id": "U34-L04",
   "title": "多重共线性",
   "minutes": 4,
   "html": "<div class=\"def\"><b>multicollinearity</b><br>Multicollinearity inflates coefficient uncertainty.</div><p>不同解释变量之间近似线性依赖，使单个系数难以稳定识别。</p><p>两个成分高度重合的指数一起回归，可能整体拟合很好但各自斜率不稳。</p><details class=\"card\"><summary>回忆上一节 · 序列相关</summary><p>不同时间的误差或观测存在相关性。连续多月预测都偏高时，不能把每次出错当成独立证据，应检查遗漏的滞后动态。</p></details><div class=\"muted small\">所属知识点 · 多元回归与模型诊断</div>",
   "checks": [
    "U34-CP-04"
   ]
  },
  {
   "id": "U34-L05",
   "title": "遗漏变量偏差",
   "minutes": 4,
   "html": "<div class=\"def\"><b>omitted variable bias</b><br>Seasonality can create omitted variable bias.</div><p>忽略了影响结果且与已用变量相关的因素，导致系数混入其作用。</p><p>研究广告效果时若旺季既增投又增销，可加入季节虚拟变量。</p><h3>模拟案例 · 拆解问题</h3><details class=\"card\"><summary>回看前面的推演</summary><p>两条价格序列由同一市场趋势推动，过去估计甲价约等于1.5倍乙价加5元。今天甲价95、乙价60。</p></details><p>代入后预测为95，残差为零。若乙价仍为60、甲价变为110，残差增至15。</p><details class=\"card\"><summary>回忆上一节 · 多重共线性</summary><p>不同解释变量之间近似线性依赖，使单个系数难以稳定识别。两个成分高度重合的指数一起回归，可能整体拟合很好但各自斜率不稳。</p></details><div class=\"muted small\">所属知识点 · 多元回归与模型诊断</div>",
   "checks": [
    "U34-CP-05"
   ]
  },
  {
   "id": "U34-L06",
   "title": "逻辑回归",
   "minutes": 4,
   "html": "<div class=\"def\"><b>logistic regression</b><br>Logistic regression models a binary outcome.</div><p>将解释变量的线性组合映射为事件概率的模型。</p><p>预测违约与否时先检查概率校准，再根据漏报和误报代价选择分类阈值。</p><h3>想一想</h3><p>逻辑回归输出0.8意味着什么？</p><details class=\"card\"><summary>对照推理过程</summary><p>模型在给定特征下估计事件概率为80%。查看相似预测组的实际发生频率才能判断校准；是否发出警报还取决于代价。</p></details><details class=\"card\"><summary>回忆上一节 · 遗漏变量偏差</summary><p>忽略了影响结果且与已用变量相关的因素，导致系数混入其作用。研究广告效果时若旺季既增投又增销，可加入季节虚拟变量。</p></details><div class=\"muted small\">所属知识点 · 多元回归与模型诊断</div>",
   "checks": [
    "U34-CP-06"
   ]
  },
  {
   "id": "U34-L07",
   "title": "自回归",
   "minutes": 5,
   "html": "<div class=\"def\"><b>autoregression</b><br>Autoregression uses lagged observations.</div><p>用变量自身过去的取值预测当前水平。</p><p>一阶模型若截距2、滞后系数0.8，长期均值为10；季节冲击可能还需去年同期值。</p><h3>模拟案例 · 验证假设</h3><details class=\"card\"><summary>回看前面的推演</summary><p>两条价格序列由同一市场趋势推动，过去估计甲价约等于1.5倍乙价加5元。今天甲价95、乙价60。</p><p>代入后预测为95，残差为零。若乙价仍为60、甲价变为110，残差增至15。</p></details><p>分别检验价格水平和残差，检查残差是否在稳定中心附近波动，再观察企业重组前后系数有无明显变化。</p><h3>动手算 · 教学模拟</h3><p>一阶模型预测值等于2加0.8乘本期值，本期15，下期预测多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">2+0.8 × (15) ≈ 14 点</div></details><div class=\"muted small\">所属知识点 · 时间序列分析</div>",
   "checks": [
    "U34-CP-07"
   ]
  },
  {
   "id": "U34-L08",
   "title": "单位根",
   "minutes": 4,
   "html": "<div class=\"def\"><b>unit root</b><br>A unit root makes shocks persistent.</div><p>自回归过程具有使冲击长期不消失的根。</p><p>随机游走的今天等于昨天加新扰动，对价格水平直接回归可能出现高拟合假象。</p><h3>想一想</h3><p>如何判断均值回复是否太慢？</p><details class=\"card\"><summary>对照推理过程</summary><p>一阶系数0.9意味着偏离每期保留约九成，半衰期约6.58期。若系数接近1，样本误差会让预计等待时间很不稳定。</p></details><details class=\"card\"><summary>回忆上一节 · 自回归</summary><p>用变量自身过去的取值预测当前水平。一阶模型若截距2、滞后系数0.8，长期均值为10；季节冲击可能还需去年同期值。</p></details><div class=\"muted small\">所属知识点 · 时间序列分析</div>",
   "checks": [
    "U34-CP-08"
   ]
  },
  {
   "id": "U34-L09",
   "title": "协整",
   "minutes": 4,
   "html": "<div class=\"def\"><b>cointegration</b><br>Cointegration concerns a stationary combination.</div><p>若多个非平稳序列存在平稳的线性组合，就可能具有长期约束。</p><p>两只股票同时上涨不够，还需检验估计价差的性质及样本外稳定性。</p><details class=\"card\"><summary>回忆上一节 · 单位根</summary><p>自回归过程具有使冲击长期不消失的根。随机游走的今天等于昨天加新扰动，对价格水平直接回归可能出现高拟合假象。</p></details><div class=\"muted small\">所属知识点 · 时间序列分析</div>",
   "checks": [
    "U34-CP-09"
   ]
  },
  {
   "id": "U34-L10",
   "title": "均值回复",
   "minutes": 5,
   "html": "<div class=\"def\"><b>mean reversion</b><br>Mean reversion can weaken after a structural break.</div><p>序列偏离长期中心后，条件期望倾向于向中心靠近。</p><p>均衡水平本身改变时，旧均值可能永久失效，应分时期检查参数。</p><h3>模拟案例 · 形成判断</h3><details class=\"card\"><summary>回看前面的推演</summary><p>两条价格序列由同一市场趋势推动，过去估计甲价约等于1.5倍乙价加5元。今天甲价95、乙价60。</p><p>代入后预测为95，残差为零。若乙价仍为60、甲价变为110，残差增至15。</p><p>分别检验价格水平和残差，检查残差是否在稳定中心附近波动，再观察企业重组前后系数有无明显变化。</p></details><p>若协整关系破裂，偏离可能反映新均衡。用独立时间段验证回归假设，并列出使旧模型失效的事件。</p><h3>动手算 · 教学模拟</h3><p>价差定义为甲价减1.5倍乙价，甲价90元，乙价54元，价差多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">90-1.5 × (54) ≈ 9 元</div></details><div class=\"muted small\">所属知识点 · 时间序列分析</div>",
   "checks": [
    "U34-CP-10"
   ]
  }
 ],
 "questions": [
  {
   "id": "U34-CP-01",
   "type": "mc",
   "lesson": "U34-L01",
   "kp": "QM-7",
   "diff": 1,
   "stem": "哪一项最能解释 multiple regression（多元回归）？",
   "options": [
    "不同解释变量之间近似线性依赖，使单个系数难以稳定识别",
    "不同时间的误差或观测存在相关性",
    "同时用多个解释变量拟合一个结果，每个斜率表示控制其他变量后的线性关系"
   ],
   "answer": 2,
   "explain": "同时用多个解释变量拟合一个结果，每个斜率表示控制其他变量后的线性关系。把市场和行业同时纳入后，原先的个股敏感度可能改变。",
   "check": true
  },
  {
   "id": "U34-CP-02",
   "type": "mc",
   "lesson": "U34-L02",
   "kp": "QM-7",
   "diff": 1,
   "stem": "哪一项最能解释 heteroskedasticity（异方差）？",
   "options": [
    "用变量自身过去的取值预测当前水平",
    "同时用多个解释变量拟合一个结果，每个斜率表示控制其他变量后的线性关系",
    "给定解释变量后误差的方差仍随状态变化"
   ],
   "answer": 2,
   "explain": "给定解释变量后误差的方差仍随状态变化。高波动期残差明显放大时，常规标准误可能不可靠，可用稳健估计再检验。",
   "check": true
  },
  {
   "id": "U34-CP-03",
   "type": "mc",
   "lesson": "U34-L03",
   "kp": "QM-7",
   "diff": 1,
   "stem": "哪一项最能解释 serial correlation（序列相关）？",
   "options": [
    "用变量自身过去的取值预测当前水平",
    "不同时间的误差或观测存在相关性",
    "同时用多个解释变量拟合一个结果，每个斜率表示控制其他变量后的线性关系"
   ],
   "answer": 1,
   "explain": "不同时间的误差或观测存在相关性。连续多月预测都偏高时，不能把每次出错当成独立证据，应检查遗漏的滞后动态。",
   "check": true
  },
  {
   "id": "U34-CP-04",
   "type": "mc",
   "lesson": "U34-L04",
   "kp": "QM-7",
   "diff": 1,
   "stem": "哪一项最能解释 multicollinearity（多重共线性）？",
   "options": [
    "不同解释变量之间近似线性依赖，使单个系数难以稳定识别",
    "自回归过程具有使冲击长期不消失的根",
    "不同时间的误差或观测存在相关性"
   ],
   "answer": 0,
   "explain": "不同解释变量之间近似线性依赖，使单个系数难以稳定识别。两个成分高度重合的指数一起回归，可能整体拟合很好但各自斜率不稳。",
   "check": true
  },
  {
   "id": "U34-CP-05",
   "type": "mc",
   "lesson": "U34-L05",
   "kp": "QM-7",
   "diff": 1,
   "stem": "哪一项最能解释 omitted variable bias（遗漏变量偏差）？",
   "options": [
    "自回归过程具有使冲击长期不消失的根",
    "忽略了影响结果且与已用变量相关的因素，导致系数混入其作用",
    "将解释变量的线性组合映射为事件概率的模型"
   ],
   "answer": 1,
   "explain": "忽略了影响结果且与已用变量相关的因素，导致系数混入其作用。研究广告效果时若旺季既增投又增销，可加入季节虚拟变量。",
   "check": true
  },
  {
   "id": "U34-CP-06",
   "type": "mc",
   "lesson": "U34-L06",
   "kp": "QM-7",
   "diff": 1,
   "stem": "哪一项最能解释 logistic regression（逻辑回归）？",
   "options": [
    "不同解释变量之间近似线性依赖，使单个系数难以稳定识别",
    "将解释变量的线性组合映射为事件概率的模型",
    "若多个非平稳序列存在平稳的线性组合，就可能具有长期约束"
   ],
   "answer": 1,
   "explain": "将解释变量的线性组合映射为事件概率的模型。预测违约与否时先检查概率校准，再根据漏报和误报代价选择分类阈值。",
   "check": true
  },
  {
   "id": "U34-CP-07",
   "type": "mc",
   "lesson": "U34-L07",
   "kp": "QM-8",
   "diff": 1,
   "stem": "哪一项最能解释 autoregression（自回归）？",
   "options": [
    "用变量自身过去的取值预测当前水平",
    "不同时间的误差或观测存在相关性",
    "自回归过程具有使冲击长期不消失的根"
   ],
   "answer": 0,
   "explain": "用变量自身过去的取值预测当前水平。一阶模型若截距2、滞后系数0.8，长期均值为10；季节冲击可能还需去年同期值。",
   "check": true
  },
  {
   "id": "U34-CP-08",
   "type": "mc",
   "lesson": "U34-L08",
   "kp": "QM-8",
   "diff": 1,
   "stem": "哪一项最能解释 unit root（单位根）？",
   "options": [
    "不同解释变量之间近似线性依赖，使单个系数难以稳定识别",
    "自回归过程具有使冲击长期不消失的根",
    "序列偏离长期中心后，条件期望倾向于向中心靠近"
   ],
   "answer": 1,
   "explain": "自回归过程具有使冲击长期不消失的根。随机游走的今天等于昨天加新扰动，对价格水平直接回归可能出现高拟合假象。",
   "check": true
  },
  {
   "id": "U34-CP-09",
   "type": "mc",
   "lesson": "U34-L09",
   "kp": "QM-8",
   "diff": 1,
   "stem": "哪一项最能解释 cointegration（协整）？",
   "options": [
    "若多个非平稳序列存在平稳的线性组合，就可能具有长期约束",
    "自回归过程具有使冲击长期不消失的根",
    "给定解释变量后误差的方差仍随状态变化"
   ],
   "answer": 0,
   "explain": "若多个非平稳序列存在平稳的线性组合，就可能具有长期约束。两只股票同时上涨不够，还需检验估计价差的性质及样本外稳定性。",
   "check": true
  },
  {
   "id": "U34-CP-10",
   "type": "mc",
   "lesson": "U34-L10",
   "kp": "QM-8",
   "diff": 1,
   "stem": "哪一项最能解释 mean reversion（均值回复）？",
   "options": [
    "给定解释变量后误差的方差仍随状态变化",
    "忽略了影响结果且与已用变量相关的因素，导致系数混入其作用",
    "序列偏离长期中心后，条件期望倾向于向中心靠近"
   ],
   "answer": 2,
   "explain": "序列偏离长期中心后，条件期望倾向于向中心靠近。均衡水平本身改变时，旧均值可能永久失效，应分时期检查参数。",
   "check": true
  },
  {
   "id": "U34-MC-01",
   "type": "mc",
   "lesson": "U34-L01",
   "kp": "QM-7",
   "diff": 2,
   "stem": "把市场和行业同时纳入后，原先的个股敏感度可能改变。<br>这段话对应哪个概念？",
   "options": [
    "多元回归",
    "自回归",
    "单位根"
   ],
   "answer": 0,
   "explain": "<b>多元回归</b>。把市场和行业同时纳入后，原先的个股敏感度可能改变。<br>多元回归：同时用多个解释变量拟合一个结果，每个斜率表示控制其他变量后的线性关系。<br>自回归：用变量自身过去的取值预测当前水平。<br>单位根：自回归过程具有使冲击长期不消失的根。"
  },
  {
   "id": "U34-MC-02",
   "type": "mc",
   "lesson": "U34-L02",
   "kp": "QM-7",
   "diff": 2,
   "stem": "高波动期残差明显放大时，常规标准误可能不可靠，可用稳健估计再检验。<br>这段话对应哪个概念？",
   "options": [
    "异方差",
    "协整",
    "均值回复"
   ],
   "answer": 0,
   "explain": "<b>异方差</b>。高波动期残差明显放大时，常规标准误可能不可靠，可用稳健估计再检验。<br>异方差：给定解释变量后误差的方差仍随状态变化。<br>协整：若多个非平稳序列存在平稳的线性组合，就可能具有长期约束。<br>均值回复：序列偏离长期中心后，条件期望倾向于向中心靠近。"
  },
  {
   "id": "U34-MC-03",
   "type": "mc",
   "lesson": "U34-L03",
   "kp": "QM-7",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>Serial correlation reduces independent information.</i><br>其中的核心术语指什么？",
   "options": [
    "多重共线性",
    "序列相关",
    "自回归"
   ],
   "answer": 1,
   "explain": "<b>序列相关</b>。连续多月预测都偏高时，不能把每次出错当成独立证据，应检查遗漏的滞后动态。<br>序列相关：不同时间的误差或观测存在相关性。<br>多重共线性：不同解释变量之间近似线性依赖，使单个系数难以稳定识别。<br>自回归：用变量自身过去的取值预测当前水平。"
  },
  {
   "id": "U34-MC-04",
   "type": "mc",
   "lesson": "U34-L04",
   "kp": "QM-7",
   "diff": 2,
   "stem": "两个成分高度重合的指数一起回归，可能整体拟合很好但各自斜率不稳。<br>这段话对应哪个概念？",
   "options": [
    "遗漏变量偏差",
    "多重共线性",
    "序列相关"
   ],
   "answer": 1,
   "explain": "<b>多重共线性</b>。两个成分高度重合的指数一起回归，可能整体拟合很好但各自斜率不稳。<br>序列相关：不同时间的误差或观测存在相关性。<br>多重共线性：不同解释变量之间近似线性依赖，使单个系数难以稳定识别。<br>遗漏变量偏差：忽略了影响结果且与已用变量相关的因素，导致系数混入其作用。"
  },
  {
   "id": "U34-MC-05",
   "type": "mc",
   "lesson": "U34-L05",
   "kp": "QM-7",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Distortion from excluding a relevant correlated predictor.",
   "options": [
    "heteroskedasticity",
    "omitted variable bias",
    "logistic regression"
   ],
   "answer": 1,
   "explain": "<b>遗漏变量偏差</b>。研究广告效果时若旺季既增投又增销，可加入季节虚拟变量。<br>异方差：给定解释变量后误差的方差仍随状态变化。<br>遗漏变量偏差：忽略了影响结果且与已用变量相关的因素，导致系数混入其作用。<br>逻辑回归：将解释变量的线性组合映射为事件概率的模型。"
  },
  {
   "id": "U34-MC-06",
   "type": "mc",
   "lesson": "U34-L06",
   "kp": "QM-7",
   "diff": 2,
   "stem": "预测违约与否时先检查概率校准，再根据漏报和误报代价选择分类阈值。<br>这段话对应哪个概念？",
   "options": [
    "遗漏变量偏差",
    "均值回复",
    "逻辑回归"
   ],
   "answer": 2,
   "explain": "<b>逻辑回归</b>。预测违约与否时先检查概率校准，再根据漏报和误报代价选择分类阈值。<br>遗漏变量偏差：忽略了影响结果且与已用变量相关的因素，导致系数混入其作用。<br>逻辑回归：将解释变量的线性组合映射为事件概率的模型。<br>均值回复：序列偏离长期中心后，条件期望倾向于向中心靠近。"
  },
  {
   "id": "U34-MC-07",
   "type": "mc",
   "lesson": "U34-L07",
   "kp": "QM-8",
   "diff": 2,
   "stem": "一阶模型若截距2、滞后系数0.8，长期均值为10；季节冲击可能还需去年同期值。<br>这段话对应哪个概念？",
   "options": [
    "单位根",
    "自回归",
    "遗漏变量偏差"
   ],
   "answer": 1,
   "explain": "<b>自回归</b>。一阶模型若截距2、滞后系数0.8，长期均值为10；季节冲击可能还需去年同期值。<br>遗漏变量偏差：忽略了影响结果且与已用变量相关的因素，导致系数混入其作用。<br>自回归：用变量自身过去的取值预测当前水平。<br>单位根：自回归过程具有使冲击长期不消失的根。"
  },
  {
   "id": "U34-MC-08",
   "type": "mc",
   "lesson": "U34-L08",
   "kp": "QM-8",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>A unit root makes shocks persistent.</i><br>其中的核心术语指什么？",
   "options": [
    "单位根",
    "协整",
    "异方差"
   ],
   "answer": 0,
   "explain": "<b>单位根</b>。随机游走的今天等于昨天加新扰动，对价格水平直接回归可能出现高拟合假象。<br>异方差：给定解释变量后误差的方差仍随状态变化。<br>单位根：自回归过程具有使冲击长期不消失的根。<br>协整：若多个非平稳序列存在平稳的线性组合，就可能具有长期约束。"
  },
  {
   "id": "U34-MC-09",
   "type": "mc",
   "lesson": "U34-L09",
   "kp": "QM-8",
   "diff": 2,
   "stem": "两只股票同时上涨不够，还需检验估计价差的性质及样本外稳定性。<br>这段话对应哪个概念？",
   "options": [
    "自回归",
    "逻辑回归",
    "协整"
   ],
   "answer": 2,
   "explain": "<b>协整</b>。两只股票同时上涨不够，还需检验估计价差的性质及样本外稳定性。<br>逻辑回归：将解释变量的线性组合映射为事件概率的模型。<br>自回归：用变量自身过去的取值预测当前水平。<br>协整：若多个非平稳序列存在平稳的线性组合，就可能具有长期约束。"
  },
  {
   "id": "U34-MC-10",
   "type": "mc",
   "lesson": "U34-L10",
   "kp": "QM-8",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Tendency to move toward a long run level.",
   "options": [
    "autoregression",
    "mean reversion",
    "serial correlation"
   ],
   "answer": 1,
   "explain": "<b>均值回复</b>。均衡水平本身改变时，旧均值可能永久失效，应分时期检查参数。<br>序列相关：不同时间的误差或观测存在相关性。<br>自回归：用变量自身过去的取值预测当前水平。<br>均值回复：序列偏离长期中心后，条件期望倾向于向中心靠近。"
  },
  {
   "id": "U34-CS-01",
   "type": "mc",
   "lesson": "U34-L10",
   "kp": "QM-8",
   "diff": 3,
   "stem": "对本案例「多元回归与时间序列」，最合理的判断是什么？",
   "options": [
    "两只股票同属一个行业即可",
    "只比较两条价格曲线的颜色",
    "检验价差平稳性与关系是否突变"
   ],
   "answer": 2,
   "explain": "检验价差平稳性与关系是否突变。同时用多个解释变量拟合一个结果，每个斜率表示控制其他变量后的线性关系。把市场和行业同时纳入后，原先的个股敏感度可能改变。",
   "caseId": "main"
  },
  {
   "id": "U34-CS-02",
   "type": "mc",
   "lesson": "U34-L07",
   "kp": "QM-8",
   "diff": 2,
   "stem": "一阶模型预测值等于2加0.8乘本期值，本期15，下期预测多少？",
   "options": [
    "14点",
    "16.8点",
    "19.6点"
   ],
   "answer": 0,
   "explain": "2+0.8 × (15) ≈ 14 点",
   "caseId": "main"
  },
  {
   "id": "U34-NUM-01",
   "kp": "QM-8",
   "type": "num",
   "lesson": "U34-L07",
   "stem": "一阶模型预测值等于2加0.8乘本期值，本期8，下期预测多少？ 输入数值，保留两位小数。",
   "answer": 8.4,
   "tol": 0.00501,
   "unit": "点",
   "explain": "2+0.8 × (8) ≈ 8.4 点",
   "diff": 2
  },
  {
   "id": "U34-CS-03",
   "type": "mc",
   "lesson": "U34-L10",
   "kp": "QM-8",
   "diff": 2,
   "stem": "价差定义为甲价减1.5倍乙价，甲价90元，乙价54元，价差多少？",
   "options": [
    "7.2元",
    "5.4元",
    "9元"
   ],
   "answer": 2,
   "explain": "90-1.5 × (54) ≈ 9 元",
   "caseId": "main"
  },
  {
   "id": "U34-NUM-02",
   "kp": "QM-8",
   "type": "num",
   "lesson": "U34-L10",
   "stem": "价差定义为甲价减1.5倍乙价，甲价90元，乙价64元，价差多少？ 输入数值，保留两位小数。",
   "answer": -6.0,
   "tol": 0.00501,
   "unit": "元",
   "explain": "90-1.5 × (64) ≈ -6 元",
   "diff": 2
  },
  {
   "id": "U34-OPEN-01",
   "type": "open",
   "kp": "QM-8",
   "lesson": "U34-L10",
   "diff": 3,
   "stem": "两只股票曾长期同涨，价差却突然持续扩大。用过去的高相关证明价差必然回归，缺少哪一步？请用两条证据回应「只比较两条价格曲线的颜色」，并指出还需要哪些数据。",
   "reference": "检验价差平稳性与关系是否突变。<br>两条价格序列由同一市场趋势推动，过去估计甲价约等于1.5倍乙价加5元。今天甲价95、乙价60。<br>代入后预测为95，残差为零。若乙价仍为60、甲价变为110，残差增至15。<br>分别检验价格水平和残差，检查残差是否在稳定中心附近波动，再观察企业重组前后系数有无明显变化。<br>若协整关系破裂，偏离可能反映新均衡。用独立时间段验证回归假设，并列出使旧模型失效的事件。<br>可交付成果：AR 模型、单位根检验、协整配对回测"
  }
 ],
 "cards": [
  {
   "id": "U34-C-01",
   "lesson": "U34-L01",
   "front": "把市场和行业同时纳入后，原先的个股敏感度可能改变。<br>这里最相关的概念是什么？",
   "back": "<b>多元回归</b> · multiple regression /ˈmʌltəpəl ɹəˈɡɹɛʃən/<br>同时用多个解释变量拟合一个结果，每个斜率表示控制其他变量后的线性关系。"
  },
  {
   "id": "U34-C-02",
   "lesson": "U34-L02",
   "front": "高波动期残差明显放大时，常规标准误可能不可靠，可用稳健估计再检验。<br>这里最相关的概念是什么？",
   "back": "<b>异方差</b> · heteroskedasticity /ˌhɛtəɹoʊskəˌdæˈstɪsəti/<br>给定解释变量后误差的方差仍随状态变化。"
  },
  {
   "id": "U34-C-03",
   "lesson": "U34-L03",
   "front": "连续多月预测都偏高时，不能把每次出错当成独立证据，应检查遗漏的滞后动态。<br>这里最相关的概念是什么？",
   "back": "<b>序列相关</b> · serial correlation /ˈsɪˌɹiəl ˌkɔɹəˈleɪʃən/<br>不同时间的误差或观测存在相关性。"
  },
  {
   "id": "U34-C-04",
   "lesson": "U34-L04",
   "front": "两个成分高度重合的指数一起回归，可能整体拟合很好但各自斜率不稳。<br>这里最相关的概念是什么？",
   "back": "<b>多重共线性</b> · multicollinearity /ˌmʌltiˌkoʊlɪniˈɛɹəti/<br>不同解释变量之间近似线性依赖，使单个系数难以稳定识别。"
  },
  {
   "id": "U34-C-05",
   "lesson": "U34-L05",
   "front": "研究广告效果时若旺季既增投又增销，可加入季节虚拟变量。<br>这里最相关的概念是什么？",
   "back": "<b>遗漏变量偏差</b> · omitted variable bias /oʊˈmɪtəd ˈvɛɹiəbəl ˈbaɪəs/<br>忽略了影响结果且与已用变量相关的因素，导致系数混入其作用。"
  },
  {
   "id": "U34-C-06",
   "lesson": "U34-L06",
   "front": "预测违约与否时先检查概率校准，再根据漏报和误报代价选择分类阈值。<br>这里最相关的概念是什么？",
   "back": "<b>逻辑回归</b> · logistic regression /ləˈdʒɪstɪk ɹəˈɡɹɛʃən/<br>将解释变量的线性组合映射为事件概率的模型。"
  },
  {
   "id": "U34-C-07",
   "lesson": "U34-L07",
   "front": "一阶模型若截距2、滞后系数0.8，长期均值为10；季节冲击可能还需去年同期值。<br>这里最相关的概念是什么？",
   "back": "<b>自回归</b> · autoregression /ˌɔtoʊɹɪˈɡɹɛʃən/<br>用变量自身过去的取值预测当前水平。"
  },
  {
   "id": "U34-C-08",
   "lesson": "U34-L08",
   "front": "随机游走的今天等于昨天加新扰动，对价格水平直接回归可能出现高拟合假象。<br>这里最相关的概念是什么？",
   "back": "<b>单位根</b> · unit root /ˈjunət ˈɹut/<br>自回归过程具有使冲击长期不消失的根。"
  },
  {
   "id": "U34-C-09",
   "lesson": "U34-L09",
   "front": "两只股票同时上涨不够，还需检验估计价差的性质及样本外稳定性。<br>这里最相关的概念是什么？",
   "back": "<b>协整</b> · cointegration /ˌkoʊɪntəˈɡɹeɪʃən/<br>若多个非平稳序列存在平稳的线性组合，就可能具有长期约束。"
  },
  {
   "id": "U34-C-10",
   "lesson": "U34-L10",
   "front": "均衡水平本身改变时，旧均值可能永久失效，应分时期检查参数。<br>这里最相关的概念是什么？",
   "back": "<b>均值回复</b> · mean reversion /ˈmin ɹɪˈvɝʒən/<br>序列偏离长期中心后，条件期望倾向于向中心靠近。"
  }
 ],
 "terms": [
  {
   "id": "T-U34-01",
   "kp": "QM-7",
   "lesson": "U34-L01",
   "zh": "多元回归",
   "en": "multiple regression",
   "ipa": "/ˈmʌltəpəl ɹəˈɡɹɛʃən/",
   "def_zh": "同时用多个解释变量拟合一个结果，每个斜率表示控制其他变量后的线性关系。把市场和行业同时纳入后，原先的个股敏感度可能改变。",
   "def_en": "Model relating an outcome to multiple predictors.",
   "ex": "Multiple regression controls for several factors."
  },
  {
   "id": "T-U34-02",
   "kp": "QM-7",
   "lesson": "U34-L02",
   "zh": "异方差",
   "en": "heteroskedasticity",
   "ipa": "/ˌhɛtəɹoʊskəˌdæˈstɪsəti/",
   "def_zh": "给定解释变量后误差的方差仍随状态变化。高波动期残差明显放大时，常规标准误可能不可靠，可用稳健估计再检验。",
   "def_en": "Variation in conditional error variance.",
   "ex": "Robust standard errors address heteroskedasticity."
  },
  {
   "id": "T-U34-03",
   "kp": "QM-7",
   "lesson": "U34-L03",
   "zh": "序列相关",
   "en": "serial correlation",
   "ipa": "/ˈsɪˌɹiəl ˌkɔɹəˈleɪʃən/",
   "def_zh": "不同时间的误差或观测存在相关性。连续多月预测都偏高时，不能把每次出错当成独立证据，应检查遗漏的滞后动态。",
   "def_en": "Dependence between errors across time.",
   "ex": "Serial correlation reduces independent information."
  },
  {
   "id": "T-U34-04",
   "kp": "QM-7",
   "lesson": "U34-L04",
   "zh": "多重共线性",
   "en": "multicollinearity",
   "ipa": "/ˌmʌltiˌkoʊlɪniˈɛɹəti/",
   "def_zh": "不同解释变量之间近似线性依赖，使单个系数难以稳定识别。两个成分高度重合的指数一起回归，可能整体拟合很好但各自斜率不稳。",
   "def_en": "Strong linear dependence among predictors.",
   "ex": "Multicollinearity inflates coefficient uncertainty."
  },
  {
   "id": "T-U34-05",
   "kp": "QM-7",
   "lesson": "U34-L05",
   "zh": "遗漏变量偏差",
   "en": "omitted variable bias",
   "ipa": "/oʊˈmɪtəd ˈvɛɹiəbəl ˈbaɪəs/",
   "def_zh": "忽略了影响结果且与已用变量相关的因素，导致系数混入其作用。研究广告效果时若旺季既增投又增销，可加入季节虚拟变量。",
   "def_en": "Distortion from excluding a relevant correlated predictor.",
   "ex": "Seasonality can create omitted variable bias."
  },
  {
   "id": "T-U34-06",
   "kp": "QM-7",
   "lesson": "U34-L06",
   "zh": "逻辑回归",
   "en": "logistic regression",
   "ipa": "/ləˈdʒɪstɪk ɹəˈɡɹɛʃən/",
   "def_zh": "将解释变量的线性组合映射为事件概率的模型。预测违约与否时先检查概率校准，再根据漏报和误报代价选择分类阈值。",
   "def_en": "Model linking predictors to event probabilities.",
   "ex": "Logistic regression models a binary outcome."
  },
  {
   "id": "T-U34-07",
   "kp": "QM-8",
   "lesson": "U34-L07",
   "zh": "自回归",
   "en": "autoregression",
   "ipa": "/ˌɔtoʊɹɪˈɡɹɛʃən/",
   "def_zh": "用变量自身过去的取值预测当前水平。一阶模型若截距2、滞后系数0.8，长期均值为10；季节冲击可能还需去年同期值。",
   "def_en": "Model using past values of the same variable.",
   "ex": "Autoregression uses lagged observations."
  },
  {
   "id": "T-U34-08",
   "kp": "QM-8",
   "lesson": "U34-L08",
   "zh": "单位根",
   "en": "unit root",
   "ipa": "/ˈjunət ˈɹut/",
   "def_zh": "自回归过程具有使冲击长期不消失的根。随机游走的今天等于昨天加新扰动，对价格水平直接回归可能出现高拟合假象。",
   "def_en": "Root associated with persistent time series shocks.",
   "ex": "A unit root makes shocks persistent."
  },
  {
   "id": "T-U34-09",
   "kp": "QM-8",
   "lesson": "U34-L09",
   "zh": "协整",
   "en": "cointegration",
   "ipa": "/ˌkoʊɪntəˈɡɹeɪʃən/",
   "def_zh": "若多个非平稳序列存在平稳的线性组合，就可能具有长期约束。两只股票同时上涨不够，还需检验估计价差的性质及样本外稳定性。",
   "def_en": "Stationary combination of nonstationary series.",
   "ex": "Cointegration concerns a stationary combination."
  },
  {
   "id": "T-U34-10",
   "kp": "QM-8",
   "lesson": "U34-L10",
   "zh": "均值回复",
   "en": "mean reversion",
   "ipa": "/ˈmin ɹɪˈvɝʒən/",
   "def_zh": "序列偏离长期中心后，条件期望倾向于向中心靠近。均衡水平本身改变时，旧均值可能永久失效，应分时期检查参数。",
   "def_en": "Tendency to move toward a long run level.",
   "ex": "Mean reversion can weaken after a structural break."
  }
 ],
 "cases": {
  "main": "两只股票曾长期同涨，价差却突然持续扩大。用过去的高相关证明价差必然回归，缺少哪一步？<br>以下为教学模拟，按各题独立给定的数据作答。"
 },
 "summary": "<h1>多元回归与时间序列</h1><p>两只股票曾长期同涨，价差却突然持续扩大。用过去的高相关证明价差必然回归，缺少哪一步？</p><div class=\"tip\">检验价差平稳性与关系是否突变。</div><p><b>多元回归</b>　同时用多个解释变量拟合一个结果，每个斜率表示控制其他变量后的线性关系。</p><p><b>异方差</b>　给定解释变量后误差的方差仍随状态变化。</p><p><b>序列相关</b>　不同时间的误差或观测存在相关性。</p><p><b>多重共线性</b>　不同解释变量之间近似线性依赖，使单个系数难以稳定识别。</p><p><b>遗漏变量偏差</b>　忽略了影响结果且与已用变量相关的因素，导致系数混入其作用。</p><p><b>逻辑回归</b>　将解释变量的线性组合映射为事件概率的模型。</p><p><b>自回归</b>　用变量自身过去的取值预测当前水平。</p><p><b>单位根</b>　自回归过程具有使冲击长期不消失的根。</p><p><b>协整</b>　若多个非平稳序列存在平稳的线性组合，就可能具有长期约束。</p><p><b>均值回复</b>　序列偏离长期中心后，条件期望倾向于向中心靠近。</p><p>一阶模型预测值等于2加0.8乘本期值，本期15，下期预测多少？</p><div class=\"formula\">2+0.8 × (15) ≈ 14 点</div><p>价差定义为甲价减1.5倍乙价，甲价90元，乙价54元，价差多少？</p><div class=\"formula\">90-1.5 × (54) ≈ 9 元</div><h3>案例复盘 · 教学模拟</h3><p>两条价格序列由同一市场趋势推动，过去估计甲价约等于1.5倍乙价加5元。今天甲价95、乙价60。</p><p>代入后预测为95，残差为零。若乙价仍为60、甲价变为110，残差增至15。</p><p>分别检验价格水平和残差，检查残差是否在稳定中心附近波动，再观察企业重组前后系数有无明显变化。</p><p>若协整关系破裂，偏离可能反映新均衡。用独立时间段验证回归假设，并列出使旧模型失效的事件。</p>",
 "weekend": {
  "minutes": 90,
  "html": "<h3>AR 模型、单位根检验、协整配对回测</h3><p>先用以下模拟数据做两个独立的单元测试，再接入真实材料。公式中 x 代表题目变化的参数，** 表示乘方。</p><p>一阶模型预测值等于2加0.8乘本期值，本期15，下期预测多少？</p><pre>2+0.8*x</pre><p>2+0.8 × (15) ≈ 14 点</p><details><summary>一阶模型预测值等于2加0.8乘本期值，本期8，下期预测多少？</summary>2+0.8 × (8) ≈ 8.4 点</details><p>价差定义为甲价减1.5倍乙价，甲价90元，乙价54元，价差多少？</p><pre>90-1.5*x</pre><p>90-1.5 × (54) ≈ 9 元</p><details><summary>价差定义为甲价减1.5倍乙价，甲价90元，乙价64元，价差多少？</summary>90-1.5 × (64) ≈ -6 元</details><h3>研究记录</h3><p>两只股票曾长期同涨，价差却突然持续扩大。用过去的高相关证明价差必然回归，缺少哪一步？</p><p>列出原始数据、观察日期、计量单位和缺失项。改变一个假设，比较结论。将计算与解释分开保存，记录哪条证据会使你改变判断。</p>"
 },
 "sources": [
  [
   "Time-Series Analysis",
   "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/time-series-analysis"
  ]
 ],
 "refs": "链接供案例背景或方法延伸阅读。练习数据均为模拟，未代表实际成交或投资建议。"
};
