(window.FIN = window.FIN || {units:{}}).units.U45 = {
 "id": "U45",
 "title": "期权定价",
 "subtitle": "Option Valuation",
 "tagline": "案例推演与计算练习",
 "opening": "一份波动挂钩产品在剧烈行情中大幅缩水。为何只根据标的方向判断期权盈亏会遗漏重要因素？",
 "points": [
  "DR-4"
 ],
 "lessons": [
  {
   "id": "U45-L01",
   "title": "看涨期权",
   "minutes": 4,
   "html": "<div class=\"def\"><b>call option</b><br>A call option grants a right to buy.</div><div class=\"hook\"><p>一份波动挂钩产品在剧烈行情中大幅缩水。为何只根据标的方向判断期权盈亏会遗漏重要因素？</p></div><p>赋予买方按约定价格买入标的的权利。</p><p>到期标的105元、行权价100元，内在支付5元，若当初付了7元仍净亏2元。</p><div class=\"muted small\">所属知识点 · 期权定价</div>",
   "checks": [
    "U45-CP-01"
   ]
  },
  {
   "id": "U45-L02",
   "title": "看跌期权",
   "minutes": 4,
   "html": "<div class=\"def\"><b>put option</b><br>A put option grants a right to sell.</div><p>赋予买方按约定价格出售标的的权利。</p><p>到期市价低于行权价才有正的内在支付，净损益还要扣掉权利金。</p><h3>模拟案例 · 阅读数据</h3><p>欧式看涨权执行价100元，权利金6元。假设到期标的分别为90、103、120元，不计利息与交易费用。</p><details class=\"card\"><summary>回忆上一节 · 看涨期权</summary><p>赋予买方按约定价格买入标的的权利。到期标的105元、行权价100元，内在支付5元，若当初付了7元仍净亏2元。</p></details><div class=\"muted small\">所属知识点 · 期权定价</div>",
   "checks": [
    "U45-CP-02"
   ]
  },
  {
   "id": "U45-L03",
   "title": "行权价",
   "minutes": 4,
   "html": "<div class=\"def\"><b>strike price</b><br>The strike price determines exercise value.</div><p>合约中预先约定买卖标的所用的价格。</p><p>它决定到期支付的分界点，但考虑初始费用后，盈亏平衡点通常在另一个位置。</p><h3>想一想</h3><p>二叉树定价怎样手推？</p><details class=\"card\"><summary>对照推理过程</summary><p>现价100，一期后为120或80，无风险增长倍数1.05。风险中性上涨权重为(105−80)÷40=0.625。执行价100的看涨支付20或0，折现值约11.90。</p></details><details class=\"card\"><summary>回忆上一节 · 看跌期权</summary><p>赋予买方按约定价格出售标的的权利。到期市价低于行权价才有正的内在支付，净损益还要扣掉权利金。</p></details><div class=\"muted small\">所属知识点 · 期权定价</div>",
   "checks": [
    "U45-CP-03"
   ]
  },
  {
   "id": "U45-L04",
   "title": "期权权利金",
   "minutes": 5,
   "html": "<div class=\"def\"><b>option premium</b><br>The option premium is paid for the right.</div><p>买方为获得选择权支付的价格。</p><p>到期放弃行权时，已支付的成本仍然存在，因此要把到期支付与完整损益分开。</p><h3>动手算 · 教学模拟</h3><p>看涨期权到期标的价格112元，执行价100元，权利金6元，忽略利息，每份净损益多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">(112)-106 ≈ 6 元</div></details><div class=\"muted small\">所属知识点 · 期权定价</div>",
   "checks": [
    "U45-CP-04"
   ]
  },
  {
   "id": "U45-L05",
   "title": "看涨看跌平价",
   "minutes": 5,
   "html": "<div class=\"def\"><b>put call parity</b><br>Put call parity links two equivalent portfolios.</div><p>对同到期同执行价、无分红标的的欧式期权，看涨价加行权价现值等于看跌价加现价。</p><p>两边到期支付相同，比较时须对齐资金成本。</p><h3>模拟案例 · 拆解问题</h3><details class=\"card\"><summary>回看前面的推演</summary><p>欧式看涨权执行价100元，权利金6元。假设到期标的分别为90、103、120元，不计利息与交易费用。</p></details><p>三种到期支付依次为0、3和20元，扣去权利金后净损益为−6、−3和14元。</p><h3>动手算 · 教学模拟</h3><p>无分红欧式期权，现价100元，行权价现值98元，看涨价格8元，同条件看跌价格多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">(8)+98-100 ≈ 6 元</div></details><div class=\"muted small\">所属知识点 · 期权定价</div>",
   "checks": [
    "U45-CP-05"
   ]
  },
  {
   "id": "U45-L06",
   "title": "二叉树",
   "minutes": 4,
   "html": "<div class=\"def\"><b>binomial tree</b><br>A binomial tree supports backward valuation.</div><p>每一步用上涨与下跌两种状态近似标的运动的离散模型。</p><p>从终点支付向前按风险中性权重折现，美式权利还需逐节点比较提前行权。</p><h3>想一想</h3><p>连续模型的输入有哪些？</p><details class=\"card\"><summary>对照推理过程</summary><p>经典无分红欧式模型需要现价、执行价、剩余期限、无风险利率和波动率。记标准正态分布函数为N，看涨价为现价乘N(d₁)减执行价现值乘N(d₂)，令S为现价、K为执行价、r为连续无风险利率、σ为波动率、T为年数，d₁=[ln(S/K)+(r+σ²/2)T]/(σ√T)，d₂=d₁−σ√T。</p></details><details class=\"card\"><summary>回忆上一节 · 看涨看跌平价</summary><p>对同到期同执行价、无分红标的的欧式期权，看涨价加行权价现值等于看跌价加现价。两边到期支付相同，比较时须对齐资金成本。</p></details><div class=\"muted small\">所属知识点 · 期权定价</div>",
   "checks": [
    "U45-CP-06"
   ]
  },
  {
   "id": "U45-L07",
   "title": "风险中性概率",
   "minutes": 4,
   "html": "<div class=\"def\"><b>risk neutral probability</b><br>Risk neutral probability serves valuation.</div><p>使适当折现后的可交易资产价格符合定价条件的一组模型权重。</p><p>它用来复制价格，不等于投资者对明天涨跌的实际预测。</p><h3>模拟案例 · 验证假设</h3><details class=\"card\"><summary>回看前面的推演</summary><p>欧式看涨权执行价100元，权利金6元。假设到期标的分别为90、103、120元，不计利息与交易费用。</p><p>三种到期支付依次为0、3和20元，扣去权利金后净损益为−6、−3和14元。</p></details><p>在103元处执行仍然合理，因为能收回3元，但完整交易依旧亏损。到期前还要考虑剩余期限和市场预期波动率。</p><details class=\"card\"><summary>回忆上一节 · 二叉树</summary><p>每一步用上涨与下跌两种状态近似标的运动的离散模型。从终点支付向前按风险中性权重折现，美式权利还需逐节点比较提前行权。</p></details><div class=\"muted small\">所属知识点 · 期权定价</div>",
   "checks": [
    "U45-CP-07"
   ]
  },
  {
   "id": "U45-L08",
   "title": "德尔塔",
   "minutes": 4,
   "html": "<div class=\"def\"><b>delta</b><br>Delta changes as the underlying moves.</div><p>标的价格微变时合约价值的一阶变化率。</p><p>数值0.6表示其他条件固定、标的涨一元时合约约涨0.6元，大幅变化时需考虑曲率。</p><h3>想一想</h3><p>时间和利率如何改变估值？</p><details class=\"card\"><summary>对照推理过程</summary><p>时间敏感度描述其他条件不变、时间流逝带来的价值变化，利率敏感度反映利率变化。与方向敏感度合用时，先核对每单位按天、按年还是按百分点报价。</p></details><details class=\"card\"><summary>回忆上一节 · 风险中性概率</summary><p>使适当折现后的可交易资产价格符合定价条件的一组模型权重。它用来复制价格，不等于投资者对明天涨跌的实际预测。</p></details><div class=\"muted small\">所属知识点 · 期权定价</div>",
   "checks": [
    "U45-CP-08"
   ]
  },
  {
   "id": "U45-L09",
   "title": "伽马",
   "minutes": 4,
   "html": "<div class=\"def\"><b>gamma</b><br>Gamma captures curvature in option value.</div><p>标的价格变化一单位时一阶敏感度的局部变化率。</p><p>临近到期且接近行权价时，方向敏感度可能变化很快，线性近似容易失准。</p><details class=\"card\"><summary>回忆上一节 · 德尔塔</summary><p>标的价格微变时合约价值的一阶变化率。数值0.6表示其他条件固定、标的涨一元时合约约涨0.6元，大幅变化时需考虑曲率。</p></details><div class=\"muted small\">所属知识点 · 期权定价</div>",
   "checks": [
    "U45-CP-09"
   ]
  },
  {
   "id": "U45-L10",
   "title": "维加",
   "minutes": 5,
   "html": "<div class=\"def\"><b>vega</b><br>Vega measures sensitivity to volatility.</div><p>期权价值对模型波动率变化的敏感度，报价常按一个百分点计算。</p><p>使用布莱克舒尔斯模型时还需区分时间流逝影响和波动率变化影响。</p><h3>模拟案例 · 形成判断</h3><details class=\"card\"><summary>回看前面的推演</summary><p>欧式看涨权执行价100元，权利金6元。假设到期标的分别为90、103、120元，不计利息与交易费用。</p><p>三种到期支付依次为0、3和20元，扣去权利金后净损益为−6、−3和14元。</p><p>在103元处执行仍然合理，因为能收回3元，但完整交易依旧亏损。到期前还要考虑剩余期限和市场预期波动率。</p></details><p>对照二叉树定价和连续模型。局部敏感度只能用于小变化，剧烈行情要重新估值，波动挂钩产品还需另读产品条款。</p><h3>回到开场问题</h3><p>一份波动挂钩产品在剧烈行情中大幅缩水。为何只根据标的方向判断期权盈亏会遗漏重要因素？</p><div class=\"tip\">还要分离时间、波动率与非线性敏感度。</div><p>复盘时排除两种误读：① 期权价格只随标的等幅变化；② 只要方向正确就能收回全部权利金。用本节笔记记录你的判断依据。</p><div class=\"muted small\">所属知识点 · 期权定价</div>",
   "checks": [
    "U45-CP-10"
   ]
  }
 ],
 "questions": [
  {
   "id": "U45-CP-01",
   "type": "mc",
   "lesson": "U45-L01",
   "kp": "DR-4",
   "diff": 1,
   "stem": "哪一项最能解释 call option（看涨期权）？",
   "options": [
    "合约中预先约定买卖标的所用的价格",
    "赋予买方按约定价格买入标的的权利",
    "每一步用上涨与下跌两种状态近似标的运动的离散模型"
   ],
   "answer": 1,
   "explain": "赋予买方按约定价格买入标的的权利。到期标的105元、行权价100元，内在支付5元，若当初付了7元仍净亏2元。",
   "check": true
  },
  {
   "id": "U45-CP-02",
   "type": "mc",
   "lesson": "U45-L02",
   "kp": "DR-4",
   "diff": 1,
   "stem": "哪一项最能解释 put option（看跌期权）？",
   "options": [
    "买方为获得选择权支付的价格",
    "赋予买方按约定价格出售标的的权利",
    "合约中预先约定买卖标的所用的价格"
   ],
   "answer": 1,
   "explain": "赋予买方按约定价格出售标的的权利。到期市价低于行权价才有正的内在支付，净损益还要扣掉权利金。",
   "check": true
  },
  {
   "id": "U45-CP-03",
   "type": "mc",
   "lesson": "U45-L03",
   "kp": "DR-4",
   "diff": 1,
   "stem": "哪一项最能解释 strike price（行权价）？",
   "options": [
    "标的价格微变时合约价值的一阶变化率",
    "对同到期同执行价、无分红标的的欧式期权，看涨价加行权价现值等于看跌价加现价",
    "合约中预先约定买卖标的所用的价格"
   ],
   "answer": 2,
   "explain": "合约中预先约定买卖标的所用的价格。它决定到期支付的分界点，但考虑初始费用后，盈亏平衡点通常在另一个位置。",
   "check": true
  },
  {
   "id": "U45-CP-04",
   "type": "mc",
   "lesson": "U45-L04",
   "kp": "DR-4",
   "diff": 1,
   "stem": "哪一项最能解释 option premium（期权权利金）？",
   "options": [
    "合约中预先约定买卖标的所用的价格",
    "赋予买方按约定价格买入标的的权利",
    "买方为获得选择权支付的价格"
   ],
   "answer": 2,
   "explain": "买方为获得选择权支付的价格。到期放弃行权时，已支付的成本仍然存在，因此要把到期支付与完整损益分开。",
   "check": true
  },
  {
   "id": "U45-CP-05",
   "type": "mc",
   "lesson": "U45-L05",
   "kp": "DR-4",
   "diff": 1,
   "stem": "哪一项最能解释 put call parity（看涨看跌平价）？",
   "options": [
    "对同到期同执行价、无分红标的的欧式期权，看涨价加行权价现值等于看跌价加现价",
    "每一步用上涨与下跌两种状态近似标的运动的离散模型",
    "使适当折现后的可交易资产价格符合定价条件的一组模型权重"
   ],
   "answer": 0,
   "explain": "对同到期同执行价、无分红标的的欧式期权，看涨价加行权价现值等于看跌价加现价。两边到期支付相同，比较时须对齐资金成本。",
   "check": true
  },
  {
   "id": "U45-CP-06",
   "type": "mc",
   "lesson": "U45-L06",
   "kp": "DR-4",
   "diff": 1,
   "stem": "哪一项最能解释 binomial tree（二叉树）？",
   "options": [
    "赋予买方按约定价格出售标的的权利",
    "标的价格微变时合约价值的一阶变化率",
    "每一步用上涨与下跌两种状态近似标的运动的离散模型"
   ],
   "answer": 2,
   "explain": "每一步用上涨与下跌两种状态近似标的运动的离散模型。从终点支付向前按风险中性权重折现，美式权利还需逐节点比较提前行权。",
   "check": true
  },
  {
   "id": "U45-CP-07",
   "type": "mc",
   "lesson": "U45-L07",
   "kp": "DR-4",
   "diff": 1,
   "stem": "哪一项最能解释 risk neutral probability（风险中性概率）？",
   "options": [
    "使适当折现后的可交易资产价格符合定价条件的一组模型权重",
    "期权价值对模型波动率变化的敏感度，报价常按一个百分点计算",
    "每一步用上涨与下跌两种状态近似标的运动的离散模型"
   ],
   "answer": 0,
   "explain": "使适当折现后的可交易资产价格符合定价条件的一组模型权重。它用来复制价格，不等于投资者对明天涨跌的实际预测。",
   "check": true
  },
  {
   "id": "U45-CP-08",
   "type": "mc",
   "lesson": "U45-L08",
   "kp": "DR-4",
   "diff": 1,
   "stem": "哪一项最能解释 delta（德尔塔）？",
   "options": [
    "标的价格变化一单位时一阶敏感度的局部变化率",
    "标的价格微变时合约价值的一阶变化率",
    "赋予买方按约定价格买入标的的权利"
   ],
   "answer": 1,
   "explain": "标的价格微变时合约价值的一阶变化率。数值0.6表示其他条件固定、标的涨一元时合约约涨0.6元，大幅变化时需考虑曲率。",
   "check": true
  },
  {
   "id": "U45-CP-09",
   "type": "mc",
   "lesson": "U45-L09",
   "kp": "DR-4",
   "diff": 1,
   "stem": "哪一项最能解释 gamma（伽马）？",
   "options": [
    "每一步用上涨与下跌两种状态近似标的运动的离散模型",
    "标的价格变化一单位时一阶敏感度的局部变化率",
    "合约中预先约定买卖标的所用的价格"
   ],
   "answer": 1,
   "explain": "标的价格变化一单位时一阶敏感度的局部变化率。临近到期且接近行权价时，方向敏感度可能变化很快，线性近似容易失准。",
   "check": true
  },
  {
   "id": "U45-CP-10",
   "type": "mc",
   "lesson": "U45-L10",
   "kp": "DR-4",
   "diff": 1,
   "stem": "哪一项最能解释 vega（维加）？",
   "options": [
    "期权价值对模型波动率变化的敏感度，报价常按一个百分点计算",
    "买方为获得选择权支付的价格",
    "标的价格微变时合约价值的一阶变化率"
   ],
   "answer": 0,
   "explain": "期权价值对模型波动率变化的敏感度，报价常按一个百分点计算。使用布莱克舒尔斯模型时还需区分时间流逝影响和波动率变化影响。",
   "check": true
  },
  {
   "id": "U45-MC-01",
   "type": "mc",
   "lesson": "U45-L01",
   "kp": "DR-4",
   "diff": 2,
   "stem": "到期标的105元、行权价100元，内在支付5元，若当初付了7元仍净亏2元。<br>这段话对应哪个概念？",
   "options": [
    "看涨看跌平价",
    "看涨期权",
    "二叉树"
   ],
   "answer": 1,
   "explain": "<b>看涨期权</b>。到期标的105元、行权价100元，内在支付5元，若当初付了7元仍净亏2元。<br>看涨期权：赋予买方按约定价格买入标的的权利。<br>看涨看跌平价：对同到期同执行价、无分红标的的欧式期权，看涨价加行权价现值等于看跌价加现价。<br>二叉树：每一步用上涨与下跌两种状态近似标的运动的离散模型。"
  },
  {
   "id": "U45-MC-02",
   "type": "mc",
   "lesson": "U45-L02",
   "kp": "DR-4",
   "diff": 2,
   "stem": "到期市价低于行权价才有正的内在支付，净损益还要扣掉权利金。<br>这段话对应哪个概念？",
   "options": [
    "看跌期权",
    "德尔塔",
    "期权权利金"
   ],
   "answer": 0,
   "explain": "<b>看跌期权</b>。到期市价低于行权价才有正的内在支付，净损益还要扣掉权利金。<br>看跌期权：赋予买方按约定价格出售标的的权利。<br>期权权利金：买方为获得选择权支付的价格。<br>德尔塔：标的价格微变时合约价值的一阶变化率。"
  },
  {
   "id": "U45-MC-03",
   "type": "mc",
   "lesson": "U45-L03",
   "kp": "DR-4",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>The strike price determines exercise value.</i><br>其中的核心术语指什么？",
   "options": [
    "维加",
    "行权价",
    "看跌期权"
   ],
   "answer": 1,
   "explain": "<b>行权价</b>。它决定到期支付的分界点，但考虑初始费用后，盈亏平衡点通常在另一个位置。<br>看跌期权：赋予买方按约定价格出售标的的权利。<br>行权价：合约中预先约定买卖标的所用的价格。<br>维加：期权价值对模型波动率变化的敏感度，报价常按一个百分点计算。"
  },
  {
   "id": "U45-MC-04",
   "type": "mc",
   "lesson": "U45-L04",
   "kp": "DR-4",
   "diff": 2,
   "stem": "到期放弃行权时，已支付的成本仍然存在，因此要把到期支付与完整损益分开。<br>这段话对应哪个概念？",
   "options": [
    "期权权利金",
    "看涨期权",
    "维加"
   ],
   "answer": 0,
   "explain": "<b>期权权利金</b>。到期放弃行权时，已支付的成本仍然存在，因此要把到期支付与完整损益分开。<br>看涨期权：赋予买方按约定价格买入标的的权利。<br>期权权利金：买方为获得选择权支付的价格。<br>维加：期权价值对模型波动率变化的敏感度，报价常按一个百分点计算。"
  },
  {
   "id": "U45-MC-05",
   "type": "mc",
   "lesson": "U45-L05",
   "kp": "DR-4",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Pricing identity for corresponding European options.",
   "options": [
    "risk neutral probability",
    "put call parity",
    "binomial tree"
   ],
   "answer": 1,
   "explain": "<b>看涨看跌平价</b>。两边到期支付相同，比较时须对齐资金成本。<br>看涨看跌平价：对同到期同执行价、无分红标的的欧式期权，看涨价加行权价现值等于看跌价加现价。<br>二叉树：每一步用上涨与下跌两种状态近似标的运动的离散模型。<br>风险中性概率：使适当折现后的可交易资产价格符合定价条件的一组模型权重。"
  },
  {
   "id": "U45-MC-06",
   "type": "mc",
   "lesson": "U45-L06",
   "kp": "DR-4",
   "diff": 2,
   "stem": "从终点支付向前按风险中性权重折现，美式权利还需逐节点比较提前行权。<br>这段话对应哪个概念？",
   "options": [
    "二叉树",
    "看涨看跌平价",
    "看涨期权"
   ],
   "answer": 0,
   "explain": "<b>二叉树</b>。从终点支付向前按风险中性权重折现，美式权利还需逐节点比较提前行权。<br>看涨期权：赋予买方按约定价格买入标的的权利。<br>看涨看跌平价：对同到期同执行价、无分红标的的欧式期权，看涨价加行权价现值等于看跌价加现价。<br>二叉树：每一步用上涨与下跌两种状态近似标的运动的离散模型。"
  },
  {
   "id": "U45-MC-07",
   "type": "mc",
   "lesson": "U45-L07",
   "kp": "DR-4",
   "diff": 2,
   "stem": "它用来复制价格，不等于投资者对明天涨跌的实际预测。<br>这段话对应哪个概念？",
   "options": [
    "看跌期权",
    "看涨期权",
    "风险中性概率"
   ],
   "answer": 2,
   "explain": "<b>风险中性概率</b>。它用来复制价格，不等于投资者对明天涨跌的实际预测。<br>看涨期权：赋予买方按约定价格买入标的的权利。<br>看跌期权：赋予买方按约定价格出售标的的权利。<br>风险中性概率：使适当折现后的可交易资产价格符合定价条件的一组模型权重。"
  },
  {
   "id": "U45-MC-08",
   "type": "mc",
   "lesson": "U45-L08",
   "kp": "DR-4",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>Delta changes as the underlying moves.</i><br>其中的核心术语指什么？",
   "options": [
    "德尔塔",
    "伽马",
    "看涨看跌平价"
   ],
   "answer": 0,
   "explain": "<b>德尔塔</b>。数值0.6表示其他条件固定、标的涨一元时合约约涨0.6元，大幅变化时需考虑曲率。<br>看涨看跌平价：对同到期同执行价、无分红标的的欧式期权，看涨价加行权价现值等于看跌价加现价。<br>德尔塔：标的价格微变时合约价值的一阶变化率。<br>伽马：标的价格变化一单位时一阶敏感度的局部变化率。"
  },
  {
   "id": "U45-MC-09",
   "type": "mc",
   "lesson": "U45-L09",
   "kp": "DR-4",
   "diff": 2,
   "stem": "临近到期且接近行权价时，方向敏感度可能变化很快，线性近似容易失准。<br>这段话对应哪个概念？",
   "options": [
    "二叉树",
    "看涨看跌平价",
    "伽马"
   ],
   "answer": 2,
   "explain": "<b>伽马</b>。临近到期且接近行权价时，方向敏感度可能变化很快，线性近似容易失准。<br>看涨看跌平价：对同到期同执行价、无分红标的的欧式期权，看涨价加行权价现值等于看跌价加现价。<br>二叉树：每一步用上涨与下跌两种状态近似标的运动的离散模型。<br>伽马：标的价格变化一单位时一阶敏感度的局部变化率。"
  },
  {
   "id": "U45-MC-10",
   "type": "mc",
   "lesson": "U45-L10",
   "kp": "DR-4",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Option sensitivity to implied volatility.",
   "options": [
    "vega",
    "delta",
    "call option"
   ],
   "answer": 0,
   "explain": "<b>维加</b>。使用布莱克舒尔斯模型时还需区分时间流逝影响和波动率变化影响。<br>看涨期权：赋予买方按约定价格买入标的的权利。<br>德尔塔：标的价格微变时合约价值的一阶变化率。<br>维加：期权价值对模型波动率变化的敏感度，报价常按一个百分点计算。"
  },
  {
   "id": "U45-CS-01",
   "type": "mc",
   "lesson": "U45-L10",
   "kp": "DR-4",
   "diff": 3,
   "stem": "对本案例「期权定价」，最合理的判断是什么？",
   "options": [
    "期权价格只随标的等幅变化",
    "还要分离时间、波动率与非线性敏感度",
    "只要方向正确就能收回全部权利金"
   ],
   "answer": 1,
   "explain": "还要分离时间、波动率与非线性敏感度。赋予买方按约定价格买入标的的权利。到期标的105元、行权价100元，内在支付5元，若当初付了7元仍净亏2元。",
   "caseId": "main"
  },
  {
   "id": "U45-CS-02",
   "type": "mc",
   "lesson": "U45-L04",
   "kp": "DR-4",
   "diff": 2,
   "stem": "看涨期权到期标的价格112元，执行价100元，权利金6元，忽略利息，每份净损益多少？",
   "options": [
    "4.8元",
    "7.2元",
    "6元"
   ],
   "answer": 2,
   "explain": "(112)-106 ≈ 6 元",
   "caseId": "main"
  },
  {
   "id": "U45-NUM-01",
   "kp": "DR-4",
   "type": "num",
   "lesson": "U45-L04",
   "stem": "看涨期权到期标的价格103元，执行价100元，权利金6元，忽略利息，每份净损益多少？ 输入数值，保留两位小数。",
   "answer": -3.0,
   "tol": 0.00501,
   "unit": "元",
   "explain": "(103)-106 ≈ -3 元",
   "diff": 2
  },
  {
   "id": "U45-CS-03",
   "type": "mc",
   "lesson": "U45-L05",
   "kp": "DR-4",
   "diff": 2,
   "stem": "无分红欧式期权，现价100元，行权价现值98元，看涨价格8元，同条件看跌价格多少？",
   "options": [
    "4.8元",
    "3.6元",
    "6元"
   ],
   "answer": 2,
   "explain": "(8)+98-100 ≈ 6 元",
   "caseId": "main"
  },
  {
   "id": "U45-NUM-02",
   "kp": "DR-4",
   "type": "num",
   "lesson": "U45-L05",
   "stem": "无分红欧式期权，现价100元，行权价现值98元，看涨价格12元，同条件看跌价格多少？ 输入数值，保留两位小数。",
   "answer": 10.0,
   "tol": 0.00501,
   "unit": "元",
   "explain": "(12)+98-100 ≈ 10 元",
   "diff": 2
  },
  {
   "id": "U45-OPEN-01",
   "type": "open",
   "kp": "DR-4",
   "lesson": "U45-L10",
   "diff": 3,
   "stem": "一份波动挂钩产品在剧烈行情中大幅缩水。为何只根据标的方向判断期权盈亏会遗漏重要因素？请用两条证据回应「期权价格只随标的等幅变化」，并指出还需要哪些数据。",
   "reference": "还要分离时间、波动率与非线性敏感度。<br>欧式看涨权执行价100元，权利金6元。假设到期标的分别为90、103、120元，不计利息与交易费用。<br>三种到期支付依次为0、3和20元，扣去权利金后净损益为−6、−3和14元。<br>在103元处执行仍然合理，因为能收回3元，但完整交易依旧亏损。到期前还要考虑剩余期限和市场预期波动率。<br>对照二叉树定价和连续模型。局部敏感度只能用于小变化，剧烈行情要重新估值，波动挂钩产品还需另读产品条款。<br>可交付成果：★ 二叉树 + BSM 定价器、希腊字母可视化"
  }
 ],
 "cards": [
  {
   "id": "U45-C-01",
   "lesson": "U45-L01",
   "front": "到期标的105元、行权价100元，内在支付5元，若当初付了7元仍净亏2元。<br>这里最相关的概念是什么？",
   "back": "<b>看涨期权</b> · call option /ˈkɔl ˈɑpʃən/<br>赋予买方按约定价格买入标的的权利。"
  },
  {
   "id": "U45-C-02",
   "lesson": "U45-L02",
   "front": "到期市价低于行权价才有正的内在支付，净损益还要扣掉权利金。<br>这里最相关的概念是什么？",
   "back": "<b>看跌期权</b> · put option /ˈpʊt ˈɑpʃən/<br>赋予买方按约定价格出售标的的权利。"
  },
  {
   "id": "U45-C-03",
   "lesson": "U45-L03",
   "front": "它决定到期支付的分界点，但考虑初始费用后，盈亏平衡点通常在另一个位置。<br>这里最相关的概念是什么？",
   "back": "<b>行权价</b> · strike price /ˈstɹaɪk ˈpɹaɪs/<br>合约中预先约定买卖标的所用的价格。"
  },
  {
   "id": "U45-C-04",
   "lesson": "U45-L04",
   "front": "到期放弃行权时，已支付的成本仍然存在，因此要把到期支付与完整损益分开。<br>这里最相关的概念是什么？",
   "back": "<b>期权权利金</b> · option premium /ˈɑpʃən ˈpɹimiəm/<br>买方为获得选择权支付的价格。"
  },
  {
   "id": "U45-C-05",
   "lesson": "U45-L05",
   "front": "两边到期支付相同，比较时须对齐资金成本。<br>这里最相关的概念是什么？",
   "back": "<b>看涨看跌平价</b> · put call parity /ˈpʊt ˈkɔl ˈpɛɹəti/<br>对同到期同执行价、无分红标的的欧式期权，看涨价加行权价现值等于看跌价加现价。"
  },
  {
   "id": "U45-C-06",
   "lesson": "U45-L06",
   "front": "从终点支付向前按风险中性权重折现，美式权利还需逐节点比较提前行权。<br>这里最相关的概念是什么？",
   "back": "<b>二叉树</b> · binomial tree /baɪˈnoʊmiəl ˈtɹi/<br>每一步用上涨与下跌两种状态近似标的运动的离散模型。"
  },
  {
   "id": "U45-C-07",
   "lesson": "U45-L07",
   "front": "它用来复制价格，不等于投资者对明天涨跌的实际预测。<br>这里最相关的概念是什么？",
   "back": "<b>风险中性概率</b> · risk neutral probability /ɹɪsk ˈnutɹəl ˌpɹɑbəˈbɪləˌti/<br>使适当折现后的可交易资产价格符合定价条件的一组模型权重。"
  },
  {
   "id": "U45-C-08",
   "lesson": "U45-L08",
   "front": "数值0.6表示其他条件固定、标的涨一元时合约约涨0.6元，大幅变化时需考虑曲率。<br>这里最相关的概念是什么？",
   "back": "<b>德尔塔</b> · delta /ˈdɛltə/<br>标的价格微变时合约价值的一阶变化率。"
  },
  {
   "id": "U45-C-09",
   "lesson": "U45-L09",
   "front": "临近到期且接近行权价时，方向敏感度可能变化很快，线性近似容易失准。<br>这里最相关的概念是什么？",
   "back": "<b>伽马</b> · gamma /ˈɡæmə/<br>标的价格变化一单位时一阶敏感度的局部变化率。"
  },
  {
   "id": "U45-C-10",
   "lesson": "U45-L10",
   "front": "使用布莱克舒尔斯模型时还需区分时间流逝影响和波动率变化影响。<br>这里最相关的概念是什么？",
   "back": "<b>维加</b> · vega /ˈveɪɡə/<br>期权价值对模型波动率变化的敏感度，报价常按一个百分点计算。"
  }
 ],
 "terms": [
  {
   "id": "T-U45-01",
   "kp": "DR-4",
   "lesson": "U45-L01",
   "zh": "看涨期权",
   "en": "call option",
   "ipa": "/ˈkɔl ˈɑpʃən/",
   "def_zh": "赋予买方按约定价格买入标的的权利。到期标的105元、行权价100元，内在支付5元，若当初付了7元仍净亏2元。",
   "def_en": "Right to purchase at a specified price.",
   "ex": "A call option grants a right to buy."
  },
  {
   "id": "T-U45-02",
   "kp": "DR-4",
   "lesson": "U45-L02",
   "zh": "看跌期权",
   "en": "put option",
   "ipa": "/ˈpʊt ˈɑpʃən/",
   "def_zh": "赋予买方按约定价格出售标的的权利。到期市价低于行权价才有正的内在支付，净损益还要扣掉权利金。",
   "def_en": "Right to sell at a specified price.",
   "ex": "A put option grants a right to sell."
  },
  {
   "id": "T-U45-03",
   "kp": "DR-4",
   "lesson": "U45-L03",
   "zh": "行权价",
   "en": "strike price",
   "ipa": "/ˈstɹaɪk ˈpɹaɪs/",
   "def_zh": "合约中预先约定买卖标的所用的价格。它决定到期支付的分界点，但考虑初始费用后，盈亏平衡点通常在另一个位置。",
   "def_en": "Contractual price for exercising an option.",
   "ex": "The strike price determines exercise value."
  },
  {
   "id": "T-U45-04",
   "kp": "DR-4",
   "lesson": "U45-L04",
   "zh": "期权权利金",
   "en": "option premium",
   "ipa": "/ˈɑpʃən ˈpɹimiəm/",
   "def_zh": "买方为获得选择权支付的价格。到期放弃行权时，已支付的成本仍然存在，因此要把到期支付与完整损益分开。",
   "def_en": "Amount paid for optional rights.",
   "ex": "The option premium is paid for the right."
  },
  {
   "id": "T-U45-05",
   "kp": "DR-4",
   "lesson": "U45-L05",
   "zh": "看涨看跌平价",
   "en": "put call parity",
   "ipa": "/ˈpʊt ˈkɔl ˈpɛɹəti/",
   "def_zh": "对同到期同执行价、无分红标的的欧式期权，看涨价加行权价现值等于看跌价加现价。两边到期支付相同，比较时须对齐资金成本。",
   "def_en": "Pricing identity for corresponding European options.",
   "ex": "Put call parity links two equivalent portfolios."
  },
  {
   "id": "T-U45-06",
   "kp": "DR-4",
   "lesson": "U45-L06",
   "zh": "二叉树",
   "en": "binomial tree",
   "ipa": "/baɪˈnoʊmiəl ˈtɹi/",
   "def_zh": "每一步用上涨与下跌两种状态近似标的运动的离散模型。从终点支付向前按风险中性权重折现，美式权利还需逐节点比较提前行权。",
   "def_en": "Discrete model with two branches per step.",
   "ex": "A binomial tree supports backward valuation."
  },
  {
   "id": "T-U45-07",
   "kp": "DR-4",
   "lesson": "U45-L07",
   "zh": "风险中性概率",
   "en": "risk neutral probability",
   "ipa": "/ɹɪsk ˈnutɹəl ˌpɹɑbəˈbɪləˌti/",
   "def_zh": "使适当折现后的可交易资产价格符合定价条件的一组模型权重。它用来复制价格，不等于投资者对明天涨跌的实际预测。",
   "def_en": "Pricing weight consistent with discounted values.",
   "ex": "Risk neutral probability serves valuation."
  },
  {
   "id": "T-U45-08",
   "kp": "DR-4",
   "lesson": "U45-L08",
   "zh": "德尔塔",
   "en": "delta",
   "ipa": "/ˈdɛltə/",
   "def_zh": "标的价格微变时合约价值的一阶变化率。数值0.6表示其他条件固定、标的涨一元时合约约涨0.6元，大幅变化时需考虑曲率。",
   "def_en": "Option value sensitivity to the underlying price.",
   "ex": "Delta changes as the underlying moves."
  },
  {
   "id": "T-U45-09",
   "kp": "DR-4",
   "lesson": "U45-L09",
   "zh": "伽马",
   "en": "gamma",
   "ipa": "/ˈɡæmə/",
   "def_zh": "标的价格变化一单位时一阶敏感度的局部变化率。临近到期且接近行权价时，方向敏感度可能变化很快，线性近似容易失准。",
   "def_en": "Change in delta with the underlying price.",
   "ex": "Gamma captures curvature in option value."
  },
  {
   "id": "T-U45-10",
   "kp": "DR-4",
   "lesson": "U45-L10",
   "zh": "维加",
   "en": "vega",
   "ipa": "/ˈveɪɡə/",
   "def_zh": "期权价值对模型波动率变化的敏感度，报价常按一个百分点计算。使用布莱克舒尔斯模型时还需区分时间流逝影响和波动率变化影响。",
   "def_en": "Option sensitivity to implied volatility.",
   "ex": "Vega measures sensitivity to volatility."
  }
 ],
 "cases": {
  "main": "一份波动挂钩产品在剧烈行情中大幅缩水。为何只根据标的方向判断期权盈亏会遗漏重要因素？<br>以下为教学模拟，按各题独立给定的数据作答。"
 },
 "summary": "<h1>期权定价</h1><p>一份波动挂钩产品在剧烈行情中大幅缩水。为何只根据标的方向判断期权盈亏会遗漏重要因素？</p><div class=\"tip\">还要分离时间、波动率与非线性敏感度。</div><p><b>看涨期权</b>　赋予买方按约定价格买入标的的权利。</p><p><b>看跌期权</b>　赋予买方按约定价格出售标的的权利。</p><p><b>行权价</b>　合约中预先约定买卖标的所用的价格。</p><p><b>期权权利金</b>　买方为获得选择权支付的价格。</p><p><b>看涨看跌平价</b>　对同到期同执行价、无分红标的的欧式期权，看涨价加行权价现值等于看跌价加现价。</p><p><b>二叉树</b>　每一步用上涨与下跌两种状态近似标的运动的离散模型。</p><p><b>风险中性概率</b>　使适当折现后的可交易资产价格符合定价条件的一组模型权重。</p><p><b>德尔塔</b>　标的价格微变时合约价值的一阶变化率。</p><p><b>伽马</b>　标的价格变化一单位时一阶敏感度的局部变化率。</p><p><b>维加</b>　期权价值对模型波动率变化的敏感度，报价常按一个百分点计算。</p><p>看涨期权到期标的价格112元，执行价100元，权利金6元，忽略利息，每份净损益多少？</p><div class=\"formula\">(112)-106 ≈ 6 元</div><p>无分红欧式期权，现价100元，行权价现值98元，看涨价格8元，同条件看跌价格多少？</p><div class=\"formula\">(8)+98-100 ≈ 6 元</div><h3>案例复盘 · 教学模拟</h3><p>欧式看涨权执行价100元，权利金6元。假设到期标的分别为90、103、120元，不计利息与交易费用。</p><p>三种到期支付依次为0、3和20元，扣去权利金后净损益为−6、−3和14元。</p><p>在103元处执行仍然合理，因为能收回3元，但完整交易依旧亏损。到期前还要考虑剩余期限和市场预期波动率。</p><p>对照二叉树定价和连续模型。局部敏感度只能用于小变化，剧烈行情要重新估值，波动挂钩产品还需另读产品条款。</p>",
 "weekend": {
  "minutes": 90,
  "html": "<h3>★ 二叉树 + BSM 定价器、希腊字母可视化</h3><p>先用以下模拟数据做两个独立的单元测试，再接入真实材料。公式中 x 代表题目变化的参数，** 表示乘方。</p><p>看涨期权到期标的价格112元，执行价100元，权利金6元，忽略利息，每份净损益多少？</p><pre>x-106</pre><p>(112)-106 ≈ 6 元</p><details><summary>看涨期权到期标的价格103元，执行价100元，权利金6元，忽略利息，每份净损益多少？</summary>(103)-106 ≈ -3 元</details><p>无分红欧式期权，现价100元，行权价现值98元，看涨价格8元，同条件看跌价格多少？</p><pre>x+98-100</pre><p>(8)+98-100 ≈ 6 元</p><details><summary>无分红欧式期权，现价100元，行权价现值98元，看涨价格12元，同条件看跌价格多少？</summary>(12)+98-100 ≈ 10 元</details><h3>研究记录</h3><p>一份波动挂钩产品在剧烈行情中大幅缩水。为何只根据标的方向判断期权盈亏会遗漏重要因素？</p><p>列出原始数据、观察日期、计量单位和缺失项。改变一个假设，比较结论。将计算与解释分开保存，记录哪条证据会使你改变判断。</p>"
 },
 "sources": [
  [
   "February Office Hours FAQs: Option Pricing, Strategies and Market Mechanics",
   "https://www.optionseducation.org/news/february-office-hours-faqs-option-pricing-strategies-and-market-mechanics"
  ]
 ],
 "refs": "链接供案例背景或方法延伸阅读。练习数据均为模拟，未代表实际成交或投资建议。"
};
