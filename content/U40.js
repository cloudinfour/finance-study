(window.FIN = window.FIN || {units:{}}).units.U40 = {
 "id": "U40",
 "title": "自由现金流估值",
 "subtitle": "Free Cash Flow Valuation",
 "tagline": "案例推演与计算练习",
 "opening": "主线公司的估值有八成来自预测期之后。终值占比很高时，怎样检查模型是否可靠？",
 "points": [
  "EQ-8"
 ],
 "lessons": [
  {
   "id": "U40-L01",
   "title": "经营利润",
   "minutes": 4,
   "html": "<div class=\"def\"><b>operating profit</b><br>Operating profit excludes financing in this model.</div><div class=\"hook\"><p>主线公司的估值有八成来自预测期之后。终值占比很高时，怎样检查模型是否可靠？</p></div><p>从主营及相关经营活动衡量、在估值时剔除融资与非经营事项的利润。</p><p>建模要从实际报表项目调节，不能假设各市场同名小计完全一致。</p><div class=\"muted small\">所属知识点 · 自由现金流估值</div>",
   "checks": [
    "U40-CP-01"
   ]
  },
  {
   "id": "U40-L02",
   "title": "税后经营利润",
   "minutes": 4,
   "html": "<div class=\"def\"><b>net operating profit after tax</b><br>Net operating profit after tax excludes interest.</div><p>按无债务经营假设从调整后息税前利润扣除经营税负。</p><p>经营利润100、税率25%时为75，尚未扣除维持增长的投资。</p><h3>模拟案例 · 阅读数据</h3><p>模拟企业未来两年公司自由现金流分别为90万元、100万元，之后每年增长3%，加权资本成本为8%。</p><details class=\"card\"><summary>回忆上一节 · 经营利润</summary><p>从主营及相关经营活动衡量、在估值时剔除融资与非经营事项的利润。建模要从实际报表项目调节，不能假设各市场同名小计完全一致。</p></details><div class=\"muted small\">所属知识点 · 自由现金流估值</div>",
   "checks": [
    "U40-CP-02"
   ]
  },
  {
   "id": "U40-L03",
   "title": "再投资",
   "minutes": 4,
   "html": "<div class=\"def\"><b>reinvestment</b><br>Growth requires reinvestment.</div><p>为维持或扩大经营而留在业务中的净投入。</p><p>常用资本开支减折旧再加非现金营运资本增加，收入增长时它可能吸收大量现金。</p><h3>想一想</h3><p>从净利润到股权现金流怎么走？</p><details class=\"card\"><summary>对照推理过程</summary><p>净利80、折旧15、资本开支40、经营营运资本增加10、净借款5时，可用股权现金流为80+15−40−10+5=50。</p></details><details class=\"card\"><summary>回忆上一节 · 税后经营利润</summary><p>按无债务经营假设从调整后息税前利润扣除经营税负。经营利润100、税率25%时为75，尚未扣除维持增长的投资。</p></details><div class=\"muted small\">所属知识点 · 自由现金流估值</div>",
   "checks": [
    "U40-CP-03"
   ]
  },
  {
   "id": "U40-L04",
   "title": "公司自由现金流",
   "minutes": 5,
   "html": "<div class=\"def\"><b>free cash flow to firm</b><br>Free cash flow to firm precedes debt payments.</div><p>税后经营利润扣除净再投资后可供债权人与股东的现金。</p><p>用加权平均资本成本折现，先得到经营资产价值，再处理债务和多余现金。</p><h3>动手算 · 教学模拟</h3><p>税后经营利润100万元，折旧12万元，资本开支35万元，经营营运资本增加8万元，公司自由现金流多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">104-(35) ≈ 69 万元</div></details><div class=\"muted small\">所属知识点 · 自由现金流估值</div>",
   "checks": [
    "U40-CP-04"
   ]
  },
  {
   "id": "U40-L05",
   "title": "股权自由现金流",
   "minutes": 4,
   "html": "<div class=\"def\"><b>free cash flow to equity</b><br>Free cash flow to equity includes net borrowing.</div><p>在经营和再投资之后考虑付息、偿还本金与新增借款，剩余可分给普通股东的资金。</p><p>可从净利加折旧减资本开支及营运占用再加净借款推算。</p><h3>模拟案例 · 拆解问题</h3><details class=\"card\"><summary>回看前面的推演</summary><p>模拟企业未来两年公司自由现金流分别为90万元、100万元，之后每年增长3%，加权资本成本为8%。</p></details><p>第二年末的持续价值用第三年现金流103除以5%，得2060万元。不要直接拿第二年的100作分子。</p><details class=\"card\"><summary>回忆上一节 · 公司自由现金流</summary><p>税后经营利润扣除净再投资后可供债权人与股东的现金。用加权平均资本成本折现，先得到经营资产价值，再处理债务和多余现金。</p></details><div class=\"muted small\">所属知识点 · 自由现金流估值</div>",
   "checks": [
    "U40-CP-05"
   ]
  },
  {
   "id": "U40-L06",
   "title": "企业价值",
   "minutes": 4,
   "html": "<div class=\"def\"><b>enterprise value</b><br>Enterprise value reflects operating assets.</div><p>在经营资产估值口径下代表各资本提供者共同享有的业务价值。</p><p>简化情况下从权益市值加债务再减多余现金，复杂集团还要处理少数股权。</p><h3>想一想</h3><p>增长是否需要额外投资？</p><details class=\"card\"><summary>对照推理过程</summary><p>简化稳态下，增长率约等于再投资率乘新增投入资本回报率。若目标增长3%、新增资本回报10%，需要约30%的税后经营利润再投资。</p></details><details class=\"card\"><summary>回忆上一节 · 股权自由现金流</summary><p>在经营和再投资之后考虑付息、偿还本金与新增借款，剩余可分给普通股东的资金。可从净利加折旧减资本开支及营运占用再加净借款推算。</p></details><div class=\"muted small\">所属知识点 · 自由现金流估值</div>",
   "checks": [
    "U40-CP-06"
   ]
  },
  {
   "id": "U40-L07",
   "title": "显性预测期",
   "minutes": 4,
   "html": "<div class=\"def\"><b>explicit forecast period</b><br>Margins change during the explicit forecast period.</div><p>对收入、利润率和再投资逐年建立具体预测的区间。</p><p>高增长企业通常需要过渡阶段，直到回报与增长进入可持续状态。</p><h3>模拟案例 · 验证假设</h3><details class=\"card\"><summary>回看前面的推演</summary><p>模拟企业未来两年公司自由现金流分别为90万元、100万元，之后每年增长3%，加权资本成本为8%。</p><p>第二年末的持续价值用第三年现金流103除以5%，得2060万元。不要直接拿第二年的100作分子。</p></details><p>经营价值为90÷1.08加上2160÷1.08²，约1935.19万元。另有非经营现金50万元、有息债务300万元，简化权益价值约1685.19万元。</p><details class=\"card\"><summary>回忆上一节 · 企业价值</summary><p>在经营资产估值口径下代表各资本提供者共同享有的业务价值。简化情况下从权益市值加债务再减多余现金，复杂集团还要处理少数股权。</p></details><div class=\"muted small\">所属知识点 · 自由现金流估值</div>",
   "checks": [
    "U40-CP-07"
   ]
  },
  {
   "id": "U40-L08",
   "title": "终值估值",
   "minutes": 5,
   "html": "<div class=\"def\"><b>terminal value</b><br>Terminal value must be discounted to today.</div><p>在显性预测期末对余下全部现金流的估计。</p><p>永续增长法分子要用下一期现金流，算出后还要从期末折回估值日。</p><h3>想一想</h3><p>企业价值怎样转为每股价值？</p><details class=\"card\"><summary>对照推理过程</summary><p>经营价值加未计入经营预测的现金等非经营资产，减有息债务及其他优先索取权，再按与估值匹配的股数分摊。不要把经营所需最低现金重复加回。</p></details><h3>动手算 · 教学模拟</h3><p>稳定期第一年现金流60万元，折现率9%，永续增长3%，预测期末终值多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">(60) ÷ 0.06 ≈ 1000 万元</div></details><div class=\"muted small\">所属知识点 · 自由现金流估值</div>",
   "checks": [
    "U40-CP-08"
   ]
  },
  {
   "id": "U40-L09",
   "title": "永续增长率",
   "minutes": 4,
   "html": "<div class=\"def\"><b>perpetual growth rate</b><br>The perpetual growth rate drives distant cash flows.</div><p>稳定期现金流每年持续增长的长期假设。</p><p>应与币种通胀、行业容量和再投资能力一致，必须低于相应折现率。</p><details class=\"card\"><summary>回忆上一节 · 终值估值</summary><p>在显性预测期末对余下全部现金流的估计。永续增长法分子要用下一期现金流，算出后还要从期末折回估值日。</p></details><div class=\"muted small\">所属知识点 · 自由现金流估值</div>",
   "checks": [
    "U40-CP-09"
   ]
  },
  {
   "id": "U40-L10",
   "title": "反向估值",
   "minutes": 5,
   "html": "<div class=\"def\"><b>reverse valuation</b><br>Reverse valuation exposes market expectations.</div><p>固定市场报价并反解它隐含的增长或盈利能力。</p><p>一次只解一个关键未知数，再与行业容量比较，多个假设可能解释同一个价格。</p><h3>模拟案例 · 形成判断</h3><details class=\"card\"><summary>回看前面的推演</summary><p>模拟企业未来两年公司自由现金流分别为90万元、100万元，之后每年增长3%，加权资本成本为8%。</p><p>第二年末的持续价值用第三年现金流103除以5%，得2060万元。不要直接拿第二年的100作分子。</p><p>经营价值为90÷1.08加上2160÷1.08²，约1935.19万元。另有非经营现金50万元、有息债务300万元，简化权益价值约1685.19万元。</p></details><p>若资本成本升至9%且增长率不变，持续价值降至约1716.67万元。比较绝对误差和占总价值比例，标明最敏感的参数。</p><h3>回到开场问题</h3><p>主线公司的估值有八成来自预测期之后。终值占比很高时，怎样检查模型是否可靠？</p><div class=\"tip\">核对稳定期再投资及折现率与增长率差。</div><p>复盘时排除两种误读：① 只提高长期增长率使估值贴合报价；② 将经营现金流全部当成股东所得。用本节笔记记录你的判断依据。</p><div class=\"muted small\">所属知识点 · 自由现金流估值</div>",
   "checks": [
    "U40-CP-10"
   ]
  }
 ],
 "questions": [
  {
   "id": "U40-CP-01",
   "type": "mc",
   "lesson": "U40-L01",
   "kp": "EQ-8",
   "diff": 1,
   "stem": "哪一项最能解释 operating profit（经营利润）？",
   "options": [
    "稳定期现金流每年持续增长的长期假设",
    "从主营及相关经营活动衡量、在估值时剔除融资与非经营事项的利润",
    "按无债务经营假设从调整后息税前利润扣除经营税负"
   ],
   "answer": 1,
   "explain": "从主营及相关经营活动衡量、在估值时剔除融资与非经营事项的利润。建模要从实际报表项目调节，不能假设各市场同名小计完全一致。",
   "check": true
  },
  {
   "id": "U40-CP-02",
   "type": "mc",
   "lesson": "U40-L02",
   "kp": "EQ-8",
   "diff": 1,
   "stem": "哪一项最能解释 net operating profit after tax（税后经营利润）？",
   "options": [
    "按无债务经营假设从调整后息税前利润扣除经营税负",
    "从主营及相关经营活动衡量、在估值时剔除融资与非经营事项的利润",
    "在经营和再投资之后考虑付息、偿还本金与新增借款，剩余可分给普通股东的资金"
   ],
   "answer": 0,
   "explain": "按无债务经营假设从调整后息税前利润扣除经营税负。经营利润100、税率25%时为75，尚未扣除维持增长的投资。",
   "check": true
  },
  {
   "id": "U40-CP-03",
   "type": "mc",
   "lesson": "U40-L03",
   "kp": "EQ-8",
   "diff": 1,
   "stem": "哪一项最能解释 reinvestment（再投资）？",
   "options": [
    "为维持或扩大经营而留在业务中的净投入",
    "从主营及相关经营活动衡量、在估值时剔除融资与非经营事项的利润",
    "税后经营利润扣除净再投资后可供债权人与股东的现金"
   ],
   "answer": 0,
   "explain": "为维持或扩大经营而留在业务中的净投入。常用资本开支减折旧再加非现金营运资本增加，收入增长时它可能吸收大量现金。",
   "check": true
  },
  {
   "id": "U40-CP-04",
   "type": "mc",
   "lesson": "U40-L04",
   "kp": "EQ-8",
   "diff": 1,
   "stem": "哪一项最能解释 free cash flow to firm（公司自由现金流）？",
   "options": [
    "在经营资产估值口径下代表各资本提供者共同享有的业务价值",
    "税后经营利润扣除净再投资后可供债权人与股东的现金",
    "按无债务经营假设从调整后息税前利润扣除经营税负"
   ],
   "answer": 1,
   "explain": "税后经营利润扣除净再投资后可供债权人与股东的现金。用加权平均资本成本折现，先得到经营资产价值，再处理债务和多余现金。",
   "check": true
  },
  {
   "id": "U40-CP-05",
   "type": "mc",
   "lesson": "U40-L05",
   "kp": "EQ-8",
   "diff": 1,
   "stem": "哪一项最能解释 free cash flow to equity（股权自由现金流）？",
   "options": [
    "按无债务经营假设从调整后息税前利润扣除经营税负",
    "在经营和再投资之后考虑付息、偿还本金与新增借款，剩余可分给普通股东的资金",
    "固定市场报价并反解它隐含的增长或盈利能力"
   ],
   "answer": 1,
   "explain": "在经营和再投资之后考虑付息、偿还本金与新增借款，剩余可分给普通股东的资金。可从净利加折旧减资本开支及营运占用再加净借款推算。",
   "check": true
  },
  {
   "id": "U40-CP-06",
   "type": "mc",
   "lesson": "U40-L06",
   "kp": "EQ-8",
   "diff": 1,
   "stem": "哪一项最能解释 enterprise value（企业价值）？",
   "options": [
    "对收入、利润率和再投资逐年建立具体预测的区间",
    "固定市场报价并反解它隐含的增长或盈利能力",
    "在经营资产估值口径下代表各资本提供者共同享有的业务价值"
   ],
   "answer": 2,
   "explain": "在经营资产估值口径下代表各资本提供者共同享有的业务价值。简化情况下从权益市值加债务再减多余现金，复杂集团还要处理少数股权。",
   "check": true
  },
  {
   "id": "U40-CP-07",
   "type": "mc",
   "lesson": "U40-L07",
   "kp": "EQ-8",
   "diff": 1,
   "stem": "哪一项最能解释 explicit forecast period（显性预测期）？",
   "options": [
    "对收入、利润率和再投资逐年建立具体预测的区间",
    "在经营和再投资之后考虑付息、偿还本金与新增借款，剩余可分给普通股东的资金",
    "为维持或扩大经营而留在业务中的净投入"
   ],
   "answer": 0,
   "explain": "对收入、利润率和再投资逐年建立具体预测的区间。高增长企业通常需要过渡阶段，直到回报与增长进入可持续状态。",
   "check": true
  },
  {
   "id": "U40-CP-08",
   "type": "mc",
   "lesson": "U40-L08",
   "kp": "EQ-8",
   "diff": 1,
   "stem": "哪一项最能解释 terminal value（终值估值）？",
   "options": [
    "在经营和再投资之后考虑付息、偿还本金与新增借款，剩余可分给普通股东的资金",
    "稳定期现金流每年持续增长的长期假设",
    "在显性预测期末对余下全部现金流的估计"
   ],
   "answer": 2,
   "explain": "在显性预测期末对余下全部现金流的估计。永续增长法分子要用下一期现金流，算出后还要从期末折回估值日。",
   "check": true
  },
  {
   "id": "U40-CP-09",
   "type": "mc",
   "lesson": "U40-L09",
   "kp": "EQ-8",
   "diff": 1,
   "stem": "哪一项最能解释 perpetual growth rate（永续增长率）？",
   "options": [
    "在显性预测期末对余下全部现金流的估计",
    "稳定期现金流每年持续增长的长期假设",
    "对收入、利润率和再投资逐年建立具体预测的区间"
   ],
   "answer": 1,
   "explain": "稳定期现金流每年持续增长的长期假设。应与币种通胀、行业容量和再投资能力一致，必须低于相应折现率。",
   "check": true
  },
  {
   "id": "U40-CP-10",
   "type": "mc",
   "lesson": "U40-L10",
   "kp": "EQ-8",
   "diff": 1,
   "stem": "哪一项最能解释 reverse valuation（反向估值）？",
   "options": [
    "为维持或扩大经营而留在业务中的净投入",
    "固定市场报价并反解它隐含的增长或盈利能力",
    "税后经营利润扣除净再投资后可供债权人与股东的现金"
   ],
   "answer": 1,
   "explain": "固定市场报价并反解它隐含的增长或盈利能力。一次只解一个关键未知数，再与行业容量比较，多个假设可能解释同一个价格。",
   "check": true
  },
  {
   "id": "U40-MC-01",
   "type": "mc",
   "lesson": "U40-L01",
   "kp": "EQ-8",
   "diff": 2,
   "stem": "建模要从实际报表项目调节，不能假设各市场同名小计完全一致。<br>这段话对应哪个概念？",
   "options": [
    "再投资",
    "永续增长率",
    "经营利润"
   ],
   "answer": 2,
   "explain": "<b>经营利润</b>。建模要从实际报表项目调节，不能假设各市场同名小计完全一致。<br>经营利润：从主营及相关经营活动衡量、在估值时剔除融资与非经营事项的利润。<br>再投资：为维持或扩大经营而留在业务中的净投入。<br>永续增长率：稳定期现金流每年持续增长的长期假设。"
  },
  {
   "id": "U40-MC-02",
   "type": "mc",
   "lesson": "U40-L02",
   "kp": "EQ-8",
   "diff": 2,
   "stem": "经营利润100、税率25%时为75，尚未扣除维持增长的投资。<br>这段话对应哪个概念？",
   "options": [
    "股权自由现金流",
    "税后经营利润",
    "再投资"
   ],
   "answer": 1,
   "explain": "<b>税后经营利润</b>。经营利润100、税率25%时为75，尚未扣除维持增长的投资。<br>税后经营利润：按无债务经营假设从调整后息税前利润扣除经营税负。<br>再投资：为维持或扩大经营而留在业务中的净投入。<br>股权自由现金流：在经营和再投资之后考虑付息、偿还本金与新增借款，剩余可分给普通股东的资金。"
  },
  {
   "id": "U40-MC-03",
   "type": "mc",
   "lesson": "U40-L03",
   "kp": "EQ-8",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>Growth requires reinvestment.</i><br>其中的核心术语指什么？",
   "options": [
    "再投资",
    "税后经营利润",
    "永续增长率"
   ],
   "answer": 0,
   "explain": "<b>再投资</b>。常用资本开支减折旧再加非现金营运资本增加，收入增长时它可能吸收大量现金。<br>税后经营利润：按无债务经营假设从调整后息税前利润扣除经营税负。<br>再投资：为维持或扩大经营而留在业务中的净投入。<br>永续增长率：稳定期现金流每年持续增长的长期假设。"
  },
  {
   "id": "U40-MC-04",
   "type": "mc",
   "lesson": "U40-L04",
   "kp": "EQ-8",
   "diff": 2,
   "stem": "用加权平均资本成本折现，先得到经营资产价值，再处理债务和多余现金。<br>这段话对应哪个概念？",
   "options": [
    "永续增长率",
    "公司自由现金流",
    "企业价值"
   ],
   "answer": 1,
   "explain": "<b>公司自由现金流</b>。用加权平均资本成本折现，先得到经营资产价值，再处理债务和多余现金。<br>公司自由现金流：税后经营利润扣除净再投资后可供债权人与股东的现金。<br>企业价值：在经营资产估值口径下代表各资本提供者共同享有的业务价值。<br>永续增长率：稳定期现金流每年持续增长的长期假设。"
  },
  {
   "id": "U40-MC-05",
   "type": "mc",
   "lesson": "U40-L05",
   "kp": "EQ-8",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Cash available to shareholders after financing.",
   "options": [
    "operating profit",
    "free cash flow to equity",
    "net operating profit after tax"
   ],
   "answer": 1,
   "explain": "<b>股权自由现金流</b>。可从净利加折旧减资本开支及营运占用再加净借款推算。<br>经营利润：从主营及相关经营活动衡量、在估值时剔除融资与非经营事项的利润。<br>税后经营利润：按无债务经营假设从调整后息税前利润扣除经营税负。<br>股权自由现金流：在经营和再投资之后考虑付息、偿还本金与新增借款，剩余可分给普通股东的资金。"
  },
  {
   "id": "U40-MC-06",
   "type": "mc",
   "lesson": "U40-L06",
   "kp": "EQ-8",
   "diff": 2,
   "stem": "简化情况下从权益市值加债务再减多余现金，复杂集团还要处理少数股权。<br>这段话对应哪个概念？",
   "options": [
    "永续增长率",
    "再投资",
    "企业价值"
   ],
   "answer": 2,
   "explain": "<b>企业价值</b>。简化情况下从权益市值加债务再减多余现金，复杂集团还要处理少数股权。<br>再投资：为维持或扩大经营而留在业务中的净投入。<br>企业价值：在经营资产估值口径下代表各资本提供者共同享有的业务价值。<br>永续增长率：稳定期现金流每年持续增长的长期假设。"
  },
  {
   "id": "U40-MC-07",
   "type": "mc",
   "lesson": "U40-L07",
   "kp": "EQ-8",
   "diff": 2,
   "stem": "高增长企业通常需要过渡阶段，直到回报与增长进入可持续状态。<br>这段话对应哪个概念？",
   "options": [
    "显性预测期",
    "经营利润",
    "公司自由现金流"
   ],
   "answer": 0,
   "explain": "<b>显性预测期</b>。高增长企业通常需要过渡阶段，直到回报与增长进入可持续状态。<br>经营利润：从主营及相关经营活动衡量、在估值时剔除融资与非经营事项的利润。<br>公司自由现金流：税后经营利润扣除净再投资后可供债权人与股东的现金。<br>显性预测期：对收入、利润率和再投资逐年建立具体预测的区间。"
  },
  {
   "id": "U40-MC-08",
   "type": "mc",
   "lesson": "U40-L08",
   "kp": "EQ-8",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>Terminal value must be discounted to today.</i><br>其中的核心术语指什么？",
   "options": [
    "公司自由现金流",
    "终值估值",
    "反向估值"
   ],
   "answer": 1,
   "explain": "<b>终值估值</b>。永续增长法分子要用下一期现金流，算出后还要从期末折回估值日。<br>公司自由现金流：税后经营利润扣除净再投资后可供债权人与股东的现金。<br>终值估值：在显性预测期末对余下全部现金流的估计。<br>反向估值：固定市场报价并反解它隐含的增长或盈利能力。"
  },
  {
   "id": "U40-MC-09",
   "type": "mc",
   "lesson": "U40-L09",
   "kp": "EQ-8",
   "diff": 2,
   "stem": "应与币种通胀、行业容量和再投资能力一致，必须低于相应折现率。<br>这段话对应哪个概念？",
   "options": [
    "再投资",
    "公司自由现金流",
    "永续增长率"
   ],
   "answer": 2,
   "explain": "<b>永续增长率</b>。应与币种通胀、行业容量和再投资能力一致，必须低于相应折现率。<br>再投资：为维持或扩大经营而留在业务中的净投入。<br>公司自由现金流：税后经营利润扣除净再投资后可供债权人与股东的现金。<br>永续增长率：稳定期现金流每年持续增长的长期假设。"
  },
  {
   "id": "U40-MC-10",
   "type": "mc",
   "lesson": "U40-L10",
   "kp": "EQ-8",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Inference of assumptions from observed prices.",
   "options": [
    "net operating profit after tax",
    "reverse valuation",
    "free cash flow to equity"
   ],
   "answer": 1,
   "explain": "<b>反向估值</b>。一次只解一个关键未知数，再与行业容量比较，多个假设可能解释同一个价格。<br>税后经营利润：按无债务经营假设从调整后息税前利润扣除经营税负。<br>股权自由现金流：在经营和再投资之后考虑付息、偿还本金与新增借款，剩余可分给普通股东的资金。<br>反向估值：固定市场报价并反解它隐含的增长或盈利能力。"
  },
  {
   "id": "U40-CS-01",
   "type": "mc",
   "lesson": "U40-L10",
   "kp": "EQ-8",
   "diff": 3,
   "stem": "对本案例「自由现金流估值」，最合理的判断是什么？",
   "options": [
    "只提高长期增长率使估值贴合报价",
    "将经营现金流全部当成股东所得",
    "核对稳定期再投资及折现率与增长率差"
   ],
   "answer": 2,
   "explain": "核对稳定期再投资及折现率与增长率差。从主营及相关经营活动衡量、在估值时剔除融资与非经营事项的利润。建模要从实际报表项目调节，不能假设各市场同名小计完全一致。",
   "caseId": "main"
  },
  {
   "id": "U40-CS-02",
   "type": "mc",
   "lesson": "U40-L04",
   "kp": "EQ-8",
   "diff": 2,
   "stem": "税后经营利润100万元，折旧12万元，资本开支35万元，经营营运资本增加8万元，公司自由现金流多少？",
   "options": [
    "69万元",
    "82.8万元",
    "96.6万元"
   ],
   "answer": 0,
   "explain": "104-(35) ≈ 69 万元",
   "caseId": "main"
  },
  {
   "id": "U40-NUM-01",
   "kp": "EQ-8",
   "type": "num",
   "lesson": "U40-L04",
   "stem": "税后经营利润100万元，折旧12万元，资本开支50万元，经营营运资本增加8万元，公司自由现金流多少？ 输入数值，保留两位小数。",
   "answer": 54.0,
   "tol": 0.00501,
   "unit": "万元",
   "explain": "104-(50) ≈ 54 万元",
   "diff": 2
  },
  {
   "id": "U40-CS-03",
   "type": "mc",
   "lesson": "U40-L08",
   "kp": "EQ-8",
   "diff": 2,
   "stem": "稳定期第一年现金流60万元，折现率9%，永续增长3%，预测期末终值多少？",
   "options": [
    "1000万元",
    "1200万元",
    "1400万元"
   ],
   "answer": 0,
   "explain": "(60) ÷ 0.06 ≈ 1000 万元",
   "caseId": "main"
  },
  {
   "id": "U40-NUM-02",
   "kp": "EQ-8",
   "type": "num",
   "lesson": "U40-L08",
   "stem": "稳定期第一年现金流72万元，折现率9%，永续增长3%，预测期末终值多少？ 输入数值，保留两位小数。",
   "answer": 1200.0,
   "tol": 0.00501,
   "unit": "万元",
   "explain": "(72) ÷ 0.06 ≈ 1200 万元",
   "diff": 2
  },
  {
   "id": "U40-OPEN-01",
   "type": "open",
   "kp": "EQ-8",
   "lesson": "U40-L10",
   "diff": 3,
   "stem": "主线公司的估值有八成来自预测期之后。终值占比很高时，怎样检查模型是否可靠？请用两条证据回应「只提高长期增长率使估值贴合报价」，并指出还需要哪些数据。",
   "reference": "核对稳定期再投资及折现率与增长率差。<br>模拟企业未来两年公司自由现金流分别为90万元、100万元，之后每年增长3%，加权资本成本为8%。<br>第二年末的持续价值用第三年现金流103除以5%，得2060万元。不要直接拿第二年的100作分子。<br>经营价值为90÷1.08加上2160÷1.08²，约1935.19万元。另有非经营现金50万元、有息债务300万元，简化权益价值约1685.19万元。<br>若资本成本升至9%且增长率不变，持续价值降至约1716.67万元。比较绝对误差和占总价值比例，标明最敏感的参数。<br>可交付成果：★ FCFF/FCFE 多阶段估值 + 二维敏感性表"
  }
 ],
 "cards": [
  {
   "id": "U40-C-01",
   "lesson": "U40-L01",
   "front": "建模要从实际报表项目调节，不能假设各市场同名小计完全一致。<br>这里最相关的概念是什么？",
   "back": "<b>经营利润</b> · operating profit /ˈɑpɝˌeɪtɪŋ ˈpɹɑfət/<br>从主营及相关经营活动衡量、在估值时剔除融资与非经营事项的利润。"
  },
  {
   "id": "U40-C-02",
   "lesson": "U40-L02",
   "front": "经营利润100、税率25%时为75，尚未扣除维持增长的投资。<br>这里最相关的概念是什么？",
   "back": "<b>税后经营利润</b> · net operating profit after tax /ˈnɛt ˈɑpɝˌeɪtɪŋ ˈpɹɑfət ˈæftɝ ˈtæks/<br>按无债务经营假设从调整后息税前利润扣除经营税负。"
  },
  {
   "id": "U40-C-03",
   "lesson": "U40-L03",
   "front": "常用资本开支减折旧再加非现金营运资本增加，收入增长时它可能吸收大量现金。<br>这里最相关的概念是什么？",
   "back": "<b>再投资</b> · reinvestment /ˌɹiɪnˈvɛsmənt/<br>为维持或扩大经营而留在业务中的净投入。"
  },
  {
   "id": "U40-C-04",
   "lesson": "U40-L04",
   "front": "用加权平均资本成本折现，先得到经营资产价值，再处理债务和多余现金。<br>这里最相关的概念是什么？",
   "back": "<b>公司自由现金流</b> · free cash flow to firm /fɹi ˈkæʃ ˈfloʊ tə ˈfɝm/<br>税后经营利润扣除净再投资后可供债权人与股东的现金。"
  },
  {
   "id": "U40-C-05",
   "lesson": "U40-L05",
   "front": "可从净利加折旧减资本开支及营运占用再加净借款推算。<br>这里最相关的概念是什么？",
   "back": "<b>股权自由现金流</b> · free cash flow to equity /fɹi ˈkæʃ ˈfloʊ tə ˈɛkwəti/<br>在经营和再投资之后考虑付息、偿还本金与新增借款，剩余可分给普通股东的资金。"
  },
  {
   "id": "U40-C-06",
   "lesson": "U40-L06",
   "front": "简化情况下从权益市值加债务再减多余现金，复杂集团还要处理少数股权。<br>这里最相关的概念是什么？",
   "back": "<b>企业价值</b> · enterprise value /ˈɛnɝˌpɹaɪz ˈvælju/<br>在经营资产估值口径下代表各资本提供者共同享有的业务价值。"
  },
  {
   "id": "U40-C-07",
   "lesson": "U40-L07",
   "front": "高增长企业通常需要过渡阶段，直到回报与增长进入可持续状态。<br>这里最相关的概念是什么？",
   "back": "<b>显性预测期</b> · explicit forecast period /ɪksˈplɪsət ˈfɔɹˌkæst ˈpɪɹiəd/<br>对收入、利润率和再投资逐年建立具体预测的区间。"
  },
  {
   "id": "U40-C-08",
   "lesson": "U40-L08",
   "front": "永续增长法分子要用下一期现金流，算出后还要从期末折回估值日。<br>这里最相关的概念是什么？",
   "back": "<b>终值估值</b> · terminal value /ˈtɝmənəl ˈvælju/<br>在显性预测期末对余下全部现金流的估计。"
  },
  {
   "id": "U40-C-09",
   "lesson": "U40-L09",
   "front": "应与币种通胀、行业容量和再投资能力一致，必须低于相应折现率。<br>这里最相关的概念是什么？",
   "back": "<b>永续增长率</b> · perpetual growth rate /pɝˈpɛtʃuəl ˈɡɹoʊθ ˈɹeɪt/<br>稳定期现金流每年持续增长的长期假设。"
  },
  {
   "id": "U40-C-10",
   "lesson": "U40-L10",
   "front": "一次只解一个关键未知数，再与行业容量比较，多个假设可能解释同一个价格。<br>这里最相关的概念是什么？",
   "back": "<b>反向估值</b> · reverse valuation /ɹiˈvɝs væljuˈeɪʃən/<br>固定市场报价并反解它隐含的增长或盈利能力。"
  }
 ],
 "terms": [
  {
   "id": "T-U40-01",
   "kp": "EQ-8",
   "lesson": "U40-L01",
   "zh": "经营利润",
   "en": "operating profit",
   "ipa": "/ˈɑpɝˌeɪtɪŋ ˈpɹɑfət/",
   "def_zh": "从主营及相关经营活动衡量、在估值时剔除融资与非经营事项的利润。建模要从实际报表项目调节，不能假设各市场同名小计完全一致。",
   "def_en": "Profit from operations before financing effects.",
   "ex": "Operating profit excludes financing in this model."
  },
  {
   "id": "T-U40-02",
   "kp": "EQ-8",
   "lesson": "U40-L02",
   "zh": "税后经营利润",
   "en": "net operating profit after tax",
   "ipa": "/ˈnɛt ˈɑpɝˌeɪtɪŋ ˈpɹɑfət ˈæftɝ ˈtæks/",
   "def_zh": "按无债务经营假设从调整后息税前利润扣除经营税负。经营利润100、税率25%时为75，尚未扣除维持增长的投资。",
   "def_en": "Operating earnings after hypothetical operating taxes.",
   "ex": "Net operating profit after tax excludes interest."
  },
  {
   "id": "T-U40-03",
   "kp": "EQ-8",
   "lesson": "U40-L03",
   "zh": "再投资",
   "en": "reinvestment",
   "ipa": "/ˌɹiɪnˈvɛsmənt/",
   "def_zh": "为维持或扩大经营而留在业务中的净投入。常用资本开支减折旧再加非现金营运资本增加，收入增长时它可能吸收大量现金。",
   "def_en": "Net capital committed to operating assets.",
   "ex": "Growth requires reinvestment."
  },
  {
   "id": "T-U40-04",
   "kp": "EQ-8",
   "lesson": "U40-L04",
   "zh": "公司自由现金流",
   "en": "free cash flow to firm",
   "ipa": "/fɹi ˈkæʃ ˈfloʊ tə ˈfɝm/",
   "def_zh": "税后经营利润扣除净再投资后可供债权人与股东的现金。用加权平均资本成本折现，先得到经营资产价值，再处理债务和多余现金。",
   "def_en": "Cash available to all capital providers.",
   "ex": "Free cash flow to firm precedes debt payments."
  },
  {
   "id": "T-U40-05",
   "kp": "EQ-8",
   "lesson": "U40-L05",
   "zh": "股权自由现金流",
   "en": "free cash flow to equity",
   "ipa": "/fɹi ˈkæʃ ˈfloʊ tə ˈɛkwəti/",
   "def_zh": "在经营和再投资之后考虑付息、偿还本金与新增借款，剩余可分给普通股东的资金。可从净利加折旧减资本开支及营运占用再加净借款推算。",
   "def_en": "Cash available to shareholders after financing.",
   "ex": "Free cash flow to equity includes net borrowing."
  },
  {
   "id": "T-U40-06",
   "kp": "EQ-8",
   "lesson": "U40-L06",
   "zh": "企业价值",
   "en": "enterprise value",
   "ipa": "/ˈɛnɝˌpɹaɪz ˈvælju/",
   "def_zh": "在经营资产估值口径下代表各资本提供者共同享有的业务价值。简化情况下从权益市值加债务再减多余现金，复杂集团还要处理少数股权。",
   "def_en": "Value of operations across capital claims.",
   "ex": "Enterprise value reflects operating assets."
  },
  {
   "id": "T-U40-07",
   "kp": "EQ-8",
   "lesson": "U40-L07",
   "zh": "显性预测期",
   "en": "explicit forecast period",
   "ipa": "/ɪksˈplɪsət ˈfɔɹˌkæst ˈpɪɹiəd/",
   "def_zh": "对收入、利润率和再投资逐年建立具体预测的区间。高增长企业通常需要过渡阶段，直到回报与增长进入可持续状态。",
   "def_en": "Years modeled individually.",
   "ex": "Margins change during the explicit forecast period."
  },
  {
   "id": "T-U40-08",
   "kp": "EQ-8",
   "lesson": "U40-L08",
   "zh": "终值估值",
   "en": "terminal value",
   "ipa": "/ˈtɝmənəl ˈvælju/",
   "def_zh": "在显性预测期末对余下全部现金流的估计。永续增长法分子要用下一期现金流，算出后还要从期末折回估值日。",
   "def_en": "Value of remaining flows at the forecast horizon.",
   "ex": "Terminal value must be discounted to today."
  },
  {
   "id": "T-U40-09",
   "kp": "EQ-8",
   "lesson": "U40-L09",
   "zh": "永续增长率",
   "en": "perpetual growth rate",
   "ipa": "/pɝˈpɛtʃuəl ˈɡɹoʊθ ˈɹeɪt/",
   "def_zh": "稳定期现金流每年持续增长的长期假设。应与币种通胀、行业容量和再投资能力一致，必须低于相应折现率。",
   "def_en": "Long run constant rate of expansion.",
   "ex": "The perpetual growth rate drives distant cash flows."
  },
  {
   "id": "T-U40-10",
   "kp": "EQ-8",
   "lesson": "U40-L10",
   "zh": "反向估值",
   "en": "reverse valuation",
   "ipa": "/ɹiˈvɝs væljuˈeɪʃən/",
   "def_zh": "固定市场报价并反解它隐含的增长或盈利能力。一次只解一个关键未知数，再与行业容量比较，多个假设可能解释同一个价格。",
   "def_en": "Inference of assumptions from observed prices.",
   "ex": "Reverse valuation exposes market expectations."
  }
 ],
 "cases": {
  "main": "主线公司的估值有八成来自预测期之后。终值占比很高时，怎样检查模型是否可靠？<br>以下为教学模拟，按各题独立给定的数据作答。"
 },
 "summary": "<h1>自由现金流估值</h1><p>主线公司的估值有八成来自预测期之后。终值占比很高时，怎样检查模型是否可靠？</p><div class=\"tip\">核对稳定期再投资及折现率与增长率差。</div><p><b>经营利润</b>　从主营及相关经营活动衡量、在估值时剔除融资与非经营事项的利润。</p><p><b>税后经营利润</b>　按无债务经营假设从调整后息税前利润扣除经营税负。</p><p><b>再投资</b>　为维持或扩大经营而留在业务中的净投入。</p><p><b>公司自由现金流</b>　税后经营利润扣除净再投资后可供债权人与股东的现金。</p><p><b>股权自由现金流</b>　在经营和再投资之后考虑付息、偿还本金与新增借款，剩余可分给普通股东的资金。</p><p><b>企业价值</b>　在经营资产估值口径下代表各资本提供者共同享有的业务价值。</p><p><b>显性预测期</b>　对收入、利润率和再投资逐年建立具体预测的区间。</p><p><b>终值估值</b>　在显性预测期末对余下全部现金流的估计。</p><p><b>永续增长率</b>　稳定期现金流每年持续增长的长期假设。</p><p><b>反向估值</b>　固定市场报价并反解它隐含的增长或盈利能力。</p><p>税后经营利润100万元，折旧12万元，资本开支35万元，经营营运资本增加8万元，公司自由现金流多少？</p><div class=\"formula\">104-(35) ≈ 69 万元</div><p>稳定期第一年现金流60万元，折现率9%，永续增长3%，预测期末终值多少？</p><div class=\"formula\">(60) ÷ 0.06 ≈ 1000 万元</div><h3>案例复盘 · 教学模拟</h3><p>模拟企业未来两年公司自由现金流分别为90万元、100万元，之后每年增长3%，加权资本成本为8%。</p><p>第二年末的持续价值用第三年现金流103除以5%，得2060万元。不要直接拿第二年的100作分子。</p><p>经营价值为90÷1.08加上2160÷1.08²，约1935.19万元。另有非经营现金50万元、有息债务300万元，简化权益价值约1685.19万元。</p><p>若资本成本升至9%且增长率不变，持续价值降至约1716.67万元。比较绝对误差和占总价值比例，标明最敏感的参数。</p>",
 "weekend": {
  "minutes": 90,
  "html": "<h3>★ FCFF/FCFE 多阶段估值 + 二维敏感性表</h3><p>先用以下模拟数据做两个独立的单元测试，再接入真实材料。公式中 x 代表题目变化的参数，** 表示乘方。</p><p>税后经营利润100万元，折旧12万元，资本开支35万元，经营营运资本增加8万元，公司自由现金流多少？</p><pre>104-x</pre><p>104-(35) ≈ 69 万元</p><details><summary>税后经营利润100万元，折旧12万元，资本开支50万元，经营营运资本增加8万元，公司自由现金流多少？</summary>104-(50) ≈ 54 万元</details><p>稳定期第一年现金流60万元，折现率9%，永续增长3%，预测期末终值多少？</p><pre>x/0.06</pre><p>(60) ÷ 0.06 ≈ 1000 万元</p><details><summary>稳定期第一年现金流72万元，折现率9%，永续增长3%，预测期末终值多少？</summary>(72) ÷ 0.06 ≈ 1200 万元</details><h3>研究记录</h3><p>主线公司的估值有八成来自预测期之后。终值占比很高时，怎样检查模型是否可靠？</p><p>列出原始数据、观察日期、计量单位和缺失项。改变一个假设，比较结论。将计算与解释分开保存，记录哪条证据会使你改变判断。</p>"
 },
 "sources": [
  [
   "Free Cash Flow Valuation",
   "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/free-cash-flow-valuation"
  ]
 ],
 "refs": "链接供案例背景或方法延伸阅读。练习数据均为模拟，未代表实际成交或投资建议。"
};
