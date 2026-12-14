(window.FIN = window.FIN || {units:{}}).units.U56 = {
 "id": "U56",
 "title": "权益组合管理与价值投资框架",
 "subtitle": "Equity Portfolio Management · Value Investing Framework",
 "tagline": "案例推演与计算练习",
 "opening": "观察伯克希尔历年报告中的苹果持仓。能否因为知名机构曾持有，就推断今天的价格适合自己的组合？",
 "points": [
  "EQ-12",
  "EQ-13"
 ],
 "lessons": [
  {
   "id": "U56-L01",
   "title": "指数复制",
   "minutes": 4,
   "html": "<div class=\"def\"><b>index replication</b><br>Index replication incurs trading costs.</div><div class=\"hook\"><p>观察伯克希尔历年报告中的苹果持仓。能否因为知名机构曾持有，就推断今天的价格适合自己的组合？</p></div><p>通过持有成分股或代表性样本来实现基准表现。</p><p>完全复制减轻抽样误差，但不活跃股票、调样和费用仍会带来偏离。</p><div class=\"muted small\">所属知识点 · 权益组合管理</div>",
   "checks": [
    "U56-CP-01"
   ]
  },
  {
   "id": "U56-L02",
   "title": "抽样复制",
   "minutes": 4,
   "html": "<div class=\"def\"><b>sampling</b><br>Sampling can reduce transaction costs.</div><p>选取部分成分使组合行业、规模及因子特征接近目标指数。</p><p>节省成本的同时会留下未纳入股票的特有风险，需要跟踪偏离。</p><h3>模拟案例 · 阅读数据</h3><p>假设企业每股可分配现金5元，要求回报10%。若长期零增长，永续现金流模型值50元；若下一期仍是5元、之后增长4%，模型值约83.33元。</p><details class=\"card\"><summary>回忆上一节 · 指数复制</summary><p>通过持有成分股或代表性样本来实现基准表现。完全复制减轻抽样误差，但不活跃股票、调样和费用仍会带来偏离。</p></details><div class=\"muted small\">所属知识点 · 权益组合管理</div>",
   "checks": [
    "U56-CP-02"
   ]
  },
  {
   "id": "U56-L03",
   "title": "主动份额",
   "minutes": 5,
   "html": "<div class=\"def\"><b>active share</b><br>Active share measures holdings differences.</div><p>组合和基准各证券权重差绝对值之和的一半。</p><p>它度量持仓差异，不衡量投资能力，两只持仓不同的组合仍可具有相似风险。</p><h3>想一想</h3><p>主动份额和跟踪误差能否给出不同结论？</p><details class=\"card\"><summary>对照推理过程</summary><p>两只行业内相近公司互换会改变持仓差异，但若收益高度相关，跟踪误差可能较小。分别检查证券名称与风险因子。</p></details><h3>动手算 · 教学模拟</h3><p>两只股票组成全部组合，基准各50%，组合甲占65%，其余为乙，甲超配。主动份额多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">(65)-50 ≈ 15 %</div></details><div class=\"muted small\">所属知识点 · 权益组合管理</div>",
   "checks": [
    "U56-CP-03"
   ]
  },
  {
   "id": "U56-L04",
   "title": "因子投资",
   "minutes": 4,
   "html": "<div class=\"def\"><b>factor investing</b><br>Factor investing changes style exposure.</div><p>按有经济含义的共同特征系统配置证券。</p><p>规则化价值或质量指数仍可能集中在特定行业，需要识别背后的共同风险。</p><details class=\"card\"><summary>回忆上一节 · 主动份额</summary><p>组合和基准各证券权重差绝对值之和的一半。它度量持仓差异，不衡量投资能力，两只持仓不同的组合仍可具有相似风险。</p></details><div class=\"muted small\">所属知识点 · 权益组合管理</div>",
   "checks": [
    "U56-CP-04"
   ]
  },
  {
   "id": "U56-L05",
   "title": "基本面分析",
   "minutes": 4,
   "html": "<div class=\"def\"><b>fundamental analysis</b><br>Fundamental analysis connects operations and value.</div><p>根据业务模式、竞争地位、财务状况和现金流判断资产价值。</p><p>分析手机企业时可分解活跃设备、换机周期、服务收入和获客成本。</p><h3>模拟案例 · 拆解问题</h3><details class=\"card\"><summary>回看前面的推演</summary><p>假设企业每股可分配现金5元，要求回报10%。若长期零增长，永续现金流模型值50元；若下一期仍是5元、之后增长4%，模型值约83.33元。</p></details><p>同样的企业，单改一个增长假设，估值就相差三十多元。先写清增长需要多少再投资和新增客户。</p><details class=\"card\"><summary>回忆上一节 · 因子投资</summary><p>按有经济含义的共同特征系统配置证券。规则化价值或质量指数仍可能集中在特定行业，需要识别背后的共同风险。</p></details><div class=\"muted small\">所属知识点 · 权益组合管理</div>",
   "checks": [
    "U56-CP-05"
   ]
  },
  {
   "id": "U56-L06",
   "title": "经济护城河",
   "minutes": 4,
   "html": "<div class=\"def\"><b>economic moat</b><br>Switching costs may support an economic moat.</div><p>让企业较长时间维持超额资本回报的结构性优势。</p><p>检验用户转换成本时应看续费率、提价后流失和替代品，而不能只统计品牌知名度。</p><h3>想一想</h3><p>规则化因子指数是纯被动吗？</p><details class=\"card\"><summary>对照推理过程</summary><p>执行可能按规则被动跟踪，但规则本身决定风格、筛选和换手。比较普通市值指数时应披露由哪些主动设计造成差异。</p></details><details class=\"card\"><summary>回忆上一节 · 基本面分析</summary><p>根据业务模式、竞争地位、财务状况和现金流判断资产价值。分析手机企业时可分解活跃设备、换机周期、服务收入和获客成本。</p></details><div class=\"muted small\">所属知识点 · 价值投资框架</div>",
   "checks": [
    "U56-CP-06"
   ]
  },
  {
   "id": "U56-L07",
   "title": "能力圈",
   "minutes": 4,
   "html": "<div class=\"def\"><b>circle of competence</b><br>The analyst stayed within her circle of competence.</div><p>能够理解盈利驱动、关键风险和证伪条件的研究边界。</p><p>会编程不代表能预测硬件供应链毛利，对无法验证的参数应标注范围。</p><h3>模拟案例 · 验证假设</h3><details class=\"card\"><summary>回看前面的推演</summary><p>假设企业每股可分配现金5元，要求回报10%。若长期零增长，永续现金流模型值50元；若下一期仍是5元、之后增长4%，模型值约83.33元。</p><p>同样的企业，单改一个增长假设，估值就相差三十多元。先写清增长需要多少再投资和新增客户。</p></details><p>从股东信与年报分开提取历史持仓、实际经营数据和你的估计。若竞争使续费率下降，再做一次反向估值。</p><details class=\"card\"><summary>回忆上一节 · 经济护城河</summary><p>让企业较长时间维持超额资本回报的结构性优势。检验用户转换成本时应看续费率、提价后流失和替代品，而不能只统计品牌知名度。</p></details><div class=\"muted small\">所属知识点 · 价值投资框架</div>",
   "checks": [
    "U56-CP-07"
   ]
  },
  {
   "id": "U56-L08",
   "title": "逆向投资",
   "minutes": 4,
   "html": "<div class=\"def\"><b>contrarian investing</b><br>Contrarian investing needs independent evidence.</div><p>在有独立证据显示共识可能错误时形成不同判断。</p><p>价格大跌只提供调查线索，若现金流同步恶化，便宜可能只是表象。</p><h3>想一想</h3><p>长期复利需要什么条件？</p><details class=\"card\"><summary>对照推理过程</summary><p>若企业把利润不断投入新项目，增长取决于新增资本回报而非历史平均回报。低于资本成本的扩张可能扩大企业规模却损害每股价值。</p></details><details class=\"card\"><summary>回忆上一节 · 能力圈</summary><p>能够理解盈利驱动、关键风险和证伪条件的研究边界。会编程不代表能预测硬件供应链毛利，对无法验证的参数应标注范围。</p></details><div class=\"muted small\">所属知识点 · 价值投资框架</div>",
   "checks": [
    "U56-CP-08"
   ]
  },
  {
   "id": "U56-L09",
   "title": "价值陷阱",
   "minutes": 4,
   "html": "<div class=\"def\"><b>value trap</b><br>Obsolete inventory created a value trap.</div><p>表观估值低但盈利或资产持续恶化，使预想价值难以兑现的情形。</p><p>用正常化现金流重算并检查维持业务所需资本，可以识别部分风险。</p><details class=\"card\"><summary>回忆上一节 · 逆向投资</summary><p>在有独立证据显示共识可能错误时形成不同判断。价格大跌只提供调查线索，若现金流同步恶化，便宜可能只是表象。</p></details><div class=\"muted small\">所属知识点 · 价值投资框架</div>",
   "checks": [
    "U56-CP-09"
   ]
  },
  {
   "id": "U56-L10",
   "title": "仓位规模管理",
   "minutes": 5,
   "html": "<div class=\"def\"><b>position sizing</b><br>Position sizing limits damage from errors.</div><p>依据风险预算、估计误差、相关性和流动性决定单个观点的资本占用。</p><p>即使长期看好，也应检验主要假设失效时对整体目标的影响。</p><h3>模拟案例 · 形成判断</h3><details class=\"card\"><summary>回看前面的推演</summary><p>假设企业每股可分配现金5元，要求回报10%。若长期零增长，永续现金流模型值50元；若下一期仍是5元、之后增长4%，模型值约83.33元。</p><p>同样的企业，单改一个增长假设，估值就相差三十多元。先写清增长需要多少再投资和新增客户。</p><p>从股东信与年报分开提取历史持仓、实际经营数据和你的估计。若竞争使续费率下降，再做一次反向估值。</p></details><p>将行业、风格和单一公司风险纳入组合复盘。历史成功案例只能提供研究线索，不能替代当前的价格和约束。</p><h3>动手算 · 教学模拟</h3><p>一只持仓占净值8%，其价格下跌30%，其他不变，拖累组合多少个百分点？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">0.3 × (8) ≈ 2.4 个百分点</div></details><div class=\"muted small\">所属知识点 · 价值投资框架</div>",
   "checks": [
    "U56-CP-10"
   ]
  }
 ],
 "questions": [
  {
   "id": "U56-CP-01",
   "type": "mc",
   "lesson": "U56-L01",
   "kp": "EQ-12",
   "diff": 1,
   "stem": "哪一项最能解释 index replication（指数复制）？",
   "options": [
    "能够理解盈利驱动、关键风险和证伪条件的研究边界",
    "通过持有成分股或代表性样本来实现基准表现",
    "让企业较长时间维持超额资本回报的结构性优势"
   ],
   "answer": 1,
   "explain": "通过持有成分股或代表性样本来实现基准表现。完全复制减轻抽样误差，但不活跃股票、调样和费用仍会带来偏离。",
   "check": true
  },
  {
   "id": "U56-CP-02",
   "type": "mc",
   "lesson": "U56-L02",
   "kp": "EQ-12",
   "diff": 1,
   "stem": "哪一项最能解释 sampling（抽样复制）？",
   "options": [
    "通过持有成分股或代表性样本来实现基准表现",
    "根据业务模式、竞争地位、财务状况和现金流判断资产价值",
    "选取部分成分使组合行业、规模及因子特征接近目标指数"
   ],
   "answer": 2,
   "explain": "选取部分成分使组合行业、规模及因子特征接近目标指数。节省成本的同时会留下未纳入股票的特有风险，需要跟踪偏离。",
   "check": true
  },
  {
   "id": "U56-CP-03",
   "type": "mc",
   "lesson": "U56-L03",
   "kp": "EQ-12",
   "diff": 1,
   "stem": "哪一项最能解释 active share（主动份额）？",
   "options": [
    "通过持有成分股或代表性样本来实现基准表现",
    "在有独立证据显示共识可能错误时形成不同判断",
    "组合和基准各证券权重差绝对值之和的一半"
   ],
   "answer": 2,
   "explain": "组合和基准各证券权重差绝对值之和的一半。它度量持仓差异，不衡量投资能力，两只持仓不同的组合仍可具有相似风险。",
   "check": true
  },
  {
   "id": "U56-CP-04",
   "type": "mc",
   "lesson": "U56-L04",
   "kp": "EQ-12",
   "diff": 1,
   "stem": "哪一项最能解释 factor investing（因子投资）？",
   "options": [
    "根据业务模式、竞争地位、财务状况和现金流判断资产价值",
    "组合和基准各证券权重差绝对值之和的一半",
    "按有经济含义的共同特征系统配置证券"
   ],
   "answer": 2,
   "explain": "按有经济含义的共同特征系统配置证券。规则化价值或质量指数仍可能集中在特定行业，需要识别背后的共同风险。",
   "check": true
  },
  {
   "id": "U56-CP-05",
   "type": "mc",
   "lesson": "U56-L05",
   "kp": "EQ-12",
   "diff": 1,
   "stem": "哪一项最能解释 fundamental analysis（基本面分析）？",
   "options": [
    "按有经济含义的共同特征系统配置证券",
    "根据业务模式、竞争地位、财务状况和现金流判断资产价值",
    "依据风险预算、估计误差、相关性和流动性决定单个观点的资本占用"
   ],
   "answer": 1,
   "explain": "根据业务模式、竞争地位、财务状况和现金流判断资产价值。分析手机企业时可分解活跃设备、换机周期、服务收入和获客成本。",
   "check": true
  },
  {
   "id": "U56-CP-06",
   "type": "mc",
   "lesson": "U56-L06",
   "kp": "EQ-13",
   "diff": 1,
   "stem": "哪一项最能解释 economic moat（经济护城河）？",
   "options": [
    "在有独立证据显示共识可能错误时形成不同判断",
    "让企业较长时间维持超额资本回报的结构性优势",
    "组合和基准各证券权重差绝对值之和的一半"
   ],
   "answer": 1,
   "explain": "让企业较长时间维持超额资本回报的结构性优势。检验用户转换成本时应看续费率、提价后流失和替代品，而不能只统计品牌知名度。",
   "check": true
  },
  {
   "id": "U56-CP-07",
   "type": "mc",
   "lesson": "U56-L07",
   "kp": "EQ-13",
   "diff": 1,
   "stem": "哪一项最能解释 circle of competence（能力圈）？",
   "options": [
    "按有经济含义的共同特征系统配置证券",
    "组合和基准各证券权重差绝对值之和的一半",
    "能够理解盈利驱动、关键风险和证伪条件的研究边界"
   ],
   "answer": 2,
   "explain": "能够理解盈利驱动、关键风险和证伪条件的研究边界。会编程不代表能预测硬件供应链毛利，对无法验证的参数应标注范围。",
   "check": true
  },
  {
   "id": "U56-CP-08",
   "type": "mc",
   "lesson": "U56-L08",
   "kp": "EQ-13",
   "diff": 1,
   "stem": "哪一项最能解释 contrarian investing（逆向投资）？",
   "options": [
    "在有独立证据显示共识可能错误时形成不同判断",
    "组合和基准各证券权重差绝对值之和的一半",
    "表观估值低但盈利或资产持续恶化，使预想价值难以兑现的情形"
   ],
   "answer": 0,
   "explain": "在有独立证据显示共识可能错误时形成不同判断。价格大跌只提供调查线索，若现金流同步恶化，便宜可能只是表象。",
   "check": true
  },
  {
   "id": "U56-CP-09",
   "type": "mc",
   "lesson": "U56-L09",
   "kp": "EQ-13",
   "diff": 1,
   "stem": "哪一项最能解释 value trap（价值陷阱）？",
   "options": [
    "表观估值低但盈利或资产持续恶化，使预想价值难以兑现的情形",
    "通过持有成分股或代表性样本来实现基准表现",
    "依据风险预算、估计误差、相关性和流动性决定单个观点的资本占用"
   ],
   "answer": 0,
   "explain": "表观估值低但盈利或资产持续恶化，使预想价值难以兑现的情形。用正常化现金流重算并检查维持业务所需资本，可以识别部分风险。",
   "check": true
  },
  {
   "id": "U56-CP-10",
   "type": "mc",
   "lesson": "U56-L10",
   "kp": "EQ-13",
   "diff": 1,
   "stem": "哪一项最能解释 position sizing（仓位规模管理）？",
   "options": [
    "通过持有成分股或代表性样本来实现基准表现",
    "依据风险预算、估计误差、相关性和流动性决定单个观点的资本占用",
    "表观估值低但盈利或资产持续恶化，使预想价值难以兑现的情形"
   ],
   "answer": 1,
   "explain": "依据风险预算、估计误差、相关性和流动性决定单个观点的资本占用。即使长期看好，也应检验主要假设失效时对整体目标的影响。",
   "check": true
  },
  {
   "id": "U56-MC-01",
   "type": "mc",
   "lesson": "U56-L01",
   "kp": "EQ-12",
   "diff": 2,
   "stem": "完全复制减轻抽样误差，但不活跃股票、调样和费用仍会带来偏离。<br>这段话对应哪个概念？",
   "options": [
    "价值陷阱",
    "指数复制",
    "逆向投资"
   ],
   "answer": 1,
   "explain": "<b>指数复制</b>。完全复制减轻抽样误差，但不活跃股票、调样和费用仍会带来偏离。<br>指数复制：通过持有成分股或代表性样本来实现基准表现。<br>逆向投资：在有独立证据显示共识可能错误时形成不同判断。<br>价值陷阱：表观估值低但盈利或资产持续恶化，使预想价值难以兑现的情形。"
  },
  {
   "id": "U56-MC-02",
   "type": "mc",
   "lesson": "U56-L02",
   "kp": "EQ-12",
   "diff": 2,
   "stem": "节省成本的同时会留下未纳入股票的特有风险，需要跟踪偏离。<br>这段话对应哪个概念？",
   "options": [
    "能力圈",
    "价值陷阱",
    "抽样复制"
   ],
   "answer": 2,
   "explain": "<b>抽样复制</b>。节省成本的同时会留下未纳入股票的特有风险，需要跟踪偏离。<br>抽样复制：选取部分成分使组合行业、规模及因子特征接近目标指数。<br>能力圈：能够理解盈利驱动、关键风险和证伪条件的研究边界。<br>价值陷阱：表观估值低但盈利或资产持续恶化，使预想价值难以兑现的情形。"
  },
  {
   "id": "U56-MC-03",
   "type": "mc",
   "lesson": "U56-L03",
   "kp": "EQ-12",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>Active share measures holdings differences.</i><br>其中的核心术语指什么？",
   "options": [
    "主动份额",
    "仓位规模管理",
    "价值陷阱"
   ],
   "answer": 0,
   "explain": "<b>主动份额</b>。它度量持仓差异，不衡量投资能力，两只持仓不同的组合仍可具有相似风险。<br>主动份额：组合和基准各证券权重差绝对值之和的一半。<br>价值陷阱：表观估值低但盈利或资产持续恶化，使预想价值难以兑现的情形。<br>仓位规模管理：依据风险预算、估计误差、相关性和流动性决定单个观点的资本占用。"
  },
  {
   "id": "U56-MC-04",
   "type": "mc",
   "lesson": "U56-L04",
   "kp": "EQ-12",
   "diff": 2,
   "stem": "规则化价值或质量指数仍可能集中在特定行业，需要识别背后的共同风险。<br>这段话对应哪个概念？",
   "options": [
    "主动份额",
    "基本面分析",
    "因子投资"
   ],
   "answer": 2,
   "explain": "<b>因子投资</b>。规则化价值或质量指数仍可能集中在特定行业，需要识别背后的共同风险。<br>主动份额：组合和基准各证券权重差绝对值之和的一半。<br>因子投资：按有经济含义的共同特征系统配置证券。<br>基本面分析：根据业务模式、竞争地位、财务状况和现金流判断资产价值。"
  },
  {
   "id": "U56-MC-05",
   "type": "mc",
   "lesson": "U56-L05",
   "kp": "EQ-12",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Assessment of business economics and financial position.",
   "options": [
    "fundamental analysis",
    "index replication",
    "active share"
   ],
   "answer": 0,
   "explain": "<b>基本面分析</b>。分析手机企业时可分解活跃设备、换机周期、服务收入和获客成本。<br>指数复制：通过持有成分股或代表性样本来实现基准表现。<br>主动份额：组合和基准各证券权重差绝对值之和的一半。<br>基本面分析：根据业务模式、竞争地位、财务状况和现金流判断资产价值。"
  },
  {
   "id": "U56-MC-06",
   "type": "mc",
   "lesson": "U56-L06",
   "kp": "EQ-13",
   "diff": 2,
   "stem": "检验用户转换成本时应看续费率、提价后流失和替代品，而不能只统计品牌知名度。<br>这段话对应哪个概念？",
   "options": [
    "基本面分析",
    "主动份额",
    "经济护城河"
   ],
   "answer": 2,
   "explain": "<b>经济护城河</b>。检验用户转换成本时应看续费率、提价后流失和替代品，而不能只统计品牌知名度。<br>主动份额：组合和基准各证券权重差绝对值之和的一半。<br>基本面分析：根据业务模式、竞争地位、财务状况和现金流判断资产价值。<br>经济护城河：让企业较长时间维持超额资本回报的结构性优势。"
  },
  {
   "id": "U56-MC-07",
   "type": "mc",
   "lesson": "U56-L07",
   "kp": "EQ-13",
   "diff": 2,
   "stem": "会编程不代表能预测硬件供应链毛利，对无法验证的参数应标注范围。<br>这段话对应哪个概念？",
   "options": [
    "主动份额",
    "能力圈",
    "指数复制"
   ],
   "answer": 1,
   "explain": "<b>能力圈</b>。会编程不代表能预测硬件供应链毛利，对无法验证的参数应标注范围。<br>指数复制：通过持有成分股或代表性样本来实现基准表现。<br>主动份额：组合和基准各证券权重差绝对值之和的一半。<br>能力圈：能够理解盈利驱动、关键风险和证伪条件的研究边界。"
  },
  {
   "id": "U56-MC-08",
   "type": "mc",
   "lesson": "U56-L08",
   "kp": "EQ-13",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>Contrarian investing needs independent evidence.</i><br>其中的核心术语指什么？",
   "options": [
    "逆向投资",
    "仓位规模管理",
    "主动份额"
   ],
   "answer": 0,
   "explain": "<b>逆向投资</b>。价格大跌只提供调查线索，若现金流同步恶化，便宜可能只是表象。<br>主动份额：组合和基准各证券权重差绝对值之和的一半。<br>逆向投资：在有独立证据显示共识可能错误时形成不同判断。<br>仓位规模管理：依据风险预算、估计误差、相关性和流动性决定单个观点的资本占用。"
  },
  {
   "id": "U56-MC-09",
   "type": "mc",
   "lesson": "U56-L09",
   "kp": "EQ-13",
   "diff": 2,
   "stem": "用正常化现金流重算并检查维持业务所需资本，可以识别部分风险。<br>这段话对应哪个概念？",
   "options": [
    "指数复制",
    "价值陷阱",
    "基本面分析"
   ],
   "answer": 1,
   "explain": "<b>价值陷阱</b>。用正常化现金流重算并检查维持业务所需资本，可以识别部分风险。<br>指数复制：通过持有成分股或代表性样本来实现基准表现。<br>基本面分析：根据业务模式、竞争地位、财务状况和现金流判断资产价值。<br>价值陷阱：表观估值低但盈利或资产持续恶化，使预想价值难以兑现的情形。"
  },
  {
   "id": "U56-MC-10",
   "type": "mc",
   "lesson": "U56-L10",
   "kp": "EQ-13",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Determination of capital assigned to a holding.",
   "options": [
    "factor investing",
    "position sizing",
    "index replication"
   ],
   "answer": 1,
   "explain": "<b>仓位规模管理</b>。即使长期看好，也应检验主要假设失效时对整体目标的影响。<br>指数复制：通过持有成分股或代表性样本来实现基准表现。<br>因子投资：按有经济含义的共同特征系统配置证券。<br>仓位规模管理：依据风险预算、估计误差、相关性和流动性决定单个观点的资本占用。"
  },
  {
   "id": "U56-CS-01",
   "type": "mc",
   "lesson": "U56-L10",
   "kp": "EQ-13",
   "diff": 3,
   "stem": "对本案例「权益组合管理与价值投资框架」，最合理的判断是什么？",
   "options": [
    "历史持仓披露等于当前买价建议",
    "知名品牌无须分析价格",
    "独立估算现金流、机会成本和集中风险"
   ],
   "answer": 2,
   "explain": "独立估算现金流、机会成本和集中风险。通过持有成分股或代表性样本来实现基准表现。完全复制减轻抽样误差，但不活跃股票、调样和费用仍会带来偏离。",
   "caseId": "main"
  },
  {
   "id": "U56-CS-02",
   "type": "mc",
   "lesson": "U56-L03",
   "kp": "EQ-12",
   "diff": 2,
   "stem": "两只股票组成全部组合，基准各50%，组合甲占65%，其余为乙，甲超配。主动份额多少？",
   "options": [
    "12%",
    "9%",
    "15%"
   ],
   "answer": 2,
   "explain": "(65)-50 ≈ 15 %",
   "caseId": "main"
  },
  {
   "id": "U56-NUM-01",
   "kp": "EQ-12",
   "type": "num",
   "lesson": "U56-L03",
   "stem": "两只股票组成全部组合，基准各50%，组合甲占80%，其余为乙，甲超配。主动份额多少？ 输入数值，保留两位小数。",
   "answer": 30.0,
   "tol": 0.00501,
   "unit": "%",
   "explain": "(80)-50 ≈ 30 %",
   "diff": 2
  },
  {
   "id": "U56-CS-03",
   "type": "mc",
   "lesson": "U56-L10",
   "kp": "EQ-13",
   "diff": 2,
   "stem": "一只持仓占净值8%，其价格下跌30%，其他不变，拖累组合多少个百分点？",
   "options": [
    "2.4个百分点",
    "1.92个百分点",
    "1.44个百分点"
   ],
   "answer": 0,
   "explain": "0.3 × (8) ≈ 2.4 个百分点",
   "caseId": "main"
  },
  {
   "id": "U56-NUM-02",
   "kp": "EQ-13",
   "type": "num",
   "lesson": "U56-L10",
   "stem": "一只持仓占净值15%，其价格下跌30%，其他不变，拖累组合多少个百分点？ 输入数值，保留两位小数。",
   "answer": 4.5,
   "tol": 0.00501,
   "unit": "个百分点",
   "explain": "0.3 × (15) ≈ 4.5 个百分点",
   "diff": 2
  },
  {
   "id": "U56-OPEN-01",
   "type": "open",
   "kp": "EQ-13",
   "lesson": "U56-L10",
   "diff": 3,
   "stem": "观察伯克希尔历年报告中的苹果持仓。能否因为知名机构曾持有，就推断今天的价格适合自己的组合？请用两条证据回应「历史持仓披露等于当前买价建议」，并指出还需要哪些数据。",
   "reference": "独立估算现金流、机会成本和集中风险。<br>假设企业每股可分配现金5元，要求回报10%。若长期零增长，永续现金流模型值50元；若下一期仍是5元、之后增长4%，模型值约83.33元。<br>同样的企业，单改一个增长假设，估值就相差三十多元。先写清增长需要多少再投资和新增客户。<br>从股东信与年报分开提取历史持仓、实际经营数据和你的估计。若竞争使续费率下降，再做一次反向估值。<br>将行业、风格和单一公司风险纳入组合复盘。历史成功案例只能提供研究线索，不能替代当前的价格和约束。<br>可交付成果：因子暴露分析：你的组合偏向哪些风格"
  }
 ],
 "cards": [
  {
   "id": "U56-C-01",
   "lesson": "U56-L01",
   "front": "完全复制减轻抽样误差，但不活跃股票、调样和费用仍会带来偏离。<br>这里最相关的概念是什么？",
   "back": "<b>指数复制</b> · index replication /ˈɪndɛks ˌɹɛpləˈkeɪʃən/<br>通过持有成分股或代表性样本来实现基准表现。"
  },
  {
   "id": "U56-C-02",
   "lesson": "U56-L02",
   "front": "节省成本的同时会留下未纳入股票的特有风险，需要跟踪偏离。<br>这里最相关的概念是什么？",
   "back": "<b>抽样复制</b> · sampling /ˈsæmplɪŋ/<br>选取部分成分使组合行业、规模及因子特征接近目标指数。"
  },
  {
   "id": "U56-C-03",
   "lesson": "U56-L03",
   "front": "它度量持仓差异，不衡量投资能力，两只持仓不同的组合仍可具有相似风险。<br>这里最相关的概念是什么？",
   "back": "<b>主动份额</b> · active share /ˈæktɪv ˈʃɛɹ/<br>组合和基准各证券权重差绝对值之和的一半。"
  },
  {
   "id": "U56-C-04",
   "lesson": "U56-L04",
   "front": "规则化价值或质量指数仍可能集中在特定行业，需要识别背后的共同风险。<br>这里最相关的概念是什么？",
   "back": "<b>因子投资</b> · factor investing /ˈfæktɝ ˌɪnˈvɛstɪŋ/<br>按有经济含义的共同特征系统配置证券。"
  },
  {
   "id": "U56-C-05",
   "lesson": "U56-L05",
   "front": "分析手机企业时可分解活跃设备、换机周期、服务收入和获客成本。<br>这里最相关的概念是什么？",
   "back": "<b>基本面分析</b> · fundamental analysis /ˌfəndəˈmɛnəl əˈnæləsəs/<br>根据业务模式、竞争地位、财务状况和现金流判断资产价值。"
  },
  {
   "id": "U56-C-06",
   "lesson": "U56-L06",
   "front": "检验用户转换成本时应看续费率、提价后流失和替代品，而不能只统计品牌知名度。<br>这里最相关的概念是什么？",
   "back": "<b>经济护城河</b> · economic moat /ˌɛkəˈnɑmɪk ˈmoʊt/<br>让企业较长时间维持超额资本回报的结构性优势。"
  },
  {
   "id": "U56-C-07",
   "lesson": "U56-L07",
   "front": "会编程不代表能预测硬件供应链毛利，对无法验证的参数应标注范围。<br>这里最相关的概念是什么？",
   "back": "<b>能力圈</b> · circle of competence /ˈsɝkəl əv ˈkɑmpətɪns/<br>能够理解盈利驱动、关键风险和证伪条件的研究边界。"
  },
  {
   "id": "U56-C-08",
   "lesson": "U56-L08",
   "front": "价格大跌只提供调查线索，若现金流同步恶化，便宜可能只是表象。<br>这里最相关的概念是什么？",
   "back": "<b>逆向投资</b> · contrarian investing /ˌkɑnˈtɹɛɹiən ˌɪnˈvɛstɪŋ/<br>在有独立证据显示共识可能错误时形成不同判断。"
  },
  {
   "id": "U56-C-09",
   "lesson": "U56-L09",
   "front": "用正常化现金流重算并检查维持业务所需资本，可以识别部分风险。<br>这里最相关的概念是什么？",
   "back": "<b>价值陷阱</b> · value trap /ˈvælju ˈtɹæp/<br>表观估值低但盈利或资产持续恶化，使预想价值难以兑现的情形。"
  },
  {
   "id": "U56-C-10",
   "lesson": "U56-L10",
   "front": "即使长期看好，也应检验主要假设失效时对整体目标的影响。<br>这里最相关的概念是什么？",
   "back": "<b>仓位规模管理</b> · position sizing /pəˈzɪʃən ˈsaɪzɪŋ/<br>依据风险预算、估计误差、相关性和流动性决定单个观点的资本占用。"
  }
 ],
 "terms": [
  {
   "id": "T-U56-01",
   "kp": "EQ-12",
   "lesson": "U56-L01",
   "zh": "指数复制",
   "en": "index replication",
   "ipa": "/ˈɪndɛks ˌɹɛpləˈkeɪʃən/",
   "def_zh": "通过持有成分股或代表性样本来实现基准表现。完全复制减轻抽样误差，但不活跃股票、调样和费用仍会带来偏离。",
   "def_en": "Construction intended to match an index.",
   "ex": "Index replication incurs trading costs."
  },
  {
   "id": "T-U56-02",
   "kp": "EQ-12",
   "lesson": "U56-L02",
   "zh": "抽样复制",
   "en": "sampling",
   "ipa": "/ˈsæmplɪŋ/",
   "def_zh": "选取部分成分使组合行业、规模及因子特征接近目标指数。节省成本的同时会留下未纳入股票的特有风险，需要跟踪偏离。",
   "def_en": "Replication using selected constituents.",
   "ex": "Sampling can reduce transaction costs."
  },
  {
   "id": "T-U56-03",
   "kp": "EQ-12",
   "lesson": "U56-L03",
   "zh": "主动份额",
   "en": "active share",
   "ipa": "/ˈæktɪv ˈʃɛɹ/",
   "def_zh": "组合和基准各证券权重差绝对值之和的一半。它度量持仓差异，不衡量投资能力，两只持仓不同的组合仍可具有相似风险。",
   "def_en": "Half the sum of absolute active weights.",
   "ex": "Active share measures holdings differences."
  },
  {
   "id": "T-U56-04",
   "kp": "EQ-12",
   "lesson": "U56-L04",
   "zh": "因子投资",
   "en": "factor investing",
   "ipa": "/ˈfæktɝ ˌɪnˈvɛstɪŋ/",
   "def_zh": "按有经济含义的共同特征系统配置证券。规则化价值或质量指数仍可能集中在特定行业，需要识别背后的共同风险。",
   "def_en": "Systematic allocation to common characteristics.",
   "ex": "Factor investing changes style exposure."
  },
  {
   "id": "T-U56-05",
   "kp": "EQ-12",
   "lesson": "U56-L05",
   "zh": "基本面分析",
   "en": "fundamental analysis",
   "ipa": "/ˌfəndəˈmɛnəl əˈnæləsəs/",
   "def_zh": "根据业务模式、竞争地位、财务状况和现金流判断资产价值。分析手机企业时可分解活跃设备、换机周期、服务收入和获客成本。",
   "def_en": "Assessment of business economics and financial position.",
   "ex": "Fundamental analysis connects operations and value."
  },
  {
   "id": "T-U56-06",
   "kp": "EQ-13",
   "lesson": "U56-L06",
   "zh": "经济护城河",
   "en": "economic moat",
   "ipa": "/ˌɛkəˈnɑmɪk ˈmoʊt/",
   "def_zh": "让企业较长时间维持超额资本回报的结构性优势。检验用户转换成本时应看续费率、提价后流失和替代品，而不能只统计品牌知名度。",
   "def_en": "Durable defense against competitive erosion.",
   "ex": "Switching costs may support an economic moat."
  },
  {
   "id": "T-U56-07",
   "kp": "EQ-13",
   "lesson": "U56-L07",
   "zh": "能力圈",
   "en": "circle of competence",
   "ipa": "/ˈsɝkəl əv ˈkɑmpətɪns/",
   "def_zh": "能够理解盈利驱动、关键风险和证伪条件的研究边界。会编程不代表能预测硬件供应链毛利，对无法验证的参数应标注范围。",
   "def_en": "Boundary of reliable understanding.",
   "ex": "The analyst stayed within her circle of competence."
  },
  {
   "id": "T-U56-08",
   "kp": "EQ-13",
   "lesson": "U56-L08",
   "zh": "逆向投资",
   "en": "contrarian investing",
   "ipa": "/ˌkɑnˈtɹɛɹiən ˌɪnˈvɛstɪŋ/",
   "def_zh": "在有独立证据显示共识可能错误时形成不同判断。价格大跌只提供调查线索，若现金流同步恶化，便宜可能只是表象。",
   "def_en": "Independent position against prevailing expectations.",
   "ex": "Contrarian investing needs independent evidence."
  },
  {
   "id": "T-U56-09",
   "kp": "EQ-13",
   "lesson": "U56-L09",
   "zh": "价值陷阱",
   "en": "value trap",
   "ipa": "/ˈvælju ˈtɹæp/",
   "def_zh": "表观估值低但盈利或资产持续恶化，使预想价值难以兑现的情形。用正常化现金流重算并检查维持业务所需资本，可以识别部分风险。",
   "def_en": "Low valuation reflecting persistent deterioration.",
   "ex": "Obsolete inventory created a value trap."
  },
  {
   "id": "T-U56-10",
   "kp": "EQ-13",
   "lesson": "U56-L10",
   "zh": "仓位规模管理",
   "en": "position sizing",
   "ipa": "/pəˈzɪʃən ˈsaɪzɪŋ/",
   "def_zh": "依据风险预算、估计误差、相关性和流动性决定单个观点的资本占用。即使长期看好，也应检验主要假设失效时对整体目标的影响。",
   "def_en": "Determination of capital assigned to a holding.",
   "ex": "Position sizing limits damage from errors."
  }
 ],
 "cases": {
  "main": "观察伯克希尔历年报告中的苹果持仓。能否因为知名机构曾持有，就推断今天的价格适合自己的组合？<br>以下为教学模拟，按各题独立给定的数据作答。"
 },
 "summary": "<h1>权益组合管理与价值投资框架</h1><p>观察伯克希尔历年报告中的苹果持仓。能否因为知名机构曾持有，就推断今天的价格适合自己的组合？</p><div class=\"tip\">独立估算现金流、机会成本和集中风险。</div><p><b>指数复制</b>　通过持有成分股或代表性样本来实现基准表现。</p><p><b>抽样复制</b>　选取部分成分使组合行业、规模及因子特征接近目标指数。</p><p><b>主动份额</b>　组合和基准各证券权重差绝对值之和的一半。</p><p><b>因子投资</b>　按有经济含义的共同特征系统配置证券。</p><p><b>基本面分析</b>　根据业务模式、竞争地位、财务状况和现金流判断资产价值。</p><p><b>经济护城河</b>　让企业较长时间维持超额资本回报的结构性优势。</p><p><b>能力圈</b>　能够理解盈利驱动、关键风险和证伪条件的研究边界。</p><p><b>逆向投资</b>　在有独立证据显示共识可能错误时形成不同判断。</p><p><b>价值陷阱</b>　表观估值低但盈利或资产持续恶化，使预想价值难以兑现的情形。</p><p><b>仓位规模管理</b>　依据风险预算、估计误差、相关性和流动性决定单个观点的资本占用。</p><p>两只股票组成全部组合，基准各50%，组合甲占65%，其余为乙，甲超配。主动份额多少？</p><div class=\"formula\">(65)-50 ≈ 15 %</div><p>一只持仓占净值8%，其价格下跌30%，其他不变，拖累组合多少个百分点？</p><div class=\"formula\">0.3 × (8) ≈ 2.4 个百分点</div><h3>案例复盘 · 教学模拟</h3><p>假设企业每股可分配现金5元，要求回报10%。若长期零增长，永续现金流模型值50元；若下一期仍是5元、之后增长4%，模型值约83.33元。</p><p>同样的企业，单改一个增长假设，估值就相差三十多元。先写清增长需要多少再投资和新增客户。</p><p>从股东信与年报分开提取历史持仓、实际经营数据和你的估计。若竞争使续费率下降，再做一次反向估值。</p><p>将行业、风格和单一公司风险纳入组合复盘。历史成功案例只能提供研究线索，不能替代当前的价格和约束。</p>",
 "weekend": {
  "minutes": 90,
  "html": "<h3>因子暴露分析：你的组合偏向哪些风格</h3><p>先用以下模拟数据做两个独立的单元测试，再接入真实材料。公式中 x 代表题目变化的参数，** 表示乘方。</p><p>两只股票组成全部组合，基准各50%，组合甲占65%，其余为乙，甲超配。主动份额多少？</p><pre>x-50</pre><p>(65)-50 ≈ 15 %</p><details><summary>两只股票组成全部组合，基准各50%，组合甲占80%，其余为乙，甲超配。主动份额多少？</summary>(80)-50 ≈ 30 %</details><p>一只持仓占净值8%，其价格下跌30%，其他不变，拖累组合多少个百分点？</p><pre>0.3*x</pre><p>0.3 × (8) ≈ 2.4 个百分点</p><details><summary>一只持仓占净值15%，其价格下跌30%，其他不变，拖累组合多少个百分点？</summary>0.3 × (15) ≈ 4.5 个百分点</details><h3>研究记录</h3><p>观察伯克希尔历年报告中的苹果持仓。能否因为知名机构曾持有，就推断今天的价格适合自己的组合？</p><p>列出原始数据、观察日期、计量单位和缺失项。改变一个假设，比较结论。将计算与解释分开保存，记录哪条证据会使你改变判断。</p>"
 },
 "sources": [
  [
   "BERKSHIRE HATHAWAY ANNUAL & INTERIM REPORTS",
   "https://www.berkshirehathaway.com/reports.html"
  ]
 ],
 "refs": "链接供案例背景或方法延伸阅读。练习数据均为模拟，未代表实际成交或投资建议。"
};
