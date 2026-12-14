(window.FIN = window.FIN || {units:{}}).units.U46 = {
 "id": "U46",
 "title": "期限结构与无套利估值",
 "subtitle": "Term Structure & Interest Rate Dynamics · Arbitrage-Free Valuation & Bonds with Options",
 "tagline": "案例推演与计算练习",
 "opening": "纽约联储用美债期限利差研究衰退概率。十年期收益率低于短端，就能确定衰退日期吗？",
 "points": [
  "FI-6",
  "FI-7"
 ],
 "lessons": [
  {
   "id": "U46-L01",
   "title": "收益率曲线",
   "minutes": 4,
   "html": "<div class=\"def\"><b>yield curve</b><br>The yield curve flattened this month.</div><div class=\"hook\"><p>纽约联储用美债期限利差研究衰退概率。十年期收益率低于短端，就能确定衰退日期吗？</p></div><p>在同一时点把信用和币种可比的不同期限收益率排成曲线。</p><p>要注明绘制的是票面平价、零息还是到期收益率，以免混用。</p><div class=\"muted small\">所属知识点 · 利率期限结构与动态</div>",
   "checks": [
    "U46-CP-01"
   ]
  },
  {
   "id": "U46-L02",
   "title": "倒挂曲线",
   "minutes": 5,
   "html": "<div class=\"def\"><b>inverted yield curve</b><br>An inverted yield curve can signal weaker growth.</div><p>较长期限收益率低于较短期限的形态。</p><p>市场预期降息或期限补偿下降都可能造成倒挂，先说明比较的两个期限。</p><h3>模拟案例 · 阅读数据</h3><p>假设一年零息年率4%，两年零息年率5%。100元按两年利率投资，到期为110.25元。</p><h3>动手算 · 教学模拟</h3><p>十年收益率3%，三个月收益率4.5%，长减短的期限利差多少基点？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">(3-(4.5)) × 100 ≈ -150 基点</div></details><div class=\"muted small\">所属知识点 · 利率期限结构与动态</div>",
   "checks": [
    "U46-CP-02"
   ]
  },
  {
   "id": "U46-L03",
   "title": "即期收益率",
   "minutes": 4,
   "html": "<div class=\"def\"><b>spot yield</b><br>The spot yield discounts one future payment.</div><p>从今天到指定期限单笔无中间付款现金流的折现利率。</p><p>两年后收一笔钱要用两年零息利率，不能直接用两年票息债的票面利率。</p><h3>想一想</h3><p>曲线陡峭能否只解释为将来加息？</p><details class=\"card\"><summary>对照推理过程</summary><p>预期假说强调未来短端路径，流动性偏好还加入期限补偿，市场分割则允许不同期限受供需影响。同样斜率可能来自不同机制。</p></details><details class=\"card\"><summary>回忆上一节 · 倒挂曲线</summary><p>较长期限收益率低于较短期限的形态。市场预期降息或期限补偿下降都可能造成倒挂，先说明比较的两个期限。</p></details><div class=\"muted small\">所属知识点 · 利率期限结构与动态</div>",
   "checks": [
    "U46-CP-03"
   ]
  },
  {
   "id": "U46-L04",
   "title": "远期利率",
   "minutes": 5,
   "html": "<div class=\"def\"><b>forward rate</b><br>The forward rate follows from discount factors.</div><p>从当前期限结构推导出的未来一段时间的隐含利率。</p><p>两年增长倍数除以第一年增长倍数，得到第二年的隐含增长倍数。</p><h3>动手算 · 教学模拟</h3><p>一年即期利率4%，两年即期利率5%，均按年复利，第二年隐含一年利率多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">((1+(5) ÷ 100)^2 ÷ 1.04-1) × 100 ≈ 6.0096 %</div></details><div class=\"muted small\">所属知识点 · 利率期限结构与动态</div>",
   "checks": [
    "U46-CP-04"
   ]
  },
  {
   "id": "U46-L05",
   "title": "流动性偏好",
   "minutes": 4,
   "html": "<div class=\"def\"><b>liquidity preference</b><br>Liquidity preference may affect long yields.</div><p>投资者更偏好容易变现或期限较短的资产，可能要求长期持有补偿。</p><p>即使预期短端不变，额外期限补偿也可能使曲线上倾。</p><h3>模拟案例 · 拆解问题</h3><details class=\"card\"><summary>回看前面的推演</summary><p>假设一年零息年率4%，两年零息年率5%。100元按两年利率投资，到期为110.25元。</p></details><p>第一年按4%增长至104元。要在第二年末同样达到110.25元，第二年的隐含增长率应为110.25÷104−1，约6.01%。</p><details class=\"card\"><summary>回忆上一节 · 远期利率</summary><p>从当前期限结构推导出的未来一段时间的隐含利率。两年增长倍数除以第一年增长倍数，得到第二年的隐含增长倍数。</p></details><div class=\"muted small\">所属知识点 · 利率期限结构与动态</div>",
   "checks": [
    "U46-CP-05"
   ]
  },
  {
   "id": "U46-L06",
   "title": "市场分割",
   "minutes": 4,
   "html": "<div class=\"def\"><b>market segmentation</b><br>Market segmentation affects local supply and demand.</div><p>不同期限的资金供求由各自投资者群体主导且替代受限。</p><p>养老金集中需求长债时，远端收益率可能独立于短端变化。</p><h3>想一想</h3><p>免息曲线如何逐期推出？</p><details class=\"card\"><summary>对照推理过程</summary><p>若一年零息率已知，先折现两年期票息债第一笔票息，价格减掉这笔现值后，剩余部分对应第二年全部收款，据此求第二年折现因子。</p></details><details class=\"card\"><summary>回忆上一节 · 流动性偏好</summary><p>投资者更偏好容易变现或期限较短的资产，可能要求长期持有补偿。即使预期短端不变，额外期限补偿也可能使曲线上倾。</p></details><div class=\"muted small\">所属知识点 · 利率期限结构与动态</div>",
   "checks": [
    "U46-CP-06"
   ]
  },
  {
   "id": "U46-L07",
   "title": "滚降效应",
   "minutes": 4,
   "html": "<div class=\"def\"><b>roll down</b><br>Roll down depends on curve shape.</div><p>曲线形状不变时，债券随剩余期限缩短而移动到另一收益率位置带来的价格变化。</p><p>上倾曲线下可能获得升值，但整体利率上行可能抵消它。</p><h3>模拟案例 · 验证假设</h3><details class=\"card\"><summary>回看前面的推演</summary><p>假设一年零息年率4%，两年零息年率5%。100元按两年利率投资，到期为110.25元。</p><p>第一年按4%增长至104元。要在第二年末同样达到110.25元，第二年的隐含增长率应为110.25÷104−1，约6.01%。</p></details><p>这保证今天两条确定现金流路径在无摩擦条件下相容。但如果明年才决定再投资，当时实际利率未必是6.01%。</p><details class=\"card\"><summary>回忆上一节 · 市场分割</summary><p>不同期限的资金供求由各自投资者群体主导且替代受限。养老金集中需求长债时，远端收益率可能独立于短端变化。</p></details><div class=\"muted small\">所属知识点 · 利率期限结构与动态</div>",
   "checks": [
    "U46-CP-07"
   ]
  },
  {
   "id": "U46-L08",
   "title": "关键利率久期",
   "minutes": 4,
   "html": "<div class=\"def\"><b>key rate duration</b><br>Key rate duration isolates one maturity.</div><p>单独扰动曲线某个期限节点并重估资产得到的局部敏感度。</p><p>两个总久期相同的组合面对长短端反向移动时仍可能产生不同损益。</p><h3>想一想</h3><p>赎回权和回售权怎样影响债券价值？</p><details class=\"card\"><summary>对照推理过程</summary><p>其他条件完全相同时，发行人赎回权会减去持有人价值，投资人回售权增加价值。用利率树回推时，前者通常取继续价值与赎回价较小者，后者取较大者。</p></details><details class=\"card\"><summary>回忆上一节 · 滚降效应</summary><p>曲线形状不变时，债券随剩余期限缩短而移动到另一收益率位置带来的价格变化。上倾曲线下可能获得升值，但整体利率上行可能抵消它。</p></details><div class=\"muted small\">所属知识点 · 利率期限结构与动态</div>",
   "checks": [
    "U46-CP-08"
   ]
  },
  {
   "id": "U46-L09",
   "title": "短期利率模型",
   "minutes": 4,
   "html": "<div class=\"def\"><b>short rate model</b><br>A short rate model generates possible paths.</div><p>用随机过程描述瞬时或短期利率随时间变化的模型。</p><p>利率树需要先拟合今天的零息价格，再沿不同节点回推债券价值。</p><details class=\"card\"><summary>回忆上一节 · 关键利率久期</summary><p>单独扰动曲线某个期限节点并重估资产得到的局部敏感度。两个总久期相同的组合面对长短端反向移动时仍可能产生不同损益。</p></details><div class=\"muted small\">所属知识点 · 无套利估值与含权债</div>",
   "checks": [
    "U46-CP-09"
   ]
  },
  {
   "id": "U46-L10",
   "title": "期权调整利差",
   "minutes": 5,
   "html": "<div class=\"def\"><b>option adjusted spread</b><br>The option adjusted spread depends on the model.</div><p>在利率路径模型中纳入提前赎回等行权行为后，使估值等于市价所需的附加利差。</p><p>波动率假设改变会改变结果，不能视为纯违约概率。</p><h3>模拟案例 · 形成判断</h3><details class=\"card\"><summary>回看前面的推演</summary><p>假设一年零息年率4%，两年零息年率5%。100元按两年利率投资，到期为110.25元。</p><p>第一年按4%增长至104元。要在第二年末同样达到110.25元，第二年的隐含增长率应为110.25÷104−1，约6.01%。</p><p>这保证今天两条确定现金流路径在无摩擦条件下相容。但如果明年才决定再投资，当时实际利率未必是6.01%。</p></details><p>分析倒挂时单列期限补偿。研究含权债时，逐节点比较继续持有价值与合同赎回或回售价，再向前折现。</p><h3>回到开场问题</h3><p>纽约联储用美债期限利差研究衰退概率。十年期收益率低于短端，就能确定衰退日期吗？</p><div class=\"tip\">结合期限补偿与模型概率解释信号。</div><p>复盘时排除两种误读：① 倒挂直接给出衰退日期；② 远期利率必然等于未来实现利率。用本节笔记记录你的判断依据。</p><div class=\"muted small\">所属知识点 · 无套利估值与含权债</div>",
   "checks": [
    "U46-CP-10"
   ]
  }
 ],
 "questions": [
  {
   "id": "U46-CP-01",
   "type": "mc",
   "lesson": "U46-L01",
   "kp": "FI-6",
   "diff": 1,
   "stem": "哪一项最能解释 yield curve（收益率曲线）？",
   "options": [
    "在利率路径模型中纳入提前赎回等行权行为后，使估值等于市价所需的附加利差",
    "较长期限收益率低于较短期限的形态",
    "在同一时点把信用和币种可比的不同期限收益率排成曲线"
   ],
   "answer": 2,
   "explain": "在同一时点把信用和币种可比的不同期限收益率排成曲线。要注明绘制的是票面平价、零息还是到期收益率，以免混用。",
   "check": true
  },
  {
   "id": "U46-CP-02",
   "type": "mc",
   "lesson": "U46-L02",
   "kp": "FI-6",
   "diff": 1,
   "stem": "哪一项最能解释 inverted yield curve（倒挂曲线）？",
   "options": [
    "在利率路径模型中纳入提前赎回等行权行为后，使估值等于市价所需的附加利差",
    "较长期限收益率低于较短期限的形态",
    "曲线形状不变时，债券随剩余期限缩短而移动到另一收益率位置带来的价格变化"
   ],
   "answer": 1,
   "explain": "较长期限收益率低于较短期限的形态。市场预期降息或期限补偿下降都可能造成倒挂，先说明比较的两个期限。",
   "check": true
  },
  {
   "id": "U46-CP-03",
   "type": "mc",
   "lesson": "U46-L03",
   "kp": "FI-6",
   "diff": 1,
   "stem": "哪一项最能解释 spot yield（即期收益率）？",
   "options": [
    "用随机过程描述瞬时或短期利率随时间变化的模型",
    "从今天到指定期限单笔无中间付款现金流的折现利率",
    "单独扰动曲线某个期限节点并重估资产得到的局部敏感度"
   ],
   "answer": 1,
   "explain": "从今天到指定期限单笔无中间付款现金流的折现利率。两年后收一笔钱要用两年零息利率，不能直接用两年票息债的票面利率。",
   "check": true
  },
  {
   "id": "U46-CP-04",
   "type": "mc",
   "lesson": "U46-L04",
   "kp": "FI-6",
   "diff": 1,
   "stem": "哪一项最能解释 forward rate（远期利率）？",
   "options": [
    "在利率路径模型中纳入提前赎回等行权行为后，使估值等于市价所需的附加利差",
    "用随机过程描述瞬时或短期利率随时间变化的模型",
    "从当前期限结构推导出的未来一段时间的隐含利率"
   ],
   "answer": 2,
   "explain": "从当前期限结构推导出的未来一段时间的隐含利率。两年增长倍数除以第一年增长倍数，得到第二年的隐含增长倍数。",
   "check": true
  },
  {
   "id": "U46-CP-05",
   "type": "mc",
   "lesson": "U46-L05",
   "kp": "FI-6",
   "diff": 1,
   "stem": "哪一项最能解释 liquidity preference（流动性偏好）？",
   "options": [
    "较长期限收益率低于较短期限的形态",
    "投资者更偏好容易变现或期限较短的资产，可能要求长期持有补偿",
    "在利率路径模型中纳入提前赎回等行权行为后，使估值等于市价所需的附加利差"
   ],
   "answer": 1,
   "explain": "投资者更偏好容易变现或期限较短的资产，可能要求长期持有补偿。即使预期短端不变，额外期限补偿也可能使曲线上倾。",
   "check": true
  },
  {
   "id": "U46-CP-06",
   "type": "mc",
   "lesson": "U46-L06",
   "kp": "FI-6",
   "diff": 1,
   "stem": "哪一项最能解释 market segmentation（市场分割）？",
   "options": [
    "不同期限的资金供求由各自投资者群体主导且替代受限",
    "曲线形状不变时，债券随剩余期限缩短而移动到另一收益率位置带来的价格变化",
    "用随机过程描述瞬时或短期利率随时间变化的模型"
   ],
   "answer": 0,
   "explain": "不同期限的资金供求由各自投资者群体主导且替代受限。养老金集中需求长债时，远端收益率可能独立于短端变化。",
   "check": true
  },
  {
   "id": "U46-CP-07",
   "type": "mc",
   "lesson": "U46-L07",
   "kp": "FI-6",
   "diff": 1,
   "stem": "哪一项最能解释 roll down（滚降效应）？",
   "options": [
    "曲线形状不变时，债券随剩余期限缩短而移动到另一收益率位置带来的价格变化",
    "从今天到指定期限单笔无中间付款现金流的折现利率",
    "较长期限收益率低于较短期限的形态"
   ],
   "answer": 0,
   "explain": "曲线形状不变时，债券随剩余期限缩短而移动到另一收益率位置带来的价格变化。上倾曲线下可能获得升值，但整体利率上行可能抵消它。",
   "check": true
  },
  {
   "id": "U46-CP-08",
   "type": "mc",
   "lesson": "U46-L08",
   "kp": "FI-6",
   "diff": 1,
   "stem": "哪一项最能解释 key rate duration（关键利率久期）？",
   "options": [
    "单独扰动曲线某个期限节点并重估资产得到的局部敏感度",
    "不同期限的资金供求由各自投资者群体主导且替代受限",
    "较长期限收益率低于较短期限的形态"
   ],
   "answer": 0,
   "explain": "单独扰动曲线某个期限节点并重估资产得到的局部敏感度。两个总久期相同的组合面对长短端反向移动时仍可能产生不同损益。",
   "check": true
  },
  {
   "id": "U46-CP-09",
   "type": "mc",
   "lesson": "U46-L09",
   "kp": "FI-7",
   "diff": 1,
   "stem": "哪一项最能解释 short rate model（短期利率模型）？",
   "options": [
    "用随机过程描述瞬时或短期利率随时间变化的模型",
    "曲线形状不变时，债券随剩余期限缩短而移动到另一收益率位置带来的价格变化",
    "从今天到指定期限单笔无中间付款现金流的折现利率"
   ],
   "answer": 0,
   "explain": "用随机过程描述瞬时或短期利率随时间变化的模型。利率树需要先拟合今天的零息价格，再沿不同节点回推债券价值。",
   "check": true
  },
  {
   "id": "U46-CP-10",
   "type": "mc",
   "lesson": "U46-L10",
   "kp": "FI-7",
   "diff": 1,
   "stem": "哪一项最能解释 option adjusted spread（期权调整利差）？",
   "options": [
    "从当前期限结构推导出的未来一段时间的隐含利率",
    "在利率路径模型中纳入提前赎回等行权行为后，使估值等于市价所需的附加利差",
    "较长期限收益率低于较短期限的形态"
   ],
   "answer": 1,
   "explain": "在利率路径模型中纳入提前赎回等行权行为后，使估值等于市价所需的附加利差。波动率假设改变会改变结果，不能视为纯违约概率。",
   "check": true
  },
  {
   "id": "U46-MC-01",
   "type": "mc",
   "lesson": "U46-L01",
   "kp": "FI-6",
   "diff": 2,
   "stem": "要注明绘制的是票面平价、零息还是到期收益率，以免混用。<br>这段话对应哪个概念？",
   "options": [
    "即期收益率",
    "滚降效应",
    "收益率曲线"
   ],
   "answer": 2,
   "explain": "<b>收益率曲线</b>。要注明绘制的是票面平价、零息还是到期收益率，以免混用。<br>收益率曲线：在同一时点把信用和币种可比的不同期限收益率排成曲线。<br>即期收益率：从今天到指定期限单笔无中间付款现金流的折现利率。<br>滚降效应：曲线形状不变时，债券随剩余期限缩短而移动到另一收益率位置带来的价格变化。"
  },
  {
   "id": "U46-MC-02",
   "type": "mc",
   "lesson": "U46-L02",
   "kp": "FI-6",
   "diff": 2,
   "stem": "市场预期降息或期限补偿下降都可能造成倒挂，先说明比较的两个期限。<br>这段话对应哪个概念？",
   "options": [
    "远期利率",
    "倒挂曲线",
    "滚降效应"
   ],
   "answer": 1,
   "explain": "<b>倒挂曲线</b>。市场预期降息或期限补偿下降都可能造成倒挂，先说明比较的两个期限。<br>倒挂曲线：较长期限收益率低于较短期限的形态。<br>远期利率：从当前期限结构推导出的未来一段时间的隐含利率。<br>滚降效应：曲线形状不变时，债券随剩余期限缩短而移动到另一收益率位置带来的价格变化。"
  },
  {
   "id": "U46-MC-03",
   "type": "mc",
   "lesson": "U46-L03",
   "kp": "FI-6",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>The spot yield discounts one future payment.</i><br>其中的核心术语指什么？",
   "options": [
    "流动性偏好",
    "即期收益率",
    "期权调整利差"
   ],
   "answer": 1,
   "explain": "<b>即期收益率</b>。两年后收一笔钱要用两年零息利率，不能直接用两年票息债的票面利率。<br>即期收益率：从今天到指定期限单笔无中间付款现金流的折现利率。<br>流动性偏好：投资者更偏好容易变现或期限较短的资产，可能要求长期持有补偿。<br>期权调整利差：在利率路径模型中纳入提前赎回等行权行为后，使估值等于市价所需的附加利差。"
  },
  {
   "id": "U46-MC-04",
   "type": "mc",
   "lesson": "U46-L04",
   "kp": "FI-6",
   "diff": 2,
   "stem": "两年增长倍数除以第一年增长倍数，得到第二年的隐含增长倍数。<br>这段话对应哪个概念？",
   "options": [
    "倒挂曲线",
    "远期利率",
    "滚降效应"
   ],
   "answer": 1,
   "explain": "<b>远期利率</b>。两年增长倍数除以第一年增长倍数，得到第二年的隐含增长倍数。<br>倒挂曲线：较长期限收益率低于较短期限的形态。<br>远期利率：从当前期限结构推导出的未来一段时间的隐含利率。<br>滚降效应：曲线形状不变时，债券随剩余期限缩短而移动到另一收益率位置带来的价格变化。"
  },
  {
   "id": "U46-MC-05",
   "type": "mc",
   "lesson": "U46-L05",
   "kp": "FI-6",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Preference for readily accessible funds.",
   "options": [
    "market segmentation",
    "liquidity preference",
    "spot yield"
   ],
   "answer": 1,
   "explain": "<b>流动性偏好</b>。即使预期短端不变，额外期限补偿也可能使曲线上倾。<br>即期收益率：从今天到指定期限单笔无中间付款现金流的折现利率。<br>流动性偏好：投资者更偏好容易变现或期限较短的资产，可能要求长期持有补偿。<br>市场分割：不同期限的资金供求由各自投资者群体主导且替代受限。"
  },
  {
   "id": "U46-MC-06",
   "type": "mc",
   "lesson": "U46-L06",
   "kp": "FI-6",
   "diff": 2,
   "stem": "养老金集中需求长债时，远端收益率可能独立于短端变化。<br>这段话对应哪个概念？",
   "options": [
    "市场分割",
    "期权调整利差",
    "收益率曲线"
   ],
   "answer": 0,
   "explain": "<b>市场分割</b>。养老金集中需求长债时，远端收益率可能独立于短端变化。<br>收益率曲线：在同一时点把信用和币种可比的不同期限收益率排成曲线。<br>市场分割：不同期限的资金供求由各自投资者群体主导且替代受限。<br>期权调整利差：在利率路径模型中纳入提前赎回等行权行为后，使估值等于市价所需的附加利差。"
  },
  {
   "id": "U46-MC-07",
   "type": "mc",
   "lesson": "U46-L07",
   "kp": "FI-6",
   "diff": 2,
   "stem": "上倾曲线下可能获得升值，但整体利率上行可能抵消它。<br>这段话对应哪个概念？",
   "options": [
    "倒挂曲线",
    "市场分割",
    "滚降效应"
   ],
   "answer": 2,
   "explain": "<b>滚降效应</b>。上倾曲线下可能获得升值，但整体利率上行可能抵消它。<br>倒挂曲线：较长期限收益率低于较短期限的形态。<br>市场分割：不同期限的资金供求由各自投资者群体主导且替代受限。<br>滚降效应：曲线形状不变时，债券随剩余期限缩短而移动到另一收益率位置带来的价格变化。"
  },
  {
   "id": "U46-MC-08",
   "type": "mc",
   "lesson": "U46-L08",
   "kp": "FI-6",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>Key rate duration isolates one maturity.</i><br>其中的核心术语指什么？",
   "options": [
    "关键利率久期",
    "即期收益率",
    "短期利率模型"
   ],
   "answer": 0,
   "explain": "<b>关键利率久期</b>。两个总久期相同的组合面对长短端反向移动时仍可能产生不同损益。<br>即期收益率：从今天到指定期限单笔无中间付款现金流的折现利率。<br>关键利率久期：单独扰动曲线某个期限节点并重估资产得到的局部敏感度。<br>短期利率模型：用随机过程描述瞬时或短期利率随时间变化的模型。"
  },
  {
   "id": "U46-MC-09",
   "type": "mc",
   "lesson": "U46-L09",
   "kp": "FI-7",
   "diff": 2,
   "stem": "利率树需要先拟合今天的零息价格，再沿不同节点回推债券价值。<br>这段话对应哪个概念？",
   "options": [
    "期权调整利差",
    "流动性偏好",
    "短期利率模型"
   ],
   "answer": 2,
   "explain": "<b>短期利率模型</b>。利率树需要先拟合今天的零息价格，再沿不同节点回推债券价值。<br>流动性偏好：投资者更偏好容易变现或期限较短的资产，可能要求长期持有补偿。<br>短期利率模型：用随机过程描述瞬时或短期利率随时间变化的模型。<br>期权调整利差：在利率路径模型中纳入提前赎回等行权行为后，使估值等于市价所需的附加利差。"
  },
  {
   "id": "U46-MC-10",
   "type": "mc",
   "lesson": "U46-L10",
   "kp": "FI-7",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Model spread after accounting for embedded options.",
   "options": [
    "option adjusted spread",
    "spot yield",
    "roll down"
   ],
   "answer": 0,
   "explain": "<b>期权调整利差</b>。波动率假设改变会改变结果，不能视为纯违约概率。<br>即期收益率：从今天到指定期限单笔无中间付款现金流的折现利率。<br>滚降效应：曲线形状不变时，债券随剩余期限缩短而移动到另一收益率位置带来的价格变化。<br>期权调整利差：在利率路径模型中纳入提前赎回等行权行为后，使估值等于市价所需的附加利差。"
  },
  {
   "id": "U46-CS-01",
   "type": "mc",
   "lesson": "U46-L10",
   "kp": "FI-7",
   "diff": 3,
   "stem": "对本案例「期限结构与无套利估值」，最合理的判断是什么？",
   "options": [
    "结合期限补偿与模型概率解释信号",
    "远期利率必然等于未来实现利率",
    "倒挂直接给出衰退日期"
   ],
   "answer": 0,
   "explain": "结合期限补偿与模型概率解释信号。在同一时点把信用和币种可比的不同期限收益率排成曲线。要注明绘制的是票面平价、零息还是到期收益率，以免混用。",
   "caseId": "main"
  },
  {
   "id": "U46-CS-02",
   "type": "mc",
   "lesson": "U46-L02",
   "kp": "FI-6",
   "diff": 2,
   "stem": "十年收益率3%，三个月收益率4.5%，长减短的期限利差多少基点？",
   "options": [
    "-180基点",
    "-150基点",
    "-120基点"
   ],
   "answer": 1,
   "explain": "(3-(4.5)) × 100 ≈ -150 基点",
   "caseId": "main"
  },
  {
   "id": "U46-NUM-01",
   "kp": "FI-6",
   "type": "num",
   "lesson": "U46-L02",
   "stem": "十年收益率3%，三个月收益率2.4%，长减短的期限利差多少基点？ 输入数值，保留两位小数。",
   "answer": 60.0,
   "tol": 0.00501,
   "unit": "基点",
   "explain": "(3-(2.4)) × 100 ≈ 60 基点",
   "diff": 2
  },
  {
   "id": "U46-CS-03",
   "type": "mc",
   "lesson": "U46-L04",
   "kp": "FI-6",
   "diff": 2,
   "stem": "一年即期利率4%，两年即期利率5%，均按年复利，第二年隐含一年利率多少？",
   "options": [
    "7.2115%",
    "8.4135%",
    "6.0096%"
   ],
   "answer": 2,
   "explain": "((1+(5) ÷ 100)^2 ÷ 1.04-1) × 100 ≈ 6.0096 %",
   "caseId": "main"
  },
  {
   "id": "U46-NUM-02",
   "kp": "FI-6",
   "type": "num",
   "lesson": "U46-L04",
   "stem": "一年即期利率4%，两年即期利率6%，均按年复利，第二年隐含一年利率多少？ 输入数值，保留两位小数。",
   "answer": 8.038462,
   "tol": 0.00501,
   "unit": "%",
   "explain": "((1+(6) ÷ 100)^2 ÷ 1.04-1) × 100 ≈ 8.0385 %",
   "diff": 2
  },
  {
   "id": "U46-OPEN-01",
   "type": "open",
   "kp": "FI-7",
   "lesson": "U46-L10",
   "diff": 3,
   "stem": "纽约联储用美债期限利差研究衰退概率。十年期收益率低于短端，就能确定衰退日期吗？请用两条证据回应「倒挂直接给出衰退日期」，并指出还需要哪些数据。",
   "reference": "结合期限补偿与模型概率解释信号。<br>假设一年零息年率4%，两年零息年率5%。100元按两年利率投资，到期为110.25元。<br>第一年按4%增长至104元。要在第二年末同样达到110.25元，第二年的隐含增长率应为110.25÷104−1，约6.01%。<br>这保证今天两条确定现金流路径在无摩擦条件下相容。但如果明年才决定再投资，当时实际利率未必是6.01%。<br>分析倒挂时单列期限补偿。研究含权债时，逐节点比较继续持有价值与合同赎回或回售价，再向前折现。<br>可交付成果：从市场数据拟合收益率曲线；二叉树利率模型给含权债定价"
  }
 ],
 "cards": [
  {
   "id": "U46-C-01",
   "lesson": "U46-L01",
   "front": "要注明绘制的是票面平价、零息还是到期收益率，以免混用。<br>这里最相关的概念是什么？",
   "back": "<b>收益率曲线</b> · yield curve /ˈjild ˈkɝv/<br>在同一时点把信用和币种可比的不同期限收益率排成曲线。"
  },
  {
   "id": "U46-C-02",
   "lesson": "U46-L02",
   "front": "市场预期降息或期限补偿下降都可能造成倒挂，先说明比较的两个期限。<br>这里最相关的概念是什么？",
   "back": "<b>倒挂曲线</b> · inverted yield curve /ˌɪnˈvɝtɪd ˈjild ˈkɝv/<br>较长期限收益率低于较短期限的形态。"
  },
  {
   "id": "U46-C-03",
   "lesson": "U46-L03",
   "front": "两年后收一笔钱要用两年零息利率，不能直接用两年票息债的票面利率。<br>这里最相关的概念是什么？",
   "back": "<b>即期收益率</b> · spot yield /ˈspɑt ˈjild/<br>从今天到指定期限单笔无中间付款现金流的折现利率。"
  },
  {
   "id": "U46-C-04",
   "lesson": "U46-L04",
   "front": "两年增长倍数除以第一年增长倍数，得到第二年的隐含增长倍数。<br>这里最相关的概念是什么？",
   "back": "<b>远期利率</b> · forward rate /ˈfɔɹwɝd ˈɹeɪt/<br>从当前期限结构推导出的未来一段时间的隐含利率。"
  },
  {
   "id": "U46-C-05",
   "lesson": "U46-L05",
   "front": "即使预期短端不变，额外期限补偿也可能使曲线上倾。<br>这里最相关的概念是什么？",
   "back": "<b>流动性偏好</b> · liquidity preference /lɪˈkwɪdəti ˈpɹɛfɝəns/<br>投资者更偏好容易变现或期限较短的资产，可能要求长期持有补偿。"
  },
  {
   "id": "U46-C-06",
   "lesson": "U46-L06",
   "front": "养老金集中需求长债时，远端收益率可能独立于短端变化。<br>这里最相关的概念是什么？",
   "back": "<b>市场分割</b> · market segmentation /ˈmɑɹkɪt ˌsɛɡmənˈteɪʃən/<br>不同期限的资金供求由各自投资者群体主导且替代受限。"
  },
  {
   "id": "U46-C-07",
   "lesson": "U46-L07",
   "front": "上倾曲线下可能获得升值，但整体利率上行可能抵消它。<br>这里最相关的概念是什么？",
   "back": "<b>滚降效应</b> · roll down /ˈɹoʊl ˈdaʊn/<br>曲线形状不变时，债券随剩余期限缩短而移动到另一收益率位置带来的价格变化。"
  },
  {
   "id": "U46-C-08",
   "lesson": "U46-L08",
   "front": "两个总久期相同的组合面对长短端反向移动时仍可能产生不同损益。<br>这里最相关的概念是什么？",
   "back": "<b>关键利率久期</b> · key rate duration /ˈki ˈɹeɪt dʊˈɹeɪʃən/<br>单独扰动曲线某个期限节点并重估资产得到的局部敏感度。"
  },
  {
   "id": "U46-C-09",
   "lesson": "U46-L09",
   "front": "利率树需要先拟合今天的零息价格，再沿不同节点回推债券价值。<br>这里最相关的概念是什么？",
   "back": "<b>短期利率模型</b> · short rate model /ˈʃɔɹt ˈɹeɪt ˈmɑdəl/<br>用随机过程描述瞬时或短期利率随时间变化的模型。"
  },
  {
   "id": "U46-C-10",
   "lesson": "U46-L10",
   "front": "波动率假设改变会改变结果，不能视为纯违约概率。<br>这里最相关的概念是什么？",
   "back": "<b>期权调整利差</b> · option adjusted spread /ˈɑpʃən əˈdʒʌstɪd ˈspɹɛd/<br>在利率路径模型中纳入提前赎回等行权行为后，使估值等于市价所需的附加利差。"
  }
 ],
 "terms": [
  {
   "id": "T-U46-01",
   "kp": "FI-6",
   "lesson": "U46-L01",
   "zh": "收益率曲线",
   "en": "yield curve",
   "ipa": "/ˈjild ˈkɝv/",
   "def_zh": "在同一时点把信用和币种可比的不同期限收益率排成曲线。要注明绘制的是票面平价、零息还是到期收益率，以免混用。",
   "def_en": "Relation between maturity and yield.",
   "ex": "The yield curve flattened this month."
  },
  {
   "id": "T-U46-02",
   "kp": "FI-6",
   "lesson": "U46-L02",
   "zh": "倒挂曲线",
   "en": "inverted yield curve",
   "ipa": "/ˌɪnˈvɝtɪd ˈjild ˈkɝv/",
   "def_zh": "较长期限收益率低于较短期限的形态。市场预期降息或期限补偿下降都可能造成倒挂，先说明比较的两个期限。",
   "def_en": "Curve with lower long maturity yields.",
   "ex": "An inverted yield curve can signal weaker growth."
  },
  {
   "id": "T-U46-03",
   "kp": "FI-6",
   "lesson": "U46-L03",
   "zh": "即期收益率",
   "en": "spot yield",
   "ipa": "/ˈspɑt ˈjild/",
   "def_zh": "从今天到指定期限单笔无中间付款现金流的折现利率。两年后收一笔钱要用两年零息利率，不能直接用两年票息债的票面利率。",
   "def_en": "Rate for one payment at a given maturity.",
   "ex": "The spot yield discounts one future payment."
  },
  {
   "id": "T-U46-04",
   "kp": "FI-6",
   "lesson": "U46-L04",
   "zh": "远期利率",
   "en": "forward rate",
   "ipa": "/ˈfɔɹwɝd ˈɹeɪt/",
   "def_zh": "从当前期限结构推导出的未来一段时间的隐含利率。两年增长倍数除以第一年增长倍数，得到第二年的隐含增长倍数。",
   "def_en": "Future period rate implied by current prices.",
   "ex": "The forward rate follows from discount factors."
  },
  {
   "id": "T-U46-05",
   "kp": "FI-6",
   "lesson": "U46-L05",
   "zh": "流动性偏好",
   "en": "liquidity preference",
   "ipa": "/lɪˈkwɪdəti ˈpɹɛfɝəns/",
   "def_zh": "投资者更偏好容易变现或期限较短的资产，可能要求长期持有补偿。即使预期短端不变，额外期限补偿也可能使曲线上倾。",
   "def_en": "Preference for readily accessible funds.",
   "ex": "Liquidity preference may affect long yields."
  },
  {
   "id": "T-U46-06",
   "kp": "FI-6",
   "lesson": "U46-L06",
   "zh": "市场分割",
   "en": "market segmentation",
   "ipa": "/ˈmɑɹkɪt ˌsɛɡmənˈteɪʃən/",
   "def_zh": "不同期限的资金供求由各自投资者群体主导且替代受限。养老金集中需求长债时，远端收益率可能独立于短端变化。",
   "def_en": "Separation of demand across maturity ranges.",
   "ex": "Market segmentation affects local supply and demand."
  },
  {
   "id": "T-U46-07",
   "kp": "FI-6",
   "lesson": "U46-L07",
   "zh": "滚降效应",
   "en": "roll down",
   "ipa": "/ˈɹoʊl ˈdaʊn/",
   "def_zh": "曲线形状不变时，债券随剩余期限缩短而移动到另一收益率位置带来的价格变化。上倾曲线下可能获得升值，但整体利率上行可能抵消它。",
   "def_en": "Price effect of aging along an unchanged curve.",
   "ex": "Roll down depends on curve shape."
  },
  {
   "id": "T-U46-08",
   "kp": "FI-6",
   "lesson": "U46-L08",
   "zh": "关键利率久期",
   "en": "key rate duration",
   "ipa": "/ˈki ˈɹeɪt dʊˈɹeɪʃən/",
   "def_zh": "单独扰动曲线某个期限节点并重估资产得到的局部敏感度。两个总久期相同的组合面对长短端反向移动时仍可能产生不同损益。",
   "def_en": "Sensitivity to one yield curve node.",
   "ex": "Key rate duration isolates one maturity."
  },
  {
   "id": "T-U46-09",
   "kp": "FI-7",
   "lesson": "U46-L09",
   "zh": "短期利率模型",
   "en": "short rate model",
   "ipa": "/ˈʃɔɹt ˈɹeɪt ˈmɑdəl/",
   "def_zh": "用随机过程描述瞬时或短期利率随时间变化的模型。利率树需要先拟合今天的零息价格，再沿不同节点回推债券价值。",
   "def_en": "Model describing the evolution of short rates.",
   "ex": "A short rate model generates possible paths."
  },
  {
   "id": "T-U46-10",
   "kp": "FI-7",
   "lesson": "U46-L10",
   "zh": "期权调整利差",
   "en": "option adjusted spread",
   "ipa": "/ˈɑpʃən əˈdʒʌstɪd ˈspɹɛd/",
   "def_zh": "在利率路径模型中纳入提前赎回等行权行为后，使估值等于市价所需的附加利差。波动率假设改变会改变结果，不能视为纯违约概率。",
   "def_en": "Model spread after accounting for embedded options.",
   "ex": "The option adjusted spread depends on the model."
  }
 ],
 "cases": {
  "main": "纽约联储用美债期限利差研究衰退概率。十年期收益率低于短端，就能确定衰退日期吗？<br>以下为教学模拟，按各题独立给定的数据作答。"
 },
 "summary": "<h1>期限结构与无套利估值</h1><p>纽约联储用美债期限利差研究衰退概率。十年期收益率低于短端，就能确定衰退日期吗？</p><div class=\"tip\">结合期限补偿与模型概率解释信号。</div><p><b>收益率曲线</b>　在同一时点把信用和币种可比的不同期限收益率排成曲线。</p><p><b>倒挂曲线</b>　较长期限收益率低于较短期限的形态。</p><p><b>即期收益率</b>　从今天到指定期限单笔无中间付款现金流的折现利率。</p><p><b>远期利率</b>　从当前期限结构推导出的未来一段时间的隐含利率。</p><p><b>流动性偏好</b>　投资者更偏好容易变现或期限较短的资产，可能要求长期持有补偿。</p><p><b>市场分割</b>　不同期限的资金供求由各自投资者群体主导且替代受限。</p><p><b>滚降效应</b>　曲线形状不变时，债券随剩余期限缩短而移动到另一收益率位置带来的价格变化。</p><p><b>关键利率久期</b>　单独扰动曲线某个期限节点并重估资产得到的局部敏感度。</p><p><b>短期利率模型</b>　用随机过程描述瞬时或短期利率随时间变化的模型。</p><p><b>期权调整利差</b>　在利率路径模型中纳入提前赎回等行权行为后，使估值等于市价所需的附加利差。</p><p>十年收益率3%，三个月收益率4.5%，长减短的期限利差多少基点？</p><div class=\"formula\">(3-(4.5)) × 100 ≈ -150 基点</div><p>一年即期利率4%，两年即期利率5%，均按年复利，第二年隐含一年利率多少？</p><div class=\"formula\">((1+(5) ÷ 100)^2 ÷ 1.04-1) × 100 ≈ 6.0096 %</div><h3>案例复盘 · 教学模拟</h3><p>假设一年零息年率4%，两年零息年率5%。100元按两年利率投资，到期为110.25元。</p><p>第一年按4%增长至104元。要在第二年末同样达到110.25元，第二年的隐含增长率应为110.25÷104−1，约6.01%。</p><p>这保证今天两条确定现金流路径在无摩擦条件下相容。但如果明年才决定再投资，当时实际利率未必是6.01%。</p><p>分析倒挂时单列期限补偿。研究含权债时，逐节点比较继续持有价值与合同赎回或回售价，再向前折现。</p>",
 "weekend": {
  "minutes": 90,
  "html": "<h3>从市场数据拟合收益率曲线；二叉树利率模型给含权债定价</h3><p>先用以下模拟数据做两个独立的单元测试，再接入真实材料。公式中 x 代表题目变化的参数，** 表示乘方。</p><p>十年收益率3%，三个月收益率4.5%，长减短的期限利差多少基点？</p><pre>(3-x)*100</pre><p>(3-(4.5)) × 100 ≈ -150 基点</p><details><summary>十年收益率3%，三个月收益率2.4%，长减短的期限利差多少基点？</summary>(3-(2.4)) × 100 ≈ 60 基点</details><p>一年即期利率4%，两年即期利率5%，均按年复利，第二年隐含一年利率多少？</p><pre>((1+x/100)**2/1.04-1)*100</pre><p>((1+(5) ÷ 100)^2 ÷ 1.04-1) × 100 ≈ 6.0096 %</p><details><summary>一年即期利率4%，两年即期利率6%，均按年复利，第二年隐含一年利率多少？</summary>((1+(6) ÷ 100)^2 ÷ 1.04-1) × 100 ≈ 8.0385 %</details><h3>研究记录</h3><p>纽约联储用美债期限利差研究衰退概率。十年期收益率低于短端，就能确定衰退日期吗？</p><p>列出原始数据、观察日期、计量单位和缺失项。改变一个假设，比较结论。将计算与解释分开保存，记录哪条证据会使你改变判断。</p>"
 },
 "sources": [
  [
   "The Yield Curve as a Leading Indicator",
   "https://www.newyorkfed.org/research/capital_markets/ycfaq"
  ]
 ],
 "refs": "链接供案例背景或方法延伸阅读。练习数据均为模拟，未代表实际成交或投资建议。"
};
