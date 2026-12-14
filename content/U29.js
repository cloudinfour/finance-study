(window.FIN = window.FIN || {units:{}}).units.U29 = {
 "id": "U29",
 "title": "久期与凸性",
 "subtitle": "Interest Rate Risk: Duration & Convexity",
 "tagline": "案例推演与计算练习",
 "opening": "硅谷银行案例中，低违约风险资产仍能形成压力。若储户突然提款，哪种错配尤其重要？",
 "points": [
  "FI-3"
 ],
 "lessons": [
  {
   "id": "U29-L01",
   "title": "麦考利久期",
   "minutes": 4,
   "html": "<div class=\"def\"><b>Macaulay duration</b><br>Macaulay duration measures weighted payment timing.</div><div class=\"hook\"><p>硅谷银行案例中，低违约风险资产仍能形成压力。若储户突然提款，哪种错配尤其重要？</p></div><p>以每笔现金流现值占全价比例作权重的平均收款时间。</p><p>零息债只有最后一笔偿付，因此该指标等于剩余期限。</p><div class=\"muted small\">所属知识点 · 利率风险：久期与凸性</div>",
   "checks": [
    "U29-CP-01"
   ]
  },
  {
   "id": "U29-L02",
   "title": "修正久期",
   "minutes": 5,
   "html": "<div class=\"def\"><b>modified duration</b><br>Modified duration approximates price sensitivity.</div><p>描述固定现金流债券价格对收益率小幅变化的一阶敏感度。</p><p>数值5表示收益率上升0.01时价格约跌5%，幅度越大越要看曲率。</p><h3>模拟案例 · 阅读数据</h3><p>模拟银行持有市值100亿元、修正久期6的资产，用90亿元短期存款融资，先把存款利率敏感度视为零。</p><h3>动手算 · 教学模拟</h3><p>债券修正久期6，收益率上升50个基点，忽略凸性，价格跌幅约多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">6 × (50) ÷ 100 ≈ 3 %</div></details><div class=\"muted small\">所属知识点 · 利率风险：久期与凸性</div>",
   "checks": [
    "U29-CP-02"
   ]
  },
  {
   "id": "U29-L03",
   "title": "有效久期",
   "minutes": 4,
   "html": "<div class=\"def\"><b>effective duration</b><br>Effective duration allows changing cash flows.</div><p>分别在曲线小幅上移和下移后重估价格，用双边差分得到敏感度。</p><p>带赎回权的债券未来现金流会变化，重估时要同步调整行权行为。</p><h3>想一想</h3><p>麦考利久期如何转换？</p><details class=\"card\"><summary>对照推理过程</summary><p>在按年付息、到期收益率5%的示例中，麦考利久期5.25年除以1.05得到修正久期5。不同付息频率要改用每期收益率。</p></details><details class=\"card\"><summary>回忆上一节 · 修正久期</summary><p>描述固定现金流债券价格对收益率小幅变化的一阶敏感度。数值5表示收益率上升0.01时价格约跌5%，幅度越大越要看曲率。</p></details><div class=\"muted small\">所属知识点 · 利率风险：久期与凸性</div>",
   "checks": [
    "U29-CP-03"
   ]
  },
  {
   "id": "U29-L04",
   "title": "凸性",
   "minutes": 4,
   "html": "<div class=\"def\"><b>convexity</b><br>Positive convexity softens a price decline.</div><p>描述价格对收益率关系的弯曲程度。</p><p>二阶近似在久期项上加一半凸性乘利率变化平方，普通无期权固定利率债通常为正。</p><details class=\"card\"><summary>回忆上一节 · 有效久期</summary><p>分别在曲线小幅上移和下移后重估价格，用双边差分得到敏感度。带赎回权的债券未来现金流会变化，重估时要同步调整行权行为。</p></details><div class=\"muted small\">所属知识点 · 利率风险：久期与凸性</div>",
   "checks": [
    "U29-CP-04"
   ]
  },
  {
   "id": "U29-L05",
   "title": "基点",
   "minutes": 4,
   "html": "<div class=\"def\"><b>basis point</b><br>One basis point equals a hundredth of a percentage point.</div><p>利率差的计量单位，一个基点等于0.01个百分点。</p><p>收益率从2%上升到2.25%是25个基点，代入久期公式用0.0025。</p><h3>模拟案例 · 拆解问题</h3><details class=\"card\"><summary>回看前面的推演</summary><p>模拟银行持有市值100亿元、修正久期6的资产，用90亿元短期存款融资，先把存款利率敏感度视为零。</p></details><p>若利率平行上移1个百分点，资产市值一阶近似减少6亿元，相当于原10亿元经济净值的60%。</p><details class=\"card\"><summary>回忆上一节 · 凸性</summary><p>描述价格对收益率关系的弯曲程度。二阶近似在久期项上加一半凸性乘利率变化平方，普通无期权固定利率债通常为正。</p></details><div class=\"muted small\">所属知识点 · 利率风险：久期与凸性</div>",
   "checks": [
    "U29-CP-05"
   ]
  },
  {
   "id": "U29-L06",
   "title": "基点价值",
   "minutes": 5,
   "html": "<div class=\"def\"><b>price value of a basis point</b><br>Price value of a basis point scales with position size.</div><p>利率变动一个基点带来的价格金额变化，常报绝对值。</p><p>市值100万元、修正久期4，则敏感金额约400元。</p><h3>想一想</h3><p>凸性修正贡献多少？</p><details class=\"card\"><summary>对照推理过程</summary><p>久期5、凸性40、收益率上升0.01，线性项为−5%，二阶项为0.5×40×0.01²=0.2%，合计约−4.8%。</p></details><h3>动手算 · 教学模拟</h3><p>组合市值100万元，修正久期4，基点价值约多少元？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">4 × (100) ≈ 400 元</div></details><div class=\"muted small\">所属知识点 · 利率风险：久期与凸性</div>",
   "checks": [
    "U29-CP-06"
   ]
  },
  {
   "id": "U29-L07",
   "title": "再投资风险",
   "minutes": 4,
   "html": "<div class=\"def\"><b>reinvestment risk</b><br>Early repayment increases reinvestment risk.</div><p>中途收回的票息和本金只能按未知利率再次投入。</p><p>利率下行时存量债价格可能上涨，但新增现金能获得的收益会减少。</p><h3>模拟案例 · 验证假设</h3><details class=\"card\"><summary>回看前面的推演</summary><p>模拟银行持有市值100亿元、修正久期6的资产，用90亿元短期存款融资，先把存款利率敏感度视为零。</p><p>若利率平行上移1个百分点，资产市值一阶近似减少6亿元，相当于原10亿元经济净值的60%。</p></details><p>若存款流出20亿元而可用现金只有5亿元，还要在不利时点寻找15亿元资金。会计分类不会创造这笔现金。</p><details class=\"card\"><summary>回忆上一节 · 基点价值</summary><p>利率变动一个基点带来的价格金额变化，常报绝对值。市值100万元、修正久期4，则敏感金额约400元。</p></details><div class=\"muted small\">所属知识点 · 利率风险：久期与凸性</div>",
   "checks": [
    "U29-CP-07"
   ]
  },
  {
   "id": "U29-L08",
   "title": "投资期限",
   "minutes": 4,
   "html": "<div class=\"def\"><b>investment horizon</b><br>The investment horizon guides risk measurement.</div><p>从估值日到计划取用资金的时间。</p><p>两年后必须支付学费时，持有十年债并不意味着可以等十年再卖。</p><h3>想一想</h3><p>投资期为何重要？</p><details class=\"card\"><summary>对照推理过程</summary><p>利率上升使持仓价格下跌，却可能提高未来票息再投资收益。在小幅平行变动等条件下，将投资期与久期匹配有助于抵消两种影响。</p></details><details class=\"card\"><summary>回忆上一节 · 再投资风险</summary><p>中途收回的票息和本金只能按未知利率再次投入。利率下行时存量债价格可能上涨，但新增现金能获得的收益会减少。</p></details><div class=\"muted small\">所属知识点 · 利率风险：久期与凸性</div>",
   "checks": [
    "U29-CP-08"
   ]
  },
  {
   "id": "U29-L09",
   "title": "久期缺口",
   "minutes": 4,
   "html": "<div class=\"def\"><b>duration gap</b><br>A positive duration gap exposes equity to rising rates.</div><p>衡量资产和负债对同一利率变化敏感度的错配。</p><p>资产久期减去负债久期乘负债资产比，可近似分析净值在平行移位下的变化。</p><details class=\"card\"><summary>回忆上一节 · 投资期限</summary><p>从估值日到计划取用资金的时间。两年后必须支付学费时，持有十年债并不意味着可以等十年再卖。</p></details><div class=\"muted small\">所属知识点 · 利率风险：久期与凸性</div>",
   "checks": [
    "U29-CP-09"
   ]
  },
  {
   "id": "U29-L10",
   "title": "流动性风险",
   "minutes": 5,
   "html": "<div class=\"def\"><b>liquidity risk</b><br>Rapid withdrawals exposed liquidity risk.</div><p>需要现金时无法及时取得资金或只能承受大额折价的风险。</p><p>存款集中流出会迫使出售原计划长期持有的债券，使账面浮亏转为实际损失。</p><h3>模拟案例 · 形成判断</h3><details class=\"card\"><summary>回看前面的推演</summary><p>模拟银行持有市值100亿元、修正久期6的资产，用90亿元短期存款融资，先把存款利率敏感度视为零。</p><p>若利率平行上移1个百分点，资产市值一阶近似减少6亿元，相当于原10亿元经济净值的60%。</p><p>若存款流出20亿元而可用现金只有5亿元，还要在不利时点寻找15亿元资金。会计分类不会创造这笔现金。</p></details><p>将经济价值冲击与现金缺口分开报告，再加入存款重定价、资产凸性和可质押融资额度。</p><h3>回到开场问题</h3><p>硅谷银行案例中，低违约风险资产仍能形成压力。若储户突然提款，哪种错配尤其重要？</p><div class=\"tip\">长久期资产与可快速流出的负债。</div><p>复盘时排除两种误读：① 国债不会出现市值波动；② 只看持有到期能否收回本金。用本节笔记记录你的判断依据。</p><div class=\"muted small\">所属知识点 · 利率风险：久期与凸性</div>",
   "checks": [
    "U29-CP-10"
   ]
  }
 ],
 "questions": [
  {
   "id": "U29-CP-01",
   "type": "mc",
   "lesson": "U29-L01",
   "kp": "FI-3",
   "diff": 1,
   "stem": "哪一项最能解释 Macaulay duration（麦考利久期）？",
   "options": [
    "分别在曲线小幅上移和下移后重估价格，用双边差分得到敏感度",
    "以每笔现金流现值占全价比例作权重的平均收款时间",
    "衡量资产和负债对同一利率变化敏感度的错配"
   ],
   "answer": 1,
   "explain": "以每笔现金流现值占全价比例作权重的平均收款时间。零息债只有最后一笔偿付，因此该指标等于剩余期限。",
   "check": true
  },
  {
   "id": "U29-CP-02",
   "type": "mc",
   "lesson": "U29-L02",
   "kp": "FI-3",
   "diff": 1,
   "stem": "哪一项最能解释 modified duration（修正久期）？",
   "options": [
    "描述固定现金流债券价格对收益率小幅变化的一阶敏感度",
    "分别在曲线小幅上移和下移后重估价格，用双边差分得到敏感度",
    "中途收回的票息和本金只能按未知利率再次投入"
   ],
   "answer": 0,
   "explain": "描述固定现金流债券价格对收益率小幅变化的一阶敏感度。数值5表示收益率上升0.01时价格约跌5%，幅度越大越要看曲率。",
   "check": true
  },
  {
   "id": "U29-CP-03",
   "type": "mc",
   "lesson": "U29-L03",
   "kp": "FI-3",
   "diff": 1,
   "stem": "哪一项最能解释 effective duration（有效久期）？",
   "options": [
    "需要现金时无法及时取得资金或只能承受大额折价的风险",
    "分别在曲线小幅上移和下移后重估价格，用双边差分得到敏感度",
    "从估值日到计划取用资金的时间"
   ],
   "answer": 1,
   "explain": "分别在曲线小幅上移和下移后重估价格，用双边差分得到敏感度。带赎回权的债券未来现金流会变化，重估时要同步调整行权行为。",
   "check": true
  },
  {
   "id": "U29-CP-04",
   "type": "mc",
   "lesson": "U29-L04",
   "kp": "FI-3",
   "diff": 1,
   "stem": "哪一项最能解释 convexity（凸性）？",
   "options": [
    "分别在曲线小幅上移和下移后重估价格，用双边差分得到敏感度",
    "衡量资产和负债对同一利率变化敏感度的错配",
    "描述价格对收益率关系的弯曲程度"
   ],
   "answer": 2,
   "explain": "描述价格对收益率关系的弯曲程度。二阶近似在久期项上加一半凸性乘利率变化平方，普通无期权固定利率债通常为正。",
   "check": true
  },
  {
   "id": "U29-CP-05",
   "type": "mc",
   "lesson": "U29-L05",
   "kp": "FI-3",
   "diff": 1,
   "stem": "哪一项最能解释 basis point（基点）？",
   "options": [
    "利率差的计量单位，一个基点等于0.01个百分点",
    "从估值日到计划取用资金的时间",
    "描述价格对收益率关系的弯曲程度"
   ],
   "answer": 0,
   "explain": "利率差的计量单位，一个基点等于0.01个百分点。收益率从2%上升到2.25%是25个基点，代入久期公式用0.0025。",
   "check": true
  },
  {
   "id": "U29-CP-06",
   "type": "mc",
   "lesson": "U29-L06",
   "kp": "FI-3",
   "diff": 1,
   "stem": "哪一项最能解释 price value of a basis point（基点价值）？",
   "options": [
    "利率差的计量单位，一个基点等于0.01个百分点",
    "利率变动一个基点带来的价格金额变化，常报绝对值",
    "需要现金时无法及时取得资金或只能承受大额折价的风险"
   ],
   "answer": 1,
   "explain": "利率变动一个基点带来的价格金额变化，常报绝对值。市值100万元、修正久期4，则敏感金额约400元。",
   "check": true
  },
  {
   "id": "U29-CP-07",
   "type": "mc",
   "lesson": "U29-L07",
   "kp": "FI-3",
   "diff": 1,
   "stem": "哪一项最能解释 reinvestment risk（再投资风险）？",
   "options": [
    "从估值日到计划取用资金的时间",
    "中途收回的票息和本金只能按未知利率再次投入",
    "衡量资产和负债对同一利率变化敏感度的错配"
   ],
   "answer": 1,
   "explain": "中途收回的票息和本金只能按未知利率再次投入。利率下行时存量债价格可能上涨，但新增现金能获得的收益会减少。",
   "check": true
  },
  {
   "id": "U29-CP-08",
   "type": "mc",
   "lesson": "U29-L08",
   "kp": "FI-3",
   "diff": 1,
   "stem": "哪一项最能解释 investment horizon（投资期限）？",
   "options": [
    "从估值日到计划取用资金的时间",
    "利率差的计量单位，一个基点等于0.01个百分点",
    "需要现金时无法及时取得资金或只能承受大额折价的风险"
   ],
   "answer": 0,
   "explain": "从估值日到计划取用资金的时间。两年后必须支付学费时，持有十年债并不意味着可以等十年再卖。",
   "check": true
  },
  {
   "id": "U29-CP-09",
   "type": "mc",
   "lesson": "U29-L09",
   "kp": "FI-3",
   "diff": 1,
   "stem": "哪一项最能解释 duration gap（久期缺口）？",
   "options": [
    "衡量资产和负债对同一利率变化敏感度的错配",
    "中途收回的票息和本金只能按未知利率再次投入",
    "描述固定现金流债券价格对收益率小幅变化的一阶敏感度"
   ],
   "answer": 0,
   "explain": "衡量资产和负债对同一利率变化敏感度的错配。资产久期减去负债久期乘负债资产比，可近似分析净值在平行移位下的变化。",
   "check": true
  },
  {
   "id": "U29-CP-10",
   "type": "mc",
   "lesson": "U29-L10",
   "kp": "FI-3",
   "diff": 1,
   "stem": "哪一项最能解释 liquidity risk（流动性风险）？",
   "options": [
    "利率差的计量单位，一个基点等于0.01个百分点",
    "分别在曲线小幅上移和下移后重估价格，用双边差分得到敏感度",
    "需要现金时无法及时取得资金或只能承受大额折价的风险"
   ],
   "answer": 2,
   "explain": "需要现金时无法及时取得资金或只能承受大额折价的风险。存款集中流出会迫使出售原计划长期持有的债券，使账面浮亏转为实际损失。",
   "check": true
  },
  {
   "id": "U29-MC-01",
   "type": "mc",
   "lesson": "U29-L01",
   "kp": "FI-3",
   "diff": 2,
   "stem": "零息债只有最后一笔偿付，因此该指标等于剩余期限。<br>这段话对应哪个概念？",
   "options": [
    "投资期限",
    "麦考利久期",
    "有效久期"
   ],
   "answer": 1,
   "explain": "<b>麦考利久期</b>。零息债只有最后一笔偿付，因此该指标等于剩余期限。<br>麦考利久期：以每笔现金流现值占全价比例作权重的平均收款时间。<br>有效久期：分别在曲线小幅上移和下移后重估价格，用双边差分得到敏感度。<br>投资期限：从估值日到计划取用资金的时间。"
  },
  {
   "id": "U29-MC-02",
   "type": "mc",
   "lesson": "U29-L02",
   "kp": "FI-3",
   "diff": 2,
   "stem": "数值5表示收益率上升0.01时价格约跌5%，幅度越大越要看曲率。<br>这段话对应哪个概念？",
   "options": [
    "修正久期",
    "久期缺口",
    "投资期限"
   ],
   "answer": 0,
   "explain": "<b>修正久期</b>。数值5表示收益率上升0.01时价格约跌5%，幅度越大越要看曲率。<br>修正久期：描述固定现金流债券价格对收益率小幅变化的一阶敏感度。<br>投资期限：从估值日到计划取用资金的时间。<br>久期缺口：衡量资产和负债对同一利率变化敏感度的错配。"
  },
  {
   "id": "U29-MC-03",
   "type": "mc",
   "lesson": "U29-L03",
   "kp": "FI-3",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>Effective duration allows changing cash flows.</i><br>其中的核心术语指什么？",
   "options": [
    "再投资风险",
    "有效久期",
    "基点"
   ],
   "answer": 1,
   "explain": "<b>有效久期</b>。带赎回权的债券未来现金流会变化，重估时要同步调整行权行为。<br>有效久期：分别在曲线小幅上移和下移后重估价格，用双边差分得到敏感度。<br>基点：利率差的计量单位，一个基点等于0.01个百分点。<br>再投资风险：中途收回的票息和本金只能按未知利率再次投入。"
  },
  {
   "id": "U29-MC-04",
   "type": "mc",
   "lesson": "U29-L04",
   "kp": "FI-3",
   "diff": 2,
   "stem": "二阶近似在久期项上加一半凸性乘利率变化平方，普通无期权固定利率债通常为正。<br>这段话对应哪个概念？",
   "options": [
    "流动性风险",
    "麦考利久期",
    "凸性"
   ],
   "answer": 2,
   "explain": "<b>凸性</b>。二阶近似在久期项上加一半凸性乘利率变化平方，普通无期权固定利率债通常为正。<br>麦考利久期：以每笔现金流现值占全价比例作权重的平均收款时间。<br>凸性：描述价格对收益率关系的弯曲程度。<br>流动性风险：需要现金时无法及时取得资金或只能承受大额折价的风险。"
  },
  {
   "id": "U29-MC-05",
   "type": "mc",
   "lesson": "U29-L05",
   "kp": "FI-3",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>One hundredth of a percentage point.",
   "options": [
    "basis point",
    "effective duration",
    "liquidity risk"
   ],
   "answer": 0,
   "explain": "<b>基点</b>。收益率从2%上升到2.25%是25个基点，代入久期公式用0.0025。<br>有效久期：分别在曲线小幅上移和下移后重估价格，用双边差分得到敏感度。<br>基点：利率差的计量单位，一个基点等于0.01个百分点。<br>流动性风险：需要现金时无法及时取得资金或只能承受大额折价的风险。"
  },
  {
   "id": "U29-MC-06",
   "type": "mc",
   "lesson": "U29-L06",
   "kp": "FI-3",
   "diff": 2,
   "stem": "市值100万元、修正久期4，则敏感金额约400元。<br>这段话对应哪个概念？",
   "options": [
    "基点",
    "基点价值",
    "麦考利久期"
   ],
   "answer": 1,
   "explain": "<b>基点价值</b>。市值100万元、修正久期4，则敏感金额约400元。<br>麦考利久期：以每笔现金流现值占全价比例作权重的平均收款时间。<br>基点：利率差的计量单位，一个基点等于0.01个百分点。<br>基点价值：利率变动一个基点带来的价格金额变化，常报绝对值。"
  },
  {
   "id": "U29-MC-07",
   "type": "mc",
   "lesson": "U29-L07",
   "kp": "FI-3",
   "diff": 2,
   "stem": "利率下行时存量债价格可能上涨，但新增现金能获得的收益会减少。<br>这段话对应哪个概念？",
   "options": [
    "基点",
    "修正久期",
    "再投资风险"
   ],
   "answer": 2,
   "explain": "<b>再投资风险</b>。利率下行时存量债价格可能上涨，但新增现金能获得的收益会减少。<br>修正久期：描述固定现金流债券价格对收益率小幅变化的一阶敏感度。<br>基点：利率差的计量单位，一个基点等于0.01个百分点。<br>再投资风险：中途收回的票息和本金只能按未知利率再次投入。"
  },
  {
   "id": "U29-MC-08",
   "type": "mc",
   "lesson": "U29-L08",
   "kp": "FI-3",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>The investment horizon guides risk measurement.</i><br>其中的核心术语指什么？",
   "options": [
    "麦考利久期",
    "投资期限",
    "流动性风险"
   ],
   "answer": 1,
   "explain": "<b>投资期限</b>。两年后必须支付学费时，持有十年债并不意味着可以等十年再卖。<br>麦考利久期：以每笔现金流现值占全价比例作权重的平均收款时间。<br>投资期限：从估值日到计划取用资金的时间。<br>流动性风险：需要现金时无法及时取得资金或只能承受大额折价的风险。"
  },
  {
   "id": "U29-MC-09",
   "type": "mc",
   "lesson": "U29-L09",
   "kp": "FI-3",
   "diff": 2,
   "stem": "资产久期减去负债久期乘负债资产比，可近似分析净值在平行移位下的变化。<br>这段话对应哪个概念？",
   "options": [
    "投资期限",
    "基点价值",
    "久期缺口"
   ],
   "answer": 2,
   "explain": "<b>久期缺口</b>。资产久期减去负债久期乘负债资产比，可近似分析净值在平行移位下的变化。<br>基点价值：利率变动一个基点带来的价格金额变化，常报绝对值。<br>投资期限：从估值日到计划取用资金的时间。<br>久期缺口：衡量资产和负债对同一利率变化敏感度的错配。"
  },
  {
   "id": "U29-MC-10",
   "type": "mc",
   "lesson": "U29-L10",
   "kp": "FI-3",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Risk of costly or delayed access to cash.",
   "options": [
    "convexity",
    "Macaulay duration",
    "liquidity risk"
   ],
   "answer": 2,
   "explain": "<b>流动性风险</b>。存款集中流出会迫使出售原计划长期持有的债券，使账面浮亏转为实际损失。<br>麦考利久期：以每笔现金流现值占全价比例作权重的平均收款时间。<br>凸性：描述价格对收益率关系的弯曲程度。<br>流动性风险：需要现金时无法及时取得资金或只能承受大额折价的风险。"
  },
  {
   "id": "U29-CS-01",
   "type": "mc",
   "lesson": "U29-L10",
   "kp": "FI-3",
   "diff": 3,
   "stem": "对本案例「久期与凸性」，最合理的判断是什么？",
   "options": [
    "国债不会出现市值波动",
    "只看持有到期能否收回本金",
    "长久期资产与可快速流出的负债"
   ],
   "answer": 2,
   "explain": "长久期资产与可快速流出的负债。以每笔现金流现值占全价比例作权重的平均收款时间。零息债只有最后一笔偿付，因此该指标等于剩余期限。",
   "caseId": "main"
  },
  {
   "id": "U29-CS-02",
   "type": "mc",
   "lesson": "U29-L02",
   "kp": "FI-3",
   "diff": 2,
   "stem": "债券修正久期6，收益率上升50个基点，忽略凸性，价格跌幅约多少？",
   "options": [
    "3%",
    "3.6%",
    "4.2%"
   ],
   "answer": 0,
   "explain": "6 × (50) ÷ 100 ≈ 3 %",
   "caseId": "main"
  },
  {
   "id": "U29-NUM-01",
   "kp": "FI-3",
   "type": "num",
   "lesson": "U29-L02",
   "stem": "债券修正久期6，收益率上升75个基点，忽略凸性，价格跌幅约多少？ 输入数值，保留两位小数。",
   "answer": 4.5,
   "tol": 0.00501,
   "unit": "%",
   "explain": "6 × (75) ÷ 100 ≈ 4.5 %",
   "diff": 2
  },
  {
   "id": "U29-CS-03",
   "type": "mc",
   "lesson": "U29-L06",
   "kp": "FI-3",
   "diff": 2,
   "stem": "组合市值100万元，修正久期4，基点价值约多少元？",
   "options": [
    "400元",
    "480元",
    "560元"
   ],
   "answer": 0,
   "explain": "4 × (100) ≈ 400 元",
   "caseId": "main"
  },
  {
   "id": "U29-NUM-02",
   "kp": "FI-3",
   "type": "num",
   "lesson": "U29-L06",
   "stem": "组合市值250万元，修正久期4，基点价值约多少元？ 输入数值，保留两位小数。",
   "answer": 1000.0,
   "tol": 0.00501,
   "unit": "元",
   "explain": "4 × (250) ≈ 1000 元",
   "diff": 2
  },
  {
   "id": "U29-OPEN-01",
   "type": "open",
   "kp": "FI-3",
   "lesson": "U29-L10",
   "diff": 3,
   "stem": "硅谷银行案例中，低违约风险资产仍能形成压力。若储户突然提款，哪种错配尤其重要？请用两条证据回应「国债不会出现市值波动」，并指出还需要哪些数据。",
   "reference": "长久期资产与可快速流出的负债。<br>模拟银行持有市值100亿元、修正久期6的资产，用90亿元短期存款融资，先把存款利率敏感度视为零。<br>若利率平行上移1个百分点，资产市值一阶近似减少6亿元，相当于原10亿元经济净值的60%。<br>若存款流出20亿元而可用现金只有5亿元，还要在不利时点寻找15亿元资金。会计分类不会创造这笔现金。<br>将经济价值冲击与现金缺口分开报告，再加入存款重定价、资产凸性和可质押融资额度。<br>可交付成果：★ 久期/凸性计算器；SVB 式利率冲击模拟"
  }
 ],
 "cards": [
  {
   "id": "U29-C-01",
   "lesson": "U29-L01",
   "front": "零息债只有最后一笔偿付，因此该指标等于剩余期限。<br>这里最相关的概念是什么？",
   "back": "<b>麦考利久期</b> · Macaulay duration /məˈkɔli dʊˈɹeɪʃən/<br>以每笔现金流现值占全价比例作权重的平均收款时间。"
  },
  {
   "id": "U29-C-02",
   "lesson": "U29-L02",
   "front": "数值5表示收益率上升0.01时价格约跌5%，幅度越大越要看曲率。<br>这里最相关的概念是什么？",
   "back": "<b>修正久期</b> · modified duration /ˈmɑdəˌfaɪd dʊˈɹeɪʃən/<br>描述固定现金流债券价格对收益率小幅变化的一阶敏感度。"
  },
  {
   "id": "U29-C-03",
   "lesson": "U29-L03",
   "front": "带赎回权的债券未来现金流会变化，重估时要同步调整行权行为。<br>这里最相关的概念是什么？",
   "back": "<b>有效久期</b> · effective duration /ɪˈfɛktɪv dʊˈɹeɪʃən/<br>分别在曲线小幅上移和下移后重估价格，用双边差分得到敏感度。"
  },
  {
   "id": "U29-C-04",
   "lesson": "U29-L04",
   "front": "二阶近似在久期项上加一半凸性乘利率变化平方，普通无期权固定利率债通常为正。<br>这里最相关的概念是什么？",
   "back": "<b>凸性</b> · convexity /kənˈvɛksəti/<br>描述价格对收益率关系的弯曲程度。"
  },
  {
   "id": "U29-C-05",
   "lesson": "U29-L05",
   "front": "收益率从2%上升到2.25%是25个基点，代入久期公式用0.0025。<br>这里最相关的概念是什么？",
   "back": "<b>基点</b> · basis point /ˈbeɪsəs ˈpɔɪnt/<br>利率差的计量单位，一个基点等于0.01个百分点。"
  },
  {
   "id": "U29-C-06",
   "lesson": "U29-L06",
   "front": "市值100万元、修正久期4，则敏感金额约400元。<br>这里最相关的概念是什么？",
   "back": "<b>基点价值</b> · price value of a basis point /ˈpɹaɪs ˈvælju əv ə ˈbeɪsəs ˈpɔɪnt/<br>利率变动一个基点带来的价格金额变化，常报绝对值。"
  },
  {
   "id": "U29-C-07",
   "lesson": "U29-L07",
   "front": "利率下行时存量债价格可能上涨，但新增现金能获得的收益会减少。<br>这里最相关的概念是什么？",
   "back": "<b>再投资风险</b> · reinvestment risk /ˌɹiɪnˈvɛsmənt ɹɪsk/<br>中途收回的票息和本金只能按未知利率再次投入。"
  },
  {
   "id": "U29-C-08",
   "lesson": "U29-L08",
   "front": "两年后必须支付学费时，持有十年债并不意味着可以等十年再卖。<br>这里最相关的概念是什么？",
   "back": "<b>投资期限</b> · investment horizon /ɪnˈvɛstmənt hɝˈaɪzən/<br>从估值日到计划取用资金的时间。"
  },
  {
   "id": "U29-C-09",
   "lesson": "U29-L09",
   "front": "资产久期减去负债久期乘负债资产比，可近似分析净值在平行移位下的变化。<br>这里最相关的概念是什么？",
   "back": "<b>久期缺口</b> · duration gap /dʊˈɹeɪʃən ˈɡæp/<br>衡量资产和负债对同一利率变化敏感度的错配。"
  },
  {
   "id": "U29-C-10",
   "lesson": "U29-L10",
   "front": "存款集中流出会迫使出售原计划长期持有的债券，使账面浮亏转为实际损失。<br>这里最相关的概念是什么？",
   "back": "<b>流动性风险</b> · liquidity risk /lɪˈkwɪdəti ɹɪsk/<br>需要现金时无法及时取得资金或只能承受大额折价的风险。"
  }
 ],
 "terms": [
  {
   "id": "T-U29-01",
   "kp": "FI-3",
   "lesson": "U29-L01",
   "zh": "麦考利久期",
   "en": "Macaulay duration",
   "ipa": "/məˈkɔli dʊˈɹeɪʃən/",
   "def_zh": "以每笔现金流现值占全价比例作权重的平均收款时间。零息债只有最后一笔偿付，因此该指标等于剩余期限。",
   "def_en": "Present value weighted payment time.",
   "ex": "Macaulay duration measures weighted payment timing."
  },
  {
   "id": "T-U29-02",
   "kp": "FI-3",
   "lesson": "U29-L02",
   "zh": "修正久期",
   "en": "modified duration",
   "ipa": "/ˈmɑdəˌfaɪd dʊˈɹeɪʃən/",
   "def_zh": "描述固定现金流债券价格对收益率小幅变化的一阶敏感度。数值5表示收益率上升0.01时价格约跌5%，幅度越大越要看曲率。",
   "def_en": "First order price sensitivity to yield.",
   "ex": "Modified duration approximates price sensitivity."
  },
  {
   "id": "T-U29-03",
   "kp": "FI-3",
   "lesson": "U29-L03",
   "zh": "有效久期",
   "en": "effective duration",
   "ipa": "/ɪˈfɛktɪv dʊˈɹeɪʃən/",
   "def_zh": "分别在曲线小幅上移和下移后重估价格，用双边差分得到敏感度。带赎回权的债券未来现金流会变化，重估时要同步调整行权行为。",
   "def_en": "Sensitivity allowing cash flow changes.",
   "ex": "Effective duration allows changing cash flows."
  },
  {
   "id": "T-U29-04",
   "kp": "FI-3",
   "lesson": "U29-L04",
   "zh": "凸性",
   "en": "convexity",
   "ipa": "/kənˈvɛksəti/",
   "def_zh": "描述价格对收益率关系的弯曲程度。二阶近似在久期项上加一半凸性乘利率变化平方，普通无期权固定利率债通常为正。",
   "def_en": "Curvature of the price and yield relationship.",
   "ex": "Positive convexity softens a price decline."
  },
  {
   "id": "T-U29-05",
   "kp": "FI-3",
   "lesson": "U29-L05",
   "zh": "基点",
   "en": "basis point",
   "ipa": "/ˈbeɪsəs ˈpɔɪnt/",
   "def_zh": "利率差的计量单位，一个基点等于0.01个百分点。收益率从2%上升到2.25%是25个基点，代入久期公式用0.0025。",
   "def_en": "One hundredth of a percentage point.",
   "ex": "One basis point equals a hundredth of a percentage point."
  },
  {
   "id": "T-U29-06",
   "kp": "FI-3",
   "lesson": "U29-L06",
   "zh": "基点价值",
   "en": "price value of a basis point",
   "ipa": "/ˈpɹaɪs ˈvælju əv ə ˈbeɪsəs ˈpɔɪnt/",
   "def_zh": "利率变动一个基点带来的价格金额变化，常报绝对值。市值100万元、修正久期4，则敏感金额约400元。",
   "def_en": "Price change for a one basis point move.",
   "ex": "Price value of a basis point scales with position size."
  },
  {
   "id": "T-U29-07",
   "kp": "FI-3",
   "lesson": "U29-L07",
   "zh": "再投资风险",
   "en": "reinvestment risk",
   "ipa": "/ˌɹiɪnˈvɛsmənt ɹɪsk/",
   "def_zh": "中途收回的票息和本金只能按未知利率再次投入。利率下行时存量债价格可能上涨，但新增现金能获得的收益会减少。",
   "def_en": "Uncertainty about rates on future receipts.",
   "ex": "Early repayment increases reinvestment risk."
  },
  {
   "id": "T-U29-08",
   "kp": "FI-3",
   "lesson": "U29-L08",
   "zh": "投资期限",
   "en": "investment horizon",
   "ipa": "/ɪnˈvɛstmənt hɝˈaɪzən/",
   "def_zh": "从估值日到计划取用资金的时间。两年后必须支付学费时，持有十年债并不意味着可以等十年再卖。",
   "def_en": "Time until invested funds are needed.",
   "ex": "The investment horizon guides risk measurement."
  },
  {
   "id": "T-U29-09",
   "kp": "FI-3",
   "lesson": "U29-L09",
   "zh": "久期缺口",
   "en": "duration gap",
   "ipa": "/dʊˈɹeɪʃən ˈɡæp/",
   "def_zh": "衡量资产和负债对同一利率变化敏感度的错配。资产久期减去负债久期乘负债资产比，可近似分析净值在平行移位下的变化。",
   "def_en": "Mismatch in asset and liability rate sensitivity.",
   "ex": "A positive duration gap exposes equity to rising rates."
  },
  {
   "id": "T-U29-10",
   "kp": "FI-3",
   "lesson": "U29-L10",
   "zh": "流动性风险",
   "en": "liquidity risk",
   "ipa": "/lɪˈkwɪdəti ɹɪsk/",
   "def_zh": "需要现金时无法及时取得资金或只能承受大额折价的风险。存款集中流出会迫使出售原计划长期持有的债券，使账面浮亏转为实际损失。",
   "def_en": "Risk of costly or delayed access to cash.",
   "ex": "Rapid withdrawals exposed liquidity risk."
  }
 ],
 "cases": {
  "main": "硅谷银行案例中，低违约风险资产仍能形成压力。若储户突然提款，哪种错配尤其重要？<br>以下为教学模拟，按各题独立给定的数据作答。"
 },
 "summary": "<h1>久期与凸性</h1><p>硅谷银行案例中，低违约风险资产仍能形成压力。若储户突然提款，哪种错配尤其重要？</p><div class=\"tip\">长久期资产与可快速流出的负债。</div><p><b>麦考利久期</b>　以每笔现金流现值占全价比例作权重的平均收款时间。</p><p><b>修正久期</b>　描述固定现金流债券价格对收益率小幅变化的一阶敏感度。</p><p><b>有效久期</b>　分别在曲线小幅上移和下移后重估价格，用双边差分得到敏感度。</p><p><b>凸性</b>　描述价格对收益率关系的弯曲程度。</p><p><b>基点</b>　利率差的计量单位，一个基点等于0.01个百分点。</p><p><b>基点价值</b>　利率变动一个基点带来的价格金额变化，常报绝对值。</p><p><b>再投资风险</b>　中途收回的票息和本金只能按未知利率再次投入。</p><p><b>投资期限</b>　从估值日到计划取用资金的时间。</p><p><b>久期缺口</b>　衡量资产和负债对同一利率变化敏感度的错配。</p><p><b>流动性风险</b>　需要现金时无法及时取得资金或只能承受大额折价的风险。</p><p>债券修正久期6，收益率上升50个基点，忽略凸性，价格跌幅约多少？</p><div class=\"formula\">6 × (50) ÷ 100 ≈ 3 %</div><p>组合市值100万元，修正久期4，基点价值约多少元？</p><div class=\"formula\">4 × (100) ≈ 400 元</div><h3>案例复盘 · 教学模拟</h3><p>模拟银行持有市值100亿元、修正久期6的资产，用90亿元短期存款融资，先把存款利率敏感度视为零。</p><p>若利率平行上移1个百分点，资产市值一阶近似减少6亿元，相当于原10亿元经济净值的60%。</p><p>若存款流出20亿元而可用现金只有5亿元，还要在不利时点寻找15亿元资金。会计分类不会创造这笔现金。</p><p>将经济价值冲击与现金缺口分开报告，再加入存款重定价、资产凸性和可质押融资额度。</p>",
 "weekend": {
  "minutes": 90,
  "html": "<h3>★ 久期/凸性计算器；SVB 式利率冲击模拟</h3><p>先用以下模拟数据做两个独立的单元测试，再接入真实材料。公式中 x 代表题目变化的参数，** 表示乘方。</p><p>债券修正久期6，收益率上升50个基点，忽略凸性，价格跌幅约多少？</p><pre>6*x/100</pre><p>6 × (50) ÷ 100 ≈ 3 %</p><details><summary>债券修正久期6，收益率上升75个基点，忽略凸性，价格跌幅约多少？</summary>6 × (75) ÷ 100 ≈ 4.5 %</details><p>组合市值100万元，修正久期4，基点价值约多少元？</p><pre>4*x</pre><p>4 × (100) ≈ 400 元</p><details><summary>组合市值250万元，修正久期4，基点价值约多少元？</summary>4 × (250) ≈ 1000 元</details><h3>研究记录</h3><p>硅谷银行案例中，低违约风险资产仍能形成压力。若储户突然提款，哪种错配尤其重要？</p><p>列出原始数据、观察日期、计量单位和缺失项。改变一个假设，比较结论。将计算与解释分开保存，记录哪条证据会使你改变判断。</p>"
 },
 "sources": [
  [
   "Material Loss Review of Silicon Valley Bank",
   "https://oig.federalreserve.gov/reports/board-material-loss-review-silicon-valley-bank-sep2023.pdf#page=2"
  ]
 ],
 "refs": "链接供案例背景或方法延伸阅读。练习数据均为模拟，未代表实际成交或投资建议。"
};
