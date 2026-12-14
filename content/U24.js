(window.FIN = window.FIN || {units:{}}).units.U24 = {
 "id": "U24",
 "title": "营运资本、资本预算与资本成本",
 "subtitle": "Working Capital & Liquidity · Capital Investments · Cost of Capital",
 "tagline": "案例推演与计算练习",
 "opening": "一家科技企业考虑终止开发新车。已花掉的研究经费能否成为继续投资的理由？",
 "points": [
  "CF-3",
  "CF-4",
  "CF-5"
 ],
 "lessons": [
  {
   "id": "U24-L01",
   "title": "现金转换周期",
   "minutes": 5,
   "html": "<div class=\"def\"><b>cash conversion cycle</b><br>Faster collection shortened the cash conversion cycle.</div><div class=\"hook\"><p>一家科技企业考虑终止开发新车。已花掉的研究经费能否成为继续投资的理由？</p></div><p>存货天数加应收天数再减应付天数，近似衡量垫资时间。</p><p>客户预付且供应商允许长账期时，结果可能为负。</p><h3>动手算 · 教学模拟</h3><p>存货60天，应收40天，应付35天，现金转换周期多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">60+(40)-35 ≈ 65 天</div></details><div class=\"muted small\">所属知识点 · 营运资本与流动性</div>",
   "checks": [
    "U24-CP-01"
   ]
  },
  {
   "id": "U24-L02",
   "title": "商业信用",
   "minutes": 4,
   "html": "<div class=\"def\"><b>trade credit</b><br>Trade credit delays the cash outflow.</div><p>供应商允许客户延期付款所提供的融资。</p><p>放弃早付折扣可能等于支付高额隐性利息，应按多获得的天数折算。</p><h3>模拟案例 · 阅读数据</h3><p>研发项目过去已花80万元，继续需投入100万元，一年后预计收回132万元，折现率10%。</p><details class=\"card\"><summary>回忆上一节 · 现金转换周期</summary><p>存货天数加应收天数再减应付天数，近似衡量垫资时间。客户预付且供应商允许长账期时，结果可能为负。</p></details><div class=\"muted small\">所属知识点 · 营运资本与流动性</div>",
   "checks": [
    "U24-CP-02"
   ]
  },
  {
   "id": "U24-L03",
   "title": "授信额度",
   "minutes": 4,
   "html": "<div class=\"def\"><b>credit line</b><br>A credit line provides temporary funding.</div><p>金融机构约定在一定条件下可动用的借款上限。</p><p>已使用额度、财务契约和到期日都会影响紧急情况下真正可提款的金额。</p><h3>想一想</h3><p>项目内部收益率和净现值冲突怎么办？</p><details class=\"card\"><summary>对照推理过程</summary><p>甲投10得15，乙投100得130，均一年后回款。折现率10%时甲回报率更高，乙净现值约18.18元高于甲的3.64元。互斥且资金充足时要考虑绝对增值。</p></details><details class=\"card\"><summary>回忆上一节 · 商业信用</summary><p>供应商允许客户延期付款所提供的融资。放弃早付折扣可能等于支付高额隐性利息，应按多获得的天数折算。</p></details><div class=\"muted small\">所属知识点 · 营运资本与流动性</div>",
   "checks": [
    "U24-CP-03"
   ]
  },
  {
   "id": "U24-L04",
   "title": "增量现金流",
   "minutes": 4,
   "html": "<div class=\"def\"><b>incremental cash flow</b><br>Incremental cash flow includes lost sales elsewhere.</div><p>采用方案与不采用方案之间未来现金收付的差额。</p><p>新车型若挤占旧车型销量，损失的旧业务贡献也应扣除。</p><details class=\"card\"><summary>回忆上一节 · 授信额度</summary><p>金融机构约定在一定条件下可动用的借款上限。已使用额度、财务契约和到期日都会影响紧急情况下真正可提款的金额。</p></details><div class=\"muted small\">所属知识点 · 资本投资与资本预算</div>",
   "checks": [
    "U24-CP-04"
   ]
  },
  {
   "id": "U24-L05",
   "title": "沉没成本",
   "minutes": 4,
   "html": "<div class=\"def\"><b>sunk cost</b><br>Past research spending is a sunk cost.</div><p>已经发生且无论选哪个方案都无法收回的支出。</p><p>上年已支付且不可退的调研费无需再次扣减，能转售的设备却有机会成本。</p><h3>模拟案例 · 拆解问题</h3><details class=\"card\"><summary>回看前面的推演</summary><p>研发项目过去已花80万元，继续需投入100万元，一年后预计收回132万元，折现率10%。</p></details><p>先不考虑已花的80万元，新增收款现值120万元，减投资后净现值20万元。</p><details class=\"card\"><summary>回忆上一节 · 增量现金流</summary><p>采用方案与不采用方案之间未来现金收付的差额。新车型若挤占旧车型销量，损失的旧业务贡献也应扣除。</p></details><div class=\"muted small\">所属知识点 · 资本投资与资本预算</div>",
   "checks": [
    "U24-CP-05"
   ]
  },
  {
   "id": "U24-L06",
   "title": "净现值",
   "minutes": 5,
   "html": "<div class=\"def\"><b>net present value</b><br>Positive net present value indicates modeled value creation.</div><p>把各期增量现金流按相应风险折现后求和，包含期初投资。</p><p>两个互斥项目规模不同，较高内部收益率可能只创造较小的绝对价值。</p><h3>想一想</h3><p>供应商折扣怎样换算？</p><details class=\"card\"><summary>对照推理过程</summary><p>十天内付款享2%折扣，否则三十天全付。放弃折扣相当于借98元二十天付2元，期间成本约2.04%，需要与同期限融资比较。</p></details><h3>动手算 · 教学模拟</h3><p>期初投入100万元，一年后唯一净流入132万元，折现率10%，净现值多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">(132) ÷ 1.1-100 ≈ 20 万元</div></details><div class=\"muted small\">所属知识点 · 资本投资与资本预算</div>",
   "checks": [
    "U24-CP-06"
   ]
  },
  {
   "id": "U24-L07",
   "title": "回收期",
   "minutes": 4,
   "html": "<div class=\"def\"><b>payback period</b><br>The payback period ignores later receipts.</div><p>累计项目现金流覆盖初始投入所需的时间。</p><p>简单算法忽略时间价值以及回收后的收支，适合补充判断流动性而非单独决定项目。</p><h3>模拟案例 · 验证假设</h3><details class=\"card\"><summary>回看前面的推演</summary><p>研发项目过去已花80万元，继续需投入100万元，一年后预计收回132万元，折现率10%。</p><p>先不考虑已花的80万元，新增收款现值120万元，减投资后净现值20万元。</p></details><p>若停止项目可立即出售设备取得25万元，而继续会放弃它，修正后增量价值为负5万元。</p><details class=\"card\"><summary>回忆上一节 · 净现值</summary><p>把各期增量现金流按相应风险折现后求和，包含期初投资。两个互斥项目规模不同，较高内部收益率可能只创造较小的绝对价值。</p></details><div class=\"muted small\">所属知识点 · 资本投资与资本预算</div>",
   "checks": [
    "U24-CP-07"
   ]
  },
  {
   "id": "U24-L08",
   "title": "实物期权",
   "minutes": 4,
   "html": "<div class=\"def\"><b>real option</b><br>A pilot plant creates a real option.</div><p>在信息更新后有权改变实际投资安排的灵活性。</p><p>先建设小型试验线并保留扩产选择，可以降低一次押注全部产能的风险。</p><h3>想一想</h3><p>资本成本中的权重怎么来？</p><details class=\"card\"><summary>对照推理过程</summary><p>若权益市值60、债务市值40，权益成本12%、税前债务成本5%、可抵税率25%，加权成本为8.7%。风险显著不同的项目不宜照搬。</p></details><details class=\"card\"><summary>回忆上一节 · 回收期</summary><p>累计项目现金流覆盖初始投入所需的时间。简单算法忽略时间价值以及回收后的收支，适合补充判断流动性而非单独决定项目。</p></details><div class=\"muted small\">所属知识点 · 资本投资与资本预算</div>",
   "checks": [
    "U24-CP-08"
   ]
  },
  {
   "id": "U24-L09",
   "title": "税盾",
   "minutes": 4,
   "html": "<div class=\"def\"><b>tax shield</b><br>Interest deductions produce a tax shield.</div><p>可税前扣除的费用减少所得税所产生的价值。</p><p>在利息可全额扣除且有足够应税利润的假设下，利息乘边际税率为当期节税额。</p><details class=\"card\"><summary>回忆上一节 · 实物期权</summary><p>在信息更新后有权改变实际投资安排的灵活性。先建设小型试验线并保留扩产选择，可以降低一次押注全部产能的风险。</p></details><div class=\"muted small\">所属知识点 · 资本成本</div>",
   "checks": [
    "U24-CP-09"
   ]
  },
  {
   "id": "U24-L10",
   "title": "加权平均资本成本",
   "minutes": 5,
   "html": "<div class=\"def\"><b>weighted average cost of capital</b><br>Project risk affects the weighted average cost of capital.</div><p>按目标市场价值权重合成权益成本和税后债务成本。</p><p>用于折现与企业整体风险相近的公司自由现金流，高风险新项目要单独评估。</p><h3>模拟案例 · 形成判断</h3><details class=\"card\"><summary>回看前面的推演</summary><p>研发项目过去已花80万元，继续需投入100万元，一年后预计收回132万元，折现率10%。</p><p>先不考虑已花的80万元，新增收款现值120万元，减投资后净现值20万元。</p><p>若停止项目可立即出售设备取得25万元，而继续会放弃它，修正后增量价值为负5万元。</p></details><p>记录哪些支出无法收回、哪些资源还可另用。还要比较分阶段试产和等待新信息的价值。</p><h3>回到开场问题</h3><p>一家科技企业考虑终止开发新车。已花掉的研究经费能否成为继续投资的理由？</p><div class=\"tip\">比较从今天起继续与停止的增量现金流。</div><p>复盘时排除两种误读：① 已投入越多越必须继续；② 只看首年销售额。用本节笔记记录你的判断依据。</p><div class=\"muted small\">所属知识点 · 资本成本</div>",
   "checks": [
    "U24-CP-10"
   ]
  }
 ],
 "questions": [
  {
   "id": "U24-CP-01",
   "type": "mc",
   "lesson": "U24-L01",
   "kp": "CF-3",
   "diff": 1,
   "stem": "哪一项最能解释 cash conversion cycle（现金转换周期）？",
   "options": [
    "可税前扣除的费用减少所得税所产生的价值",
    "存货天数加应收天数再减应付天数，近似衡量垫资时间",
    "供应商允许客户延期付款所提供的融资"
   ],
   "answer": 1,
   "explain": "存货天数加应收天数再减应付天数，近似衡量垫资时间。客户预付且供应商允许长账期时，结果可能为负。",
   "check": true
  },
  {
   "id": "U24-CP-02",
   "type": "mc",
   "lesson": "U24-L02",
   "kp": "CF-3",
   "diff": 1,
   "stem": "哪一项最能解释 trade credit（商业信用）？",
   "options": [
    "供应商允许客户延期付款所提供的融资",
    "采用方案与不采用方案之间未来现金收付的差额",
    "存货天数加应收天数再减应付天数，近似衡量垫资时间"
   ],
   "answer": 0,
   "explain": "供应商允许客户延期付款所提供的融资。放弃早付折扣可能等于支付高额隐性利息，应按多获得的天数折算。",
   "check": true
  },
  {
   "id": "U24-CP-03",
   "type": "mc",
   "lesson": "U24-L03",
   "kp": "CF-3",
   "diff": 1,
   "stem": "哪一项最能解释 credit line（授信额度）？",
   "options": [
    "可税前扣除的费用减少所得税所产生的价值",
    "把各期增量现金流按相应风险折现后求和，包含期初投资",
    "金融机构约定在一定条件下可动用的借款上限"
   ],
   "answer": 2,
   "explain": "金融机构约定在一定条件下可动用的借款上限。已使用额度、财务契约和到期日都会影响紧急情况下真正可提款的金额。",
   "check": true
  },
  {
   "id": "U24-CP-04",
   "type": "mc",
   "lesson": "U24-L04",
   "kp": "CF-4",
   "diff": 1,
   "stem": "哪一项最能解释 incremental cash flow（增量现金流）？",
   "options": [
    "累计项目现金流覆盖初始投入所需的时间",
    "采用方案与不采用方案之间未来现金收付的差额",
    "金融机构约定在一定条件下可动用的借款上限"
   ],
   "answer": 1,
   "explain": "采用方案与不采用方案之间未来现金收付的差额。新车型若挤占旧车型销量，损失的旧业务贡献也应扣除。",
   "check": true
  },
  {
   "id": "U24-CP-05",
   "type": "mc",
   "lesson": "U24-L05",
   "kp": "CF-4",
   "diff": 1,
   "stem": "哪一项最能解释 sunk cost（沉没成本）？",
   "options": [
    "按目标市场价值权重合成权益成本和税后债务成本",
    "已经发生且无论选哪个方案都无法收回的支出",
    "累计项目现金流覆盖初始投入所需的时间"
   ],
   "answer": 1,
   "explain": "已经发生且无论选哪个方案都无法收回的支出。上年已支付且不可退的调研费无需再次扣减，能转售的设备却有机会成本。",
   "check": true
  },
  {
   "id": "U24-CP-06",
   "type": "mc",
   "lesson": "U24-L06",
   "kp": "CF-4",
   "diff": 1,
   "stem": "哪一项最能解释 net present value（净现值）？",
   "options": [
    "累计项目现金流覆盖初始投入所需的时间",
    "把各期增量现金流按相应风险折现后求和，包含期初投资",
    "采用方案与不采用方案之间未来现金收付的差额"
   ],
   "answer": 1,
   "explain": "把各期增量现金流按相应风险折现后求和，包含期初投资。两个互斥项目规模不同，较高内部收益率可能只创造较小的绝对价值。",
   "check": true
  },
  {
   "id": "U24-CP-07",
   "type": "mc",
   "lesson": "U24-L07",
   "kp": "CF-4",
   "diff": 1,
   "stem": "哪一项最能解释 payback period（回收期）？",
   "options": [
    "已经发生且无论选哪个方案都无法收回的支出",
    "供应商允许客户延期付款所提供的融资",
    "累计项目现金流覆盖初始投入所需的时间"
   ],
   "answer": 2,
   "explain": "累计项目现金流覆盖初始投入所需的时间。简单算法忽略时间价值以及回收后的收支，适合补充判断流动性而非单独决定项目。",
   "check": true
  },
  {
   "id": "U24-CP-08",
   "type": "mc",
   "lesson": "U24-L08",
   "kp": "CF-4",
   "diff": 1,
   "stem": "哪一项最能解释 real option（实物期权）？",
   "options": [
    "在信息更新后有权改变实际投资安排的灵活性",
    "已经发生且无论选哪个方案都无法收回的支出",
    "可税前扣除的费用减少所得税所产生的价值"
   ],
   "answer": 0,
   "explain": "在信息更新后有权改变实际投资安排的灵活性。先建设小型试验线并保留扩产选择，可以降低一次押注全部产能的风险。",
   "check": true
  },
  {
   "id": "U24-CP-09",
   "type": "mc",
   "lesson": "U24-L09",
   "kp": "CF-5",
   "diff": 1,
   "stem": "哪一项最能解释 tax shield（税盾）？",
   "options": [
    "可税前扣除的费用减少所得税所产生的价值",
    "采用方案与不采用方案之间未来现金收付的差额",
    "供应商允许客户延期付款所提供的融资"
   ],
   "answer": 0,
   "explain": "可税前扣除的费用减少所得税所产生的价值。在利息可全额扣除且有足够应税利润的假设下，利息乘边际税率为当期节税额。",
   "check": true
  },
  {
   "id": "U24-CP-10",
   "type": "mc",
   "lesson": "U24-L10",
   "kp": "CF-5",
   "diff": 1,
   "stem": "哪一项最能解释 weighted average cost of capital（加权平均资本成本）？",
   "options": [
    "按目标市场价值权重合成权益成本和税后债务成本",
    "可税前扣除的费用减少所得税所产生的价值",
    "金融机构约定在一定条件下可动用的借款上限"
   ],
   "answer": 0,
   "explain": "按目标市场价值权重合成权益成本和税后债务成本。用于折现与企业整体风险相近的公司自由现金流，高风险新项目要单独评估。",
   "check": true
  },
  {
   "id": "U24-MC-01",
   "type": "mc",
   "lesson": "U24-L01",
   "kp": "CF-3",
   "diff": 2,
   "stem": "客户预付且供应商允许长账期时，结果可能为负。<br>这段话对应哪个概念？",
   "options": [
    "增量现金流",
    "沉没成本",
    "现金转换周期"
   ],
   "answer": 2,
   "explain": "<b>现金转换周期</b>。客户预付且供应商允许长账期时，结果可能为负。<br>现金转换周期：存货天数加应收天数再减应付天数，近似衡量垫资时间。<br>增量现金流：采用方案与不采用方案之间未来现金收付的差额。<br>沉没成本：已经发生且无论选哪个方案都无法收回的支出。"
  },
  {
   "id": "U24-MC-02",
   "type": "mc",
   "lesson": "U24-L02",
   "kp": "CF-3",
   "diff": 2,
   "stem": "放弃早付折扣可能等于支付高额隐性利息，应按多获得的天数折算。<br>这段话对应哪个概念？",
   "options": [
    "商业信用",
    "加权平均资本成本",
    "沉没成本"
   ],
   "answer": 0,
   "explain": "<b>商业信用</b>。放弃早付折扣可能等于支付高额隐性利息，应按多获得的天数折算。<br>商业信用：供应商允许客户延期付款所提供的融资。<br>沉没成本：已经发生且无论选哪个方案都无法收回的支出。<br>加权平均资本成本：按目标市场价值权重合成权益成本和税后债务成本。"
  },
  {
   "id": "U24-MC-03",
   "type": "mc",
   "lesson": "U24-L03",
   "kp": "CF-3",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>A credit line provides temporary funding.</i><br>其中的核心术语指什么？",
   "options": [
    "授信额度",
    "增量现金流",
    "商业信用"
   ],
   "answer": 0,
   "explain": "<b>授信额度</b>。已使用额度、财务契约和到期日都会影响紧急情况下真正可提款的金额。<br>商业信用：供应商允许客户延期付款所提供的融资。<br>授信额度：金融机构约定在一定条件下可动用的借款上限。<br>增量现金流：采用方案与不采用方案之间未来现金收付的差额。"
  },
  {
   "id": "U24-MC-04",
   "type": "mc",
   "lesson": "U24-L04",
   "kp": "CF-4",
   "diff": 2,
   "stem": "新车型若挤占旧车型销量，损失的旧业务贡献也应扣除。<br>这段话对应哪个概念？",
   "options": [
    "沉没成本",
    "加权平均资本成本",
    "增量现金流"
   ],
   "answer": 2,
   "explain": "<b>增量现金流</b>。新车型若挤占旧车型销量，损失的旧业务贡献也应扣除。<br>增量现金流：采用方案与不采用方案之间未来现金收付的差额。<br>沉没成本：已经发生且无论选哪个方案都无法收回的支出。<br>加权平均资本成本：按目标市场价值权重合成权益成本和税后债务成本。"
  },
  {
   "id": "U24-MC-05",
   "type": "mc",
   "lesson": "U24-L05",
   "kp": "CF-4",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Past cost no longer recoverable.",
   "options": [
    "sunk cost",
    "real option",
    "net present value"
   ],
   "answer": 0,
   "explain": "<b>沉没成本</b>。上年已支付且不可退的调研费无需再次扣减，能转售的设备却有机会成本。<br>沉没成本：已经发生且无论选哪个方案都无法收回的支出。<br>净现值：把各期增量现金流按相应风险折现后求和，包含期初投资。<br>实物期权：在信息更新后有权改变实际投资安排的灵活性。"
  },
  {
   "id": "U24-MC-06",
   "type": "mc",
   "lesson": "U24-L06",
   "kp": "CF-4",
   "diff": 2,
   "stem": "两个互斥项目规模不同，较高内部收益率可能只创造较小的绝对价值。<br>这段话对应哪个概念？",
   "options": [
    "加权平均资本成本",
    "净现值",
    "回收期"
   ],
   "answer": 1,
   "explain": "<b>净现值</b>。两个互斥项目规模不同，较高内部收益率可能只创造较小的绝对价值。<br>净现值：把各期增量现金流按相应风险折现后求和，包含期初投资。<br>回收期：累计项目现金流覆盖初始投入所需的时间。<br>加权平均资本成本：按目标市场价值权重合成权益成本和税后债务成本。"
  },
  {
   "id": "U24-MC-07",
   "type": "mc",
   "lesson": "U24-L07",
   "kp": "CF-4",
   "diff": 2,
   "stem": "简单算法忽略时间价值以及回收后的收支，适合补充判断流动性而非单独决定项目。<br>这段话对应哪个概念？",
   "options": [
    "净现值",
    "回收期",
    "实物期权"
   ],
   "answer": 1,
   "explain": "<b>回收期</b>。简单算法忽略时间价值以及回收后的收支，适合补充判断流动性而非单独决定项目。<br>净现值：把各期增量现金流按相应风险折现后求和，包含期初投资。<br>回收期：累计项目现金流覆盖初始投入所需的时间。<br>实物期权：在信息更新后有权改变实际投资安排的灵活性。"
  },
  {
   "id": "U24-MC-08",
   "type": "mc",
   "lesson": "U24-L08",
   "kp": "CF-4",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>A pilot plant creates a real option.</i><br>其中的核心术语指什么？",
   "options": [
    "实物期权",
    "加权平均资本成本",
    "现金转换周期"
   ],
   "answer": 0,
   "explain": "<b>实物期权</b>。先建设小型试验线并保留扩产选择，可以降低一次押注全部产能的风险。<br>现金转换周期：存货天数加应收天数再减应付天数，近似衡量垫资时间。<br>实物期权：在信息更新后有权改变实际投资安排的灵活性。<br>加权平均资本成本：按目标市场价值权重合成权益成本和税后债务成本。"
  },
  {
   "id": "U24-MC-09",
   "type": "mc",
   "lesson": "U24-L09",
   "kp": "CF-5",
   "diff": 2,
   "stem": "在利息可全额扣除且有足够应税利润的假设下，利息乘边际税率为当期节税额。<br>这段话对应哪个概念？",
   "options": [
    "税盾",
    "实物期权",
    "加权平均资本成本"
   ],
   "answer": 0,
   "explain": "<b>税盾</b>。在利息可全额扣除且有足够应税利润的假设下，利息乘边际税率为当期节税额。<br>实物期权：在信息更新后有权改变实际投资安排的灵活性。<br>税盾：可税前扣除的费用减少所得税所产生的价值。<br>加权平均资本成本：按目标市场价值权重合成权益成本和税后债务成本。"
  },
  {
   "id": "U24-MC-10",
   "type": "mc",
   "lesson": "U24-L10",
   "kp": "CF-5",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Market weighted required return on financing sources.",
   "options": [
    "trade credit",
    "net present value",
    "weighted average cost of capital"
   ],
   "answer": 2,
   "explain": "<b>加权平均资本成本</b>。用于折现与企业整体风险相近的公司自由现金流，高风险新项目要单独评估。<br>商业信用：供应商允许客户延期付款所提供的融资。<br>净现值：把各期增量现金流按相应风险折现后求和，包含期初投资。<br>加权平均资本成本：按目标市场价值权重合成权益成本和税后债务成本。"
  },
  {
   "id": "U24-CS-01",
   "type": "mc",
   "lesson": "U24-L10",
   "kp": "CF-5",
   "diff": 3,
   "stem": "对本案例「营运资本、资本预算与资本成本」，最合理的判断是什么？",
   "options": [
    "只看首年销售额",
    "比较从今天起继续与停止的增量现金流",
    "已投入越多越必须继续"
   ],
   "answer": 1,
   "explain": "比较从今天起继续与停止的增量现金流。存货天数加应收天数再减应付天数，近似衡量垫资时间。客户预付且供应商允许长账期时，结果可能为负。",
   "caseId": "main"
  },
  {
   "id": "U24-CS-02",
   "type": "mc",
   "lesson": "U24-L01",
   "kp": "CF-3",
   "diff": 2,
   "stem": "存货60天，应收40天，应付35天，现金转换周期多少？",
   "options": [
    "52天",
    "39天",
    "65天"
   ],
   "answer": 2,
   "explain": "60+(40)-35 ≈ 65 天",
   "caseId": "main"
  },
  {
   "id": "U24-NUM-01",
   "kp": "CF-3",
   "type": "num",
   "lesson": "U24-L01",
   "stem": "存货60天，应收55天，应付35天，现金转换周期多少？ 输入数值，保留两位小数。",
   "answer": 80.0,
   "tol": 0.00501,
   "unit": "天",
   "explain": "60+(55)-35 ≈ 80 天",
   "diff": 2
  },
  {
   "id": "U24-CS-03",
   "type": "mc",
   "lesson": "U24-L06",
   "kp": "CF-4",
   "diff": 2,
   "stem": "期初投入100万元，一年后唯一净流入132万元，折现率10%，净现值多少？",
   "options": [
    "24万元",
    "20万元",
    "16万元"
   ],
   "answer": 1,
   "explain": "(132) ÷ 1.1-100 ≈ 20 万元",
   "caseId": "main"
  },
  {
   "id": "U24-NUM-02",
   "kp": "CF-4",
   "type": "num",
   "lesson": "U24-L06",
   "stem": "期初投入100万元，一年后唯一净流入99万元，折现率10%，净现值多少？ 输入数值，保留两位小数。",
   "answer": -10.0,
   "tol": 0.00501,
   "unit": "万元",
   "explain": "(99) ÷ 1.1-100 ≈ -10 万元",
   "diff": 2
  },
  {
   "id": "U24-OPEN-01",
   "type": "open",
   "kp": "CF-5",
   "lesson": "U24-L10",
   "diff": 3,
   "stem": "一家科技企业考虑终止开发新车。已花掉的研究经费能否成为继续投资的理由？请用两条证据回应「已投入越多越必须继续」，并指出还需要哪些数据。",
   "reference": "比较从今天起继续与停止的增量现金流。<br>研发项目过去已花80万元，继续需投入100万元，一年后预计收回132万元，折现率10%。<br>先不考虑已花的80万元，新增收款现值120万元，减投资后净现值20万元。<br>若停止项目可立即出售设备取得25万元，而继续会放弃它，修正后增量价值为负5万元。<br>记录哪些支出无法收回、哪些资源还可另用。还要比较分阶段试产和等待新信息的价值。<br>可交付成果：★ NPV/IRR/回收期 + 敏感性分析与龙卷风图"
  }
 ],
 "cards": [
  {
   "id": "U24-C-01",
   "lesson": "U24-L01",
   "front": "客户预付且供应商允许长账期时，结果可能为负。<br>这里最相关的概念是什么？",
   "back": "<b>现金转换周期</b> · cash conversion cycle /ˈkæʃ kənˈvɝʒən ˈsaɪkəl/<br>存货天数加应收天数再减应付天数，近似衡量垫资时间。"
  },
  {
   "id": "U24-C-02",
   "lesson": "U24-L02",
   "front": "放弃早付折扣可能等于支付高额隐性利息，应按多获得的天数折算。<br>这里最相关的概念是什么？",
   "back": "<b>商业信用</b> · trade credit /ˈtɹeɪd ˈkɹɛdət/<br>供应商允许客户延期付款所提供的融资。"
  },
  {
   "id": "U24-C-03",
   "lesson": "U24-L03",
   "front": "已使用额度、财务契约和到期日都会影响紧急情况下真正可提款的金额。<br>这里最相关的概念是什么？",
   "back": "<b>授信额度</b> · credit line /ˈkɹɛdət ˈlaɪn/<br>金融机构约定在一定条件下可动用的借款上限。"
  },
  {
   "id": "U24-C-04",
   "lesson": "U24-L04",
   "front": "新车型若挤占旧车型销量，损失的旧业务贡献也应扣除。<br>这里最相关的概念是什么？",
   "back": "<b>增量现金流</b> · incremental cash flow /ˌɪnkɹəˈmɛntəl ˈkæʃ ˈfloʊ/<br>采用方案与不采用方案之间未来现金收付的差额。"
  },
  {
   "id": "U24-C-05",
   "lesson": "U24-L05",
   "front": "上年已支付且不可退的调研费无需再次扣减，能转售的设备却有机会成本。<br>这里最相关的概念是什么？",
   "back": "<b>沉没成本</b> · sunk cost /sʌŋk ˈkɑst/<br>已经发生且无论选哪个方案都无法收回的支出。"
  },
  {
   "id": "U24-C-06",
   "lesson": "U24-L06",
   "front": "两个互斥项目规模不同，较高内部收益率可能只创造较小的绝对价值。<br>这里最相关的概念是什么？",
   "back": "<b>净现值</b> · net present value /ˈnɛt ˈpɹɛzənt ˈvælju/<br>把各期增量现金流按相应风险折现后求和，包含期初投资。"
  },
  {
   "id": "U24-C-07",
   "lesson": "U24-L07",
   "front": "简单算法忽略时间价值以及回收后的收支，适合补充判断流动性而非单独决定项目。<br>这里最相关的概念是什么？",
   "back": "<b>回收期</b> · payback period /ˈpeɪˌbæk ˈpɪɹiəd/<br>累计项目现金流覆盖初始投入所需的时间。"
  },
  {
   "id": "U24-C-08",
   "lesson": "U24-L08",
   "front": "先建设小型试验线并保留扩产选择，可以降低一次押注全部产能的风险。<br>这里最相关的概念是什么？",
   "back": "<b>实物期权</b> · real option /ˈɹil ˈɑpʃən/<br>在信息更新后有权改变实际投资安排的灵活性。"
  },
  {
   "id": "U24-C-09",
   "lesson": "U24-L09",
   "front": "在利息可全额扣除且有足够应税利润的假设下，利息乘边际税率为当期节税额。<br>这里最相关的概念是什么？",
   "back": "<b>税盾</b> · tax shield /ˈtæks ˈʃild/<br>可税前扣除的费用减少所得税所产生的价值。"
  },
  {
   "id": "U24-C-10",
   "lesson": "U24-L10",
   "front": "用于折现与企业整体风险相近的公司自由现金流，高风险新项目要单独评估。<br>这里最相关的概念是什么？",
   "back": "<b>加权平均资本成本</b> · weighted average cost of capital /ˈweɪtɪd ˈævɝɪdʒ ˈkɑst əv ˈkæpətəl/<br>按目标市场价值权重合成权益成本和税后债务成本。"
  }
 ],
 "terms": [
  {
   "id": "T-U24-01",
   "kp": "CF-3",
   "lesson": "U24-L01",
   "zh": "现金转换周期",
   "en": "cash conversion cycle",
   "ipa": "/ˈkæʃ kənˈvɝʒən ˈsaɪkəl/",
   "def_zh": "存货天数加应收天数再减应付天数，近似衡量垫资时间。客户预付且供应商允许长账期时，结果可能为负。",
   "def_en": "Inventory days plus receivable days less payable days.",
   "ex": "Faster collection shortened the cash conversion cycle."
  },
  {
   "id": "T-U24-02",
   "kp": "CF-3",
   "lesson": "U24-L02",
   "zh": "商业信用",
   "en": "trade credit",
   "ipa": "/ˈtɹeɪd ˈkɹɛdət/",
   "def_zh": "供应商允许客户延期付款所提供的融资。放弃早付折扣可能等于支付高额隐性利息，应按多获得的天数折算。",
   "def_en": "Financing provided through delayed payment to suppliers.",
   "ex": "Trade credit delays the cash outflow."
  },
  {
   "id": "T-U24-03",
   "kp": "CF-3",
   "lesson": "U24-L03",
   "zh": "授信额度",
   "en": "credit line",
   "ipa": "/ˈkɹɛdət ˈlaɪn/",
   "def_zh": "金融机构约定在一定条件下可动用的借款上限。已使用额度、财务契约和到期日都会影响紧急情况下真正可提款的金额。",
   "def_en": "Conditional borrowing facility.",
   "ex": "A credit line provides temporary funding."
  },
  {
   "id": "T-U24-04",
   "kp": "CF-4",
   "lesson": "U24-L04",
   "zh": "增量现金流",
   "en": "incremental cash flow",
   "ipa": "/ˌɪnkɹəˈmɛntəl ˈkæʃ ˈfloʊ/",
   "def_zh": "采用方案与不采用方案之间未来现金收付的差额。新车型若挤占旧车型销量，损失的旧业务贡献也应扣除。",
   "def_en": "Difference in future cash between alternatives.",
   "ex": "Incremental cash flow includes lost sales elsewhere."
  },
  {
   "id": "T-U24-05",
   "kp": "CF-4",
   "lesson": "U24-L05",
   "zh": "沉没成本",
   "en": "sunk cost",
   "ipa": "/sʌŋk ˈkɑst/",
   "def_zh": "已经发生且无论选哪个方案都无法收回的支出。上年已支付且不可退的调研费无需再次扣减，能转售的设备却有机会成本。",
   "def_en": "Past cost no longer recoverable.",
   "ex": "Past research spending is a sunk cost."
  },
  {
   "id": "T-U24-06",
   "kp": "CF-4",
   "lesson": "U24-L06",
   "zh": "净现值",
   "en": "net present value",
   "ipa": "/ˈnɛt ˈpɹɛzənt ˈvælju/",
   "def_zh": "把各期增量现金流按相应风险折现后求和，包含期初投资。两个互斥项目规模不同，较高内部收益率可能只创造较小的绝对价值。",
   "def_en": "Sum of discounted incremental cash flows.",
   "ex": "Positive net present value indicates modeled value creation."
  },
  {
   "id": "T-U24-07",
   "kp": "CF-4",
   "lesson": "U24-L07",
   "zh": "回收期",
   "en": "payback period",
   "ipa": "/ˈpeɪˌbæk ˈpɪɹiəd/",
   "def_zh": "累计项目现金流覆盖初始投入所需的时间。简单算法忽略时间价值以及回收后的收支，适合补充判断流动性而非单独决定项目。",
   "def_en": "Time to recover initial investment.",
   "ex": "The payback period ignores later receipts."
  },
  {
   "id": "T-U24-08",
   "kp": "CF-4",
   "lesson": "U24-L08",
   "zh": "实物期权",
   "en": "real option",
   "ipa": "/ˈɹil ˈɑpʃən/",
   "def_zh": "在信息更新后有权改变实际投资安排的灵活性。先建设小型试验线并保留扩产选择，可以降低一次押注全部产能的风险。",
   "def_en": "Flexibility to change a physical investment decision.",
   "ex": "A pilot plant creates a real option."
  },
  {
   "id": "T-U24-09",
   "kp": "CF-5",
   "lesson": "U24-L09",
   "zh": "税盾",
   "en": "tax shield",
   "ipa": "/ˈtæks ˈʃild/",
   "def_zh": "可税前扣除的费用减少所得税所产生的价值。在利息可全额扣除且有足够应税利润的假设下，利息乘边际税率为当期节税额。",
   "def_en": "Tax savings from deductible expenses.",
   "ex": "Interest deductions produce a tax shield."
  },
  {
   "id": "T-U24-10",
   "kp": "CF-5",
   "lesson": "U24-L10",
   "zh": "加权平均资本成本",
   "en": "weighted average cost of capital",
   "ipa": "/ˈweɪtɪd ˈævɝɪdʒ ˈkɑst əv ˈkæpətəl/",
   "def_zh": "按目标市场价值权重合成权益成本和税后债务成本。用于折现与企业整体风险相近的公司自由现金流，高风险新项目要单独评估。",
   "def_en": "Market weighted required return on financing sources.",
   "ex": "Project risk affects the weighted average cost of capital."
  }
 ],
 "cases": {
  "main": "一家科技企业考虑终止开发新车。已花掉的研究经费能否成为继续投资的理由？<br>以下为教学模拟，按各题独立给定的数据作答。"
 },
 "summary": "<h1>营运资本、资本预算与资本成本</h1><p>一家科技企业考虑终止开发新车。已花掉的研究经费能否成为继续投资的理由？</p><div class=\"tip\">比较从今天起继续与停止的增量现金流。</div><p><b>现金转换周期</b>　存货天数加应收天数再减应付天数，近似衡量垫资时间。</p><p><b>商业信用</b>　供应商允许客户延期付款所提供的融资。</p><p><b>授信额度</b>　金融机构约定在一定条件下可动用的借款上限。</p><p><b>增量现金流</b>　采用方案与不采用方案之间未来现金收付的差额。</p><p><b>沉没成本</b>　已经发生且无论选哪个方案都无法收回的支出。</p><p><b>净现值</b>　把各期增量现金流按相应风险折现后求和，包含期初投资。</p><p><b>回收期</b>　累计项目现金流覆盖初始投入所需的时间。</p><p><b>实物期权</b>　在信息更新后有权改变实际投资安排的灵活性。</p><p><b>税盾</b>　可税前扣除的费用减少所得税所产生的价值。</p><p><b>加权平均资本成本</b>　按目标市场价值权重合成权益成本和税后债务成本。</p><p>存货60天，应收40天，应付35天，现金转换周期多少？</p><div class=\"formula\">60+(40)-35 ≈ 65 天</div><p>期初投入100万元，一年后唯一净流入132万元，折现率10%，净现值多少？</p><div class=\"formula\">(132) ÷ 1.1-100 ≈ 20 万元</div><h3>案例复盘 · 教学模拟</h3><p>研发项目过去已花80万元，继续需投入100万元，一年后预计收回132万元，折现率10%。</p><p>先不考虑已花的80万元，新增收款现值120万元，减投资后净现值20万元。</p><p>若停止项目可立即出售设备取得25万元，而继续会放弃它，修正后增量价值为负5万元。</p><p>记录哪些支出无法收回、哪些资源还可另用。还要比较分阶段试产和等待新信息的价值。</p>",
 "weekend": {
  "minutes": 90,
  "html": "<h3>★ NPV/IRR/回收期 + 敏感性分析与龙卷风图</h3><p>先用以下模拟数据做两个独立的单元测试，再接入真实材料。公式中 x 代表题目变化的参数，** 表示乘方。</p><p>存货60天，应收40天，应付35天，现金转换周期多少？</p><pre>60+x-35</pre><p>60+(40)-35 ≈ 65 天</p><details><summary>存货60天，应收55天，应付35天，现金转换周期多少？</summary>60+(55)-35 ≈ 80 天</details><p>期初投入100万元，一年后唯一净流入132万元，折现率10%，净现值多少？</p><pre>x/1.1-100</pre><p>(132) ÷ 1.1-100 ≈ 20 万元</p><details><summary>期初投入100万元，一年后唯一净流入99万元，折现率10%，净现值多少？</summary>(99) ÷ 1.1-100 ≈ -10 万元</details><h3>研究记录</h3><p>一家科技企业考虑终止开发新车。已花掉的研究经费能否成为继续投资的理由？</p><p>列出原始数据、观察日期、计量单位和缺失项。改变一个假设，比较结论。将计算与解释分开保存，记录哪条证据会使你改变判断。</p>"
 },
 "sources": [
  [
   "Corporate Finance Lecture Notes",
   "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/cflect.htm"
  ]
 ],
 "refs": "链接供案例背景或方法延伸阅读。练习数据均为模拟，未代表实际成交或投资建议。"
};
