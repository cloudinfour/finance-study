(window.FIN = window.FIN || {units:{}}).units.U36 = {
 "id": "U36",
 "title": "合并报表、股权激励与外币折算",
 "subtitle": "Intercorporate Investments · Employee Compensation · Multinational Operations",
 "tagline": "案例推演与计算练习",
 "opening": "收购海外子公司后营收跳升，原有股东却担心商誉、期权稀释和汇率。怎样把三类影响分开？",
 "points": [
  "FSA-11",
  "FSA-12",
  "FSA-13"
 ],
 "lessons": [
  {
   "id": "U36-L01",
   "title": "权益法",
   "minutes": 4,
   "html": "<div class=\"def\"><b>equity method</b><br>The equity method recognizes a share of earnings.</div><div class=\"hook\"><p>收购海外子公司后营收跳升，原有股东却担心商誉、期权稀释和汇率。怎样把三类影响分开？</p></div><p>投资账面价值按享有的被投资方损益等调整，收到分红通常冲减投资账面额。</p><p>有重大影响但不控制时，不能把对方全部销售额并入。</p><div class=\"muted small\">所属知识点 · 公司间投资与合并报表</div>",
   "checks": [
    "U36-CP-01"
   ]
  },
  {
   "id": "U36-L02",
   "title": "控制",
   "minutes": 4,
   "html": "<div class=\"def\"><b>control</b><br>Control determines the consolidation boundary.</div><p>对相关活动拥有权力、享有可变回报且能运用权力影响回报的能力。</p><p>持股比例只是线索，还应核对表决安排与实质性权利。</p><h3>模拟案例 · 阅读数据</h3><p>集团原收入1000万元。新并购海外子公司的全年本币收入100万单位，年中取得控制，收入均匀发生，下半年平均汇率7。</p><details class=\"card\"><summary>回忆上一节 · 权益法</summary><p>投资账面价值按享有的被投资方损益等调整，收到分红通常冲减投资账面额。有重大影响但不控制时，不能把对方全部销售额并入。</p></details><div class=\"muted small\">所属知识点 · 公司间投资与合并报表</div>",
   "checks": [
    "U36-CP-02"
   ]
  },
  {
   "id": "U36-L03",
   "title": "商誉",
   "minutes": 5,
   "html": "<div class=\"def\"><b>goodwill</b><br>Goodwill reflects part of the acquisition premium.</div><p>企业合并时对价等超过可辨认净资产公允价值份额的剩余部分。</p><p>全资收购花120、可辨认净资产90时差额30，需要检验协同能否兑现。</p><h3>想一想</h3><p>为什么权益法不能把分红再计一次利润？</p><details class=\"card\"><summary>对照推理过程</summary><p>持股30%的联营企业赚100万元时，按简化权益法确认30万元投资收益。对方随后分红20万元，收到6万元通常冲减投资账面金额。</p></details><h3>动手算 · 教学模拟</h3><p>全资收购支付120万元，可辨认资产公允价值160万元，负债70万元，无其他项目，商誉多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">(120)-90 ≈ 30 万元</div></details><div class=\"muted small\">所属知识点 · 公司间投资与合并报表</div>",
   "checks": [
    "U36-CP-03"
   ]
  },
  {
   "id": "U36-L04",
   "title": "非控制性权益",
   "minutes": 4,
   "html": "<div class=\"def\"><b>noncontrolling interest</b><br>Noncontrolling interest belongs to outside shareholders.</div><p>子公司净资产中不归属于母公司的部分。</p><p>控制一家持股八成的公司时通常合并全部收入，再单独列出其余股东应占损益。</p><details class=\"card\"><summary>回忆上一节 · 商誉</summary><p>企业合并时对价等超过可辨认净资产公允价值份额的剩余部分。全资收购花120、可辨认净资产90时差额30，需要检验协同能否兑现。</p></details><div class=\"muted small\">所属知识点 · 公司间投资与合并报表</div>",
   "checks": [
    "U36-CP-04"
   ]
  },
  {
   "id": "U36-L05",
   "title": "股份支付",
   "minutes": 4,
   "html": "<div class=\"def\"><b>share based payment</b><br>Share based payment affects reported expenses.</div><p>用股份或与股价挂钩的安排换取员工等提供的服务。</p><p>权益结算奖励即便没有当期现金流出，也要考虑服务成本和潜在稀释。</p><h3>模拟案例 · 拆解问题</h3><details class=\"card\"><summary>回看前面的推演</summary><p>集团原收入1000万元。新并购海外子公司的全年本币收入100万单位，年中取得控制，收入均匀发生，下半年平均汇率7。</p></details><p>假定没有内部交易，只把控制后50万单位折算为350万元。合并收入增长35%，原业务实际零增长。</p><details class=\"card\"><summary>回忆上一节 · 非控制性权益</summary><p>子公司净资产中不归属于母公司的部分。控制一家持股八成的公司时通常合并全部收入，再单独列出其余股东应占损益。</p></details><div class=\"muted small\">所属知识点 · 员工薪酬与股权激励</div>",
   "checks": [
    "U36-CP-05"
   ]
  },
  {
   "id": "U36-L06",
   "title": "等待期",
   "minutes": 4,
   "html": "<div class=\"def\"><b>vesting period</b><br>The vesting period spans three years.</div><p>员工满足取得奖励权利所需服务等条件的期间。</p><p>若奖励要求持续服务三年，不能仅看最终发股年份判断全部服务成本。</p><h3>想一想</h3><p>股份支付怎样影响每股指标？</p><details class=\"card\"><summary>对照推理过程</summary><p>服务费用影响分子，可能转换的股票影响稀释股数。分析时分开列出费用、行权条件和潜在股份，不要仅因费用非现金就全部忽略。</p></details><details class=\"card\"><summary>回忆上一节 · 股份支付</summary><p>用股份或与股价挂钩的安排换取员工等提供的服务。权益结算奖励即便没有当期现金流出，也要考虑服务成本和潜在稀释。</p></details><div class=\"muted small\">所属知识点 · 员工薪酬与股权激励</div>",
   "checks": [
    "U36-CP-06"
   ]
  },
  {
   "id": "U36-L07",
   "title": "精算假设",
   "minutes": 4,
   "html": "<div class=\"def\"><b>actuarial assumption</b><br>Longevity is an actuarial assumption.</div><p>测算长期福利义务时对寿命、薪酬增长及折现等的估计。</p><p>假设退休后领取时间更长，其他不变时预计负担会提高。</p><h3>模拟案例 · 验证假设</h3><details class=\"card\"><summary>回看前面的推演</summary><p>集团原收入1000万元。新并购海外子公司的全年本币收入100万单位，年中取得控制，收入均匀发生，下半年平均汇率7。</p><p>假定没有内部交易，只把控制后50万单位折算为350万元。合并收入增长35%，原业务实际零增长。</p></details><p>若取得80%股权，合并销售仍列350万元，不能再乘80%。股东归属在利润和权益层次另行区分。</p><details class=\"card\"><summary>回忆上一节 · 等待期</summary><p>员工满足取得奖励权利所需服务等条件的期间。若奖励要求持续服务三年，不能仅看最终发股年份判断全部服务成本。</p></details><div class=\"muted small\">所属知识点 · 员工薪酬与股权激励</div>",
   "checks": [
    "U36-CP-07"
   ]
  },
  {
   "id": "U36-L08",
   "title": "功能货币",
   "minutes": 4,
   "html": "<div class=\"def\"><b>functional currency</b><br>Local sales influence functional currency.</div><p>企业主要经营环境中决定销售和成本等的货币。</p><p>子公司注册地点或母公司报表币种不必然决定其记账经济环境。</p><h3>想一想</h3><p>不同汇率什么时候使用？</p><details class=\"card\"><summary>对照推理过程</summary><p>境外经营报表折算中，资产负债通常按期末汇率，期间损益可在合理近似时使用平均汇率。涉及历史成本项目的重新计量时，另查适用的历史汇率规则。</p></details><details class=\"card\"><summary>回忆上一节 · 精算假设</summary><p>测算长期福利义务时对寿命、薪酬增长及折现等的估计。假设退休后领取时间更长，其他不变时预计负担会提高。</p></details><div class=\"muted small\">所属知识点 · 外币折算与跨国经营</div>",
   "checks": [
    "U36-CP-08"
   ]
  },
  {
   "id": "U36-L09",
   "title": "列报货币",
   "minutes": 5,
   "html": "<div class=\"def\"><b>presentation currency</b><br>The group chose a common presentation currency.</div><p>财务报告向读者展示金额时使用的币种。</p><p>子公司本币销售不变，折算后集团收入仍可能因汇率变动而增长。</p><h3>动手算 · 教学模拟</h3><p>海外收入200万美元，适用折算汇率每美元7元，折算收入多少万元人民币？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">200 × (7) ≈ 1400 万元</div></details><div class=\"muted small\">所属知识点 · 外币折算与跨国经营</div>",
   "checks": [
    "U36-CP-09"
   ]
  },
  {
   "id": "U36-L10",
   "title": "折算调整",
   "minutes": 5,
   "html": "<div class=\"def\"><b>translation adjustment</b><br>A translation adjustment need not generate cash.</div><p>将境外经营报表转换成集团列报货币时产生的差额。</p><p>区分期末汇率与交易日或适当平均汇率，也要与外币应收实际结算损益分开。</p><h3>模拟案例 · 形成判断</h3><details class=\"card\"><summary>回看前面的推演</summary><p>集团原收入1000万元。新并购海外子公司的全年本币收入100万单位，年中取得控制，收入均匀发生，下半年平均汇率7。</p><p>假定没有内部交易，只把控制后50万单位折算为350万元。合并收入增长35%，原业务实际零增长。</p><p>若取得80%股权，合并销售仍列350万元，不能再乘80%。股东归属在利润和权益层次另行区分。</p></details><p>补做固定汇率口径，单列收购商誉、股份支付费用和潜在新增股份。现金未流出不表示现有股东没有成本。</p><h3>回到开场问题</h3><p>收购海外子公司后营收跳升，原有股东却担心商誉、期权稀释和汇率。怎样把三类影响分开？</p><div class=\"tip\">先重建合并范围，再计算稀释和固定汇率增长。</div><p>复盘时排除两种误读：① 新增收入全部记作内生增长；② 股份支付不付现金所以无成本。用本节笔记记录你的判断依据。</p><div class=\"muted small\">所属知识点 · 外币折算与跨国经营</div>",
   "checks": [
    "U36-CP-10"
   ]
  }
 ],
 "questions": [
  {
   "id": "U36-CP-01",
   "type": "mc",
   "lesson": "U36-L01",
   "kp": "FSA-11",
   "diff": 1,
   "stem": "哪一项最能解释 equity method（权益法）？",
   "options": [
    "测算长期福利义务时对寿命、薪酬增长及折现等的估计",
    "投资账面价值按享有的被投资方损益等调整，收到分红通常冲减投资账面额",
    "员工满足取得奖励权利所需服务等条件的期间"
   ],
   "answer": 1,
   "explain": "投资账面价值按享有的被投资方损益等调整，收到分红通常冲减投资账面额。有重大影响但不控制时，不能把对方全部销售额并入。",
   "check": true
  },
  {
   "id": "U36-CP-02",
   "type": "mc",
   "lesson": "U36-L02",
   "kp": "FSA-11",
   "diff": 1,
   "stem": "哪一项最能解释 control（控制）？",
   "options": [
    "对相关活动拥有权力、享有可变回报且能运用权力影响回报的能力",
    "财务报告向读者展示金额时使用的币种",
    "企业主要经营环境中决定销售和成本等的货币"
   ],
   "answer": 0,
   "explain": "对相关活动拥有权力、享有可变回报且能运用权力影响回报的能力。持股比例只是线索，还应核对表决安排与实质性权利。",
   "check": true
  },
  {
   "id": "U36-CP-03",
   "type": "mc",
   "lesson": "U36-L03",
   "kp": "FSA-11",
   "diff": 1,
   "stem": "哪一项最能解释 goodwill（商誉）？",
   "options": [
    "用股份或与股价挂钩的安排换取员工等提供的服务",
    "企业合并时对价等超过可辨认净资产公允价值份额的剩余部分",
    "企业主要经营环境中决定销售和成本等的货币"
   ],
   "answer": 1,
   "explain": "企业合并时对价等超过可辨认净资产公允价值份额的剩余部分。全资收购花120、可辨认净资产90时差额30，需要检验协同能否兑现。",
   "check": true
  },
  {
   "id": "U36-CP-04",
   "type": "mc",
   "lesson": "U36-L04",
   "kp": "FSA-11",
   "diff": 1,
   "stem": "哪一项最能解释 noncontrolling interest（非控制性权益）？",
   "options": [
    "对相关活动拥有权力、享有可变回报且能运用权力影响回报的能力",
    "子公司净资产中不归属于母公司的部分",
    "财务报告向读者展示金额时使用的币种"
   ],
   "answer": 1,
   "explain": "子公司净资产中不归属于母公司的部分。控制一家持股八成的公司时通常合并全部收入，再单独列出其余股东应占损益。",
   "check": true
  },
  {
   "id": "U36-CP-05",
   "type": "mc",
   "lesson": "U36-L05",
   "kp": "FSA-12",
   "diff": 1,
   "stem": "哪一项最能解释 share based payment（股份支付）？",
   "options": [
    "员工满足取得奖励权利所需服务等条件的期间",
    "将境外经营报表转换成集团列报货币时产生的差额",
    "用股份或与股价挂钩的安排换取员工等提供的服务"
   ],
   "answer": 2,
   "explain": "用股份或与股价挂钩的安排换取员工等提供的服务。权益结算奖励即便没有当期现金流出，也要考虑服务成本和潜在稀释。",
   "check": true
  },
  {
   "id": "U36-CP-06",
   "type": "mc",
   "lesson": "U36-L06",
   "kp": "FSA-12",
   "diff": 1,
   "stem": "哪一项最能解释 vesting period（等待期）？",
   "options": [
    "企业合并时对价等超过可辨认净资产公允价值份额的剩余部分",
    "测算长期福利义务时对寿命、薪酬增长及折现等的估计",
    "员工满足取得奖励权利所需服务等条件的期间"
   ],
   "answer": 2,
   "explain": "员工满足取得奖励权利所需服务等条件的期间。若奖励要求持续服务三年，不能仅看最终发股年份判断全部服务成本。",
   "check": true
  },
  {
   "id": "U36-CP-07",
   "type": "mc",
   "lesson": "U36-L07",
   "kp": "FSA-12",
   "diff": 1,
   "stem": "哪一项最能解释 actuarial assumption（精算假设）？",
   "options": [
    "企业合并时对价等超过可辨认净资产公允价值份额的剩余部分",
    "财务报告向读者展示金额时使用的币种",
    "测算长期福利义务时对寿命、薪酬增长及折现等的估计"
   ],
   "answer": 2,
   "explain": "测算长期福利义务时对寿命、薪酬增长及折现等的估计。假设退休后领取时间更长，其他不变时预计负担会提高。",
   "check": true
  },
  {
   "id": "U36-CP-08",
   "type": "mc",
   "lesson": "U36-L08",
   "kp": "FSA-13",
   "diff": 1,
   "stem": "哪一项最能解释 functional currency（功能货币）？",
   "options": [
    "企业主要经营环境中决定销售和成本等的货币",
    "子公司净资产中不归属于母公司的部分",
    "员工满足取得奖励权利所需服务等条件的期间"
   ],
   "answer": 0,
   "explain": "企业主要经营环境中决定销售和成本等的货币。子公司注册地点或母公司报表币种不必然决定其记账经济环境。",
   "check": true
  },
  {
   "id": "U36-CP-09",
   "type": "mc",
   "lesson": "U36-L09",
   "kp": "FSA-13",
   "diff": 1,
   "stem": "哪一项最能解释 presentation currency（列报货币）？",
   "options": [
    "财务报告向读者展示金额时使用的币种",
    "投资账面价值按享有的被投资方损益等调整，收到分红通常冲减投资账面额",
    "子公司净资产中不归属于母公司的部分"
   ],
   "answer": 0,
   "explain": "财务报告向读者展示金额时使用的币种。子公司本币销售不变，折算后集团收入仍可能因汇率变动而增长。",
   "check": true
  },
  {
   "id": "U36-CP-10",
   "type": "mc",
   "lesson": "U36-L10",
   "kp": "FSA-13",
   "diff": 1,
   "stem": "哪一项最能解释 translation adjustment（折算调整）？",
   "options": [
    "用股份或与股价挂钩的安排换取员工等提供的服务",
    "将境外经营报表转换成集团列报货币时产生的差额",
    "财务报告向读者展示金额时使用的币种"
   ],
   "answer": 1,
   "explain": "将境外经营报表转换成集团列报货币时产生的差额。区分期末汇率与交易日或适当平均汇率，也要与外币应收实际结算损益分开。",
   "check": true
  },
  {
   "id": "U36-MC-01",
   "type": "mc",
   "lesson": "U36-L01",
   "kp": "FSA-11",
   "diff": 2,
   "stem": "有重大影响但不控制时，不能把对方全部销售额并入。<br>这段话对应哪个概念？",
   "options": [
    "股份支付",
    "等待期",
    "权益法"
   ],
   "answer": 2,
   "explain": "<b>权益法</b>。有重大影响但不控制时，不能把对方全部销售额并入。<br>权益法：投资账面价值按享有的被投资方损益等调整，收到分红通常冲减投资账面额。<br>股份支付：用股份或与股价挂钩的安排换取员工等提供的服务。<br>等待期：员工满足取得奖励权利所需服务等条件的期间。"
  },
  {
   "id": "U36-MC-02",
   "type": "mc",
   "lesson": "U36-L02",
   "kp": "FSA-11",
   "diff": 2,
   "stem": "持股比例只是线索，还应核对表决安排与实质性权利。<br>这段话对应哪个概念？",
   "options": [
    "控制",
    "非控制性权益",
    "商誉"
   ],
   "answer": 0,
   "explain": "<b>控制</b>。持股比例只是线索，还应核对表决安排与实质性权利。<br>控制：对相关活动拥有权力、享有可变回报且能运用权力影响回报的能力。<br>商誉：企业合并时对价等超过可辨认净资产公允价值份额的剩余部分。<br>非控制性权益：子公司净资产中不归属于母公司的部分。"
  },
  {
   "id": "U36-MC-03",
   "type": "mc",
   "lesson": "U36-L03",
   "kp": "FSA-11",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>Goodwill reflects part of the acquisition premium.</i><br>其中的核心术语指什么？",
   "options": [
    "精算假设",
    "功能货币",
    "商誉"
   ],
   "answer": 2,
   "explain": "<b>商誉</b>。全资收购花120、可辨认净资产90时差额30，需要检验协同能否兑现。<br>商誉：企业合并时对价等超过可辨认净资产公允价值份额的剩余部分。<br>精算假设：测算长期福利义务时对寿命、薪酬增长及折现等的估计。<br>功能货币：企业主要经营环境中决定销售和成本等的货币。"
  },
  {
   "id": "U36-MC-04",
   "type": "mc",
   "lesson": "U36-L04",
   "kp": "FSA-11",
   "diff": 2,
   "stem": "控制一家持股八成的公司时通常合并全部收入，再单独列出其余股东应占损益。<br>这段话对应哪个概念？",
   "options": [
    "精算假设",
    "非控制性权益",
    "功能货币"
   ],
   "answer": 1,
   "explain": "<b>非控制性权益</b>。控制一家持股八成的公司时通常合并全部收入，再单独列出其余股东应占损益。<br>非控制性权益：子公司净资产中不归属于母公司的部分。<br>精算假设：测算长期福利义务时对寿命、薪酬增长及折现等的估计。<br>功能货币：企业主要经营环境中决定销售和成本等的货币。"
  },
  {
   "id": "U36-MC-05",
   "type": "mc",
   "lesson": "U36-L05",
   "kp": "FSA-12",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Compensation linked to equity instruments.",
   "options": [
    "translation adjustment",
    "share based payment",
    "vesting period"
   ],
   "answer": 1,
   "explain": "<b>股份支付</b>。权益结算奖励即便没有当期现金流出，也要考虑服务成本和潜在稀释。<br>股份支付：用股份或与股价挂钩的安排换取员工等提供的服务。<br>等待期：员工满足取得奖励权利所需服务等条件的期间。<br>折算调整：将境外经营报表转换成集团列报货币时产生的差额。"
  },
  {
   "id": "U36-MC-06",
   "type": "mc",
   "lesson": "U36-L06",
   "kp": "FSA-12",
   "diff": 2,
   "stem": "若奖励要求持续服务三年，不能仅看最终发股年份判断全部服务成本。<br>这段话对应哪个概念？",
   "options": [
    "非控制性权益",
    "等待期",
    "列报货币"
   ],
   "answer": 1,
   "explain": "<b>等待期</b>。若奖励要求持续服务三年，不能仅看最终发股年份判断全部服务成本。<br>非控制性权益：子公司净资产中不归属于母公司的部分。<br>等待期：员工满足取得奖励权利所需服务等条件的期间。<br>列报货币：财务报告向读者展示金额时使用的币种。"
  },
  {
   "id": "U36-MC-07",
   "type": "mc",
   "lesson": "U36-L07",
   "kp": "FSA-12",
   "diff": 2,
   "stem": "假设退休后领取时间更长，其他不变时预计负担会提高。<br>这段话对应哪个概念？",
   "options": [
    "精算假设",
    "商誉",
    "折算调整"
   ],
   "answer": 0,
   "explain": "<b>精算假设</b>。假设退休后领取时间更长，其他不变时预计负担会提高。<br>商誉：企业合并时对价等超过可辨认净资产公允价值份额的剩余部分。<br>精算假设：测算长期福利义务时对寿命、薪酬增长及折现等的估计。<br>折算调整：将境外经营报表转换成集团列报货币时产生的差额。"
  },
  {
   "id": "U36-MC-08",
   "type": "mc",
   "lesson": "U36-L08",
   "kp": "FSA-13",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>Local sales influence functional currency.</i><br>其中的核心术语指什么？",
   "options": [
    "功能货币",
    "股份支付",
    "列报货币"
   ],
   "answer": 0,
   "explain": "<b>功能货币</b>。子公司注册地点或母公司报表币种不必然决定其记账经济环境。<br>股份支付：用股份或与股价挂钩的安排换取员工等提供的服务。<br>功能货币：企业主要经营环境中决定销售和成本等的货币。<br>列报货币：财务报告向读者展示金额时使用的币种。"
  },
  {
   "id": "U36-MC-09",
   "type": "mc",
   "lesson": "U36-L09",
   "kp": "FSA-13",
   "diff": 2,
   "stem": "子公司本币销售不变，折算后集团收入仍可能因汇率变动而增长。<br>这段话对应哪个概念？",
   "options": [
    "权益法",
    "股份支付",
    "列报货币"
   ],
   "answer": 2,
   "explain": "<b>列报货币</b>。子公司本币销售不变，折算后集团收入仍可能因汇率变动而增长。<br>权益法：投资账面价值按享有的被投资方损益等调整，收到分红通常冲减投资账面额。<br>股份支付：用股份或与股价挂钩的安排换取员工等提供的服务。<br>列报货币：财务报告向读者展示金额时使用的币种。"
  },
  {
   "id": "U36-MC-10",
   "type": "mc",
   "lesson": "U36-L10",
   "kp": "FSA-13",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Difference arising from conversion of foreign statements.",
   "options": [
    "translation adjustment",
    "equity method",
    "share based payment"
   ],
   "answer": 0,
   "explain": "<b>折算调整</b>。区分期末汇率与交易日或适当平均汇率，也要与外币应收实际结算损益分开。<br>权益法：投资账面价值按享有的被投资方损益等调整，收到分红通常冲减投资账面额。<br>股份支付：用股份或与股价挂钩的安排换取员工等提供的服务。<br>折算调整：将境外经营报表转换成集团列报货币时产生的差额。"
  },
  {
   "id": "U36-CS-01",
   "type": "mc",
   "lesson": "U36-L10",
   "kp": "FSA-13",
   "diff": 3,
   "stem": "对本案例「合并报表、股权激励与外币折算」，最合理的判断是什么？",
   "options": [
    "先重建合并范围，再计算稀释和固定汇率增长",
    "股份支付不付现金所以无成本",
    "新增收入全部记作内生增长"
   ],
   "answer": 0,
   "explain": "先重建合并范围，再计算稀释和固定汇率增长。投资账面价值按享有的被投资方损益等调整，收到分红通常冲减投资账面额。有重大影响但不控制时，不能把对方全部销售额并入。",
   "caseId": "main"
  },
  {
   "id": "U36-CS-02",
   "type": "mc",
   "lesson": "U36-L03",
   "kp": "FSA-11",
   "diff": 2,
   "stem": "全资收购支付120万元，可辨认资产公允价值160万元，负债70万元，无其他项目，商誉多少？",
   "options": [
    "36万元",
    "24万元",
    "30万元"
   ],
   "answer": 2,
   "explain": "(120)-90 ≈ 30 万元",
   "caseId": "main"
  },
  {
   "id": "U36-NUM-01",
   "kp": "FSA-11",
   "type": "num",
   "lesson": "U36-L03",
   "stem": "全资收购支付145万元，可辨认资产公允价值160万元，负债70万元，无其他项目，商誉多少？ 输入数值，保留两位小数。",
   "answer": 55.0,
   "tol": 0.00501,
   "unit": "万元",
   "explain": "(145)-90 ≈ 55 万元",
   "diff": 2
  },
  {
   "id": "U36-CS-03",
   "type": "mc",
   "lesson": "U36-L09",
   "kp": "FSA-13",
   "diff": 2,
   "stem": "海外收入200万美元，适用折算汇率每美元7元，折算收入多少万元人民币？",
   "options": [
    "1960万元",
    "1400万元",
    "1680万元"
   ],
   "answer": 1,
   "explain": "200 × (7) ≈ 1400 万元",
   "caseId": "main"
  },
  {
   "id": "U36-NUM-02",
   "kp": "FSA-13",
   "type": "num",
   "lesson": "U36-L09",
   "stem": "海外收入200万美元，适用折算汇率每美元6.8元，折算收入多少万元人民币？ 输入数值，保留两位小数。",
   "answer": 1360.0,
   "tol": 0.00501,
   "unit": "万元",
   "explain": "200 × (6.8) ≈ 1360 万元",
   "diff": 2
  },
  {
   "id": "U36-OPEN-01",
   "type": "open",
   "kp": "FSA-13",
   "lesson": "U36-L10",
   "diff": 3,
   "stem": "收购海外子公司后营收跳升，原有股东却担心商誉、期权稀释和汇率。怎样把三类影响分开？请用两条证据回应「新增收入全部记作内生增长」，并指出还需要哪些数据。",
   "reference": "先重建合并范围，再计算稀释和固定汇率增长。<br>集团原收入1000万元。新并购海外子公司的全年本币收入100万单位，年中取得控制，收入均匀发生，下半年平均汇率7。<br>假定没有内部交易，只把控制后50万单位折算为350万元。合并收入增长35%，原业务实际零增长。<br>若取得80%股权，合并销售仍列350万元，不能再乘80%。股东归属在利润和权益层次另行区分。<br>补做固定汇率口径，单列收购商誉、股份支付费用和潜在新增股份。现金未流出不表示现有股东没有成本。<br>可交付成果：股权激励稀释与 SBC 调整后利润计算"
  }
 ],
 "cards": [
  {
   "id": "U36-C-01",
   "lesson": "U36-L01",
   "front": "有重大影响但不控制时，不能把对方全部销售额并入。<br>这里最相关的概念是什么？",
   "back": "<b>权益法</b> · equity method /ˈɛkwəti ˈmɛθəd/<br>投资账面价值按享有的被投资方损益等调整，收到分红通常冲减投资账面额。"
  },
  {
   "id": "U36-C-02",
   "lesson": "U36-L02",
   "front": "持股比例只是线索，还应核对表决安排与实质性权利。<br>这里最相关的概念是什么？",
   "back": "<b>控制</b> · control /kənˈtɹoʊl/<br>对相关活动拥有权力、享有可变回报且能运用权力影响回报的能力。"
  },
  {
   "id": "U36-C-03",
   "lesson": "U36-L03",
   "front": "全资收购花120、可辨认净资产90时差额30，需要检验协同能否兑现。<br>这里最相关的概念是什么？",
   "back": "<b>商誉</b> · goodwill /ˌɡʊdˈwɪl/<br>企业合并时对价等超过可辨认净资产公允价值份额的剩余部分。"
  },
  {
   "id": "U36-C-04",
   "lesson": "U36-L04",
   "front": "控制一家持股八成的公司时通常合并全部收入，再单独列出其余股东应占损益。<br>这里最相关的概念是什么？",
   "back": "<b>非控制性权益</b> · noncontrolling interest /ˌnɑnkənˈtɹoʊlɪŋ ˈɪntɹəst/<br>子公司净资产中不归属于母公司的部分。"
  },
  {
   "id": "U36-C-05",
   "lesson": "U36-L05",
   "front": "权益结算奖励即便没有当期现金流出，也要考虑服务成本和潜在稀释。<br>这里最相关的概念是什么？",
   "back": "<b>股份支付</b> · share based payment /ˈʃɛɹ ˈbeɪst ˈpeɪmənt/<br>用股份或与股价挂钩的安排换取员工等提供的服务。"
  },
  {
   "id": "U36-C-06",
   "lesson": "U36-L06",
   "front": "若奖励要求持续服务三年，不能仅看最终发股年份判断全部服务成本。<br>这里最相关的概念是什么？",
   "back": "<b>等待期</b> · vesting period /ˈvɛstɪŋ ˈpɪɹiəd/<br>员工满足取得奖励权利所需服务等条件的期间。"
  },
  {
   "id": "U36-C-07",
   "lesson": "U36-L07",
   "front": "假设退休后领取时间更长，其他不变时预计负担会提高。<br>这里最相关的概念是什么？",
   "back": "<b>精算假设</b> · actuarial assumption /ˌækˌtʃuˈɛɹiəl əˈsəmpʃən/<br>测算长期福利义务时对寿命、薪酬增长及折现等的估计。"
  },
  {
   "id": "U36-C-08",
   "lesson": "U36-L08",
   "front": "子公司注册地点或母公司报表币种不必然决定其记账经济环境。<br>这里最相关的概念是什么？",
   "back": "<b>功能货币</b> · functional currency /ˈfəŋkʃənəl ˈkɝənsi/<br>企业主要经营环境中决定销售和成本等的货币。"
  },
  {
   "id": "U36-C-09",
   "lesson": "U36-L09",
   "front": "子公司本币销售不变，折算后集团收入仍可能因汇率变动而增长。<br>这里最相关的概念是什么？",
   "back": "<b>列报货币</b> · presentation currency /ˌpɹɛzənˈteɪʃən ˈkɝənsi/<br>财务报告向读者展示金额时使用的币种。"
  },
  {
   "id": "U36-C-10",
   "lesson": "U36-L10",
   "front": "区分期末汇率与交易日或适当平均汇率，也要与外币应收实际结算损益分开。<br>这里最相关的概念是什么？",
   "back": "<b>折算调整</b> · translation adjustment /tɹænˈsleɪʃən əˈdʒʌstmənt/<br>将境外经营报表转换成集团列报货币时产生的差额。"
  }
 ],
 "terms": [
  {
   "id": "T-U36-01",
   "kp": "FSA-11",
   "lesson": "U36-L01",
   "zh": "权益法",
   "en": "equity method",
   "ipa": "/ˈɛkwəti ˈmɛθəd/",
   "def_zh": "投资账面价值按享有的被投资方损益等调整，收到分红通常冲减投资账面额。有重大影响但不控制时，不能把对方全部销售额并入。",
   "def_en": "Accounting based on a share of investee results.",
   "ex": "The equity method recognizes a share of earnings."
  },
  {
   "id": "T-U36-02",
   "kp": "FSA-11",
   "lesson": "U36-L02",
   "zh": "控制",
   "en": "control",
   "ipa": "/kənˈtɹoʊl/",
   "def_zh": "对相关活动拥有权力、享有可变回报且能运用权力影响回报的能力。持股比例只是线索，还应核对表决安排与实质性权利。",
   "def_en": "Power to influence variable returns.",
   "ex": "Control determines the consolidation boundary."
  },
  {
   "id": "T-U36-03",
   "kp": "FSA-11",
   "lesson": "U36-L03",
   "zh": "商誉",
   "en": "goodwill",
   "ipa": "/ˌɡʊdˈwɪl/",
   "def_zh": "企业合并时对价等超过可辨认净资产公允价值份额的剩余部分。全资收购花120、可辨认净资产90时差额30，需要检验协同能否兑现。",
   "def_en": "Residual acquisition amount beyond identifiable net assets.",
   "ex": "Goodwill reflects part of the acquisition premium."
  },
  {
   "id": "T-U36-04",
   "kp": "FSA-11",
   "lesson": "U36-L04",
   "zh": "非控制性权益",
   "en": "noncontrolling interest",
   "ipa": "/ˌnɑnkənˈtɹoʊlɪŋ ˈɪntɹəst/",
   "def_zh": "子公司净资产中不归属于母公司的部分。控制一家持股八成的公司时通常合并全部收入，再单独列出其余股东应占损益。",
   "def_en": "Subsidiary equity attributable to outside owners.",
   "ex": "Noncontrolling interest belongs to outside shareholders."
  },
  {
   "id": "T-U36-05",
   "kp": "FSA-12",
   "lesson": "U36-L05",
   "zh": "股份支付",
   "en": "share based payment",
   "ipa": "/ˈʃɛɹ ˈbeɪst ˈpeɪmənt/",
   "def_zh": "用股份或与股价挂钩的安排换取员工等提供的服务。权益结算奖励即便没有当期现金流出，也要考虑服务成本和潜在稀释。",
   "def_en": "Compensation linked to equity instruments.",
   "ex": "Share based payment affects reported expenses."
  },
  {
   "id": "T-U36-06",
   "kp": "FSA-12",
   "lesson": "U36-L06",
   "zh": "等待期",
   "en": "vesting period",
   "ipa": "/ˈvɛstɪŋ ˈpɪɹiəd/",
   "def_zh": "员工满足取得奖励权利所需服务等条件的期间。若奖励要求持续服务三年，不能仅看最终发股年份判断全部服务成本。",
   "def_en": "Time required to earn award rights.",
   "ex": "The vesting period spans three years."
  },
  {
   "id": "T-U36-07",
   "kp": "FSA-12",
   "lesson": "U36-L07",
   "zh": "精算假设",
   "en": "actuarial assumption",
   "ipa": "/ˌækˌtʃuˈɛɹiəl əˈsəmpʃən/",
   "def_zh": "测算长期福利义务时对寿命、薪酬增长及折现等的估计。假设退休后领取时间更长，其他不变时预计负担会提高。",
   "def_en": "Estimate supporting long term benefit measurement.",
   "ex": "Longevity is an actuarial assumption."
  },
  {
   "id": "T-U36-08",
   "kp": "FSA-13",
   "lesson": "U36-L08",
   "zh": "功能货币",
   "en": "functional currency",
   "ipa": "/ˈfəŋkʃənəl ˈkɝənsi/",
   "def_zh": "企业主要经营环境中决定销售和成本等的货币。子公司注册地点或母公司报表币种不必然决定其记账经济环境。",
   "def_en": "Currency of the primary economic environment.",
   "ex": "Local sales influence functional currency."
  },
  {
   "id": "T-U36-09",
   "kp": "FSA-13",
   "lesson": "U36-L09",
   "zh": "列报货币",
   "en": "presentation currency",
   "ipa": "/ˌpɹɛzənˈteɪʃən ˈkɝənsi/",
   "def_zh": "财务报告向读者展示金额时使用的币种。子公司本币销售不变，折算后集团收入仍可能因汇率变动而增长。",
   "def_en": "Currency used to present reports.",
   "ex": "The group chose a common presentation currency."
  },
  {
   "id": "T-U36-10",
   "kp": "FSA-13",
   "lesson": "U36-L10",
   "zh": "折算调整",
   "en": "translation adjustment",
   "ipa": "/tɹænˈsleɪʃən əˈdʒʌstmənt/",
   "def_zh": "将境外经营报表转换成集团列报货币时产生的差额。区分期末汇率与交易日或适当平均汇率，也要与外币应收实际结算损益分开。",
   "def_en": "Difference arising from conversion of foreign statements.",
   "ex": "A translation adjustment need not generate cash."
  }
 ],
 "cases": {
  "main": "收购海外子公司后营收跳升，原有股东却担心商誉、期权稀释和汇率。怎样把三类影响分开？<br>以下为教学模拟，按各题独立给定的数据作答。"
 },
 "summary": "<h1>合并报表、股权激励与外币折算</h1><p>收购海外子公司后营收跳升，原有股东却担心商誉、期权稀释和汇率。怎样把三类影响分开？</p><div class=\"tip\">先重建合并范围，再计算稀释和固定汇率增长。</div><p><b>权益法</b>　投资账面价值按享有的被投资方损益等调整，收到分红通常冲减投资账面额。</p><p><b>控制</b>　对相关活动拥有权力、享有可变回报且能运用权力影响回报的能力。</p><p><b>商誉</b>　企业合并时对价等超过可辨认净资产公允价值份额的剩余部分。</p><p><b>非控制性权益</b>　子公司净资产中不归属于母公司的部分。</p><p><b>股份支付</b>　用股份或与股价挂钩的安排换取员工等提供的服务。</p><p><b>等待期</b>　员工满足取得奖励权利所需服务等条件的期间。</p><p><b>精算假设</b>　测算长期福利义务时对寿命、薪酬增长及折现等的估计。</p><p><b>功能货币</b>　企业主要经营环境中决定销售和成本等的货币。</p><p><b>列报货币</b>　财务报告向读者展示金额时使用的币种。</p><p><b>折算调整</b>　将境外经营报表转换成集团列报货币时产生的差额。</p><p>全资收购支付120万元，可辨认资产公允价值160万元，负债70万元，无其他项目，商誉多少？</p><div class=\"formula\">(120)-90 ≈ 30 万元</div><p>海外收入200万美元，适用折算汇率每美元7元，折算收入多少万元人民币？</p><div class=\"formula\">200 × (7) ≈ 1400 万元</div><h3>案例复盘 · 教学模拟</h3><p>集团原收入1000万元。新并购海外子公司的全年本币收入100万单位，年中取得控制，收入均匀发生，下半年平均汇率7。</p><p>假定没有内部交易，只把控制后50万单位折算为350万元。合并收入增长35%，原业务实际零增长。</p><p>若取得80%股权，合并销售仍列350万元，不能再乘80%。股东归属在利润和权益层次另行区分。</p><p>补做固定汇率口径，单列收购商誉、股份支付费用和潜在新增股份。现金未流出不表示现有股东没有成本。</p>",
 "weekend": {
  "minutes": 90,
  "html": "<h3>股权激励稀释与 SBC 调整后利润计算</h3><p>先用以下模拟数据做两个独立的单元测试，再接入真实材料。公式中 x 代表题目变化的参数，** 表示乘方。</p><p>全资收购支付120万元，可辨认资产公允价值160万元，负债70万元，无其他项目，商誉多少？</p><pre>x-90</pre><p>(120)-90 ≈ 30 万元</p><details><summary>全资收购支付145万元，可辨认资产公允价值160万元，负债70万元，无其他项目，商誉多少？</summary>(145)-90 ≈ 55 万元</details><p>海外收入200万美元，适用折算汇率每美元7元，折算收入多少万元人民币？</p><pre>200*x</pre><p>200 × (7) ≈ 1400 万元</p><details><summary>海外收入200万美元，适用折算汇率每美元6.8元，折算收入多少万元人民币？</summary>200 × (6.8) ≈ 1360 万元</details><h3>研究记录</h3><p>收购海外子公司后营收跳升，原有股东却担心商誉、期权稀释和汇率。怎样把三类影响分开？</p><p>列出原始数据、观察日期、计量单位和缺失项。改变一个假设，比较结论。将计算与解释分开保存，记录哪条证据会使你改变判断。</p>"
 },
 "sources": [
  [
   "IFRS - IFRS 3 Business Combinations",
   "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-3-business-combinations/"
  ]
 ],
 "refs": "链接供案例背景或方法延伸阅读。练习数据均为模拟，未代表实际成交或投资建议。"
};
