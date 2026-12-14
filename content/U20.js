(window.FIN = window.FIN || {units:{}}).units.U20 = {
 "id": "U20",
 "title": "存货、长期资产与所得税",
 "subtitle": "Inventories · Long-Lived Assets · Income Taxes",
 "tagline": "案例推演与计算练习",
 "opening": "獐子岛案例提示，存货数量本身都可能难以观察。遇到突然的大额减值，先区分哪些原因？",
 "points": [
  "FSA-6",
  "FSA-7",
  "FSA-8"
 ],
 "lessons": [
  {
   "id": "U20-L01",
   "title": "存货",
   "minutes": 4,
   "html": "<div class=\"def\"><b>inventory</b><br>Inventory estimates depend on physical counts.</div><div class=\"hook\"><p>獐子岛案例提示，存货数量本身都可能难以观察。遇到突然的大额减值，先区分哪些原因？</p></div><p>日常经营中待售、在产或将耗用的资源。</p><p>养殖产品数量难直接清点时，应核对抽样范围、死亡率和捕捞记录，再讨论单位成本。</p><div class=\"muted small\">所属知识点 · 存货</div>",
   "checks": [
    "U20-CP-01"
   ]
  },
  {
   "id": "U20-L02",
   "title": "先进先出",
   "minutes": 4,
   "html": "<div class=\"def\"><b>first in first out</b><br>First in first out assigns older costs first.</div><p>假定较早购入批次的成本优先结转。</p><p>成本上涨时与加权平均相比，期末通常留下较高成本，销售成本较低，利润较高。</p><h3>模拟案例 · 阅读数据</h3><p>模拟盘点：原账面有100件商品，每件成本12元，实际只剩90件，预计每件售价11元、销售支出1元。</p><details class=\"card\"><summary>回忆上一节 · 存货</summary><p>日常经营中待售、在产或将耗用的资源。养殖产品数量难直接清点时，应核对抽样范围、死亡率和捕捞记录，再讨论单位成本。</p></details><div class=\"muted small\">所属知识点 · 存货</div>",
   "checks": [
    "U20-CP-02"
   ]
  },
  {
   "id": "U20-L03",
   "title": "加权平均成本",
   "minutes": 4,
   "html": "<div class=\"def\"><b>weighted average cost</b><br>Weighted average cost reflects purchase quantities.</div><p>把可供使用存货的总成本除以总数量。</p><p>购入一件10元和三件14元，均价13元；若按批次简单平均会算成12元。</p><h3>想一想</h3><p>存货成本从10元涨至14元，各买一件后卖出一件，怎么算成本？</p><details class=\"card\"><summary>对照推理过程</summary><p>先进先出结转10元，加权平均结转12元，后进先出示例为14元。不同准则对可用方法有限制，不能随意选择最有利者。</p></details><details class=\"card\"><summary>回忆上一节 · 先进先出</summary><p>假定较早购入批次的成本优先结转。成本上涨时与加权平均相比，期末通常留下较高成本，销售成本较低，利润较高。</p></details><div class=\"muted small\">所属知识点 · 存货</div>",
   "checks": [
    "U20-CP-03"
   ]
  },
  {
   "id": "U20-L04",
   "title": "可变现净值",
   "minutes": 5,
   "html": "<div class=\"def\"><b>net realizable value</b><br>Selling costs reduce net realizable value.</div><p>预计售价扣除完工和销售所需成本费用后的净额。</p><p>账面成本100元而能净收85元时，按成本与可变现净值孰低原则需要减记15元。</p><h3>动手算 · 教学模拟</h3><p>单件存货成本120元，售价105元，销售费用10元，无其他成本。须减记多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">130-(105) ≈ 25 元</div></details><div class=\"muted small\">所属知识点 · 存货</div>",
   "checks": [
    "U20-CP-04"
   ]
  },
  {
   "id": "U20-L05",
   "title": "资本化",
   "minutes": 4,
   "html": "<div class=\"def\"><b>capitalization</b><br>Capitalization delays expense recognition.</div><p>符合资产确认条件的支出先计入资产，再随受益过程确认费用。</p><p>把应当期费用化的维修费错误计入资产会暂时抬高利润。</p><h3>模拟案例 · 拆解问题</h3><details class=\"card\"><summary>回看前面的推演</summary><p>模拟盘点：原账面有100件商品，每件成本12元，实际只剩90件，预计每件售价11元、销售支出1元。</p></details><p>先确认数量短缺10件，对应成本120元。剩余90件的可变现净值只有每件10元。</p><details class=\"card\"><summary>回忆上一节 · 可变现净值</summary><p>预计售价扣除完工和销售所需成本费用后的净额。账面成本100元而能净收85元时，按成本与可变现净值孰低原则需要减记15元。</p></details><div class=\"muted small\">所属知识点 · 长期资产与减值</div>",
   "checks": [
    "U20-CP-05"
   ]
  },
  {
   "id": "U20-L06",
   "title": "摊销",
   "minutes": 4,
   "html": "<div class=\"def\"><b>amortization</b><br>Amortization allocates the license cost.</div><p>在使用期间系统分配有限寿命无形资产成本等的过程。</p><p>五年授权费若受益均匀且无残值，直线法每年分配五分之一。</p><h3>想一想</h3><p>长期资产与研发怎么处理？</p><details class=\"card\"><summary>对照推理过程</summary><p>区分研究与开发阶段，按适用准则检查未来经济利益、可行性与可靠计量。符合资本化条件时还需估计寿命、摊销和减值；重估能否采用也取决于准则和资产类别。</p></details><details class=\"card\"><summary>回忆上一节 · 资本化</summary><p>符合资产确认条件的支出先计入资产，再随受益过程确认费用。把应当期费用化的维修费错误计入资产会暂时抬高利润。</p></details><div class=\"muted small\">所属知识点 · 长期资产与减值</div>",
   "checks": [
    "U20-CP-06"
   ]
  },
  {
   "id": "U20-L07",
   "title": "资产减值",
   "minutes": 4,
   "html": "<div class=\"def\"><b>impairment</b><br>Lower demand triggered an impairment.</div><p>当账面价值超过适用规则下可收回的价值时进行减记。</p><p>对并购形成的商誉应关注预测现金流和折现率，计提时可能没有新增现金流出。</p><h3>模拟案例 · 验证假设</h3><details class=\"card\"><summary>回看前面的推演</summary><p>模拟盘点：原账面有100件商品，每件成本12元，实际只剩90件，预计每件售价11元、销售支出1元。</p><p>先确认数量短缺10件，对应成本120元。剩余90件的可变现净值只有每件10元。</p></details><p>在剩余数量上再减记90×2=180元，合计减少300元，期末价值900元。若对100件全部减值再扣盘亏就会重复。</p><details class=\"card\"><summary>回忆上一节 · 摊销</summary><p>在使用期间系统分配有限寿命无形资产成本等的过程。五年授权费若受益均匀且无残值，直线法每年分配五分之一。</p></details><div class=\"muted small\">所属知识点 · 长期资产与减值</div>",
   "checks": [
    "U20-CP-07"
   ]
  },
  {
   "id": "U20-L08",
   "title": "递延所得税资产",
   "minutes": 4,
   "html": "<div class=\"def\"><b>deferred tax asset</b><br>Future profits support a deferred tax asset.</div><p>可抵扣暂时性差异等可能带来的未来税收利益。</p><p>会计先确认费用而税务以后才允许扣除时，要判断未来是否有足够应税所得利用。</p><h3>想一想</h3><p>如何看递延所得税？</p><details class=\"card\"><summary>对照推理过程</summary><p>一项设备账面100万元、计税基础80万元，在适用25%税率且满足确认条件时，20万元应纳税暂时性差异对应5万元递延税负。差异转回时再调整。</p></details><details class=\"card\"><summary>回忆上一节 · 资产减值</summary><p>当账面价值超过适用规则下可收回的价值时进行减记。对并购形成的商誉应关注预测现金流和折现率，计提时可能没有新增现金流出。</p></details><div class=\"muted small\">所属知识点 · 所得税会计</div>",
   "checks": [
    "U20-CP-08"
   ]
  },
  {
   "id": "U20-L09",
   "title": "递延所得税负债",
   "minutes": 5,
   "html": "<div class=\"def\"><b>deferred tax liability</b><br>Accelerated tax depreciation created a deferred tax liability.</div><p>应纳税暂时性差异导致未来可能增加的所得税。</p><p>税务折旧快于会计折旧时，资产计税基础可能低于账面值，早期少交的税以后可能转回。</p><h3>动手算 · 教学模拟</h3><p>假定应纳税暂时性差异80万元，未来适用税率25%，确认递延所得税负债多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">(80) × 0.25 ≈ 20 万元</div></details><div class=\"muted small\">所属知识点 · 所得税会计</div>",
   "checks": [
    "U20-CP-09"
   ]
  },
  {
   "id": "U20-L10",
   "title": "有效税率",
   "minutes": 5,
   "html": "<div class=\"def\"><b>effective tax rate</b><br>Exempt income lowered the effective tax rate.</div><p>利润表所得税费用除以税前利润，包含当期和递延影响。</p><p>存在免税收益、不可扣费用或境外业务时，它可能偏离名义税率。</p><h3>模拟案例 · 形成判断</h3><details class=\"card\"><summary>回看前面的推演</summary><p>模拟盘点：原账面有100件商品，每件成本12元，实际只剩90件，预计每件售价11元、销售支出1元。</p><p>先确认数量短缺10件，对应成本120元。剩余90件的可变现净值只有每件10元。</p><p>在剩余数量上再减记90×2=180元，合计减少300元，期末价值900元。若对100件全部减值再扣盘亏就会重复。</p></details><p>把数量证据与定价证据放在两张底稿里。长期资产需按适用准则另做减值测试，不能套用存货单价法。</p><h3>回到开场问题</h3><p>獐子岛案例提示，存货数量本身都可能难以观察。遇到突然的大额减值，先区分哪些原因？</p><div class=\"tip\">分开查数量、售价、成本和估计变化。</div><p>复盘时排除两种误读：① 一律归因于市场下跌；② 减值一定伴随当期同额现金支出。用本节笔记记录你的判断依据。</p><div class=\"muted small\">所属知识点 · 所得税会计</div>",
   "checks": [
    "U20-CP-10"
   ]
  }
 ],
 "questions": [
  {
   "id": "U20-CP-01",
   "type": "mc",
   "lesson": "U20-L01",
   "kp": "FSA-6",
   "diff": 1,
   "stem": "哪一项最能解释 inventory（存货）？",
   "options": [
    "日常经营中待售、在产或将耗用的资源",
    "预计售价扣除完工和销售所需成本费用后的净额",
    "把可供使用存货的总成本除以总数量"
   ],
   "answer": 0,
   "explain": "日常经营中待售、在产或将耗用的资源。养殖产品数量难直接清点时，应核对抽样范围、死亡率和捕捞记录，再讨论单位成本。",
   "check": true
  },
  {
   "id": "U20-CP-02",
   "type": "mc",
   "lesson": "U20-L02",
   "kp": "FSA-6",
   "diff": 1,
   "stem": "哪一项最能解释 first in first out（先进先出）？",
   "options": [
    "应纳税暂时性差异导致未来可能增加的所得税",
    "可抵扣暂时性差异等可能带来的未来税收利益",
    "假定较早购入批次的成本优先结转"
   ],
   "answer": 2,
   "explain": "假定较早购入批次的成本优先结转。成本上涨时与加权平均相比，期末通常留下较高成本，销售成本较低，利润较高。",
   "check": true
  },
  {
   "id": "U20-CP-03",
   "type": "mc",
   "lesson": "U20-L03",
   "kp": "FSA-6",
   "diff": 1,
   "stem": "哪一项最能解释 weighted average cost（加权平均成本）？",
   "options": [
    "把可供使用存货的总成本除以总数量",
    "利润表所得税费用除以税前利润，包含当期和递延影响",
    "当账面价值超过适用规则下可收回的价值时进行减记"
   ],
   "answer": 0,
   "explain": "把可供使用存货的总成本除以总数量。购入一件10元和三件14元，均价13元；若按批次简单平均会算成12元。",
   "check": true
  },
  {
   "id": "U20-CP-04",
   "type": "mc",
   "lesson": "U20-L04",
   "kp": "FSA-6",
   "diff": 1,
   "stem": "哪一项最能解释 net realizable value（可变现净值）？",
   "options": [
    "应纳税暂时性差异导致未来可能增加的所得税",
    "预计售价扣除完工和销售所需成本费用后的净额",
    "假定较早购入批次的成本优先结转"
   ],
   "answer": 1,
   "explain": "预计售价扣除完工和销售所需成本费用后的净额。账面成本100元而能净收85元时，按成本与可变现净值孰低原则需要减记15元。",
   "check": true
  },
  {
   "id": "U20-CP-05",
   "type": "mc",
   "lesson": "U20-L05",
   "kp": "FSA-7",
   "diff": 1,
   "stem": "哪一项最能解释 capitalization（资本化）？",
   "options": [
    "预计售价扣除完工和销售所需成本费用后的净额",
    "利润表所得税费用除以税前利润，包含当期和递延影响",
    "符合资产确认条件的支出先计入资产，再随受益过程确认费用"
   ],
   "answer": 2,
   "explain": "符合资产确认条件的支出先计入资产，再随受益过程确认费用。把应当期费用化的维修费错误计入资产会暂时抬高利润。",
   "check": true
  },
  {
   "id": "U20-CP-06",
   "type": "mc",
   "lesson": "U20-L06",
   "kp": "FSA-7",
   "diff": 1,
   "stem": "哪一项最能解释 amortization（摊销）？",
   "options": [
    "利润表所得税费用除以税前利润，包含当期和递延影响",
    "假定较早购入批次的成本优先结转",
    "在使用期间系统分配有限寿命无形资产成本等的过程"
   ],
   "answer": 2,
   "explain": "在使用期间系统分配有限寿命无形资产成本等的过程。五年授权费若受益均匀且无残值，直线法每年分配五分之一。",
   "check": true
  },
  {
   "id": "U20-CP-07",
   "type": "mc",
   "lesson": "U20-L07",
   "kp": "FSA-7",
   "diff": 1,
   "stem": "哪一项最能解释 impairment（资产减值）？",
   "options": [
    "当账面价值超过适用规则下可收回的价值时进行减记",
    "符合资产确认条件的支出先计入资产，再随受益过程确认费用",
    "利润表所得税费用除以税前利润，包含当期和递延影响"
   ],
   "answer": 0,
   "explain": "当账面价值超过适用规则下可收回的价值时进行减记。对并购形成的商誉应关注预测现金流和折现率，计提时可能没有新增现金流出。",
   "check": true
  },
  {
   "id": "U20-CP-08",
   "type": "mc",
   "lesson": "U20-L08",
   "kp": "FSA-8",
   "diff": 1,
   "stem": "哪一项最能解释 deferred tax asset（递延所得税资产）？",
   "options": [
    "假定较早购入批次的成本优先结转",
    "把可供使用存货的总成本除以总数量",
    "可抵扣暂时性差异等可能带来的未来税收利益"
   ],
   "answer": 2,
   "explain": "可抵扣暂时性差异等可能带来的未来税收利益。会计先确认费用而税务以后才允许扣除时，要判断未来是否有足够应税所得利用。",
   "check": true
  },
  {
   "id": "U20-CP-09",
   "type": "mc",
   "lesson": "U20-L09",
   "kp": "FSA-8",
   "diff": 1,
   "stem": "哪一项最能解释 deferred tax liability（递延所得税负债）？",
   "options": [
    "预计售价扣除完工和销售所需成本费用后的净额",
    "应纳税暂时性差异导致未来可能增加的所得税",
    "利润表所得税费用除以税前利润，包含当期和递延影响"
   ],
   "answer": 1,
   "explain": "应纳税暂时性差异导致未来可能增加的所得税。税务折旧快于会计折旧时，资产计税基础可能低于账面值，早期少交的税以后可能转回。",
   "check": true
  },
  {
   "id": "U20-CP-10",
   "type": "mc",
   "lesson": "U20-L10",
   "kp": "FSA-8",
   "diff": 1,
   "stem": "哪一项最能解释 effective tax rate（有效税率）？",
   "options": [
    "利润表所得税费用除以税前利润，包含当期和递延影响",
    "日常经营中待售、在产或将耗用的资源",
    "应纳税暂时性差异导致未来可能增加的所得税"
   ],
   "answer": 0,
   "explain": "利润表所得税费用除以税前利润，包含当期和递延影响。存在免税收益、不可扣费用或境外业务时，它可能偏离名义税率。",
   "check": true
  },
  {
   "id": "U20-MC-01",
   "type": "mc",
   "lesson": "U20-L01",
   "kp": "FSA-6",
   "diff": 2,
   "stem": "养殖产品数量难直接清点时，应核对抽样范围、死亡率和捕捞记录，再讨论单位成本。<br>这段话对应哪个概念？",
   "options": [
    "摊销",
    "存货",
    "可变现净值"
   ],
   "answer": 1,
   "explain": "<b>存货</b>。养殖产品数量难直接清点时，应核对抽样范围、死亡率和捕捞记录，再讨论单位成本。<br>存货：日常经营中待售、在产或将耗用的资源。<br>可变现净值：预计售价扣除完工和销售所需成本费用后的净额。<br>摊销：在使用期间系统分配有限寿命无形资产成本等的过程。"
  },
  {
   "id": "U20-MC-02",
   "type": "mc",
   "lesson": "U20-L02",
   "kp": "FSA-6",
   "diff": 2,
   "stem": "成本上涨时与加权平均相比，期末通常留下较高成本，销售成本较低，利润较高。<br>这段话对应哪个概念？",
   "options": [
    "先进先出",
    "递延所得税负债",
    "可变现净值"
   ],
   "answer": 0,
   "explain": "<b>先进先出</b>。成本上涨时与加权平均相比，期末通常留下较高成本，销售成本较低，利润较高。<br>先进先出：假定较早购入批次的成本优先结转。<br>可变现净值：预计售价扣除完工和销售所需成本费用后的净额。<br>递延所得税负债：应纳税暂时性差异导致未来可能增加的所得税。"
  },
  {
   "id": "U20-MC-03",
   "type": "mc",
   "lesson": "U20-L03",
   "kp": "FSA-6",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>Weighted average cost reflects purchase quantities.</i><br>其中的核心术语指什么？",
   "options": [
    "有效税率",
    "加权平均成本",
    "递延所得税资产"
   ],
   "answer": 1,
   "explain": "<b>加权平均成本</b>。购入一件10元和三件14元，均价13元；若按批次简单平均会算成12元。<br>加权平均成本：把可供使用存货的总成本除以总数量。<br>递延所得税资产：可抵扣暂时性差异等可能带来的未来税收利益。<br>有效税率：利润表所得税费用除以税前利润，包含当期和递延影响。"
  },
  {
   "id": "U20-MC-04",
   "type": "mc",
   "lesson": "U20-L04",
   "kp": "FSA-6",
   "diff": 2,
   "stem": "账面成本100元而能净收85元时，按成本与可变现净值孰低原则需要减记15元。<br>这段话对应哪个概念？",
   "options": [
    "可变现净值",
    "递延所得税资产",
    "先进先出"
   ],
   "answer": 0,
   "explain": "<b>可变现净值</b>。账面成本100元而能净收85元时，按成本与可变现净值孰低原则需要减记15元。<br>先进先出：假定较早购入批次的成本优先结转。<br>可变现净值：预计售价扣除完工和销售所需成本费用后的净额。<br>递延所得税资产：可抵扣暂时性差异等可能带来的未来税收利益。"
  },
  {
   "id": "U20-MC-05",
   "type": "mc",
   "lesson": "U20-L05",
   "kp": "FSA-7",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Recording expenditure as an asset.",
   "options": [
    "capitalization",
    "deferred tax asset",
    "impairment"
   ],
   "answer": 0,
   "explain": "<b>资本化</b>。把应当期费用化的维修费错误计入资产会暂时抬高利润。<br>资本化：符合资产确认条件的支出先计入资产，再随受益过程确认费用。<br>资产减值：当账面价值超过适用规则下可收回的价值时进行减记。<br>递延所得税资产：可抵扣暂时性差异等可能带来的未来税收利益。"
  },
  {
   "id": "U20-MC-06",
   "type": "mc",
   "lesson": "U20-L06",
   "kp": "FSA-7",
   "diff": 2,
   "stem": "五年授权费若受益均匀且无残值，直线法每年分配五分之一。<br>这段话对应哪个概念？",
   "options": [
    "可变现净值",
    "摊销",
    "存货"
   ],
   "answer": 1,
   "explain": "<b>摊销</b>。五年授权费若受益均匀且无残值，直线法每年分配五分之一。<br>存货：日常经营中待售、在产或将耗用的资源。<br>可变现净值：预计售价扣除完工和销售所需成本费用后的净额。<br>摊销：在使用期间系统分配有限寿命无形资产成本等的过程。"
  },
  {
   "id": "U20-MC-07",
   "type": "mc",
   "lesson": "U20-L07",
   "kp": "FSA-7",
   "diff": 2,
   "stem": "对并购形成的商誉应关注预测现金流和折现率，计提时可能没有新增现金流出。<br>这段话对应哪个概念？",
   "options": [
    "先进先出",
    "加权平均成本",
    "资产减值"
   ],
   "answer": 2,
   "explain": "<b>资产减值</b>。对并购形成的商誉应关注预测现金流和折现率，计提时可能没有新增现金流出。<br>先进先出：假定较早购入批次的成本优先结转。<br>加权平均成本：把可供使用存货的总成本除以总数量。<br>资产减值：当账面价值超过适用规则下可收回的价值时进行减记。"
  },
  {
   "id": "U20-MC-08",
   "type": "mc",
   "lesson": "U20-L08",
   "kp": "FSA-8",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>Future profits support a deferred tax asset.</i><br>其中的核心术语指什么？",
   "options": [
    "存货",
    "递延所得税资产",
    "摊销"
   ],
   "answer": 1,
   "explain": "<b>递延所得税资产</b>。会计先确认费用而税务以后才允许扣除时，要判断未来是否有足够应税所得利用。<br>存货：日常经营中待售、在产或将耗用的资源。<br>摊销：在使用期间系统分配有限寿命无形资产成本等的过程。<br>递延所得税资产：可抵扣暂时性差异等可能带来的未来税收利益。"
  },
  {
   "id": "U20-MC-09",
   "type": "mc",
   "lesson": "U20-L09",
   "kp": "FSA-8",
   "diff": 2,
   "stem": "税务折旧快于会计折旧时，资产计税基础可能低于账面值，早期少交的税以后可能转回。<br>这段话对应哪个概念？",
   "options": [
    "递延所得税资产",
    "存货",
    "递延所得税负债"
   ],
   "answer": 2,
   "explain": "<b>递延所得税负债</b>。税务折旧快于会计折旧时，资产计税基础可能低于账面值，早期少交的税以后可能转回。<br>存货：日常经营中待售、在产或将耗用的资源。<br>递延所得税资产：可抵扣暂时性差异等可能带来的未来税收利益。<br>递延所得税负债：应纳税暂时性差异导致未来可能增加的所得税。"
  },
  {
   "id": "U20-MC-10",
   "type": "mc",
   "lesson": "U20-L10",
   "kp": "FSA-8",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Income tax expense relative to pretax profit.",
   "options": [
    "first in first out",
    "deferred tax asset",
    "effective tax rate"
   ],
   "answer": 2,
   "explain": "<b>有效税率</b>。存在免税收益、不可扣费用或境外业务时，它可能偏离名义税率。<br>先进先出：假定较早购入批次的成本优先结转。<br>递延所得税资产：可抵扣暂时性差异等可能带来的未来税收利益。<br>有效税率：利润表所得税费用除以税前利润，包含当期和递延影响。"
  },
  {
   "id": "U20-CS-01",
   "type": "mc",
   "lesson": "U20-L10",
   "kp": "FSA-8",
   "diff": 3,
   "stem": "对本案例「存货、长期资产与所得税」，最合理的判断是什么？",
   "options": [
    "分开查数量、售价、成本和估计变化",
    "一律归因于市场下跌",
    "减值一定伴随当期同额现金支出"
   ],
   "answer": 0,
   "explain": "分开查数量、售价、成本和估计变化。日常经营中待售、在产或将耗用的资源。养殖产品数量难直接清点时，应核对抽样范围、死亡率和捕捞记录，再讨论单位成本。",
   "caseId": "main"
  },
  {
   "id": "U20-CS-02",
   "type": "mc",
   "lesson": "U20-L04",
   "kp": "FSA-6",
   "diff": 2,
   "stem": "单件存货成本120元，售价105元，销售费用10元，无其他成本。须减记多少？",
   "options": [
    "20元",
    "15元",
    "25元"
   ],
   "answer": 2,
   "explain": "130-(105) ≈ 25 元",
   "caseId": "main"
  },
  {
   "id": "U20-NUM-01",
   "kp": "FSA-6",
   "type": "num",
   "lesson": "U20-L04",
   "stem": "单件存货成本120元，售价118元，销售费用10元，无其他成本。须减记多少？ 输入数值，保留两位小数。",
   "answer": 12.0,
   "tol": 0.00501,
   "unit": "元",
   "explain": "130-(118) ≈ 12 元",
   "diff": 2
  },
  {
   "id": "U20-CS-03",
   "type": "mc",
   "lesson": "U20-L09",
   "kp": "FSA-8",
   "diff": 2,
   "stem": "假定应纳税暂时性差异80万元，未来适用税率25%，确认递延所得税负债多少？",
   "options": [
    "28万元",
    "24万元",
    "20万元"
   ],
   "answer": 2,
   "explain": "(80) × 0.25 ≈ 20 万元",
   "caseId": "main"
  },
  {
   "id": "U20-NUM-02",
   "kp": "FSA-8",
   "type": "num",
   "lesson": "U20-L09",
   "stem": "假定应纳税暂时性差异120万元，未来适用税率25%，确认递延所得税负债多少？ 输入数值，保留两位小数。",
   "answer": 30.0,
   "tol": 0.00501,
   "unit": "万元",
   "explain": "(120) × 0.25 ≈ 30 万元",
   "diff": 2
  },
  {
   "id": "U20-OPEN-01",
   "type": "open",
   "kp": "FSA-8",
   "lesson": "U20-L10",
   "diff": 3,
   "stem": "獐子岛案例提示，存货数量本身都可能难以观察。遇到突然的大额减值，先区分哪些原因？请用两条证据回应「一律归因于市场下跌」，并指出还需要哪些数据。",
   "reference": "分开查数量、售价、成本和估计变化。<br>模拟盘点：原账面有100件商品，每件成本12元，实际只剩90件，预计每件售价11元、销售支出1元。<br>先确认数量短缺10件，对应成本120元。剩余90件的可变现净值只有每件10元。<br>在剩余数量上再减记90×2=180元，合计减少300元，期末价值900元。若对100件全部减值再扣盘亏就会重复。<br>把数量证据与定价证据放在两张底稿里。长期资产需按适用准则另做减值测试，不能套用存货单价法。<br>可交付成果：存货周转与减值敏感性模拟"
  }
 ],
 "cards": [
  {
   "id": "U20-C-01",
   "lesson": "U20-L01",
   "front": "养殖产品数量难直接清点时，应核对抽样范围、死亡率和捕捞记录，再讨论单位成本。<br>这里最相关的概念是什么？",
   "back": "<b>存货</b> · inventory /ˌɪnvənˈtɔɹi/<br>日常经营中待售、在产或将耗用的资源。"
  },
  {
   "id": "U20-C-02",
   "lesson": "U20-L02",
   "front": "成本上涨时与加权平均相比，期末通常留下较高成本，销售成本较低，利润较高。<br>这里最相关的概念是什么？",
   "back": "<b>先进先出</b> · first in first out /ˈfɝst ˈɪn ˈfɝst ˈaʊt/<br>假定较早购入批次的成本优先结转。"
  },
  {
   "id": "U20-C-03",
   "lesson": "U20-L03",
   "front": "购入一件10元和三件14元，均价13元；若按批次简单平均会算成12元。<br>这里最相关的概念是什么？",
   "back": "<b>加权平均成本</b> · weighted average cost /ˈweɪtɪd ˈævɝɪdʒ ˈkɑst/<br>把可供使用存货的总成本除以总数量。"
  },
  {
   "id": "U20-C-04",
   "lesson": "U20-L04",
   "front": "账面成本100元而能净收85元时，按成本与可变现净值孰低原则需要减记15元。<br>这里最相关的概念是什么？",
   "back": "<b>可变现净值</b> · net realizable value /ˈnɛt ˌɹiəˈlaɪzəbəl ˈvælju/<br>预计售价扣除完工和销售所需成本费用后的净额。"
  },
  {
   "id": "U20-C-05",
   "lesson": "U20-L05",
   "front": "把应当期费用化的维修费错误计入资产会暂时抬高利润。<br>这里最相关的概念是什么？",
   "back": "<b>资本化</b> · capitalization /ˌkæpɪtəlɪˈzeɪʃən/<br>符合资产确认条件的支出先计入资产，再随受益过程确认费用。"
  },
  {
   "id": "U20-C-06",
   "lesson": "U20-L06",
   "front": "五年授权费若受益均匀且无残值，直线法每年分配五分之一。<br>这里最相关的概念是什么？",
   "back": "<b>摊销</b> · amortization /ˌæmɝtɪˈzeɪʃən/<br>在使用期间系统分配有限寿命无形资产成本等的过程。"
  },
  {
   "id": "U20-C-07",
   "lesson": "U20-L07",
   "front": "对并购形成的商誉应关注预测现金流和折现率，计提时可能没有新增现金流出。<br>这里最相关的概念是什么？",
   "back": "<b>资产减值</b> · impairment /ˌɪmˈpɛɹmənt/<br>当账面价值超过适用规则下可收回的价值时进行减记。"
  },
  {
   "id": "U20-C-08",
   "lesson": "U20-L08",
   "front": "会计先确认费用而税务以后才允许扣除时，要判断未来是否有足够应税所得利用。<br>这里最相关的概念是什么？",
   "back": "<b>递延所得税资产</b> · deferred tax asset /dɪˈfɝd ˈtæks ˈæsɛt/<br>可抵扣暂时性差异等可能带来的未来税收利益。"
  },
  {
   "id": "U20-C-09",
   "lesson": "U20-L09",
   "front": "税务折旧快于会计折旧时，资产计税基础可能低于账面值，早期少交的税以后可能转回。<br>这里最相关的概念是什么？",
   "back": "<b>递延所得税负债</b> · deferred tax liability /dɪˈfɝd ˈtæks ˌlaɪəˈbɪlɪti/<br>应纳税暂时性差异导致未来可能增加的所得税。"
  },
  {
   "id": "U20-C-10",
   "lesson": "U20-L10",
   "front": "存在免税收益、不可扣费用或境外业务时，它可能偏离名义税率。<br>这里最相关的概念是什么？",
   "back": "<b>有效税率</b> · effective tax rate /ɪˈfɛktɪv ˈtæks ˈɹeɪt/<br>利润表所得税费用除以税前利润，包含当期和递延影响。"
  }
 ],
 "terms": [
  {
   "id": "T-U20-01",
   "kp": "FSA-6",
   "lesson": "U20-L01",
   "zh": "存货",
   "en": "inventory",
   "ipa": "/ˌɪnvənˈtɔɹi/",
   "def_zh": "日常经营中待售、在产或将耗用的资源。养殖产品数量难直接清点时，应核对抽样范围、死亡率和捕捞记录，再讨论单位成本。",
   "def_en": "Goods held for sale or production.",
   "ex": "Inventory estimates depend on physical counts."
  },
  {
   "id": "T-U20-02",
   "kp": "FSA-6",
   "lesson": "U20-L02",
   "zh": "先进先出",
   "en": "first in first out",
   "ipa": "/ˈfɝst ˈɪn ˈfɝst ˈaʊt/",
   "def_zh": "假定较早购入批次的成本优先结转。成本上涨时与加权平均相比，期末通常留下较高成本，销售成本较低，利润较高。",
   "def_en": "Costing method using earliest purchases first.",
   "ex": "First in first out assigns older costs first."
  },
  {
   "id": "T-U20-03",
   "kp": "FSA-6",
   "lesson": "U20-L03",
   "zh": "加权平均成本",
   "en": "weighted average cost",
   "ipa": "/ˈweɪtɪd ˈævɝɪdʒ ˈkɑst/",
   "def_zh": "把可供使用存货的总成本除以总数量。购入一件10元和三件14元，均价13元；若按批次简单平均会算成12元。",
   "def_en": "Unit cost reflecting quantities purchased.",
   "ex": "Weighted average cost reflects purchase quantities."
  },
  {
   "id": "T-U20-04",
   "kp": "FSA-6",
   "lesson": "U20-L04",
   "zh": "可变现净值",
   "en": "net realizable value",
   "ipa": "/ˈnɛt ˌɹiəˈlaɪzəbəl ˈvælju/",
   "def_zh": "预计售价扣除完工和销售所需成本费用后的净额。账面成本100元而能净收85元时，按成本与可变现净值孰低原则需要减记15元。",
   "def_en": "Estimated selling proceeds after completion and selling costs.",
   "ex": "Selling costs reduce net realizable value."
  },
  {
   "id": "T-U20-05",
   "kp": "FSA-7",
   "lesson": "U20-L05",
   "zh": "资本化",
   "en": "capitalization",
   "ipa": "/ˌkæpɪtəlɪˈzeɪʃən/",
   "def_zh": "符合资产确认条件的支出先计入资产，再随受益过程确认费用。把应当期费用化的维修费错误计入资产会暂时抬高利润。",
   "def_en": "Recording expenditure as an asset.",
   "ex": "Capitalization delays expense recognition."
  },
  {
   "id": "T-U20-06",
   "kp": "FSA-7",
   "lesson": "U20-L06",
   "zh": "摊销",
   "en": "amortization",
   "ipa": "/ˌæmɝtɪˈzeɪʃən/",
   "def_zh": "在使用期间系统分配有限寿命无形资产成本等的过程。五年授权费若受益均匀且无残值，直线法每年分配五分之一。",
   "def_en": "Systematic allocation of finite life intangible cost.",
   "ex": "Amortization allocates the license cost."
  },
  {
   "id": "T-U20-07",
   "kp": "FSA-7",
   "lesson": "U20-L07",
   "zh": "资产减值",
   "en": "impairment",
   "ipa": "/ˌɪmˈpɛɹmənt/",
   "def_zh": "当账面价值超过适用规则下可收回的价值时进行减记。对并购形成的商誉应关注预测现金流和折现率，计提时可能没有新增现金流出。",
   "def_en": "Reduction of an overstated asset balance.",
   "ex": "Lower demand triggered an impairment."
  },
  {
   "id": "T-U20-08",
   "kp": "FSA-8",
   "lesson": "U20-L08",
   "zh": "递延所得税资产",
   "en": "deferred tax asset",
   "ipa": "/dɪˈfɝd ˈtæks ˈæsɛt/",
   "def_zh": "可抵扣暂时性差异等可能带来的未来税收利益。会计先确认费用而税务以后才允许扣除时，要判断未来是否有足够应税所得利用。",
   "def_en": "Recognized future income tax benefit.",
   "ex": "Future profits support a deferred tax asset."
  },
  {
   "id": "T-U20-09",
   "kp": "FSA-8",
   "lesson": "U20-L09",
   "zh": "递延所得税负债",
   "en": "deferred tax liability",
   "ipa": "/dɪˈfɝd ˈtæks ˌlaɪəˈbɪlɪti/",
   "def_zh": "应纳税暂时性差异导致未来可能增加的所得税。税务折旧快于会计折旧时，资产计税基础可能低于账面值，早期少交的税以后可能转回。",
   "def_en": "Future tax obligation from taxable temporary differences.",
   "ex": "Accelerated tax depreciation created a deferred tax liability."
  },
  {
   "id": "T-U20-10",
   "kp": "FSA-8",
   "lesson": "U20-L10",
   "zh": "有效税率",
   "en": "effective tax rate",
   "ipa": "/ɪˈfɛktɪv ˈtæks ˈɹeɪt/",
   "def_zh": "利润表所得税费用除以税前利润，包含当期和递延影响。存在免税收益、不可扣费用或境外业务时，它可能偏离名义税率。",
   "def_en": "Income tax expense relative to pretax profit.",
   "ex": "Exempt income lowered the effective tax rate."
  }
 ],
 "cases": {
  "main": "獐子岛案例提示，存货数量本身都可能难以观察。遇到突然的大额减值，先区分哪些原因？<br>以下为教学模拟，按各题独立给定的数据作答。"
 },
 "summary": "<h1>存货、长期资产与所得税</h1><p>獐子岛案例提示，存货数量本身都可能难以观察。遇到突然的大额减值，先区分哪些原因？</p><div class=\"tip\">分开查数量、售价、成本和估计变化。</div><p><b>存货</b>　日常经营中待售、在产或将耗用的资源。</p><p><b>先进先出</b>　假定较早购入批次的成本优先结转。</p><p><b>加权平均成本</b>　把可供使用存货的总成本除以总数量。</p><p><b>可变现净值</b>　预计售价扣除完工和销售所需成本费用后的净额。</p><p><b>资本化</b>　符合资产确认条件的支出先计入资产，再随受益过程确认费用。</p><p><b>摊销</b>　在使用期间系统分配有限寿命无形资产成本等的过程。</p><p><b>资产减值</b>　当账面价值超过适用规则下可收回的价值时进行减记。</p><p><b>递延所得税资产</b>　可抵扣暂时性差异等可能带来的未来税收利益。</p><p><b>递延所得税负债</b>　应纳税暂时性差异导致未来可能增加的所得税。</p><p><b>有效税率</b>　利润表所得税费用除以税前利润，包含当期和递延影响。</p><p>单件存货成本120元，售价105元，销售费用10元，无其他成本。须减记多少？</p><div class=\"formula\">130-(105) ≈ 25 元</div><p>假定应纳税暂时性差异80万元，未来适用税率25%，确认递延所得税负债多少？</p><div class=\"formula\">(80) × 0.25 ≈ 20 万元</div><h3>案例复盘 · 教学模拟</h3><p>模拟盘点：原账面有100件商品，每件成本12元，实际只剩90件，预计每件售价11元、销售支出1元。</p><p>先确认数量短缺10件，对应成本120元。剩余90件的可变现净值只有每件10元。</p><p>在剩余数量上再减记90×2=180元，合计减少300元，期末价值900元。若对100件全部减值再扣盘亏就会重复。</p><p>把数量证据与定价证据放在两张底稿里。长期资产需按适用准则另做减值测试，不能套用存货单价法。</p>",
 "weekend": {
  "minutes": 90,
  "html": "<h3>存货周转与减值敏感性模拟</h3><p>先用以下模拟数据做两个独立的单元测试，再接入真实材料。公式中 x 代表题目变化的参数，** 表示乘方。</p><p>单件存货成本120元，售价105元，销售费用10元，无其他成本。须减记多少？</p><pre>130-x</pre><p>130-(105) ≈ 25 元</p><details><summary>单件存货成本120元，售价118元，销售费用10元，无其他成本。须减记多少？</summary>130-(118) ≈ 12 元</details><p>假定应纳税暂时性差异80万元，未来适用税率25%，确认递延所得税负债多少？</p><pre>x*0.25</pre><p>(80) × 0.25 ≈ 20 万元</p><details><summary>假定应纳税暂时性差异120万元，未来适用税率25%，确认递延所得税负债多少？</summary>(120) × 0.25 ≈ 30 万元</details><h3>研究记录</h3><p>獐子岛案例提示，存货数量本身都可能难以观察。遇到突然的大额减值，先区分哪些原因？</p><p>列出原始数据、观察日期、计量单位和缺失项。改变一个假设，比较结论。将计算与解释分开保存，记录哪条证据会使你改变判断。</p>"
 },
 "sources": [
  [
   "证监会对獐子岛公司案作出行政处罚及市场禁入决定_中国证券监督管理委员会",
   "https://www.csrc.gov.cn/csrc/c100028/c1000756/content.shtml"
  ]
 ],
 "refs": "链接供案例背景或方法延伸阅读。练习数据均为模拟，未代表实际成交或投资建议。"
};
