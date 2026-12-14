(window.FIN = window.FIN || {units:{}}).units.U37 = {
 "id": "U37",
 "title": "金融机构报表分析",
 "subtitle": "Analysis of Financial Institutions",
 "tagline": "案例推演与计算练习",
 "opening": "银行账面资产很多但存款流失，分析包商银行一类接管事件时，普通工业企业的流动比率够用吗？",
 "points": [
  "FSA-14"
 ],
 "lessons": [
  {
   "id": "U37-L01",
   "title": "风险加权资产",
   "minutes": 4,
   "html": "<div class=\"def\"><b>risk weighted assets</b><br>Risk weighted assets depend on portfolio composition.</div><div class=\"hook\"><p>银行账面资产很多但存款流失，分析包商银行一类接管事件时，普通工业企业的流动比率够用吗？</p></div><p>将不同风险敞口按监管方法赋予权重后汇总的资本计量基础。</p><p>两家银行总资产相同，贷款结构差异仍可使该分母悬殊。</p><div class=\"muted small\">所属知识点 · 金融机构报表分析</div>",
   "checks": [
    "U37-CP-01"
   ]
  },
  {
   "id": "U37-L02",
   "title": "资本充足率",
   "minutes": 5,
   "html": "<div class=\"def\"><b>capital adequacy ratio</b><br>Loan growth lowered the capital adequacy ratio.</div><p>合格监管资本与风险加权资产之比。</p><p>新增高风险资产会扩大分母，即使账面权益不变，比率也可能下降。</p><h3>模拟案例 · 阅读数据</h3><p>银行甲和乙的不良贷款都为10亿元，拨备都是15亿元。甲主要靠分散零售存款，乙的一半资金由少数企业提供。</p><h3>动手算 · 教学模拟</h3><p>合格资本96亿元，风险加权资产800亿元，资本充足率多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">(96) ÷ 8 ≈ 12 %</div></details><div class=\"muted small\">所属知识点 · 金融机构报表分析</div>",
   "checks": [
    "U37-CP-02"
   ]
  },
  {
   "id": "U37-L03",
   "title": "不良贷款",
   "minutes": 4,
   "html": "<div class=\"def\"><b>nonperforming loan</b><br>A nonperforming loan may require extra provisions.</div><p>依相应分类标准判断为偿付存在较大问题的贷款。</p><p>核销会降低表内余额，观察趋势还要加入新生成和处置流量。</p><h3>想一想</h3><p>利率上升对银行一定有利吗？</p><details class=\"card\"><summary>对照推理过程</summary><p>若资产收益率增加0.3个百分点、负债成本增加0.6个百分点，且两者规模接近，净息收入反而可能下降。先按重定价期限分桶。</p></details><details class=\"card\"><summary>回忆上一节 · 资本充足率</summary><p>合格监管资本与风险加权资产之比。新增高风险资产会扩大分母，即使账面权益不变，比率也可能下降。</p></details><div class=\"muted small\">所属知识点 · 金融机构报表分析</div>",
   "checks": [
    "U37-CP-03"
   ]
  },
  {
   "id": "U37-L04",
   "title": "贷款损失准备",
   "minutes": 4,
   "html": "<div class=\"def\"><b>loan loss allowance</b><br>The loan loss allowance absorbs writeoffs.</div><p>为贷款预期信用损失计提的累计抵减余额。</p><p>它不同于本期利润表中的计提费用，还会受核销、回收和期初余额影响。</p><details class=\"card\"><summary>回忆上一节 · 不良贷款</summary><p>依相应分类标准判断为偿付存在较大问题的贷款。核销会降低表内余额，观察趋势还要加入新生成和处置流量。</p></details><div class=\"muted small\">所属知识点 · 金融机构报表分析</div>",
   "checks": [
    "U37-CP-04"
   ]
  },
  {
   "id": "U37-L05",
   "title": "拨备覆盖率",
   "minutes": 4,
   "html": "<div class=\"def\"><b>provision coverage</b><br>Provision coverage increased after writeoffs.</div><p>贷款损失准备与不良贷款余额之比。</p><p>比率提高也可能来自不良贷款被核销，需同时查看贷款分类和迁徙情况。</p><h3>模拟案例 · 拆解问题</h3><details class=\"card\"><summary>回看前面的推演</summary><p>银行甲和乙的不良贷款都为10亿元，拨备都是15亿元。甲主要靠分散零售存款，乙的一半资金由少数企业提供。</p></details><p>两家拨备覆盖率均为150%，只看这个比值分不出资金稳定性。假设乙有100亿元存款，大客户集体提取其存款的40%。</p><details class=\"card\"><summary>回忆上一节 · 贷款损失准备</summary><p>为贷款预期信用损失计提的累计抵减余额。它不同于本期利润表中的计提费用，还会受核销、回收和期初余额影响。</p></details><div class=\"muted small\">所属知识点 · 金融机构报表分析</div>",
   "checks": [
    "U37-CP-05"
   ]
  },
  {
   "id": "U37-L06",
   "title": "净息差",
   "minutes": 4,
   "html": "<div class=\"def\"><b>net interest margin</b><br>Deposit costs compressed the net interest margin.</div><p>净利息收入除以平均生息资产，必要时按相同期间年化。</p><p>资产端重定价更快时，降息可能先压低贷款收益而存款成本尚未调整。</p><h3>想一想</h3><p>拨备提高一定代表风险恶化吗？</p><details class=\"card\"><summary>对照推理过程</summary><p>新增贷款、前瞻假设调整或更审慎的政策也会提高拨备。把余额变化拆成期初、计提、核销和回收，再看风险迁移。</p></details><details class=\"card\"><summary>回忆上一节 · 拨备覆盖率</summary><p>贷款损失准备与不良贷款余额之比。比率提高也可能来自不良贷款被核销，需同时查看贷款分类和迁徙情况。</p></details><div class=\"muted small\">所属知识点 · 金融机构报表分析</div>",
   "checks": [
    "U37-CP-06"
   ]
  },
  {
   "id": "U37-L07",
   "title": "存款集中度",
   "minutes": 4,
   "html": "<div class=\"def\"><b>deposit concentration</b><br>Deposit concentration increased funding risk.</div><p>银行资金来源对少数客户或同类行业的依赖程度。</p><p>多个关联客户同时取款时，历史平均提款比例可能低估实际压力。</p><h3>模拟案例 · 验证假设</h3><details class=\"card\"><summary>回看前面的推演</summary><p>银行甲和乙的不良贷款都为10亿元，拨备都是15亿元。甲主要靠分散零售存款，乙的一半资金由少数企业提供。</p><p>两家拨备覆盖率均为150%，只看这个比值分不出资金稳定性。假设乙有100亿元存款，大客户集体提取其存款的40%。</p></details><p>短期流出为20亿元。若可立即变现资产只有12亿元，还有8亿元缺口；资本比率并不能直接回答支付问题。</p><details class=\"card\"><summary>回忆上一节 · 净息差</summary><p>净利息收入除以平均生息资产，必要时按相同期间年化。资产端重定价更快时，降息可能先压低贷款收益而存款成本尚未调整。</p></details><div class=\"muted small\">所属知识点 · 金融机构报表分析</div>",
   "checks": [
    "U37-CP-07"
   ]
  },
  {
   "id": "U37-L08",
   "title": "流动性覆盖率",
   "minutes": 4,
   "html": "<div class=\"def\"><b>liquidity coverage ratio</b><br>Liquid securities support the liquidity coverage ratio.</div><p>合格优质流动性资产相对规定短期压力下现金净流出的比例。</p><p>即使资本充足也可能缺乏能迅速变现的资产，两项约束应分开看。</p><h3>想一想</h3><p>保险公司的承保表现怎么算？</p><details class=\"card\"><summary>对照推理过程</summary><p>若已赚保费100、赔款75、同口径费用30，综合成本率为105%。即使投资赚8使公司整体仍赚钱，也不能掩盖承保端的5元缺口。</p></details><details class=\"card\"><summary>回忆上一节 · 存款集中度</summary><p>银行资金来源对少数客户或同类行业的依赖程度。多个关联客户同时取款时，历史平均提款比例可能低估实际压力。</p></details><div class=\"muted small\">所属知识点 · 金融机构报表分析</div>",
   "checks": [
    "U37-CP-08"
   ]
  },
  {
   "id": "U37-L09",
   "title": "赔付率",
   "minutes": 4,
   "html": "<div class=\"def\"><b>loss ratio</b><br>Storm claims raised the loss ratio.</div><p>保险赔款成本与相应已赚保费之比，反映承保风险成本。</p><p>保费快速增长时需对齐承保责任期间及准备金调整。</p><details class=\"card\"><summary>回忆上一节 · 流动性覆盖率</summary><p>合格优质流动性资产相对规定短期压力下现金净流出的比例。即使资本充足也可能缺乏能迅速变现的资产，两项约束应分开看。</p></details><div class=\"muted small\">所属知识点 · 金融机构报表分析</div>",
   "checks": [
    "U37-CP-09"
   ]
  },
  {
   "id": "U37-L10",
   "title": "综合成本率",
   "minutes": 5,
   "html": "<div class=\"def\"><b>combined ratio</b><br>Investment income is outside the combined ratio.</div><p>财险赔付率与费用率之和，衡量承保业务的成本压力。</p><p>超过百分之百表示该口径下承保亏损，投资收益可能另有贡献。</p><h3>模拟案例 · 形成判断</h3><details class=\"card\"><summary>回看前面的推演</summary><p>银行甲和乙的不良贷款都为10亿元，拨备都是15亿元。甲主要靠分散零售存款，乙的一半资金由少数企业提供。</p><p>两家拨备覆盖率均为150%，只看这个比值分不出资金稳定性。假设乙有100亿元存款，大客户集体提取其存款的40%。</p><p>短期流出为20亿元。若可立即变现资产只有12亿元，还有8亿元缺口；资本比率并不能直接回答支付问题。</p></details><p>沿资本、资产质量、管理、盈利、流动性和敏感性六项制作检查表，给每一项注明公开信息的局限。</p><h3>动手算 · 教学模拟</h3><p>财险赔付率65%，费用率28%，综合成本率多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">(65)+28 ≈ 93 %</div></details><div class=\"muted small\">所属知识点 · 金融机构报表分析</div>",
   "checks": [
    "U37-CP-10"
   ]
  }
 ],
 "questions": [
  {
   "id": "U37-CP-01",
   "type": "mc",
   "lesson": "U37-L01",
   "kp": "FSA-14",
   "diff": 1,
   "stem": "哪一项最能解释 risk weighted assets（风险加权资产）？",
   "options": [
    "将不同风险敞口按监管方法赋予权重后汇总的资本计量基础",
    "净利息收入除以平均生息资产，必要时按相同期间年化",
    "合格优质流动性资产相对规定短期压力下现金净流出的比例"
   ],
   "answer": 0,
   "explain": "将不同风险敞口按监管方法赋予权重后汇总的资本计量基础。两家银行总资产相同，贷款结构差异仍可使该分母悬殊。",
   "check": true
  },
  {
   "id": "U37-CP-02",
   "type": "mc",
   "lesson": "U37-L02",
   "kp": "FSA-14",
   "diff": 1,
   "stem": "哪一项最能解释 capital adequacy ratio（资本充足率）？",
   "options": [
    "保险赔款成本与相应已赚保费之比，反映承保风险成本",
    "为贷款预期信用损失计提的累计抵减余额",
    "合格监管资本与风险加权资产之比"
   ],
   "answer": 2,
   "explain": "合格监管资本与风险加权资产之比。新增高风险资产会扩大分母，即使账面权益不变，比率也可能下降。",
   "check": true
  },
  {
   "id": "U37-CP-03",
   "type": "mc",
   "lesson": "U37-L03",
   "kp": "FSA-14",
   "diff": 1,
   "stem": "哪一项最能解释 nonperforming loan（不良贷款）？",
   "options": [
    "依相应分类标准判断为偿付存在较大问题的贷款",
    "合格优质流动性资产相对规定短期压力下现金净流出的比例",
    "合格监管资本与风险加权资产之比"
   ],
   "answer": 0,
   "explain": "依相应分类标准判断为偿付存在较大问题的贷款。核销会降低表内余额，观察趋势还要加入新生成和处置流量。",
   "check": true
  },
  {
   "id": "U37-CP-04",
   "type": "mc",
   "lesson": "U37-L04",
   "kp": "FSA-14",
   "diff": 1,
   "stem": "哪一项最能解释 loan loss allowance（贷款损失准备）？",
   "options": [
    "为贷款预期信用损失计提的累计抵减余额",
    "银行资金来源对少数客户或同类行业的依赖程度",
    "合格优质流动性资产相对规定短期压力下现金净流出的比例"
   ],
   "answer": 0,
   "explain": "为贷款预期信用损失计提的累计抵减余额。它不同于本期利润表中的计提费用，还会受核销、回收和期初余额影响。",
   "check": true
  },
  {
   "id": "U37-CP-05",
   "type": "mc",
   "lesson": "U37-L05",
   "kp": "FSA-14",
   "diff": 1,
   "stem": "哪一项最能解释 provision coverage（拨备覆盖率）？",
   "options": [
    "贷款损失准备与不良贷款余额之比",
    "将不同风险敞口按监管方法赋予权重后汇总的资本计量基础",
    "为贷款预期信用损失计提的累计抵减余额"
   ],
   "answer": 0,
   "explain": "贷款损失准备与不良贷款余额之比。比率提高也可能来自不良贷款被核销，需同时查看贷款分类和迁徙情况。",
   "check": true
  },
  {
   "id": "U37-CP-06",
   "type": "mc",
   "lesson": "U37-L06",
   "kp": "FSA-14",
   "diff": 1,
   "stem": "哪一项最能解释 net interest margin（净息差）？",
   "options": [
    "将不同风险敞口按监管方法赋予权重后汇总的资本计量基础",
    "合格监管资本与风险加权资产之比",
    "净利息收入除以平均生息资产，必要时按相同期间年化"
   ],
   "answer": 2,
   "explain": "净利息收入除以平均生息资产，必要时按相同期间年化。资产端重定价更快时，降息可能先压低贷款收益而存款成本尚未调整。",
   "check": true
  },
  {
   "id": "U37-CP-07",
   "type": "mc",
   "lesson": "U37-L07",
   "kp": "FSA-14",
   "diff": 1,
   "stem": "哪一项最能解释 deposit concentration（存款集中度）？",
   "options": [
    "为贷款预期信用损失计提的累计抵减余额",
    "合格监管资本与风险加权资产之比",
    "银行资金来源对少数客户或同类行业的依赖程度"
   ],
   "answer": 2,
   "explain": "银行资金来源对少数客户或同类行业的依赖程度。多个关联客户同时取款时，历史平均提款比例可能低估实际压力。",
   "check": true
  },
  {
   "id": "U37-CP-08",
   "type": "mc",
   "lesson": "U37-L08",
   "kp": "FSA-14",
   "diff": 1,
   "stem": "哪一项最能解释 liquidity coverage ratio（流动性覆盖率）？",
   "options": [
    "净利息收入除以平均生息资产，必要时按相同期间年化",
    "依相应分类标准判断为偿付存在较大问题的贷款",
    "合格优质流动性资产相对规定短期压力下现金净流出的比例"
   ],
   "answer": 2,
   "explain": "合格优质流动性资产相对规定短期压力下现金净流出的比例。即使资本充足也可能缺乏能迅速变现的资产，两项约束应分开看。",
   "check": true
  },
  {
   "id": "U37-CP-09",
   "type": "mc",
   "lesson": "U37-L09",
   "kp": "FSA-14",
   "diff": 1,
   "stem": "哪一项最能解释 loss ratio（赔付率）？",
   "options": [
    "为贷款预期信用损失计提的累计抵减余额",
    "保险赔款成本与相应已赚保费之比，反映承保风险成本",
    "贷款损失准备与不良贷款余额之比"
   ],
   "answer": 1,
   "explain": "保险赔款成本与相应已赚保费之比，反映承保风险成本。保费快速增长时需对齐承保责任期间及准备金调整。",
   "check": true
  },
  {
   "id": "U37-CP-10",
   "type": "mc",
   "lesson": "U37-L10",
   "kp": "FSA-14",
   "diff": 1,
   "stem": "哪一项最能解释 combined ratio（综合成本率）？",
   "options": [
    "保险赔款成本与相应已赚保费之比，反映承保风险成本",
    "财险赔付率与费用率之和，衡量承保业务的成本压力",
    "贷款损失准备与不良贷款余额之比"
   ],
   "answer": 1,
   "explain": "财险赔付率与费用率之和，衡量承保业务的成本压力。超过百分之百表示该口径下承保亏损，投资收益可能另有贡献。",
   "check": true
  },
  {
   "id": "U37-MC-01",
   "type": "mc",
   "lesson": "U37-L01",
   "kp": "FSA-14",
   "diff": 2,
   "stem": "两家银行总资产相同，贷款结构差异仍可使该分母悬殊。<br>这段话对应哪个概念？",
   "options": [
    "净息差",
    "综合成本率",
    "风险加权资产"
   ],
   "answer": 2,
   "explain": "<b>风险加权资产</b>。两家银行总资产相同，贷款结构差异仍可使该分母悬殊。<br>风险加权资产：将不同风险敞口按监管方法赋予权重后汇总的资本计量基础。<br>净息差：净利息收入除以平均生息资产，必要时按相同期间年化。<br>综合成本率：财险赔付率与费用率之和，衡量承保业务的成本压力。"
  },
  {
   "id": "U37-MC-02",
   "type": "mc",
   "lesson": "U37-L02",
   "kp": "FSA-14",
   "diff": 2,
   "stem": "新增高风险资产会扩大分母，即使账面权益不变，比率也可能下降。<br>这段话对应哪个概念？",
   "options": [
    "贷款损失准备",
    "资本充足率",
    "赔付率"
   ],
   "answer": 1,
   "explain": "<b>资本充足率</b>。新增高风险资产会扩大分母，即使账面权益不变，比率也可能下降。<br>资本充足率：合格监管资本与风险加权资产之比。<br>贷款损失准备：为贷款预期信用损失计提的累计抵减余额。<br>赔付率：保险赔款成本与相应已赚保费之比，反映承保风险成本。"
  },
  {
   "id": "U37-MC-03",
   "type": "mc",
   "lesson": "U37-L03",
   "kp": "FSA-14",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>A nonperforming loan may require extra provisions.</i><br>其中的核心术语指什么？",
   "options": [
    "赔付率",
    "风险加权资产",
    "不良贷款"
   ],
   "answer": 2,
   "explain": "<b>不良贷款</b>。核销会降低表内余额，观察趋势还要加入新生成和处置流量。<br>风险加权资产：将不同风险敞口按监管方法赋予权重后汇总的资本计量基础。<br>不良贷款：依相应分类标准判断为偿付存在较大问题的贷款。<br>赔付率：保险赔款成本与相应已赚保费之比，反映承保风险成本。"
  },
  {
   "id": "U37-MC-04",
   "type": "mc",
   "lesson": "U37-L04",
   "kp": "FSA-14",
   "diff": 2,
   "stem": "它不同于本期利润表中的计提费用，还会受核销、回收和期初余额影响。<br>这段话对应哪个概念？",
   "options": [
    "贷款损失准备",
    "风险加权资产",
    "综合成本率"
   ],
   "answer": 0,
   "explain": "<b>贷款损失准备</b>。它不同于本期利润表中的计提费用，还会受核销、回收和期初余额影响。<br>风险加权资产：将不同风险敞口按监管方法赋予权重后汇总的资本计量基础。<br>贷款损失准备：为贷款预期信用损失计提的累计抵减余额。<br>综合成本率：财险赔付率与费用率之和，衡量承保业务的成本压力。"
  },
  {
   "id": "U37-MC-05",
   "type": "mc",
   "lesson": "U37-L05",
   "kp": "FSA-14",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Loan allowances relative to problem loans.",
   "options": [
    "provision coverage",
    "capital adequacy ratio",
    "loss ratio"
   ],
   "answer": 0,
   "explain": "<b>拨备覆盖率</b>。比率提高也可能来自不良贷款被核销，需同时查看贷款分类和迁徙情况。<br>资本充足率：合格监管资本与风险加权资产之比。<br>拨备覆盖率：贷款损失准备与不良贷款余额之比。<br>赔付率：保险赔款成本与相应已赚保费之比，反映承保风险成本。"
  },
  {
   "id": "U37-MC-06",
   "type": "mc",
   "lesson": "U37-L06",
   "kp": "FSA-14",
   "diff": 2,
   "stem": "资产端重定价更快时，降息可能先压低贷款收益而存款成本尚未调整。<br>这段话对应哪个概念？",
   "options": [
    "存款集中度",
    "净息差",
    "综合成本率"
   ],
   "answer": 1,
   "explain": "<b>净息差</b>。资产端重定价更快时，降息可能先压低贷款收益而存款成本尚未调整。<br>净息差：净利息收入除以平均生息资产，必要时按相同期间年化。<br>存款集中度：银行资金来源对少数客户或同类行业的依赖程度。<br>综合成本率：财险赔付率与费用率之和，衡量承保业务的成本压力。"
  },
  {
   "id": "U37-MC-07",
   "type": "mc",
   "lesson": "U37-L07",
   "kp": "FSA-14",
   "diff": 2,
   "stem": "多个关联客户同时取款时，历史平均提款比例可能低估实际压力。<br>这段话对应哪个概念？",
   "options": [
    "存款集中度",
    "不良贷款",
    "资本充足率"
   ],
   "answer": 0,
   "explain": "<b>存款集中度</b>。多个关联客户同时取款时，历史平均提款比例可能低估实际压力。<br>资本充足率：合格监管资本与风险加权资产之比。<br>不良贷款：依相应分类标准判断为偿付存在较大问题的贷款。<br>存款集中度：银行资金来源对少数客户或同类行业的依赖程度。"
  },
  {
   "id": "U37-MC-08",
   "type": "mc",
   "lesson": "U37-L08",
   "kp": "FSA-14",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>Liquid securities support the liquidity coverage ratio.</i><br>其中的核心术语指什么？",
   "options": [
    "流动性覆盖率",
    "综合成本率",
    "贷款损失准备"
   ],
   "answer": 0,
   "explain": "<b>流动性覆盖率</b>。即使资本充足也可能缺乏能迅速变现的资产，两项约束应分开看。<br>贷款损失准备：为贷款预期信用损失计提的累计抵减余额。<br>流动性覆盖率：合格优质流动性资产相对规定短期压力下现金净流出的比例。<br>综合成本率：财险赔付率与费用率之和，衡量承保业务的成本压力。"
  },
  {
   "id": "U37-MC-09",
   "type": "mc",
   "lesson": "U37-L09",
   "kp": "FSA-14",
   "diff": 2,
   "stem": "保费快速增长时需对齐承保责任期间及准备金调整。<br>这段话对应哪个概念？",
   "options": [
    "流动性覆盖率",
    "赔付率",
    "风险加权资产"
   ],
   "answer": 1,
   "explain": "<b>赔付率</b>。保费快速增长时需对齐承保责任期间及准备金调整。<br>风险加权资产：将不同风险敞口按监管方法赋予权重后汇总的资本计量基础。<br>流动性覆盖率：合格优质流动性资产相对规定短期压力下现金净流出的比例。<br>赔付率：保险赔款成本与相应已赚保费之比，反映承保风险成本。"
  },
  {
   "id": "U37-MC-10",
   "type": "mc",
   "lesson": "U37-L10",
   "kp": "FSA-14",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Sum of loss and expense ratios.",
   "options": [
    "loss ratio",
    "provision coverage",
    "combined ratio"
   ],
   "answer": 2,
   "explain": "<b>综合成本率</b>。超过百分之百表示该口径下承保亏损，投资收益可能另有贡献。<br>拨备覆盖率：贷款损失准备与不良贷款余额之比。<br>赔付率：保险赔款成本与相应已赚保费之比，反映承保风险成本。<br>综合成本率：财险赔付率与费用率之和，衡量承保业务的成本压力。"
  },
  {
   "id": "U37-CS-01",
   "type": "mc",
   "lesson": "U37-L10",
   "kp": "FSA-14",
   "diff": 3,
   "stem": "对本案例「金融机构报表分析」，最合理的判断是什么？",
   "options": [
    "仅以贷款总额判断安全",
    "分别分析资本、资产质量、管理、盈利、流动性和市场敏感性",
    "拨备越低一定表示资产更好"
   ],
   "answer": 1,
   "explain": "分别分析资本、资产质量、管理、盈利、流动性和市场敏感性。将不同风险敞口按监管方法赋予权重后汇总的资本计量基础。两家银行总资产相同，贷款结构差异仍可使该分母悬殊。",
   "caseId": "main"
  },
  {
   "id": "U37-CS-02",
   "type": "mc",
   "lesson": "U37-L02",
   "kp": "FSA-14",
   "diff": 2,
   "stem": "合格资本96亿元，风险加权资产800亿元，资本充足率多少？",
   "options": [
    "9.6%",
    "12%",
    "14.4%"
   ],
   "answer": 1,
   "explain": "(96) ÷ 8 ≈ 12 %",
   "caseId": "main"
  },
  {
   "id": "U37-NUM-01",
   "kp": "FSA-14",
   "type": "num",
   "lesson": "U37-L02",
   "stem": "合格资本112亿元，风险加权资产800亿元，资本充足率多少？ 输入数值，保留两位小数。",
   "answer": 14.0,
   "tol": 0.00501,
   "unit": "%",
   "explain": "(112) ÷ 8 ≈ 14 %",
   "diff": 2
  },
  {
   "id": "U37-CS-03",
   "type": "mc",
   "lesson": "U37-L10",
   "kp": "FSA-14",
   "diff": 2,
   "stem": "财险赔付率65%，费用率28%，综合成本率多少？",
   "options": [
    "111.6%",
    "74.4%",
    "93%"
   ],
   "answer": 2,
   "explain": "(65)+28 ≈ 93 %",
   "caseId": "main"
  },
  {
   "id": "U37-NUM-02",
   "kp": "FSA-14",
   "type": "num",
   "lesson": "U37-L10",
   "stem": "财险赔付率78%，费用率28%，综合成本率多少？ 输入数值，保留两位小数。",
   "answer": 106.0,
   "tol": 0.00501,
   "unit": "%",
   "explain": "(78)+28 ≈ 106 %",
   "diff": 2
  },
  {
   "id": "U37-OPEN-01",
   "type": "open",
   "kp": "FSA-14",
   "lesson": "U37-L10",
   "diff": 3,
   "stem": "银行账面资产很多但存款流失，分析包商银行一类接管事件时，普通工业企业的流动比率够用吗？请用两条证据回应「仅以贷款总额判断安全」，并指出还需要哪些数据。",
   "reference": "分别分析资本、资产质量、管理、盈利、流动性和市场敏感性。<br>银行甲和乙的不良贷款都为10亿元，拨备都是15亿元。甲主要靠分散零售存款，乙的一半资金由少数企业提供。<br>两家拨备覆盖率均为150%，只看这个比值分不出资金稳定性。假设乙有100亿元存款，大客户集体提取其存款的40%。<br>短期流出为20亿元。若可立即变现资产只有12亿元，还有8亿元缺口；资本比率并不能直接回答支付问题。<br>沿资本、资产质量、管理、盈利、流动性和敏感性六项制作检查表，给每一项注明公开信息的局限。<br>可交付成果：银行 CAMELS 指标面板"
  }
 ],
 "cards": [
  {
   "id": "U37-C-01",
   "lesson": "U37-L01",
   "front": "两家银行总资产相同，贷款结构差异仍可使该分母悬殊。<br>这里最相关的概念是什么？",
   "back": "<b>风险加权资产</b> · risk weighted assets /ɹɪsk ˈweɪtɪd ˈæsɛts/<br>将不同风险敞口按监管方法赋予权重后汇总的资本计量基础。"
  },
  {
   "id": "U37-C-02",
   "lesson": "U37-L02",
   "front": "新增高风险资产会扩大分母，即使账面权益不变，比率也可能下降。<br>这里最相关的概念是什么？",
   "back": "<b>资本充足率</b> · capital adequacy ratio /ˈkæpətəl ˈædəkwəsi ˈɹeɪʃiˌoʊ/<br>合格监管资本与风险加权资产之比。"
  },
  {
   "id": "U37-C-03",
   "lesson": "U37-L03",
   "front": "核销会降低表内余额，观察趋势还要加入新生成和处置流量。<br>这里最相关的概念是什么？",
   "back": "<b>不良贷款</b> · nonperforming loan /nɑnpɝˈfɔɹmɪŋ ˈloʊn/<br>依相应分类标准判断为偿付存在较大问题的贷款。"
  },
  {
   "id": "U37-C-04",
   "lesson": "U37-L04",
   "front": "它不同于本期利润表中的计提费用，还会受核销、回收和期初余额影响。<br>这里最相关的概念是什么？",
   "back": "<b>贷款损失准备</b> · loan loss allowance /ˈloʊn ˈlɔs əˈlaʊəns/<br>为贷款预期信用损失计提的累计抵减余额。"
  },
  {
   "id": "U37-C-05",
   "lesson": "U37-L05",
   "front": "比率提高也可能来自不良贷款被核销，需同时查看贷款分类和迁徙情况。<br>这里最相关的概念是什么？",
   "back": "<b>拨备覆盖率</b> · provision coverage /pɹəˈvɪʒən ˈkʌvɚɪdʒ/<br>贷款损失准备与不良贷款余额之比。"
  },
  {
   "id": "U37-C-06",
   "lesson": "U37-L06",
   "front": "资产端重定价更快时，降息可能先压低贷款收益而存款成本尚未调整。<br>这里最相关的概念是什么？",
   "back": "<b>净息差</b> · net interest margin /ˈnɛt ˈɪntɹəst ˈmɑɹdʒən/<br>净利息收入除以平均生息资产，必要时按相同期间年化。"
  },
  {
   "id": "U37-C-07",
   "lesson": "U37-L07",
   "front": "多个关联客户同时取款时，历史平均提款比例可能低估实际压力。<br>这里最相关的概念是什么？",
   "back": "<b>存款集中度</b> · deposit concentration /dəˈpɑzɪt ˌkɑnsənˈtɹeɪʃən/<br>银行资金来源对少数客户或同类行业的依赖程度。"
  },
  {
   "id": "U37-C-08",
   "lesson": "U37-L08",
   "front": "即使资本充足也可能缺乏能迅速变现的资产，两项约束应分开看。<br>这里最相关的概念是什么？",
   "back": "<b>流动性覆盖率</b> · liquidity coverage ratio /lɪˈkwɪdəti ˈkʌvɚɪdʒ ˈɹeɪʃiˌoʊ/<br>合格优质流动性资产相对规定短期压力下现金净流出的比例。"
  },
  {
   "id": "U37-C-09",
   "lesson": "U37-L09",
   "front": "保费快速增长时需对齐承保责任期间及准备金调整。<br>这里最相关的概念是什么？",
   "back": "<b>赔付率</b> · loss ratio /ˈlɔs ˈɹeɪʃiˌoʊ/<br>保险赔款成本与相应已赚保费之比，反映承保风险成本。"
  },
  {
   "id": "U37-C-10",
   "lesson": "U37-L10",
   "front": "超过百分之百表示该口径下承保亏损，投资收益可能另有贡献。<br>这里最相关的概念是什么？",
   "back": "<b>综合成本率</b> · combined ratio /kəmˈbaɪnd ˈɹeɪʃiˌoʊ/<br>财险赔付率与费用率之和，衡量承保业务的成本压力。"
  }
 ],
 "terms": [
  {
   "id": "T-U37-01",
   "kp": "FSA-14",
   "lesson": "U37-L01",
   "zh": "风险加权资产",
   "en": "risk weighted assets",
   "ipa": "/ɹɪsk ˈweɪtɪd ˈæsɛts/",
   "def_zh": "将不同风险敞口按监管方法赋予权重后汇总的资本计量基础。两家银行总资产相同，贷款结构差异仍可使该分母悬殊。",
   "def_en": "Exposures adjusted for regulatory risk weights.",
   "ex": "Risk weighted assets depend on portfolio composition."
  },
  {
   "id": "T-U37-02",
   "kp": "FSA-14",
   "lesson": "U37-L02",
   "zh": "资本充足率",
   "en": "capital adequacy ratio",
   "ipa": "/ˈkæpətəl ˈædəkwəsi ˈɹeɪʃiˌoʊ/",
   "def_zh": "合格监管资本与风险加权资产之比。新增高风险资产会扩大分母，即使账面权益不变，比率也可能下降。",
   "def_en": "Eligible capital relative to risk weighted exposures.",
   "ex": "Loan growth lowered the capital adequacy ratio."
  },
  {
   "id": "T-U37-03",
   "kp": "FSA-14",
   "lesson": "U37-L03",
   "zh": "不良贷款",
   "en": "nonperforming loan",
   "ipa": "/nɑnpɝˈfɔɹmɪŋ ˈloʊn/",
   "def_zh": "依相应分类标准判断为偿付存在较大问题的贷款。核销会降低表内余额，观察趋势还要加入新生成和处置流量。",
   "def_en": "Credit classified as impaired or seriously overdue.",
   "ex": "A nonperforming loan may require extra provisions."
  },
  {
   "id": "T-U37-04",
   "kp": "FSA-14",
   "lesson": "U37-L04",
   "zh": "贷款损失准备",
   "en": "loan loss allowance",
   "ipa": "/ˈloʊn ˈlɔs əˈlaʊəns/",
   "def_zh": "为贷款预期信用损失计提的累计抵减余额。它不同于本期利润表中的计提费用，还会受核销、回收和期初余额影响。",
   "def_en": "Accumulated provision against lending losses.",
   "ex": "The loan loss allowance absorbs writeoffs."
  },
  {
   "id": "T-U37-05",
   "kp": "FSA-14",
   "lesson": "U37-L05",
   "zh": "拨备覆盖率",
   "en": "provision coverage",
   "ipa": "/pɹəˈvɪʒən ˈkʌvɚɪdʒ/",
   "def_zh": "贷款损失准备与不良贷款余额之比。比率提高也可能来自不良贷款被核销，需同时查看贷款分类和迁徙情况。",
   "def_en": "Loan allowances relative to problem loans.",
   "ex": "Provision coverage increased after writeoffs."
  },
  {
   "id": "T-U37-06",
   "kp": "FSA-14",
   "lesson": "U37-L06",
   "zh": "净息差",
   "en": "net interest margin",
   "ipa": "/ˈnɛt ˈɪntɹəst ˈmɑɹdʒən/",
   "def_zh": "净利息收入除以平均生息资产，必要时按相同期间年化。资产端重定价更快时，降息可能先压低贷款收益而存款成本尚未调整。",
   "def_en": "Net interest income relative to earning assets.",
   "ex": "Deposit costs compressed the net interest margin."
  },
  {
   "id": "T-U37-07",
   "kp": "FSA-14",
   "lesson": "U37-L07",
   "zh": "存款集中度",
   "en": "deposit concentration",
   "ipa": "/dəˈpɑzɪt ˌkɑnsənˈtɹeɪʃən/",
   "def_zh": "银行资金来源对少数客户或同类行业的依赖程度。多个关联客户同时取款时，历史平均提款比例可能低估实际压力。",
   "def_en": "Reliance on a narrow depositor base.",
   "ex": "Deposit concentration increased funding risk."
  },
  {
   "id": "T-U37-08",
   "kp": "FSA-14",
   "lesson": "U37-L08",
   "zh": "流动性覆盖率",
   "en": "liquidity coverage ratio",
   "ipa": "/lɪˈkwɪdəti ˈkʌvɚɪdʒ ˈɹeɪʃiˌoʊ/",
   "def_zh": "合格优质流动性资产相对规定短期压力下现金净流出的比例。即使资本充足也可能缺乏能迅速变现的资产，两项约束应分开看。",
   "def_en": "Liquid asset coverage of stressed net outflows.",
   "ex": "Liquid securities support the liquidity coverage ratio."
  },
  {
   "id": "T-U37-09",
   "kp": "FSA-14",
   "lesson": "U37-L09",
   "zh": "赔付率",
   "en": "loss ratio",
   "ipa": "/ˈlɔs ˈɹeɪʃiˌoʊ/",
   "def_zh": "保险赔款成本与相应已赚保费之比，反映承保风险成本。保费快速增长时需对齐承保责任期间及准备金调整。",
   "def_en": "Claims cost relative to earned premiums.",
   "ex": "Storm claims raised the loss ratio."
  },
  {
   "id": "T-U37-10",
   "kp": "FSA-14",
   "lesson": "U37-L10",
   "zh": "综合成本率",
   "en": "combined ratio",
   "ipa": "/kəmˈbaɪnd ˈɹeɪʃiˌoʊ/",
   "def_zh": "财险赔付率与费用率之和，衡量承保业务的成本压力。超过百分之百表示该口径下承保亏损，投资收益可能另有贡献。",
   "def_en": "Sum of loss and expense ratios.",
   "ex": "Investment income is outside the combined ratio."
  }
 ],
 "cases": {
  "main": "银行账面资产很多但存款流失，分析包商银行一类接管事件时，普通工业企业的流动比率够用吗？<br>以下为教学模拟，按各题独立给定的数据作答。"
 },
 "summary": "<h1>金融机构报表分析</h1><p>银行账面资产很多但存款流失，分析包商银行一类接管事件时，普通工业企业的流动比率够用吗？</p><div class=\"tip\">分别分析资本、资产质量、管理、盈利、流动性和市场敏感性。</div><p><b>风险加权资产</b>　将不同风险敞口按监管方法赋予权重后汇总的资本计量基础。</p><p><b>资本充足率</b>　合格监管资本与风险加权资产之比。</p><p><b>不良贷款</b>　依相应分类标准判断为偿付存在较大问题的贷款。</p><p><b>贷款损失准备</b>　为贷款预期信用损失计提的累计抵减余额。</p><p><b>拨备覆盖率</b>　贷款损失准备与不良贷款余额之比。</p><p><b>净息差</b>　净利息收入除以平均生息资产，必要时按相同期间年化。</p><p><b>存款集中度</b>　银行资金来源对少数客户或同类行业的依赖程度。</p><p><b>流动性覆盖率</b>　合格优质流动性资产相对规定短期压力下现金净流出的比例。</p><p><b>赔付率</b>　保险赔款成本与相应已赚保费之比，反映承保风险成本。</p><p><b>综合成本率</b>　财险赔付率与费用率之和，衡量承保业务的成本压力。</p><p>合格资本96亿元，风险加权资产800亿元，资本充足率多少？</p><div class=\"formula\">(96) ÷ 8 ≈ 12 %</div><p>财险赔付率65%，费用率28%，综合成本率多少？</p><div class=\"formula\">(65)+28 ≈ 93 %</div><h3>案例复盘 · 教学模拟</h3><p>银行甲和乙的不良贷款都为10亿元，拨备都是15亿元。甲主要靠分散零售存款，乙的一半资金由少数企业提供。</p><p>两家拨备覆盖率均为150%，只看这个比值分不出资金稳定性。假设乙有100亿元存款，大客户集体提取其存款的40%。</p><p>短期流出为20亿元。若可立即变现资产只有12亿元，还有8亿元缺口；资本比率并不能直接回答支付问题。</p><p>沿资本、资产质量、管理、盈利、流动性和敏感性六项制作检查表，给每一项注明公开信息的局限。</p>",
 "weekend": {
  "minutes": 90,
  "html": "<h3>银行 CAMELS 指标面板</h3><p>先用以下模拟数据做两个独立的单元测试，再接入真实材料。公式中 x 代表题目变化的参数，** 表示乘方。</p><p>合格资本96亿元，风险加权资产800亿元，资本充足率多少？</p><pre>x/8</pre><p>(96) ÷ 8 ≈ 12 %</p><details><summary>合格资本112亿元，风险加权资产800亿元，资本充足率多少？</summary>(112) ÷ 8 ≈ 14 %</details><p>财险赔付率65%，费用率28%，综合成本率多少？</p><pre>x+28</pre><p>(65)+28 ≈ 93 %</p><details><summary>财险赔付率78%，费用率28%，综合成本率多少？</summary>(78)+28 ≈ 106 %</details><h3>研究记录</h3><p>银行账面资产很多但存款流失，分析包商银行一类接管事件时，普通工业企业的流动比率够用吗？</p><p>列出原始数据、观察日期、计量单位和缺失项。改变一个假设，比较结论。将计算与解释分开保存，记录哪条证据会使你改变判断。</p>"
 },
 "sources": [
  [
   "Capital adequacy",
   "https://www.bis.org/committees/bcbs/basel-consolidated-guidelines/module/cad"
  ],
  [
   "中国人民银行 · 2019 年第三季度货币政策执行报告",
   "https://www.pbc.gov.cn/zhengcehuobisi/125207/125227/125957/3830536/ed13cc6378964d7eb67a85649b922cd4/2019111521260575804.pdf#page=27"
  ]
 ],
 "refs": "链接供案例背景或方法延伸阅读。练习数据均为模拟，未代表实际成交或投资建议。"
};
