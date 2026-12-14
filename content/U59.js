(window.FIN = window.FIN || {units:{}}).units.U59 = {
 "id": "U59",
 "title": "交易执行、业绩归因与 GIPS",
 "subtitle": "Trade Strategy & Execution · Performance Evaluation & Attribution · Global Investment Performance Standards",
 "tagline": "案例推演与计算练习",
 "opening": "一位经理年度收益高出指数3个百分点，宣传页只列冠军账户。如何区分能力、风格运气和展示偏差？",
 "points": [
  "PM-14",
  "PM-15",
  "ET-3"
 ],
 "lessons": [
  {
   "id": "U59-L01",
   "title": "执行缺口",
   "minutes": 4,
   "html": "<div class=\"def\"><b>implementation shortfall</b><br>Implementation shortfall includes missed trades.</div><div class=\"hook\"><p>一位经理年度收益高出指数3个百分点，宣传页只列冠军账户。如何区分能力、风格运气和展示偏差？</p></div><p>将决策时按理想价格立即执行的模拟结果与实际结果比较得到的差额。</p><p>需纳入费用、延迟、冲击及未成交机会成本，不能只核对佣金。</p><div class=\"muted small\">所属知识点 · 交易执行与交易成本</div>",
   "checks": [
    "U59-CP-01"
   ]
  },
  {
   "id": "U59-L02",
   "title": "显性成本",
   "minutes": 4,
   "html": "<div class=\"def\"><b>explicit cost</b><br>Commission is an explicit cost.</div><p>交易单据中可直接辨认的费用，如经纪佣金和交易所收费。</p><p>比较交易渠道要统一成交金额，再换算为基点，避免被订单大小误导。</p><h3>模拟案例 · 阅读数据</h3><p>基准在甲行业权重20%，组合权重30%；基准整体收益5%，甲行业基准收益10%，组合选股收益12%。</p><details class=\"card\"><summary>回忆上一节 · 执行缺口</summary><p>将决策时按理想价格立即执行的模拟结果与实际结果比较得到的差额。需纳入费用、延迟、冲击及未成交机会成本，不能只核对佣金。</p></details><div class=\"muted small\">所属知识点 · 交易执行与交易成本</div>",
   "checks": [
    "U59-CP-02"
   ]
  },
  {
   "id": "U59-L03",
   "title": "隐性成本",
   "minutes": 4,
   "html": "<div class=\"def\"><b>implicit cost</b><br>The spread creates an implicit cost.</div><p>没有单列在账单却由成交价格偏移或错过执行产生的经济损失。</p><p>比较决定买入时的报价和实际均价，可以发现部分延迟影响。</p><h3>想一想</h3><p>未成交部分如何算执行缺口？</p><details class=\"card\"><summary>对照推理过程</summary><p>计划按10元买100股，实际只买60股、均价10.1元，收盘10.3元。已成交多付6元，剩余40股的机会成本12元，合计18元再加显性费用。</p></details><details class=\"card\"><summary>回忆上一节 · 显性成本</summary><p>交易单据中可直接辨认的费用，如经纪佣金和交易所收费。比较交易渠道要统一成交金额，再换算为基点，避免被订单大小误导。</p></details><div class=\"muted small\">所属知识点 · 交易执行与交易成本</div>",
   "checks": [
    "U59-CP-03"
   ]
  },
  {
   "id": "U59-L04",
   "title": "成交量加权均价",
   "minutes": 5,
   "html": "<div class=\"def\"><b>volume weighted average price</b><br>The volume weighted average price reflects trade sizes.</div><p>将每笔成交价乘对应数量后求和，再除以总量。</p><p>评价大额订单时需说明统计区间，若只选有利时段会扭曲比较。</p><h3>动手算 · 教学模拟</h3><p>买入100股每股10元，再买300股每股12元，成交量加权均价多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">(1000+300 × (12)) ÷ 400 ≈ 11.5 元</div></details><div class=\"muted small\">所属知识点 · 交易执行与交易成本</div>",
   "checks": [
    "U59-CP-04"
   ]
  },
  {
   "id": "U59-L05",
   "title": "时间加权均价",
   "minutes": 4,
   "html": "<div class=\"def\"><b>time weighted average price</b><br>The time weighted average price uses fixed intervals.</div><p>按相等时间片或持续时长对价格加权。</p><p>与按成交量衡量不同，清淡时段仍可获得相同时间权重，算法选择应考虑流动性。</p><h3>模拟案例 · 拆解问题</h3><details class=\"card\"><summary>回看前面的推演</summary><p>基准在甲行业权重20%，组合权重30%；基准整体收益5%，甲行业基准收益10%，组合选股收益12%。</p></details><p>按配置、选择、交互三项拆分，甲行业配置贡献为10%×5%=0.5个百分点，选择贡献为20%×2%=0.4个百分点。</p><details class=\"card\"><summary>回忆上一节 · 成交量加权均价</summary><p>将每笔成交价乘对应数量后求和，再除以总量。评价大额订单时需说明统计区间，若只选有利时段会扭曲比较。</p></details><div class=\"muted small\">所属知识点 · 交易执行与交易成本</div>",
   "checks": [
    "U59-CP-05"
   ]
  },
  {
   "id": "U59-L06",
   "title": "业绩归因",
   "minutes": 4,
   "html": "<div class=\"def\"><b>performance attribution</b><br>Performance attribution separates investment decisions.</div><p>把组合与基准的表现差距拆成不同决策来源。</p><p>单期算术方法可分资产配置、证券选择和交互项，多期结果需适当地链接。</p><h3>想一想</h3><p>如何选择执行评价基准？</p><details class=\"card\"><summary>对照推理过程</summary><p>若关注决策后全部延迟，用决策时价格。若考察全天参与程度，可对照全市场成交量加权均价。两者问题不同，应在执行前选定。</p></details><details class=\"card\"><summary>回忆上一节 · 时间加权均价</summary><p>按相等时间片或持续时长对价格加权。与按成交量衡量不同，清淡时段仍可获得相同时间权重，算法选择应考虑流动性。</p></details><div class=\"muted small\">所属知识点 · 业绩评估与归因</div>",
   "checks": [
    "U59-CP-06"
   ]
  },
  {
   "id": "U59-L07",
   "title": "配置效应",
   "minutes": 4,
   "html": "<div class=\"def\"><b>allocation effect</b><br>Sector weights drove the allocation effect.</div><p>相对基准超配或低配某类别所带来的贡献。</p><p>在一种常用分解中，主动权重乘该类基准收益与整体基准收益之差，超配跑赢类别贡献为正。</p><h3>模拟案例 · 验证假设</h3><details class=\"card\"><summary>回看前面的推演</summary><p>基准在甲行业权重20%，组合权重30%；基准整体收益5%，甲行业基准收益10%，组合选股收益12%。</p><p>按配置、选择、交互三项拆分，甲行业配置贡献为10%×5%=0.5个百分点，选择贡献为20%×2%=0.4个百分点。</p></details><p>交互项为10%×2%=0.2个百分点。三项合计1.1个百分点，只代表该行业，仍要加入其他类别和费用再核对总超额。</p><details class=\"card\"><summary>回忆上一节 · 业绩归因</summary><p>把组合与基准的表现差距拆成不同决策来源。单期算术方法可分资产配置、证券选择和交互项，多期结果需适当地链接。</p></details><div class=\"muted small\">所属知识点 · 业绩评估与归因</div>",
   "checks": [
    "U59-CP-07"
   ]
  },
  {
   "id": "U59-L08",
   "title": "选择效应",
   "minutes": 5,
   "html": "<div class=\"def\"><b>selection effect</b><br>Stock choices produced a positive selection effect.</div><p>同一类别中组合所选证券相对类别基准的收益差带来的影响。</p><p>若交互项单列，用类别基准权重乘类内超额回报来衡量。</p><h3>想一想</h3><p>如何识别有选择的展示？</p><details class=\"card\"><summary>对照推理过程</summary><p>要求说明策略定义、账户纳入退出、费用、币种、比较期间和基准变化。只展示当前仍在的优胜账户会遗漏已经关闭的失败记录。</p></details><h3>动手算 · 教学模拟</h3><p>基准行业权重20%，组合该行业超额回报5个百分点，交互项单列，选择贡献多少个百分点？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">0.2 × (5) ≈ 1 个百分点</div></details><div class=\"muted small\">所属知识点 · 业绩评估与归因</div>",
   "checks": [
    "U59-CP-08"
   ]
  },
  {
   "id": "U59-L09",
   "title": "组合群",
   "minutes": 4,
   "html": "<div class=\"def\"><b>composite</b><br>A composite includes comparable portfolios.</div><p>将遵循相似授权、目标或策略的实际投资组合按规则归在一起，用于更具代表性的业绩展示。</p><p>需核对纳入与退出规则，防止只展示赢家。</p><details class=\"card\"><summary>回忆上一节 · 选择效应</summary><p>同一类别中组合所选证券相对类别基准的收益差带来的影响。若交互项单列，用类别基准权重乘类内超额回报来衡量。</p></details><div class=\"muted small\">所属知识点 · GIPS 业绩呈现标准</div>",
   "checks": [
    "U59-CP-09"
   ]
  },
  {
   "id": "U59-L10",
   "title": "业绩展示",
   "minutes": 5,
   "html": "<div class=\"def\"><b>performance presentation</b><br>A performance presentation should explain fees.</div><p>向使用者说明历史结果及计算方法的报告。</p><p>核对费用、币种、期间、基准和覆盖范围；借鉴全球投资业绩标准不等于正式宣称合规。</p><h3>模拟案例 · 形成判断</h3><details class=\"card\"><summary>回看前面的推演</summary><p>基准在甲行业权重20%，组合权重30%；基准整体收益5%，甲行业基准收益10%，组合选股收益12%。</p><p>按配置、选择、交互三项拆分，甲行业配置贡献为10%×5%=0.5个百分点，选择贡献为20%×2%=0.4个百分点。</p><p>交互项为10%×2%=0.2个百分点。三项合计1.1个百分点，只代表该行业，仍要加入其他类别和费用再核对总超额。</p></details><p>把执行缺口单独展示，查有无重复扣费。业绩展示应说明全部可比组合、计算区间、基准、费前费后与退出账户处理。</p><h3>回到开场问题</h3><p>一位经理年度收益高出指数3个百分点，宣传页只列冠军账户。如何区分能力、风格运气和展示偏差？</p><div class=\"tip\">核实组合群完整性、基准、风险和执行成本。</div><p>复盘时排除两种误读：① 只看最佳账户收益；② 超额收益全部算作选股能力。用本节笔记记录你的判断依据。</p><div class=\"muted small\">所属知识点 · GIPS 业绩呈现标准</div>",
   "checks": [
    "U59-CP-10"
   ]
  }
 ],
 "questions": [
  {
   "id": "U59-CP-01",
   "type": "mc",
   "lesson": "U59-L01",
   "kp": "PM-14",
   "diff": 1,
   "stem": "哪一项最能解释 implementation shortfall（执行缺口）？",
   "options": [
    "把组合与基准的表现差距拆成不同决策来源",
    "将遵循相似授权、目标或策略的实际投资组合按规则归在一起，用于更具代表性的业绩展示",
    "将决策时按理想价格立即执行的模拟结果与实际结果比较得到的差额"
   ],
   "answer": 2,
   "explain": "将决策时按理想价格立即执行的模拟结果与实际结果比较得到的差额。需纳入费用、延迟、冲击及未成交机会成本，不能只核对佣金。",
   "check": true
  },
  {
   "id": "U59-CP-02",
   "type": "mc",
   "lesson": "U59-L02",
   "kp": "PM-14",
   "diff": 1,
   "stem": "哪一项最能解释 explicit cost（显性成本）？",
   "options": [
    "没有单列在账单却由成交价格偏移或错过执行产生的经济损失",
    "将每笔成交价乘对应数量后求和，再除以总量",
    "交易单据中可直接辨认的费用，如经纪佣金和交易所收费"
   ],
   "answer": 2,
   "explain": "交易单据中可直接辨认的费用，如经纪佣金和交易所收费。比较交易渠道要统一成交金额，再换算为基点，避免被订单大小误导。",
   "check": true
  },
  {
   "id": "U59-CP-03",
   "type": "mc",
   "lesson": "U59-L03",
   "kp": "PM-14",
   "diff": 1,
   "stem": "哪一项最能解释 implicit cost（隐性成本）？",
   "options": [
    "相对基准超配或低配某类别所带来的贡献",
    "没有单列在账单却由成交价格偏移或错过执行产生的经济损失",
    "将决策时按理想价格立即执行的模拟结果与实际结果比较得到的差额"
   ],
   "answer": 1,
   "explain": "没有单列在账单却由成交价格偏移或错过执行产生的经济损失。比较决定买入时的报价和实际均价，可以发现部分延迟影响。",
   "check": true
  },
  {
   "id": "U59-CP-04",
   "type": "mc",
   "lesson": "U59-L04",
   "kp": "PM-14",
   "diff": 1,
   "stem": "哪一项最能解释 volume weighted average price（成交量加权均价）？",
   "options": [
    "将决策时按理想价格立即执行的模拟结果与实际结果比较得到的差额",
    "将每笔成交价乘对应数量后求和，再除以总量",
    "按相等时间片或持续时长对价格加权"
   ],
   "answer": 1,
   "explain": "将每笔成交价乘对应数量后求和，再除以总量。评价大额订单时需说明统计区间，若只选有利时段会扭曲比较。",
   "check": true
  },
  {
   "id": "U59-CP-05",
   "type": "mc",
   "lesson": "U59-L05",
   "kp": "PM-14",
   "diff": 1,
   "stem": "哪一项最能解释 time weighted average price（时间加权均价）？",
   "options": [
    "把组合与基准的表现差距拆成不同决策来源",
    "按相等时间片或持续时长对价格加权",
    "交易单据中可直接辨认的费用，如经纪佣金和交易所收费"
   ],
   "answer": 1,
   "explain": "按相等时间片或持续时长对价格加权。与按成交量衡量不同，清淡时段仍可获得相同时间权重，算法选择应考虑流动性。",
   "check": true
  },
  {
   "id": "U59-CP-06",
   "type": "mc",
   "lesson": "U59-L06",
   "kp": "PM-15",
   "diff": 1,
   "stem": "哪一项最能解释 performance attribution（业绩归因）？",
   "options": [
    "交易单据中可直接辨认的费用，如经纪佣金和交易所收费",
    "把组合与基准的表现差距拆成不同决策来源",
    "相对基准超配或低配某类别所带来的贡献"
   ],
   "answer": 1,
   "explain": "把组合与基准的表现差距拆成不同决策来源。单期算术方法可分资产配置、证券选择和交互项，多期结果需适当地链接。",
   "check": true
  },
  {
   "id": "U59-CP-07",
   "type": "mc",
   "lesson": "U59-L07",
   "kp": "PM-15",
   "diff": 1,
   "stem": "哪一项最能解释 allocation effect（配置效应）？",
   "options": [
    "将决策时按理想价格立即执行的模拟结果与实际结果比较得到的差额",
    "同一类别中组合所选证券相对类别基准的收益差带来的影响",
    "相对基准超配或低配某类别所带来的贡献"
   ],
   "answer": 2,
   "explain": "相对基准超配或低配某类别所带来的贡献。在一种常用分解中，主动权重乘该类基准收益与整体基准收益之差，超配跑赢类别贡献为正。",
   "check": true
  },
  {
   "id": "U59-CP-08",
   "type": "mc",
   "lesson": "U59-L08",
   "kp": "PM-15",
   "diff": 1,
   "stem": "哪一项最能解释 selection effect（选择效应）？",
   "options": [
    "同一类别中组合所选证券相对类别基准的收益差带来的影响",
    "将每笔成交价乘对应数量后求和，再除以总量",
    "按相等时间片或持续时长对价格加权"
   ],
   "answer": 0,
   "explain": "同一类别中组合所选证券相对类别基准的收益差带来的影响。若交互项单列，用类别基准权重乘类内超额回报来衡量。",
   "check": true
  },
  {
   "id": "U59-CP-09",
   "type": "mc",
   "lesson": "U59-L09",
   "kp": "ET-3",
   "diff": 1,
   "stem": "哪一项最能解释 composite（组合群）？",
   "options": [
    "没有单列在账单却由成交价格偏移或错过执行产生的经济损失",
    "按相等时间片或持续时长对价格加权",
    "将遵循相似授权、目标或策略的实际投资组合按规则归在一起，用于更具代表性的业绩展示"
   ],
   "answer": 2,
   "explain": "将遵循相似授权、目标或策略的实际投资组合按规则归在一起，用于更具代表性的业绩展示。需核对纳入与退出规则，防止只展示赢家。",
   "check": true
  },
  {
   "id": "U59-CP-10",
   "type": "mc",
   "lesson": "U59-L10",
   "kp": "ET-3",
   "diff": 1,
   "stem": "哪一项最能解释 performance presentation（业绩展示）？",
   "options": [
    "向使用者说明历史结果及计算方法的报告",
    "同一类别中组合所选证券相对类别基准的收益差带来的影响",
    "把组合与基准的表现差距拆成不同决策来源"
   ],
   "answer": 0,
   "explain": "向使用者说明历史结果及计算方法的报告。核对费用、币种、期间、基准和覆盖范围；借鉴全球投资业绩标准不等于正式宣称合规。",
   "check": true
  },
  {
   "id": "U59-MC-01",
   "type": "mc",
   "lesson": "U59-L01",
   "kp": "PM-14",
   "diff": 2,
   "stem": "需纳入费用、延迟、冲击及未成交机会成本，不能只核对佣金。<br>这段话对应哪个概念？",
   "options": [
    "配置效应",
    "成交量加权均价",
    "执行缺口"
   ],
   "answer": 2,
   "explain": "<b>执行缺口</b>。需纳入费用、延迟、冲击及未成交机会成本，不能只核对佣金。<br>执行缺口：将决策时按理想价格立即执行的模拟结果与实际结果比较得到的差额。<br>成交量加权均价：将每笔成交价乘对应数量后求和，再除以总量。<br>配置效应：相对基准超配或低配某类别所带来的贡献。"
  },
  {
   "id": "U59-MC-02",
   "type": "mc",
   "lesson": "U59-L02",
   "kp": "PM-14",
   "diff": 2,
   "stem": "比较交易渠道要统一成交金额，再换算为基点，避免被订单大小误导。<br>这段话对应哪个概念？",
   "options": [
    "显性成本",
    "时间加权均价",
    "组合群"
   ],
   "answer": 0,
   "explain": "<b>显性成本</b>。比较交易渠道要统一成交金额，再换算为基点，避免被订单大小误导。<br>显性成本：交易单据中可直接辨认的费用，如经纪佣金和交易所收费。<br>时间加权均价：按相等时间片或持续时长对价格加权。<br>组合群：将遵循相似授权、目标或策略的实际投资组合按规则归在一起，用于更具代表性的业绩展示。"
  },
  {
   "id": "U59-MC-03",
   "type": "mc",
   "lesson": "U59-L03",
   "kp": "PM-14",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>The spread creates an implicit cost.</i><br>其中的核心术语指什么？",
   "options": [
    "隐性成本",
    "选择效应",
    "时间加权均价"
   ],
   "answer": 0,
   "explain": "<b>隐性成本</b>。比较决定买入时的报价和实际均价，可以发现部分延迟影响。<br>隐性成本：没有单列在账单却由成交价格偏移或错过执行产生的经济损失。<br>时间加权均价：按相等时间片或持续时长对价格加权。<br>选择效应：同一类别中组合所选证券相对类别基准的收益差带来的影响。"
  },
  {
   "id": "U59-MC-04",
   "type": "mc",
   "lesson": "U59-L04",
   "kp": "PM-14",
   "diff": 2,
   "stem": "评价大额订单时需说明统计区间，若只选有利时段会扭曲比较。<br>这段话对应哪个概念？",
   "options": [
    "成交量加权均价",
    "执行缺口",
    "业绩展示"
   ],
   "answer": 0,
   "explain": "<b>成交量加权均价</b>。评价大额订单时需说明统计区间，若只选有利时段会扭曲比较。<br>执行缺口：将决策时按理想价格立即执行的模拟结果与实际结果比较得到的差额。<br>成交量加权均价：将每笔成交价乘对应数量后求和，再除以总量。<br>业绩展示：向使用者说明历史结果及计算方法的报告。"
  },
  {
   "id": "U59-MC-05",
   "type": "mc",
   "lesson": "U59-L05",
   "kp": "PM-14",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Average price weighted by elapsed time.",
   "options": [
    "allocation effect",
    "performance presentation",
    "time weighted average price"
   ],
   "answer": 2,
   "explain": "<b>时间加权均价</b>。与按成交量衡量不同，清淡时段仍可获得相同时间权重，算法选择应考虑流动性。<br>时间加权均价：按相等时间片或持续时长对价格加权。<br>配置效应：相对基准超配或低配某类别所带来的贡献。<br>业绩展示：向使用者说明历史结果及计算方法的报告。"
  },
  {
   "id": "U59-MC-06",
   "type": "mc",
   "lesson": "U59-L06",
   "kp": "PM-15",
   "diff": 2,
   "stem": "单期算术方法可分资产配置、证券选择和交互项，多期结果需适当地链接。<br>这段话对应哪个概念？",
   "options": [
    "显性成本",
    "业绩归因",
    "执行缺口"
   ],
   "answer": 1,
   "explain": "<b>业绩归因</b>。单期算术方法可分资产配置、证券选择和交互项，多期结果需适当地链接。<br>执行缺口：将决策时按理想价格立即执行的模拟结果与实际结果比较得到的差额。<br>显性成本：交易单据中可直接辨认的费用，如经纪佣金和交易所收费。<br>业绩归因：把组合与基准的表现差距拆成不同决策来源。"
  },
  {
   "id": "U59-MC-07",
   "type": "mc",
   "lesson": "U59-L07",
   "kp": "PM-15",
   "diff": 2,
   "stem": "在一种常用分解中，主动权重乘该类基准收益与整体基准收益之差，超配跑赢类别贡献为正。<br>这段话对应哪个概念？",
   "options": [
    "显性成本",
    "成交量加权均价",
    "配置效应"
   ],
   "answer": 2,
   "explain": "<b>配置效应</b>。在一种常用分解中，主动权重乘该类基准收益与整体基准收益之差，超配跑赢类别贡献为正。<br>显性成本：交易单据中可直接辨认的费用，如经纪佣金和交易所收费。<br>成交量加权均价：将每笔成交价乘对应数量后求和，再除以总量。<br>配置效应：相对基准超配或低配某类别所带来的贡献。"
  },
  {
   "id": "U59-MC-08",
   "type": "mc",
   "lesson": "U59-L08",
   "kp": "PM-15",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>Stock choices produced a positive selection effect.</i><br>其中的核心术语指什么？",
   "options": [
    "配置效应",
    "执行缺口",
    "选择效应"
   ],
   "answer": 2,
   "explain": "<b>选择效应</b>。若交互项单列，用类别基准权重乘类内超额回报来衡量。<br>执行缺口：将决策时按理想价格立即执行的模拟结果与实际结果比较得到的差额。<br>配置效应：相对基准超配或低配某类别所带来的贡献。<br>选择效应：同一类别中组合所选证券相对类别基准的收益差带来的影响。"
  },
  {
   "id": "U59-MC-09",
   "type": "mc",
   "lesson": "U59-L09",
   "kp": "ET-3",
   "diff": 2,
   "stem": "需核对纳入与退出规则，防止只展示赢家。<br>这段话对应哪个概念？",
   "options": [
    "时间加权均价",
    "组合群",
    "业绩归因"
   ],
   "answer": 1,
   "explain": "<b>组合群</b>。需核对纳入与退出规则，防止只展示赢家。<br>时间加权均价：按相等时间片或持续时长对价格加权。<br>业绩归因：把组合与基准的表现差距拆成不同决策来源。<br>组合群：将遵循相似授权、目标或策略的实际投资组合按规则归在一起，用于更具代表性的业绩展示。"
  },
  {
   "id": "U59-MC-10",
   "type": "mc",
   "lesson": "U59-L10",
   "kp": "ET-3",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Disclosure of investment results and methodology.",
   "options": [
    "performance presentation",
    "explicit cost",
    "performance attribution"
   ],
   "answer": 0,
   "explain": "<b>业绩展示</b>。核对费用、币种、期间、基准和覆盖范围；借鉴全球投资业绩标准不等于正式宣称合规。<br>显性成本：交易单据中可直接辨认的费用，如经纪佣金和交易所收费。<br>业绩归因：把组合与基准的表现差距拆成不同决策来源。<br>业绩展示：向使用者说明历史结果及计算方法的报告。"
  },
  {
   "id": "U59-CS-01",
   "type": "mc",
   "lesson": "U59-L10",
   "kp": "ET-3",
   "diff": 3,
   "stem": "对本案例「交易执行、业绩归因与 GIPS」，最合理的判断是什么？",
   "options": [
    "超额收益全部算作选股能力",
    "核实组合群完整性、基准、风险和执行成本",
    "只看最佳账户收益"
   ],
   "answer": 1,
   "explain": "核实组合群完整性、基准、风险和执行成本。将决策时按理想价格立即执行的模拟结果与实际结果比较得到的差额。需纳入费用、延迟、冲击及未成交机会成本，不能只核对佣金。",
   "caseId": "main"
  },
  {
   "id": "U59-CS-02",
   "type": "mc",
   "lesson": "U59-L04",
   "kp": "PM-14",
   "diff": 2,
   "stem": "买入100股每股10元，再买300股每股12元，成交量加权均价多少？",
   "options": [
    "9.2元",
    "11.5元",
    "6.9元"
   ],
   "answer": 1,
   "explain": "(1000+300 × (12)) ÷ 400 ≈ 11.5 元",
   "caseId": "main"
  },
  {
   "id": "U59-NUM-01",
   "kp": "PM-14",
   "type": "num",
   "lesson": "U59-L04",
   "stem": "买入100股每股10元，再买300股每股11元，成交量加权均价多少？ 输入数值，保留两位小数。",
   "answer": 10.75,
   "tol": 0.00501,
   "unit": "元",
   "explain": "(1000+300 × (11)) ÷ 400 ≈ 10.75 元",
   "diff": 2
  },
  {
   "id": "U59-CS-03",
   "type": "mc",
   "lesson": "U59-L08",
   "kp": "PM-15",
   "diff": 2,
   "stem": "基准行业权重20%，组合该行业超额回报5个百分点，交互项单列，选择贡献多少个百分点？",
   "options": [
    "0.8个百分点",
    "1.2个百分点",
    "1个百分点"
   ],
   "answer": 2,
   "explain": "0.2 × (5) ≈ 1 个百分点",
   "caseId": "main"
  },
  {
   "id": "U59-NUM-02",
   "kp": "PM-15",
   "type": "num",
   "lesson": "U59-L08",
   "stem": "基准行业权重20%，组合该行业超额回报8个百分点，交互项单列，选择贡献多少个百分点？ 输入数值，保留两位小数。",
   "answer": 1.6,
   "tol": 0.00501,
   "unit": "个百分点",
   "explain": "0.2 × (8) ≈ 1.6 个百分点",
   "diff": 2
  },
  {
   "id": "U59-OPEN-01",
   "type": "open",
   "kp": "ET-3",
   "lesson": "U59-L10",
   "diff": 3,
   "stem": "一位经理年度收益高出指数3个百分点，宣传页只列冠军账户。如何区分能力、风格运气和展示偏差？请用两条证据回应「只看最佳账户收益」，并指出还需要哪些数据。",
   "reference": "核实组合群完整性、基准、风险和执行成本。<br>基准在甲行业权重20%，组合权重30%；基准整体收益5%，甲行业基准收益10%，组合选股收益12%。<br>按配置、选择、交互三项拆分，甲行业配置贡献为10%×5%=0.5个百分点，选择贡献为20%×2%=0.4个百分点。<br>交互项为10%×2%=0.2个百分点。三项合计1.1个百分点，只代表该行业，仍要加入其他类别和费用再核对总超额。<br>把执行缺口单独展示，查有无重复扣费。业绩展示应说明全部可比组合、计算区间、基准、费前费后与退出账户处理。<br>可交付成果：★ Brinson 业绩归因模块"
  }
 ],
 "cards": [
  {
   "id": "U59-C-01",
   "lesson": "U59-L01",
   "front": "需纳入费用、延迟、冲击及未成交机会成本，不能只核对佣金。<br>这里最相关的概念是什么？",
   "back": "<b>执行缺口</b> · implementation shortfall /ˌɪmpləmɛnˈteɪʃən ˈʃɔɹtˌfɔl/<br>将决策时按理想价格立即执行的模拟结果与实际结果比较得到的差额。"
  },
  {
   "id": "U59-C-02",
   "lesson": "U59-L02",
   "front": "比较交易渠道要统一成交金额，再换算为基点，避免被订单大小误导。<br>这里最相关的概念是什么？",
   "back": "<b>显性成本</b> · explicit cost /ɪksˈplɪsət ˈkɑst/<br>交易单据中可直接辨认的费用，如经纪佣金和交易所收费。"
  },
  {
   "id": "U59-C-03",
   "lesson": "U59-L03",
   "front": "比较决定买入时的报价和实际均价，可以发现部分延迟影响。<br>这里最相关的概念是什么？",
   "back": "<b>隐性成本</b> · implicit cost /ˌɪmˈplɪsət ˈkɑst/<br>没有单列在账单却由成交价格偏移或错过执行产生的经济损失。"
  },
  {
   "id": "U59-C-04",
   "lesson": "U59-L04",
   "front": "评价大额订单时需说明统计区间，若只选有利时段会扭曲比较。<br>这里最相关的概念是什么？",
   "back": "<b>成交量加权均价</b> · volume weighted average price /ˈvɑljum ˈweɪtɪd ˈævɝɪdʒ ˈpɹaɪs/<br>将每笔成交价乘对应数量后求和，再除以总量。"
  },
  {
   "id": "U59-C-05",
   "lesson": "U59-L05",
   "front": "与按成交量衡量不同，清淡时段仍可获得相同时间权重，算法选择应考虑流动性。<br>这里最相关的概念是什么？",
   "back": "<b>时间加权均价</b> · time weighted average price /ˈtaɪm ˈweɪtɪd ˈævɝɪdʒ ˈpɹaɪs/<br>按相等时间片或持续时长对价格加权。"
  },
  {
   "id": "U59-C-06",
   "lesson": "U59-L06",
   "front": "单期算术方法可分资产配置、证券选择和交互项，多期结果需适当地链接。<br>这里最相关的概念是什么？",
   "back": "<b>业绩归因</b> · performance attribution /pɝˈfɔɹməns ˌætɹɪbˈjuʃən/<br>把组合与基准的表现差距拆成不同决策来源。"
  },
  {
   "id": "U59-C-07",
   "lesson": "U59-L07",
   "front": "在一种常用分解中，主动权重乘该类基准收益与整体基准收益之差，超配跑赢类别贡献为正。<br>这里最相关的概念是什么？",
   "back": "<b>配置效应</b> · allocation effect /ˌæləˈkeɪʃən ɪˈfɛkt/<br>相对基准超配或低配某类别所带来的贡献。"
  },
  {
   "id": "U59-C-08",
   "lesson": "U59-L08",
   "front": "若交互项单列，用类别基准权重乘类内超额回报来衡量。<br>这里最相关的概念是什么？",
   "back": "<b>选择效应</b> · selection effect /səˈlɛkʃən ɪˈfɛkt/<br>同一类别中组合所选证券相对类别基准的收益差带来的影响。"
  },
  {
   "id": "U59-C-09",
   "lesson": "U59-L09",
   "front": "需核对纳入与退出规则，防止只展示赢家。<br>这里最相关的概念是什么？",
   "back": "<b>组合群</b> · composite /kɑmˈpɑzət/<br>将遵循相似授权、目标或策略的实际投资组合按规则归在一起，用于更具代表性的业绩展示。"
  },
  {
   "id": "U59-C-10",
   "lesson": "U59-L10",
   "front": "核对费用、币种、期间、基准和覆盖范围；借鉴全球投资业绩标准不等于正式宣称合规。<br>这里最相关的概念是什么？",
   "back": "<b>业绩展示</b> · performance presentation /pɝˈfɔɹməns ˌpɹɛzənˈteɪʃən/<br>向使用者说明历史结果及计算方法的报告。"
  }
 ],
 "terms": [
  {
   "id": "T-U59-01",
   "kp": "PM-14",
   "lesson": "U59-L01",
   "zh": "执行缺口",
   "en": "implementation shortfall",
   "ipa": "/ˌɪmpləmɛnˈteɪʃən ˈʃɔɹtˌfɔl/",
   "def_zh": "将决策时按理想价格立即执行的模拟结果与实际结果比较得到的差额。需纳入费用、延迟、冲击及未成交机会成本，不能只核对佣金。",
   "def_en": "Performance gap between intended and actual execution.",
   "ex": "Implementation shortfall includes missed trades."
  },
  {
   "id": "T-U59-02",
   "kp": "PM-14",
   "lesson": "U59-L02",
   "zh": "显性成本",
   "en": "explicit cost",
   "ipa": "/ɪksˈplɪsət ˈkɑst/",
   "def_zh": "交易单据中可直接辨认的费用，如经纪佣金和交易所收费。比较交易渠道要统一成交金额，再换算为基点，避免被订单大小误导。",
   "def_en": "Directly billed transaction expense.",
   "ex": "Commission is an explicit cost."
  },
  {
   "id": "T-U59-03",
   "kp": "PM-14",
   "lesson": "U59-L03",
   "zh": "隐性成本",
   "en": "implicit cost",
   "ipa": "/ˌɪmˈplɪsət ˈkɑst/",
   "def_zh": "没有单列在账单却由成交价格偏移或错过执行产生的经济损失。比较决定买入时的报价和实际均价，可以发现部分延迟影响。",
   "def_en": "Economic trading cost outside stated fees.",
   "ex": "The spread creates an implicit cost."
  },
  {
   "id": "T-U59-04",
   "kp": "PM-14",
   "lesson": "U59-L04",
   "zh": "成交量加权均价",
   "en": "volume weighted average price",
   "ipa": "/ˈvɑljum ˈweɪtɪd ˈævɝɪdʒ ˈpɹaɪs/",
   "def_zh": "将每笔成交价乘对应数量后求和，再除以总量。评价大额订单时需说明统计区间，若只选有利时段会扭曲比较。",
   "def_en": "Average execution price weighted by quantity.",
   "ex": "The volume weighted average price reflects trade sizes."
  },
  {
   "id": "T-U59-05",
   "kp": "PM-14",
   "lesson": "U59-L05",
   "zh": "时间加权均价",
   "en": "time weighted average price",
   "ipa": "/ˈtaɪm ˈweɪtɪd ˈævɝɪdʒ ˈpɹaɪs/",
   "def_zh": "按相等时间片或持续时长对价格加权。与按成交量衡量不同，清淡时段仍可获得相同时间权重，算法选择应考虑流动性。",
   "def_en": "Average price weighted by elapsed time.",
   "ex": "The time weighted average price uses fixed intervals."
  },
  {
   "id": "T-U59-06",
   "kp": "PM-15",
   "lesson": "U59-L06",
   "zh": "业绩归因",
   "en": "performance attribution",
   "ipa": "/pɝˈfɔɹməns ˌætɹɪbˈjuʃən/",
   "def_zh": "把组合与基准的表现差距拆成不同决策来源。单期算术方法可分资产配置、证券选择和交互项，多期结果需适当地链接。",
   "def_en": "Decomposition of relative investment results.",
   "ex": "Performance attribution separates investment decisions."
  },
  {
   "id": "T-U59-07",
   "kp": "PM-15",
   "lesson": "U59-L07",
   "zh": "配置效应",
   "en": "allocation effect",
   "ipa": "/ˌæləˈkeɪʃən ɪˈfɛkt/",
   "def_zh": "相对基准超配或低配某类别所带来的贡献。在一种常用分解中，主动权重乘该类基准收益与整体基准收益之差，超配跑赢类别贡献为正。",
   "def_en": "Impact of differing category weights.",
   "ex": "Sector weights drove the allocation effect."
  },
  {
   "id": "T-U59-08",
   "kp": "PM-15",
   "lesson": "U59-L08",
   "zh": "选择效应",
   "en": "selection effect",
   "ipa": "/səˈlɛkʃən ɪˈfɛkt/",
   "def_zh": "同一类别中组合所选证券相对类别基准的收益差带来的影响。若交互项单列，用类别基准权重乘类内超额回报来衡量。",
   "def_en": "Impact of within category security choices.",
   "ex": "Stock choices produced a positive selection effect."
  },
  {
   "id": "T-U59-09",
   "kp": "ET-3",
   "lesson": "U59-L09",
   "zh": "组合群",
   "en": "composite",
   "ipa": "/kɑmˈpɑzət/",
   "def_zh": "将遵循相似授权、目标或策略的实际投资组合按规则归在一起，用于更具代表性的业绩展示。需核对纳入与退出规则，防止只展示赢家。",
   "def_en": "Group of portfolios with similar investment strategies.",
   "ex": "A composite includes comparable portfolios."
  },
  {
   "id": "T-U59-10",
   "kp": "ET-3",
   "lesson": "U59-L10",
   "zh": "业绩展示",
   "en": "performance presentation",
   "ipa": "/pɝˈfɔɹməns ˌpɹɛzənˈteɪʃən/",
   "def_zh": "向使用者说明历史结果及计算方法的报告。核对费用、币种、期间、基准和覆盖范围；借鉴全球投资业绩标准不等于正式宣称合规。",
   "def_en": "Disclosure of investment results and methodology.",
   "ex": "A performance presentation should explain fees."
  }
 ],
 "cases": {
  "main": "一位经理年度收益高出指数3个百分点，宣传页只列冠军账户。如何区分能力、风格运气和展示偏差？<br>以下为教学模拟，按各题独立给定的数据作答。"
 },
 "summary": "<h1>交易执行、业绩归因与 GIPS</h1><p>一位经理年度收益高出指数3个百分点，宣传页只列冠军账户。如何区分能力、风格运气和展示偏差？</p><div class=\"tip\">核实组合群完整性、基准、风险和执行成本。</div><p><b>执行缺口</b>　将决策时按理想价格立即执行的模拟结果与实际结果比较得到的差额。</p><p><b>显性成本</b>　交易单据中可直接辨认的费用，如经纪佣金和交易所收费。</p><p><b>隐性成本</b>　没有单列在账单却由成交价格偏移或错过执行产生的经济损失。</p><p><b>成交量加权均价</b>　将每笔成交价乘对应数量后求和，再除以总量。</p><p><b>时间加权均价</b>　按相等时间片或持续时长对价格加权。</p><p><b>业绩归因</b>　把组合与基准的表现差距拆成不同决策来源。</p><p><b>配置效应</b>　相对基准超配或低配某类别所带来的贡献。</p><p><b>选择效应</b>　同一类别中组合所选证券相对类别基准的收益差带来的影响。</p><p><b>组合群</b>　将遵循相似授权、目标或策略的实际投资组合按规则归在一起，用于更具代表性的业绩展示。</p><p><b>业绩展示</b>　向使用者说明历史结果及计算方法的报告。</p><p>买入100股每股10元，再买300股每股12元，成交量加权均价多少？</p><div class=\"formula\">(1000+300 × (12)) ÷ 400 ≈ 11.5 元</div><p>基准行业权重20%，组合该行业超额回报5个百分点，交互项单列，选择贡献多少个百分点？</p><div class=\"formula\">0.2 × (5) ≈ 1 个百分点</div><h3>案例复盘 · 教学模拟</h3><p>基准在甲行业权重20%，组合权重30%；基准整体收益5%，甲行业基准收益10%，组合选股收益12%。</p><p>按配置、选择、交互三项拆分，甲行业配置贡献为10%×5%=0.5个百分点，选择贡献为20%×2%=0.4个百分点。</p><p>交互项为10%×2%=0.2个百分点。三项合计1.1个百分点，只代表该行业，仍要加入其他类别和费用再核对总超额。</p><p>把执行缺口单独展示，查有无重复扣费。业绩展示应说明全部可比组合、计算区间、基准、费前费后与退出账户处理。</p>",
 "weekend": {
  "minutes": 90,
  "html": "<h3>★ Brinson 业绩归因模块</h3><p>先用以下模拟数据做两个独立的单元测试，再接入真实材料。公式中 x 代表题目变化的参数，** 表示乘方。</p><p>买入100股每股10元，再买300股每股12元，成交量加权均价多少？</p><pre>(1000+300*x)/400</pre><p>(1000+300 × (12)) ÷ 400 ≈ 11.5 元</p><details><summary>买入100股每股10元，再买300股每股11元，成交量加权均价多少？</summary>(1000+300 × (11)) ÷ 400 ≈ 10.75 元</details><p>基准行业权重20%，组合该行业超额回报5个百分点，交互项单列，选择贡献多少个百分点？</p><pre>0.2*x</pre><p>0.2 × (5) ≈ 1 个百分点</p><details><summary>基准行业权重20%，组合该行业超额回报8个百分点，交互项单列，选择贡献多少个百分点？</summary>0.2 × (8) ≈ 1.6 个百分点</details><h3>研究记录</h3><p>一位经理年度收益高出指数3个百分点，宣传页只列冠军账户。如何区分能力、风格运气和展示偏差？</p><p>列出原始数据、观察日期、计量单位和缺失项。改变一个假设，比较结论。将计算与解释分开保存，记录哪条证据会使你改变判断。</p>"
 },
 "sources": [
  [
   "GIPS · Policies and procedures for firms",
   "https://www.gipsstandards.org/wp-content/uploads/2025/04/guide-for-policies-and-procedures-for-firms-2.pdf#page=19"
  ]
 ],
 "refs": "链接供案例背景或方法延伸阅读。练习数据均为模拟，未代表实际成交或投资建议。"
};
