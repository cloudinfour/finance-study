(window.FIN = window.FIN || {units:{}}).units.U41 = {
 "id": "U41",
 "title": "乘数估值深入与剩余收益模型",
 "subtitle": "Market-Based Valuation · Residual Income Valuation",
 "tagline": "案例推演与计算练习",
 "opening": "一家银行长期按净资产七折交易。折价是便宜，还是预期资本回报低于要求回报？",
 "points": [
  "EQ-9",
  "EQ-10"
 ],
 "lessons": [
  {
   "id": "U41-L01",
   "title": "可比公司",
   "minutes": 4,
   "html": "<div class=\"def\"><b>comparable company</b><br>A comparable company faces similar risks.</div><div class=\"hook\"><p>一家银行长期按净资产七折交易。折价是便宜，还是预期资本回报低于要求回报？</p></div><p>在业务、盈利、增长和风险等方面可以作为估值参照的企业。</p><p>银行与软件企业即使市值相同也不宜直接套用同一倍数。</p><div class=\"muted small\">所属知识点 · 乘数估值深入</div>",
   "checks": [
    "U41-CP-01"
   ]
  },
  {
   "id": "U41-L02",
   "title": "正常化盈利",
   "minutes": 4,
   "html": "<div class=\"def\"><b>normalized earnings</b><br>Normalized earnings smooth temporary shocks.</div><p>去除一次事项并考虑完整周期后估计的可持续盈利。</p><p>周期股可以参考中周期利润率乘当前规模，避免用景气高点的低市盈率误判。</p><h3>模拟案例 · 阅读数据</h3><p>银行每股净资产10元，预期长期权益回报7%，权益资本成本10%，永久增长率假设为零。</p><details class=\"card\"><summary>回忆上一节 · 可比公司</summary><p>在业务、盈利、增长和风险等方面可以作为估值参照的企业。银行与软件企业即使市值相同也不宜直接套用同一倍数。</p></details><div class=\"muted small\">所属知识点 · 乘数估值深入</div>",
   "checks": [
    "U41-CP-02"
   ]
  },
  {
   "id": "U41-L03",
   "title": "前瞻倍数",
   "minutes": 4,
   "html": "<div class=\"def\"><b>forward multiple</b><br>An optimistic forecast lowers the forward multiple.</div><p>以当前价格与未来预期盈利等指标相除得到的估值比率。</p><p>比较前需对齐预测年度，并检查一致预期更新是否滞后。</p><h3>想一想</h3><p>在周期顶部如何做正常化？</p><details class=\"card\"><summary>对照推理过程</summary><p>用全周期平均利润率8%乘当前可持续收入1000万元，估计正常盈利80万元。若当前利润160万元，按它计算的市盈率可能只有正常化倍数的一半。</p></details><details class=\"card\"><summary>回忆上一节 · 正常化盈利</summary><p>去除一次事项并考虑完整周期后估计的可持续盈利。周期股可以参考中周期利润率乘当前规模，避免用景气高点的低市盈率误判。</p></details><div class=\"muted small\">所属知识点 · 乘数估值深入</div>",
   "checks": [
    "U41-CP-03"
   ]
  },
  {
   "id": "U41-L04",
   "title": "经营价值倍数",
   "minutes": 4,
   "html": "<div class=\"def\"><b>operating multiple</b><br>An operating multiple compares similar businesses.</div><p>用经营资产价值对照相同资本口径下的经营指标。</p><p>企业价值除以息税折旧摊销前利润便于比较不同融资结构，但忽略资本投入差异。</p><details class=\"card\"><summary>回忆上一节 · 前瞻倍数</summary><p>以当前价格与未来预期盈利等指标相除得到的估值比率。比较前需对齐预测年度，并检查一致预期更新是否滞后。</p></details><div class=\"muted small\">所属知识点 · 乘数估值深入</div>",
   "checks": [
    "U41-CP-04"
   ]
  },
  {
   "id": "U41-L05",
   "title": "价格动量",
   "minutes": 4,
   "html": "<div class=\"def\"><b>price momentum</b><br>Price momentum reversed after the announcement.</div><p>近期相对强弱在后续一段时期可能延续的经验现象。</p><p>将它用于同业比较时须预先固定观察窗口，不能把上涨本身当成估值依据。</p><h3>模拟案例 · 拆解问题</h3><details class=\"card\"><summary>回看前面的推演</summary><p>银行每股净资产10元，预期长期权益回报7%，权益资本成本10%，永久增长率假设为零。</p></details><p>每年每股利润0.7元，权益资本费用1元，剩余收益为负0.3元。</p><details class=\"card\"><summary>回忆上一节 · 经营价值倍数</summary><p>用经营资产价值对照相同资本口径下的经营指标。企业价值除以息税折旧摊销前利润便于比较不同融资结构，但忽略资本投入差异。</p></details><div class=\"muted small\">所属知识点 · 乘数估值深入</div>",
   "checks": [
    "U41-CP-05"
   ]
  },
  {
   "id": "U41-L06",
   "title": "权益资本费用",
   "minutes": 4,
   "html": "<div class=\"def\"><b>equity charge</b><br>The equity charge sets a profit hurdle.</div><p>期初账面权益乘股东要求的回报率。</p><p>权益100万元、成本率10%时，即使赚了8万元仍少覆盖2万元资本要求。</p><h3>想一想</h3><p>企业价值倍数与权益倍数如何区分？</p><details class=\"card\"><summary>对照推理过程</summary><p>息税折旧摊销前收益尚未扣利息，通常与企业价值相配。净利润若归普通股东，应与普通股权益市值相配。</p></details><details class=\"card\"><summary>回忆上一节 · 价格动量</summary><p>近期相对强弱在后续一段时期可能延续的经验现象。将它用于同业比较时须预先固定观察窗口，不能把上涨本身当成估值依据。</p></details><div class=\"muted small\">所属知识点 · 剩余收益模型</div>",
   "checks": [
    "U41-CP-06"
   ]
  },
  {
   "id": "U41-L07",
   "title": "剩余收益",
   "minutes": 5,
   "html": "<div class=\"def\"><b>residual income</b><br>Residual income can be negative despite positive profit.</div><p>归属股东的盈利扣除权益资本费用后的经济增量。</p><p>长期为负可能使合理价格低于账面值；估值要将未来各期增量折现再加期初权益。</p><h3>模拟案例 · 验证假设</h3><details class=\"card\"><summary>回看前面的推演</summary><p>银行每股净资产10元，预期长期权益回报7%，权益资本成本10%，永久增长率假设为零。</p><p>每年每股利润0.7元，权益资本费用1元，剩余收益为负0.3元。</p></details><p>若这项差额永续且符合清洁盈余条件，剩余收益现值为负3元。加上期初净资产，模型价值恰为7元。</p><h3>动手算 · 教学模拟</h3><p>期初权益200万元，股权成本10%，净利16万元，剩余收益多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">(16)-20 ≈ -4 万元</div></details><div class=\"muted small\">所属知识点 · 剩余收益模型</div>",
   "checks": [
    "U41-CP-07"
   ]
  },
  {
   "id": "U41-L08",
   "title": "清洁盈余关系",
   "minutes": 4,
   "html": "<div class=\"def\"><b>clean surplus relation</b><br>The clean surplus relation connects earnings and equity.</div><p>在无其他所有者交易等条件下，期末账面权益等于期初加利润减股利。</p><p>其他综合收益绕过净利润时，应检查是否需要调整模型。</p><h3>想一想</h3><p>如何检查清洁盈余？</p><details class=\"card\"><summary>对照推理过程</summary><p>期初权益100，净利12，现金分红5，若无其他变动应为107。报表若列110，查其他综合收益、增发及直接计入权益的调整。</p></details><details class=\"card\"><summary>回忆上一节 · 剩余收益</summary><p>归属股东的盈利扣除权益资本费用后的经济增量。长期为负可能使合理价格低于账面值；估值要将未来各期增量折现再加期初权益。</p></details><div class=\"muted small\">所属知识点 · 剩余收益模型</div>",
   "checks": [
    "U41-CP-08"
   ]
  },
  {
   "id": "U41-L09",
   "title": "持续性",
   "minutes": 4,
   "html": "<div class=\"def\"><b>persistence</b><br>Competition reduced earnings persistence.</div><p>描述当前超额盈利在未来能保留多大比例。</p><p>竞争加剧可能使超额回报逐步衰减，不能把一次资产处置带来的利润永久化。</p><details class=\"card\"><summary>回忆上一节 · 清洁盈余关系</summary><p>在无其他所有者交易等条件下，期末账面权益等于期初加利润减股利。其他综合收益绕过净利润时，应检查是否需要调整模型。</p></details><div class=\"muted small\">所属知识点 · 剩余收益模型</div>",
   "checks": [
    "U41-CP-09"
   ]
  },
  {
   "id": "U41-L10",
   "title": "理论合理倍数",
   "minutes": 5,
   "html": "<div class=\"def\"><b>justified multiple</b><br>A justified multiple depends on sustainable growth.</div><p>由回报率、风险和增长假设推导的估值比例。</p><p>稳定增长下合理市净率可写成权益回报减增长除以权益成本减增长，要求分母为正。</p><h3>模拟案例 · 形成判断</h3><details class=\"card\"><summary>回看前面的推演</summary><p>银行每股净资产10元，预期长期权益回报7%，权益资本成本10%，永久增长率假设为零。</p><p>每年每股利润0.7元，权益资本费用1元，剩余收益为负0.3元。</p><p>若这项差额永续且符合清洁盈余条件，剩余收益现值为负3元。加上期初净资产，模型价值恰为7元。</p></details><p>这解释了七折交易可能有基本面原因。再检查坏账确认、资本补充需求及盈利修复速度，不能从价格反推出唯一解释。</p><h3>动手算 · 教学模拟</h3><p>稳定期权益回报9%，增长3%，权益成本11%，按稳定模型合理市净率多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">((9)-3) ÷ 8 ≈ 0.75 倍</div></details><div class=\"muted small\">所属知识点 · 剩余收益模型</div>",
   "checks": [
    "U41-CP-10"
   ]
  }
 ],
 "questions": [
  {
   "id": "U41-CP-01",
   "type": "mc",
   "lesson": "U41-L01",
   "kp": "EQ-9",
   "diff": 1,
   "stem": "哪一项最能解释 comparable company（可比公司）？",
   "options": [
    "用经营资产价值对照相同资本口径下的经营指标",
    "描述当前超额盈利在未来能保留多大比例",
    "在业务、盈利、增长和风险等方面可以作为估值参照的企业"
   ],
   "answer": 2,
   "explain": "在业务、盈利、增长和风险等方面可以作为估值参照的企业。银行与软件企业即使市值相同也不宜直接套用同一倍数。",
   "check": true
  },
  {
   "id": "U41-CP-02",
   "type": "mc",
   "lesson": "U41-L02",
   "kp": "EQ-9",
   "diff": 1,
   "stem": "哪一项最能解释 normalized earnings（正常化盈利）？",
   "options": [
    "用经营资产价值对照相同资本口径下的经营指标",
    "去除一次事项并考虑完整周期后估计的可持续盈利",
    "期初账面权益乘股东要求的回报率"
   ],
   "answer": 1,
   "explain": "去除一次事项并考虑完整周期后估计的可持续盈利。周期股可以参考中周期利润率乘当前规模，避免用景气高点的低市盈率误判。",
   "check": true
  },
  {
   "id": "U41-CP-03",
   "type": "mc",
   "lesson": "U41-L03",
   "kp": "EQ-9",
   "diff": 1,
   "stem": "哪一项最能解释 forward multiple（前瞻倍数）？",
   "options": [
    "以当前价格与未来预期盈利等指标相除得到的估值比率",
    "在业务、盈利、增长和风险等方面可以作为估值参照的企业",
    "去除一次事项并考虑完整周期后估计的可持续盈利"
   ],
   "answer": 0,
   "explain": "以当前价格与未来预期盈利等指标相除得到的估值比率。比较前需对齐预测年度，并检查一致预期更新是否滞后。",
   "check": true
  },
  {
   "id": "U41-CP-04",
   "type": "mc",
   "lesson": "U41-L04",
   "kp": "EQ-9",
   "diff": 1,
   "stem": "哪一项最能解释 operating multiple（经营价值倍数）？",
   "options": [
    "用经营资产价值对照相同资本口径下的经营指标",
    "近期相对强弱在后续一段时期可能延续的经验现象",
    "去除一次事项并考虑完整周期后估计的可持续盈利"
   ],
   "answer": 0,
   "explain": "用经营资产价值对照相同资本口径下的经营指标。企业价值除以息税折旧摊销前利润便于比较不同融资结构，但忽略资本投入差异。",
   "check": true
  },
  {
   "id": "U41-CP-05",
   "type": "mc",
   "lesson": "U41-L05",
   "kp": "EQ-9",
   "diff": 1,
   "stem": "哪一项最能解释 price momentum（价格动量）？",
   "options": [
    "描述当前超额盈利在未来能保留多大比例",
    "近期相对强弱在后续一段时期可能延续的经验现象",
    "以当前价格与未来预期盈利等指标相除得到的估值比率"
   ],
   "answer": 1,
   "explain": "近期相对强弱在后续一段时期可能延续的经验现象。将它用于同业比较时须预先固定观察窗口，不能把上涨本身当成估值依据。",
   "check": true
  },
  {
   "id": "U41-CP-06",
   "type": "mc",
   "lesson": "U41-L06",
   "kp": "EQ-10",
   "diff": 1,
   "stem": "哪一项最能解释 equity charge（权益资本费用）？",
   "options": [
    "去除一次事项并考虑完整周期后估计的可持续盈利",
    "由回报率、风险和增长假设推导的估值比例",
    "期初账面权益乘股东要求的回报率"
   ],
   "answer": 2,
   "explain": "期初账面权益乘股东要求的回报率。权益100万元、成本率10%时，即使赚了8万元仍少覆盖2万元资本要求。",
   "check": true
  },
  {
   "id": "U41-CP-07",
   "type": "mc",
   "lesson": "U41-L07",
   "kp": "EQ-10",
   "diff": 1,
   "stem": "哪一项最能解释 residual income（剩余收益）？",
   "options": [
    "近期相对强弱在后续一段时期可能延续的经验现象",
    "归属股东的盈利扣除权益资本费用后的经济增量",
    "在业务、盈利、增长和风险等方面可以作为估值参照的企业"
   ],
   "answer": 1,
   "explain": "归属股东的盈利扣除权益资本费用后的经济增量。长期为负可能使合理价格低于账面值；估值要将未来各期增量折现再加期初权益。",
   "check": true
  },
  {
   "id": "U41-CP-08",
   "type": "mc",
   "lesson": "U41-L08",
   "kp": "EQ-10",
   "diff": 1,
   "stem": "哪一项最能解释 clean surplus relation（清洁盈余关系）？",
   "options": [
    "以当前价格与未来预期盈利等指标相除得到的估值比率",
    "在无其他所有者交易等条件下，期末账面权益等于期初加利润减股利",
    "在业务、盈利、增长和风险等方面可以作为估值参照的企业"
   ],
   "answer": 1,
   "explain": "在无其他所有者交易等条件下，期末账面权益等于期初加利润减股利。其他综合收益绕过净利润时，应检查是否需要调整模型。",
   "check": true
  },
  {
   "id": "U41-CP-09",
   "type": "mc",
   "lesson": "U41-L09",
   "kp": "EQ-10",
   "diff": 1,
   "stem": "哪一项最能解释 persistence（持续性）？",
   "options": [
    "近期相对强弱在后续一段时期可能延续的经验现象",
    "归属股东的盈利扣除权益资本费用后的经济增量",
    "描述当前超额盈利在未来能保留多大比例"
   ],
   "answer": 2,
   "explain": "描述当前超额盈利在未来能保留多大比例。竞争加剧可能使超额回报逐步衰减，不能把一次资产处置带来的利润永久化。",
   "check": true
  },
  {
   "id": "U41-CP-10",
   "type": "mc",
   "lesson": "U41-L10",
   "kp": "EQ-10",
   "diff": 1,
   "stem": "哪一项最能解释 justified multiple（理论合理倍数）？",
   "options": [
    "归属股东的盈利扣除权益资本费用后的经济增量",
    "去除一次事项并考虑完整周期后估计的可持续盈利",
    "由回报率、风险和增长假设推导的估值比例"
   ],
   "answer": 2,
   "explain": "由回报率、风险和增长假设推导的估值比例。稳定增长下合理市净率可写成权益回报减增长除以权益成本减增长，要求分母为正。",
   "check": true
  },
  {
   "id": "U41-MC-01",
   "type": "mc",
   "lesson": "U41-L01",
   "kp": "EQ-9",
   "diff": 2,
   "stem": "银行与软件企业即使市值相同也不宜直接套用同一倍数。<br>这段话对应哪个概念？",
   "options": [
    "清洁盈余关系",
    "价格动量",
    "可比公司"
   ],
   "answer": 2,
   "explain": "<b>可比公司</b>。银行与软件企业即使市值相同也不宜直接套用同一倍数。<br>可比公司：在业务、盈利、增长和风险等方面可以作为估值参照的企业。<br>价格动量：近期相对强弱在后续一段时期可能延续的经验现象。<br>清洁盈余关系：在无其他所有者交易等条件下，期末账面权益等于期初加利润减股利。"
  },
  {
   "id": "U41-MC-02",
   "type": "mc",
   "lesson": "U41-L02",
   "kp": "EQ-9",
   "diff": 2,
   "stem": "周期股可以参考中周期利润率乘当前规模，避免用景气高点的低市盈率误判。<br>这段话对应哪个概念？",
   "options": [
    "前瞻倍数",
    "正常化盈利",
    "经营价值倍数"
   ],
   "answer": 1,
   "explain": "<b>正常化盈利</b>。周期股可以参考中周期利润率乘当前规模，避免用景气高点的低市盈率误判。<br>正常化盈利：去除一次事项并考虑完整周期后估计的可持续盈利。<br>前瞻倍数：以当前价格与未来预期盈利等指标相除得到的估值比率。<br>经营价值倍数：用经营资产价值对照相同资本口径下的经营指标。"
  },
  {
   "id": "U41-MC-03",
   "type": "mc",
   "lesson": "U41-L03",
   "kp": "EQ-9",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>An optimistic forecast lowers the forward multiple.</i><br>其中的核心术语指什么？",
   "options": [
    "清洁盈余关系",
    "权益资本费用",
    "前瞻倍数"
   ],
   "answer": 2,
   "explain": "<b>前瞻倍数</b>。比较前需对齐预测年度，并检查一致预期更新是否滞后。<br>前瞻倍数：以当前价格与未来预期盈利等指标相除得到的估值比率。<br>权益资本费用：期初账面权益乘股东要求的回报率。<br>清洁盈余关系：在无其他所有者交易等条件下，期末账面权益等于期初加利润减股利。"
  },
  {
   "id": "U41-MC-04",
   "type": "mc",
   "lesson": "U41-L04",
   "kp": "EQ-9",
   "diff": 2,
   "stem": "企业价值除以息税折旧摊销前利润便于比较不同融资结构，但忽略资本投入差异。<br>这段话对应哪个概念？",
   "options": [
    "持续性",
    "经营价值倍数",
    "可比公司"
   ],
   "answer": 1,
   "explain": "<b>经营价值倍数</b>。企业价值除以息税折旧摊销前利润便于比较不同融资结构，但忽略资本投入差异。<br>可比公司：在业务、盈利、增长和风险等方面可以作为估值参照的企业。<br>经营价值倍数：用经营资产价值对照相同资本口径下的经营指标。<br>持续性：描述当前超额盈利在未来能保留多大比例。"
  },
  {
   "id": "U41-MC-05",
   "type": "mc",
   "lesson": "U41-L05",
   "kp": "EQ-9",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Persistence of relative price movements.",
   "options": [
    "forward multiple",
    "normalized earnings",
    "price momentum"
   ],
   "answer": 2,
   "explain": "<b>价格动量</b>。将它用于同业比较时须预先固定观察窗口，不能把上涨本身当成估值依据。<br>正常化盈利：去除一次事项并考虑完整周期后估计的可持续盈利。<br>前瞻倍数：以当前价格与未来预期盈利等指标相除得到的估值比率。<br>价格动量：近期相对强弱在后续一段时期可能延续的经验现象。"
  },
  {
   "id": "U41-MC-06",
   "type": "mc",
   "lesson": "U41-L06",
   "kp": "EQ-10",
   "diff": 2,
   "stem": "权益100万元、成本率10%时，即使赚了8万元仍少覆盖2万元资本要求。<br>这段话对应哪个概念？",
   "options": [
    "权益资本费用",
    "前瞻倍数",
    "正常化盈利"
   ],
   "answer": 0,
   "explain": "<b>权益资本费用</b>。权益100万元、成本率10%时，即使赚了8万元仍少覆盖2万元资本要求。<br>正常化盈利：去除一次事项并考虑完整周期后估计的可持续盈利。<br>前瞻倍数：以当前价格与未来预期盈利等指标相除得到的估值比率。<br>权益资本费用：期初账面权益乘股东要求的回报率。"
  },
  {
   "id": "U41-MC-07",
   "type": "mc",
   "lesson": "U41-L07",
   "kp": "EQ-10",
   "diff": 2,
   "stem": "长期为负可能使合理价格低于账面值；估值要将未来各期增量折现再加期初权益。<br>这段话对应哪个概念？",
   "options": [
    "剩余收益",
    "理论合理倍数",
    "清洁盈余关系"
   ],
   "answer": 0,
   "explain": "<b>剩余收益</b>。长期为负可能使合理价格低于账面值；估值要将未来各期增量折现再加期初权益。<br>剩余收益：归属股东的盈利扣除权益资本费用后的经济增量。<br>清洁盈余关系：在无其他所有者交易等条件下，期末账面权益等于期初加利润减股利。<br>理论合理倍数：由回报率、风险和增长假设推导的估值比例。"
  },
  {
   "id": "U41-MC-08",
   "type": "mc",
   "lesson": "U41-L08",
   "kp": "EQ-10",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>The clean surplus relation connects earnings and equity.</i><br>其中的核心术语指什么？",
   "options": [
    "理论合理倍数",
    "经营价值倍数",
    "清洁盈余关系"
   ],
   "answer": 2,
   "explain": "<b>清洁盈余关系</b>。其他综合收益绕过净利润时，应检查是否需要调整模型。<br>经营价值倍数：用经营资产价值对照相同资本口径下的经营指标。<br>清洁盈余关系：在无其他所有者交易等条件下，期末账面权益等于期初加利润减股利。<br>理论合理倍数：由回报率、风险和增长假设推导的估值比例。"
  },
  {
   "id": "U41-MC-09",
   "type": "mc",
   "lesson": "U41-L09",
   "kp": "EQ-10",
   "diff": 2,
   "stem": "竞争加剧可能使超额回报逐步衰减，不能把一次资产处置带来的利润永久化。<br>这段话对应哪个概念？",
   "options": [
    "持续性",
    "剩余收益",
    "清洁盈余关系"
   ],
   "answer": 0,
   "explain": "<b>持续性</b>。竞争加剧可能使超额回报逐步衰减，不能把一次资产处置带来的利润永久化。<br>剩余收益：归属股东的盈利扣除权益资本费用后的经济增量。<br>清洁盈余关系：在无其他所有者交易等条件下，期末账面权益等于期初加利润减股利。<br>持续性：描述当前超额盈利在未来能保留多大比例。"
  },
  {
   "id": "U41-MC-10",
   "type": "mc",
   "lesson": "U41-L10",
   "kp": "EQ-10",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Valuation ratio implied by fundamentals.",
   "options": [
    "price momentum",
    "operating multiple",
    "justified multiple"
   ],
   "answer": 2,
   "explain": "<b>理论合理倍数</b>。稳定增长下合理市净率可写成权益回报减增长除以权益成本减增长，要求分母为正。<br>经营价值倍数：用经营资产价值对照相同资本口径下的经营指标。<br>价格动量：近期相对强弱在后续一段时期可能延续的经验现象。<br>理论合理倍数：由回报率、风险和增长假设推导的估值比例。"
  },
  {
   "id": "U41-CS-01",
   "type": "mc",
   "lesson": "U41-L10",
   "kp": "EQ-10",
   "diff": 3,
   "stem": "对本案例「乘数估值深入与剩余收益模型」，最合理的判断是什么？",
   "options": [
    "只挑市净率最高的同行作参照",
    "估算正常化权益回报和剩余收益",
    "账面值天然是市场底价"
   ],
   "answer": 1,
   "explain": "估算正常化权益回报和剩余收益。在业务、盈利、增长和风险等方面可以作为估值参照的企业。银行与软件企业即使市值相同也不宜直接套用同一倍数。",
   "caseId": "main"
  },
  {
   "id": "U41-CS-02",
   "type": "mc",
   "lesson": "U41-L07",
   "kp": "EQ-10",
   "diff": 2,
   "stem": "期初权益200万元，股权成本10%，净利16万元，剩余收益多少？",
   "options": [
    "-5.6万元",
    "-4万元",
    "-4.8万元"
   ],
   "answer": 1,
   "explain": "(16)-20 ≈ -4 万元",
   "caseId": "main"
  },
  {
   "id": "U41-NUM-01",
   "kp": "EQ-10",
   "type": "num",
   "lesson": "U41-L07",
   "stem": "期初权益200万元，股权成本10%，净利26万元，剩余收益多少？ 输入数值，保留两位小数。",
   "answer": 6.0,
   "tol": 0.00501,
   "unit": "万元",
   "explain": "(26)-20 ≈ 6 万元",
   "diff": 2
  },
  {
   "id": "U41-CS-03",
   "type": "mc",
   "lesson": "U41-L10",
   "kp": "EQ-10",
   "diff": 2,
   "stem": "稳定期权益回报9%，增长3%，权益成本11%，按稳定模型合理市净率多少？",
   "options": [
    "0.75倍",
    "0.9倍",
    "0.6倍"
   ],
   "answer": 0,
   "explain": "((9)-3) ÷ 8 ≈ 0.75 倍",
   "caseId": "main"
  },
  {
   "id": "U41-NUM-02",
   "kp": "EQ-10",
   "type": "num",
   "lesson": "U41-L10",
   "stem": "稳定期权益回报13%，增长3%，权益成本11%，按稳定模型合理市净率多少？ 输入数值，保留两位小数。",
   "answer": 1.25,
   "tol": 0.00501,
   "unit": "倍",
   "explain": "((13)-3) ÷ 8 ≈ 1.25 倍",
   "diff": 2
  },
  {
   "id": "U41-OPEN-01",
   "type": "open",
   "kp": "EQ-10",
   "lesson": "U41-L10",
   "diff": 3,
   "stem": "一家银行长期按净资产七折交易。折价是便宜，还是预期资本回报低于要求回报？请用两条证据回应「账面值天然是市场底价」，并指出还需要哪些数据。",
   "reference": "估算正常化权益回报和剩余收益。<br>银行每股净资产10元，预期长期权益回报7%，权益资本成本10%，永久增长率假设为零。<br>每年每股利润0.7元，权益资本费用1元，剩余收益为负0.3元。<br>若这项差额永续且符合清洁盈余条件，剩余收益现值为负3元。加上期初净资产，模型价值恰为7元。<br>这解释了七折交易可能有基本面原因。再检查坏账确认、资本补充需求及盈利修复速度，不能从价格反推出唯一解释。<br>可交付成果：★ 剩余收益模型；PB-ROE 散点图"
  }
 ],
 "cards": [
  {
   "id": "U41-C-01",
   "lesson": "U41-L01",
   "front": "银行与软件企业即使市值相同也不宜直接套用同一倍数。<br>这里最相关的概念是什么？",
   "back": "<b>可比公司</b> · comparable company /ˈkɑmpɝəbəl ˈkʌmpəni/<br>在业务、盈利、增长和风险等方面可以作为估值参照的企业。"
  },
  {
   "id": "U41-C-02",
   "lesson": "U41-L02",
   "front": "周期股可以参考中周期利润率乘当前规模，避免用景气高点的低市盈率误判。<br>这里最相关的概念是什么？",
   "back": "<b>正常化盈利</b> · normalized earnings /ˈnɔɹməˌlaɪzd ˈɝnɪŋz/<br>去除一次事项并考虑完整周期后估计的可持续盈利。"
  },
  {
   "id": "U41-C-03",
   "lesson": "U41-L03",
   "front": "比较前需对齐预测年度，并检查一致预期更新是否滞后。<br>这里最相关的概念是什么？",
   "back": "<b>前瞻倍数</b> · forward multiple /ˈfɔɹwɝd ˈmʌltəpəl/<br>以当前价格与未来预期盈利等指标相除得到的估值比率。"
  },
  {
   "id": "U41-C-04",
   "lesson": "U41-L04",
   "front": "企业价值除以息税折旧摊销前利润便于比较不同融资结构，但忽略资本投入差异。<br>这里最相关的概念是什么？",
   "back": "<b>经营价值倍数</b> · operating multiple /ˈɑpɝˌeɪtɪŋ ˈmʌltəpəl/<br>用经营资产价值对照相同资本口径下的经营指标。"
  },
  {
   "id": "U41-C-05",
   "lesson": "U41-L05",
   "front": "将它用于同业比较时须预先固定观察窗口，不能把上涨本身当成估值依据。<br>这里最相关的概念是什么？",
   "back": "<b>价格动量</b> · price momentum /ˈpɹaɪs moʊˈmɛntəm/<br>近期相对强弱在后续一段时期可能延续的经验现象。"
  },
  {
   "id": "U41-C-06",
   "lesson": "U41-L06",
   "front": "权益100万元、成本率10%时，即使赚了8万元仍少覆盖2万元资本要求。<br>这里最相关的概念是什么？",
   "back": "<b>权益资本费用</b> · equity charge /ˈɛkwəti ˈtʃɑɹdʒ/<br>期初账面权益乘股东要求的回报率。"
  },
  {
   "id": "U41-C-07",
   "lesson": "U41-L07",
   "front": "长期为负可能使合理价格低于账面值；估值要将未来各期增量折现再加期初权益。<br>这里最相关的概念是什么？",
   "back": "<b>剩余收益</b> · residual income /ɹɪˈzɪdʒuəl ˈɪnkʌm/<br>归属股东的盈利扣除权益资本费用后的经济增量。"
  },
  {
   "id": "U41-C-08",
   "lesson": "U41-L08",
   "front": "其他综合收益绕过净利润时，应检查是否需要调整模型。<br>这里最相关的概念是什么？",
   "back": "<b>清洁盈余关系</b> · clean surplus relation /ˈklin ˈsɝpləs ɹiˈleɪʃən/<br>在无其他所有者交易等条件下，期末账面权益等于期初加利润减股利。"
  },
  {
   "id": "U41-C-09",
   "lesson": "U41-L09",
   "front": "竞争加剧可能使超额回报逐步衰减，不能把一次资产处置带来的利润永久化。<br>这里最相关的概念是什么？",
   "back": "<b>持续性</b> · persistence /pɝˈsɪstəns/<br>描述当前超额盈利在未来能保留多大比例。"
  },
  {
   "id": "U41-C-10",
   "lesson": "U41-L10",
   "front": "稳定增长下合理市净率可写成权益回报减增长除以权益成本减增长，要求分母为正。<br>这里最相关的概念是什么？",
   "back": "<b>理论合理倍数</b> · justified multiple /ˈdʒəstəˌfaɪd ˈmʌltəpəl/<br>由回报率、风险和增长假设推导的估值比例。"
  }
 ],
 "terms": [
  {
   "id": "T-U41-01",
   "kp": "EQ-9",
   "lesson": "U41-L01",
   "zh": "可比公司",
   "en": "comparable company",
   "ipa": "/ˈkɑmpɝəbəl ˈkʌmpəni/",
   "def_zh": "在业务、盈利、增长和风险等方面可以作为估值参照的企业。银行与软件企业即使市值相同也不宜直接套用同一倍数。",
   "def_en": "Business with similar economic characteristics.",
   "ex": "A comparable company faces similar risks."
  },
  {
   "id": "T-U41-02",
   "kp": "EQ-9",
   "lesson": "U41-L02",
   "zh": "正常化盈利",
   "en": "normalized earnings",
   "ipa": "/ˈnɔɹməˌlaɪzd ˈɝnɪŋz/",
   "def_zh": "去除一次事项并考虑完整周期后估计的可持续盈利。周期股可以参考中周期利润率乘当前规模，避免用景气高点的低市盈率误判。",
   "def_en": "Sustainable profits adjusted for unusual conditions.",
   "ex": "Normalized earnings smooth temporary shocks."
  },
  {
   "id": "T-U41-03",
   "kp": "EQ-9",
   "lesson": "U41-L03",
   "zh": "前瞻倍数",
   "en": "forward multiple",
   "ipa": "/ˈfɔɹwɝd ˈmʌltəpəl/",
   "def_zh": "以当前价格与未来预期盈利等指标相除得到的估值比率。比较前需对齐预测年度，并检查一致预期更新是否滞后。",
   "def_en": "Valuation relative to forecast results.",
   "ex": "An optimistic forecast lowers the forward multiple."
  },
  {
   "id": "T-U41-04",
   "kp": "EQ-9",
   "lesson": "U41-L04",
   "zh": "经营价值倍数",
   "en": "operating multiple",
   "ipa": "/ˈɑpɝˌeɪtɪŋ ˈmʌltəpəl/",
   "def_zh": "用经营资产价值对照相同资本口径下的经营指标。企业价值除以息税折旧摊销前利润便于比较不同融资结构，但忽略资本投入差异。",
   "def_en": "Operating asset value relative to operating performance.",
   "ex": "An operating multiple compares similar businesses."
  },
  {
   "id": "T-U41-05",
   "kp": "EQ-9",
   "lesson": "U41-L05",
   "zh": "价格动量",
   "en": "price momentum",
   "ipa": "/ˈpɹaɪs moʊˈmɛntəm/",
   "def_zh": "近期相对强弱在后续一段时期可能延续的经验现象。将它用于同业比较时须预先固定观察窗口，不能把上涨本身当成估值依据。",
   "def_en": "Persistence of relative price movements.",
   "ex": "Price momentum reversed after the announcement."
  },
  {
   "id": "T-U41-06",
   "kp": "EQ-10",
   "lesson": "U41-L06",
   "zh": "权益资本费用",
   "en": "equity charge",
   "ipa": "/ˈɛkwəti ˈtʃɑɹdʒ/",
   "def_zh": "期初账面权益乘股东要求的回报率。权益100万元、成本率10%时，即使赚了8万元仍少覆盖2万元资本要求。",
   "def_en": "Required earnings on opening equity.",
   "ex": "The equity charge sets a profit hurdle."
  },
  {
   "id": "T-U41-07",
   "kp": "EQ-10",
   "lesson": "U41-L07",
   "zh": "剩余收益",
   "en": "residual income",
   "ipa": "/ɹɪˈzɪdʒuəl ˈɪnkʌm/",
   "def_zh": "归属股东的盈利扣除权益资本费用后的经济增量。长期为负可能使合理价格低于账面值；估值要将未来各期增量折现再加期初权益。",
   "def_en": "Profit above the cost of equity capital.",
   "ex": "Residual income can be negative despite positive profit."
  },
  {
   "id": "T-U41-08",
   "kp": "EQ-10",
   "lesson": "U41-L08",
   "zh": "清洁盈余关系",
   "en": "clean surplus relation",
   "ipa": "/ˈklin ˈsɝpləs ɹiˈleɪʃən/",
   "def_zh": "在无其他所有者交易等条件下，期末账面权益等于期初加利润减股利。其他综合收益绕过净利润时，应检查是否需要调整模型。",
   "def_en": "Book equity changes explained by profit and owner transactions.",
   "ex": "The clean surplus relation connects earnings and equity."
  },
  {
   "id": "T-U41-09",
   "kp": "EQ-10",
   "lesson": "U41-L09",
   "zh": "持续性",
   "en": "persistence",
   "ipa": "/pɝˈsɪstəns/",
   "def_zh": "描述当前超额盈利在未来能保留多大比例。竞争加剧可能使超额回报逐步衰减，不能把一次资产处置带来的利润永久化。",
   "def_en": "Durability of current abnormal performance.",
   "ex": "Competition reduced earnings persistence."
  },
  {
   "id": "T-U41-10",
   "kp": "EQ-10",
   "lesson": "U41-L10",
   "zh": "理论合理倍数",
   "en": "justified multiple",
   "ipa": "/ˈdʒəstəˌfaɪd ˈmʌltəpəl/",
   "def_zh": "由回报率、风险和增长假设推导的估值比例。稳定增长下合理市净率可写成权益回报减增长除以权益成本减增长，要求分母为正。",
   "def_en": "Valuation ratio implied by fundamentals.",
   "ex": "A justified multiple depends on sustainable growth."
  }
 ],
 "cases": {
  "main": "一家银行长期按净资产七折交易。折价是便宜，还是预期资本回报低于要求回报？<br>以下为教学模拟，按各题独立给定的数据作答。"
 },
 "summary": "<h1>乘数估值深入与剩余收益模型</h1><p>一家银行长期按净资产七折交易。折价是便宜，还是预期资本回报低于要求回报？</p><div class=\"tip\">估算正常化权益回报和剩余收益。</div><p><b>可比公司</b>　在业务、盈利、增长和风险等方面可以作为估值参照的企业。</p><p><b>正常化盈利</b>　去除一次事项并考虑完整周期后估计的可持续盈利。</p><p><b>前瞻倍数</b>　以当前价格与未来预期盈利等指标相除得到的估值比率。</p><p><b>经营价值倍数</b>　用经营资产价值对照相同资本口径下的经营指标。</p><p><b>价格动量</b>　近期相对强弱在后续一段时期可能延续的经验现象。</p><p><b>权益资本费用</b>　期初账面权益乘股东要求的回报率。</p><p><b>剩余收益</b>　归属股东的盈利扣除权益资本费用后的经济增量。</p><p><b>清洁盈余关系</b>　在无其他所有者交易等条件下，期末账面权益等于期初加利润减股利。</p><p><b>持续性</b>　描述当前超额盈利在未来能保留多大比例。</p><p><b>理论合理倍数</b>　由回报率、风险和增长假设推导的估值比例。</p><p>期初权益200万元，股权成本10%，净利16万元，剩余收益多少？</p><div class=\"formula\">(16)-20 ≈ -4 万元</div><p>稳定期权益回报9%，增长3%，权益成本11%，按稳定模型合理市净率多少？</p><div class=\"formula\">((9)-3) ÷ 8 ≈ 0.75 倍</div><h3>案例复盘 · 教学模拟</h3><p>银行每股净资产10元，预期长期权益回报7%，权益资本成本10%，永久增长率假设为零。</p><p>每年每股利润0.7元，权益资本费用1元，剩余收益为负0.3元。</p><p>若这项差额永续且符合清洁盈余条件，剩余收益现值为负3元。加上期初净资产，模型价值恰为7元。</p><p>这解释了七折交易可能有基本面原因。再检查坏账确认、资本补充需求及盈利修复速度，不能从价格反推出唯一解释。</p>",
 "weekend": {
  "minutes": 90,
  "html": "<h3>★ 剩余收益模型；PB-ROE 散点图</h3><p>先用以下模拟数据做两个独立的单元测试，再接入真实材料。公式中 x 代表题目变化的参数，** 表示乘方。</p><p>期初权益200万元，股权成本10%，净利16万元，剩余收益多少？</p><pre>x-20</pre><p>(16)-20 ≈ -4 万元</p><details><summary>期初权益200万元，股权成本10%，净利26万元，剩余收益多少？</summary>(26)-20 ≈ 6 万元</details><p>稳定期权益回报9%，增长3%，权益成本11%，按稳定模型合理市净率多少？</p><pre>(x-3)/8</pre><p>((9)-3) ÷ 8 ≈ 0.75 倍</p><details><summary>稳定期权益回报13%，增长3%，权益成本11%，按稳定模型合理市净率多少？</summary>((13)-3) ÷ 8 ≈ 1.25 倍</details><h3>研究记录</h3><p>一家银行长期按净资产七折交易。折价是便宜，还是预期资本回报低于要求回报？</p><p>列出原始数据、观察日期、计量单位和缺失项。改变一个假设，比较结论。将计算与解释分开保存，记录哪条证据会使你改变判断。</p>"
 },
 "sources": [
  [
   "Residual Income Valuation",
   "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/residual-income-valuation"
  ]
 ],
 "refs": "链接供案例背景或方法延伸阅读。练习数据均为模拟，未代表实际成交或投资建议。"
};
