(window.FIN = window.FIN || {units:{}}).units.U32 = {
 "id": "U32",
 "title": "基金、ETF 与个人投资工具箱",
 "subtitle": "Choosing Funds & ETFs · Toolkit for Investors in China",
 "tagline": "案例推演与计算练习",
 "opening": "两只跟踪相同指数的基金，费率低的那只一定更合算吗？",
 "points": [
  "PM-17",
  "PM-18"
 ],
 "lessons": [
  {
   "id": "U32-L01",
   "title": "共同基金",
   "minutes": 4,
   "html": "<div class=\"def\"><b>mutual fund</b><br>A mutual fund pools investor money.</div><div class=\"hook\"><p>两只跟踪相同指数的基金，费率低的那只一定更合算吗？</p></div><p>汇集持有人资金并按约定策略投资的基金形式。</p><p>典型开放式产品按适用份额净值申赎，实际确认时点和费用以产品文件为准。</p><div class=\"muted small\">所属知识点 · 基金与 ETF 选择</div>",
   "checks": [
    "U32-CP-01"
   ]
  },
  {
   "id": "U32-L02",
   "title": "交易型开放式基金",
   "minutes": 4,
   "html": "<div class=\"def\"><b>exchange traded fund</b><br>An exchange traded fund trades throughout the session.</div><p>份额可在交易所买卖并具有申购赎回机制的基金。</p><p>盘中成交价可能偏离资产净值，尤其在底层市场休市时要注意时间差。</p><h3>模拟案例 · 阅读数据</h3><p>两只指数产品分别收取年费0.15%和0.35%，一次完整买卖的合计交易成本为0.50%和0.10%。</p><details class=\"card\"><summary>回忆上一节 · 共同基金</summary><p>汇集持有人资金并按约定策略投资的基金形式。典型开放式产品按适用份额净值申赎，实际确认时点和费用以产品文件为准。</p></details><div class=\"muted small\">所属知识点 · 基金与 ETF 选择</div>",
   "checks": [
    "U32-CP-02"
   ]
  },
  {
   "id": "U32-L03",
   "title": "资产净值",
   "minutes": 5,
   "html": "<div class=\"def\"><b>net asset value</b><br>Net asset value reflects the underlying holdings.</div><p>资产公允价值合计减负债，除以流通份额得到单位净值。</p><p>比较交易价格时要核对估值日期，不能把昨天的净值当作实时价格。</p><h3>想一想</h3><p>基金长期每月都比指数少0.1个百分点，跟踪误差多大？</p><details class=\"card\"><summary>对照推理过程</summary><p>若每月差额完全一样，差额的标准差为零。但累计表现仍落后。分别报告平均差额与差额波动才有意义。</p></details><h3>动手算 · 教学模拟</h3><p>单位净值2元，同一时点交易价格2.04元，场内溢价率多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">((2.04) ÷ 2-1) × 100 ≈ 2 %</div></details><div class=\"muted small\">所属知识点 · 基金与 ETF 选择</div>",
   "checks": [
    "U32-CP-03"
   ]
  },
  {
   "id": "U32-L04",
   "title": "费用率",
   "minutes": 5,
   "html": "<div class=\"def\"><b>expense ratio</b><br>A lower expense ratio reduces recurring costs.</div><p>按一定口径统计的年度运营费用占平均净资产的比例。</p><p>经常性费用逐步影响净值，买卖佣金和价差可能未包括在内。</p><h3>动手算 · 教学模拟</h3><p>模拟平均资产10万元，年费率0.2%，忽略资产变化，年费用多少元？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">1000 × (0.2) ≈ 200 元</div></details><div class=\"muted small\">所属知识点 · 基金与 ETF 选择</div>",
   "checks": [
    "U32-CP-04"
   ]
  },
  {
   "id": "U32-L05",
   "title": "跟踪差异",
   "minutes": 4,
   "html": "<div class=\"def\"><b>tracking difference</b><br>Fees contributed to the tracking difference.</div><p>基金在给定期间的收益率减基准收益率。</p><p>指数赚8%基金赚7.6%时差额为负0.4个百分点，方向能反映长期偏离。</p><h3>模拟案例 · 拆解问题</h3><details class=\"card\"><summary>回看前面的推演</summary><p>两只指数产品分别收取年费0.15%和0.35%，一次完整买卖的合计交易成本为0.50%和0.10%。</p></details><p>第一只每年节省0.20个百分点，但进出多花0.40个百分点。忽略复利和其他差异，约两年才能抵消。</p><details class=\"card\"><summary>回忆上一节 · 费用率</summary><p>按一定口径统计的年度运营费用占平均净资产的比例。经常性费用逐步影响净值，买卖佣金和价差可能未包括在内。</p></details><div class=\"muted small\">所属知识点 · 基金与 ETF 选择</div>",
   "checks": [
    "U32-CP-05"
   ]
  },
  {
   "id": "U32-L06",
   "title": "跟踪误差",
   "minutes": 4,
   "html": "<div class=\"def\"><b>tracking error</b><br>Tracking error measures variability around the index.</div><p>多期基金与基准收益差的标准差。</p><p>若每期都稳定落后相同幅度，该指标可接近零，但投资者仍持续少赚。</p><h3>想一想</h3><p>存款、净值型产品和债券的兑付依据相同吗？</p><details class=\"card\"><summary>对照推理过程</summary><p>分别核对存款合同与保障范围、净值产品的底层资产及费用、债券发行人的现金流和偿付顺位。不要按过去收益数字把不同承诺混为一谈。</p></details><details class=\"card\"><summary>回忆上一节 · 跟踪差异</summary><p>基金在给定期间的收益率减基准收益率。指数赚8%基金赚7.6%时差额为负0.4个百分点，方向能反映长期偏离。</p></details><div class=\"muted small\">所属知识点 · 基金与 ETF 选择</div>",
   "checks": [
    "U32-CP-06"
   ]
  },
  {
   "id": "U32-L07",
   "title": "买卖价差",
   "minutes": 4,
   "html": "<div class=\"def\"><b>bid ask spread</b><br>The bid ask spread widened at the open.</div><p>同一时刻最优卖价与最优买价之差。</p><p>立刻买入又卖出即使行情不变也会承担这段成本，小额高频操作尤其敏感。</p><h3>模拟案例 · 验证假设</h3><details class=\"card\"><summary>回看前面的推演</summary><p>两只指数产品分别收取年费0.15%和0.35%，一次完整买卖的合计交易成本为0.50%和0.10%。</p><p>第一只每年节省0.20个百分点，但进出多花0.40个百分点。忽略复利和其他差异，约两年才能抵消。</p></details><p>若半年后退出，第一只约花0.575%，第二只约花0.275%。长期结论与短期不同。</p><details class=\"card\"><summary>回忆上一节 · 跟踪误差</summary><p>多期基金与基准收益差的标准差。若每期都稳定落后相同幅度，该指标可接近零，但投资者仍持续少赚。</p></details><div class=\"muted small\">所属知识点 · 中国个人投资者工具箱</div>",
   "checks": [
    "U32-CP-07"
   ]
  },
  {
   "id": "U32-L08",
   "title": "组合换手率",
   "minutes": 4,
   "html": "<div class=\"def\"><b>portfolio turnover</b><br>Index changes increased portfolio turnover.</div><p>衡量一段时间内持仓被替换的程度，常参考买卖金额与平均资产规模。</p><p>不同披露公式可能不同，高换手还需核查冲击成本。</p><h3>想一想</h3><p>养老金账户与普通账户比较什么？</p><details class=\"card\"><summary>对照推理过程</summary><p>按官方当前文件核对可买范围、领取限制、费用与税务条件。把资金用途和时间先写清楚，再判断产品的变现安排能否满足目标。</p></details><details class=\"card\"><summary>回忆上一节 · 买卖价差</summary><p>同一时刻最优卖价与最优买价之差。立刻买入又卖出即使行情不变也会承担这段成本，小额高频操作尤其敏感。</p></details><div class=\"muted small\">所属知识点 · 中国个人投资者工具箱</div>",
   "checks": [
    "U32-CP-08"
   ]
  },
  {
   "id": "U32-L09",
   "title": "基金投资授权",
   "minutes": 4,
   "html": "<div class=\"def\"><b>fund mandate</b><br>The fund mandate restricts eligible assets.</div><p>产品文件规定的资产范围、业绩基准和风险约束。</p><p>评价经理前先看是否允许买股票、转债或高信用风险债，不能只凭产品名称分类。</p><details class=\"card\"><summary>回忆上一节 · 组合换手率</summary><p>衡量一段时间内持仓被替换的程度，常参考买卖金额与平均资产规模。不同披露公式可能不同，高换手还需核查冲击成本。</p></details><div class=\"muted small\">所属知识点 · 基金与 ETF 选择</div>",
   "checks": [
    "U32-CP-09"
   ]
  },
  {
   "id": "U32-L10",
   "title": "赎回费",
   "minutes": 5,
   "html": "<div class=\"def\"><b>redemption fee</b><br>The redemption fee depends on holding time.</div><p>持有人退出基金时按合同可能支付的费用。</p><p>核算短期持有成本应查份额类别和持有天数，证券账户与养老账户的取用限制还需另核。</p><h3>模拟案例 · 形成判断</h3><details class=\"card\"><summary>回看前面的推演</summary><p>两只指数产品分别收取年费0.15%和0.35%，一次完整买卖的合计交易成本为0.50%和0.10%。</p><p>第一只每年节省0.20个百分点，但进出多花0.40个百分点。忽略复利和其他差异，约两年才能抵消。</p><p>若半年后退出，第一只约花0.575%，第二只约花0.275%。长期结论与短期不同。</p></details><p>补查历史跟踪偏离、交易深度、账户限制和申赎条件。若直接使用扣费后历史回报，不再重复减同一笔费用。</p><h3>回到开场问题</h3><p>两只跟踪相同指数的基金，费率低的那只一定更合算吗？</p><div class=\"tip\">把跟踪差异、买卖成本与持有期一起比较。</div><p>复盘时排除两种误读：① 只比较基金名字；② 只选最近一周收益最高的产品。用本节笔记记录你的判断依据。</p><div class=\"muted small\">所属知识点 · 中国个人投资者工具箱</div>",
   "checks": [
    "U32-CP-10"
   ]
  }
 ],
 "questions": [
  {
   "id": "U32-CP-01",
   "type": "mc",
   "lesson": "U32-L01",
   "kp": "PM-17",
   "diff": 1,
   "stem": "哪一项最能解释 mutual fund（共同基金）？",
   "options": [
    "产品文件规定的资产范围、业绩基准和风险约束",
    "汇集持有人资金并按约定策略投资的基金形式",
    "份额可在交易所买卖并具有申购赎回机制的基金"
   ],
   "answer": 1,
   "explain": "汇集持有人资金并按约定策略投资的基金形式。典型开放式产品按适用份额净值申赎，实际确认时点和费用以产品文件为准。",
   "check": true
  },
  {
   "id": "U32-CP-02",
   "type": "mc",
   "lesson": "U32-L02",
   "kp": "PM-17",
   "diff": 1,
   "stem": "哪一项最能解释 exchange traded fund（交易型开放式基金）？",
   "options": [
    "持有人退出基金时按合同可能支付的费用",
    "份额可在交易所买卖并具有申购赎回机制的基金",
    "按一定口径统计的年度运营费用占平均净资产的比例"
   ],
   "answer": 1,
   "explain": "份额可在交易所买卖并具有申购赎回机制的基金。盘中成交价可能偏离资产净值，尤其在底层市场休市时要注意时间差。",
   "check": true
  },
  {
   "id": "U32-CP-03",
   "type": "mc",
   "lesson": "U32-L03",
   "kp": "PM-17",
   "diff": 1,
   "stem": "哪一项最能解释 net asset value（资产净值）？",
   "options": [
    "基金在给定期间的收益率减基准收益率",
    "资产公允价值合计减负债，除以流通份额得到单位净值",
    "产品文件规定的资产范围、业绩基准和风险约束"
   ],
   "answer": 1,
   "explain": "资产公允价值合计减负债，除以流通份额得到单位净值。比较交易价格时要核对估值日期，不能把昨天的净值当作实时价格。",
   "check": true
  },
  {
   "id": "U32-CP-04",
   "type": "mc",
   "lesson": "U32-L04",
   "kp": "PM-17",
   "diff": 1,
   "stem": "哪一项最能解释 expense ratio（费用率）？",
   "options": [
    "份额可在交易所买卖并具有申购赎回机制的基金",
    "按一定口径统计的年度运营费用占平均净资产的比例",
    "产品文件规定的资产范围、业绩基准和风险约束"
   ],
   "answer": 1,
   "explain": "按一定口径统计的年度运营费用占平均净资产的比例。经常性费用逐步影响净值，买卖佣金和价差可能未包括在内。",
   "check": true
  },
  {
   "id": "U32-CP-05",
   "type": "mc",
   "lesson": "U32-L05",
   "kp": "PM-17",
   "diff": 1,
   "stem": "哪一项最能解释 tracking difference（跟踪差异）？",
   "options": [
    "汇集持有人资金并按约定策略投资的基金形式",
    "基金在给定期间的收益率减基准收益率",
    "份额可在交易所买卖并具有申购赎回机制的基金"
   ],
   "answer": 1,
   "explain": "基金在给定期间的收益率减基准收益率。指数赚8%基金赚7.6%时差额为负0.4个百分点，方向能反映长期偏离。",
   "check": true
  },
  {
   "id": "U32-CP-06",
   "type": "mc",
   "lesson": "U32-L06",
   "kp": "PM-17",
   "diff": 1,
   "stem": "哪一项最能解释 tracking error（跟踪误差）？",
   "options": [
    "汇集持有人资金并按约定策略投资的基金形式",
    "多期基金与基准收益差的标准差",
    "产品文件规定的资产范围、业绩基准和风险约束"
   ],
   "answer": 1,
   "explain": "多期基金与基准收益差的标准差。若每期都稳定落后相同幅度，该指标可接近零，但投资者仍持续少赚。",
   "check": true
  },
  {
   "id": "U32-CP-07",
   "type": "mc",
   "lesson": "U32-L07",
   "kp": "PM-18",
   "diff": 1,
   "stem": "哪一项最能解释 bid ask spread（买卖价差）？",
   "options": [
    "汇集持有人资金并按约定策略投资的基金形式",
    "多期基金与基准收益差的标准差",
    "同一时刻最优卖价与最优买价之差"
   ],
   "answer": 2,
   "explain": "同一时刻最优卖价与最优买价之差。立刻买入又卖出即使行情不变也会承担这段成本，小额高频操作尤其敏感。",
   "check": true
  },
  {
   "id": "U32-CP-08",
   "type": "mc",
   "lesson": "U32-L08",
   "kp": "PM-18",
   "diff": 1,
   "stem": "哪一项最能解释 portfolio turnover（组合换手率）？",
   "options": [
    "衡量一段时间内持仓被替换的程度，常参考买卖金额与平均资产规模",
    "产品文件规定的资产范围、业绩基准和风险约束",
    "基金在给定期间的收益率减基准收益率"
   ],
   "answer": 0,
   "explain": "衡量一段时间内持仓被替换的程度，常参考买卖金额与平均资产规模。不同披露公式可能不同，高换手还需核查冲击成本。",
   "check": true
  },
  {
   "id": "U32-CP-09",
   "type": "mc",
   "lesson": "U32-L09",
   "kp": "PM-17",
   "diff": 1,
   "stem": "哪一项最能解释 fund mandate（基金投资授权）？",
   "options": [
    "资产公允价值合计减负债，除以流通份额得到单位净值",
    "产品文件规定的资产范围、业绩基准和风险约束",
    "基金在给定期间的收益率减基准收益率"
   ],
   "answer": 1,
   "explain": "产品文件规定的资产范围、业绩基准和风险约束。评价经理前先看是否允许买股票、转债或高信用风险债，不能只凭产品名称分类。",
   "check": true
  },
  {
   "id": "U32-CP-10",
   "type": "mc",
   "lesson": "U32-L10",
   "kp": "PM-18",
   "diff": 1,
   "stem": "哪一项最能解释 redemption fee（赎回费）？",
   "options": [
    "基金在给定期间的收益率减基准收益率",
    "汇集持有人资金并按约定策略投资的基金形式",
    "持有人退出基金时按合同可能支付的费用"
   ],
   "answer": 2,
   "explain": "持有人退出基金时按合同可能支付的费用。核算短期持有成本应查份额类别和持有天数，证券账户与养老账户的取用限制还需另核。",
   "check": true
  },
  {
   "id": "U32-MC-01",
   "type": "mc",
   "lesson": "U32-L01",
   "kp": "PM-17",
   "diff": 2,
   "stem": "典型开放式产品按适用份额净值申赎，实际确认时点和费用以产品文件为准。<br>这段话对应哪个概念？",
   "options": [
    "共同基金",
    "资产净值",
    "买卖价差"
   ],
   "answer": 0,
   "explain": "<b>共同基金</b>。典型开放式产品按适用份额净值申赎，实际确认时点和费用以产品文件为准。<br>共同基金：汇集持有人资金并按约定策略投资的基金形式。<br>资产净值：资产公允价值合计减负债，除以流通份额得到单位净值。<br>买卖价差：同一时刻最优卖价与最优买价之差。"
  },
  {
   "id": "U32-MC-02",
   "type": "mc",
   "lesson": "U32-L02",
   "kp": "PM-17",
   "diff": 2,
   "stem": "盘中成交价可能偏离资产净值，尤其在底层市场休市时要注意时间差。<br>这段话对应哪个概念？",
   "options": [
    "跟踪误差",
    "组合换手率",
    "交易型开放式基金"
   ],
   "answer": 2,
   "explain": "<b>交易型开放式基金</b>。盘中成交价可能偏离资产净值，尤其在底层市场休市时要注意时间差。<br>交易型开放式基金：份额可在交易所买卖并具有申购赎回机制的基金。<br>跟踪误差：多期基金与基准收益差的标准差。<br>组合换手率：衡量一段时间内持仓被替换的程度，常参考买卖金额与平均资产规模。"
  },
  {
   "id": "U32-MC-03",
   "type": "mc",
   "lesson": "U32-L03",
   "kp": "PM-17",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>Net asset value reflects the underlying holdings.</i><br>其中的核心术语指什么？",
   "options": [
    "共同基金",
    "资产净值",
    "基金投资授权"
   ],
   "answer": 1,
   "explain": "<b>资产净值</b>。比较交易价格时要核对估值日期，不能把昨天的净值当作实时价格。<br>共同基金：汇集持有人资金并按约定策略投资的基金形式。<br>资产净值：资产公允价值合计减负债，除以流通份额得到单位净值。<br>基金投资授权：产品文件规定的资产范围、业绩基准和风险约束。"
  },
  {
   "id": "U32-MC-04",
   "type": "mc",
   "lesson": "U32-L04",
   "kp": "PM-17",
   "diff": 2,
   "stem": "经常性费用逐步影响净值，买卖佣金和价差可能未包括在内。<br>这段话对应哪个概念？",
   "options": [
    "费用率",
    "资产净值",
    "交易型开放式基金"
   ],
   "answer": 0,
   "explain": "<b>费用率</b>。经常性费用逐步影响净值，买卖佣金和价差可能未包括在内。<br>交易型开放式基金：份额可在交易所买卖并具有申购赎回机制的基金。<br>资产净值：资产公允价值合计减负债，除以流通份额得到单位净值。<br>费用率：按一定口径统计的年度运营费用占平均净资产的比例。"
  },
  {
   "id": "U32-MC-05",
   "type": "mc",
   "lesson": "U32-L05",
   "kp": "PM-17",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Fund return less index return.",
   "options": [
    "tracking error",
    "tracking difference",
    "mutual fund"
   ],
   "answer": 1,
   "explain": "<b>跟踪差异</b>。指数赚8%基金赚7.6%时差额为负0.4个百分点，方向能反映长期偏离。<br>共同基金：汇集持有人资金并按约定策略投资的基金形式。<br>跟踪差异：基金在给定期间的收益率减基准收益率。<br>跟踪误差：多期基金与基准收益差的标准差。"
  },
  {
   "id": "U32-MC-06",
   "type": "mc",
   "lesson": "U32-L06",
   "kp": "PM-17",
   "diff": 2,
   "stem": "若每期都稳定落后相同幅度，该指标可接近零，但投资者仍持续少赚。<br>这段话对应哪个概念？",
   "options": [
    "跟踪误差",
    "资产净值",
    "组合换手率"
   ],
   "answer": 0,
   "explain": "<b>跟踪误差</b>。若每期都稳定落后相同幅度，该指标可接近零，但投资者仍持续少赚。<br>资产净值：资产公允价值合计减负债，除以流通份额得到单位净值。<br>跟踪误差：多期基金与基准收益差的标准差。<br>组合换手率：衡量一段时间内持仓被替换的程度，常参考买卖金额与平均资产规模。"
  },
  {
   "id": "U32-MC-07",
   "type": "mc",
   "lesson": "U32-L07",
   "kp": "PM-18",
   "diff": 2,
   "stem": "立刻买入又卖出即使行情不变也会承担这段成本，小额高频操作尤其敏感。<br>这段话对应哪个概念？",
   "options": [
    "基金投资授权",
    "共同基金",
    "买卖价差"
   ],
   "answer": 2,
   "explain": "<b>买卖价差</b>。立刻买入又卖出即使行情不变也会承担这段成本，小额高频操作尤其敏感。<br>共同基金：汇集持有人资金并按约定策略投资的基金形式。<br>买卖价差：同一时刻最优卖价与最优买价之差。<br>基金投资授权：产品文件规定的资产范围、业绩基准和风险约束。"
  },
  {
   "id": "U32-MC-08",
   "type": "mc",
   "lesson": "U32-L08",
   "kp": "PM-18",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>Index changes increased portfolio turnover.</i><br>其中的核心术语指什么？",
   "options": [
    "基金投资授权",
    "组合换手率",
    "跟踪误差"
   ],
   "answer": 1,
   "explain": "<b>组合换手率</b>。不同披露公式可能不同，高换手还需核查冲击成本。<br>跟踪误差：多期基金与基准收益差的标准差。<br>组合换手率：衡量一段时间内持仓被替换的程度，常参考买卖金额与平均资产规模。<br>基金投资授权：产品文件规定的资产范围、业绩基准和风险约束。"
  },
  {
   "id": "U32-MC-09",
   "type": "mc",
   "lesson": "U32-L09",
   "kp": "PM-17",
   "diff": 2,
   "stem": "评价经理前先看是否允许买股票、转债或高信用风险债，不能只凭产品名称分类。<br>这段话对应哪个概念？",
   "options": [
    "费用率",
    "跟踪误差",
    "基金投资授权"
   ],
   "answer": 2,
   "explain": "<b>基金投资授权</b>。评价经理前先看是否允许买股票、转债或高信用风险债，不能只凭产品名称分类。<br>费用率：按一定口径统计的年度运营费用占平均净资产的比例。<br>跟踪误差：多期基金与基准收益差的标准差。<br>基金投资授权：产品文件规定的资产范围、业绩基准和风险约束。"
  },
  {
   "id": "U32-MC-10",
   "type": "mc",
   "lesson": "U32-L10",
   "kp": "PM-18",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Charge on withdrawal of fund units.",
   "options": [
    "bid ask spread",
    "tracking error",
    "redemption fee"
   ],
   "answer": 2,
   "explain": "<b>赎回费</b>。核算短期持有成本应查份额类别和持有天数，证券账户与养老账户的取用限制还需另核。<br>跟踪误差：多期基金与基准收益差的标准差。<br>买卖价差：同一时刻最优卖价与最优买价之差。<br>赎回费：持有人退出基金时按合同可能支付的费用。"
  },
  {
   "id": "U32-CS-01",
   "type": "mc",
   "lesson": "U32-L10",
   "kp": "PM-18",
   "diff": 3,
   "stem": "对本案例「基金、ETF 与个人投资工具箱」，最合理的判断是什么？",
   "options": [
    "只比较基金名字",
    "只选最近一周收益最高的产品",
    "把跟踪差异、买卖成本与持有期一起比较"
   ],
   "answer": 2,
   "explain": "把跟踪差异、买卖成本与持有期一起比较。汇集持有人资金并按约定策略投资的基金形式。典型开放式产品按适用份额净值申赎，实际确认时点和费用以产品文件为准。",
   "caseId": "main"
  },
  {
   "id": "U32-CS-02",
   "type": "mc",
   "lesson": "U32-L04",
   "kp": "PM-17",
   "diff": 2,
   "stem": "模拟平均资产10万元，年费率0.2%，忽略资产变化，年费用多少元？",
   "options": [
    "200元",
    "120元",
    "160元"
   ],
   "answer": 0,
   "explain": "1000 × (0.2) ≈ 200 元",
   "caseId": "main"
  },
  {
   "id": "U32-NUM-01",
   "kp": "PM-17",
   "type": "num",
   "lesson": "U32-L04",
   "stem": "模拟平均资产10万元，年费率0.6%，忽略资产变化，年费用多少元？ 输入数值，保留两位小数。",
   "answer": 600.0,
   "tol": 0.00501,
   "unit": "元",
   "explain": "1000 × (0.6) ≈ 600 元",
   "diff": 2
  },
  {
   "id": "U32-CS-03",
   "type": "mc",
   "lesson": "U32-L03",
   "kp": "PM-17",
   "diff": 2,
   "stem": "单位净值2元，同一时点交易价格2.04元，场内溢价率多少？",
   "options": [
    "1.6%",
    "2%",
    "1.2%"
   ],
   "answer": 1,
   "explain": "((2.04) ÷ 2-1) × 100 ≈ 2 %",
   "caseId": "main"
  },
  {
   "id": "U32-NUM-02",
   "kp": "PM-17",
   "type": "num",
   "lesson": "U32-L03",
   "stem": "单位净值2元，同一时点交易价格2.1元，场内溢价率多少？ 输入数值，保留两位小数。",
   "answer": 5.0,
   "tol": 0.00501,
   "unit": "%",
   "explain": "((2.1) ÷ 2-1) × 100 ≈ 5 %",
   "diff": 2
  },
  {
   "id": "U32-OPEN-01",
   "type": "open",
   "kp": "PM-18",
   "lesson": "U32-L10",
   "diff": 3,
   "stem": "两只跟踪相同指数的基金，费率低的那只一定更合算吗？请用两条证据回应「只比较基金名字」，并指出还需要哪些数据。",
   "reference": "把跟踪差异、买卖成本与持有期一起比较。<br>两只指数产品分别收取年费0.15%和0.35%，一次完整买卖的合计交易成本为0.50%和0.10%。<br>第一只每年节省0.20个百分点，但进出多花0.40个百分点。忽略复利和其他差异，约两年才能抵消。<br>若半年后退出，第一只约花0.575%，第二只约花0.275%。长期结论与短期不同。<br>补查历史跟踪偏离、交易深度、账户限制和申赎条件。若直接使用扣费后历史回报，不再重复减同一笔费用。<br>可交付成果：★ 基金对比工具：费率、跟踪误差、回撤、规模"
  }
 ],
 "cards": [
  {
   "id": "U32-C-01",
   "lesson": "U32-L01",
   "front": "典型开放式产品按适用份额净值申赎，实际确认时点和费用以产品文件为准。<br>这里最相关的概念是什么？",
   "back": "<b>共同基金</b> · mutual fund /ˈmjutʃuəl fʌnd/<br>汇集持有人资金并按约定策略投资的基金形式。"
  },
  {
   "id": "U32-C-02",
   "lesson": "U32-L02",
   "front": "盘中成交价可能偏离资产净值，尤其在底层市场休市时要注意时间差。<br>这里最相关的概念是什么？",
   "back": "<b>交易型开放式基金</b> · exchange traded fund /ɪksˈtʃeɪndʒ ˈtɹeɪdɪd fʌnd/<br>份额可在交易所买卖并具有申购赎回机制的基金。"
  },
  {
   "id": "U32-C-03",
   "lesson": "U32-L03",
   "front": "比较交易价格时要核对估值日期，不能把昨天的净值当作实时价格。<br>这里最相关的概念是什么？",
   "back": "<b>资产净值</b> · net asset value /ˈnɛt ˈæsɛt ˈvælju/<br>资产公允价值合计减负债，除以流通份额得到单位净值。"
  },
  {
   "id": "U32-C-04",
   "lesson": "U32-L04",
   "front": "经常性费用逐步影响净值，买卖佣金和价差可能未包括在内。<br>这里最相关的概念是什么？",
   "back": "<b>费用率</b> · expense ratio /ɪkˈspɛns ˈɹeɪʃiˌoʊ/<br>按一定口径统计的年度运营费用占平均净资产的比例。"
  },
  {
   "id": "U32-C-05",
   "lesson": "U32-L05",
   "front": "指数赚8%基金赚7.6%时差额为负0.4个百分点，方向能反映长期偏离。<br>这里最相关的概念是什么？",
   "back": "<b>跟踪差异</b> · tracking difference /ˈtɹækɪŋ ˈdɪfɝəns/<br>基金在给定期间的收益率减基准收益率。"
  },
  {
   "id": "U32-C-06",
   "lesson": "U32-L06",
   "front": "若每期都稳定落后相同幅度，该指标可接近零，但投资者仍持续少赚。<br>这里最相关的概念是什么？",
   "back": "<b>跟踪误差</b> · tracking error /ˈtɹækɪŋ ˈɛɹɝ/<br>多期基金与基准收益差的标准差。"
  },
  {
   "id": "U32-C-07",
   "lesson": "U32-L07",
   "front": "立刻买入又卖出即使行情不变也会承担这段成本，小额高频操作尤其敏感。<br>这里最相关的概念是什么？",
   "back": "<b>买卖价差</b> · bid ask spread /ˈbɪd ˈæsk ˈspɹɛd/<br>同一时刻最优卖价与最优买价之差。"
  },
  {
   "id": "U32-C-08",
   "lesson": "U32-L08",
   "front": "不同披露公式可能不同，高换手还需核查冲击成本。<br>这里最相关的概念是什么？",
   "back": "<b>组合换手率</b> · portfolio turnover /pɔɹtˈfoʊliˌoʊ ˈtɝˌnoʊvɝ/<br>衡量一段时间内持仓被替换的程度，常参考买卖金额与平均资产规模。"
  },
  {
   "id": "U32-C-09",
   "lesson": "U32-L09",
   "front": "评价经理前先看是否允许买股票、转债或高信用风险债，不能只凭产品名称分类。<br>这里最相关的概念是什么？",
   "back": "<b>基金投资授权</b> · fund mandate /fʌnd ˈmænˌdeɪt/<br>产品文件规定的资产范围、业绩基准和风险约束。"
  },
  {
   "id": "U32-C-10",
   "lesson": "U32-L10",
   "front": "核算短期持有成本应查份额类别和持有天数，证券账户与养老账户的取用限制还需另核。<br>这里最相关的概念是什么？",
   "back": "<b>赎回费</b> · redemption fee /ɹɪˈdɛmpʃən ˈfi/<br>持有人退出基金时按合同可能支付的费用。"
  }
 ],
 "terms": [
  {
   "id": "T-U32-01",
   "kp": "PM-17",
   "lesson": "U32-L01",
   "zh": "共同基金",
   "en": "mutual fund",
   "ipa": "/ˈmjutʃuəl fʌnd/",
   "def_zh": "汇集持有人资金并按约定策略投资的基金形式。典型开放式产品按适用份额净值申赎，实际确认时点和费用以产品文件为准。",
   "def_en": "Pooled investment vehicle with redeemable units.",
   "ex": "A mutual fund pools investor money."
  },
  {
   "id": "T-U32-02",
   "kp": "PM-17",
   "lesson": "U32-L02",
   "zh": "交易型开放式基金",
   "en": "exchange traded fund",
   "ipa": "/ɪksˈtʃeɪndʒ ˈtɹeɪdɪd fʌnd/",
   "def_zh": "份额可在交易所买卖并具有申购赎回机制的基金。盘中成交价可能偏离资产净值，尤其在底层市场休市时要注意时间差。",
   "def_en": "Fund whose shares trade on an exchange.",
   "ex": "An exchange traded fund trades throughout the session."
  },
  {
   "id": "T-U32-03",
   "kp": "PM-17",
   "lesson": "U32-L03",
   "zh": "资产净值",
   "en": "net asset value",
   "ipa": "/ˈnɛt ˈæsɛt ˈvælju/",
   "def_zh": "资产公允价值合计减负债，除以流通份额得到单位净值。比较交易价格时要核对估值日期，不能把昨天的净值当作实时价格。",
   "def_en": "Asset value after subtracting liabilities.",
   "ex": "Net asset value reflects the underlying holdings."
  },
  {
   "id": "T-U32-04",
   "kp": "PM-17",
   "lesson": "U32-L04",
   "zh": "费用率",
   "en": "expense ratio",
   "ipa": "/ɪkˈspɛns ˈɹeɪʃiˌoʊ/",
   "def_zh": "按一定口径统计的年度运营费用占平均净资产的比例。经常性费用逐步影响净值，买卖佣金和价差可能未包括在内。",
   "def_en": "Annual operating expenses relative to average assets.",
   "ex": "A lower expense ratio reduces recurring costs."
  },
  {
   "id": "T-U32-05",
   "kp": "PM-17",
   "lesson": "U32-L05",
   "zh": "跟踪差异",
   "en": "tracking difference",
   "ipa": "/ˈtɹækɪŋ ˈdɪfɝəns/",
   "def_zh": "基金在给定期间的收益率减基准收益率。指数赚8%基金赚7.6%时差额为负0.4个百分点，方向能反映长期偏离。",
   "def_en": "Fund return less index return.",
   "ex": "Fees contributed to the tracking difference."
  },
  {
   "id": "T-U32-06",
   "kp": "PM-17",
   "lesson": "U32-L06",
   "zh": "跟踪误差",
   "en": "tracking error",
   "ipa": "/ˈtɹækɪŋ ˈɛɹɝ/",
   "def_zh": "多期基金与基准收益差的标准差。若每期都稳定落后相同幅度，该指标可接近零，但投资者仍持续少赚。",
   "def_en": "Volatility of active returns.",
   "ex": "Tracking error measures variability around the index."
  },
  {
   "id": "T-U32-07",
   "kp": "PM-18",
   "lesson": "U32-L07",
   "zh": "买卖价差",
   "en": "bid ask spread",
   "ipa": "/ˈbɪd ˈæsk ˈspɹɛd/",
   "def_zh": "同一时刻最优卖价与最优买价之差。立刻买入又卖出即使行情不变也会承担这段成本，小额高频操作尤其敏感。",
   "def_en": "Difference between best ask and best bid.",
   "ex": "The bid ask spread widened at the open."
  },
  {
   "id": "T-U32-08",
   "kp": "PM-18",
   "lesson": "U32-L08",
   "zh": "组合换手率",
   "en": "portfolio turnover",
   "ipa": "/pɔɹtˈfoʊliˌoʊ ˈtɝˌnoʊvɝ/",
   "def_zh": "衡量一段时间内持仓被替换的程度，常参考买卖金额与平均资产规模。不同披露公式可能不同，高换手还需核查冲击成本。",
   "def_en": "Rate of replacement of portfolio holdings.",
   "ex": "Index changes increased portfolio turnover."
  },
  {
   "id": "T-U32-09",
   "kp": "PM-17",
   "lesson": "U32-L09",
   "zh": "基金投资授权",
   "en": "fund mandate",
   "ipa": "/fʌnd ˈmænˌdeɪt/",
   "def_zh": "产品文件规定的资产范围、业绩基准和风险约束。评价经理前先看是否允许买股票、转债或高信用风险债，不能只凭产品名称分类。",
   "def_en": "Rules defining eligible fund investments.",
   "ex": "The fund mandate restricts eligible assets."
  },
  {
   "id": "T-U32-10",
   "kp": "PM-18",
   "lesson": "U32-L10",
   "zh": "赎回费",
   "en": "redemption fee",
   "ipa": "/ɹɪˈdɛmpʃən ˈfi/",
   "def_zh": "持有人退出基金时按合同可能支付的费用。核算短期持有成本应查份额类别和持有天数，证券账户与养老账户的取用限制还需另核。",
   "def_en": "Charge on withdrawal of fund units.",
   "ex": "The redemption fee depends on holding time."
  }
 ],
 "cases": {
  "main": "两只跟踪相同指数的基金，费率低的那只一定更合算吗？<br>以下为教学模拟，按各题独立给定的数据作答。"
 },
 "summary": "<h1>基金、ETF 与个人投资工具箱</h1><p>两只跟踪相同指数的基金，费率低的那只一定更合算吗？</p><div class=\"tip\">把跟踪差异、买卖成本与持有期一起比较。</div><p><b>共同基金</b>　汇集持有人资金并按约定策略投资的基金形式。</p><p><b>交易型开放式基金</b>　份额可在交易所买卖并具有申购赎回机制的基金。</p><p><b>资产净值</b>　资产公允价值合计减负债，除以流通份额得到单位净值。</p><p><b>费用率</b>　按一定口径统计的年度运营费用占平均净资产的比例。</p><p><b>跟踪差异</b>　基金在给定期间的收益率减基准收益率。</p><p><b>跟踪误差</b>　多期基金与基准收益差的标准差。</p><p><b>买卖价差</b>　同一时刻最优卖价与最优买价之差。</p><p><b>组合换手率</b>　衡量一段时间内持仓被替换的程度，常参考买卖金额与平均资产规模。</p><p><b>基金投资授权</b>　产品文件规定的资产范围、业绩基准和风险约束。</p><p><b>赎回费</b>　持有人退出基金时按合同可能支付的费用。</p><p>模拟平均资产10万元，年费率0.2%，忽略资产变化，年费用多少元？</p><div class=\"formula\">1000 × (0.2) ≈ 200 元</div><p>单位净值2元，同一时点交易价格2.04元，场内溢价率多少？</p><div class=\"formula\">((2.04) ÷ 2-1) × 100 ≈ 2 %</div><h3>案例复盘 · 教学模拟</h3><p>两只指数产品分别收取年费0.15%和0.35%，一次完整买卖的合计交易成本为0.50%和0.10%。</p><p>第一只每年节省0.20个百分点，但进出多花0.40个百分点。忽略复利和其他差异，约两年才能抵消。</p><p>若半年后退出，第一只约花0.575%，第二只约花0.275%。长期结论与短期不同。</p><p>补查历史跟踪偏离、交易深度、账户限制和申赎条件。若直接使用扣费后历史回报，不再重复减同一笔费用。</p>",
 "weekend": {
  "minutes": 90,
  "html": "<h3>★ 基金对比工具：费率、跟踪误差、回撤、规模</h3><p>先用以下模拟数据做两个独立的单元测试，再接入真实材料。公式中 x 代表题目变化的参数，** 表示乘方。</p><p>模拟平均资产10万元，年费率0.2%，忽略资产变化，年费用多少元？</p><pre>1000*x</pre><p>1000 × (0.2) ≈ 200 元</p><details><summary>模拟平均资产10万元，年费率0.6%，忽略资产变化，年费用多少元？</summary>1000 × (0.6) ≈ 600 元</details><p>单位净值2元，同一时点交易价格2.04元，场内溢价率多少？</p><pre>(x/2-1)*100</pre><p>((2.04) ÷ 2-1) × 100 ≈ 2 %</p><details><summary>单位净值2元，同一时点交易价格2.1元，场内溢价率多少？</summary>((2.1) ÷ 2-1) × 100 ≈ 5 %</details><h3>研究记录</h3><p>两只跟踪相同指数的基金，费率低的那只一定更合算吗？</p><p>列出原始数据、观察日期、计量单位和缺失项。改变一个假设，比较结论。将计算与解释分开保存，记录哪条证据会使你改变判断。</p>"
 },
 "sources": [
  [
   "Mutual Fund and ETF Fees and Expenses – Investor Bulletin",
   "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/mutual-fund-and-etf-fees-and-expenses-investor-bulletin"
  ]
 ],
 "refs": "链接供案例背景或方法延伸阅读。练习数据均为模拟，未代表实际成交或投资建议。"
};
