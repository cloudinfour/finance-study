(window.FIN = window.FIN || {units:{}}).units.U33 = {
 "id": "U33",
 "title": "实战读年报 + 实验二启动",
 "subtitle": "Case: Reading an A-share Annual Report · Experiment 2: Paper Portfolio",
 "tagline": "案例推演与计算练习",
 "opening": "读贵州茅台2023年年报，想把它放进模拟组合。怎样写一份以后可以证伪的公司画像？",
 "points": [
  "FSA-16",
  "EX-2"
 ],
 "lessons": [
  {
   "id": "U33-L01",
   "title": "原始文件",
   "minutes": 4,
   "html": "<div class=\"def\"><b>source document</b><br>The source document contains the original table.</div><div class=\"hook\"><p>读贵州茅台2023年年报，想把它放进模拟组合。怎样写一份以后可以证伪的公司画像？</p></div><p>直接披露经营或财务事实的材料。</p><p>下载交易所公告后保留公司代码、发布日期、版本和页码，避免引用二手截图遗漏单位。</p><div class=\"muted small\">所属知识点 · 实战：读一份A股年报</div>",
   "checks": [
    "U33-CP-01"
   ]
  },
  {
   "id": "U33-L02",
   "title": "业务结构",
   "minutes": 4,
   "html": "<div class=\"def\"><b>business mix</b><br>A changing business mix raised average prices.</div><p>各产品、渠道或地区对收入利润的贡献构成。</p><p>若高价产品占比提高，综合单价可能上升，即便单个产品从未提价。</p><h3>模拟案例 · 阅读数据</h3><p>从年报抄录两年分产品销售量、收入和经营现金流。下面用模拟数据练习，先把金额统一为万元。</p><details class=\"card\"><summary>回忆上一节 · 原始文件</summary><p>直接披露经营或财务事实的材料。下载交易所公告后保留公司代码、发布日期、版本和页码，避免引用二手截图遗漏单位。</p></details><div class=\"muted small\">所属知识点 · 实战：读一份A股年报</div>",
   "checks": [
    "U33-CP-02"
   ]
  },
  {
   "id": "U33-L03",
   "title": "销售量",
   "minutes": 4,
   "html": "<div class=\"def\"><b>sales volume</b><br>Sales volume differs from production.</div><p>实际售出并符合统计口径的产品数量。</p><p>酒企报告中的生产量与售出量分属不同环节，不能直接用产量乘零售价推导收入。</p><h3>想一想</h3><p>年报摘录表至少要哪些列？</p><details class=\"card\"><summary>对照推理过程</summary><p>记录指标、公司、年度、合并范围、单位、原始值、来源页码、调整口径及核查人。将亿元和万元混用会产生一万倍误差。</p></details><details class=\"card\"><summary>回忆上一节 · 业务结构</summary><p>各产品、渠道或地区对收入利润的贡献构成。若高价产品占比提高，综合单价可能上升，即便单个产品从未提价。</p></details><div class=\"muted small\">所属知识点 · 实战：读一份A股年报</div>",
   "checks": [
    "U33-CP-03"
   ]
  },
  {
   "id": "U33-L04",
   "title": "平均售价",
   "minutes": 5,
   "html": "<div class=\"def\"><b>average selling price</b><br>Product mix affected the average selling price.</div><p>同一范围收入除以对应销量，得到每单位实现收入。</p><p>换算吨和千克时要同步检查收入单位、税费和产品范围。</p><h3>动手算 · 教学模拟</h3><p>同一产品收入360万元，销量2万件，平均每件售价多少元？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">(360) ÷ 2 ≈ 180 元</div></details><div class=\"muted small\">所属知识点 · 实战：读一份A股年报</div>",
   "checks": [
    "U33-CP-04"
   ]
  },
  {
   "id": "U33-L05",
   "title": "勾稽核对",
   "minutes": 5,
   "html": "<div class=\"def\"><b>reconciliation</b><br>The reconciliation revealed a missing adjustment.</div><p>用不同表格或路径验证同一数字能否衔接。</p><p>核对期初现金加三类现金净流量及汇率影响后，应能解释期末同口径现金。</p><h3>模拟案例 · 拆解问题</h3><details class=\"card\"><summary>回看前面的推演</summary><p>从年报抄录两年分产品销售量、收入和经营现金流。下面用模拟数据练习，先把金额统一为万元。</p></details><p>上年销量100、单价10，本年销量105、单价11，收入由1000增至1155。增长15.5%包含0.5个百分点交叉项。</p><h3>动手算 · 教学模拟</h3><p>月初组合100万元无出入金，月末105万元，基准涨3%，超额收益多少个百分点？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">(105)-103 ≈ 2 个百分点</div></details><div class=\"muted small\">所属知识点 · 实战：读一份A股年报</div>",
   "checks": [
    "U33-CP-05"
   ]
  },
  {
   "id": "U33-L06",
   "title": "模拟组合",
   "minutes": 4,
   "html": "<div class=\"def\"><b>paper portfolio</b><br>The paper portfolio records hypothetical trades.</div><p>按预先规定的价格和成交条件记账、没有真实资金交割的组合。</p><p>公告收盘后发布时，应使用之后可获得的价格并模拟费用。</p><h3>想一想</h3><p>如何把描述变成可验证论点？</p><details class=\"card\"><summary>对照推理过程</summary><p>把渠道改善改写为未来两个报告期的回款天数缩短且经销库存不升。若仅靠延长经销商信用推动收入，应提前写明何时撤回假设。</p></details><details class=\"card\"><summary>回忆上一节 · 勾稽核对</summary><p>用不同表格或路径验证同一数字能否衔接。核对期初现金加三类现金净流量及汇率影响后，应能解释期末同口径现金。</p></details><div class=\"muted small\">所属知识点 · 实验二：模拟组合</div>",
   "checks": [
    "U33-CP-06"
   ]
  },
  {
   "id": "U33-L07",
   "title": "投资论点",
   "minutes": 4,
   "html": "<div class=\"def\"><b>investment thesis</b><br>The investment thesis depends on repeat demand.</div><p>对价值来源及市场预期可能错在哪里的可检验说明。</p><p>把渠道改善写成回款天数缩短等可观察条件，方便半年后复核。</p><h3>模拟案例 · 验证假设</h3><details class=\"card\"><summary>回看前面的推演</summary><p>从年报抄录两年分产品销售量、收入和经营现金流。下面用模拟数据练习，先把金额统一为万元。</p><p>上年销量100、单价10，本年销量105、单价11，收入由1000增至1155。增长15.5%包含0.5个百分点交叉项。</p></details><p>若经营现金只由200增至205，需解释回款、预收、库存与税费变化，不能只写销售强劲。</p><details class=\"card\"><summary>回忆上一节 · 模拟组合</summary><p>按预先规定的价格和成交条件记账、没有真实资金交割的组合。公告收盘后发布时，应使用之后可获得的价格并模拟费用。</p></details><div class=\"muted small\">所属知识点 · 实验二：模拟组合</div>",
   "checks": [
    "U33-CP-07"
   ]
  },
  {
   "id": "U33-L08",
   "title": "催化因素",
   "minutes": 4,
   "html": "<div class=\"def\"><b>catalyst</b><br>A product launch may become a catalyst.</div><p>可能促使经营变化或市场重新评估价值的事件。</p><p>新产线投产不等于利润兑现，还要记录利用率和订单验证时间。</p><h3>想一想</h3><p>模拟组合每月交什么？</p><details class=\"card\"><summary>对照推理过程</summary><p>保存期初持仓、模拟成交、费用、期末估值、同口径基准和决策日志。用一段话解释最大偏差，并区分数据错误、执行问题与判断失误。</p></details><details class=\"card\"><summary>回忆上一节 · 投资论点</summary><p>对价值来源及市场预期可能错在哪里的可检验说明。把渠道改善写成回款天数缩短等可观察条件，方便半年后复核。</p></details><div class=\"muted small\">所属知识点 · 实验二：模拟组合</div>",
   "checks": [
    "U33-CP-08"
   ]
  },
  {
   "id": "U33-L09",
   "title": "比较基准",
   "minutes": 4,
   "html": "<div class=\"def\"><b>benchmark</b><br>The benchmark includes reinvested income.</div><p>事前选定用于衡量表现的可比策略或指数。</p><p>模拟股债组合若只对比股票价格指数，会混入资产结构和分红口径差异。</p><details class=\"card\"><summary>回忆上一节 · 催化因素</summary><p>可能促使经营变化或市场重新评估价值的事件。新产线投产不等于利润兑现，还要记录利用率和订单验证时间。</p></details><div class=\"muted small\">所属知识点 · 实验二：模拟组合</div>",
   "checks": [
    "U33-CP-09"
   ]
  },
  {
   "id": "U33-L10",
   "title": "决策日志",
   "minutes": 5,
   "html": "<div class=\"def\"><b>decision journal</b><br>A decision journal preserves original assumptions.</div><p>在行动前保存观点、估值、风险、情绪和失效条件的记录。</p><p>每月保留旧版再写实际结果，区分判断正确与偶然赚钱。</p><h3>模拟案例 · 形成判断</h3><details class=\"card\"><summary>回看前面的推演</summary><p>从年报抄录两年分产品销售量、收入和经营现金流。下面用模拟数据练习，先把金额统一为万元。</p><p>上年销量100、单价10，本年销量105、单价11，收入由1000增至1155。增长15.5%包含0.5个百分点交叉项。</p><p>若经营现金只由200增至205，需解释回款、预收、库存与税费变化，不能只写销售强劲。</p></details><p>创建只用虚拟资金的月度账本，写明基准、约束、买入假设和证伪条件。每月保存一份当时版本，半年后再判断流程是否稳定。</p><h3>回到开场问题</h3><p>读贵州茅台2023年年报，想把它放进模拟组合。怎样写一份以后可以证伪的公司画像？</p><div class=\"tip\">给每项判断注明原始页码、时间和反证条件。</div><p>复盘时排除两种误读：① 只复制管理层的乐观展望；② 先看涨跌再补写买入理由。用本节笔记记录你的判断依据。</p><div class=\"muted small\">所属知识点 · 实验二：模拟组合</div>",
   "checks": [
    "U33-CP-10"
   ]
  }
 ],
 "questions": [
  {
   "id": "U33-CP-01",
   "type": "mc",
   "lesson": "U33-L01",
   "kp": "FSA-16",
   "diff": 1,
   "stem": "哪一项最能解释 source document（原始文件）？",
   "options": [
    "直接披露经营或财务事实的材料",
    "事前选定用于衡量表现的可比策略或指数",
    "在行动前保存观点、估值、风险、情绪和失效条件的记录"
   ],
   "answer": 0,
   "explain": "直接披露经营或财务事实的材料。下载交易所公告后保留公司代码、发布日期、版本和页码，避免引用二手截图遗漏单位。",
   "check": true
  },
  {
   "id": "U33-CP-02",
   "type": "mc",
   "lesson": "U33-L02",
   "kp": "FSA-16",
   "diff": 1,
   "stem": "哪一项最能解释 business mix（业务结构）？",
   "options": [
    "各产品、渠道或地区对收入利润的贡献构成",
    "按预先规定的价格和成交条件记账、没有真实资金交割的组合",
    "实际售出并符合统计口径的产品数量"
   ],
   "answer": 0,
   "explain": "各产品、渠道或地区对收入利润的贡献构成。若高价产品占比提高，综合单价可能上升，即便单个产品从未提价。",
   "check": true
  },
  {
   "id": "U33-CP-03",
   "type": "mc",
   "lesson": "U33-L03",
   "kp": "FSA-16",
   "diff": 1,
   "stem": "哪一项最能解释 sales volume（销售量）？",
   "options": [
    "事前选定用于衡量表现的可比策略或指数",
    "在行动前保存观点、估值、风险、情绪和失效条件的记录",
    "实际售出并符合统计口径的产品数量"
   ],
   "answer": 2,
   "explain": "实际售出并符合统计口径的产品数量。酒企报告中的生产量与售出量分属不同环节，不能直接用产量乘零售价推导收入。",
   "check": true
  },
  {
   "id": "U33-CP-04",
   "type": "mc",
   "lesson": "U33-L04",
   "kp": "FSA-16",
   "diff": 1,
   "stem": "哪一项最能解释 average selling price（平均售价）？",
   "options": [
    "按预先规定的价格和成交条件记账、没有真实资金交割的组合",
    "同一范围收入除以对应销量，得到每单位实现收入",
    "对价值来源及市场预期可能错在哪里的可检验说明"
   ],
   "answer": 1,
   "explain": "同一范围收入除以对应销量，得到每单位实现收入。换算吨和千克时要同步检查收入单位、税费和产品范围。",
   "check": true
  },
  {
   "id": "U33-CP-05",
   "type": "mc",
   "lesson": "U33-L05",
   "kp": "FSA-16",
   "diff": 1,
   "stem": "哪一项最能解释 reconciliation（勾稽核对）？",
   "options": [
    "用不同表格或路径验证同一数字能否衔接",
    "直接披露经营或财务事实的材料",
    "各产品、渠道或地区对收入利润的贡献构成"
   ],
   "answer": 0,
   "explain": "用不同表格或路径验证同一数字能否衔接。核对期初现金加三类现金净流量及汇率影响后，应能解释期末同口径现金。",
   "check": true
  },
  {
   "id": "U33-CP-06",
   "type": "mc",
   "lesson": "U33-L06",
   "kp": "EX-2",
   "diff": 1,
   "stem": "哪一项最能解释 paper portfolio（模拟组合）？",
   "options": [
    "按预先规定的价格和成交条件记账、没有真实资金交割的组合",
    "同一范围收入除以对应销量，得到每单位实现收入",
    "各产品、渠道或地区对收入利润的贡献构成"
   ],
   "answer": 0,
   "explain": "按预先规定的价格和成交条件记账、没有真实资金交割的组合。公告收盘后发布时，应使用之后可获得的价格并模拟费用。",
   "check": true
  },
  {
   "id": "U33-CP-07",
   "type": "mc",
   "lesson": "U33-L07",
   "kp": "EX-2",
   "diff": 1,
   "stem": "哪一项最能解释 investment thesis（投资论点）？",
   "options": [
    "按预先规定的价格和成交条件记账、没有真实资金交割的组合",
    "各产品、渠道或地区对收入利润的贡献构成",
    "对价值来源及市场预期可能错在哪里的可检验说明"
   ],
   "answer": 2,
   "explain": "对价值来源及市场预期可能错在哪里的可检验说明。把渠道改善写成回款天数缩短等可观察条件，方便半年后复核。",
   "check": true
  },
  {
   "id": "U33-CP-08",
   "type": "mc",
   "lesson": "U33-L08",
   "kp": "EX-2",
   "diff": 1,
   "stem": "哪一项最能解释 catalyst（催化因素）？",
   "options": [
    "可能促使经营变化或市场重新评估价值的事件",
    "直接披露经营或财务事实的材料",
    "按预先规定的价格和成交条件记账、没有真实资金交割的组合"
   ],
   "answer": 0,
   "explain": "可能促使经营变化或市场重新评估价值的事件。新产线投产不等于利润兑现，还要记录利用率和订单验证时间。",
   "check": true
  },
  {
   "id": "U33-CP-09",
   "type": "mc",
   "lesson": "U33-L09",
   "kp": "EX-2",
   "diff": 1,
   "stem": "哪一项最能解释 benchmark（比较基准）？",
   "options": [
    "对价值来源及市场预期可能错在哪里的可检验说明",
    "事前选定用于衡量表现的可比策略或指数",
    "在行动前保存观点、估值、风险、情绪和失效条件的记录"
   ],
   "answer": 1,
   "explain": "事前选定用于衡量表现的可比策略或指数。模拟股债组合若只对比股票价格指数，会混入资产结构和分红口径差异。",
   "check": true
  },
  {
   "id": "U33-CP-10",
   "type": "mc",
   "lesson": "U33-L10",
   "kp": "EX-2",
   "diff": 1,
   "stem": "哪一项最能解释 decision journal（决策日志）？",
   "options": [
    "直接披露经营或财务事实的材料",
    "在行动前保存观点、估值、风险、情绪和失效条件的记录",
    "各产品、渠道或地区对收入利润的贡献构成"
   ],
   "answer": 1,
   "explain": "在行动前保存观点、估值、风险、情绪和失效条件的记录。每月保留旧版再写实际结果，区分判断正确与偶然赚钱。",
   "check": true
  },
  {
   "id": "U33-MC-01",
   "type": "mc",
   "lesson": "U33-L01",
   "kp": "FSA-16",
   "diff": 2,
   "stem": "下载交易所公告后保留公司代码、发布日期、版本和页码，避免引用二手截图遗漏单位。<br>这段话对应哪个概念？",
   "options": [
    "原始文件",
    "销售量",
    "平均售价"
   ],
   "answer": 0,
   "explain": "<b>原始文件</b>。下载交易所公告后保留公司代码、发布日期、版本和页码，避免引用二手截图遗漏单位。<br>原始文件：直接披露经营或财务事实的材料。<br>销售量：实际售出并符合统计口径的产品数量。<br>平均售价：同一范围收入除以对应销量，得到每单位实现收入。"
  },
  {
   "id": "U33-MC-02",
   "type": "mc",
   "lesson": "U33-L02",
   "kp": "FSA-16",
   "diff": 2,
   "stem": "若高价产品占比提高，综合单价可能上升，即便单个产品从未提价。<br>这段话对应哪个概念？",
   "options": [
    "原始文件",
    "投资论点",
    "业务结构"
   ],
   "answer": 2,
   "explain": "<b>业务结构</b>。若高价产品占比提高，综合单价可能上升，即便单个产品从未提价。<br>原始文件：直接披露经营或财务事实的材料。<br>业务结构：各产品、渠道或地区对收入利润的贡献构成。<br>投资论点：对价值来源及市场预期可能错在哪里的可检验说明。"
  },
  {
   "id": "U33-MC-03",
   "type": "mc",
   "lesson": "U33-L03",
   "kp": "FSA-16",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>Sales volume differs from production.</i><br>其中的核心术语指什么？",
   "options": [
    "模拟组合",
    "销售量",
    "投资论点"
   ],
   "answer": 1,
   "explain": "<b>销售量</b>。酒企报告中的生产量与售出量分属不同环节，不能直接用产量乘零售价推导收入。<br>销售量：实际售出并符合统计口径的产品数量。<br>模拟组合：按预先规定的价格和成交条件记账、没有真实资金交割的组合。<br>投资论点：对价值来源及市场预期可能错在哪里的可检验说明。"
  },
  {
   "id": "U33-MC-04",
   "type": "mc",
   "lesson": "U33-L04",
   "kp": "FSA-16",
   "diff": 2,
   "stem": "换算吨和千克时要同步检查收入单位、税费和产品范围。<br>这段话对应哪个概念？",
   "options": [
    "平均售价",
    "催化因素",
    "比较基准"
   ],
   "answer": 0,
   "explain": "<b>平均售价</b>。换算吨和千克时要同步检查收入单位、税费和产品范围。<br>平均售价：同一范围收入除以对应销量，得到每单位实现收入。<br>催化因素：可能促使经营变化或市场重新评估价值的事件。<br>比较基准：事前选定用于衡量表现的可比策略或指数。"
  },
  {
   "id": "U33-MC-05",
   "type": "mc",
   "lesson": "U33-L05",
   "kp": "FSA-16",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Verification across independent records.",
   "options": [
    "benchmark",
    "reconciliation",
    "investment thesis"
   ],
   "answer": 1,
   "explain": "<b>勾稽核对</b>。核对期初现金加三类现金净流量及汇率影响后，应能解释期末同口径现金。<br>勾稽核对：用不同表格或路径验证同一数字能否衔接。<br>投资论点：对价值来源及市场预期可能错在哪里的可检验说明。<br>比较基准：事前选定用于衡量表现的可比策略或指数。"
  },
  {
   "id": "U33-MC-06",
   "type": "mc",
   "lesson": "U33-L06",
   "kp": "EX-2",
   "diff": 2,
   "stem": "公告收盘后发布时，应使用之后可获得的价格并模拟费用。<br>这段话对应哪个概念？",
   "options": [
    "原始文件",
    "模拟组合",
    "业务结构"
   ],
   "answer": 1,
   "explain": "<b>模拟组合</b>。公告收盘后发布时，应使用之后可获得的价格并模拟费用。<br>原始文件：直接披露经营或财务事实的材料。<br>业务结构：各产品、渠道或地区对收入利润的贡献构成。<br>模拟组合：按预先规定的价格和成交条件记账、没有真实资金交割的组合。"
  },
  {
   "id": "U33-MC-07",
   "type": "mc",
   "lesson": "U33-L07",
   "kp": "EX-2",
   "diff": 2,
   "stem": "把渠道改善写成回款天数缩短等可观察条件，方便半年后复核。<br>这段话对应哪个概念？",
   "options": [
    "催化因素",
    "模拟组合",
    "投资论点"
   ],
   "answer": 2,
   "explain": "<b>投资论点</b>。把渠道改善写成回款天数缩短等可观察条件，方便半年后复核。<br>模拟组合：按预先规定的价格和成交条件记账、没有真实资金交割的组合。<br>投资论点：对价值来源及市场预期可能错在哪里的可检验说明。<br>催化因素：可能促使经营变化或市场重新评估价值的事件。"
  },
  {
   "id": "U33-MC-08",
   "type": "mc",
   "lesson": "U33-L08",
   "kp": "EX-2",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>A product launch may become a catalyst.</i><br>其中的核心术语指什么？",
   "options": [
    "原始文件",
    "比较基准",
    "催化因素"
   ],
   "answer": 2,
   "explain": "<b>催化因素</b>。新产线投产不等于利润兑现，还要记录利用率和订单验证时间。<br>原始文件：直接披露经营或财务事实的材料。<br>催化因素：可能促使经营变化或市场重新评估价值的事件。<br>比较基准：事前选定用于衡量表现的可比策略或指数。"
  },
  {
   "id": "U33-MC-09",
   "type": "mc",
   "lesson": "U33-L09",
   "kp": "EX-2",
   "diff": 2,
   "stem": "模拟股债组合若只对比股票价格指数，会混入资产结构和分红口径差异。<br>这段话对应哪个概念？",
   "options": [
    "比较基准",
    "销售量",
    "催化因素"
   ],
   "answer": 0,
   "explain": "<b>比较基准</b>。模拟股债组合若只对比股票价格指数，会混入资产结构和分红口径差异。<br>销售量：实际售出并符合统计口径的产品数量。<br>催化因素：可能促使经营变化或市场重新评估价值的事件。<br>比较基准：事前选定用于衡量表现的可比策略或指数。"
  },
  {
   "id": "U33-MC-10",
   "type": "mc",
   "lesson": "U33-L10",
   "kp": "EX-2",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Contemporaneous record of reasoning and decisions.",
   "options": [
    "source document",
    "decision journal",
    "business mix"
   ],
   "answer": 1,
   "explain": "<b>决策日志</b>。每月保留旧版再写实际结果，区分判断正确与偶然赚钱。<br>原始文件：直接披露经营或财务事实的材料。<br>业务结构：各产品、渠道或地区对收入利润的贡献构成。<br>决策日志：在行动前保存观点、估值、风险、情绪和失效条件的记录。"
  },
  {
   "id": "U33-CS-01",
   "type": "mc",
   "lesson": "U33-L10",
   "kp": "EX-2",
   "diff": 3,
   "stem": "对本案例「实战读年报 + 实验二启动」，最合理的判断是什么？",
   "options": [
    "先看涨跌再补写买入理由",
    "只复制管理层的乐观展望",
    "给每项判断注明原始页码、时间和反证条件"
   ],
   "answer": 2,
   "explain": "给每项判断注明原始页码、时间和反证条件。直接披露经营或财务事实的材料。下载交易所公告后保留公司代码、发布日期、版本和页码，避免引用二手截图遗漏单位。",
   "caseId": "main"
  },
  {
   "id": "U33-CS-02",
   "type": "mc",
   "lesson": "U33-L04",
   "kp": "FSA-16",
   "diff": 2,
   "stem": "同一产品收入360万元，销量2万件，平均每件售价多少元？",
   "options": [
    "180元",
    "144元",
    "216元"
   ],
   "answer": 0,
   "explain": "(360) ÷ 2 ≈ 180 元",
   "caseId": "main"
  },
  {
   "id": "U33-NUM-01",
   "kp": "FSA-16",
   "type": "num",
   "lesson": "U33-L04",
   "stem": "同一产品收入410万元，销量2万件，平均每件售价多少元？ 输入数值，保留两位小数。",
   "answer": 205.0,
   "tol": 0.00501,
   "unit": "元",
   "explain": "(410) ÷ 2 ≈ 205 元",
   "diff": 2
  },
  {
   "id": "U33-CS-03",
   "type": "mc",
   "lesson": "U33-L05",
   "kp": "FSA-16",
   "diff": 2,
   "stem": "月初组合100万元无出入金，月末105万元，基准涨3%，超额收益多少个百分点？",
   "options": [
    "2个百分点",
    "2.4个百分点",
    "1.6个百分点"
   ],
   "answer": 0,
   "explain": "(105)-103 ≈ 2 个百分点",
   "caseId": "main"
  },
  {
   "id": "U33-NUM-02",
   "kp": "FSA-16",
   "type": "num",
   "lesson": "U33-L05",
   "stem": "月初组合100万元无出入金，月末101万元，基准涨3%，超额收益多少个百分点？ 输入数值，保留两位小数。",
   "answer": -2.0,
   "tol": 0.00501,
   "unit": "个百分点",
   "explain": "(101)-103 ≈ -2 个百分点",
   "diff": 2
  },
  {
   "id": "U33-OPEN-01",
   "type": "open",
   "kp": "EX-2",
   "lesson": "U33-L10",
   "diff": 3,
   "stem": "读贵州茅台2023年年报，想把它放进模拟组合。怎样写一份以后可以证伪的公司画像？请用两条证据回应「只复制管理层的乐观展望」，并指出还需要哪些数据。",
   "reference": "给每项判断注明原始页码、时间和反证条件。<br>从年报抄录两年分产品销售量、收入和经营现金流。下面用模拟数据练习，先把金额统一为万元。<br>上年销量100、单价10，本年销量105、单价11，收入由1000增至1155。增长15.5%包含0.5个百分点交叉项。<br>若经营现金只由200增至205，需解释回款、预收、库存与税费变化，不能只写销售强劲。<br>创建只用虚拟资金的月度账本，写明基准、约束、买入假设和证伪条件。每月保存一份当时版本，半年后再判断流程是否稳定。<br>可交付成果：★ 串联年报解析 + 比率 + 排雷，生成公司体检报告"
  }
 ],
 "cards": [
  {
   "id": "U33-C-01",
   "lesson": "U33-L01",
   "front": "下载交易所公告后保留公司代码、发布日期、版本和页码，避免引用二手截图遗漏单位。<br>这里最相关的概念是什么？",
   "back": "<b>原始文件</b> · source document /ˈsɔɹs ˈdɑkjəmɛnt/<br>直接披露经营或财务事实的材料。"
  },
  {
   "id": "U33-C-02",
   "lesson": "U33-L02",
   "front": "若高价产品占比提高，综合单价可能上升，即便单个产品从未提价。<br>这里最相关的概念是什么？",
   "back": "<b>业务结构</b> · business mix /ˈbɪznəs ˈmɪks/<br>各产品、渠道或地区对收入利润的贡献构成。"
  },
  {
   "id": "U33-C-03",
   "lesson": "U33-L03",
   "front": "酒企报告中的生产量与售出量分属不同环节，不能直接用产量乘零售价推导收入。<br>这里最相关的概念是什么？",
   "back": "<b>销售量</b> · sales volume /ˈseɪlz ˈvɑljum/<br>实际售出并符合统计口径的产品数量。"
  },
  {
   "id": "U33-C-04",
   "lesson": "U33-L04",
   "front": "换算吨和千克时要同步检查收入单位、税费和产品范围。<br>这里最相关的概念是什么？",
   "back": "<b>平均售价</b> · average selling price /ˈævɝɪdʒ ˈsɛlɪŋ ˈpɹaɪs/<br>同一范围收入除以对应销量，得到每单位实现收入。"
  },
  {
   "id": "U33-C-05",
   "lesson": "U33-L05",
   "front": "核对期初现金加三类现金净流量及汇率影响后，应能解释期末同口径现金。<br>这里最相关的概念是什么？",
   "back": "<b>勾稽核对</b> · reconciliation /ˌɹɛkənˌsɪliˈeɪʃən/<br>用不同表格或路径验证同一数字能否衔接。"
  },
  {
   "id": "U33-C-06",
   "lesson": "U33-L06",
   "front": "公告收盘后发布时，应使用之后可获得的价格并模拟费用。<br>这里最相关的概念是什么？",
   "back": "<b>模拟组合</b> · paper portfolio /ˈpeɪpɝ pɔɹtˈfoʊliˌoʊ/<br>按预先规定的价格和成交条件记账、没有真实资金交割的组合。"
  },
  {
   "id": "U33-C-07",
   "lesson": "U33-L07",
   "front": "把渠道改善写成回款天数缩短等可观察条件，方便半年后复核。<br>这里最相关的概念是什么？",
   "back": "<b>投资论点</b> · investment thesis /ɪnˈvɛstmənt ˈθisəs/<br>对价值来源及市场预期可能错在哪里的可检验说明。"
  },
  {
   "id": "U33-C-08",
   "lesson": "U33-L08",
   "front": "新产线投产不等于利润兑现，还要记录利用率和订单验证时间。<br>这里最相关的概念是什么？",
   "back": "<b>催化因素</b> · catalyst /ˈkætələst/<br>可能促使经营变化或市场重新评估价值的事件。"
  },
  {
   "id": "U33-C-09",
   "lesson": "U33-L09",
   "front": "模拟股债组合若只对比股票价格指数，会混入资产结构和分红口径差异。<br>这里最相关的概念是什么？",
   "back": "<b>比较基准</b> · benchmark /ˈbɛntʃˌmɑɹk/<br>事前选定用于衡量表现的可比策略或指数。"
  },
  {
   "id": "U33-C-10",
   "lesson": "U33-L10",
   "front": "每月保留旧版再写实际结果，区分判断正确与偶然赚钱。<br>这里最相关的概念是什么？",
   "back": "<b>决策日志</b> · decision journal /dɪˈsɪʒən ˈdʒɝnəl/<br>在行动前保存观点、估值、风险、情绪和失效条件的记录。"
  }
 ],
 "terms": [
  {
   "id": "T-U33-01",
   "kp": "FSA-16",
   "lesson": "U33-L01",
   "zh": "原始文件",
   "en": "source document",
   "ipa": "/ˈsɔɹs ˈdɑkjəmɛnt/",
   "def_zh": "直接披露经营或财务事实的材料。下载交易所公告后保留公司代码、发布日期、版本和页码，避免引用二手截图遗漏单位。",
   "def_en": "Original record supporting an observation.",
   "ex": "The source document contains the original table."
  },
  {
   "id": "T-U33-02",
   "kp": "FSA-16",
   "lesson": "U33-L02",
   "zh": "业务结构",
   "en": "business mix",
   "ipa": "/ˈbɪznəs ˈmɪks/",
   "def_zh": "各产品、渠道或地区对收入利润的贡献构成。若高价产品占比提高，综合单价可能上升，即便单个产品从未提价。",
   "def_en": "Composition of business activities.",
   "ex": "A changing business mix raised average prices."
  },
  {
   "id": "T-U33-03",
   "kp": "FSA-16",
   "lesson": "U33-L03",
   "zh": "销售量",
   "en": "sales volume",
   "ipa": "/ˈseɪlz ˈvɑljum/",
   "def_zh": "实际售出并符合统计口径的产品数量。酒企报告中的生产量与售出量分属不同环节，不能直接用产量乘零售价推导收入。",
   "def_en": "Quantity sold during a period.",
   "ex": "Sales volume differs from production."
  },
  {
   "id": "T-U33-04",
   "kp": "FSA-16",
   "lesson": "U33-L04",
   "zh": "平均售价",
   "en": "average selling price",
   "ipa": "/ˈævɝɪdʒ ˈsɛlɪŋ ˈpɹaɪs/",
   "def_zh": "同一范围收入除以对应销量，得到每单位实现收入。换算吨和千克时要同步检查收入单位、税费和产品范围。",
   "def_en": "Sales revenue divided by units sold.",
   "ex": "Product mix affected the average selling price."
  },
  {
   "id": "T-U33-05",
   "kp": "FSA-16",
   "lesson": "U33-L05",
   "zh": "勾稽核对",
   "en": "reconciliation",
   "ipa": "/ˌɹɛkənˌsɪliˈeɪʃən/",
   "def_zh": "用不同表格或路径验证同一数字能否衔接。核对期初现金加三类现金净流量及汇率影响后，应能解释期末同口径现金。",
   "def_en": "Verification across independent records.",
   "ex": "The reconciliation revealed a missing adjustment."
  },
  {
   "id": "T-U33-06",
   "kp": "EX-2",
   "lesson": "U33-L06",
   "zh": "模拟组合",
   "en": "paper portfolio",
   "ipa": "/ˈpeɪpɝ pɔɹtˈfoʊliˌoʊ/",
   "def_zh": "按预先规定的价格和成交条件记账、没有真实资金交割的组合。公告收盘后发布时，应使用之后可获得的价格并模拟费用。",
   "def_en": "Simulated holdings without actual transactions.",
   "ex": "The paper portfolio records hypothetical trades."
  },
  {
   "id": "T-U33-07",
   "kp": "EX-2",
   "lesson": "U33-L07",
   "zh": "投资论点",
   "en": "investment thesis",
   "ipa": "/ɪnˈvɛstmənt ˈθisəs/",
   "def_zh": "对价值来源及市场预期可能错在哪里的可检验说明。把渠道改善写成回款天数缩短等可观察条件，方便半年后复核。",
   "def_en": "Testable reasoning behind an investment view.",
   "ex": "The investment thesis depends on repeat demand."
  },
  {
   "id": "T-U33-08",
   "kp": "EX-2",
   "lesson": "U33-L08",
   "zh": "催化因素",
   "en": "catalyst",
   "ipa": "/ˈkætələst/",
   "def_zh": "可能促使经营变化或市场重新评估价值的事件。新产线投产不等于利润兑现，还要记录利用率和订单验证时间。",
   "def_en": "Event that could change perceived value.",
   "ex": "A product launch may become a catalyst."
  },
  {
   "id": "T-U33-09",
   "kp": "EX-2",
   "lesson": "U33-L09",
   "zh": "比较基准",
   "en": "benchmark",
   "ipa": "/ˈbɛntʃˌmɑɹk/",
   "def_zh": "事前选定用于衡量表现的可比策略或指数。模拟股债组合若只对比股票价格指数，会混入资产结构和分红口径差异。",
   "def_en": "Reference used for performance comparison.",
   "ex": "The benchmark includes reinvested income."
  },
  {
   "id": "T-U33-10",
   "kp": "EX-2",
   "lesson": "U33-L10",
   "zh": "决策日志",
   "en": "decision journal",
   "ipa": "/dɪˈsɪʒən ˈdʒɝnəl/",
   "def_zh": "在行动前保存观点、估值、风险、情绪和失效条件的记录。每月保留旧版再写实际结果，区分判断正确与偶然赚钱。",
   "def_en": "Contemporaneous record of reasoning and decisions.",
   "ex": "A decision journal preserves original assumptions."
  }
 ],
 "cases": {
  "main": "读贵州茅台2023年年报，想把它放进模拟组合。怎样写一份以后可以证伪的公司画像？<br>以下为教学模拟，按各题独立给定的数据作答。"
 },
 "summary": "<h1>实战读年报 + 实验二启动</h1><p>读贵州茅台2023年年报，想把它放进模拟组合。怎样写一份以后可以证伪的公司画像？</p><div class=\"tip\">给每项判断注明原始页码、时间和反证条件。</div><p><b>原始文件</b>　直接披露经营或财务事实的材料。</p><p><b>业务结构</b>　各产品、渠道或地区对收入利润的贡献构成。</p><p><b>销售量</b>　实际售出并符合统计口径的产品数量。</p><p><b>平均售价</b>　同一范围收入除以对应销量，得到每单位实现收入。</p><p><b>勾稽核对</b>　用不同表格或路径验证同一数字能否衔接。</p><p><b>模拟组合</b>　按预先规定的价格和成交条件记账、没有真实资金交割的组合。</p><p><b>投资论点</b>　对价值来源及市场预期可能错在哪里的可检验说明。</p><p><b>催化因素</b>　可能促使经营变化或市场重新评估价值的事件。</p><p><b>比较基准</b>　事前选定用于衡量表现的可比策略或指数。</p><p><b>决策日志</b>　在行动前保存观点、估值、风险、情绪和失效条件的记录。</p><p>同一产品收入360万元，销量2万件，平均每件售价多少元？</p><div class=\"formula\">(360) ÷ 2 ≈ 180 元</div><p>月初组合100万元无出入金，月末105万元，基准涨3%，超额收益多少个百分点？</p><div class=\"formula\">(105)-103 ≈ 2 个百分点</div><h3>案例复盘 · 教学模拟</h3><p>从年报抄录两年分产品销售量、收入和经营现金流。下面用模拟数据练习，先把金额统一为万元。</p><p>上年销量100、单价10，本年销量105、单价11，收入由1000增至1155。增长15.5%包含0.5个百分点交叉项。</p><p>若经营现金只由200增至205，需解释回款、预收、库存与税费变化，不能只写销售强劲。</p><p>创建只用虚拟资金的月度账本，写明基准、约束、买入假设和证伪条件。每月保存一份当时版本，半年后再判断流程是否稳定。</p>",
 "weekend": {
  "minutes": 90,
  "html": "<h3>★ 串联年报解析 + 比率 + 排雷，生成公司体检报告</h3><p>先用以下模拟数据做两个独立的单元测试，再接入真实材料。公式中 x 代表题目变化的参数，** 表示乘方。</p><p>同一产品收入360万元，销量2万件，平均每件售价多少元？</p><pre>x/2</pre><p>(360) ÷ 2 ≈ 180 元</p><details><summary>同一产品收入410万元，销量2万件，平均每件售价多少元？</summary>(410) ÷ 2 ≈ 205 元</details><p>月初组合100万元无出入金，月末105万元，基准涨3%，超额收益多少个百分点？</p><pre>x-103</pre><p>(105)-103 ≈ 2 个百分点</p><details><summary>月初组合100万元无出入金，月末101万元，基准涨3%，超额收益多少个百分点？</summary>(101)-103 ≈ -2 个百分点</details><h3>研究记录</h3><p>读贵州茅台2023年年报，想把它放进模拟组合。怎样写一份以后可以证伪的公司画像？</p><p>列出原始数据、观察日期、计量单位和缺失项。改变一个假设，比较结论。将计算与解释分开保存，记录哪条证据会使你改变判断。</p>"
 },
 "sources": [
  [
   "贵州茅台 2023 年年度报告",
   "https://www.sse.com.cn/disclosure/listedinfo/announcement/c/new/2024-04-03/600519_20240403_W0YD.pdf#page=1"
  ]
 ],
 "refs": "链接供案例背景或方法延伸阅读。练习数据均为模拟，未代表实际成交或投资建议。"
};
