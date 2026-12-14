(window.FIN = window.FIN || {units:{}}).units.U51 = {
 "id": "U51",
 "title": "汇率决定、经济增长与地缘政治",
 "subtitle": "Exchange Rate Determination · Economic Growth · Regulation & Geopolitics",
 "tagline": "案例推演与计算练习",
 "opening": "2024年8月日元套息头寸平仓引发关注。借低息货币持有高息资产，利差为何可能被一次汇率波动抹掉？",
 "points": [
  "EC-8",
  "EC-9",
  "EC-10"
 ],
 "lessons": [
  {
   "id": "U51-L01",
   "title": "抛补利率平价",
   "minutes": 5,
   "html": "<div class=\"def\"><b>covered interest parity</b><br>Covered interest parity links interest and forward rates.</div><div class=\"hook\"><p>2024年8月日元套息头寸平仓引发关注。借低息货币持有高息资产，利差为何可能被一次汇率波动抹掉？</p></div><p>在无摩擦同期限条件下，远期汇率与即期汇率之比由两币利率增长倍数之比决定。</p><p>按本币每单位外币报价，本币利率放在分子。</p><h3>动手算 · 教学模拟</h3><p>即期每外币7元本币，本币年息5%，外币年息2%，一年无摩擦远期价多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">7 × (1+(5) ÷ 100) ÷ 1.02 ≈ 7.2059 元</div></details><div class=\"muted small\">所属知识点 · 汇率决定理论</div>",
   "checks": [
    "U51-CP-01"
   ]
  },
  {
   "id": "U51-L02",
   "title": "非抛补利率平价",
   "minutes": 4,
   "html": "<div class=\"def\"><b>uncovered interest parity</b><br>Uncovered interest parity concerns expectations.</div><p>用预期未来即期汇率代替远期汇率的理论关系。</p><p>它依赖预期和风险补偿假设，实际汇率可以大幅偏离推算值。</p><h3>模拟案例 · 阅读数据</h3><p>假定借入100单位融资货币，一年利息1%，换成另一货币后投资赚5%，到期资产货币相对融资货币贬值8%。</p><details class=\"card\"><summary>回忆上一节 · 抛补利率平价</summary><p>在无摩擦同期限条件下，远期汇率与即期汇率之比由两币利率增长倍数之比决定。按本币每单位外币报价，本币利率放在分子。</p></details><div class=\"muted small\">所属知识点 · 汇率决定理论</div>",
   "checks": [
    "U51-CP-02"
   ]
  },
  {
   "id": "U51-L03",
   "title": "购买力平价",
   "minutes": 4,
   "html": "<div class=\"def\"><b>purchasing power parity</b><br>Local services complicate purchasing power parity.</div><p>用不同货币购买可比商品篮子的成本解释长期相对价格。</p><p>非贸易服务、运输费与税费使短期汇率偏离，不能据此确定转折日期。</p><h3>想一想</h3><p>长期购买力关系如何粗估？</p><details class=\"card\"><summary>对照推理过程</summary><p>若本国物价涨5%、外国涨2%，按相对购买力平价，本币每外币报价约升1.05÷1.02−1，即2.94%。短期资本流动可以主导实际变化。</p></details><details class=\"card\"><summary>回忆上一节 · 非抛补利率平价</summary><p>用预期未来即期汇率代替远期汇率的理论关系。它依赖预期和风险补偿假设，实际汇率可以大幅偏离推算值。</p></details><div class=\"muted small\">所属知识点 · 汇率决定理论</div>",
   "checks": [
    "U51-CP-03"
   ]
  },
  {
   "id": "U51-L04",
   "title": "套息交易",
   "minutes": 4,
   "html": "<div class=\"def\"><b>carry trade</b><br>Currency moves can erase carry trade income.</div><p>通过低利率货币融资以持有高利率资产的安排。</p><p>若融资货币迅速升值，偿债需要更多资产收益，拥挤平仓还会放大波动。</p><details class=\"card\"><summary>回忆上一节 · 购买力平价</summary><p>用不同货币购买可比商品篮子的成本解释长期相对价格。非贸易服务、运输费与税费使短期汇率偏离，不能据此确定转折日期。</p></details><div class=\"muted small\">所属知识点 · 汇率决定理论</div>",
   "checks": [
    "U51-CP-04"
   ]
  },
  {
   "id": "U51-L05",
   "title": "资本外流压力",
   "minutes": 4,
   "html": "<div class=\"def\"><b>capital flight</b><br>Uncertainty contributed to capital flight.</div><p>资金因担忧风险而迅速转向外部资产的现象。</p><p>分析时区分正常跨境配置、企业偿还外债和避险性流动，不能只看一项储备变化。</p><h3>模拟案例 · 拆解问题</h3><details class=\"card\"><summary>回看前面的推演</summary><p>假定借入100单位融资货币，一年利息1%，换成另一货币后投资赚5%，到期资产货币相对融资货币贬值8%。</p></details><p>折回融资币种为100×1.05×0.92=96.6，应偿本金和利息共101。</p><details class=\"card\"><summary>回忆上一节 · 套息交易</summary><p>通过低利率货币融资以持有高利率资产的安排。若融资货币迅速升值，偿债需要更多资产收益，拥挤平仓还会放大波动。</p></details><div class=\"muted small\">所属知识点 · 汇率决定理论</div>",
   "checks": [
    "U51-CP-05"
   ]
  },
  {
   "id": "U51-L06",
   "title": "增长核算",
   "minutes": 4,
   "html": "<div class=\"def\"><b>growth accounting</b><br>Growth accounting separates factor contributions.</div><p>按生产函数把产出增长分为资本、劳动投入和剩余效率成分。</p><p>资本增长需乘对应产出弹性，不能直接与就业增速相加。</p><h3>想一想</h3><p>经济增长高是否保证原股东回报高？</p><details class=\"card\"><summary>对照推理过程</summary><p>总产出增长可能由新资本、劳动力或技术驱动。若新增股份稀释、竞争压低利润率或起点估值很高，老股东的每股回报未必同步。</p></details><details class=\"card\"><summary>回忆上一节 · 资本外流压力</summary><p>资金因担忧风险而迅速转向外部资产的现象。分析时区分正常跨境配置、企业偿还外债和避险性流动，不能只看一项储备变化。</p></details><div class=\"muted small\">所属知识点 · 经济增长</div>",
   "checks": [
    "U51-CP-06"
   ]
  },
  {
   "id": "U51-L07",
   "title": "全要素生产率",
   "minutes": 5,
   "html": "<div class=\"def\"><b>total factor productivity</b><br>Better organization raised total factor productivity.</div><p>在给定资本和劳动投入后体现的产出效率。</p><p>增长核算的剩余项还会吸收测量误差和产能利用率变化，不能全部解释为技术突破。</p><h3>模拟案例 · 验证假设</h3><details class=\"card\"><summary>回看前面的推演</summary><p>假定借入100单位融资货币，一年利息1%，换成另一货币后投资赚5%，到期资产货币相对融资货币贬值8%。</p><p>折回融资币种为100×1.05×0.92=96.6，应偿本金和利息共101。</p></details><p>净差为负4.4。即使本地投资回报高于融资利率，汇率变化仍能使整体结果为负。</p><h3>动手算 · 教学模拟</h3><p>产出增长6%，资本贡献2个百分点，劳动贡献1.5个百分点，剩余生产率贡献多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">4-(1.5) ≈ 2.5 个百分点</div></details><div class=\"muted small\">所属知识点 · 经济增长</div>",
   "checks": [
    "U51-CP-07"
   ]
  },
  {
   "id": "U51-L08",
   "title": "边际报酬递减",
   "minutes": 4,
   "html": "<div class=\"def\"><b>diminishing returns</b><br>Fixed land can cause diminishing returns.</div><p>在其他投入固定时，增加同一投入带来的额外产出逐步下降。</p><p>单靠堆机器难以永久维持人均增长，知识积累可能改变生产关系。</p><h3>想一想</h3><p>如何做地缘情景分析？</p><details class=\"card\"><summary>对照推理过程</summary><p>把进口受限映射为单位成本和交付周期，出口限制映射为销量和市场准入。将不可核实的概率保留为情景范围，另列已采取的替代措施。</p></details><details class=\"card\"><summary>回忆上一节 · 全要素生产率</summary><p>在给定资本和劳动投入后体现的产出效率。增长核算的剩余项还会吸收测量误差和产能利用率变化，不能全部解释为技术突破。</p></details><div class=\"muted small\">所属知识点 · 经济增长</div>",
   "checks": [
    "U51-CP-08"
   ]
  },
  {
   "id": "U51-L09",
   "title": "监管俘获",
   "minutes": 4,
   "html": "<div class=\"def\"><b>regulatory capture</b><br>Regulatory capture may deter competition.</div><p>监管决策受被监管行业利益过度影响而偏离公共目标。</p><p>观察准入门槛时要区分真实风险控制与保护既有企业的效果。</p><details class=\"card\"><summary>回忆上一节 · 边际报酬递减</summary><p>在其他投入固定时，增加同一投入带来的额外产出逐步下降。单靠堆机器难以永久维持人均增长，知识积累可能改变生产关系。</p></details><div class=\"muted small\">所属知识点 · 监管与地缘政治</div>",
   "checks": [
    "U51-CP-09"
   ]
  },
  {
   "id": "U51-L10",
   "title": "地缘政治风险",
   "minutes": 5,
   "html": "<div class=\"def\"><b>geopolitical risk</b><br>Supply disruptions increased geopolitical risk.</div><p>国家间冲突、制裁或贸易关系改变影响资产现金流的可能。</p><p>按供应链、成本、销量与折现率列出路径，避免把同一损失重复扣除。</p><h3>模拟案例 · 形成判断</h3><details class=\"card\"><summary>回看前面的推演</summary><p>假定借入100单位融资货币，一年利息1%，换成另一货币后投资赚5%，到期资产货币相对融资货币贬值8%。</p><p>折回融资币种为100×1.05×0.92=96.6，应偿本金和利息共101。</p><p>净差为负4.4。即使本地投资回报高于融资利率，汇率变化仍能使整体结果为负。</p></details><p>若存在担保要求，损失还可能触发被迫缩减头寸。把利差、汇率与流动性三项分别归因，再判断冲击是否来自同一因素。</p><h3>回到开场问题</h3><p>2024年8月日元套息头寸平仓引发关注。借低息货币持有高息资产，利差为何可能被一次汇率波动抹掉？</p><div class=\"tip\">先统一计价货币并计算融资偿付。</div><p>复盘时排除两种误读：① 名义利差就是锁定利润；② 融资货币升值总能降低还款压力。用本节笔记记录你的判断依据。</p><div class=\"muted small\">所属知识点 · 监管与地缘政治</div>",
   "checks": [
    "U51-CP-10"
   ]
  }
 ],
 "questions": [
  {
   "id": "U51-CP-01",
   "type": "mc",
   "lesson": "U51-L01",
   "kp": "EC-8",
   "diff": 1,
   "stem": "哪一项最能解释 covered interest parity（抛补利率平价）？",
   "options": [
    "在无摩擦同期限条件下，远期汇率与即期汇率之比由两币利率增长倍数之比决定",
    "国家间冲突、制裁或贸易关系改变影响资产现金流的可能",
    "在给定资本和劳动投入后体现的产出效率"
   ],
   "answer": 0,
   "explain": "在无摩擦同期限条件下，远期汇率与即期汇率之比由两币利率增长倍数之比决定。按本币每单位外币报价，本币利率放在分子。",
   "check": true
  },
  {
   "id": "U51-CP-02",
   "type": "mc",
   "lesson": "U51-L02",
   "kp": "EC-8",
   "diff": 1,
   "stem": "哪一项最能解释 uncovered interest parity（非抛补利率平价）？",
   "options": [
    "按生产函数把产出增长分为资本、劳动投入和剩余效率成分",
    "用预期未来即期汇率代替远期汇率的理论关系",
    "在其他投入固定时，增加同一投入带来的额外产出逐步下降"
   ],
   "answer": 1,
   "explain": "用预期未来即期汇率代替远期汇率的理论关系。它依赖预期和风险补偿假设，实际汇率可以大幅偏离推算值。",
   "check": true
  },
  {
   "id": "U51-CP-03",
   "type": "mc",
   "lesson": "U51-L03",
   "kp": "EC-8",
   "diff": 1,
   "stem": "哪一项最能解释 purchasing power parity（购买力平价）？",
   "options": [
    "用不同货币购买可比商品篮子的成本解释长期相对价格",
    "用预期未来即期汇率代替远期汇率的理论关系",
    "在无摩擦同期限条件下，远期汇率与即期汇率之比由两币利率增长倍数之比决定"
   ],
   "answer": 0,
   "explain": "用不同货币购买可比商品篮子的成本解释长期相对价格。非贸易服务、运输费与税费使短期汇率偏离，不能据此确定转折日期。",
   "check": true
  },
  {
   "id": "U51-CP-04",
   "type": "mc",
   "lesson": "U51-L04",
   "kp": "EC-8",
   "diff": 1,
   "stem": "哪一项最能解释 carry trade（套息交易）？",
   "options": [
    "在无摩擦同期限条件下，远期汇率与即期汇率之比由两币利率增长倍数之比决定",
    "通过低利率货币融资以持有高利率资产的安排",
    "监管决策受被监管行业利益过度影响而偏离公共目标"
   ],
   "answer": 1,
   "explain": "通过低利率货币融资以持有高利率资产的安排。若融资货币迅速升值，偿债需要更多资产收益，拥挤平仓还会放大波动。",
   "check": true
  },
  {
   "id": "U51-CP-05",
   "type": "mc",
   "lesson": "U51-L05",
   "kp": "EC-8",
   "diff": 1,
   "stem": "哪一项最能解释 capital flight（资本外流压力）？",
   "options": [
    "资金因担忧风险而迅速转向外部资产的现象",
    "按生产函数把产出增长分为资本、劳动投入和剩余效率成分",
    "在给定资本和劳动投入后体现的产出效率"
   ],
   "answer": 0,
   "explain": "资金因担忧风险而迅速转向外部资产的现象。分析时区分正常跨境配置、企业偿还外债和避险性流动，不能只看一项储备变化。",
   "check": true
  },
  {
   "id": "U51-CP-06",
   "type": "mc",
   "lesson": "U51-L06",
   "kp": "EC-9",
   "diff": 1,
   "stem": "哪一项最能解释 growth accounting（增长核算）？",
   "options": [
    "在无摩擦同期限条件下，远期汇率与即期汇率之比由两币利率增长倍数之比决定",
    "按生产函数把产出增长分为资本、劳动投入和剩余效率成分",
    "通过低利率货币融资以持有高利率资产的安排"
   ],
   "answer": 1,
   "explain": "按生产函数把产出增长分为资本、劳动投入和剩余效率成分。资本增长需乘对应产出弹性，不能直接与就业增速相加。",
   "check": true
  },
  {
   "id": "U51-CP-07",
   "type": "mc",
   "lesson": "U51-L07",
   "kp": "EC-9",
   "diff": 1,
   "stem": "哪一项最能解释 total factor productivity（全要素生产率）？",
   "options": [
    "监管决策受被监管行业利益过度影响而偏离公共目标",
    "在无摩擦同期限条件下，远期汇率与即期汇率之比由两币利率增长倍数之比决定",
    "在给定资本和劳动投入后体现的产出效率"
   ],
   "answer": 2,
   "explain": "在给定资本和劳动投入后体现的产出效率。增长核算的剩余项还会吸收测量误差和产能利用率变化，不能全部解释为技术突破。",
   "check": true
  },
  {
   "id": "U51-CP-08",
   "type": "mc",
   "lesson": "U51-L08",
   "kp": "EC-9",
   "diff": 1,
   "stem": "哪一项最能解释 diminishing returns（边际报酬递减）？",
   "options": [
    "在其他投入固定时，增加同一投入带来的额外产出逐步下降",
    "用预期未来即期汇率代替远期汇率的理论关系",
    "用不同货币购买可比商品篮子的成本解释长期相对价格"
   ],
   "answer": 0,
   "explain": "在其他投入固定时，增加同一投入带来的额外产出逐步下降。单靠堆机器难以永久维持人均增长，知识积累可能改变生产关系。",
   "check": true
  },
  {
   "id": "U51-CP-09",
   "type": "mc",
   "lesson": "U51-L09",
   "kp": "EC-10",
   "diff": 1,
   "stem": "哪一项最能解释 regulatory capture（监管俘获）？",
   "options": [
    "在给定资本和劳动投入后体现的产出效率",
    "监管决策受被监管行业利益过度影响而偏离公共目标",
    "在无摩擦同期限条件下，远期汇率与即期汇率之比由两币利率增长倍数之比决定"
   ],
   "answer": 1,
   "explain": "监管决策受被监管行业利益过度影响而偏离公共目标。观察准入门槛时要区分真实风险控制与保护既有企业的效果。",
   "check": true
  },
  {
   "id": "U51-CP-10",
   "type": "mc",
   "lesson": "U51-L10",
   "kp": "EC-10",
   "diff": 1,
   "stem": "哪一项最能解释 geopolitical risk（地缘政治风险）？",
   "options": [
    "用预期未来即期汇率代替远期汇率的理论关系",
    "国家间冲突、制裁或贸易关系改变影响资产现金流的可能",
    "按生产函数把产出增长分为资本、劳动投入和剩余效率成分"
   ],
   "answer": 1,
   "explain": "国家间冲突、制裁或贸易关系改变影响资产现金流的可能。按供应链、成本、销量与折现率列出路径，避免把同一损失重复扣除。",
   "check": true
  },
  {
   "id": "U51-MC-01",
   "type": "mc",
   "lesson": "U51-L01",
   "kp": "EC-8",
   "diff": 2,
   "stem": "按本币每单位外币报价，本币利率放在分子。<br>这段话对应哪个概念？",
   "options": [
    "抛补利率平价",
    "监管俘获",
    "全要素生产率"
   ],
   "answer": 0,
   "explain": "<b>抛补利率平价</b>。按本币每单位外币报价，本币利率放在分子。<br>抛补利率平价：在无摩擦同期限条件下，远期汇率与即期汇率之比由两币利率增长倍数之比决定。<br>全要素生产率：在给定资本和劳动投入后体现的产出效率。<br>监管俘获：监管决策受被监管行业利益过度影响而偏离公共目标。"
  },
  {
   "id": "U51-MC-02",
   "type": "mc",
   "lesson": "U51-L02",
   "kp": "EC-8",
   "diff": 2,
   "stem": "它依赖预期和风险补偿假设，实际汇率可以大幅偏离推算值。<br>这段话对应哪个概念？",
   "options": [
    "地缘政治风险",
    "监管俘获",
    "非抛补利率平价"
   ],
   "answer": 2,
   "explain": "<b>非抛补利率平价</b>。它依赖预期和风险补偿假设，实际汇率可以大幅偏离推算值。<br>非抛补利率平价：用预期未来即期汇率代替远期汇率的理论关系。<br>监管俘获：监管决策受被监管行业利益过度影响而偏离公共目标。<br>地缘政治风险：国家间冲突、制裁或贸易关系改变影响资产现金流的可能。"
  },
  {
   "id": "U51-MC-03",
   "type": "mc",
   "lesson": "U51-L03",
   "kp": "EC-8",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>Local services complicate purchasing power parity.</i><br>其中的核心术语指什么？",
   "options": [
    "抛补利率平价",
    "边际报酬递减",
    "购买力平价"
   ],
   "answer": 2,
   "explain": "<b>购买力平价</b>。非贸易服务、运输费与税费使短期汇率偏离，不能据此确定转折日期。<br>抛补利率平价：在无摩擦同期限条件下，远期汇率与即期汇率之比由两币利率增长倍数之比决定。<br>购买力平价：用不同货币购买可比商品篮子的成本解释长期相对价格。<br>边际报酬递减：在其他投入固定时，增加同一投入带来的额外产出逐步下降。"
  },
  {
   "id": "U51-MC-04",
   "type": "mc",
   "lesson": "U51-L04",
   "kp": "EC-8",
   "diff": 2,
   "stem": "若融资货币迅速升值，偿债需要更多资产收益，拥挤平仓还会放大波动。<br>这段话对应哪个概念？",
   "options": [
    "地缘政治风险",
    "增长核算",
    "套息交易"
   ],
   "answer": 2,
   "explain": "<b>套息交易</b>。若融资货币迅速升值，偿债需要更多资产收益，拥挤平仓还会放大波动。<br>套息交易：通过低利率货币融资以持有高利率资产的安排。<br>增长核算：按生产函数把产出增长分为资本、劳动投入和剩余效率成分。<br>地缘政治风险：国家间冲突、制裁或贸易关系改变影响资产现金流的可能。"
  },
  {
   "id": "U51-MC-05",
   "type": "mc",
   "lesson": "U51-L05",
   "kp": "EC-8",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Rapid movement of funds away from local assets.",
   "options": [
    "capital flight",
    "total factor productivity",
    "covered interest parity"
   ],
   "answer": 0,
   "explain": "<b>资本外流压力</b>。分析时区分正常跨境配置、企业偿还外债和避险性流动，不能只看一项储备变化。<br>抛补利率平价：在无摩擦同期限条件下，远期汇率与即期汇率之比由两币利率增长倍数之比决定。<br>资本外流压力：资金因担忧风险而迅速转向外部资产的现象。<br>全要素生产率：在给定资本和劳动投入后体现的产出效率。"
  },
  {
   "id": "U51-MC-06",
   "type": "mc",
   "lesson": "U51-L06",
   "kp": "EC-9",
   "diff": 2,
   "stem": "资本增长需乘对应产出弹性，不能直接与就业增速相加。<br>这段话对应哪个概念？",
   "options": [
    "资本外流压力",
    "增长核算",
    "边际报酬递减"
   ],
   "answer": 1,
   "explain": "<b>增长核算</b>。资本增长需乘对应产出弹性，不能直接与就业增速相加。<br>资本外流压力：资金因担忧风险而迅速转向外部资产的现象。<br>增长核算：按生产函数把产出增长分为资本、劳动投入和剩余效率成分。<br>边际报酬递减：在其他投入固定时，增加同一投入带来的额外产出逐步下降。"
  },
  {
   "id": "U51-MC-07",
   "type": "mc",
   "lesson": "U51-L07",
   "kp": "EC-9",
   "diff": 2,
   "stem": "增长核算的剩余项还会吸收测量误差和产能利用率变化，不能全部解释为技术突破。<br>这段话对应哪个概念？",
   "options": [
    "全要素生产率",
    "监管俘获",
    "套息交易"
   ],
   "answer": 0,
   "explain": "<b>全要素生产率</b>。增长核算的剩余项还会吸收测量误差和产能利用率变化，不能全部解释为技术突破。<br>套息交易：通过低利率货币融资以持有高利率资产的安排。<br>全要素生产率：在给定资本和劳动投入后体现的产出效率。<br>监管俘获：监管决策受被监管行业利益过度影响而偏离公共目标。"
  },
  {
   "id": "U51-MC-08",
   "type": "mc",
   "lesson": "U51-L08",
   "kp": "EC-9",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>Fixed land can cause diminishing returns.</i><br>其中的核心术语指什么？",
   "options": [
    "监管俘获",
    "边际报酬递减",
    "增长核算"
   ],
   "answer": 1,
   "explain": "<b>边际报酬递减</b>。单靠堆机器难以永久维持人均增长，知识积累可能改变生产关系。<br>增长核算：按生产函数把产出增长分为资本、劳动投入和剩余效率成分。<br>边际报酬递减：在其他投入固定时，增加同一投入带来的额外产出逐步下降。<br>监管俘获：监管决策受被监管行业利益过度影响而偏离公共目标。"
  },
  {
   "id": "U51-MC-09",
   "type": "mc",
   "lesson": "U51-L09",
   "kp": "EC-10",
   "diff": 2,
   "stem": "观察准入门槛时要区分真实风险控制与保护既有企业的效果。<br>这段话对应哪个概念？",
   "options": [
    "监管俘获",
    "套息交易",
    "增长核算"
   ],
   "answer": 0,
   "explain": "<b>监管俘获</b>。观察准入门槛时要区分真实风险控制与保护既有企业的效果。<br>套息交易：通过低利率货币融资以持有高利率资产的安排。<br>增长核算：按生产函数把产出增长分为资本、劳动投入和剩余效率成分。<br>监管俘获：监管决策受被监管行业利益过度影响而偏离公共目标。"
  },
  {
   "id": "U51-MC-10",
   "type": "mc",
   "lesson": "U51-L10",
   "kp": "EC-10",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Economic uncertainty arising from international tensions.",
   "options": [
    "diminishing returns",
    "geopolitical risk",
    "capital flight"
   ],
   "answer": 1,
   "explain": "<b>地缘政治风险</b>。按供应链、成本、销量与折现率列出路径，避免把同一损失重复扣除。<br>资本外流压力：资金因担忧风险而迅速转向外部资产的现象。<br>边际报酬递减：在其他投入固定时，增加同一投入带来的额外产出逐步下降。<br>地缘政治风险：国家间冲突、制裁或贸易关系改变影响资产现金流的可能。"
  },
  {
   "id": "U51-CS-01",
   "type": "mc",
   "lesson": "U51-L10",
   "kp": "EC-10",
   "diff": 3,
   "stem": "对本案例「汇率决定、经济增长与地缘政治」，最合理的判断是什么？",
   "options": [
    "名义利差就是锁定利润",
    "融资货币升值总能降低还款压力",
    "先统一计价货币并计算融资偿付"
   ],
   "answer": 2,
   "explain": "先统一计价货币并计算融资偿付。在无摩擦同期限条件下，远期汇率与即期汇率之比由两币利率增长倍数之比决定。按本币每单位外币报价，本币利率放在分子。",
   "caseId": "main"
  },
  {
   "id": "U51-CS-02",
   "type": "mc",
   "lesson": "U51-L01",
   "kp": "EC-8",
   "diff": 2,
   "stem": "即期每外币7元本币，本币年息5%，外币年息2%，一年无摩擦远期价多少？",
   "options": [
    "8.6471元",
    "7.2059元",
    "5.7647元"
   ],
   "answer": 1,
   "explain": "7 × (1+(5) ÷ 100) ÷ 1.02 ≈ 7.2059 元",
   "caseId": "main"
  },
  {
   "id": "U51-NUM-01",
   "kp": "EC-8",
   "type": "num",
   "lesson": "U51-L01",
   "stem": "即期每外币7元本币，本币年息3%，外币年息2%，一年无摩擦远期价多少？ 输入数值，保留两位小数。",
   "answer": 7.068627,
   "tol": 0.00501,
   "unit": "元",
   "explain": "7 × (1+(3) ÷ 100) ÷ 1.02 ≈ 7.0686 元",
   "diff": 2
  },
  {
   "id": "U51-CS-03",
   "type": "mc",
   "lesson": "U51-L07",
   "kp": "EC-9",
   "diff": 2,
   "stem": "产出增长6%，资本贡献2个百分点，劳动贡献1.5个百分点，剩余生产率贡献多少？",
   "options": [
    "2.5个百分点",
    "2个百分点",
    "1.5个百分点"
   ],
   "answer": 0,
   "explain": "4-(1.5) ≈ 2.5 个百分点",
   "caseId": "main"
  },
  {
   "id": "U51-NUM-02",
   "kp": "EC-9",
   "type": "num",
   "lesson": "U51-L07",
   "stem": "产出增长6%，资本贡献2个百分点，劳动贡献2.2个百分点，剩余生产率贡献多少？ 输入数值，保留两位小数。",
   "answer": 1.8,
   "tol": 0.00501,
   "unit": "个百分点",
   "explain": "4-(2.2) ≈ 1.8 个百分点",
   "diff": 2
  },
  {
   "id": "U51-OPEN-01",
   "type": "open",
   "kp": "EC-10",
   "lesson": "U51-L10",
   "diff": 3,
   "stem": "2024年8月日元套息头寸平仓引发关注。借低息货币持有高息资产，利差为何可能被一次汇率波动抹掉？请用两条证据回应「名义利差就是锁定利润」，并指出还需要哪些数据。",
   "reference": "先统一计价货币并计算融资偿付。<br>假定借入100单位融资货币，一年利息1%，换成另一货币后投资赚5%，到期资产货币相对融资货币贬值8%。<br>折回融资币种为100×1.05×0.92=96.6，应偿本金和利息共101。<br>净差为负4.4。即使本地投资回报高于融资利率，汇率变化仍能使整体结果为负。<br>若存在担保要求，损失还可能触发被迫缩减头寸。把利差、汇率与流动性三项分别归因，再判断冲击是否来自同一因素。<br>可交付成果：利率平价与套息收益模拟"
  }
 ],
 "cards": [
  {
   "id": "U51-C-01",
   "lesson": "U51-L01",
   "front": "按本币每单位外币报价，本币利率放在分子。<br>这里最相关的概念是什么？",
   "back": "<b>抛补利率平价</b> · covered interest parity /ˈkʌvɚd ˈɪntɹəst ˈpɛɹəti/<br>在无摩擦同期限条件下，远期汇率与即期汇率之比由两币利率增长倍数之比决定。"
  },
  {
   "id": "U51-C-02",
   "lesson": "U51-L02",
   "front": "它依赖预期和风险补偿假设，实际汇率可以大幅偏离推算值。<br>这里最相关的概念是什么？",
   "back": "<b>非抛补利率平价</b> · uncovered interest parity /ʌnˈkʌvɚd ˈɪntɹəst ˈpɛɹəti/<br>用预期未来即期汇率代替远期汇率的理论关系。"
  },
  {
   "id": "U51-C-03",
   "lesson": "U51-L03",
   "front": "非贸易服务、运输费与税费使短期汇率偏离，不能据此确定转折日期。<br>这里最相关的概念是什么？",
   "back": "<b>购买力平价</b> · purchasing power parity /ˈpɝtʃəsɪŋ ˈpaʊɝ ˈpɛɹəti/<br>用不同货币购买可比商品篮子的成本解释长期相对价格。"
  },
  {
   "id": "U51-C-04",
   "lesson": "U51-L04",
   "front": "若融资货币迅速升值，偿债需要更多资产收益，拥挤平仓还会放大波动。<br>这里最相关的概念是什么？",
   "back": "<b>套息交易</b> · carry trade /ˈkæɹi ˈtɹeɪd/<br>通过低利率货币融资以持有高利率资产的安排。"
  },
  {
   "id": "U51-C-05",
   "lesson": "U51-L05",
   "front": "分析时区分正常跨境配置、企业偿还外债和避险性流动，不能只看一项储备变化。<br>这里最相关的概念是什么？",
   "back": "<b>资本外流压力</b> · capital flight /ˈkæpətəl ˈflaɪt/<br>资金因担忧风险而迅速转向外部资产的现象。"
  },
  {
   "id": "U51-C-06",
   "lesson": "U51-L06",
   "front": "资本增长需乘对应产出弹性，不能直接与就业增速相加。<br>这里最相关的概念是什么？",
   "back": "<b>增长核算</b> · growth accounting /ˈɡɹoʊθ əˈkaʊnɪŋ/<br>按生产函数把产出增长分为资本、劳动投入和剩余效率成分。"
  },
  {
   "id": "U51-C-07",
   "lesson": "U51-L07",
   "front": "增长核算的剩余项还会吸收测量误差和产能利用率变化，不能全部解释为技术突破。<br>这里最相关的概念是什么？",
   "back": "<b>全要素生产率</b> · total factor productivity /ˈtoʊtəl ˈfæktɝ ˌpɹoʊdəkˈtɪvəti/<br>在给定资本和劳动投入后体现的产出效率。"
  },
  {
   "id": "U51-C-08",
   "lesson": "U51-L08",
   "front": "单靠堆机器难以永久维持人均增长，知识积累可能改变生产关系。<br>这里最相关的概念是什么？",
   "back": "<b>边际报酬递减</b> · diminishing returns /dɪˈmɪnɪʃɪŋ ɹiˈtɝnz/<br>在其他投入固定时，增加同一投入带来的额外产出逐步下降。"
  },
  {
   "id": "U51-C-09",
   "lesson": "U51-L09",
   "front": "观察准入门槛时要区分真实风险控制与保护既有企业的效果。<br>这里最相关的概念是什么？",
   "back": "<b>监管俘获</b> · regulatory capture /ˈɹɛɡjələˌtɔɹi ˈkæptʃɝ/<br>监管决策受被监管行业利益过度影响而偏离公共目标。"
  },
  {
   "id": "U51-C-10",
   "lesson": "U51-L10",
   "front": "按供应链、成本、销量与折现率列出路径，避免把同一损失重复扣除。<br>这里最相关的概念是什么？",
   "back": "<b>地缘政治风险</b> · geopolitical risk /ˌdʒioʊpəˈlɪtɪkəl ɹɪsk/<br>国家间冲突、制裁或贸易关系改变影响资产现金流的可能。"
  }
 ],
 "terms": [
  {
   "id": "T-U51-01",
   "kp": "EC-8",
   "lesson": "U51-L01",
   "zh": "抛补利率平价",
   "en": "covered interest parity",
   "ipa": "/ˈkʌvɚd ˈɪntɹəst ˈpɛɹəti/",
   "def_zh": "在无摩擦同期限条件下，远期汇率与即期汇率之比由两币利率增长倍数之比决定。按本币每单位外币报价，本币利率放在分子。",
   "def_en": "Interest parity using forward exchange rates.",
   "ex": "Covered interest parity links interest and forward rates."
  },
  {
   "id": "T-U51-02",
   "kp": "EC-8",
   "lesson": "U51-L02",
   "zh": "非抛补利率平价",
   "en": "uncovered interest parity",
   "ipa": "/ʌnˈkʌvɚd ˈɪntɹəst ˈpɛɹəti/",
   "def_zh": "用预期未来即期汇率代替远期汇率的理论关系。它依赖预期和风险补偿假设，实际汇率可以大幅偏离推算值。",
   "def_en": "Parity condition using expected exchange rates.",
   "ex": "Uncovered interest parity concerns expectations."
  },
  {
   "id": "T-U51-03",
   "kp": "EC-8",
   "lesson": "U51-L03",
   "zh": "购买力平价",
   "en": "purchasing power parity",
   "ipa": "/ˈpɝtʃəsɪŋ ˈpaʊɝ ˈpɛɹəti/",
   "def_zh": "用不同货币购买可比商品篮子的成本解释长期相对价格。非贸易服务、运输费与税费使短期汇率偏离，不能据此确定转折日期。",
   "def_en": "Exchange rate relation based on relative prices.",
   "ex": "Local services complicate purchasing power parity."
  },
  {
   "id": "T-U51-04",
   "kp": "EC-8",
   "lesson": "U51-L04",
   "zh": "套息交易",
   "en": "carry trade",
   "ipa": "/ˈkæɹi ˈtɹeɪd/",
   "def_zh": "通过低利率货币融资以持有高利率资产的安排。若融资货币迅速升值，偿债需要更多资产收益，拥挤平仓还会放大波动。",
   "def_en": "Exposure to differences in currency funding rates.",
   "ex": "Currency moves can erase carry trade income."
  },
  {
   "id": "T-U51-05",
   "kp": "EC-8",
   "lesson": "U51-L05",
   "zh": "资本外流压力",
   "en": "capital flight",
   "ipa": "/ˈkæpətəl ˈflaɪt/",
   "def_zh": "资金因担忧风险而迅速转向外部资产的现象。分析时区分正常跨境配置、企业偿还外债和避险性流动，不能只看一项储备变化。",
   "def_en": "Rapid movement of funds away from local assets.",
   "ex": "Uncertainty contributed to capital flight."
  },
  {
   "id": "T-U51-06",
   "kp": "EC-9",
   "lesson": "U51-L06",
   "zh": "增长核算",
   "en": "growth accounting",
   "ipa": "/ˈɡɹoʊθ əˈkaʊnɪŋ/",
   "def_zh": "按生产函数把产出增长分为资本、劳动投入和剩余效率成分。资本增长需乘对应产出弹性，不能直接与就业增速相加。",
   "def_en": "Decomposition of output growth by input source.",
   "ex": "Growth accounting separates factor contributions."
  },
  {
   "id": "T-U51-07",
   "kp": "EC-9",
   "lesson": "U51-L07",
   "zh": "全要素生产率",
   "en": "total factor productivity",
   "ipa": "/ˈtoʊtəl ˈfæktɝ ˌpɹoʊdəkˈtɪvəti/",
   "def_zh": "在给定资本和劳动投入后体现的产出效率。增长核算的剩余项还会吸收测量误差和产能利用率变化，不能全部解释为技术突破。",
   "def_en": "Efficiency of combined production inputs.",
   "ex": "Better organization raised total factor productivity."
  },
  {
   "id": "T-U51-08",
   "kp": "EC-9",
   "lesson": "U51-L08",
   "zh": "边际报酬递减",
   "en": "diminishing returns",
   "ipa": "/dɪˈmɪnɪʃɪŋ ɹiˈtɝnz/",
   "def_zh": "在其他投入固定时，增加同一投入带来的额外产出逐步下降。单靠堆机器难以永久维持人均增长，知识积累可能改变生产关系。",
   "def_en": "Falling marginal output from additional input.",
   "ex": "Fixed land can cause diminishing returns."
  },
  {
   "id": "T-U51-09",
   "kp": "EC-10",
   "lesson": "U51-L09",
   "zh": "监管俘获",
   "en": "regulatory capture",
   "ipa": "/ˈɹɛɡjələˌtɔɹi ˈkæptʃɝ/",
   "def_zh": "监管决策受被监管行业利益过度影响而偏离公共目标。观察准入门槛时要区分真实风险控制与保护既有企业的效果。",
   "def_en": "Distortion of oversight by regulated interests.",
   "ex": "Regulatory capture may deter competition."
  },
  {
   "id": "T-U51-10",
   "kp": "EC-10",
   "lesson": "U51-L10",
   "zh": "地缘政治风险",
   "en": "geopolitical risk",
   "ipa": "/ˌdʒioʊpəˈlɪtɪkəl ɹɪsk/",
   "def_zh": "国家间冲突、制裁或贸易关系改变影响资产现金流的可能。按供应链、成本、销量与折现率列出路径，避免把同一损失重复扣除。",
   "def_en": "Economic uncertainty arising from international tensions.",
   "ex": "Supply disruptions increased geopolitical risk."
  }
 ],
 "cases": {
  "main": "2024年8月日元套息头寸平仓引发关注。借低息货币持有高息资产，利差为何可能被一次汇率波动抹掉？<br>以下为教学模拟，按各题独立给定的数据作答。"
 },
 "summary": "<h1>汇率决定、经济增长与地缘政治</h1><p>2024年8月日元套息头寸平仓引发关注。借低息货币持有高息资产，利差为何可能被一次汇率波动抹掉？</p><div class=\"tip\">先统一计价货币并计算融资偿付。</div><p><b>抛补利率平价</b>　在无摩擦同期限条件下，远期汇率与即期汇率之比由两币利率增长倍数之比决定。</p><p><b>非抛补利率平价</b>　用预期未来即期汇率代替远期汇率的理论关系。</p><p><b>购买力平价</b>　用不同货币购买可比商品篮子的成本解释长期相对价格。</p><p><b>套息交易</b>　通过低利率货币融资以持有高利率资产的安排。</p><p><b>资本外流压力</b>　资金因担忧风险而迅速转向外部资产的现象。</p><p><b>增长核算</b>　按生产函数把产出增长分为资本、劳动投入和剩余效率成分。</p><p><b>全要素生产率</b>　在给定资本和劳动投入后体现的产出效率。</p><p><b>边际报酬递减</b>　在其他投入固定时，增加同一投入带来的额外产出逐步下降。</p><p><b>监管俘获</b>　监管决策受被监管行业利益过度影响而偏离公共目标。</p><p><b>地缘政治风险</b>　国家间冲突、制裁或贸易关系改变影响资产现金流的可能。</p><p>即期每外币7元本币，本币年息5%，外币年息2%，一年无摩擦远期价多少？</p><div class=\"formula\">7 × (1+(5) ÷ 100) ÷ 1.02 ≈ 7.2059 元</div><p>产出增长6%，资本贡献2个百分点，劳动贡献1.5个百分点，剩余生产率贡献多少？</p><div class=\"formula\">4-(1.5) ≈ 2.5 个百分点</div><h3>案例复盘 · 教学模拟</h3><p>假定借入100单位融资货币，一年利息1%，换成另一货币后投资赚5%，到期资产货币相对融资货币贬值8%。</p><p>折回融资币种为100×1.05×0.92=96.6，应偿本金和利息共101。</p><p>净差为负4.4。即使本地投资回报高于融资利率，汇率变化仍能使整体结果为负。</p><p>若存在担保要求，损失还可能触发被迫缩减头寸。把利差、汇率与流动性三项分别归因，再判断冲击是否来自同一因素。</p>",
 "weekend": {
  "minutes": 90,
  "html": "<h3>利率平价与套息收益模拟</h3><p>先用以下模拟数据做两个独立的单元测试，再接入真实材料。公式中 x 代表题目变化的参数，** 表示乘方。</p><p>即期每外币7元本币，本币年息5%，外币年息2%，一年无摩擦远期价多少？</p><pre>7*(1+x/100)/1.02</pre><p>7 × (1+(5) ÷ 100) ÷ 1.02 ≈ 7.2059 元</p><details><summary>即期每外币7元本币，本币年息3%，外币年息2%，一年无摩擦远期价多少？</summary>7 × (1+(3) ÷ 100) ÷ 1.02 ≈ 7.0686 元</details><p>产出增长6%，资本贡献2个百分点，劳动贡献1.5个百分点，剩余生产率贡献多少？</p><pre>4-x</pre><p>4-(1.5) ≈ 2.5 个百分点</p><details><summary>产出增长6%，资本贡献2个百分点，劳动贡献2.2个百分点，剩余生产率贡献多少？</summary>4-(2.2) ≈ 1.8 个百分点</details><h3>研究记录</h3><p>2024年8月日元套息头寸平仓引发关注。借低息货币持有高息资产，利差为何可能被一次汇率波动抹掉？</p><p>列出原始数据、观察日期、计量单位和缺失项。改变一个假设，比较结论。将计算与解释分开保存，记录哪条证据会使你改变判断。</p>"
 },
 "sources": [
  [
   "The market turbulence and carry trade unwind of August 2024",
   "https://www.bis.org/publications/bulletin-90-market-turbulence-and-carry-trade-unwind-august-2024"
  ]
 ],
 "refs": "链接供案例背景或方法延伸阅读。练习数据均为模拟，未代表实际成交或投资建议。"
};
