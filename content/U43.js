(window.FIN = window.FIN || {units:{}}).units.U43 = {
 "id": "U43",
 "title": "私人公司估值与 ESG 整合",
 "subtitle": "Private Company Valuation · ESG Integration",
 "tagline": "案例推演与计算练习",
 "opening": "未盈利的人工智能公司拿到新一轮融资。能否把优先股成交价乘所有股份作为普通股的可实现价值？",
 "points": [
  "EQ-11",
  "CF-9"
 ],
 "lessons": [
  {
   "id": "U43-L01",
   "title": "非上市公司",
   "minutes": 4,
   "html": "<div class=\"def\"><b>private company</b><br>A private company has limited price discovery.</div><div class=\"hook\"><p>未盈利的人工智能公司拿到新一轮融资。能否把优先股成交价乘所有股份作为普通股的可实现价值？</p></div><p>股份没有在公开交易所持续交易的企业。</p><p>估值往往缺乏可观察价格，需要独立核实经营数据、股权协议与最近融资条款。</p><div class=\"muted small\">所属知识点 · 私人公司估值</div>",
   "checks": [
    "U43-CP-01"
   ]
  },
  {
   "id": "U43-L02",
   "title": "正常化调整",
   "minutes": 4,
   "html": "<div class=\"def\"><b>normalization</b><br>Normalization adjusts unusual compensation.</div><p>把账面数字修正到独立经营和可持续水平。</p><p>创始人长期领取低于市场的工资时，应补计同等岗位的替代薪酬再比较盈利。</p><h3>模拟案例 · 阅读数据</h3><p>新投资人投入200万元取得20%股份，附一倍非参与型清算优先权，退出时可在优先取回投入和按比例分享之间二选一。</p><details class=\"card\"><summary>回忆上一节 · 非上市公司</summary><p>股份没有在公开交易所持续交易的企业。估值往往缺乏可观察价格，需要独立核实经营数据、股权协议与最近融资条款。</p></details><div class=\"muted small\">所属知识点 · 私人公司估值</div>",
   "checks": [
    "U43-CP-02"
   ]
  },
  {
   "id": "U43-L03",
   "title": "控制权溢价",
   "minutes": 4,
   "html": "<div class=\"def\"><b>control premium</b><br>A control premium reflects decision rights.</div><p>为取得改变经营和资本配置的能力，相对无控制权股份多支付的价值。</p><p>若基础预测已纳入换管理层收益，再加同一溢价会重复。</p><h3>想一想</h3><p>市场法如何校正创始人薪酬？</p><details class=\"card\"><summary>对照推理过程</summary><p>报表利润300万元，创始人领取20万元，而同等岗位市场成本80万元。忽略税费后，正常化利润为240万元。</p></details><details class=\"card\"><summary>回忆上一节 · 正常化调整</summary><p>把账面数字修正到独立经营和可持续水平。创始人长期领取低于市场的工资时，应补计同等岗位的替代薪酬再比较盈利。</p></details><div class=\"muted small\">所属知识点 · 私人公司估值</div>",
   "checks": [
    "U43-CP-03"
   ]
  },
  {
   "id": "U43-L04",
   "title": "缺乏流通性折价",
   "minutes": 5,
   "html": "<div class=\"def\"><b>marketability discount</b><br>Transfer limits increased the marketability discount.</div><p>为反映难以快速按合理价格出售而对可比流通价值作出的调整。</p><p>退出期限、转让限制和潜在买家数量都会影响幅度。</p><h3>动手算 · 教学模拟</h3><p>可流通参照价值1000万元，假设流通性折价15%，调整后价值多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">1000 × (1-(15) ÷ 100) ≈ 850 万元</div></details><div class=\"muted small\">所属知识点 · 私人公司估值</div>",
   "checks": [
    "U43-CP-04"
   ]
  },
  {
   "id": "U43-L05",
   "title": "清算优先权",
   "minutes": 4,
   "html": "<div class=\"def\"><b>liquidation preference</b><br>A liquidation preference changes exit proceeds.</div><p>约定退出或清算时特定股份先于普通股获得分配的安排。</p><p>低价出售企业时，普通股实际可得金额可能远低于按持股比例推算的金额。</p><h3>模拟案例 · 拆解问题</h3><details class=\"card\"><summary>回看前面的推演</summary><p>新投资人投入200万元取得20%股份，附一倍非参与型清算优先权，退出时可在优先取回投入和按比例分享之间二选一。</p></details><p>按融资比例推算投后估值1000万元。若最终仅卖500万元且无其他债务，按普通比例只能取得100万元。</p><details class=\"card\"><summary>回忆上一节 · 缺乏流通性折价</summary><p>为反映难以快速按合理价格出售而对可比流通价值作出的调整。退出期限、转让限制和潜在买家数量都会影响幅度。</p></details><div class=\"muted small\">所属知识点 · 私人公司估值</div>",
   "checks": [
    "U43-CP-05"
   ]
  },
  {
   "id": "U43-L06",
   "title": "收入倍数",
   "minutes": 4,
   "html": "<div class=\"def\"><b>revenue multiple</b><br>Retention affects the revenue multiple.</div><p>使用企业价值或权益价值与收入之比进行比较，必须注明分子。</p><p>订阅收入增长相近但续费率和算力成本差距大时，不能简单套用同一水平。</p><h3>想一想</h3><p>控制权溢价和缺乏控制折价互为相同百分数吗？</p><details class=\"card\"><summary>对照推理过程</summary><p>若少数股份价值100，控制价值125，溢价为25%。反向从125回到100，折价为20%，分母不同。</p></details><details class=\"card\"><summary>回忆上一节 · 清算优先权</summary><p>约定退出或清算时特定股份先于普通股获得分配的安排。低价出售企业时，普通股实际可得金额可能远低于按持股比例推算的金额。</p></details><div class=\"muted small\">所属知识点 · 私人公司估值</div>",
   "checks": [
    "U43-CP-06"
   ]
  },
  {
   "id": "U43-L07",
   "title": "现金可维持期限",
   "minutes": 5,
   "html": "<div class=\"def\"><b>cash runway</b><br>New hiring shortened the cash runway.</div><p>可动用现金按当前净消耗速度能支持的经营时间。</p><p>账上1200万元、每月净流出100万元时约可维持一年，扩张会缩短时间。</p><h3>模拟案例 · 验证假设</h3><details class=\"card\"><summary>回看前面的推演</summary><p>新投资人投入200万元取得20%股份，附一倍非参与型清算优先权，退出时可在优先取回投入和按比例分享之间二选一。</p><p>按融资比例推算投后估值1000万元。若最终仅卖500万元且无其他债务，按普通比例只能取得100万元。</p></details><p>投资人选择先取200万元，其他股东余300万元。若最终卖2000万元，则按比例分得400万元更有利。</p><h3>动手算 · 教学模拟</h3><p>可用现金1800万元，每月净消耗150万元且保持不变，现金可维持多少个月？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">1800 ÷ (150) ≈ 12 月</div></details><div class=\"muted small\">所属知识点 · 私人公司估值</div>",
   "checks": [
    "U43-CP-07"
   ]
  },
  {
   "id": "U43-L08",
   "title": "实质性议题",
   "minutes": 4,
   "html": "<div class=\"def\"><b>material issue</b><br>Power availability became a material issue.</div><p>足以改变经营、风险或价值的重要可持续因素。</p><p>数据中心的用电约束可能直接影响可用产能，应映射到收入上限或单位成本。</p><h3>想一想</h3><p>如何把环境风险放进现金流？</p><details class=\"card\"><summary>对照推理过程</summary><p>假设每年用电1000万度，每度新增成本0.05元，税前成本增加50万元。再考虑可转嫁比例和节能投资，避免同一影响在折现率中重复扣除。</p></details><details class=\"card\"><summary>回忆上一节 · 现金可维持期限</summary><p>可动用现金按当前净消耗速度能支持的经营时间。账上1200万元、每月净流出100万元时约可维持一年，扩张会缩短时间。</p></details><div class=\"muted small\">所属知识点 · ESG 整合实务</div>",
   "checks": [
    "U43-CP-08"
   ]
  },
  {
   "id": "U43-L09",
   "title": "评级分歧",
   "minutes": 4,
   "html": "<div class=\"def\"><b>rating divergence</b><br>Different weights caused rating divergence.</div><p>不同评价机构因范围、权重和原始数据不同而给出不一致结论。</p><p>比较环境评分时要先查是否覆盖供应链排放与数据缺口。</p><details class=\"card\"><summary>回忆上一节 · 实质性议题</summary><p>足以改变经营、风险或价值的重要可持续因素。数据中心的用电约束可能直接影响可用产能，应映射到收入上限或单位成本。</p></details><div class=\"muted small\">所属知识点 · ESG 整合实务</div>",
   "checks": [
    "U43-CP-09"
   ]
  },
  {
   "id": "U43-L10",
   "title": "转型风险",
   "minutes": 5,
   "html": "<div class=\"def\"><b>transition risk</b><br>Energy efficiency can reduce transition risk.</div><p>技术、需求或政策变化使原有资产盈利能力下降的可能性。</p><p>把更高能耗成本直接计入现金流后，不应无依据重复提高折现率。</p><h3>模拟案例 · 形成判断</h3><details class=\"card\"><summary>回看前面的推演</summary><p>新投资人投入200万元取得20%股份，附一倍非参与型清算优先权，退出时可在优先取回投入和按比例分享之间二选一。</p><p>按融资比例推算投后估值1000万元。若最终仅卖500万元且无其他债务，按普通比例只能取得100万元。</p><p>投资人选择先取200万元，其他股东余300万元。若最终卖2000万元，则按比例分得400万元更有利。</p></details><p>把不同退出价格下的分配分别画出来。再检验续费率、算力成本和现金消耗，避免把最新融资估值直接等同于可兑现财富。</p><h3>回到开场问题</h3><p>未盈利的人工智能公司拿到新一轮融资。能否把优先股成交价乘所有股份作为普通股的可实现价值？</p><div class=\"tip\">拆开清算权、流动性和不同退出情景。</div><p>复盘时排除两种误读：① 所有股份的权利完全相同；② 融资估值等于随时能变现的金额。用本节笔记记录你的判断依据。</p><div class=\"muted small\">所属知识点 · ESG 整合实务</div>",
   "checks": [
    "U43-CP-10"
   ]
  }
 ],
 "questions": [
  {
   "id": "U43-CP-01",
   "type": "mc",
   "lesson": "U43-L01",
   "kp": "EQ-11",
   "diff": 1,
   "stem": "哪一项最能解释 private company（非上市公司）？",
   "options": [
    "足以改变经营、风险或价值的重要可持续因素",
    "股份没有在公开交易所持续交易的企业",
    "可动用现金按当前净消耗速度能支持的经营时间"
   ],
   "answer": 1,
   "explain": "股份没有在公开交易所持续交易的企业。估值往往缺乏可观察价格，需要独立核实经营数据、股权协议与最近融资条款。",
   "check": true
  },
  {
   "id": "U43-CP-02",
   "type": "mc",
   "lesson": "U43-L02",
   "kp": "EQ-11",
   "diff": 1,
   "stem": "哪一项最能解释 normalization（正常化调整）？",
   "options": [
    "为取得改变经营和资本配置的能力，相对无控制权股份多支付的价值",
    "股份没有在公开交易所持续交易的企业",
    "把账面数字修正到独立经营和可持续水平"
   ],
   "answer": 2,
   "explain": "把账面数字修正到独立经营和可持续水平。创始人长期领取低于市场的工资时，应补计同等岗位的替代薪酬再比较盈利。",
   "check": true
  },
  {
   "id": "U43-CP-03",
   "type": "mc",
   "lesson": "U43-L03",
   "kp": "EQ-11",
   "diff": 1,
   "stem": "哪一项最能解释 control premium（控制权溢价）？",
   "options": [
    "把账面数字修正到独立经营和可持续水平",
    "为反映难以快速按合理价格出售而对可比流通价值作出的调整",
    "为取得改变经营和资本配置的能力，相对无控制权股份多支付的价值"
   ],
   "answer": 2,
   "explain": "为取得改变经营和资本配置的能力，相对无控制权股份多支付的价值。若基础预测已纳入换管理层收益，再加同一溢价会重复。",
   "check": true
  },
  {
   "id": "U43-CP-04",
   "type": "mc",
   "lesson": "U43-L04",
   "kp": "EQ-11",
   "diff": 1,
   "stem": "哪一项最能解释 marketability discount（缺乏流通性折价）？",
   "options": [
    "为反映难以快速按合理价格出售而对可比流通价值作出的调整",
    "为取得改变经营和资本配置的能力，相对无控制权股份多支付的价值",
    "足以改变经营、风险或价值的重要可持续因素"
   ],
   "answer": 0,
   "explain": "为反映难以快速按合理价格出售而对可比流通价值作出的调整。退出期限、转让限制和潜在买家数量都会影响幅度。",
   "check": true
  },
  {
   "id": "U43-CP-05",
   "type": "mc",
   "lesson": "U43-L05",
   "kp": "EQ-11",
   "diff": 1,
   "stem": "哪一项最能解释 liquidation preference（清算优先权）？",
   "options": [
    "为取得改变经营和资本配置的能力，相对无控制权股份多支付的价值",
    "足以改变经营、风险或价值的重要可持续因素",
    "约定退出或清算时特定股份先于普通股获得分配的安排"
   ],
   "answer": 2,
   "explain": "约定退出或清算时特定股份先于普通股获得分配的安排。低价出售企业时，普通股实际可得金额可能远低于按持股比例推算的金额。",
   "check": true
  },
  {
   "id": "U43-CP-06",
   "type": "mc",
   "lesson": "U43-L06",
   "kp": "EQ-11",
   "diff": 1,
   "stem": "哪一项最能解释 revenue multiple（收入倍数）？",
   "options": [
    "股份没有在公开交易所持续交易的企业",
    "为取得改变经营和资本配置的能力，相对无控制权股份多支付的价值",
    "使用企业价值或权益价值与收入之比进行比较，必须注明分子"
   ],
   "answer": 2,
   "explain": "使用企业价值或权益价值与收入之比进行比较，必须注明分子。订阅收入增长相近但续费率和算力成本差距大时，不能简单套用同一水平。",
   "check": true
  },
  {
   "id": "U43-CP-07",
   "type": "mc",
   "lesson": "U43-L07",
   "kp": "EQ-11",
   "diff": 1,
   "stem": "哪一项最能解释 cash runway（现金可维持期限）？",
   "options": [
    "约定退出或清算时特定股份先于普通股获得分配的安排",
    "技术、需求或政策变化使原有资产盈利能力下降的可能性",
    "可动用现金按当前净消耗速度能支持的经营时间"
   ],
   "answer": 2,
   "explain": "可动用现金按当前净消耗速度能支持的经营时间。账上1200万元、每月净流出100万元时约可维持一年，扩张会缩短时间。",
   "check": true
  },
  {
   "id": "U43-CP-08",
   "type": "mc",
   "lesson": "U43-L08",
   "kp": "CF-9",
   "diff": 1,
   "stem": "哪一项最能解释 material issue（实质性议题）？",
   "options": [
    "足以改变经营、风险或价值的重要可持续因素",
    "股份没有在公开交易所持续交易的企业",
    "把账面数字修正到独立经营和可持续水平"
   ],
   "answer": 0,
   "explain": "足以改变经营、风险或价值的重要可持续因素。数据中心的用电约束可能直接影响可用产能，应映射到收入上限或单位成本。",
   "check": true
  },
  {
   "id": "U43-CP-09",
   "type": "mc",
   "lesson": "U43-L09",
   "kp": "CF-9",
   "diff": 1,
   "stem": "哪一项最能解释 rating divergence（评级分歧）？",
   "options": [
    "不同评价机构因范围、权重和原始数据不同而给出不一致结论",
    "使用企业价值或权益价值与收入之比进行比较，必须注明分子",
    "技术、需求或政策变化使原有资产盈利能力下降的可能性"
   ],
   "answer": 0,
   "explain": "不同评价机构因范围、权重和原始数据不同而给出不一致结论。比较环境评分时要先查是否覆盖供应链排放与数据缺口。",
   "check": true
  },
  {
   "id": "U43-CP-10",
   "type": "mc",
   "lesson": "U43-L10",
   "kp": "CF-9",
   "diff": 1,
   "stem": "哪一项最能解释 transition risk（转型风险）？",
   "options": [
    "不同评价机构因范围、权重和原始数据不同而给出不一致结论",
    "为取得改变经营和资本配置的能力，相对无控制权股份多支付的价值",
    "技术、需求或政策变化使原有资产盈利能力下降的可能性"
   ],
   "answer": 2,
   "explain": "技术、需求或政策变化使原有资产盈利能力下降的可能性。把更高能耗成本直接计入现金流后，不应无依据重复提高折现率。",
   "check": true
  },
  {
   "id": "U43-MC-01",
   "type": "mc",
   "lesson": "U43-L01",
   "kp": "EQ-11",
   "diff": 2,
   "stem": "估值往往缺乏可观察价格，需要独立核实经营数据、股权协议与最近融资条款。<br>这段话对应哪个概念？",
   "options": [
    "收入倍数",
    "非上市公司",
    "正常化调整"
   ],
   "answer": 1,
   "explain": "<b>非上市公司</b>。估值往往缺乏可观察价格，需要独立核实经营数据、股权协议与最近融资条款。<br>非上市公司：股份没有在公开交易所持续交易的企业。<br>正常化调整：把账面数字修正到独立经营和可持续水平。<br>收入倍数：使用企业价值或权益价值与收入之比进行比较，必须注明分子。"
  },
  {
   "id": "U43-MC-02",
   "type": "mc",
   "lesson": "U43-L02",
   "kp": "EQ-11",
   "diff": 2,
   "stem": "创始人长期领取低于市场的工资时，应补计同等岗位的替代薪酬再比较盈利。<br>这段话对应哪个概念？",
   "options": [
    "转型风险",
    "控制权溢价",
    "正常化调整"
   ],
   "answer": 2,
   "explain": "<b>正常化调整</b>。创始人长期领取低于市场的工资时，应补计同等岗位的替代薪酬再比较盈利。<br>正常化调整：把账面数字修正到独立经营和可持续水平。<br>控制权溢价：为取得改变经营和资本配置的能力，相对无控制权股份多支付的价值。<br>转型风险：技术、需求或政策变化使原有资产盈利能力下降的可能性。"
  },
  {
   "id": "U43-MC-03",
   "type": "mc",
   "lesson": "U43-L03",
   "kp": "EQ-11",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>A control premium reflects decision rights.</i><br>其中的核心术语指什么？",
   "options": [
    "控制权溢价",
    "实质性议题",
    "现金可维持期限"
   ],
   "answer": 0,
   "explain": "<b>控制权溢价</b>。若基础预测已纳入换管理层收益，再加同一溢价会重复。<br>控制权溢价：为取得改变经营和资本配置的能力，相对无控制权股份多支付的价值。<br>现金可维持期限：可动用现金按当前净消耗速度能支持的经营时间。<br>实质性议题：足以改变经营、风险或价值的重要可持续因素。"
  },
  {
   "id": "U43-MC-04",
   "type": "mc",
   "lesson": "U43-L04",
   "kp": "EQ-11",
   "diff": 2,
   "stem": "退出期限、转让限制和潜在买家数量都会影响幅度。<br>这段话对应哪个概念？",
   "options": [
    "正常化调整",
    "实质性议题",
    "缺乏流通性折价"
   ],
   "answer": 2,
   "explain": "<b>缺乏流通性折价</b>。退出期限、转让限制和潜在买家数量都会影响幅度。<br>正常化调整：把账面数字修正到独立经营和可持续水平。<br>缺乏流通性折价：为反映难以快速按合理价格出售而对可比流通价值作出的调整。<br>实质性议题：足以改变经营、风险或价值的重要可持续因素。"
  },
  {
   "id": "U43-MC-05",
   "type": "mc",
   "lesson": "U43-L05",
   "kp": "EQ-11",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Priority claim on qualifying exit proceeds.",
   "options": [
    "liquidation preference",
    "normalization",
    "control premium"
   ],
   "answer": 0,
   "explain": "<b>清算优先权</b>。低价出售企业时，普通股实际可得金额可能远低于按持股比例推算的金额。<br>正常化调整：把账面数字修正到独立经营和可持续水平。<br>控制权溢价：为取得改变经营和资本配置的能力，相对无控制权股份多支付的价值。<br>清算优先权：约定退出或清算时特定股份先于普通股获得分配的安排。"
  },
  {
   "id": "U43-MC-06",
   "type": "mc",
   "lesson": "U43-L06",
   "kp": "EQ-11",
   "diff": 2,
   "stem": "订阅收入增长相近但续费率和算力成本差距大时，不能简单套用同一水平。<br>这段话对应哪个概念？",
   "options": [
    "实质性议题",
    "正常化调整",
    "收入倍数"
   ],
   "answer": 2,
   "explain": "<b>收入倍数</b>。订阅收入增长相近但续费率和算力成本差距大时，不能简单套用同一水平。<br>正常化调整：把账面数字修正到独立经营和可持续水平。<br>收入倍数：使用企业价值或权益价值与收入之比进行比较，必须注明分子。<br>实质性议题：足以改变经营、风险或价值的重要可持续因素。"
  },
  {
   "id": "U43-MC-07",
   "type": "mc",
   "lesson": "U43-L07",
   "kp": "EQ-11",
   "diff": 2,
   "stem": "账上1200万元、每月净流出100万元时约可维持一年，扩张会缩短时间。<br>这段话对应哪个概念？",
   "options": [
    "控制权溢价",
    "现金可维持期限",
    "非上市公司"
   ],
   "answer": 1,
   "explain": "<b>现金可维持期限</b>。账上1200万元、每月净流出100万元时约可维持一年，扩张会缩短时间。<br>非上市公司：股份没有在公开交易所持续交易的企业。<br>控制权溢价：为取得改变经营和资本配置的能力，相对无控制权股份多支付的价值。<br>现金可维持期限：可动用现金按当前净消耗速度能支持的经营时间。"
  },
  {
   "id": "U43-MC-08",
   "type": "mc",
   "lesson": "U43-L08",
   "kp": "CF-9",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>Power availability became a material issue.</i><br>其中的核心术语指什么？",
   "options": [
    "实质性议题",
    "非上市公司",
    "控制权溢价"
   ],
   "answer": 0,
   "explain": "<b>实质性议题</b>。数据中心的用电约束可能直接影响可用产能，应映射到收入上限或单位成本。<br>非上市公司：股份没有在公开交易所持续交易的企业。<br>控制权溢价：为取得改变经营和资本配置的能力，相对无控制权股份多支付的价值。<br>实质性议题：足以改变经营、风险或价值的重要可持续因素。"
  },
  {
   "id": "U43-MC-09",
   "type": "mc",
   "lesson": "U43-L09",
   "kp": "CF-9",
   "diff": 2,
   "stem": "比较环境评分时要先查是否覆盖供应链排放与数据缺口。<br>这段话对应哪个概念？",
   "options": [
    "实质性议题",
    "评级分歧",
    "转型风险"
   ],
   "answer": 1,
   "explain": "<b>评级分歧</b>。比较环境评分时要先查是否覆盖供应链排放与数据缺口。<br>实质性议题：足以改变经营、风险或价值的重要可持续因素。<br>评级分歧：不同评价机构因范围、权重和原始数据不同而给出不一致结论。<br>转型风险：技术、需求或政策变化使原有资产盈利能力下降的可能性。"
  },
  {
   "id": "U43-MC-10",
   "type": "mc",
   "lesson": "U43-L10",
   "kp": "CF-9",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Exposure to economic or technological transition.",
   "options": [
    "revenue multiple",
    "transition risk",
    "cash runway"
   ],
   "answer": 1,
   "explain": "<b>转型风险</b>。把更高能耗成本直接计入现金流后，不应无依据重复提高折现率。<br>收入倍数：使用企业价值或权益价值与收入之比进行比较，必须注明分子。<br>现金可维持期限：可动用现金按当前净消耗速度能支持的经营时间。<br>转型风险：技术、需求或政策变化使原有资产盈利能力下降的可能性。"
  },
  {
   "id": "U43-CS-01",
   "type": "mc",
   "lesson": "U43-L10",
   "kp": "CF-9",
   "diff": 3,
   "stem": "对本案例「私人公司估值与 ESG 整合」，最合理的判断是什么？",
   "options": [
    "所有股份的权利完全相同",
    "融资估值等于随时能变现的金额",
    "拆开清算权、流动性和不同退出情景"
   ],
   "answer": 2,
   "explain": "拆开清算权、流动性和不同退出情景。股份没有在公开交易所持续交易的企业。估值往往缺乏可观察价格，需要独立核实经营数据、股权协议与最近融资条款。",
   "caseId": "main"
  },
  {
   "id": "U43-CS-02",
   "type": "mc",
   "lesson": "U43-L07",
   "kp": "EQ-11",
   "diff": 2,
   "stem": "可用现金1800万元，每月净消耗150万元且保持不变，现金可维持多少个月？",
   "options": [
    "7.2月",
    "12月",
    "9.6月"
   ],
   "answer": 1,
   "explain": "1800 ÷ (150) ≈ 12 月",
   "caseId": "main"
  },
  {
   "id": "U43-NUM-01",
   "kp": "EQ-11",
   "type": "num",
   "lesson": "U43-L07",
   "stem": "可用现金1800万元，每月净消耗200万元且保持不变，现金可维持多少个月？ 输入数值，保留两位小数。",
   "answer": 9.0,
   "tol": 0.00501,
   "unit": "月",
   "explain": "1800 ÷ (200) ≈ 9 月",
   "diff": 2
  },
  {
   "id": "U43-CS-03",
   "type": "mc",
   "lesson": "U43-L04",
   "kp": "EQ-11",
   "diff": 2,
   "stem": "可流通参照价值1000万元，假设流通性折价15%，调整后价值多少？",
   "options": [
    "850万元",
    "680万元",
    "510万元"
   ],
   "answer": 0,
   "explain": "1000 × (1-(15) ÷ 100) ≈ 850 万元",
   "caseId": "main"
  },
  {
   "id": "U43-NUM-02",
   "kp": "EQ-11",
   "type": "num",
   "lesson": "U43-L04",
   "stem": "可流通参照价值1000万元，假设流通性折价25%，调整后价值多少？ 输入数值，保留两位小数。",
   "answer": 750.0,
   "tol": 0.00501,
   "unit": "万元",
   "explain": "1000 × (1-(25) ÷ 100) ≈ 750 万元",
   "diff": 2
  },
  {
   "id": "U43-OPEN-01",
   "type": "open",
   "kp": "CF-9",
   "lesson": "U43-L10",
   "diff": 3,
   "stem": "未盈利的人工智能公司拿到新一轮融资。能否把优先股成交价乘所有股份作为普通股的可实现价值？请用两条证据回应「所有股份的权利完全相同」，并指出还需要哪些数据。",
   "reference": "拆开清算权、流动性和不同退出情景。<br>新投资人投入200万元取得20%股份，附一倍非参与型清算优先权，退出时可在优先取回投入和按比例分享之间二选一。<br>按融资比例推算投后估值1000万元。若最终仅卖500万元且无其他债务，按普通比例只能取得100万元。<br>投资人选择先取200万元，其他股东余300万元。若最终卖2000万元，则按比例分得400万元更有利。<br>把不同退出价格下的分配分别画出来。再检验续费率、算力成本和现金消耗，避免把最新融资估值直接等同于可兑现财富。<br>可交付成果：私人公司估值折价计算；ESG 评分分歧对比"
  }
 ],
 "cards": [
  {
   "id": "U43-C-01",
   "lesson": "U43-L01",
   "front": "估值往往缺乏可观察价格，需要独立核实经营数据、股权协议与最近融资条款。<br>这里最相关的概念是什么？",
   "back": "<b>非上市公司</b> · private company /ˈpɹaɪvət ˈkʌmpəni/<br>股份没有在公开交易所持续交易的企业。"
  },
  {
   "id": "U43-C-02",
   "lesson": "U43-L02",
   "front": "创始人长期领取低于市场的工资时，应补计同等岗位的替代薪酬再比较盈利。<br>这里最相关的概念是什么？",
   "back": "<b>正常化调整</b> · normalization /ˌnɔɹməlɪˈzeɪʃən/<br>把账面数字修正到独立经营和可持续水平。"
  },
  {
   "id": "U43-C-03",
   "lesson": "U43-L03",
   "front": "若基础预测已纳入换管理层收益，再加同一溢价会重复。<br>这里最相关的概念是什么？",
   "back": "<b>控制权溢价</b> · control premium /kənˈtɹoʊl ˈpɹimiəm/<br>为取得改变经营和资本配置的能力，相对无控制权股份多支付的价值。"
  },
  {
   "id": "U43-C-04",
   "lesson": "U43-L04",
   "front": "退出期限、转让限制和潜在买家数量都会影响幅度。<br>这里最相关的概念是什么？",
   "back": "<b>缺乏流通性折价</b> · marketability discount /ˌmɑɹkɪtəˈbɪlɪti ˈdɪskaʊnt/<br>为反映难以快速按合理价格出售而对可比流通价值作出的调整。"
  },
  {
   "id": "U43-C-05",
   "lesson": "U43-L05",
   "front": "低价出售企业时，普通股实际可得金额可能远低于按持股比例推算的金额。<br>这里最相关的概念是什么？",
   "back": "<b>清算优先权</b> · liquidation preference /ˌlɪkwɪˈdeɪʃən ˈpɹɛfɝəns/<br>约定退出或清算时特定股份先于普通股获得分配的安排。"
  },
  {
   "id": "U43-C-06",
   "lesson": "U43-L06",
   "front": "订阅收入增长相近但续费率和算力成本差距大时，不能简单套用同一水平。<br>这里最相关的概念是什么？",
   "back": "<b>收入倍数</b> · revenue multiple /ˈɹɛvəˌnu ˈmʌltəpəl/<br>使用企业价值或权益价值与收入之比进行比较，必须注明分子。"
  },
  {
   "id": "U43-C-07",
   "lesson": "U43-L07",
   "front": "账上1200万元、每月净流出100万元时约可维持一年，扩张会缩短时间。<br>这里最相关的概念是什么？",
   "back": "<b>现金可维持期限</b> · cash runway /ˈkæʃ ˈɹənˌweɪ/<br>可动用现金按当前净消耗速度能支持的经营时间。"
  },
  {
   "id": "U43-C-08",
   "lesson": "U43-L08",
   "front": "数据中心的用电约束可能直接影响可用产能，应映射到收入上限或单位成本。<br>这里最相关的概念是什么？",
   "back": "<b>实质性议题</b> · material issue /məˈtɪɹiəl ˈɪʃu/<br>足以改变经营、风险或价值的重要可持续因素。"
  },
  {
   "id": "U43-C-09",
   "lesson": "U43-L09",
   "front": "比较环境评分时要先查是否覆盖供应链排放与数据缺口。<br>这里最相关的概念是什么？",
   "back": "<b>评级分歧</b> · rating divergence /ˈɹeɪtɪŋ daɪˈvɝdʒəns/<br>不同评价机构因范围、权重和原始数据不同而给出不一致结论。"
  },
  {
   "id": "U43-C-10",
   "lesson": "U43-L10",
   "front": "把更高能耗成本直接计入现金流后，不应无依据重复提高折现率。<br>这里最相关的概念是什么？",
   "back": "<b>转型风险</b> · transition risk /tɹænˈzɪʃən ɹɪsk/<br>技术、需求或政策变化使原有资产盈利能力下降的可能性。"
  }
 ],
 "terms": [
  {
   "id": "T-U43-01",
   "kp": "EQ-11",
   "lesson": "U43-L01",
   "zh": "非上市公司",
   "en": "private company",
   "ipa": "/ˈpɹaɪvət ˈkʌmpəni/",
   "def_zh": "股份没有在公开交易所持续交易的企业。估值往往缺乏可观察价格，需要独立核实经营数据、股权协议与最近融资条款。",
   "def_en": "Business without publicly traded equity.",
   "ex": "A private company has limited price discovery."
  },
  {
   "id": "T-U43-02",
   "kp": "EQ-11",
   "lesson": "U43-L02",
   "zh": "正常化调整",
   "en": "normalization",
   "ipa": "/ˌnɔɹməlɪˈzeɪʃən/",
   "def_zh": "把账面数字修正到独立经营和可持续水平。创始人长期领取低于市场的工资时，应补计同等岗位的替代薪酬再比较盈利。",
   "def_en": "Adjustment to sustainable independent operations.",
   "ex": "Normalization adjusts unusual compensation."
  },
  {
   "id": "T-U43-03",
   "kp": "EQ-11",
   "lesson": "U43-L03",
   "zh": "控制权溢价",
   "en": "control premium",
   "ipa": "/kənˈtɹoʊl ˈpɹimiəm/",
   "def_zh": "为取得改变经营和资本配置的能力，相对无控制权股份多支付的价值。若基础预测已纳入换管理层收益，再加同一溢价会重复。",
   "def_en": "Increment for decision making power.",
   "ex": "A control premium reflects decision rights."
  },
  {
   "id": "T-U43-04",
   "kp": "EQ-11",
   "lesson": "U43-L04",
   "zh": "缺乏流通性折价",
   "en": "marketability discount",
   "ipa": "/ˌmɑɹkɪtəˈbɪlɪti ˈdɪskaʊnt/",
   "def_zh": "为反映难以快速按合理价格出售而对可比流通价值作出的调整。退出期限、转让限制和潜在买家数量都会影响幅度。",
   "def_en": "Reduction for restrictions on resale.",
   "ex": "Transfer limits increased the marketability discount."
  },
  {
   "id": "T-U43-05",
   "kp": "EQ-11",
   "lesson": "U43-L05",
   "zh": "清算优先权",
   "en": "liquidation preference",
   "ipa": "/ˌlɪkwɪˈdeɪʃən ˈpɹɛfɝəns/",
   "def_zh": "约定退出或清算时特定股份先于普通股获得分配的安排。低价出售企业时，普通股实际可得金额可能远低于按持股比例推算的金额。",
   "def_en": "Priority claim on qualifying exit proceeds.",
   "ex": "A liquidation preference changes exit proceeds."
  },
  {
   "id": "T-U43-06",
   "kp": "EQ-11",
   "lesson": "U43-L06",
   "zh": "收入倍数",
   "en": "revenue multiple",
   "ipa": "/ˈɹɛvəˌnu ˈmʌltəpəl/",
   "def_zh": "使用企业价值或权益价值与收入之比进行比较，必须注明分子。订阅收入增长相近但续费率和算力成本差距大时，不能简单套用同一水平。",
   "def_en": "Valuation relative to sales.",
   "ex": "Retention affects the revenue multiple."
  },
  {
   "id": "T-U43-07",
   "kp": "EQ-11",
   "lesson": "U43-L07",
   "zh": "现金可维持期限",
   "en": "cash runway",
   "ipa": "/ˈkæʃ ˈɹənˌweɪ/",
   "def_zh": "可动用现金按当前净消耗速度能支持的经营时间。账上1200万元、每月净流出100万元时约可维持一年，扩张会缩短时间。",
   "def_en": "Time until available cash runs out.",
   "ex": "New hiring shortened the cash runway."
  },
  {
   "id": "T-U43-08",
   "kp": "CF-9",
   "lesson": "U43-L08",
   "zh": "实质性议题",
   "en": "material issue",
   "ipa": "/məˈtɪɹiəl ˈɪʃu/",
   "def_zh": "足以改变经营、风险或价值的重要可持续因素。数据中心的用电约束可能直接影响可用产能，应映射到收入上限或单位成本。",
   "def_en": "Sustainability factor significant to business value.",
   "ex": "Power availability became a material issue."
  },
  {
   "id": "T-U43-09",
   "kp": "CF-9",
   "lesson": "U43-L09",
   "zh": "评级分歧",
   "en": "rating divergence",
   "ipa": "/ˈɹeɪtɪŋ daɪˈvɝdʒəns/",
   "def_zh": "不同评价机构因范围、权重和原始数据不同而给出不一致结论。比较环境评分时要先查是否覆盖供应链排放与数据缺口。",
   "def_en": "Differences among agency assessments.",
   "ex": "Different weights caused rating divergence."
  },
  {
   "id": "T-U43-10",
   "kp": "CF-9",
   "lesson": "U43-L10",
   "zh": "转型风险",
   "en": "transition risk",
   "ipa": "/tɹænˈzɪʃən ɹɪsk/",
   "def_zh": "技术、需求或政策变化使原有资产盈利能力下降的可能性。把更高能耗成本直接计入现金流后，不应无依据重复提高折现率。",
   "def_en": "Exposure to economic or technological transition.",
   "ex": "Energy efficiency can reduce transition risk."
  }
 ],
 "cases": {
  "main": "未盈利的人工智能公司拿到新一轮融资。能否把优先股成交价乘所有股份作为普通股的可实现价值？<br>以下为教学模拟，按各题独立给定的数据作答。"
 },
 "summary": "<h1>私人公司估值与 ESG 整合</h1><p>未盈利的人工智能公司拿到新一轮融资。能否把优先股成交价乘所有股份作为普通股的可实现价值？</p><div class=\"tip\">拆开清算权、流动性和不同退出情景。</div><p><b>非上市公司</b>　股份没有在公开交易所持续交易的企业。</p><p><b>正常化调整</b>　把账面数字修正到独立经营和可持续水平。</p><p><b>控制权溢价</b>　为取得改变经营和资本配置的能力，相对无控制权股份多支付的价值。</p><p><b>缺乏流通性折价</b>　为反映难以快速按合理价格出售而对可比流通价值作出的调整。</p><p><b>清算优先权</b>　约定退出或清算时特定股份先于普通股获得分配的安排。</p><p><b>收入倍数</b>　使用企业价值或权益价值与收入之比进行比较，必须注明分子。</p><p><b>现金可维持期限</b>　可动用现金按当前净消耗速度能支持的经营时间。</p><p><b>实质性议题</b>　足以改变经营、风险或价值的重要可持续因素。</p><p><b>评级分歧</b>　不同评价机构因范围、权重和原始数据不同而给出不一致结论。</p><p><b>转型风险</b>　技术、需求或政策变化使原有资产盈利能力下降的可能性。</p><p>可用现金1800万元，每月净消耗150万元且保持不变，现金可维持多少个月？</p><div class=\"formula\">1800 ÷ (150) ≈ 12 月</div><p>可流通参照价值1000万元，假设流通性折价15%，调整后价值多少？</p><div class=\"formula\">1000 × (1-(15) ÷ 100) ≈ 850 万元</div><h3>案例复盘 · 教学模拟</h3><p>新投资人投入200万元取得20%股份，附一倍非参与型清算优先权，退出时可在优先取回投入和按比例分享之间二选一。</p><p>按融资比例推算投后估值1000万元。若最终仅卖500万元且无其他债务，按普通比例只能取得100万元。</p><p>投资人选择先取200万元，其他股东余300万元。若最终卖2000万元，则按比例分得400万元更有利。</p><p>把不同退出价格下的分配分别画出来。再检验续费率、算力成本和现金消耗，避免把最新融资估值直接等同于可兑现财富。</p>",
 "weekend": {
  "minutes": 90,
  "html": "<h3>私人公司估值折价计算；ESG 评分分歧对比</h3><p>先用以下模拟数据做两个独立的单元测试，再接入真实材料。公式中 x 代表题目变化的参数，** 表示乘方。</p><p>可用现金1800万元，每月净消耗150万元且保持不变，现金可维持多少个月？</p><pre>1800/x</pre><p>1800 ÷ (150) ≈ 12 月</p><details><summary>可用现金1800万元，每月净消耗200万元且保持不变，现金可维持多少个月？</summary>1800 ÷ (200) ≈ 9 月</details><p>可流通参照价值1000万元，假设流通性折价15%，调整后价值多少？</p><pre>1000*(1-x/100)</pre><p>1000 × (1-(15) ÷ 100) ≈ 850 万元</p><details><summary>可流通参照价值1000万元，假设流通性折价25%，调整后价值多少？</summary>1000 × (1-(25) ÷ 100) ≈ 750 万元</details><h3>研究记录</h3><p>未盈利的人工智能公司拿到新一轮融资。能否把优先股成交价乘所有股份作为普通股的可实现价值？</p><p>列出原始数据、观察日期、计量单位和缺失项。改变一个假设，比较结论。将计算与解释分开保存，记录哪条证据会使你改变判断。</p>"
 },
 "sources": [
  [
   "Private Company Valuation",
   "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/private-company-valuation"
  ]
 ],
 "refs": "链接供案例背景或方法延伸阅读。练习数据均为模拟，未代表实际成交或投资建议。"
};
