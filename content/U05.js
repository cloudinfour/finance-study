(window.FIN = window.FIN || {units:{}}).units.U05 = {
 "id": "U05",
 "title": "风险、收益与分散化",
 "subtitle": "Portfolio Management Overview · Risk, Return & Diversification",
 "tagline": "案例推演与计算练习",
 "opening": "一位员工的工资和退休账户都依赖雇主。参考安然员工养老金案例，为什么持有几十笔同一家公司的股票仍然危险？",
 "points": [
  "PM-1",
  "PM-2"
 ],
 "lessons": [
  {
   "id": "U05-L01",
   "title": "投资目标",
   "minutes": 4,
   "html": "<div class=\"def\"><b>investment objective</b><br>The investment objective sets the horizon.</div><div class=\"hook\"><p>一位员工的工资和退休账户都依赖雇主。参考安然员工养老金案例，为什么持有几十笔同一家公司的股票仍然危险？</p></div><p>把未来用途转成金额、期限和可接受缺口。</p><p>三年后付学费与三十年后养老即使本金相同，也应分别核算何时必须变现。</p><div class=\"muted small\">所属知识点 · 组合管理概览与投资者类型</div>",
   "checks": [
    "U05-CP-01"
   ]
  },
  {
   "id": "U05-L02",
   "title": "机构投资者",
   "minutes": 4,
   "html": "<div class=\"def\"><b>institutional investor</b><br>An institutional investor may face scheduled payments.</div><p>根据组织授权管理资金的主体，往往有明确负债和治理流程。</p><p>养老金需按预计给付日安排资金，个人则还要考虑工资中断和家庭支出。</p><h3>模拟案例 · 阅读数据</h3><p>某员工退休账户60万元，其中一半是雇主股票；工资和奖金也来自同一家公司。</p><details class=\"card\"><summary>回忆上一节 · 投资目标</summary><p>把未来用途转成金额、期限和可接受缺口。三年后付学费与三十年后养老即使本金相同，也应分别核算何时必须变现。</p></details><div class=\"muted small\">所属知识点 · 组合管理概览与投资者类型</div>",
   "checks": [
    "U05-CP-02"
   ]
  },
  {
   "id": "U05-L03",
   "title": "集合基金",
   "minutes": 4,
   "html": "<div class=\"def\"><b>pooled fund</b><br>A pooled fund combines many subscriptions.</div><p>多名投资者按份额共同持有一组资产，费用和损益按产品安排分配。</p><p>持有三只跟踪同一指数的产品，账户数量增加但底层风险仍重叠。</p><h3>想一想</h3><p>如何把目标翻译成组合要求？</p><details class=\"card\"><summary>对照推理过程</summary><p>按日期列出每笔必须支付的金额，再估计稳定收入能覆盖多少。差额才是需要组合承担的责任；执行后按实际支出和收入更新。</p></details><details class=\"card\"><summary>回忆上一节 · 机构投资者</summary><p>根据组织授权管理资金的主体，往往有明确负债和治理流程。养老金需按预计给付日安排资金，个人则还要考虑工资中断和家庭支出。</p></details><div class=\"muted small\">所属知识点 · 组合管理概览与投资者类型</div>",
   "checks": [
    "U05-CP-03"
   ]
  },
  {
   "id": "U05-L04",
   "title": "人力资本",
   "minutes": 4,
   "html": "<div class=\"def\"><b>human capital</b><br>Human capital can fall with employer shares.</div><p>未来劳动收入在今天的经济价值，受就业稳定性和行业影响。</p><p>若奖金、期权与退休账户都依赖同一科技公司，一次裁员会同时打击多个收入来源。</p><details class=\"card\"><summary>回忆上一节 · 集合基金</summary><p>多名投资者按份额共同持有一组资产，费用和损益按产品安排分配。持有三只跟踪同一指数的产品，账户数量增加但底层风险仍重叠。</p></details><div class=\"muted small\">所属知识点 · 组合管理概览与投资者类型</div>",
   "checks": [
    "U05-CP-04"
   ]
  },
  {
   "id": "U05-L05",
   "title": "组合权重",
   "minutes": 5,
   "html": "<div class=\"def\"><b>portfolio weight</b><br>The portfolio weight doubled after the rally.</div><p>单项市值占组合净资产的比例，决定对收益的直接贡献。</p><p>占比四成的持仓上涨5%，其余不变时对组合贡献2个百分点。</p><h3>模拟案例 · 拆解问题</h3><details class=\"card\"><summary>回看前面的推演</summary><p>某员工退休账户60万元，其中一半是雇主股票；工资和奖金也来自同一家公司。</p></details><p>假设雇主股票跌60%，其余持仓不动，同时失去三个月工资共6万元。</p><h3>动手算 · 教学模拟</h3><p>股票预期收益8%，债券3%，股票权重40%，其余为债券。预期组合收益率是多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">3+0.05 × (40) ≈ 5 %</div></details><div class=\"muted small\">所属知识点 · 风险、收益与分散化</div>",
   "checks": [
    "U05-CP-05"
   ]
  },
  {
   "id": "U05-L06",
   "title": "组合方差",
   "minutes": 5,
   "html": "<div class=\"def\"><b>portfolio variance</b><br>Lower covariance reduces portfolio variance.</div><p>用权重对各资产方差与交叉协方差加权求和。</p><p>两项等权资产的波动都为10%，若不相关，组合波动约7.07%，不能把两项波动直接平均。</p><h3>想一想</h3><p>两资产方差怎样合成？</p><details class=\"card\"><summary>对照推理过程</summary><p>写出两项权重平方乘各自方差，再加2倍权重乘积乘协方差。最后开平方才是波动率。相关性上升时，交叉项往往是风险突增的来源。</p></details><h3>动手算 · 教学模拟</h3><p>两项等权资产各自波动10%，相关系数为0。组合波动率是多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">10 × ((1+(0)) ÷ 2)^0.5 ≈ 7.0711 %</div></details><div class=\"muted small\">所属知识点 · 风险、收益与分散化</div>",
   "checks": [
    "U05-CP-06"
   ]
  },
  {
   "id": "U05-L07",
   "title": "分散化",
   "minutes": 4,
   "html": "<div class=\"def\"><b>diversification</b><br>Diversification cannot remove every shock.</div><p>把风险安排在不同驱动因素上，让某些损失有机会相互抵消。</p><p>十家同一产业链公司仍可能受一种原料冲击，需检查共同风险来源。</p><h3>模拟案例 · 验证假设</h3><details class=\"card\"><summary>回看前面的推演</summary><p>某员工退休账户60万元，其中一半是雇主股票；工资和奖金也来自同一家公司。</p><p>假设雇主股票跌60%，其余持仓不动，同时失去三个月工资共6万元。</p></details><p>账面损失为30×60%=18万元。再考虑工资缺口，家庭短期可用资源相对原计划减少24万元。</p><details class=\"card\"><summary>回忆上一节 · 组合方差</summary><p>用权重对各资产方差与交叉协方差加权求和。两项等权资产的波动都为10%，若不相关，组合波动约7.07%，不能把两项波动直接平均。</p></details><div class=\"muted small\">所属知识点 · 风险、收益与分散化</div>",
   "checks": [
    "U05-CP-07"
   ]
  },
  {
   "id": "U05-L08",
   "title": "有效前沿",
   "minutes": 4,
   "html": "<div class=\"def\"><b>efficient frontier</b><br>Estimation errors move the efficient frontier.</div><p>在给定约束下，每一风险水平可达到的最高期望回报所形成的边界。</p><p>若另一组合风险更低且预期收益更高，原方案就被支配。</p><h3>想一想</h3><p>风险组合的最优点对所有人都一样吗？</p><details class=\"card\"><summary>对照推理过程</summary><p>在相同预期、相同无风险借贷条件等简化假设下，可先找与有效前沿相切的最高斜率组合。个人再按承受能力决定怎样与低风险资产混合。</p></details><details class=\"card\"><summary>回忆上一节 · 分散化</summary><p>把风险安排在不同驱动因素上，让某些损失有机会相互抵消。十家同一产业链公司仍可能受一种原料冲击，需检查共同风险来源。</p></details><div class=\"muted small\">所属知识点 · 风险、收益与分散化</div>",
   "checks": [
    "U05-CP-08"
   ]
  },
  {
   "id": "U05-L09",
   "title": "资本配置线",
   "minutes": 4,
   "html": "<div class=\"def\"><b>capital allocation line</b><br>The capital allocation line starts at the risk free rate.</div><p>将无风险资产与某个风险组合按不同比例混合得到的风险收益直线。</p><p>相同无风险利率下，斜率较高表示每单位波动获得更多预期超额回报。</p><details class=\"card\"><summary>回忆上一节 · 有效前沿</summary><p>在给定约束下，每一风险水平可达到的最高期望回报所形成的边界。若另一组合风险更低且预期收益更高，原方案就被支配。</p></details><div class=\"muted small\">所属知识点 · 风险、收益与分散化</div>",
   "checks": [
    "U05-CP-09"
   ]
  },
  {
   "id": "U05-L10",
   "title": "风险厌恶",
   "minutes": 5,
   "html": "<div class=\"def\"><b>risk aversion</b><br>Risk aversion affects the chosen portfolio.</div><p>面对相同预期结果时偏好更小波动，承担额外风险需要补偿。</p><p>若两人承受损失的主观意愿不同，即使面对相同有效前沿也可能选择不同配置。</p><h3>模拟案例 · 形成判断</h3><details class=\"card\"><summary>回看前面的推演</summary><p>某员工退休账户60万元，其中一半是雇主股票；工资和奖金也来自同一家公司。</p><p>假设雇主股票跌60%，其余持仓不动，同时失去三个月工资共6万元。</p><p>账面损失为30×60%=18万元。再考虑工资缺口，家庭短期可用资源相对原计划减少24万元。</p></details><p>列出收入、养老金和期权各自的共同驱动因素。计算时不要再把同一笔未来工资损失重复计入其他资产。</p><h3>回到开场问题</h3><p>一位员工的工资和退休账户都依赖雇主。参考安然员工养老金案例，为什么持有几十笔同一家公司的股票仍然危险？</p><div class=\"tip\">工资和持仓可能同时受冲击。</div><p>复盘时排除两种误读：① 分批买入已经消除公司风险；② 长期持有必然抹平集中风险。用本节笔记记录你的判断依据。</p><div class=\"muted small\">所属知识点 · 风险、收益与分散化</div>",
   "checks": [
    "U05-CP-10"
   ]
  }
 ],
 "questions": [
  {
   "id": "U05-CP-01",
   "type": "mc",
   "lesson": "U05-L01",
   "kp": "PM-1",
   "diff": 1,
   "stem": "哪一项最能解释 investment objective（投资目标）？",
   "options": [
    "单项市值占组合净资产的比例，决定对收益的直接贡献",
    "把未来用途转成金额、期限和可接受缺口",
    "将无风险资产与某个风险组合按不同比例混合得到的风险收益直线"
   ],
   "answer": 1,
   "explain": "把未来用途转成金额、期限和可接受缺口。三年后付学费与三十年后养老即使本金相同，也应分别核算何时必须变现。",
   "check": true
  },
  {
   "id": "U05-CP-02",
   "type": "mc",
   "lesson": "U05-L02",
   "kp": "PM-1",
   "diff": 1,
   "stem": "哪一项最能解释 institutional investor（机构投资者）？",
   "options": [
    "单项市值占组合净资产的比例，决定对收益的直接贡献",
    "根据组织授权管理资金的主体，往往有明确负债和治理流程",
    "把未来用途转成金额、期限和可接受缺口"
   ],
   "answer": 1,
   "explain": "根据组织授权管理资金的主体，往往有明确负债和治理流程。养老金需按预计给付日安排资金，个人则还要考虑工资中断和家庭支出。",
   "check": true
  },
  {
   "id": "U05-CP-03",
   "type": "mc",
   "lesson": "U05-L03",
   "kp": "PM-1",
   "diff": 1,
   "stem": "哪一项最能解释 pooled fund（集合基金）？",
   "options": [
    "用权重对各资产方差与交叉协方差加权求和",
    "在给定约束下，每一风险水平可达到的最高期望回报所形成的边界",
    "多名投资者按份额共同持有一组资产，费用和损益按产品安排分配"
   ],
   "answer": 2,
   "explain": "多名投资者按份额共同持有一组资产，费用和损益按产品安排分配。持有三只跟踪同一指数的产品，账户数量增加但底层风险仍重叠。",
   "check": true
  },
  {
   "id": "U05-CP-04",
   "type": "mc",
   "lesson": "U05-L04",
   "kp": "PM-1",
   "diff": 1,
   "stem": "哪一项最能解释 human capital（人力资本）？",
   "options": [
    "根据组织授权管理资金的主体，往往有明确负债和治理流程",
    "多名投资者按份额共同持有一组资产，费用和损益按产品安排分配",
    "未来劳动收入在今天的经济价值，受就业稳定性和行业影响"
   ],
   "answer": 2,
   "explain": "未来劳动收入在今天的经济价值，受就业稳定性和行业影响。若奖金、期权与退休账户都依赖同一科技公司，一次裁员会同时打击多个收入来源。",
   "check": true
  },
  {
   "id": "U05-CP-05",
   "type": "mc",
   "lesson": "U05-L05",
   "kp": "PM-2",
   "diff": 1,
   "stem": "哪一项最能解释 portfolio weight（组合权重）？",
   "options": [
    "多名投资者按份额共同持有一组资产，费用和损益按产品安排分配",
    "面对相同预期结果时偏好更小波动，承担额外风险需要补偿",
    "单项市值占组合净资产的比例，决定对收益的直接贡献"
   ],
   "answer": 2,
   "explain": "单项市值占组合净资产的比例，决定对收益的直接贡献。占比四成的持仓上涨5%，其余不变时对组合贡献2个百分点。",
   "check": true
  },
  {
   "id": "U05-CP-06",
   "type": "mc",
   "lesson": "U05-L06",
   "kp": "PM-2",
   "diff": 1,
   "stem": "哪一项最能解释 portfolio variance（组合方差）？",
   "options": [
    "未来劳动收入在今天的经济价值，受就业稳定性和行业影响",
    "面对相同预期结果时偏好更小波动，承担额外风险需要补偿",
    "用权重对各资产方差与交叉协方差加权求和"
   ],
   "answer": 2,
   "explain": "用权重对各资产方差与交叉协方差加权求和。两项等权资产的波动都为10%，若不相关，组合波动约7.07%，不能把两项波动直接平均。",
   "check": true
  },
  {
   "id": "U05-CP-07",
   "type": "mc",
   "lesson": "U05-L07",
   "kp": "PM-2",
   "diff": 1,
   "stem": "哪一项最能解释 diversification（分散化）？",
   "options": [
    "单项市值占组合净资产的比例，决定对收益的直接贡献",
    "用权重对各资产方差与交叉协方差加权求和",
    "把风险安排在不同驱动因素上，让某些损失有机会相互抵消"
   ],
   "answer": 2,
   "explain": "把风险安排在不同驱动因素上，让某些损失有机会相互抵消。十家同一产业链公司仍可能受一种原料冲击，需检查共同风险来源。",
   "check": true
  },
  {
   "id": "U05-CP-08",
   "type": "mc",
   "lesson": "U05-L08",
   "kp": "PM-2",
   "diff": 1,
   "stem": "哪一项最能解释 efficient frontier（有效前沿）？",
   "options": [
    "在给定约束下，每一风险水平可达到的最高期望回报所形成的边界",
    "未来劳动收入在今天的经济价值，受就业稳定性和行业影响",
    "多名投资者按份额共同持有一组资产，费用和损益按产品安排分配"
   ],
   "answer": 0,
   "explain": "在给定约束下，每一风险水平可达到的最高期望回报所形成的边界。若另一组合风险更低且预期收益更高，原方案就被支配。",
   "check": true
  },
  {
   "id": "U05-CP-09",
   "type": "mc",
   "lesson": "U05-L09",
   "kp": "PM-2",
   "diff": 1,
   "stem": "哪一项最能解释 capital allocation line（资本配置线）？",
   "options": [
    "用权重对各资产方差与交叉协方差加权求和",
    "将无风险资产与某个风险组合按不同比例混合得到的风险收益直线",
    "把未来用途转成金额、期限和可接受缺口"
   ],
   "answer": 1,
   "explain": "将无风险资产与某个风险组合按不同比例混合得到的风险收益直线。相同无风险利率下，斜率较高表示每单位波动获得更多预期超额回报。",
   "check": true
  },
  {
   "id": "U05-CP-10",
   "type": "mc",
   "lesson": "U05-L10",
   "kp": "PM-2",
   "diff": 1,
   "stem": "哪一项最能解释 risk aversion（风险厌恶）？",
   "options": [
    "单项市值占组合净资产的比例，决定对收益的直接贡献",
    "多名投资者按份额共同持有一组资产，费用和损益按产品安排分配",
    "面对相同预期结果时偏好更小波动，承担额外风险需要补偿"
   ],
   "answer": 2,
   "explain": "面对相同预期结果时偏好更小波动，承担额外风险需要补偿。若两人承受损失的主观意愿不同，即使面对相同有效前沿也可能选择不同配置。",
   "check": true
  },
  {
   "id": "U05-MC-01",
   "type": "mc",
   "lesson": "U05-L01",
   "kp": "PM-1",
   "diff": 2,
   "stem": "三年后付学费与三十年后养老即使本金相同，也应分别核算何时必须变现。<br>这段话对应哪个概念？",
   "options": [
    "组合方差",
    "机构投资者",
    "投资目标"
   ],
   "answer": 2,
   "explain": "<b>投资目标</b>。三年后付学费与三十年后养老即使本金相同，也应分别核算何时必须变现。<br>投资目标：把未来用途转成金额、期限和可接受缺口。<br>机构投资者：根据组织授权管理资金的主体，往往有明确负债和治理流程。<br>组合方差：用权重对各资产方差与交叉协方差加权求和。"
  },
  {
   "id": "U05-MC-02",
   "type": "mc",
   "lesson": "U05-L02",
   "kp": "PM-1",
   "diff": 2,
   "stem": "养老金需按预计给付日安排资金，个人则还要考虑工资中断和家庭支出。<br>这段话对应哪个概念？",
   "options": [
    "机构投资者",
    "组合方差",
    "集合基金"
   ],
   "answer": 0,
   "explain": "<b>机构投资者</b>。养老金需按预计给付日安排资金，个人则还要考虑工资中断和家庭支出。<br>机构投资者：根据组织授权管理资金的主体，往往有明确负债和治理流程。<br>集合基金：多名投资者按份额共同持有一组资产，费用和损益按产品安排分配。<br>组合方差：用权重对各资产方差与交叉协方差加权求和。"
  },
  {
   "id": "U05-MC-03",
   "type": "mc",
   "lesson": "U05-L03",
   "kp": "PM-1",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>A pooled fund combines many subscriptions.</i><br>其中的核心术语指什么？",
   "options": [
    "分散化",
    "集合基金",
    "资本配置线"
   ],
   "answer": 1,
   "explain": "<b>集合基金</b>。持有三只跟踪同一指数的产品，账户数量增加但底层风险仍重叠。<br>集合基金：多名投资者按份额共同持有一组资产，费用和损益按产品安排分配。<br>分散化：把风险安排在不同驱动因素上，让某些损失有机会相互抵消。<br>资本配置线：将无风险资产与某个风险组合按不同比例混合得到的风险收益直线。"
  },
  {
   "id": "U05-MC-04",
   "type": "mc",
   "lesson": "U05-L04",
   "kp": "PM-1",
   "diff": 2,
   "stem": "若奖金、期权与退休账户都依赖同一科技公司，一次裁员会同时打击多个收入来源。<br>这段话对应哪个概念？",
   "options": [
    "集合基金",
    "人力资本",
    "资本配置线"
   ],
   "answer": 1,
   "explain": "<b>人力资本</b>。若奖金、期权与退休账户都依赖同一科技公司，一次裁员会同时打击多个收入来源。<br>集合基金：多名投资者按份额共同持有一组资产，费用和损益按产品安排分配。<br>人力资本：未来劳动收入在今天的经济价值，受就业稳定性和行业影响。<br>资本配置线：将无风险资产与某个风险组合按不同比例混合得到的风险收益直线。"
  },
  {
   "id": "U05-MC-05",
   "type": "mc",
   "lesson": "U05-L05",
   "kp": "PM-2",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Position value relative to portfolio value.",
   "options": [
    "diversification",
    "investment objective",
    "portfolio weight"
   ],
   "answer": 2,
   "explain": "<b>组合权重</b>。占比四成的持仓上涨5%，其余不变时对组合贡献2个百分点。<br>投资目标：把未来用途转成金额、期限和可接受缺口。<br>组合权重：单项市值占组合净资产的比例，决定对收益的直接贡献。<br>分散化：把风险安排在不同驱动因素上，让某些损失有机会相互抵消。"
  },
  {
   "id": "U05-MC-06",
   "type": "mc",
   "lesson": "U05-L06",
   "kp": "PM-2",
   "diff": 2,
   "stem": "两项等权资产的波动都为10%，若不相关，组合波动约7.07%，不能把两项波动直接平均。<br>这段话对应哪个概念？",
   "options": [
    "组合方差",
    "有效前沿",
    "风险厌恶"
   ],
   "answer": 0,
   "explain": "<b>组合方差</b>。两项等权资产的波动都为10%，若不相关，组合波动约7.07%，不能把两项波动直接平均。<br>组合方差：用权重对各资产方差与交叉协方差加权求和。<br>有效前沿：在给定约束下，每一风险水平可达到的最高期望回报所形成的边界。<br>风险厌恶：面对相同预期结果时偏好更小波动，承担额外风险需要补偿。"
  },
  {
   "id": "U05-MC-07",
   "type": "mc",
   "lesson": "U05-L07",
   "kp": "PM-2",
   "diff": 2,
   "stem": "十家同一产业链公司仍可能受一种原料冲击，需检查共同风险来源。<br>这段话对应哪个概念？",
   "options": [
    "投资目标",
    "资本配置线",
    "分散化"
   ],
   "answer": 2,
   "explain": "<b>分散化</b>。十家同一产业链公司仍可能受一种原料冲击，需检查共同风险来源。<br>投资目标：把未来用途转成金额、期限和可接受缺口。<br>分散化：把风险安排在不同驱动因素上，让某些损失有机会相互抵消。<br>资本配置线：将无风险资产与某个风险组合按不同比例混合得到的风险收益直线。"
  },
  {
   "id": "U05-MC-08",
   "type": "mc",
   "lesson": "U05-L08",
   "kp": "PM-2",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>Estimation errors move the efficient frontier.</i><br>其中的核心术语指什么？",
   "options": [
    "有效前沿",
    "机构投资者",
    "人力资本"
   ],
   "answer": 0,
   "explain": "<b>有效前沿</b>。若另一组合风险更低且预期收益更高，原方案就被支配。<br>机构投资者：根据组织授权管理资金的主体，往往有明确负债和治理流程。<br>人力资本：未来劳动收入在今天的经济价值，受就业稳定性和行业影响。<br>有效前沿：在给定约束下，每一风险水平可达到的最高期望回报所形成的边界。"
  },
  {
   "id": "U05-MC-09",
   "type": "mc",
   "lesson": "U05-L09",
   "kp": "PM-2",
   "diff": 2,
   "stem": "相同无风险利率下，斜率较高表示每单位波动获得更多预期超额回报。<br>这段话对应哪个概念？",
   "options": [
    "组合方差",
    "风险厌恶",
    "资本配置线"
   ],
   "answer": 2,
   "explain": "<b>资本配置线</b>。相同无风险利率下，斜率较高表示每单位波动获得更多预期超额回报。<br>组合方差：用权重对各资产方差与交叉协方差加权求和。<br>资本配置线：将无风险资产与某个风险组合按不同比例混合得到的风险收益直线。<br>风险厌恶：面对相同预期结果时偏好更小波动，承担额外风险需要补偿。"
  },
  {
   "id": "U05-MC-10",
   "type": "mc",
   "lesson": "U05-L10",
   "kp": "PM-2",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Preference for less uncertainty at equal expected reward.",
   "options": [
    "risk aversion",
    "efficient frontier",
    "institutional investor"
   ],
   "answer": 0,
   "explain": "<b>风险厌恶</b>。若两人承受损失的主观意愿不同，即使面对相同有效前沿也可能选择不同配置。<br>机构投资者：根据组织授权管理资金的主体，往往有明确负债和治理流程。<br>有效前沿：在给定约束下，每一风险水平可达到的最高期望回报所形成的边界。<br>风险厌恶：面对相同预期结果时偏好更小波动，承担额外风险需要补偿。"
  },
  {
   "id": "U05-CS-01",
   "type": "mc",
   "lesson": "U05-L10",
   "kp": "PM-2",
   "diff": 3,
   "stem": "对本案例「风险、收益与分散化」，最合理的判断是什么？",
   "options": [
    "长期持有必然抹平集中风险",
    "工资和持仓可能同时受冲击",
    "分批买入已经消除公司风险"
   ],
   "answer": 1,
   "explain": "工资和持仓可能同时受冲击。把未来用途转成金额、期限和可接受缺口。三年后付学费与三十年后养老即使本金相同，也应分别核算何时必须变现。",
   "caseId": "main"
  },
  {
   "id": "U05-CS-02",
   "type": "mc",
   "lesson": "U05-L05",
   "kp": "PM-2",
   "diff": 2,
   "stem": "股票预期收益8%，债券3%，股票权重40%，其余为债券。预期组合收益率是多少？",
   "options": [
    "4%",
    "6%",
    "5%"
   ],
   "answer": 2,
   "explain": "3+0.05 × (40) ≈ 5 %",
   "caseId": "main"
  },
  {
   "id": "U05-NUM-01",
   "kp": "PM-2",
   "type": "num",
   "lesson": "U05-L05",
   "stem": "股票预期收益8%，债券3%，股票权重70%，其余为债券。预期组合收益率是多少？ 输入数值，保留两位小数。",
   "answer": 6.5,
   "tol": 0.00501,
   "unit": "%",
   "explain": "3+0.05 × (70) ≈ 6.5 %",
   "diff": 2
  },
  {
   "id": "U05-CS-03",
   "type": "mc",
   "lesson": "U05-L06",
   "kp": "PM-2",
   "diff": 2,
   "stem": "两项等权资产各自波动10%，相关系数为0。组合波动率是多少？",
   "options": [
    "5.6569%",
    "7.0711%",
    "8.4853%"
   ],
   "answer": 1,
   "explain": "10 × ((1+(0)) ÷ 2)^0.5 ≈ 7.0711 %",
   "caseId": "main"
  },
  {
   "id": "U05-NUM-02",
   "kp": "PM-2",
   "type": "num",
   "lesson": "U05-L06",
   "stem": "两项等权资产各自波动10%，相关系数为0.5。组合波动率是多少？ 输入数值，保留两位小数。",
   "answer": 8.660254,
   "tol": 0.00501,
   "unit": "%",
   "explain": "10 × ((1+(0.5)) ÷ 2)^0.5 ≈ 8.6603 %",
   "diff": 2
  },
  {
   "id": "U05-OPEN-01",
   "type": "open",
   "kp": "PM-2",
   "lesson": "U05-L10",
   "diff": 3,
   "stem": "一位员工的工资和退休账户都依赖雇主。参考安然员工养老金案例，为什么持有几十笔同一家公司的股票仍然危险？请用两条证据回应「分批买入已经消除公司风险」，并指出还需要哪些数据。",
   "reference": "工资和持仓可能同时受冲击。<br>某员工退休账户60万元，其中一半是雇主股票；工资和奖金也来自同一家公司。<br>假设雇主股票跌60%，其余持仓不动，同时失去三个月工资共6万元。<br>账面损失为30×60%=18万元。再考虑工资缺口，家庭短期可用资源相对原计划减少24万元。<br>列出收入、养老金和期权各自的共同驱动因素。计算时不要再把同一笔未来工资损失重复计入其他资产。<br>可交付成果：两资产→N 资产组合的方差计算，画有效前沿"
  }
 ],
 "cards": [
  {
   "id": "U05-C-01",
   "lesson": "U05-L01",
   "front": "三年后付学费与三十年后养老即使本金相同，也应分别核算何时必须变现。<br>这里最相关的概念是什么？",
   "back": "<b>投资目标</b> · investment objective /ɪnˈvɛstmənt əbˈdʒɛktɪv/<br>把未来用途转成金额、期限和可接受缺口。"
  },
  {
   "id": "U05-C-02",
   "lesson": "U05-L02",
   "front": "养老金需按预计给付日安排资金，个人则还要考虑工资中断和家庭支出。<br>这里最相关的概念是什么？",
   "back": "<b>机构投资者</b> · institutional investor /ˌɪnstɪˈtuʃənəl ɪnˈvɛstɚ/<br>根据组织授权管理资金的主体，往往有明确负债和治理流程。"
  },
  {
   "id": "U05-C-03",
   "lesson": "U05-L03",
   "front": "持有三只跟踪同一指数的产品，账户数量增加但底层风险仍重叠。<br>这里最相关的概念是什么？",
   "back": "<b>集合基金</b> · pooled fund /ˈpuld fʌnd/<br>多名投资者按份额共同持有一组资产，费用和损益按产品安排分配。"
  },
  {
   "id": "U05-C-04",
   "lesson": "U05-L04",
   "front": "若奖金、期权与退休账户都依赖同一科技公司，一次裁员会同时打击多个收入来源。<br>这里最相关的概念是什么？",
   "back": "<b>人力资本</b> · human capital /ˈhjumən ˈkæpətəl/<br>未来劳动收入在今天的经济价值，受就业稳定性和行业影响。"
  },
  {
   "id": "U05-C-05",
   "lesson": "U05-L05",
   "front": "占比四成的持仓上涨5%，其余不变时对组合贡献2个百分点。<br>这里最相关的概念是什么？",
   "back": "<b>组合权重</b> · portfolio weight /pɔɹtˈfoʊliˌoʊ ˈweɪt/<br>单项市值占组合净资产的比例，决定对收益的直接贡献。"
  },
  {
   "id": "U05-C-06",
   "lesson": "U05-L06",
   "front": "两项等权资产的波动都为10%，若不相关，组合波动约7.07%，不能把两项波动直接平均。<br>这里最相关的概念是什么？",
   "back": "<b>组合方差</b> · portfolio variance /pɔɹtˈfoʊliˌoʊ ˈvɛɹiəns/<br>用权重对各资产方差与交叉协方差加权求和。"
  },
  {
   "id": "U05-C-07",
   "lesson": "U05-L07",
   "front": "十家同一产业链公司仍可能受一种原料冲击，需检查共同风险来源。<br>这里最相关的概念是什么？",
   "back": "<b>分散化</b> · diversification /daɪˌvɝsəfəˈkeɪʃən/<br>把风险安排在不同驱动因素上，让某些损失有机会相互抵消。"
  },
  {
   "id": "U05-C-08",
   "lesson": "U05-L08",
   "front": "若另一组合风险更低且预期收益更高，原方案就被支配。<br>这里最相关的概念是什么？",
   "back": "<b>有效前沿</b> · efficient frontier /ɪˈfɪʃənt fɹənˈtɪɹ/<br>在给定约束下，每一风险水平可达到的最高期望回报所形成的边界。"
  },
  {
   "id": "U05-C-09",
   "lesson": "U05-L09",
   "front": "相同无风险利率下，斜率较高表示每单位波动获得更多预期超额回报。<br>这里最相关的概念是什么？",
   "back": "<b>资本配置线</b> · capital allocation line /ˈkæpətəl ˌæləˈkeɪʃən ˈlaɪn/<br>将无风险资产与某个风险组合按不同比例混合得到的风险收益直线。"
  },
  {
   "id": "U05-C-10",
   "lesson": "U05-L10",
   "front": "若两人承受损失的主观意愿不同，即使面对相同有效前沿也可能选择不同配置。<br>这里最相关的概念是什么？",
   "back": "<b>风险厌恶</b> · risk aversion /ɹɪsk əˈvɝʒən/<br>面对相同预期结果时偏好更小波动，承担额外风险需要补偿。"
  }
 ],
 "terms": [
  {
   "id": "T-U05-01",
   "kp": "PM-1",
   "lesson": "U05-L01",
   "zh": "投资目标",
   "en": "investment objective",
   "ipa": "/ɪnˈvɛstmənt əbˈdʒɛktɪv/",
   "def_zh": "把未来用途转成金额、期限和可接受缺口。三年后付学费与三十年后养老即使本金相同，也应分别核算何时必须变现。",
   "def_en": "Desired outcome for invested capital.",
   "ex": "The investment objective sets the horizon."
  },
  {
   "id": "T-U05-02",
   "kp": "PM-1",
   "lesson": "U05-L02",
   "zh": "机构投资者",
   "en": "institutional investor",
   "ipa": "/ˌɪnstɪˈtuʃənəl ɪnˈvɛstɚ/",
   "def_zh": "根据组织授权管理资金的主体，往往有明确负债和治理流程。养老金需按预计给付日安排资金，个人则还要考虑工资中断和家庭支出。",
   "def_en": "Organization managing an investment pool.",
   "ex": "An institutional investor may face scheduled payments."
  },
  {
   "id": "T-U05-03",
   "kp": "PM-1",
   "lesson": "U05-L03",
   "zh": "集合基金",
   "en": "pooled fund",
   "ipa": "/ˈpuld fʌnd/",
   "def_zh": "多名投资者按份额共同持有一组资产，费用和损益按产品安排分配。持有三只跟踪同一指数的产品，账户数量增加但底层风险仍重叠。",
   "def_en": "Vehicle combining investor contributions.",
   "ex": "A pooled fund combines many subscriptions."
  },
  {
   "id": "T-U05-04",
   "kp": "PM-1",
   "lesson": "U05-L04",
   "zh": "人力资本",
   "en": "human capital",
   "ipa": "/ˈhjumən ˈkæpətəl/",
   "def_zh": "未来劳动收入在今天的经济价值，受就业稳定性和行业影响。若奖金、期权与退休账户都依赖同一科技公司，一次裁员会同时打击多个收入来源。",
   "def_en": "Present economic value of future labor earnings.",
   "ex": "Human capital can fall with employer shares."
  },
  {
   "id": "T-U05-05",
   "kp": "PM-2",
   "lesson": "U05-L05",
   "zh": "组合权重",
   "en": "portfolio weight",
   "ipa": "/pɔɹtˈfoʊliˌoʊ ˈweɪt/",
   "def_zh": "单项市值占组合净资产的比例，决定对收益的直接贡献。占比四成的持仓上涨5%，其余不变时对组合贡献2个百分点。",
   "def_en": "Position value relative to portfolio value.",
   "ex": "The portfolio weight doubled after the rally."
  },
  {
   "id": "T-U05-06",
   "kp": "PM-2",
   "lesson": "U05-L06",
   "zh": "组合方差",
   "en": "portfolio variance",
   "ipa": "/pɔɹtˈfoʊliˌoʊ ˈvɛɹiəns/",
   "def_zh": "用权重对各资产方差与交叉协方差加权求和。两项等权资产的波动都为10%，若不相关，组合波动约7.07%，不能把两项波动直接平均。",
   "def_en": "Dispersion of returns including cross effects.",
   "ex": "Lower covariance reduces portfolio variance."
  },
  {
   "id": "T-U05-07",
   "kp": "PM-2",
   "lesson": "U05-L07",
   "zh": "分散化",
   "en": "diversification",
   "ipa": "/daɪˌvɝsəfəˈkeɪʃən/",
   "def_zh": "把风险安排在不同驱动因素上，让某些损失有机会相互抵消。十家同一产业链公司仍可能受一种原料冲击，需检查共同风险来源。",
   "def_en": "Risk reduction through varied exposures.",
   "ex": "Diversification cannot remove every shock."
  },
  {
   "id": "T-U05-08",
   "kp": "PM-2",
   "lesson": "U05-L08",
   "zh": "有效前沿",
   "en": "efficient frontier",
   "ipa": "/ɪˈfɪʃənt fɹənˈtɪɹ/",
   "def_zh": "在给定约束下，每一风险水平可达到的最高期望回报所形成的边界。若另一组合风险更低且预期收益更高，原方案就被支配。",
   "def_en": "Best attainable expected returns for given risks.",
   "ex": "Estimation errors move the efficient frontier."
  },
  {
   "id": "T-U05-09",
   "kp": "PM-2",
   "lesson": "U05-L09",
   "zh": "资本配置线",
   "en": "capital allocation line",
   "ipa": "/ˈkæpətəl ˌæləˈkeɪʃən ˈlaɪn/",
   "def_zh": "将无风险资产与某个风险组合按不同比例混合得到的风险收益直线。相同无风险利率下，斜率较高表示每单位波动获得更多预期超额回报。",
   "def_en": "Risk and return combinations with a safe asset.",
   "ex": "The capital allocation line starts at the risk free rate."
  },
  {
   "id": "T-U05-10",
   "kp": "PM-2",
   "lesson": "U05-L10",
   "zh": "风险厌恶",
   "en": "risk aversion",
   "ipa": "/ɹɪsk əˈvɝʒən/",
   "def_zh": "面对相同预期结果时偏好更小波动，承担额外风险需要补偿。若两人承受损失的主观意愿不同，即使面对相同有效前沿也可能选择不同配置。",
   "def_en": "Preference for less uncertainty at equal expected reward.",
   "ex": "Risk aversion affects the chosen portfolio."
  }
 ],
 "cases": {
  "main": "一位员工的工资和退休账户都依赖雇主。参考安然员工养老金案例，为什么持有几十笔同一家公司的股票仍然危险？<br>以下为教学模拟，按各题独立给定的数据作答。"
 },
 "summary": "<h1>风险、收益与分散化</h1><p>一位员工的工资和退休账户都依赖雇主。参考安然员工养老金案例，为什么持有几十笔同一家公司的股票仍然危险？</p><div class=\"tip\">工资和持仓可能同时受冲击。</div><p><b>投资目标</b>　把未来用途转成金额、期限和可接受缺口。</p><p><b>机构投资者</b>　根据组织授权管理资金的主体，往往有明确负债和治理流程。</p><p><b>集合基金</b>　多名投资者按份额共同持有一组资产，费用和损益按产品安排分配。</p><p><b>人力资本</b>　未来劳动收入在今天的经济价值，受就业稳定性和行业影响。</p><p><b>组合权重</b>　单项市值占组合净资产的比例，决定对收益的直接贡献。</p><p><b>组合方差</b>　用权重对各资产方差与交叉协方差加权求和。</p><p><b>分散化</b>　把风险安排在不同驱动因素上，让某些损失有机会相互抵消。</p><p><b>有效前沿</b>　在给定约束下，每一风险水平可达到的最高期望回报所形成的边界。</p><p><b>资本配置线</b>　将无风险资产与某个风险组合按不同比例混合得到的风险收益直线。</p><p><b>风险厌恶</b>　面对相同预期结果时偏好更小波动，承担额外风险需要补偿。</p><p>股票预期收益8%，债券3%，股票权重40%，其余为债券。预期组合收益率是多少？</p><div class=\"formula\">3+0.05 × (40) ≈ 5 %</div><p>两项等权资产各自波动10%，相关系数为0。组合波动率是多少？</p><div class=\"formula\">10 × ((1+(0)) ÷ 2)^0.5 ≈ 7.0711 %</div><h3>案例复盘 · 教学模拟</h3><p>某员工退休账户60万元，其中一半是雇主股票；工资和奖金也来自同一家公司。</p><p>假设雇主股票跌60%，其余持仓不动，同时失去三个月工资共6万元。</p><p>账面损失为30×60%=18万元。再考虑工资缺口，家庭短期可用资源相对原计划减少24万元。</p><p>列出收入、养老金和期权各自的共同驱动因素。计算时不要再把同一笔未来工资损失重复计入其他资产。</p>",
 "weekend": {
  "minutes": 90,
  "html": "<h3>两资产→N 资产组合的方差计算，画有效前沿</h3><p>先用以下模拟数据做两个独立的单元测试，再接入真实材料。公式中 x 代表题目变化的参数，** 表示乘方。</p><p>股票预期收益8%，债券3%，股票权重40%，其余为债券。预期组合收益率是多少？</p><pre>3+0.05*x</pre><p>3+0.05 × (40) ≈ 5 %</p><details><summary>股票预期收益8%，债券3%，股票权重70%，其余为债券。预期组合收益率是多少？</summary>3+0.05 × (70) ≈ 6.5 %</details><p>两项等权资产各自波动10%，相关系数为0。组合波动率是多少？</p><pre>10*((1+x)/2)**0.5</pre><p>10 × ((1+(0)) ÷ 2)^0.5 ≈ 7.0711 %</p><details><summary>两项等权资产各自波动10%，相关系数为0.5。组合波动率是多少？</summary>10 × ((1+(0.5)) ÷ 2)^0.5 ≈ 8.6603 %</details><h3>研究记录</h3><p>一位员工的工资和退休账户都依赖雇主。参考安然员工养老金案例，为什么持有几十笔同一家公司的股票仍然危险？</p><p>列出原始数据、观察日期、计量单位和缺失项。改变一个假设，比较结论。将计算与解释分开保存，记录哪条证据会使你改变判断。</p>"
 },
 "sources": [
  [
   "GAO-02-480T Private Pensions: Key Issues to Consider Following the Enron Collapse",
   "https://www.gao.gov/assets/gao-02-480t.pdf#page=8"
  ]
 ],
 "refs": "链接供案例背景或方法延伸阅读。练习数据均为模拟，未代表实际成交或投资建议。"
};
