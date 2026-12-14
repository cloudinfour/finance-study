(window.FIN = window.FIN || {units:{}}).units.U49 = {
 "id": "U49",
 "title": "另类投资（一）：概览、私募与对冲基金",
 "subtitle": "Alternative Investments Overview · Private Equity & Private Debt · Hedge Funds",
 "tagline": "案例推演与计算练习",
 "opening": "参考美国证监会对家族办公室Archegos的指控。每个交易对手只看到部分合约，如何评估真实集中风险？",
 "points": [
  "AI-1",
  "AI-2",
  "AI-3"
 ],
 "lessons": [
  {
   "id": "U49-L01",
   "title": "另类投资",
   "minutes": 4,
   "html": "<div class=\"def\"><b>alternative investment</b><br>An alternative investment may lack daily prices.</div><div class=\"hook\"><p>参考美国证监会对家族办公室Archegos的指控。每个交易对手只看到部分合约，如何评估真实集中风险？</p></div><p>传统公开股票债券和现金之外的一组资产或策略。</p><p>非上市投资可能估值更新慢、退出受限，观察到的低波动要结合报价频率解释。</p><div class=\"muted small\">所属知识点 · 另类投资概览与费用结构</div>",
   "checks": [
    "U49-CP-01"
   ]
  },
  {
   "id": "U49-L02",
   "title": "有限合伙人",
   "minutes": 4,
   "html": "<div class=\"def\"><b>limited partner</b><br>A limited partner committed capital.</div><p>在合伙安排中按协议承诺出资并享有相应分配的参与者。</p><p>承诺总额未必一次缴足，做现金计划时还需保留未缴承诺。</p><h3>模拟案例 · 阅读数据</h3><p>一个家族办公室自有资金100万元，分别通过三家机构取得与同一股票关联的80万元经济敞口。</p><details class=\"card\"><summary>回忆上一节 · 另类投资</summary><p>传统公开股票债券和现金之外的一组资产或策略。非上市投资可能估值更新慢、退出受限，观察到的低波动要结合报价频率解释。</p></details><div class=\"muted small\">所属知识点 · 另类投资概览与费用结构</div>",
   "checks": [
    "U49-CP-02"
   ]
  },
  {
   "id": "U49-L03",
   "title": "缴款通知",
   "minutes": 4,
   "html": "<div class=\"def\"><b>capital call</b><br>A capital call requires available cash.</div><p>管理人按约定要求投资者在指定日期履行部分出资承诺。</p><p>多只基金同时要求出资而旧项目退出延迟时，组合会面临现金压力。</p><h3>想一想</h3><p>为什么早期私募回报可能先负后正？</p><details class=\"card\"><summary>对照推理过程</summary><p>早期费用与出资先发生，退出收益往往较晚实现，累计表现可能呈J形。对照已分配现金与未退出估值，不能把账面涨幅全部当已兑现回报。</p></details><details class=\"card\"><summary>回忆上一节 · 有限合伙人</summary><p>在合伙安排中按协议承诺出资并享有相应分配的参与者。承诺总额未必一次缴足，做现金计划时还需保留未缴承诺。</p></details><div class=\"muted small\">所属知识点 · 另类投资概览与费用结构</div>",
   "checks": [
    "U49-CP-03"
   ]
  },
  {
   "id": "U49-L04",
   "title": "业绩分成",
   "minutes": 5,
   "html": "<div class=\"def\"><b>carried interest</b><br>Carried interest depends on distribution rules.</div><p>管理人按分配协议取得的部分投资利润。</p><p>计算要先核对返还本金、门槛收益、追赶机制和最终追回条款，不能直接用总资产乘比例。</p><h3>动手算 · 教学模拟</h3><p>本金100万元，利润18万元，硬门槛8万元，仅超出部分按20%分成，无其他条款，管理人分得多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">((18)-8) × 0.2 ≈ 2 万元</div></details><div class=\"muted small\">所属知识点 · 另类投资概览与费用结构</div>",
   "checks": [
    "U49-CP-04"
   ]
  },
  {
   "id": "U49-L05",
   "title": "门槛收益率",
   "minutes": 4,
   "html": "<div class=\"def\"><b>hurdle rate</b><br>The hurdle rate affects incentive fees.</div><p>项目需达到的要求回报或业绩分成生效前的约定回报。</p><p>硬门槛通常仅对超出部分计提，带追赶条款的实际分配路径不同。</p><h3>模拟案例 · 拆解问题</h3><details class=\"card\"><summary>回看前面的推演</summary><p>一个家族办公室自有资金100万元，分别通过三家机构取得与同一股票关联的80万元经济敞口。</p></details><p>每家只观察到80万元，穿透合计却为240万元。若标的下跌20%，忽略融资与非线性影响，权益减少48万元。</p><details class=\"card\"><summary>回忆上一节 · 业绩分成</summary><p>管理人按分配协议取得的部分投资利润。计算要先核对返还本金、门槛收益、追赶机制和最终追回条款，不能直接用总资产乘比例。</p></details><div class=\"muted small\">所属知识点 · 另类投资概览与费用结构</div>",
   "checks": [
    "U49-CP-05"
   ]
  },
  {
   "id": "U49-L06",
   "title": "杠杆收购",
   "minutes": 4,
   "html": "<div class=\"def\"><b>leveraged buyout</b><br>Debt repayment supports a leveraged buyout.</div><p>使用较多债务完成企业控制权收购的交易。</p><p>股东退出收益取决于经营改善、偿债与退出倍数，利息和再融资会放大压力。</p><h3>想一想</h3><p>分成最后还要追回吗？</p><details class=\"card\"><summary>对照推理过程</summary><p>若早期成功项目先分成，后续亏损使管理人累计所得超过协议比例，可能触发返还。按项目算和按基金整体算的时间路径不同。</p></details><details class=\"card\"><summary>回忆上一节 · 门槛收益率</summary><p>项目需达到的要求回报或业绩分成生效前的约定回报。硬门槛通常仅对超出部分计提，带追赶条款的实际分配路径不同。</p></details><div class=\"muted small\">所属知识点 · 私募股权与私募债</div>",
   "checks": [
    "U49-CP-06"
   ]
  },
  {
   "id": "U49-L07",
   "title": "风险投资",
   "minutes": 4,
   "html": "<div class=\"def\"><b>venture capital</b><br>Venture capital funds young firms.</div><p>向高不确定性的早期成长企业提供权益类资本。</p><p>失败率和后续融资稀释都很重要，不能只外推少数成功退出案例。</p><h3>模拟案例 · 验证假设</h3><details class=\"card\"><summary>回看前面的推演</summary><p>一个家族办公室自有资金100万元，分别通过三家机构取得与同一股票关联的80万元经济敞口。</p><p>每家只观察到80万元，穿透合计却为240万元。若标的下跌20%，忽略融资与非线性影响，权益减少48万元。</p></details><p>若同期投资者还承诺向私募基金缴款30万元，两处资金需求不能各自假设可使用全部现金。</p><details class=\"card\"><summary>回忆上一节 · 杠杆收购</summary><p>使用较多债务完成企业控制权收购的交易。股东退出收益取决于经营改善、偿债与退出倍数，利息和再融资会放大压力。</p></details><div class=\"muted small\">所属知识点 · 私募股权与私募债</div>",
   "checks": [
    "U49-CP-07"
   ]
  },
  {
   "id": "U49-L08",
   "title": "私募信贷",
   "minutes": 4,
   "html": "<div class=\"def\"><b>private credit</b><br>Private credit agreements contain negotiated terms.</div><p>通过非公开协商向企业等提供债务资金的安排。</p><p>票面利息高可能包含违约和流动性补偿，需核对担保顺位与财务约束。</p><h3>想一想</h3><p>直投、共同投资和基金如何比较？</p><details class=\"card\"><summary>对照推理过程</summary><p>分别列选择权、尽调资源、费用、信息权和集中度。少付管理费可能意味着自己承担更多筛选工作，先把决策责任写清楚。</p></details><details class=\"card\"><summary>回忆上一节 · 风险投资</summary><p>向高不确定性的早期成长企业提供权益类资本。失败率和后续融资稀释都很重要，不能只外推少数成功退出案例。</p></details><div class=\"muted small\">所属知识点 · 私募股权与私募债</div>",
   "checks": [
    "U49-CP-08"
   ]
  },
  {
   "id": "U49-L09",
   "title": "对冲基金",
   "minutes": 4,
   "html": "<div class=\"def\"><b>hedge fund</b><br>A hedge fund may use borrowed capital.</div><p>运用多空、事件驱动或宏观等策略的集合投资工具，风险取决于实际头寸。</p><p>历史数据库可能遗漏清盘基金并补录优异历史，均会抬高观测业绩。</p><details class=\"card\"><summary>回忆上一节 · 私募信贷</summary><p>通过非公开协商向企业等提供债务资金的安排。票面利息高可能包含违约和流动性补偿，需核对担保顺位与财务约束。</p></details><div class=\"muted small\">所属知识点 · 对冲基金</div>",
   "checks": [
    "U49-CP-09"
   ]
  },
  {
   "id": "U49-L10",
   "title": "总敞口",
   "minutes": 5,
   "html": "<div class=\"def\"><b>gross exposure</b><br>Gross exposure captures both sides.</div><p>把多头与空头经济敞口绝对值相加并可除以净资产。</p><p>多100、空90时净额仅10，总额却为190，错配时两边都可能亏损。</p><h3>模拟案例 · 形成判断</h3><details class=\"card\"><summary>回看前面的推演</summary><p>一个家族办公室自有资金100万元，分别通过三家机构取得与同一股票关联的80万元经济敞口。</p><p>每家只观察到80万元，穿透合计却为240万元。若标的下跌20%，忽略融资与非线性影响，权益减少48万元。</p><p>若同期投资者还承诺向私募基金缴款30万元，两处资金需求不能各自假设可使用全部现金。</p></details><p>建立按最终标的汇总的敞口表，并把未缴承诺、锁定期、业绩费和压力折价纳入另一张现金表。</p><h3>动手算 · 教学模拟</h3><p>基金净资产100万元，多头120万元，空头绝对额80万元，总敞口占净资产多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">120+(80) ≈ 200 %</div></details><div class=\"muted small\">所属知识点 · 对冲基金</div>",
   "checks": [
    "U49-CP-10"
   ]
  }
 ],
 "questions": [
  {
   "id": "U49-CP-01",
   "type": "mc",
   "lesson": "U49-L01",
   "kp": "AI-1",
   "diff": 1,
   "stem": "哪一项最能解释 alternative investment（另类投资）？",
   "options": [
    "传统公开股票债券和现金之外的一组资产或策略",
    "把多头与空头经济敞口绝对值相加并可除以净资产",
    "项目需达到的要求回报或业绩分成生效前的约定回报"
   ],
   "answer": 0,
   "explain": "传统公开股票债券和现金之外的一组资产或策略。非上市投资可能估值更新慢、退出受限，观察到的低波动要结合报价频率解释。",
   "check": true
  },
  {
   "id": "U49-CP-02",
   "type": "mc",
   "lesson": "U49-L02",
   "kp": "AI-1",
   "diff": 1,
   "stem": "哪一项最能解释 limited partner（有限合伙人）？",
   "options": [
    "向高不确定性的早期成长企业提供权益类资本",
    "通过非公开协商向企业等提供债务资金的安排",
    "在合伙安排中按协议承诺出资并享有相应分配的参与者"
   ],
   "answer": 2,
   "explain": "在合伙安排中按协议承诺出资并享有相应分配的参与者。承诺总额未必一次缴足，做现金计划时还需保留未缴承诺。",
   "check": true
  },
  {
   "id": "U49-CP-03",
   "type": "mc",
   "lesson": "U49-L03",
   "kp": "AI-1",
   "diff": 1,
   "stem": "哪一项最能解释 capital call（缴款通知）？",
   "options": [
    "管理人按约定要求投资者在指定日期履行部分出资承诺",
    "在合伙安排中按协议承诺出资并享有相应分配的参与者",
    "管理人按分配协议取得的部分投资利润"
   ],
   "answer": 0,
   "explain": "管理人按约定要求投资者在指定日期履行部分出资承诺。多只基金同时要求出资而旧项目退出延迟时，组合会面临现金压力。",
   "check": true
  },
  {
   "id": "U49-CP-04",
   "type": "mc",
   "lesson": "U49-L04",
   "kp": "AI-1",
   "diff": 1,
   "stem": "哪一项最能解释 carried interest（业绩分成）？",
   "options": [
    "管理人按分配协议取得的部分投资利润",
    "把多头与空头经济敞口绝对值相加并可除以净资产",
    "向高不确定性的早期成长企业提供权益类资本"
   ],
   "answer": 0,
   "explain": "管理人按分配协议取得的部分投资利润。计算要先核对返还本金、门槛收益、追赶机制和最终追回条款，不能直接用总资产乘比例。",
   "check": true
  },
  {
   "id": "U49-CP-05",
   "type": "mc",
   "lesson": "U49-L05",
   "kp": "AI-1",
   "diff": 1,
   "stem": "哪一项最能解释 hurdle rate（门槛收益率）？",
   "options": [
    "传统公开股票债券和现金之外的一组资产或策略",
    "项目需达到的要求回报或业绩分成生效前的约定回报",
    "通过非公开协商向企业等提供债务资金的安排"
   ],
   "answer": 1,
   "explain": "项目需达到的要求回报或业绩分成生效前的约定回报。硬门槛通常仅对超出部分计提，带追赶条款的实际分配路径不同。",
   "check": true
  },
  {
   "id": "U49-CP-06",
   "type": "mc",
   "lesson": "U49-L06",
   "kp": "AI-2",
   "diff": 1,
   "stem": "哪一项最能解释 leveraged buyout（杠杆收购）？",
   "options": [
    "使用较多债务完成企业控制权收购的交易",
    "在合伙安排中按协议承诺出资并享有相应分配的参与者",
    "项目需达到的要求回报或业绩分成生效前的约定回报"
   ],
   "answer": 0,
   "explain": "使用较多债务完成企业控制权收购的交易。股东退出收益取决于经营改善、偿债与退出倍数，利息和再融资会放大压力。",
   "check": true
  },
  {
   "id": "U49-CP-07",
   "type": "mc",
   "lesson": "U49-L07",
   "kp": "AI-2",
   "diff": 1,
   "stem": "哪一项最能解释 venture capital（风险投资）？",
   "options": [
    "运用多空、事件驱动或宏观等策略的集合投资工具，风险取决于实际头寸",
    "管理人按约定要求投资者在指定日期履行部分出资承诺",
    "向高不确定性的早期成长企业提供权益类资本"
   ],
   "answer": 2,
   "explain": "向高不确定性的早期成长企业提供权益类资本。失败率和后续融资稀释都很重要，不能只外推少数成功退出案例。",
   "check": true
  },
  {
   "id": "U49-CP-08",
   "type": "mc",
   "lesson": "U49-L08",
   "kp": "AI-2",
   "diff": 1,
   "stem": "哪一项最能解释 private credit（私募信贷）？",
   "options": [
    "通过非公开协商向企业等提供债务资金的安排",
    "项目需达到的要求回报或业绩分成生效前的约定回报",
    "向高不确定性的早期成长企业提供权益类资本"
   ],
   "answer": 0,
   "explain": "通过非公开协商向企业等提供债务资金的安排。票面利息高可能包含违约和流动性补偿，需核对担保顺位与财务约束。",
   "check": true
  },
  {
   "id": "U49-CP-09",
   "type": "mc",
   "lesson": "U49-L09",
   "kp": "AI-3",
   "diff": 1,
   "stem": "哪一项最能解释 hedge fund（对冲基金）？",
   "options": [
    "向高不确定性的早期成长企业提供权益类资本",
    "运用多空、事件驱动或宏观等策略的集合投资工具，风险取决于实际头寸",
    "通过非公开协商向企业等提供债务资金的安排"
   ],
   "answer": 1,
   "explain": "运用多空、事件驱动或宏观等策略的集合投资工具，风险取决于实际头寸。历史数据库可能遗漏清盘基金并补录优异历史，均会抬高观测业绩。",
   "check": true
  },
  {
   "id": "U49-CP-10",
   "type": "mc",
   "lesson": "U49-L10",
   "kp": "AI-3",
   "diff": 1,
   "stem": "哪一项最能解释 gross exposure（总敞口）？",
   "options": [
    "运用多空、事件驱动或宏观等策略的集合投资工具，风险取决于实际头寸",
    "管理人按约定要求投资者在指定日期履行部分出资承诺",
    "把多头与空头经济敞口绝对值相加并可除以净资产"
   ],
   "answer": 2,
   "explain": "把多头与空头经济敞口绝对值相加并可除以净资产。多100、空90时净额仅10，总额却为190，错配时两边都可能亏损。",
   "check": true
  },
  {
   "id": "U49-MC-01",
   "type": "mc",
   "lesson": "U49-L01",
   "kp": "AI-1",
   "diff": 2,
   "stem": "非上市投资可能估值更新慢、退出受限，观察到的低波动要结合报价频率解释。<br>这段话对应哪个概念？",
   "options": [
    "缴款通知",
    "杠杆收购",
    "另类投资"
   ],
   "answer": 2,
   "explain": "<b>另类投资</b>。非上市投资可能估值更新慢、退出受限，观察到的低波动要结合报价频率解释。<br>另类投资：传统公开股票债券和现金之外的一组资产或策略。<br>缴款通知：管理人按约定要求投资者在指定日期履行部分出资承诺。<br>杠杆收购：使用较多债务完成企业控制权收购的交易。"
  },
  {
   "id": "U49-MC-02",
   "type": "mc",
   "lesson": "U49-L02",
   "kp": "AI-1",
   "diff": 2,
   "stem": "承诺总额未必一次缴足，做现金计划时还需保留未缴承诺。<br>这段话对应哪个概念？",
   "options": [
    "有限合伙人",
    "另类投资",
    "风险投资"
   ],
   "answer": 0,
   "explain": "<b>有限合伙人</b>。承诺总额未必一次缴足，做现金计划时还需保留未缴承诺。<br>另类投资：传统公开股票债券和现金之外的一组资产或策略。<br>有限合伙人：在合伙安排中按协议承诺出资并享有相应分配的参与者。<br>风险投资：向高不确定性的早期成长企业提供权益类资本。"
  },
  {
   "id": "U49-MC-03",
   "type": "mc",
   "lesson": "U49-L03",
   "kp": "AI-1",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>A capital call requires available cash.</i><br>其中的核心术语指什么？",
   "options": [
    "对冲基金",
    "缴款通知",
    "有限合伙人"
   ],
   "answer": 1,
   "explain": "<b>缴款通知</b>。多只基金同时要求出资而旧项目退出延迟时，组合会面临现金压力。<br>有限合伙人：在合伙安排中按协议承诺出资并享有相应分配的参与者。<br>缴款通知：管理人按约定要求投资者在指定日期履行部分出资承诺。<br>对冲基金：运用多空、事件驱动或宏观等策略的集合投资工具，风险取决于实际头寸。"
  },
  {
   "id": "U49-MC-04",
   "type": "mc",
   "lesson": "U49-L04",
   "kp": "AI-1",
   "diff": 2,
   "stem": "计算要先核对返还本金、门槛收益、追赶机制和最终追回条款，不能直接用总资产乘比例。<br>这段话对应哪个概念？",
   "options": [
    "对冲基金",
    "业绩分成",
    "杠杆收购"
   ],
   "answer": 1,
   "explain": "<b>业绩分成</b>。计算要先核对返还本金、门槛收益、追赶机制和最终追回条款，不能直接用总资产乘比例。<br>业绩分成：管理人按分配协议取得的部分投资利润。<br>杠杆收购：使用较多债务完成企业控制权收购的交易。<br>对冲基金：运用多空、事件驱动或宏观等策略的集合投资工具，风险取决于实际头寸。"
  },
  {
   "id": "U49-MC-05",
   "type": "mc",
   "lesson": "U49-L05",
   "kp": "AI-1",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Return threshold for specified compensation.",
   "options": [
    "hurdle rate",
    "hedge fund",
    "venture capital"
   ],
   "answer": 0,
   "explain": "<b>门槛收益率</b>。硬门槛通常仅对超出部分计提，带追赶条款的实际分配路径不同。<br>门槛收益率：项目需达到的要求回报或业绩分成生效前的约定回报。<br>风险投资：向高不确定性的早期成长企业提供权益类资本。<br>对冲基金：运用多空、事件驱动或宏观等策略的集合投资工具，风险取决于实际头寸。"
  },
  {
   "id": "U49-MC-06",
   "type": "mc",
   "lesson": "U49-L06",
   "kp": "AI-2",
   "diff": 2,
   "stem": "股东退出收益取决于经营改善、偿债与退出倍数，利息和再融资会放大压力。<br>这段话对应哪个概念？",
   "options": [
    "对冲基金",
    "杠杆收购",
    "私募信贷"
   ],
   "answer": 1,
   "explain": "<b>杠杆收购</b>。股东退出收益取决于经营改善、偿债与退出倍数，利息和再融资会放大压力。<br>杠杆收购：使用较多债务完成企业控制权收购的交易。<br>私募信贷：通过非公开协商向企业等提供债务资金的安排。<br>对冲基金：运用多空、事件驱动或宏观等策略的集合投资工具，风险取决于实际头寸。"
  },
  {
   "id": "U49-MC-07",
   "type": "mc",
   "lesson": "U49-L07",
   "kp": "AI-2",
   "diff": 2,
   "stem": "失败率和后续融资稀释都很重要，不能只外推少数成功退出案例。<br>这段话对应哪个概念？",
   "options": [
    "风险投资",
    "业绩分成",
    "有限合伙人"
   ],
   "answer": 0,
   "explain": "<b>风险投资</b>。失败率和后续融资稀释都很重要，不能只外推少数成功退出案例。<br>有限合伙人：在合伙安排中按协议承诺出资并享有相应分配的参与者。<br>业绩分成：管理人按分配协议取得的部分投资利润。<br>风险投资：向高不确定性的早期成长企业提供权益类资本。"
  },
  {
   "id": "U49-MC-08",
   "type": "mc",
   "lesson": "U49-L08",
   "kp": "AI-2",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>Private credit agreements contain negotiated terms.</i><br>其中的核心术语指什么？",
   "options": [
    "杠杆收购",
    "另类投资",
    "私募信贷"
   ],
   "answer": 2,
   "explain": "<b>私募信贷</b>。票面利息高可能包含违约和流动性补偿，需核对担保顺位与财务约束。<br>另类投资：传统公开股票债券和现金之外的一组资产或策略。<br>杠杆收购：使用较多债务完成企业控制权收购的交易。<br>私募信贷：通过非公开协商向企业等提供债务资金的安排。"
  },
  {
   "id": "U49-MC-09",
   "type": "mc",
   "lesson": "U49-L09",
   "kp": "AI-3",
   "diff": 2,
   "stem": "历史数据库可能遗漏清盘基金并补录优异历史，均会抬高观测业绩。<br>这段话对应哪个概念？",
   "options": [
    "对冲基金",
    "杠杆收购",
    "总敞口"
   ],
   "answer": 0,
   "explain": "<b>对冲基金</b>。历史数据库可能遗漏清盘基金并补录优异历史，均会抬高观测业绩。<br>杠杆收购：使用较多债务完成企业控制权收购的交易。<br>对冲基金：运用多空、事件驱动或宏观等策略的集合投资工具，风险取决于实际头寸。<br>总敞口：把多头与空头经济敞口绝对值相加并可除以净资产。"
  },
  {
   "id": "U49-MC-10",
   "type": "mc",
   "lesson": "U49-L10",
   "kp": "AI-3",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Sum of absolute long and short exposures.",
   "options": [
    "capital call",
    "gross exposure",
    "hurdle rate"
   ],
   "answer": 1,
   "explain": "<b>总敞口</b>。多100、空90时净额仅10，总额却为190，错配时两边都可能亏损。<br>缴款通知：管理人按约定要求投资者在指定日期履行部分出资承诺。<br>门槛收益率：项目需达到的要求回报或业绩分成生效前的约定回报。<br>总敞口：把多头与空头经济敞口绝对值相加并可除以净资产。"
  },
  {
   "id": "U49-CS-01",
   "type": "mc",
   "lesson": "U49-L10",
   "kp": "AI-3",
   "diff": 3,
   "stem": "对本案例「另类投资（一）：概览、私募与对冲基金」，最合理的判断是什么？",
   "options": [
    "只看净敞口忽略总规模",
    "穿透多家机构汇总同一标的的经济敞口",
    "按经纪商数量判断分散程度"
   ],
   "answer": 1,
   "explain": "穿透多家机构汇总同一标的的经济敞口。传统公开股票债券和现金之外的一组资产或策略。非上市投资可能估值更新慢、退出受限，观察到的低波动要结合报价频率解释。",
   "caseId": "main"
  },
  {
   "id": "U49-CS-02",
   "type": "mc",
   "lesson": "U49-L04",
   "kp": "AI-1",
   "diff": 2,
   "stem": "本金100万元，利润18万元，硬门槛8万元，仅超出部分按20%分成，无其他条款，管理人分得多少？",
   "options": [
    "1.6万元",
    "2.4万元",
    "2万元"
   ],
   "answer": 2,
   "explain": "((18)-8) × 0.2 ≈ 2 万元",
   "caseId": "main"
  },
  {
   "id": "U49-NUM-01",
   "kp": "AI-1",
   "type": "num",
   "lesson": "U49-L04",
   "stem": "本金100万元，利润28万元，硬门槛8万元，仅超出部分按20%分成，无其他条款，管理人分得多少？ 输入数值，保留两位小数。",
   "answer": 4.0,
   "tol": 0.00501,
   "unit": "万元",
   "explain": "((28)-8) × 0.2 ≈ 4 万元",
   "diff": 2
  },
  {
   "id": "U49-CS-03",
   "type": "mc",
   "lesson": "U49-L10",
   "kp": "AI-3",
   "diff": 2,
   "stem": "基金净资产100万元，多头120万元，空头绝对额80万元，总敞口占净资产多少？",
   "options": [
    "160%",
    "240%",
    "200%"
   ],
   "answer": 2,
   "explain": "120+(80) ≈ 200 %",
   "caseId": "main"
  },
  {
   "id": "U49-NUM-02",
   "kp": "AI-3",
   "type": "num",
   "lesson": "U49-L10",
   "stem": "基金净资产100万元，多头120万元，空头绝对额95万元，总敞口占净资产多少？ 输入数值，保留两位小数。",
   "answer": 215.0,
   "tol": 0.00501,
   "unit": "%",
   "explain": "120+(95) ≈ 215 %",
   "diff": 2
  },
  {
   "id": "U49-OPEN-01",
   "type": "open",
   "kp": "AI-3",
   "lesson": "U49-L10",
   "diff": 3,
   "stem": "参考美国证监会对家族办公室Archegos的指控。每个交易对手只看到部分合约，如何评估真实集中风险？请用两条证据回应「按经纪商数量判断分散程度」，并指出还需要哪些数据。",
   "reference": "穿透多家机构汇总同一标的的经济敞口。<br>一个家族办公室自有资金100万元，分别通过三家机构取得与同一股票关联的80万元经济敞口。<br>每家只观察到80万元，穿透合计却为240万元。若标的下跌20%，忽略融资与非线性影响，权益减少48万元。<br>若同期投资者还承诺向私募基金缴款30万元，两处资金需求不能各自假设可使用全部现金。<br>建立按最终标的汇总的敞口表，并把未缴承诺、锁定期、业绩费和压力折价纳入另一张现金表。<br>可交付成果：PE 的 J 曲线与 IRR/MOIC 计算；对冲基金收益偏差修正"
  }
 ],
 "cards": [
  {
   "id": "U49-C-01",
   "lesson": "U49-L01",
   "front": "非上市投资可能估值更新慢、退出受限，观察到的低波动要结合报价频率解释。<br>这里最相关的概念是什么？",
   "back": "<b>另类投资</b> · alternative investment /ɔlˈtɝnətɪv ɪnˈvɛstmənt/<br>传统公开股票债券和现金之外的一组资产或策略。"
  },
  {
   "id": "U49-C-02",
   "lesson": "U49-L02",
   "front": "承诺总额未必一次缴足，做现金计划时还需保留未缴承诺。<br>这里最相关的概念是什么？",
   "back": "<b>有限合伙人</b> · limited partner /ˈlɪmətəd ˈpɑɹtnɝ/<br>在合伙安排中按协议承诺出资并享有相应分配的参与者。"
  },
  {
   "id": "U49-C-03",
   "lesson": "U49-L03",
   "front": "多只基金同时要求出资而旧项目退出延迟时，组合会面临现金压力。<br>这里最相关的概念是什么？",
   "back": "<b>缴款通知</b> · capital call /ˈkæpətəl ˈkɔl/<br>管理人按约定要求投资者在指定日期履行部分出资承诺。"
  },
  {
   "id": "U49-C-04",
   "lesson": "U49-L04",
   "front": "计算要先核对返还本金、门槛收益、追赶机制和最终追回条款，不能直接用总资产乘比例。<br>这里最相关的概念是什么？",
   "back": "<b>业绩分成</b> · carried interest /ˈkæɹid ˈɪntɹəst/<br>管理人按分配协议取得的部分投资利润。"
  },
  {
   "id": "U49-C-05",
   "lesson": "U49-L05",
   "front": "硬门槛通常仅对超出部分计提，带追赶条款的实际分配路径不同。<br>这里最相关的概念是什么？",
   "back": "<b>门槛收益率</b> · hurdle rate /ˈhɝdəl ˈɹeɪt/<br>项目需达到的要求回报或业绩分成生效前的约定回报。"
  },
  {
   "id": "U49-C-06",
   "lesson": "U49-L06",
   "front": "股东退出收益取决于经营改善、偿债与退出倍数，利息和再融资会放大压力。<br>这里最相关的概念是什么？",
   "back": "<b>杠杆收购</b> · leveraged buyout /ˈlɛvɝɪdʒd ˈbaɪˌaʊt/<br>使用较多债务完成企业控制权收购的交易。"
  },
  {
   "id": "U49-C-07",
   "lesson": "U49-L07",
   "front": "失败率和后续融资稀释都很重要，不能只外推少数成功退出案例。<br>这里最相关的概念是什么？",
   "back": "<b>风险投资</b> · venture capital /ˈvɛntʃɝ ˈkæpətəl/<br>向高不确定性的早期成长企业提供权益类资本。"
  },
  {
   "id": "U49-C-08",
   "lesson": "U49-L08",
   "front": "票面利息高可能包含违约和流动性补偿，需核对担保顺位与财务约束。<br>这里最相关的概念是什么？",
   "back": "<b>私募信贷</b> · private credit /ˈpɹaɪvət ˈkɹɛdət/<br>通过非公开协商向企业等提供债务资金的安排。"
  },
  {
   "id": "U49-C-09",
   "lesson": "U49-L09",
   "front": "历史数据库可能遗漏清盘基金并补录优异历史，均会抬高观测业绩。<br>这里最相关的概念是什么？",
   "back": "<b>对冲基金</b> · hedge fund /ˈhɛdʒ fʌnd/<br>运用多空、事件驱动或宏观等策略的集合投资工具，风险取决于实际头寸。"
  },
  {
   "id": "U49-C-10",
   "lesson": "U49-L10",
   "front": "多100、空90时净额仅10，总额却为190，错配时两边都可能亏损。<br>这里最相关的概念是什么？",
   "back": "<b>总敞口</b> · gross exposure /ˈɡɹoʊs ɪkˈspoʊʒɝ/<br>把多头与空头经济敞口绝对值相加并可除以净资产。"
  }
 ],
 "terms": [
  {
   "id": "T-U49-01",
   "kp": "AI-1",
   "lesson": "U49-L01",
   "zh": "另类投资",
   "en": "alternative investment",
   "ipa": "/ɔlˈtɝnətɪv ɪnˈvɛstmənt/",
   "def_zh": "传统公开股票债券和现金之外的一组资产或策略。非上市投资可能估值更新慢、退出受限，观察到的低波动要结合报价频率解释。",
   "def_en": "Exposure beyond conventional public securities.",
   "ex": "An alternative investment may lack daily prices."
  },
  {
   "id": "T-U49-02",
   "kp": "AI-1",
   "lesson": "U49-L02",
   "zh": "有限合伙人",
   "en": "limited partner",
   "ipa": "/ˈlɪmətəd ˈpɑɹtnɝ/",
   "def_zh": "在合伙安排中按协议承诺出资并享有相应分配的参与者。承诺总额未必一次缴足，做现金计划时还需保留未缴承诺。",
   "def_en": "Investor with a contractually limited partnership role.",
   "ex": "A limited partner committed capital."
  },
  {
   "id": "T-U49-03",
   "kp": "AI-1",
   "lesson": "U49-L03",
   "zh": "缴款通知",
   "en": "capital call",
   "ipa": "/ˈkæpətəl ˈkɔl/",
   "def_zh": "管理人按约定要求投资者在指定日期履行部分出资承诺。多只基金同时要求出资而旧项目退出延迟时，组合会面临现金压力。",
   "def_en": "Request for committed capital.",
   "ex": "A capital call requires available cash."
  },
  {
   "id": "T-U49-04",
   "kp": "AI-1",
   "lesson": "U49-L04",
   "zh": "业绩分成",
   "en": "carried interest",
   "ipa": "/ˈkæɹid ˈɪntɹəst/",
   "def_zh": "管理人按分配协议取得的部分投资利润。计算要先核对返还本金、门槛收益、追赶机制和最终追回条款，不能直接用总资产乘比例。",
   "def_en": "Manager entitlement to a share of profits.",
   "ex": "Carried interest depends on distribution rules."
  },
  {
   "id": "T-U49-05",
   "kp": "AI-1",
   "lesson": "U49-L05",
   "zh": "门槛收益率",
   "en": "hurdle rate",
   "ipa": "/ˈhɝdəl ˈɹeɪt/",
   "def_zh": "项目需达到的要求回报或业绩分成生效前的约定回报。硬门槛通常仅对超出部分计提，带追赶条款的实际分配路径不同。",
   "def_en": "Return threshold for specified compensation.",
   "ex": "The hurdle rate affects incentive fees."
  },
  {
   "id": "T-U49-06",
   "kp": "AI-2",
   "lesson": "U49-L06",
   "zh": "杠杆收购",
   "en": "leveraged buyout",
   "ipa": "/ˈlɛvɝɪdʒd ˈbaɪˌaʊt/",
   "def_zh": "使用较多债务完成企业控制权收购的交易。股东退出收益取决于经营改善、偿债与退出倍数，利息和再融资会放大压力。",
   "def_en": "Debt financed acquisition of control.",
   "ex": "Debt repayment supports a leveraged buyout."
  },
  {
   "id": "T-U49-07",
   "kp": "AI-2",
   "lesson": "U49-L07",
   "zh": "风险投资",
   "en": "venture capital",
   "ipa": "/ˈvɛntʃɝ ˈkæpətəl/",
   "def_zh": "向高不确定性的早期成长企业提供权益类资本。失败率和后续融资稀释都很重要，不能只外推少数成功退出案例。",
   "def_en": "Equity financing for young growth businesses.",
   "ex": "Venture capital funds young firms."
  },
  {
   "id": "T-U49-08",
   "kp": "AI-2",
   "lesson": "U49-L08",
   "zh": "私募信贷",
   "en": "private credit",
   "ipa": "/ˈpɹaɪvət ˈkɹɛdət/",
   "def_zh": "通过非公开协商向企业等提供债务资金的安排。票面利息高可能包含违约和流动性补偿，需核对担保顺位与财务约束。",
   "def_en": "Privately negotiated lending.",
   "ex": "Private credit agreements contain negotiated terms."
  },
  {
   "id": "T-U49-09",
   "kp": "AI-3",
   "lesson": "U49-L09",
   "zh": "对冲基金",
   "en": "hedge fund",
   "ipa": "/ˈhɛdʒ fʌnd/",
   "def_zh": "运用多空、事件驱动或宏观等策略的集合投资工具，风险取决于实际头寸。历史数据库可能遗漏清盘基金并补录优异历史，均会抬高观测业绩。",
   "def_en": "Pooled vehicle using flexible investment strategies.",
   "ex": "A hedge fund may use borrowed capital."
  },
  {
   "id": "T-U49-10",
   "kp": "AI-3",
   "lesson": "U49-L10",
   "zh": "总敞口",
   "en": "gross exposure",
   "ipa": "/ˈɡɹoʊs ɪkˈspoʊʒɝ/",
   "def_zh": "把多头与空头经济敞口绝对值相加并可除以净资产。多100、空90时净额仅10，总额却为190，错配时两边都可能亏损。",
   "def_en": "Sum of absolute long and short exposures.",
   "ex": "Gross exposure captures both sides."
  }
 ],
 "cases": {
  "main": "参考美国证监会对家族办公室Archegos的指控。每个交易对手只看到部分合约，如何评估真实集中风险？<br>以下为教学模拟，按各题独立给定的数据作答。"
 },
 "summary": "<h1>另类投资（一）：概览、私募与对冲基金</h1><p>参考美国证监会对家族办公室Archegos的指控。每个交易对手只看到部分合约，如何评估真实集中风险？</p><div class=\"tip\">穿透多家机构汇总同一标的的经济敞口。</div><p><b>另类投资</b>　传统公开股票债券和现金之外的一组资产或策略。</p><p><b>有限合伙人</b>　在合伙安排中按协议承诺出资并享有相应分配的参与者。</p><p><b>缴款通知</b>　管理人按约定要求投资者在指定日期履行部分出资承诺。</p><p><b>业绩分成</b>　管理人按分配协议取得的部分投资利润。</p><p><b>门槛收益率</b>　项目需达到的要求回报或业绩分成生效前的约定回报。</p><p><b>杠杆收购</b>　使用较多债务完成企业控制权收购的交易。</p><p><b>风险投资</b>　向高不确定性的早期成长企业提供权益类资本。</p><p><b>私募信贷</b>　通过非公开协商向企业等提供债务资金的安排。</p><p><b>对冲基金</b>　运用多空、事件驱动或宏观等策略的集合投资工具，风险取决于实际头寸。</p><p><b>总敞口</b>　把多头与空头经济敞口绝对值相加并可除以净资产。</p><p>本金100万元，利润18万元，硬门槛8万元，仅超出部分按20%分成，无其他条款，管理人分得多少？</p><div class=\"formula\">((18)-8) × 0.2 ≈ 2 万元</div><p>基金净资产100万元，多头120万元，空头绝对额80万元，总敞口占净资产多少？</p><div class=\"formula\">120+(80) ≈ 200 %</div><h3>案例复盘 · 教学模拟</h3><p>一个家族办公室自有资金100万元，分别通过三家机构取得与同一股票关联的80万元经济敞口。</p><p>每家只观察到80万元，穿透合计却为240万元。若标的下跌20%，忽略融资与非线性影响，权益减少48万元。</p><p>若同期投资者还承诺向私募基金缴款30万元，两处资金需求不能各自假设可使用全部现金。</p><p>建立按最终标的汇总的敞口表，并把未缴承诺、锁定期、业绩费和压力折价纳入另一张现金表。</p>",
 "weekend": {
  "minutes": 90,
  "html": "<h3>PE 的 J 曲线与 IRR/MOIC 计算；对冲基金收益偏差修正</h3><p>先用以下模拟数据做两个独立的单元测试，再接入真实材料。公式中 x 代表题目变化的参数，** 表示乘方。</p><p>本金100万元，利润18万元，硬门槛8万元，仅超出部分按20%分成，无其他条款，管理人分得多少？</p><pre>(x-8)*0.2</pre><p>((18)-8) × 0.2 ≈ 2 万元</p><details><summary>本金100万元，利润28万元，硬门槛8万元，仅超出部分按20%分成，无其他条款，管理人分得多少？</summary>((28)-8) × 0.2 ≈ 4 万元</details><p>基金净资产100万元，多头120万元，空头绝对额80万元，总敞口占净资产多少？</p><pre>120+x</pre><p>120+(80) ≈ 200 %</p><details><summary>基金净资产100万元，多头120万元，空头绝对额95万元，总敞口占净资产多少？</summary>120+(95) ≈ 215 %</details><h3>研究记录</h3><p>参考美国证监会对家族办公室Archegos的指控。每个交易对手只看到部分合约，如何评估真实集中风险？</p><p>列出原始数据、观察日期、计量单位和缺失项。改变一个假设，比较结论。将计算与解释分开保存，记录哪条证据会使你改变判断。</p>"
 },
 "sources": [
  [
   "SEC · Archegos",
   "https://www.sec.gov/newsroom/press-releases/2022-70"
  ]
 ],
 "refs": "链接供案例背景或方法延伸阅读。练习数据均为模拟，未代表实际成交或投资建议。"
};
