(window.FIN = window.FIN || {units:{}}).units.U55 = {
 "id": "U55",
 "title": "战略资产配置与另类投资的角色",
 "subtitle": "Strategic Asset Allocation · Alternatives in a Portfolio",
 "tagline": "案例推演与计算练习",
 "opening": "若股债同时下跌，组合又有无法快速退出的私募承诺，传统六四配置能否满足现金需要？",
 "points": [
  "PM-11",
  "AI-8"
 ],
 "lessons": [
  {
   "id": "U55-L01",
   "title": "战略资产配置",
   "minutes": 4,
   "html": "<div class=\"def\"><b>strategic asset allocation</b><br>Strategic asset allocation defines policy weights.</div><div class=\"hook\"><p>若股债同时下跌，组合又有无法快速退出的私募承诺，传统六四配置能否满足现金需要？</p></div><p>围绕长期目标和约束设定资产类别的基准权重。</p><p>实际权重会随市场漂移，要把维持政策与短期主动偏离分开记录。</p><div class=\"muted small\">所属知识点 · 战略资产配置</div>",
   "checks": [
    "U55-CP-01"
   ]
  },
  {
   "id": "U55-L02",
   "title": "非流动性补偿",
   "minutes": 4,
   "html": "<div class=\"def\"><b>illiquidity premium</b><br>The illiquidity premium is uncertain.</div><p>投资者因长期锁定及退出困难可能要求的额外收益。</p><p>比较私募与公开资产时，要剔除杠杆和风格差异，额外回报并非必然实现。</p><h3>模拟案例 · 阅读数据</h3><p>一份100万元组合含股票60万元、债券40万元。模拟股价跌20%，债价跌10%，期间无现金流。</p><details class=\"card\"><summary>回忆上一节 · 战略资产配置</summary><p>围绕长期目标和约束设定资产类别的基准权重。实际权重会随市场漂移，要把维持政策与短期主动偏离分开记录。</p></details><div class=\"muted small\">所属知识点 · 另类投资在组合中的作用</div>",
   "checks": [
    "U55-CP-02"
   ]
  },
  {
   "id": "U55-L03",
   "title": "估值平滑",
   "minutes": 4,
   "html": "<div class=\"def\"><b>appraisal smoothing</b><br>Appraisal smoothing masks short term volatility.</div><p>低频评估或滞后报价使账面回报变化看起来较缓。</p><p>季度估值的物业与每日交易的股票直接比较，可能低估前者波动和同步性。</p><h3>想一想</h3><p>为什么简单优化容易给出极端配置？</p><details class=\"card\"><summary>对照推理过程</summary><p>两项资产历史回报只差一点且相关性很高，求解器可能把微小差异视为确定优势。将预期回报上下扰动再优化，比较权重是否剧烈跳变。</p></details><details class=\"card\"><summary>回忆上一节 · 非流动性补偿</summary><p>投资者因长期锁定及退出困难可能要求的额外收益。比较私募与公开资产时，要剔除杠杆和风格差异，额外回报并非必然实现。</p></details><div class=\"muted small\">所属知识点 · 另类投资在组合中的作用</div>",
   "checks": [
    "U55-CP-03"
   ]
  },
  {
   "id": "U55-L04",
   "title": "未缴出资承诺",
   "minutes": 4,
   "html": "<div class=\"def\"><b>commitment</b><br>An unfunded commitment requires cash planning.</div><p>已经约定但尚未全部缴付的资本义务。</p><p>若承诺100万元已缴60万元，余下40万元须纳入未来资金调度，另外关注可再次调用条款。</p><details class=\"card\"><summary>回忆上一节 · 估值平滑</summary><p>低频评估或滞后报价使账面回报变化看起来较缓。季度估值的物业与每日交易的股票直接比较，可能低估前者波动和同步性。</p></details><div class=\"muted small\">所属知识点 · 另类投资在组合中的作用</div>",
   "checks": [
    "U55-CP-04"
   ]
  },
  {
   "id": "U55-L05",
   "title": "流动性缓冲",
   "minutes": 5,
   "html": "<div class=\"def\"><b>liquidity buffer</b><br>A liquidity buffer covers unexpected calls.</div><p>为覆盖短期支出、追加担保或集中缴款而保留的易变现资产。</p><p>先对可能折价的资产打折，再比较极端情况下能否按时支付。</p><h3>模拟案例 · 拆解问题</h3><details class=\"card\"><summary>回看前面的推演</summary><p>一份100万元组合含股票60万元、债券40万元。模拟股价跌20%，债价跌10%，期间无现金流。</p></details><p>期末两项分别为48和36万元，总市值84万元，损失16%。此时股票实际占比约57.14%。</p><h3>动手算 · 教学模拟</h3><p>可变现资产80万元，压力折价10%，需支付50万元，折价后现金余量多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">80 × (1-(10) ÷ 100)-50 ≈ 22 万元</div></details><div class=\"muted small\">所属知识点 · 另类投资在组合中的作用</div>",
   "checks": [
    "U55-CP-05"
   ]
  },
  {
   "id": "U55-L06",
   "title": "均值方差优化",
   "minutes": 4,
   "html": "<div class=\"def\"><b>mean variance optimization</b><br>Mean variance optimization depends on forecasts.</div><p>根据预期收益、协方差和约束寻找风险收益组合的方法。</p><p>输入均值轻微变化可能导致极端权重，可比较限权和不同情景下的稳定性。</p><h3>想一想</h3><p>怎样粗算两资产风险平价？</p><details class=\"card\"><summary>对照推理过程</summary><p>波动10%和20%的两项资产在简单无杠杆、等风险贡献示例中，按波动倒数归一化得到约三分之二和三分之一。多资产还要处理相关矩阵。</p></details><details class=\"card\"><summary>回忆上一节 · 流动性缓冲</summary><p>为覆盖短期支出、追加担保或集中缴款而保留的易变现资产。先对可能折价的资产打折，再比较极端情况下能否按时支付。</p></details><div class=\"muted small\">所属知识点 · 战略资产配置</div>",
   "checks": [
    "U55-CP-06"
   ]
  },
  {
   "id": "U55-L07",
   "title": "风险平价",
   "minutes": 4,
   "html": "<div class=\"def\"><b>risk parity</b><br>Risk parity balances risk contributions.</div><p>让各资产或风险来源贡献相近风险的配置思想。</p><p>两项不相关资产的波动率相差一倍时，等金额持有不会产生相同风险贡献。</p><h3>模拟案例 · 验证假设</h3><details class=\"card\"><summary>回看前面的推演</summary><p>一份100万元组合含股票60万元、债券40万元。模拟股价跌20%，债价跌10%，期间无现金流。</p><p>期末两项分别为48和36万元，总市值84万元，损失16%。此时股票实际占比约57.14%。</p></details><p>若只按恢复60%权重测算，目标股票市值为50.4万元。但若同时要缴付10万元未缴承诺，可配置基数必须先重算。</p><details class=\"card\"><summary>回忆上一节 · 均值方差优化</summary><p>根据预期收益、协方差和约束寻找风险收益组合的方法。输入均值轻微变化可能导致极端权重，可比较限权和不同情景下的稳定性。</p></details><div class=\"muted small\">所属知识点 · 战略资产配置</div>",
   "checks": [
    "U55-CP-07"
   ]
  },
  {
   "id": "U55-L08",
   "title": "负债相对投资",
   "minutes": 4,
   "html": "<div class=\"def\"><b>liability relative investing</b><br>Liability relative investing focuses on future payments.</div><p>以资产能否覆盖未来给付来衡量风险和回报。</p><p>若负债随长期利率变动，只追求资产波动最小可能反而扩大资金缺口。</p><h3>想一想</h3><p>如何比较定期和阈值再平衡？</p><details class=\"card\"><summary>对照推理过程</summary><p>同一数据分别按季度和偏离阈值触发，记录平均偏离、全年成交额和费用后回报。阈值过窄可能把大部分改善消耗在交易上。</p></details><details class=\"card\"><summary>回忆上一节 · 风险平价</summary><p>让各资产或风险来源贡献相近风险的配置思想。两项不相关资产的波动率相差一倍时，等金额持有不会产生相同风险贡献。</p></details><div class=\"muted small\">所属知识点 · 战略资产配置</div>",
   "checks": [
    "U55-CP-08"
   ]
  },
  {
   "id": "U55-L09",
   "title": "战术资产配置",
   "minutes": 4,
   "html": "<div class=\"def\"><b>tactical asset allocation</b><br>Tactical asset allocation changes short term exposures.</div><p>在长期政策附近依据短期判断做有限度偏离。</p><p>应在行动前写明偏离上限、结束条件和评价基准，再把结果与原基准对照。</p><details class=\"card\"><summary>回忆上一节 · 负债相对投资</summary><p>以资产能否覆盖未来给付来衡量风险和回报。若负债随长期利率变动，只追求资产波动最小可能反而扩大资金缺口。</p></details><div class=\"muted small\">所属知识点 · 战略资产配置</div>",
   "checks": [
    "U55-CP-09"
   ]
  },
  {
   "id": "U55-L10",
   "title": "再平衡区间",
   "minutes": 5,
   "html": "<div class=\"def\"><b>tolerance band</b><br>A tolerance band reduces unnecessary trades.</div><p>围绕目标权重设置允许偏离的上下界。</p><p>目标60%上下5个百分点意味着55%至65%，触发后还需定义调回边界还是目标。</p><h3>模拟案例 · 形成判断</h3><details class=\"card\"><summary>回看前面的推演</summary><p>一份100万元组合含股票60万元、债券40万元。模拟股价跌20%，债价跌10%，期间无现金流。</p><p>期末两项分别为48和36万元，总市值84万元，损失16%。此时股票实际占比约57.14%。</p><p>若只按恢复60%权重测算，目标股票市值为50.4万元。但若同时要缴付10万元未缴承诺，可配置基数必须先重算。</p></details><p>先对齐现金责任再计算目标。对未频繁估值的资产先做压力折价，比较按资金权重和风险贡献两套结果。</p><h3>动手算 · 教学模拟</h3><p>组合总额200万元，股票实际权重68%，静态目标60%，忽略费用，调回目标需减少多少股票市值？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">2 × ((68)-60) ≈ 16 万元</div></details><div class=\"muted small\">所属知识点 · 战略资产配置</div>",
   "checks": [
    "U55-CP-10"
   ]
  }
 ],
 "questions": [
  {
   "id": "U55-CP-01",
   "type": "mc",
   "lesson": "U55-L01",
   "kp": "PM-11",
   "diff": 1,
   "stem": "哪一项最能解释 strategic asset allocation（战略资产配置）？",
   "options": [
    "围绕长期目标和约束设定资产类别的基准权重",
    "围绕目标权重设置允许偏离的上下界",
    "以资产能否覆盖未来给付来衡量风险和回报"
   ],
   "answer": 0,
   "explain": "围绕长期目标和约束设定资产类别的基准权重。实际权重会随市场漂移，要把维持政策与短期主动偏离分开记录。",
   "check": true
  },
  {
   "id": "U55-CP-02",
   "type": "mc",
   "lesson": "U55-L02",
   "kp": "AI-8",
   "diff": 1,
   "stem": "哪一项最能解释 illiquidity premium（非流动性补偿）？",
   "options": [
    "投资者因长期锁定及退出困难可能要求的额外收益",
    "围绕目标权重设置允许偏离的上下界",
    "围绕长期目标和约束设定资产类别的基准权重"
   ],
   "answer": 0,
   "explain": "投资者因长期锁定及退出困难可能要求的额外收益。比较私募与公开资产时，要剔除杠杆和风格差异，额外回报并非必然实现。",
   "check": true
  },
  {
   "id": "U55-CP-03",
   "type": "mc",
   "lesson": "U55-L03",
   "kp": "AI-8",
   "diff": 1,
   "stem": "哪一项最能解释 appraisal smoothing（估值平滑）？",
   "options": [
    "围绕长期目标和约束设定资产类别的基准权重",
    "低频评估或滞后报价使账面回报变化看起来较缓",
    "为覆盖短期支出、追加担保或集中缴款而保留的易变现资产"
   ],
   "answer": 1,
   "explain": "低频评估或滞后报价使账面回报变化看起来较缓。季度估值的物业与每日交易的股票直接比较，可能低估前者波动和同步性。",
   "check": true
  },
  {
   "id": "U55-CP-04",
   "type": "mc",
   "lesson": "U55-L04",
   "kp": "AI-8",
   "diff": 1,
   "stem": "哪一项最能解释 commitment（未缴出资承诺）？",
   "options": [
    "为覆盖短期支出、追加担保或集中缴款而保留的易变现资产",
    "在长期政策附近依据短期判断做有限度偏离",
    "已经约定但尚未全部缴付的资本义务"
   ],
   "answer": 2,
   "explain": "已经约定但尚未全部缴付的资本义务。若承诺100万元已缴60万元，余下40万元须纳入未来资金调度，另外关注可再次调用条款。",
   "check": true
  },
  {
   "id": "U55-CP-05",
   "type": "mc",
   "lesson": "U55-L05",
   "kp": "AI-8",
   "diff": 1,
   "stem": "哪一项最能解释 liquidity buffer（流动性缓冲）？",
   "options": [
    "为覆盖短期支出、追加担保或集中缴款而保留的易变现资产",
    "已经约定但尚未全部缴付的资本义务",
    "投资者因长期锁定及退出困难可能要求的额外收益"
   ],
   "answer": 0,
   "explain": "为覆盖短期支出、追加担保或集中缴款而保留的易变现资产。先对可能折价的资产打折，再比较极端情况下能否按时支付。",
   "check": true
  },
  {
   "id": "U55-CP-06",
   "type": "mc",
   "lesson": "U55-L06",
   "kp": "PM-11",
   "diff": 1,
   "stem": "哪一项最能解释 mean variance optimization（均值方差优化）？",
   "options": [
    "围绕目标权重设置允许偏离的上下界",
    "已经约定但尚未全部缴付的资本义务",
    "根据预期收益、协方差和约束寻找风险收益组合的方法"
   ],
   "answer": 2,
   "explain": "根据预期收益、协方差和约束寻找风险收益组合的方法。输入均值轻微变化可能导致极端权重，可比较限权和不同情景下的稳定性。",
   "check": true
  },
  {
   "id": "U55-CP-07",
   "type": "mc",
   "lesson": "U55-L07",
   "kp": "PM-11",
   "diff": 1,
   "stem": "哪一项最能解释 risk parity（风险平价）？",
   "options": [
    "为覆盖短期支出、追加担保或集中缴款而保留的易变现资产",
    "让各资产或风险来源贡献相近风险的配置思想",
    "低频评估或滞后报价使账面回报变化看起来较缓"
   ],
   "answer": 1,
   "explain": "让各资产或风险来源贡献相近风险的配置思想。两项不相关资产的波动率相差一倍时，等金额持有不会产生相同风险贡献。",
   "check": true
  },
  {
   "id": "U55-CP-08",
   "type": "mc",
   "lesson": "U55-L08",
   "kp": "PM-11",
   "diff": 1,
   "stem": "哪一项最能解释 liability relative investing（负债相对投资）？",
   "options": [
    "以资产能否覆盖未来给付来衡量风险和回报",
    "让各资产或风险来源贡献相近风险的配置思想",
    "投资者因长期锁定及退出困难可能要求的额外收益"
   ],
   "answer": 0,
   "explain": "以资产能否覆盖未来给付来衡量风险和回报。若负债随长期利率变动，只追求资产波动最小可能反而扩大资金缺口。",
   "check": true
  },
  {
   "id": "U55-CP-09",
   "type": "mc",
   "lesson": "U55-L09",
   "kp": "PM-11",
   "diff": 1,
   "stem": "哪一项最能解释 tactical asset allocation（战术资产配置）？",
   "options": [
    "已经约定但尚未全部缴付的资本义务",
    "根据预期收益、协方差和约束寻找风险收益组合的方法",
    "在长期政策附近依据短期判断做有限度偏离"
   ],
   "answer": 2,
   "explain": "在长期政策附近依据短期判断做有限度偏离。应在行动前写明偏离上限、结束条件和评价基准，再把结果与原基准对照。",
   "check": true
  },
  {
   "id": "U55-CP-10",
   "type": "mc",
   "lesson": "U55-L10",
   "kp": "PM-11",
   "diff": 1,
   "stem": "哪一项最能解释 tolerance band（再平衡区间）？",
   "options": [
    "在长期政策附近依据短期判断做有限度偏离",
    "低频评估或滞后报价使账面回报变化看起来较缓",
    "围绕目标权重设置允许偏离的上下界"
   ],
   "answer": 2,
   "explain": "围绕目标权重设置允许偏离的上下界。目标60%上下5个百分点意味着55%至65%，触发后还需定义调回边界还是目标。",
   "check": true
  },
  {
   "id": "U55-MC-01",
   "type": "mc",
   "lesson": "U55-L01",
   "kp": "PM-11",
   "diff": 2,
   "stem": "实际权重会随市场漂移，要把维持政策与短期主动偏离分开记录。<br>这段话对应哪个概念？",
   "options": [
    "未缴出资承诺",
    "再平衡区间",
    "战略资产配置"
   ],
   "answer": 2,
   "explain": "<b>战略资产配置</b>。实际权重会随市场漂移，要把维持政策与短期主动偏离分开记录。<br>战略资产配置：围绕长期目标和约束设定资产类别的基准权重。<br>未缴出资承诺：已经约定但尚未全部缴付的资本义务。<br>再平衡区间：围绕目标权重设置允许偏离的上下界。"
  },
  {
   "id": "U55-MC-02",
   "type": "mc",
   "lesson": "U55-L02",
   "kp": "AI-8",
   "diff": 2,
   "stem": "比较私募与公开资产时，要剔除杠杆和风格差异，额外回报并非必然实现。<br>这段话对应哪个概念？",
   "options": [
    "均值方差优化",
    "非流动性补偿",
    "未缴出资承诺"
   ],
   "answer": 1,
   "explain": "<b>非流动性补偿</b>。比较私募与公开资产时，要剔除杠杆和风格差异，额外回报并非必然实现。<br>非流动性补偿：投资者因长期锁定及退出困难可能要求的额外收益。<br>未缴出资承诺：已经约定但尚未全部缴付的资本义务。<br>均值方差优化：根据预期收益、协方差和约束寻找风险收益组合的方法。"
  },
  {
   "id": "U55-MC-03",
   "type": "mc",
   "lesson": "U55-L03",
   "kp": "AI-8",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>Appraisal smoothing masks short term volatility.</i><br>其中的核心术语指什么？",
   "options": [
    "估值平滑",
    "非流动性补偿",
    "战术资产配置"
   ],
   "answer": 0,
   "explain": "<b>估值平滑</b>。季度估值的物业与每日交易的股票直接比较，可能低估前者波动和同步性。<br>非流动性补偿：投资者因长期锁定及退出困难可能要求的额外收益。<br>估值平滑：低频评估或滞后报价使账面回报变化看起来较缓。<br>战术资产配置：在长期政策附近依据短期判断做有限度偏离。"
  },
  {
   "id": "U55-MC-04",
   "type": "mc",
   "lesson": "U55-L04",
   "kp": "AI-8",
   "diff": 2,
   "stem": "若承诺100万元已缴60万元，余下40万元须纳入未来资金调度，另外关注可再次调用条款。<br>这段话对应哪个概念？",
   "options": [
    "均值方差优化",
    "战略资产配置",
    "未缴出资承诺"
   ],
   "answer": 2,
   "explain": "<b>未缴出资承诺</b>。若承诺100万元已缴60万元，余下40万元须纳入未来资金调度，另外关注可再次调用条款。<br>战略资产配置：围绕长期目标和约束设定资产类别的基准权重。<br>未缴出资承诺：已经约定但尚未全部缴付的资本义务。<br>均值方差优化：根据预期收益、协方差和约束寻找风险收益组合的方法。"
  },
  {
   "id": "U55-MC-05",
   "type": "mc",
   "lesson": "U55-L05",
   "kp": "AI-8",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Accessible assets reserved for cash needs.",
   "options": [
    "risk parity",
    "liquidity buffer",
    "mean variance optimization"
   ],
   "answer": 1,
   "explain": "<b>流动性缓冲</b>。先对可能折价的资产打折，再比较极端情况下能否按时支付。<br>流动性缓冲：为覆盖短期支出、追加担保或集中缴款而保留的易变现资产。<br>均值方差优化：根据预期收益、协方差和约束寻找风险收益组合的方法。<br>风险平价：让各资产或风险来源贡献相近风险的配置思想。"
  },
  {
   "id": "U55-MC-06",
   "type": "mc",
   "lesson": "U55-L06",
   "kp": "PM-11",
   "diff": 2,
   "stem": "输入均值轻微变化可能导致极端权重，可比较限权和不同情景下的稳定性。<br>这段话对应哪个概念？",
   "options": [
    "负债相对投资",
    "非流动性补偿",
    "均值方差优化"
   ],
   "answer": 2,
   "explain": "<b>均值方差优化</b>。输入均值轻微变化可能导致极端权重，可比较限权和不同情景下的稳定性。<br>非流动性补偿：投资者因长期锁定及退出困难可能要求的额外收益。<br>均值方差优化：根据预期收益、协方差和约束寻找风险收益组合的方法。<br>负债相对投资：以资产能否覆盖未来给付来衡量风险和回报。"
  },
  {
   "id": "U55-MC-07",
   "type": "mc",
   "lesson": "U55-L07",
   "kp": "PM-11",
   "diff": 2,
   "stem": "两项不相关资产的波动率相差一倍时，等金额持有不会产生相同风险贡献。<br>这段话对应哪个概念？",
   "options": [
    "非流动性补偿",
    "战术资产配置",
    "风险平价"
   ],
   "answer": 2,
   "explain": "<b>风险平价</b>。两项不相关资产的波动率相差一倍时，等金额持有不会产生相同风险贡献。<br>非流动性补偿：投资者因长期锁定及退出困难可能要求的额外收益。<br>风险平价：让各资产或风险来源贡献相近风险的配置思想。<br>战术资产配置：在长期政策附近依据短期判断做有限度偏离。"
  },
  {
   "id": "U55-MC-08",
   "type": "mc",
   "lesson": "U55-L08",
   "kp": "PM-11",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>Liability relative investing focuses on future payments.</i><br>其中的核心术语指什么？",
   "options": [
    "均值方差优化",
    "负债相对投资",
    "再平衡区间"
   ],
   "answer": 1,
   "explain": "<b>负债相对投资</b>。若负债随长期利率变动，只追求资产波动最小可能反而扩大资金缺口。<br>均值方差优化：根据预期收益、协方差和约束寻找风险收益组合的方法。<br>负债相对投资：以资产能否覆盖未来给付来衡量风险和回报。<br>再平衡区间：围绕目标权重设置允许偏离的上下界。"
  },
  {
   "id": "U55-MC-09",
   "type": "mc",
   "lesson": "U55-L09",
   "kp": "PM-11",
   "diff": 2,
   "stem": "应在行动前写明偏离上限、结束条件和评价基准，再把结果与原基准对照。<br>这段话对应哪个概念？",
   "options": [
    "未缴出资承诺",
    "战术资产配置",
    "风险平价"
   ],
   "answer": 1,
   "explain": "<b>战术资产配置</b>。应在行动前写明偏离上限、结束条件和评价基准，再把结果与原基准对照。<br>未缴出资承诺：已经约定但尚未全部缴付的资本义务。<br>风险平价：让各资产或风险来源贡献相近风险的配置思想。<br>战术资产配置：在长期政策附近依据短期判断做有限度偏离。"
  },
  {
   "id": "U55-MC-10",
   "type": "mc",
   "lesson": "U55-L10",
   "kp": "PM-11",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Permitted range around a target weight.",
   "options": [
    "tolerance band",
    "liability relative investing",
    "appraisal smoothing"
   ],
   "answer": 0,
   "explain": "<b>再平衡区间</b>。目标60%上下5个百分点意味着55%至65%，触发后还需定义调回边界还是目标。<br>估值平滑：低频评估或滞后报价使账面回报变化看起来较缓。<br>负债相对投资：以资产能否覆盖未来给付来衡量风险和回报。<br>再平衡区间：围绕目标权重设置允许偏离的上下界。"
  },
  {
   "id": "U55-CS-01",
   "type": "mc",
   "lesson": "U55-L10",
   "kp": "PM-11",
   "diff": 3,
   "stem": "对本案例「战略资产配置与另类投资的角色」，最合理的判断是什么？",
   "options": [
    "把私募账面稳定当作随时可兑现",
    "加入相关性变化和未缴承诺的压力测试",
    "只核对资金权重合计"
   ],
   "answer": 1,
   "explain": "加入相关性变化和未缴承诺的压力测试。围绕长期目标和约束设定资产类别的基准权重。实际权重会随市场漂移，要把维持政策与短期主动偏离分开记录。",
   "caseId": "main"
  },
  {
   "id": "U55-CS-02",
   "type": "mc",
   "lesson": "U55-L10",
   "kp": "PM-11",
   "diff": 2,
   "stem": "组合总额200万元，股票实际权重68%，静态目标60%，忽略费用，调回目标需减少多少股票市值？",
   "options": [
    "16万元",
    "12.8万元",
    "9.6万元"
   ],
   "answer": 0,
   "explain": "2 × ((68)-60) ≈ 16 万元",
   "caseId": "main"
  },
  {
   "id": "U55-NUM-01",
   "kp": "PM-11",
   "type": "num",
   "lesson": "U55-L10",
   "stem": "组合总额200万元，股票实际权重72%，静态目标60%，忽略费用，调回目标需减少多少股票市值？ 输入数值，保留两位小数。",
   "answer": 24.0,
   "tol": 0.00501,
   "unit": "万元",
   "explain": "2 × ((72)-60) ≈ 24 万元",
   "diff": 2
  },
  {
   "id": "U55-CS-03",
   "type": "mc",
   "lesson": "U55-L05",
   "kp": "AI-8",
   "diff": 2,
   "stem": "可变现资产80万元，压力折价10%，需支付50万元，折价后现金余量多少？",
   "options": [
    "22万元",
    "26.4万元",
    "17.6万元"
   ],
   "answer": 0,
   "explain": "80 × (1-(10) ÷ 100)-50 ≈ 22 万元",
   "caseId": "main"
  },
  {
   "id": "U55-NUM-02",
   "kp": "AI-8",
   "type": "num",
   "lesson": "U55-L05",
   "stem": "可变现资产80万元，压力折价25%，需支付50万元，折价后现金余量多少？ 输入数值，保留两位小数。",
   "answer": 10.0,
   "tol": 0.00501,
   "unit": "万元",
   "explain": "80 × (1-(25) ÷ 100)-50 ≈ 10 万元",
   "diff": 2
  },
  {
   "id": "U55-OPEN-01",
   "type": "open",
   "kp": "PM-11",
   "lesson": "U55-L10",
   "diff": 3,
   "stem": "若股债同时下跌，组合又有无法快速退出的私募承诺，传统六四配置能否满足现金需要？请用两条证据回应「把私募账面稳定当作随时可兑现」，并指出还需要哪些数据。",
   "reference": "加入相关性变化和未缴承诺的压力测试。<br>一份100万元组合含股票60万元、债券40万元。模拟股价跌20%，债价跌10%，期间无现金流。<br>期末两项分别为48和36万元，总市值84万元，损失16%。此时股票实际占比约57.14%。<br>若只按恢复60%权重测算，目标股票市值为50.4万元。但若同时要缴付10万元未缴承诺，可配置基数必须先重算。<br>先对齐现金责任再计算目标。对未频繁估值的资产先做压力折价，比较按资金权重和风险贡献两套结果。<br>可交付成果：★ 均值-方差优化 vs 风险平价，加入再平衡回测"
  }
 ],
 "cards": [
  {
   "id": "U55-C-01",
   "lesson": "U55-L01",
   "front": "实际权重会随市场漂移，要把维持政策与短期主动偏离分开记录。<br>这里最相关的概念是什么？",
   "back": "<b>战略资产配置</b> · strategic asset allocation /stɹəˈtidʒɪk ˈæsɛt ˌæləˈkeɪʃən/<br>围绕长期目标和约束设定资产类别的基准权重。"
  },
  {
   "id": "U55-C-02",
   "lesson": "U55-L02",
   "front": "比较私募与公开资产时，要剔除杠杆和风格差异，额外回报并非必然实现。<br>这里最相关的概念是什么？",
   "back": "<b>非流动性补偿</b> · illiquidity premium /ˌɪlɪˈkwɪdɪti ˈpɹimiəm/<br>投资者因长期锁定及退出困难可能要求的额外收益。"
  },
  {
   "id": "U55-C-03",
   "lesson": "U55-L03",
   "front": "季度估值的物业与每日交易的股票直接比较，可能低估前者波动和同步性。<br>这里最相关的概念是什么？",
   "back": "<b>估值平滑</b> · appraisal smoothing /əˈpɹeɪzəl ˈsmuðɪŋ/<br>低频评估或滞后报价使账面回报变化看起来较缓。"
  },
  {
   "id": "U55-C-04",
   "lesson": "U55-L04",
   "front": "若承诺100万元已缴60万元，余下40万元须纳入未来资金调度，另外关注可再次调用条款。<br>这里最相关的概念是什么？",
   "back": "<b>未缴出资承诺</b> · commitment /kəˈmɪtmənt/<br>已经约定但尚未全部缴付的资本义务。"
  },
  {
   "id": "U55-C-05",
   "lesson": "U55-L05",
   "front": "先对可能折价的资产打折，再比较极端情况下能否按时支付。<br>这里最相关的概念是什么？",
   "back": "<b>流动性缓冲</b> · liquidity buffer /lɪˈkwɪdəti ˈbəfɝ/<br>为覆盖短期支出、追加担保或集中缴款而保留的易变现资产。"
  },
  {
   "id": "U55-C-06",
   "lesson": "U55-L06",
   "front": "输入均值轻微变化可能导致极端权重，可比较限权和不同情景下的稳定性。<br>这里最相关的概念是什么？",
   "back": "<b>均值方差优化</b> · mean variance optimization /ˈmin ˈvɛɹiəns ɑptəməˈzeɪʃən/<br>根据预期收益、协方差和约束寻找风险收益组合的方法。"
  },
  {
   "id": "U55-C-07",
   "lesson": "U55-L07",
   "front": "两项不相关资产的波动率相差一倍时，等金额持有不会产生相同风险贡献。<br>这里最相关的概念是什么？",
   "back": "<b>风险平价</b> · risk parity /ɹɪsk ˈpɛɹəti/<br>让各资产或风险来源贡献相近风险的配置思想。"
  },
  {
   "id": "U55-C-08",
   "lesson": "U55-L08",
   "front": "若负债随长期利率变动，只追求资产波动最小可能反而扩大资金缺口。<br>这里最相关的概念是什么？",
   "back": "<b>负债相对投资</b> · liability relative investing /ˌlaɪəˈbɪlɪti ˈɹɛlətɪv ˌɪnˈvɛstɪŋ/<br>以资产能否覆盖未来给付来衡量风险和回报。"
  },
  {
   "id": "U55-C-09",
   "lesson": "U55-L09",
   "front": "应在行动前写明偏离上限、结束条件和评价基准，再把结果与原基准对照。<br>这里最相关的概念是什么？",
   "back": "<b>战术资产配置</b> · tactical asset allocation /ˈtæktɪkəl ˈæsɛt ˌæləˈkeɪʃən/<br>在长期政策附近依据短期判断做有限度偏离。"
  },
  {
   "id": "U55-C-10",
   "lesson": "U55-L10",
   "front": "目标60%上下5个百分点意味着55%至65%，触发后还需定义调回边界还是目标。<br>这里最相关的概念是什么？",
   "back": "<b>再平衡区间</b> · tolerance band /ˈtɑlɝəns ˈbænd/<br>围绕目标权重设置允许偏离的上下界。"
  }
 ],
 "terms": [
  {
   "id": "T-U55-01",
   "kp": "PM-11",
   "lesson": "U55-L01",
   "zh": "战略资产配置",
   "en": "strategic asset allocation",
   "ipa": "/stɹəˈtidʒɪk ˈæsɛt ˌæləˈkeɪʃən/",
   "def_zh": "围绕长期目标和约束设定资产类别的基准权重。实际权重会随市场漂移，要把维持政策与短期主动偏离分开记录。",
   "def_en": "Long term policy mix of asset classes.",
   "ex": "Strategic asset allocation defines policy weights."
  },
  {
   "id": "T-U55-02",
   "kp": "AI-8",
   "lesson": "U55-L02",
   "zh": "非流动性补偿",
   "en": "illiquidity premium",
   "ipa": "/ˌɪlɪˈkwɪdɪti ˈpɹimiəm/",
   "def_zh": "投资者因长期锁定及退出困难可能要求的额外收益。比较私募与公开资产时，要剔除杠杆和风格差异，额外回报并非必然实现。",
   "def_en": "Compensation for limited exit flexibility.",
   "ex": "The illiquidity premium is uncertain."
  },
  {
   "id": "T-U55-03",
   "kp": "AI-8",
   "lesson": "U55-L03",
   "zh": "估值平滑",
   "en": "appraisal smoothing",
   "ipa": "/əˈpɹeɪzəl ˈsmuðɪŋ/",
   "def_zh": "低频评估或滞后报价使账面回报变化看起来较缓。季度估值的物业与每日交易的股票直接比较，可能低估前者波动和同步性。",
   "def_en": "Understatement of variability from delayed valuations.",
   "ex": "Appraisal smoothing masks short term volatility."
  },
  {
   "id": "T-U55-04",
   "kp": "AI-8",
   "lesson": "U55-L04",
   "zh": "未缴出资承诺",
   "en": "commitment",
   "ipa": "/kəˈmɪtmənt/",
   "def_zh": "已经约定但尚未全部缴付的资本义务。若承诺100万元已缴60万元，余下40万元须纳入未来资金调度，另外关注可再次调用条款。",
   "def_en": "Agreed obligation to provide capital.",
   "ex": "An unfunded commitment requires cash planning."
  },
  {
   "id": "T-U55-05",
   "kp": "AI-8",
   "lesson": "U55-L05",
   "zh": "流动性缓冲",
   "en": "liquidity buffer",
   "ipa": "/lɪˈkwɪdəti ˈbəfɝ/",
   "def_zh": "为覆盖短期支出、追加担保或集中缴款而保留的易变现资产。先对可能折价的资产打折，再比较极端情况下能否按时支付。",
   "def_en": "Accessible assets reserved for cash needs.",
   "ex": "A liquidity buffer covers unexpected calls."
  },
  {
   "id": "T-U55-06",
   "kp": "PM-11",
   "lesson": "U55-L06",
   "zh": "均值方差优化",
   "en": "mean variance optimization",
   "ipa": "/ˈmin ˈvɛɹiəns ɑptəməˈzeɪʃən/",
   "def_zh": "根据预期收益、协方差和约束寻找风险收益组合的方法。输入均值轻微变化可能导致极端权重，可比较限权和不同情景下的稳定性。",
   "def_en": "Allocation based on returns and covariance.",
   "ex": "Mean variance optimization depends on forecasts."
  },
  {
   "id": "T-U55-07",
   "kp": "PM-11",
   "lesson": "U55-L07",
   "zh": "风险平价",
   "en": "risk parity",
   "ipa": "/ɹɪsk ˈpɛɹəti/",
   "def_zh": "让各资产或风险来源贡献相近风险的配置思想。两项不相关资产的波动率相差一倍时，等金额持有不会产生相同风险贡献。",
   "def_en": "Allocation targeting balanced risk contributions.",
   "ex": "Risk parity balances risk contributions."
  },
  {
   "id": "T-U55-08",
   "kp": "PM-11",
   "lesson": "U55-L08",
   "zh": "负债相对投资",
   "en": "liability relative investing",
   "ipa": "/ˌlaɪəˈbɪlɪti ˈɹɛlətɪv ˌɪnˈvɛstɪŋ/",
   "def_zh": "以资产能否覆盖未来给付来衡量风险和回报。若负债随长期利率变动，只追求资产波动最小可能反而扩大资金缺口。",
   "def_en": "Investing against the behavior of obligations.",
   "ex": "Liability relative investing focuses on future payments."
  },
  {
   "id": "T-U55-09",
   "kp": "PM-11",
   "lesson": "U55-L09",
   "zh": "战术资产配置",
   "en": "tactical asset allocation",
   "ipa": "/ˈtæktɪkəl ˈæsɛt ˌæləˈkeɪʃən/",
   "def_zh": "在长期政策附近依据短期判断做有限度偏离。应在行动前写明偏离上限、结束条件和评价基准，再把结果与原基准对照。",
   "def_en": "Temporary departures from policy weights.",
   "ex": "Tactical asset allocation changes short term exposures."
  },
  {
   "id": "T-U55-10",
   "kp": "PM-11",
   "lesson": "U55-L10",
   "zh": "再平衡区间",
   "en": "tolerance band",
   "ipa": "/ˈtɑlɝəns ˈbænd/",
   "def_zh": "围绕目标权重设置允许偏离的上下界。目标60%上下5个百分点意味着55%至65%，触发后还需定义调回边界还是目标。",
   "def_en": "Permitted range around a target weight.",
   "ex": "A tolerance band reduces unnecessary trades."
  }
 ],
 "cases": {
  "main": "若股债同时下跌，组合又有无法快速退出的私募承诺，传统六四配置能否满足现金需要？<br>以下为教学模拟，按各题独立给定的数据作答。"
 },
 "summary": "<h1>战略资产配置与另类投资的角色</h1><p>若股债同时下跌，组合又有无法快速退出的私募承诺，传统六四配置能否满足现金需要？</p><div class=\"tip\">加入相关性变化和未缴承诺的压力测试。</div><p><b>战略资产配置</b>　围绕长期目标和约束设定资产类别的基准权重。</p><p><b>非流动性补偿</b>　投资者因长期锁定及退出困难可能要求的额外收益。</p><p><b>估值平滑</b>　低频评估或滞后报价使账面回报变化看起来较缓。</p><p><b>未缴出资承诺</b>　已经约定但尚未全部缴付的资本义务。</p><p><b>流动性缓冲</b>　为覆盖短期支出、追加担保或集中缴款而保留的易变现资产。</p><p><b>均值方差优化</b>　根据预期收益、协方差和约束寻找风险收益组合的方法。</p><p><b>风险平价</b>　让各资产或风险来源贡献相近风险的配置思想。</p><p><b>负债相对投资</b>　以资产能否覆盖未来给付来衡量风险和回报。</p><p><b>战术资产配置</b>　在长期政策附近依据短期判断做有限度偏离。</p><p><b>再平衡区间</b>　围绕目标权重设置允许偏离的上下界。</p><p>组合总额200万元，股票实际权重68%，静态目标60%，忽略费用，调回目标需减少多少股票市值？</p><div class=\"formula\">2 × ((68)-60) ≈ 16 万元</div><p>可变现资产80万元，压力折价10%，需支付50万元，折价后现金余量多少？</p><div class=\"formula\">80 × (1-(10) ÷ 100)-50 ≈ 22 万元</div><h3>案例复盘 · 教学模拟</h3><p>一份100万元组合含股票60万元、债券40万元。模拟股价跌20%，债价跌10%，期间无现金流。</p><p>期末两项分别为48和36万元，总市值84万元，损失16%。此时股票实际占比约57.14%。</p><p>若只按恢复60%权重测算，目标股票市值为50.4万元。但若同时要缴付10万元未缴承诺，可配置基数必须先重算。</p><p>先对齐现金责任再计算目标。对未频繁估值的资产先做压力折价，比较按资金权重和风险贡献两套结果。</p>",
 "weekend": {
  "minutes": 90,
  "html": "<h3>★ 均值-方差优化 vs 风险平价，加入再平衡回测</h3><p>先用以下模拟数据做两个独立的单元测试，再接入真实材料。公式中 x 代表题目变化的参数，** 表示乘方。</p><p>组合总额200万元，股票实际权重68%，静态目标60%，忽略费用，调回目标需减少多少股票市值？</p><pre>2*(x-60)</pre><p>2 × ((68)-60) ≈ 16 万元</p><details><summary>组合总额200万元，股票实际权重72%，静态目标60%，忽略费用，调回目标需减少多少股票市值？</summary>2 × ((72)-60) ≈ 24 万元</details><p>可变现资产80万元，压力折价10%，需支付50万元，折价后现金余量多少？</p><pre>80*(1-x/100)-50</pre><p>80 × (1-(10) ÷ 100)-50 ≈ 22 万元</p><details><summary>可变现资产80万元，压力折价25%，需支付50万元，折价后现金余量多少？</summary>80 × (1-(25) ÷ 100)-50 ≈ 10 万元</details><h3>研究记录</h3><p>若股债同时下跌，组合又有无法快速退出的私募承诺，传统六四配置能否满足现金需要？</p><p>列出原始数据、观察日期、计量单位和缺失项。改变一个假设，比较结论。将计算与解释分开保存，记录哪条证据会使你改变判断。</p>"
 },
 "sources": [
  [
   "Principles of Asset Allocation",
   "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/principles-asset-allocation"
  ]
 ],
 "refs": "链接供案例背景或方法延伸阅读。练习数据均为模拟，未代表实际成交或投资建议。"
};
