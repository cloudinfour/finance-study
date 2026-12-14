(window.FIN = window.FIN || {units:{}}).units.U35 = {
 "id": "U35",
 "title": "机器学习与技术分析",
 "subtitle": "Machine Learning & Big Data · Technical Analysis",
 "tagline": "案例推演与计算练习",
 "opening": "一个小盘股模型历史胜率很高，真实模拟成交却买不到。是信号失效还是回测忽略了容量？",
 "points": [
  "QM-9",
  "PM-7"
 ],
 "lessons": [
  {
   "id": "U35-L01",
   "title": "监督学习",
   "minutes": 4,
   "html": "<div class=\"def\"><b>supervised learning</b><br>Supervised learning requires labeled observations.</div><div class=\"hook\"><p>一个小盘股模型历史胜率很高，真实模拟成交却买不到。是信号失效还是回测忽略了容量？</p></div><p>用带已知目标值的历史样本学习输入和输出之间的关系。</p><p>预测下一月收益时，下一月结果只能作为标签，不能参与当期特征构造。</p><div class=\"muted small\">所属知识点 · 机器学习与大数据入门</div>",
   "checks": [
    "U35-CP-01"
   ]
  },
  {
   "id": "U35-L02",
   "title": "聚类",
   "minutes": 4,
   "html": "<div class=\"def\"><b>clustering</b><br>Clustering groups similar companies.</div><p>根据特征相似度对无标签样本分组。</p><p>用规模与波动划分公司前需统一量纲，否则市值数字可能主导距离。</p><h3>模拟案例 · 阅读数据</h3><p>模型在收盘后读取公告，却假设按收盘价买入。另有一只入选股票全天成交额仅200万元，模型计划买入100万元。</p><details class=\"card\"><summary>回忆上一节 · 监督学习</summary><p>用带已知目标值的历史样本学习输入和输出之间的关系。预测下一月收益时，下一月结果只能作为标签，不能参与当期特征构造。</p></details><div class=\"muted small\">所属知识点 · 机器学习与大数据入门</div>",
   "checks": [
    "U35-CP-02"
   ]
  },
  {
   "id": "U35-L03",
   "title": "决策树",
   "minutes": 4,
   "html": "<div class=\"def\"><b>decision tree</b><br>A decision tree splits observations by rules.</div><p>依次按特征阈值切分样本，在末端给出分类或数值预测。</p><p>树过深会把少数极端月份单独记住，需限制叶节点样本下限。</p><h3>想一想</h3><p>公告文本怎样避免未来信息？</p><details class=\"card\"><summary>对照推理过程</summary><p>保留报告原始发布时间、修订时间和模型可用时间。训练词典与标准化参数只用训练期数据，不能拿后来修订稿去预测原公告日后的回报。</p></details><details class=\"card\"><summary>回忆上一节 · 聚类</summary><p>根据特征相似度对无标签样本分组。用规模与波动划分公司前需统一量纲，否则市值数字可能主导距离。</p></details><div class=\"muted small\">所属知识点 · 机器学习与大数据入门</div>",
   "checks": [
    "U35-CP-03"
   ]
  },
  {
   "id": "U35-L04",
   "title": "神经网络",
   "minutes": 4,
   "html": "<div class=\"def\"><b>neural network</b><br>A neural network can process text features.</div><p>通过多层加权运算和非线性变换学习复杂关系的模型。</p><p>用公告文本预测情绪时，先比较简单词频基线，避免把公司名称记成答案。</p><details class=\"card\"><summary>回忆上一节 · 决策树</summary><p>依次按特征阈值切分样本，在末端给出分类或数值预测。树过深会把少数极端月份单独记住，需限制叶节点样本下限。</p></details><div class=\"muted small\">所属知识点 · 机器学习与大数据入门</div>",
   "checks": [
    "U35-CP-04"
   ]
  },
  {
   "id": "U35-L05",
   "title": "过拟合",
   "minutes": 4,
   "html": "<div class=\"def\"><b>overfitting</b><br>Overfitting hurts future performance.</div><p>模型学到了训练样本中特有的噪声，离开该样本表现恶化。</p><p>增加参数后训练准确率上升而验证准确率下降，是典型警讯。</p><h3>模拟案例 · 拆解问题</h3><details class=\"card\"><summary>回看前面的推演</summary><p>模型在收盘后读取公告，却假设按收盘价买入。另有一只入选股票全天成交额仅200万元，模型计划买入100万元。</p></details><p>第一处问题是信号可用时间不对，第二处是单笔需求占全天成交的一半。修正一处不能消除另一处偏差。</p><details class=\"card\"><summary>回忆上一节 · 神经网络</summary><p>通过多层加权运算和非线性变换学习复杂关系的模型。用公告文本预测情绪时，先比较简单词频基线，避免把公司名称记成答案。</p></details><div class=\"muted small\">所属知识点 · 机器学习与大数据入门</div>",
   "checks": [
    "U35-CP-05"
   ]
  },
  {
   "id": "U35-L06",
   "title": "交叉验证",
   "minutes": 4,
   "html": "<div class=\"def\"><b>cross validation</b><br>Rolling cross validation respects time order.</div><p>重复划分训练与验证样本来比较模型表现。</p><p>金融时间序列要保持时间顺序，标签覆盖重叠期间时还需留出隔离区。</p><h3>想一想</h3><p>时间序列如何划分训练和测试？</p><details class=\"card\"><summary>对照推理过程</summary><p>例如先用前三年训练、下一年验证，再向后滚动。若标签覆盖未来二十个交易日，边界附近应防止训练标签跨入验证期。</p></details><details class=\"card\"><summary>回忆上一节 · 过拟合</summary><p>模型学到了训练样本中特有的噪声，离开该样本表现恶化。增加参数后训练准确率上升而验证准确率下降，是典型警讯。</p></details><div class=\"muted small\">所属知识点 · 机器学习与大数据入门</div>",
   "checks": [
    "U35-CP-06"
   ]
  },
  {
   "id": "U35-L07",
   "title": "数据泄漏",
   "minutes": 4,
   "html": "<div class=\"def\"><b>data leakage</b><br>Future revisions caused data leakage.</div><p>预测时本不可能取得的信息进入训练或评估流程。</p><p>例如用全年价格均值标准化一月数据，就把未来走势提前交给了模型。</p><h3>模拟案例 · 验证假设</h3><details class=\"card\"><summary>回看前面的推演</summary><p>模型在收盘后读取公告，却假设按收盘价买入。另有一只入选股票全天成交额仅200万元，模型计划买入100万元。</p><p>第一处问题是信号可用时间不对，第二处是单笔需求占全天成交的一半。修正一处不能消除另一处偏差。</p></details><p>按时间切分训练、验证和最终测试，所有标准化参数只从训练集估计。再引入成交量约束与不能成交的日期。</p><details class=\"card\"><summary>回忆上一节 · 交叉验证</summary><p>重复划分训练与验证样本来比较模型表现。金融时间序列要保持时间顺序，标签覆盖重叠期间时还需留出隔离区。</p></details><div class=\"muted small\">所属知识点 · 机器学习与大数据入门</div>",
   "checks": [
    "U35-CP-07"
   ]
  },
  {
   "id": "U35-L08",
   "title": "移动平均",
   "minutes": 5,
   "html": "<div class=\"def\"><b>moving average</b><br>A moving average lags abrupt changes.</div><p>对最近固定长度的观察值求平均以平滑短期噪声。</p><p>均线突破或所谓支撑位须先写成可执行规则，再扣费用做样本外验证。</p><h3>想一想</h3><p>胜率高为何仍亏？</p><details class=\"card\"><summary>对照推理过程</summary><p>若七成机会赚1、三成机会亏3，期望是负0.2，尚未扣交易成本。再按换手、容量和极端行情检查每笔盈亏。</p></details><h3>动手算 · 教学模拟</h3><p>最近三天收盘10、12、14元，三日简单移动均价多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">(22+(14)) ÷ 3 ≈ 12 元</div></details><div class=\"muted small\">所属知识点 · 技术分析入门</div>",
   "checks": [
    "U35-CP-08"
   ]
  },
  {
   "id": "U35-L09",
   "title": "相对强弱指数",
   "minutes": 4,
   "html": "<div class=\"def\"><b>relative strength index</b><br>A strong trend can keep the relative strength index high.</div><p>用一段时期内平滑的平均上涨与平均下跌幅度构造零到一百的动量指标。</p><p>高读数也可能持续，不能直接等同于即将反转。</p><details class=\"card\"><summary>回忆上一节 · 移动平均</summary><p>对最近固定长度的观察值求平均以平滑短期噪声。均线突破或所谓支撑位须先写成可执行规则，再扣费用做样本外验证。</p></details><div class=\"muted small\">所属知识点 · 技术分析入门</div>",
   "checks": [
    "U35-CP-09"
   ]
  },
  {
   "id": "U35-L10",
   "title": "市场冲击",
   "minutes": 5,
   "html": "<div class=\"def\"><b>market impact</b><br>Market impact grows with order size.</div><p>自身订单引发价格变化从而增加执行成本的现象。</p><p>多个模型同时减持流动性有限的股票时，历史收盘价可能无法支持计划成交量。</p><h3>模拟案例 · 形成判断</h3><details class=\"card\"><summary>回看前面的推演</summary><p>模型在收盘后读取公告，却假设按收盘价买入。另有一只入选股票全天成交额仅200万元，模型计划买入100万元。</p><p>第一处问题是信号可用时间不对，第二处是单笔需求占全天成交的一半。修正一处不能消除另一处偏差。</p><p>按时间切分训练、验证和最终测试，所有标准化参数只从训练集估计。再引入成交量约束与不能成交的日期。</p></details><p>分别报告原始预测、延迟后表现和成本后表现。用简单均线或行业中性基线判断复杂模型是否真的增加信息。</p><h3>动手算 · 教学模拟</h3><p>计划按10元买10000股，实际均价10.05元，忽略手续费，额外成本多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">((10.05)-10) × 10000 ≈ 500 元</div></details><div class=\"muted small\">所属知识点 · 技术分析入门</div>",
   "checks": [
    "U35-CP-10"
   ]
  }
 ],
 "questions": [
  {
   "id": "U35-CP-01",
   "type": "mc",
   "lesson": "U35-L01",
   "kp": "QM-9",
   "diff": 1,
   "stem": "哪一项最能解释 supervised learning（监督学习）？",
   "options": [
    "依次按特征阈值切分样本，在末端给出分类或数值预测",
    "用带已知目标值的历史样本学习输入和输出之间的关系",
    "预测时本不可能取得的信息进入训练或评估流程"
   ],
   "answer": 1,
   "explain": "用带已知目标值的历史样本学习输入和输出之间的关系。预测下一月收益时，下一月结果只能作为标签，不能参与当期特征构造。",
   "check": true
  },
  {
   "id": "U35-CP-02",
   "type": "mc",
   "lesson": "U35-L02",
   "kp": "QM-9",
   "diff": 1,
   "stem": "哪一项最能解释 clustering（聚类）？",
   "options": [
    "用带已知目标值的历史样本学习输入和输出之间的关系",
    "自身订单引发价格变化从而增加执行成本的现象",
    "根据特征相似度对无标签样本分组"
   ],
   "answer": 2,
   "explain": "根据特征相似度对无标签样本分组。用规模与波动划分公司前需统一量纲，否则市值数字可能主导距离。",
   "check": true
  },
  {
   "id": "U35-CP-03",
   "type": "mc",
   "lesson": "U35-L03",
   "kp": "QM-9",
   "diff": 1,
   "stem": "哪一项最能解释 decision tree（决策树）？",
   "options": [
    "依次按特征阈值切分样本，在末端给出分类或数值预测",
    "用带已知目标值的历史样本学习输入和输出之间的关系",
    "预测时本不可能取得的信息进入训练或评估流程"
   ],
   "answer": 0,
   "explain": "依次按特征阈值切分样本，在末端给出分类或数值预测。树过深会把少数极端月份单独记住，需限制叶节点样本下限。",
   "check": true
  },
  {
   "id": "U35-CP-04",
   "type": "mc",
   "lesson": "U35-L04",
   "kp": "QM-9",
   "diff": 1,
   "stem": "哪一项最能解释 neural network（神经网络）？",
   "options": [
    "自身订单引发价格变化从而增加执行成本的现象",
    "用带已知目标值的历史样本学习输入和输出之间的关系",
    "通过多层加权运算和非线性变换学习复杂关系的模型"
   ],
   "answer": 2,
   "explain": "通过多层加权运算和非线性变换学习复杂关系的模型。用公告文本预测情绪时，先比较简单词频基线，避免把公司名称记成答案。",
   "check": true
  },
  {
   "id": "U35-CP-05",
   "type": "mc",
   "lesson": "U35-L05",
   "kp": "QM-9",
   "diff": 1,
   "stem": "哪一项最能解释 overfitting（过拟合）？",
   "options": [
    "依次按特征阈值切分样本，在末端给出分类或数值预测",
    "模型学到了训练样本中特有的噪声，离开该样本表现恶化",
    "根据特征相似度对无标签样本分组"
   ],
   "answer": 1,
   "explain": "模型学到了训练样本中特有的噪声，离开该样本表现恶化。增加参数后训练准确率上升而验证准确率下降，是典型警讯。",
   "check": true
  },
  {
   "id": "U35-CP-06",
   "type": "mc",
   "lesson": "U35-L06",
   "kp": "QM-9",
   "diff": 1,
   "stem": "哪一项最能解释 cross validation（交叉验证）？",
   "options": [
    "用一段时期内平滑的平均上涨与平均下跌幅度构造零到一百的动量指标",
    "重复划分训练与验证样本来比较模型表现",
    "根据特征相似度对无标签样本分组"
   ],
   "answer": 1,
   "explain": "重复划分训练与验证样本来比较模型表现。金融时间序列要保持时间顺序，标签覆盖重叠期间时还需留出隔离区。",
   "check": true
  },
  {
   "id": "U35-CP-07",
   "type": "mc",
   "lesson": "U35-L07",
   "kp": "QM-9",
   "diff": 1,
   "stem": "哪一项最能解释 data leakage（数据泄漏）？",
   "options": [
    "模型学到了训练样本中特有的噪声，离开该样本表现恶化",
    "预测时本不可能取得的信息进入训练或评估流程",
    "依次按特征阈值切分样本，在末端给出分类或数值预测"
   ],
   "answer": 1,
   "explain": "预测时本不可能取得的信息进入训练或评估流程。例如用全年价格均值标准化一月数据，就把未来走势提前交给了模型。",
   "check": true
  },
  {
   "id": "U35-CP-08",
   "type": "mc",
   "lesson": "U35-L08",
   "kp": "PM-7",
   "diff": 1,
   "stem": "哪一项最能解释 moving average（移动平均）？",
   "options": [
    "对最近固定长度的观察值求平均以平滑短期噪声",
    "用一段时期内平滑的平均上涨与平均下跌幅度构造零到一百的动量指标",
    "依次按特征阈值切分样本，在末端给出分类或数值预测"
   ],
   "answer": 0,
   "explain": "对最近固定长度的观察值求平均以平滑短期噪声。均线突破或所谓支撑位须先写成可执行规则，再扣费用做样本外验证。",
   "check": true
  },
  {
   "id": "U35-CP-09",
   "type": "mc",
   "lesson": "U35-L09",
   "kp": "PM-7",
   "diff": 1,
   "stem": "哪一项最能解释 relative strength index（相对强弱指数）？",
   "options": [
    "自身订单引发价格变化从而增加执行成本的现象",
    "预测时本不可能取得的信息进入训练或评估流程",
    "用一段时期内平滑的平均上涨与平均下跌幅度构造零到一百的动量指标"
   ],
   "answer": 2,
   "explain": "用一段时期内平滑的平均上涨与平均下跌幅度构造零到一百的动量指标。高读数也可能持续，不能直接等同于即将反转。",
   "check": true
  },
  {
   "id": "U35-CP-10",
   "type": "mc",
   "lesson": "U35-L10",
   "kp": "PM-7",
   "diff": 1,
   "stem": "哪一项最能解释 market impact（市场冲击）？",
   "options": [
    "用带已知目标值的历史样本学习输入和输出之间的关系",
    "对最近固定长度的观察值求平均以平滑短期噪声",
    "自身订单引发价格变化从而增加执行成本的现象"
   ],
   "answer": 2,
   "explain": "自身订单引发价格变化从而增加执行成本的现象。多个模型同时减持流动性有限的股票时，历史收盘价可能无法支持计划成交量。",
   "check": true
  },
  {
   "id": "U35-MC-01",
   "type": "mc",
   "lesson": "U35-L01",
   "kp": "QM-9",
   "diff": 2,
   "stem": "预测下一月收益时，下一月结果只能作为标签，不能参与当期特征构造。<br>这段话对应哪个概念？",
   "options": [
    "市场冲击",
    "监督学习",
    "相对强弱指数"
   ],
   "answer": 1,
   "explain": "<b>监督学习</b>。预测下一月收益时，下一月结果只能作为标签，不能参与当期特征构造。<br>监督学习：用带已知目标值的历史样本学习输入和输出之间的关系。<br>相对强弱指数：用一段时期内平滑的平均上涨与平均下跌幅度构造零到一百的动量指标。<br>市场冲击：自身订单引发价格变化从而增加执行成本的现象。"
  },
  {
   "id": "U35-MC-02",
   "type": "mc",
   "lesson": "U35-L02",
   "kp": "QM-9",
   "diff": 2,
   "stem": "用规模与波动划分公司前需统一量纲，否则市值数字可能主导距离。<br>这段话对应哪个概念？",
   "options": [
    "市场冲击",
    "聚类",
    "移动平均"
   ],
   "answer": 1,
   "explain": "<b>聚类</b>。用规模与波动划分公司前需统一量纲，否则市值数字可能主导距离。<br>聚类：根据特征相似度对无标签样本分组。<br>移动平均：对最近固定长度的观察值求平均以平滑短期噪声。<br>市场冲击：自身订单引发价格变化从而增加执行成本的现象。"
  },
  {
   "id": "U35-MC-03",
   "type": "mc",
   "lesson": "U35-L03",
   "kp": "QM-9",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>A decision tree splits observations by rules.</i><br>其中的核心术语指什么？",
   "options": [
    "监督学习",
    "决策树",
    "移动平均"
   ],
   "answer": 1,
   "explain": "<b>决策树</b>。树过深会把少数极端月份单独记住，需限制叶节点样本下限。<br>监督学习：用带已知目标值的历史样本学习输入和输出之间的关系。<br>决策树：依次按特征阈值切分样本，在末端给出分类或数值预测。<br>移动平均：对最近固定长度的观察值求平均以平滑短期噪声。"
  },
  {
   "id": "U35-MC-04",
   "type": "mc",
   "lesson": "U35-L04",
   "kp": "QM-9",
   "diff": 2,
   "stem": "用公告文本预测情绪时，先比较简单词频基线，避免把公司名称记成答案。<br>这段话对应哪个概念？",
   "options": [
    "过拟合",
    "神经网络",
    "决策树"
   ],
   "answer": 1,
   "explain": "<b>神经网络</b>。用公告文本预测情绪时，先比较简单词频基线，避免把公司名称记成答案。<br>决策树：依次按特征阈值切分样本，在末端给出分类或数值预测。<br>神经网络：通过多层加权运算和非线性变换学习复杂关系的模型。<br>过拟合：模型学到了训练样本中特有的噪声，离开该样本表现恶化。"
  },
  {
   "id": "U35-MC-05",
   "type": "mc",
   "lesson": "U35-L05",
   "kp": "QM-9",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Learning noise that fails to generalize.",
   "options": [
    "overfitting",
    "clustering",
    "market impact"
   ],
   "answer": 0,
   "explain": "<b>过拟合</b>。增加参数后训练准确率上升而验证准确率下降，是典型警讯。<br>聚类：根据特征相似度对无标签样本分组。<br>过拟合：模型学到了训练样本中特有的噪声，离开该样本表现恶化。<br>市场冲击：自身订单引发价格变化从而增加执行成本的现象。"
  },
  {
   "id": "U35-MC-06",
   "type": "mc",
   "lesson": "U35-L06",
   "kp": "QM-9",
   "diff": 2,
   "stem": "金融时间序列要保持时间顺序，标签覆盖重叠期间时还需留出隔离区。<br>这段话对应哪个概念？",
   "options": [
    "交叉验证",
    "监督学习",
    "决策树"
   ],
   "answer": 0,
   "explain": "<b>交叉验证</b>。金融时间序列要保持时间顺序，标签覆盖重叠期间时还需留出隔离区。<br>监督学习：用带已知目标值的历史样本学习输入和输出之间的关系。<br>决策树：依次按特征阈值切分样本，在末端给出分类或数值预测。<br>交叉验证：重复划分训练与验证样本来比较模型表现。"
  },
  {
   "id": "U35-MC-07",
   "type": "mc",
   "lesson": "U35-L07",
   "kp": "QM-9",
   "diff": 2,
   "stem": "例如用全年价格均值标准化一月数据，就把未来走势提前交给了模型。<br>这段话对应哪个概念？",
   "options": [
    "监督学习",
    "相对强弱指数",
    "数据泄漏"
   ],
   "answer": 2,
   "explain": "<b>数据泄漏</b>。例如用全年价格均值标准化一月数据，就把未来走势提前交给了模型。<br>监督学习：用带已知目标值的历史样本学习输入和输出之间的关系。<br>数据泄漏：预测时本不可能取得的信息进入训练或评估流程。<br>相对强弱指数：用一段时期内平滑的平均上涨与平均下跌幅度构造零到一百的动量指标。"
  },
  {
   "id": "U35-MC-08",
   "type": "mc",
   "lesson": "U35-L08",
   "kp": "PM-7",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>A moving average lags abrupt changes.</i><br>其中的核心术语指什么？",
   "options": [
    "市场冲击",
    "过拟合",
    "移动平均"
   ],
   "answer": 2,
   "explain": "<b>移动平均</b>。均线突破或所谓支撑位须先写成可执行规则，再扣费用做样本外验证。<br>过拟合：模型学到了训练样本中特有的噪声，离开该样本表现恶化。<br>移动平均：对最近固定长度的观察值求平均以平滑短期噪声。<br>市场冲击：自身订单引发价格变化从而增加执行成本的现象。"
  },
  {
   "id": "U35-MC-09",
   "type": "mc",
   "lesson": "U35-L09",
   "kp": "PM-7",
   "diff": 2,
   "stem": "高读数也可能持续，不能直接等同于即将反转。<br>这段话对应哪个概念？",
   "options": [
    "相对强弱指数",
    "数据泄漏",
    "监督学习"
   ],
   "answer": 0,
   "explain": "<b>相对强弱指数</b>。高读数也可能持续，不能直接等同于即将反转。<br>监督学习：用带已知目标值的历史样本学习输入和输出之间的关系。<br>数据泄漏：预测时本不可能取得的信息进入训练或评估流程。<br>相对强弱指数：用一段时期内平滑的平均上涨与平均下跌幅度构造零到一百的动量指标。"
  },
  {
   "id": "U35-MC-10",
   "type": "mc",
   "lesson": "U35-L10",
   "kp": "PM-7",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Price change caused by trading activity.",
   "options": [
    "relative strength index",
    "overfitting",
    "market impact"
   ],
   "answer": 2,
   "explain": "<b>市场冲击</b>。多个模型同时减持流动性有限的股票时，历史收盘价可能无法支持计划成交量。<br>过拟合：模型学到了训练样本中特有的噪声，离开该样本表现恶化。<br>相对强弱指数：用一段时期内平滑的平均上涨与平均下跌幅度构造零到一百的动量指标。<br>市场冲击：自身订单引发价格变化从而增加执行成本的现象。"
  },
  {
   "id": "U35-CS-01",
   "type": "mc",
   "lesson": "U35-L10",
   "kp": "PM-7",
   "diff": 3,
   "stem": "对本案例「机器学习与技术分析」，最合理的判断是什么？",
   "options": [
    "用全部样本调参再宣称样本外有效",
    "提高模型复杂度就能修复成交",
    "逐时点检查数据泄漏、换手和成交约束"
   ],
   "answer": 2,
   "explain": "逐时点检查数据泄漏、换手和成交约束。用带已知目标值的历史样本学习输入和输出之间的关系。预测下一月收益时，下一月结果只能作为标签，不能参与当期特征构造。",
   "caseId": "main"
  },
  {
   "id": "U35-CS-02",
   "type": "mc",
   "lesson": "U35-L08",
   "kp": "PM-7",
   "diff": 2,
   "stem": "最近三天收盘10、12、14元，三日简单移动均价多少？",
   "options": [
    "12元",
    "14.4元",
    "9.6元"
   ],
   "answer": 0,
   "explain": "(22+(14)) ÷ 3 ≈ 12 元",
   "caseId": "main"
  },
  {
   "id": "U35-NUM-01",
   "kp": "PM-7",
   "type": "num",
   "lesson": "U35-L08",
   "stem": "最近三天收盘10、12、17元，三日简单移动均价多少？ 输入数值，保留两位小数。",
   "answer": 13.0,
   "tol": 0.00501,
   "unit": "元",
   "explain": "(22+(17)) ÷ 3 ≈ 13 元",
   "diff": 2
  },
  {
   "id": "U35-CS-03",
   "type": "mc",
   "lesson": "U35-L10",
   "kp": "PM-7",
   "diff": 2,
   "stem": "计划按10元买10000股，实际均价10.05元，忽略手续费，额外成本多少？",
   "options": [
    "400元",
    "600元",
    "500元"
   ],
   "answer": 2,
   "explain": "((10.05)-10) × 10000 ≈ 500 元",
   "caseId": "main"
  },
  {
   "id": "U35-NUM-02",
   "kp": "PM-7",
   "type": "num",
   "lesson": "U35-L10",
   "stem": "计划按10元买10000股，实际均价10.12元，忽略手续费，额外成本多少？ 输入数值，保留两位小数。",
   "answer": 1200.0,
   "tol": 0.00501,
   "unit": "元",
   "explain": "((10.12)-10) × 10000 ≈ 1200 元",
   "diff": 2
  },
  {
   "id": "U35-OPEN-01",
   "type": "open",
   "kp": "PM-7",
   "lesson": "U35-L10",
   "diff": 3,
   "stem": "一个小盘股模型历史胜率很高，真实模拟成交却买不到。是信号失效还是回测忽略了容量？请用两条证据回应「提高模型复杂度就能修复成交」，并指出还需要哪些数据。",
   "reference": "逐时点检查数据泄漏、换手和成交约束。<br>模型在收盘后读取公告，却假设按收盘价买入。另有一只入选股票全天成交额仅200万元，模型计划买入100万元。<br>第一处问题是信号可用时间不对，第二处是单笔需求占全天成交的一半。修正一处不能消除另一处偏差。<br>按时间切分训练、验证和最终测试，所有标准化参数只从训练集估计。再引入成交量约束与不能成交的日期。<br>分别报告原始预测、延迟后表现和成本后表现。用简单均线或行业中性基线判断复杂模型是否真的增加信息。<br>可交付成果：用树模型做一个简单选股实验，并用交叉验证揭穿过拟合"
  }
 ],
 "cards": [
  {
   "id": "U35-C-01",
   "lesson": "U35-L01",
   "front": "预测下一月收益时，下一月结果只能作为标签，不能参与当期特征构造。<br>这里最相关的概念是什么？",
   "back": "<b>监督学习</b> · supervised learning /ˈsupɝˌvaɪzd ˈlɝnɪŋ/<br>用带已知目标值的历史样本学习输入和输出之间的关系。"
  },
  {
   "id": "U35-C-02",
   "lesson": "U35-L02",
   "front": "用规模与波动划分公司前需统一量纲，否则市值数字可能主导距离。<br>这里最相关的概念是什么？",
   "back": "<b>聚类</b> · clustering /ˈkləstɝɪŋ/<br>根据特征相似度对无标签样本分组。"
  },
  {
   "id": "U35-C-03",
   "lesson": "U35-L03",
   "front": "树过深会把少数极端月份单独记住，需限制叶节点样本下限。<br>这里最相关的概念是什么？",
   "back": "<b>决策树</b> · decision tree /dɪˈsɪʒən ˈtɹi/<br>依次按特征阈值切分样本，在末端给出分类或数值预测。"
  },
  {
   "id": "U35-C-04",
   "lesson": "U35-L04",
   "front": "用公告文本预测情绪时，先比较简单词频基线，避免把公司名称记成答案。<br>这里最相关的概念是什么？",
   "back": "<b>神经网络</b> · neural network /ˈnjʊɹəl ˈnɛtˌwɝk/<br>通过多层加权运算和非线性变换学习复杂关系的模型。"
  },
  {
   "id": "U35-C-05",
   "lesson": "U35-L05",
   "front": "增加参数后训练准确率上升而验证准确率下降，是典型警讯。<br>这里最相关的概念是什么？",
   "back": "<b>过拟合</b> · overfitting /ˌoʊvɚˈfɪtɪŋ/<br>模型学到了训练样本中特有的噪声，离开该样本表现恶化。"
  },
  {
   "id": "U35-C-06",
   "lesson": "U35-L06",
   "front": "金融时间序列要保持时间顺序，标签覆盖重叠期间时还需留出隔离区。<br>这里最相关的概念是什么？",
   "back": "<b>交叉验证</b> · cross validation /ˈkɹɔs ˌvæləˈdeɪʃən/<br>重复划分训练与验证样本来比较模型表现。"
  },
  {
   "id": "U35-C-07",
   "lesson": "U35-L07",
   "front": "例如用全年价格均值标准化一月数据，就把未来走势提前交给了模型。<br>这里最相关的概念是什么？",
   "back": "<b>数据泄漏</b> · data leakage /ˈdætə ˈlikədʒ/<br>预测时本不可能取得的信息进入训练或评估流程。"
  },
  {
   "id": "U35-C-08",
   "lesson": "U35-L08",
   "front": "均线突破或所谓支撑位须先写成可执行规则，再扣费用做样本外验证。<br>这里最相关的概念是什么？",
   "back": "<b>移动平均</b> · moving average /ˈmuvɪŋ ˈævɝɪdʒ/<br>对最近固定长度的观察值求平均以平滑短期噪声。"
  },
  {
   "id": "U35-C-09",
   "lesson": "U35-L09",
   "front": "高读数也可能持续，不能直接等同于即将反转。<br>这里最相关的概念是什么？",
   "back": "<b>相对强弱指数</b> · relative strength index /ˈɹɛlətɪv ˈstɹɛŋkθ ˈɪndɛks/<br>用一段时期内平滑的平均上涨与平均下跌幅度构造零到一百的动量指标。"
  },
  {
   "id": "U35-C-10",
   "lesson": "U35-L10",
   "front": "多个模型同时减持流动性有限的股票时，历史收盘价可能无法支持计划成交量。<br>这里最相关的概念是什么？",
   "back": "<b>市场冲击</b> · market impact /ˈmɑɹkɪt ˈɪmpækt/<br>自身订单引发价格变化从而增加执行成本的现象。"
  }
 ],
 "terms": [
  {
   "id": "T-U35-01",
   "kp": "QM-9",
   "lesson": "U35-L01",
   "zh": "监督学习",
   "en": "supervised learning",
   "ipa": "/ˈsupɝˌvaɪzd ˈlɝnɪŋ/",
   "def_zh": "用带已知目标值的历史样本学习输入和输出之间的关系。预测下一月收益时，下一月结果只能作为标签，不能参与当期特征构造。",
   "def_en": "Learning from labeled examples.",
   "ex": "Supervised learning requires labeled observations."
  },
  {
   "id": "T-U35-02",
   "kp": "QM-9",
   "lesson": "U35-L02",
   "zh": "聚类",
   "en": "clustering",
   "ipa": "/ˈkləstɝɪŋ/",
   "def_zh": "根据特征相似度对无标签样本分组。用规模与波动划分公司前需统一量纲，否则市值数字可能主导距离。",
   "def_en": "Grouping observations by similarity.",
   "ex": "Clustering groups similar companies."
  },
  {
   "id": "T-U35-03",
   "kp": "QM-9",
   "lesson": "U35-L03",
   "zh": "决策树",
   "en": "decision tree",
   "ipa": "/dɪˈsɪʒən ˈtɹi/",
   "def_zh": "依次按特征阈值切分样本，在末端给出分类或数值预测。树过深会把少数极端月份单独记住，需限制叶节点样本下限。",
   "def_en": "Prediction through successive decision rules.",
   "ex": "A decision tree splits observations by rules."
  },
  {
   "id": "T-U35-04",
   "kp": "QM-9",
   "lesson": "U35-L04",
   "zh": "神经网络",
   "en": "neural network",
   "ipa": "/ˈnjʊɹəl ˈnɛtˌwɝk/",
   "def_zh": "通过多层加权运算和非线性变换学习复杂关系的模型。用公告文本预测情绪时，先比较简单词频基线，避免把公司名称记成答案。",
   "def_en": "Model of connected nonlinear transformations.",
   "ex": "A neural network can process text features."
  },
  {
   "id": "T-U35-05",
   "kp": "QM-9",
   "lesson": "U35-L05",
   "zh": "过拟合",
   "en": "overfitting",
   "ipa": "/ˌoʊvɚˈfɪtɪŋ/",
   "def_zh": "模型学到了训练样本中特有的噪声，离开该样本表现恶化。增加参数后训练准确率上升而验证准确率下降，是典型警讯。",
   "def_en": "Learning noise that fails to generalize.",
   "ex": "Overfitting hurts future performance."
  },
  {
   "id": "T-U35-06",
   "kp": "QM-9",
   "lesson": "U35-L06",
   "zh": "交叉验证",
   "en": "cross validation",
   "ipa": "/ˈkɹɔs ˌvæləˈdeɪʃən/",
   "def_zh": "重复划分训练与验证样本来比较模型表现。金融时间序列要保持时间顺序，标签覆盖重叠期间时还需留出隔离区。",
   "def_en": "Repeated evaluation on held out observations.",
   "ex": "Rolling cross validation respects time order."
  },
  {
   "id": "T-U35-07",
   "kp": "QM-9",
   "lesson": "U35-L07",
   "zh": "数据泄漏",
   "en": "data leakage",
   "ipa": "/ˈdætə ˈlikədʒ/",
   "def_zh": "预测时本不可能取得的信息进入训练或评估流程。例如用全年价格均值标准化一月数据，就把未来走势提前交给了模型。",
   "def_en": "Unintended access to unavailable information.",
   "ex": "Future revisions caused data leakage."
  },
  {
   "id": "T-U35-08",
   "kp": "PM-7",
   "lesson": "U35-L08",
   "zh": "移动平均",
   "en": "moving average",
   "ipa": "/ˈmuvɪŋ ˈævɝɪdʒ/",
   "def_zh": "对最近固定长度的观察值求平均以平滑短期噪声。均线突破或所谓支撑位须先写成可执行规则，再扣费用做样本外验证。",
   "def_en": "Average calculated over a shifting interval.",
   "ex": "A moving average lags abrupt changes."
  },
  {
   "id": "T-U35-09",
   "kp": "PM-7",
   "lesson": "U35-L09",
   "zh": "相对强弱指数",
   "en": "relative strength index",
   "ipa": "/ˈɹɛlətɪv ˈstɹɛŋkθ ˈɪndɛks/",
   "def_zh": "用一段时期内平滑的平均上涨与平均下跌幅度构造零到一百的动量指标。高读数也可能持续，不能直接等同于即将反转。",
   "def_en": "Momentum measure comparing recent gains and losses.",
   "ex": "A strong trend can keep the relative strength index high."
  },
  {
   "id": "T-U35-10",
   "kp": "PM-7",
   "lesson": "U35-L10",
   "zh": "市场冲击",
   "en": "market impact",
   "ipa": "/ˈmɑɹkɪt ˈɪmpækt/",
   "def_zh": "自身订单引发价格变化从而增加执行成本的现象。多个模型同时减持流动性有限的股票时，历史收盘价可能无法支持计划成交量。",
   "def_en": "Price change caused by trading activity.",
   "ex": "Market impact grows with order size."
  }
 ],
 "cases": {
  "main": "一个小盘股模型历史胜率很高，真实模拟成交却买不到。是信号失效还是回测忽略了容量？<br>以下为教学模拟，按各题独立给定的数据作答。"
 },
 "summary": "<h1>机器学习与技术分析</h1><p>一个小盘股模型历史胜率很高，真实模拟成交却买不到。是信号失效还是回测忽略了容量？</p><div class=\"tip\">逐时点检查数据泄漏、换手和成交约束。</div><p><b>监督学习</b>　用带已知目标值的历史样本学习输入和输出之间的关系。</p><p><b>聚类</b>　根据特征相似度对无标签样本分组。</p><p><b>决策树</b>　依次按特征阈值切分样本，在末端给出分类或数值预测。</p><p><b>神经网络</b>　通过多层加权运算和非线性变换学习复杂关系的模型。</p><p><b>过拟合</b>　模型学到了训练样本中特有的噪声，离开该样本表现恶化。</p><p><b>交叉验证</b>　重复划分训练与验证样本来比较模型表现。</p><p><b>数据泄漏</b>　预测时本不可能取得的信息进入训练或评估流程。</p><p><b>移动平均</b>　对最近固定长度的观察值求平均以平滑短期噪声。</p><p><b>相对强弱指数</b>　用一段时期内平滑的平均上涨与平均下跌幅度构造零到一百的动量指标。</p><p><b>市场冲击</b>　自身订单引发价格变化从而增加执行成本的现象。</p><p>最近三天收盘10、12、14元，三日简单移动均价多少？</p><div class=\"formula\">(22+(14)) ÷ 3 ≈ 12 元</div><p>计划按10元买10000股，实际均价10.05元，忽略手续费，额外成本多少？</p><div class=\"formula\">((10.05)-10) × 10000 ≈ 500 元</div><h3>案例复盘 · 教学模拟</h3><p>模型在收盘后读取公告，却假设按收盘价买入。另有一只入选股票全天成交额仅200万元，模型计划买入100万元。</p><p>第一处问题是信号可用时间不对，第二处是单笔需求占全天成交的一半。修正一处不能消除另一处偏差。</p><p>按时间切分训练、验证和最终测试，所有标准化参数只从训练集估计。再引入成交量约束与不能成交的日期。</p><p>分别报告原始预测、延迟后表现和成本后表现。用简单均线或行业中性基线判断复杂模型是否真的增加信息。</p>",
 "weekend": {
  "minutes": 90,
  "html": "<h3>用树模型做一个简单选股实验，并用交叉验证揭穿过拟合</h3><p>先用以下模拟数据做两个独立的单元测试，再接入真实材料。公式中 x 代表题目变化的参数，** 表示乘方。</p><p>最近三天收盘10、12、14元，三日简单移动均价多少？</p><pre>(22+x)/3</pre><p>(22+(14)) ÷ 3 ≈ 12 元</p><details><summary>最近三天收盘10、12、17元，三日简单移动均价多少？</summary>(22+(17)) ÷ 3 ≈ 13 元</details><p>计划按10元买10000股，实际均价10.05元，忽略手续费，额外成本多少？</p><pre>(x-10)*10000</pre><p>((10.05)-10) × 10000 ≈ 500 元</p><details><summary>计划按10元买10000股，实际均价10.12元，忽略手续费，额外成本多少？</summary>((10.12)-10) × 10000 ≈ 1200 元</details><h3>研究记录</h3><p>一个小盘股模型历史胜率很高，真实模拟成交却买不到。是信号失效还是回测忽略了容量？</p><p>列出原始数据、观察日期、计量单位和缺失项。改变一个假设，比较结论。将计算与解释分开保存，记录哪条证据会使你改变判断。</p>"
 },
 "sources": [
  [
   "Machine Learning",
   "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/machine-learning"
  ]
 ],
 "refs": "链接供案例背景或方法延伸阅读。练习数据均为模拟，未代表实际成交或投资建议。"
};
