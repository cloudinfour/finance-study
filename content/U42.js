(window.FIN = window.FIN || {units:{}}).units.U42 = {
 "id": "U42",
 "title": "股利回购与并购重组",
 "subtitle": "Payout Policy · M&A & Restructuring",
 "tagline": "案例推演与计算练习",
 "opening": "一家现金流稳定的企业同时宣布高分红和收购。如何判断两笔资金用途是否相互挤压？",
 "points": [
  "CF-7",
  "CF-8"
 ],
 "lessons": [
  {
   "id": "U42-L01",
   "title": "现金股利",
   "minutes": 4,
   "html": "<div class=\"def\"><b>cash dividend</b><br>A cash dividend reduces corporate cash.</div><div class=\"hook\"><p>一家现金流稳定的企业同时宣布高分红和收购。如何判断两笔资金用途是否相互挤压？</p></div><p>公司向股东分配的现金，通常按持有股份计算。</p><p>除息后公司可用现金减少，分析总回报时要把现金和价格变化放在一起。</p><div class=\"muted small\">所属知识点 · 股利与股票回购</div>",
   "checks": [
    "U42-CP-01"
   ]
  },
  {
   "id": "U42-L02",
   "title": "股息率",
   "minutes": 5,
   "html": "<div class=\"def\"><b>dividend yield</b><br>A falling price lifted the dividend yield.</div><p>年度每股现金股利除以对应股价。</p><p>股价急跌也会使历史股息率升高，先检查未来分红能否由持续现金流支持。</p><h3>模拟案例 · 阅读数据</h3><p>公司全年经营现金流100亿元，维持设备需45亿元，计划分红40亿元，另有收购首付款30亿元。</p><h3>动手算 · 教学模拟</h3><p>稳定现金股利每股2元，股价40元，过去一年股息率多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">200 ÷ (40) ≈ 5 %</div></details><div class=\"muted small\">所属知识点 · 股利与股票回购</div>",
   "checks": [
    "U42-CP-02"
   ]
  },
  {
   "id": "U42-L03",
   "title": "股票回购",
   "minutes": 4,
   "html": "<div class=\"def\"><b>share repurchase</b><br>A share repurchase reduced outstanding shares.</div><p>公司出资买回本公司股份的行为。</p><p>股数减少可能机械抬高每股盈利，若支付明显高于内在价值的价格，剩余股东仍可能受损。</p><h3>想一想</h3><p>现金分红与回购怎样比较？</p><details class=\"card\"><summary>对照推理过程</summary><p>企业有100股、可分配现金100元。每股分1元与按20元回购5股都支出100元，但剩余股份数、持有人现金分配及税费不同。</p></details><details class=\"card\"><summary>回忆上一节 · 股息率</summary><p>年度每股现金股利除以对应股价。股价急跌也会使历史股息率升高，先检查未来分红能否由持续现金流支持。</p></details><div class=\"muted small\">所属知识点 · 股利与股票回购</div>",
   "checks": [
    "U42-CP-03"
   ]
  },
  {
   "id": "U42-L04",
   "title": "股利覆盖倍数",
   "minutes": 4,
   "html": "<div class=\"def\"><b>dividend coverage</b><br>Capital spending weakened dividend coverage.</div><p>可用于分配的盈利或现金流除以现金股利，需指明分子。</p><p>净利润覆盖两倍但现金只覆盖一半时，要查大额资本支出与到期负债。</p><details class=\"card\"><summary>回忆上一节 · 股票回购</summary><p>公司出资买回本公司股份的行为。股数减少可能机械抬高每股盈利，若支付明显高于内在价值的价格，剩余股东仍可能受损。</p></details><div class=\"muted small\">所属知识点 · 股利与股票回购</div>",
   "checks": [
    "U42-CP-04"
   ]
  },
  {
   "id": "U42-L05",
   "title": "股利无关命题",
   "minutes": 4,
   "html": "<div class=\"def\"><b>dividend irrelevance</b><br>Dividend irrelevance relies on restrictive assumptions.</div><p>在投资政策固定、无税无摩擦等理想假设下，分配方式本身不会创造额外价值。</p><p>现实中的税负、信号与代理问题可能改变结论。</p><h3>模拟案例 · 拆解问题</h3><details class=\"card\"><summary>回看前面的推演</summary><p>公司全年经营现金流100亿元，维持设备需45亿元，计划分红40亿元，另有收购首付款30亿元。</p></details><p>扣维持性支出后余55亿元，支付股利后仅余15亿元。若无其他来源，收购付款尚差15亿元。</p><details class=\"card\"><summary>回忆上一节 · 股利覆盖倍数</summary><p>可用于分配的盈利或现金流除以现金股利，需指明分子。净利润覆盖两倍但现金只覆盖一半时，要查大额资本支出与到期负债。</p></details><div class=\"muted small\">所属知识点 · 股利与股票回购</div>",
   "checks": [
    "U42-CP-05"
   ]
  },
  {
   "id": "U42-L06",
   "title": "收购溢价",
   "minutes": 4,
   "html": "<div class=\"def\"><b>acquisition premium</b><br>The acquisition premium consumed expected savings.</div><p>收购报价超过目标公司未受消息影响时基准价值的部分。</p><p>若基准股价已反映传闻，计算结果会低估实际加价幅度。</p><h3>想一想</h3><p>换股并购如何看稀释？</p><details class=\"card\"><summary>对照推理过程</summary><p>若原股数100、原盈利100，新增20股并获得10利润，每股收益从1降至约0.92。是否值得还取决于未来协同和支付代价。</p></details><details class=\"card\"><summary>回忆上一节 · 股利无关命题</summary><p>在投资政策固定、无税无摩擦等理想假设下，分配方式本身不会创造额外价值。现实中的税负、信号与代理问题可能改变结论。</p></details><div class=\"muted small\">所属知识点 · 并购与公司重组</div>",
   "checks": [
    "U42-CP-06"
   ]
  },
  {
   "id": "U42-L07",
   "title": "协同效应",
   "minutes": 5,
   "html": "<div class=\"def\"><b>synergy</b><br>Shared distribution created synergy.</div><p>合并后价值相对两家公司独立价值之和的增量。</p><p>共同采购节省的税后成本要扣整合费用并按实现时间折现，不能只列管理层目标。</p><h3>模拟案例 · 验证假设</h3><details class=\"card\"><summary>回看前面的推演</summary><p>公司全年经营现金流100亿元，维持设备需45亿元，计划分红40亿元，另有收购首付款30亿元。</p><p>扣维持性支出后余55亿元，支付股利后仅余15亿元。若无其他来源，收购付款尚差15亿元。</p></details><p>即使收购能使下一年每股收益上升，仍需比较未来协同现值与溢价、整合费和追加资本开支。</p><h3>动手算 · 教学模拟</h3><p>税后协同现值80亿元，整合成本现值15亿元，收购溢价45亿元，收购方净增值多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">65-(45) ≈ 20 亿元</div></details><div class=\"muted small\">所属知识点 · 并购与公司重组</div>",
   "checks": [
    "U42-CP-07"
   ]
  },
  {
   "id": "U42-L08",
   "title": "每股收益增厚",
   "minutes": 4,
   "html": "<div class=\"def\"><b>accretion</b><br>Earnings accretion need not create value.</div><p>交易后每股收益较独立经营基准提高。</p><p>低息借款或估值倍数差也能形成这种现象，应再比较收购成本与新增现金流现值。</p><h3>想一想</h3><p>分拆是否创造价值？</p><details class=\"card\"><summary>对照推理过程</summary><p>把存续公司和分拆业务各自经营现金流相加，扣除新增总部成本和一次性费用，再与原合并体系对照，避免把会计范围变化当成新增利润。</p></details><details class=\"card\"><summary>回忆上一节 · 协同效应</summary><p>合并后价值相对两家公司独立价值之和的增量。共同采购节省的税后成本要扣整合费用并按实现时间折现，不能只列管理层目标。</p></details><div class=\"muted small\">所属知识点 · 并购与公司重组</div>",
   "checks": [
    "U42-CP-08"
   ]
  },
  {
   "id": "U42-L09",
   "title": "业务剥离",
   "minutes": 4,
   "html": "<div class=\"def\"><b>divestiture</b><br>The divestiture released capital.</div><p>企业出售或移出某项业务以调整资本配置。</p><p>评价交易要把收到的对价与失去的未来现金流、遗留总部成本一起比较。</p><details class=\"card\"><summary>回忆上一节 · 每股收益增厚</summary><p>交易后每股收益较独立经营基准提高。低息借款或估值倍数差也能形成这种现象，应再比较收购成本与新增现金流现值。</p></details><div class=\"muted small\">所属知识点 · 并购与公司重组</div>",
   "checks": [
    "U42-CP-09"
   ]
  },
  {
   "id": "U42-L10",
   "title": "分拆",
   "minutes": 5,
   "html": "<div class=\"def\"><b>spin off</b><br>The spin off separated two businesses.</div><p>企业将业务独立并把新实体股份分配给原股东的安排之一。</p><p>分拆后应把两家价值合计并扣新增管理成本，不能只看原公司的股价。</p><h3>模拟案例 · 形成判断</h3><details class=\"card\"><summary>回看前面的推演</summary><p>公司全年经营现金流100亿元，维持设备需45亿元，计划分红40亿元，另有收购首付款30亿元。</p><p>扣维持性支出后余55亿元，支付股利后仅余15亿元。若无其他来源，收购付款尚差15亿元。</p><p>即使收购能使下一年每股收益上升，仍需比较未来协同现值与溢价、整合费和追加资本开支。</p></details><p>分别模拟减少回购、延期收购和外部融资，记录各方案对债务压力与股东现金分配的影响。</p><h3>回到开场问题</h3><p>一家现金流稳定的企业同时宣布高分红和收购。如何判断两笔资金用途是否相互挤压？</p><div class=\"tip\">重建维持性投资后的现金预算和收购回报。</div><p>复盘时排除两种误读：① 每股收益增加就等于并购创造价值；② 借款分红永远可以持续。用本节笔记记录你的判断依据。</p><div class=\"muted small\">所属知识点 · 并购与公司重组</div>",
   "checks": [
    "U42-CP-10"
   ]
  }
 ],
 "questions": [
  {
   "id": "U42-CP-01",
   "type": "mc",
   "lesson": "U42-L01",
   "kp": "CF-7",
   "diff": 1,
   "stem": "哪一项最能解释 cash dividend（现金股利）？",
   "options": [
    "年度每股现金股利除以对应股价",
    "企业将业务独立并把新实体股份分配给原股东的安排之一",
    "公司向股东分配的现金，通常按持有股份计算"
   ],
   "answer": 2,
   "explain": "公司向股东分配的现金，通常按持有股份计算。除息后公司可用现金减少，分析总回报时要把现金和价格变化放在一起。",
   "check": true
  },
  {
   "id": "U42-CP-02",
   "type": "mc",
   "lesson": "U42-L02",
   "kp": "CF-7",
   "diff": 1,
   "stem": "哪一项最能解释 dividend yield（股息率）？",
   "options": [
    "在投资政策固定、无税无摩擦等理想假设下，分配方式本身不会创造额外价值",
    "年度每股现金股利除以对应股价",
    "公司向股东分配的现金，通常按持有股份计算"
   ],
   "answer": 1,
   "explain": "年度每股现金股利除以对应股价。股价急跌也会使历史股息率升高，先检查未来分红能否由持续现金流支持。",
   "check": true
  },
  {
   "id": "U42-CP-03",
   "type": "mc",
   "lesson": "U42-L03",
   "kp": "CF-7",
   "diff": 1,
   "stem": "哪一项最能解释 share repurchase（股票回购）？",
   "options": [
    "交易后每股收益较独立经营基准提高",
    "企业将业务独立并把新实体股份分配给原股东的安排之一",
    "公司出资买回本公司股份的行为"
   ],
   "answer": 2,
   "explain": "公司出资买回本公司股份的行为。股数减少可能机械抬高每股盈利，若支付明显高于内在价值的价格，剩余股东仍可能受损。",
   "check": true
  },
  {
   "id": "U42-CP-04",
   "type": "mc",
   "lesson": "U42-L04",
   "kp": "CF-7",
   "diff": 1,
   "stem": "哪一项最能解释 dividend coverage（股利覆盖倍数）？",
   "options": [
    "公司向股东分配的现金，通常按持有股份计算",
    "收购报价超过目标公司未受消息影响时基准价值的部分",
    "可用于分配的盈利或现金流除以现金股利，需指明分子"
   ],
   "answer": 2,
   "explain": "可用于分配的盈利或现金流除以现金股利，需指明分子。净利润覆盖两倍但现金只覆盖一半时，要查大额资本支出与到期负债。",
   "check": true
  },
  {
   "id": "U42-CP-05",
   "type": "mc",
   "lesson": "U42-L05",
   "kp": "CF-7",
   "diff": 1,
   "stem": "哪一项最能解释 dividend irrelevance（股利无关命题）？",
   "options": [
    "合并后价值相对两家公司独立价值之和的增量",
    "收购报价超过目标公司未受消息影响时基准价值的部分",
    "在投资政策固定、无税无摩擦等理想假设下，分配方式本身不会创造额外价值"
   ],
   "answer": 2,
   "explain": "在投资政策固定、无税无摩擦等理想假设下，分配方式本身不会创造额外价值。现实中的税负、信号与代理问题可能改变结论。",
   "check": true
  },
  {
   "id": "U42-CP-06",
   "type": "mc",
   "lesson": "U42-L06",
   "kp": "CF-8",
   "diff": 1,
   "stem": "哪一项最能解释 acquisition premium（收购溢价）？",
   "options": [
    "年度每股现金股利除以对应股价",
    "合并后价值相对两家公司独立价值之和的增量",
    "收购报价超过目标公司未受消息影响时基准价值的部分"
   ],
   "answer": 2,
   "explain": "收购报价超过目标公司未受消息影响时基准价值的部分。若基准股价已反映传闻，计算结果会低估实际加价幅度。",
   "check": true
  },
  {
   "id": "U42-CP-07",
   "type": "mc",
   "lesson": "U42-L07",
   "kp": "CF-8",
   "diff": 1,
   "stem": "哪一项最能解释 synergy（协同效应）？",
   "options": [
    "合并后价值相对两家公司独立价值之和的增量",
    "收购报价超过目标公司未受消息影响时基准价值的部分",
    "年度每股现金股利除以对应股价"
   ],
   "answer": 0,
   "explain": "合并后价值相对两家公司独立价值之和的增量。共同采购节省的税后成本要扣整合费用并按实现时间折现，不能只列管理层目标。",
   "check": true
  },
  {
   "id": "U42-CP-08",
   "type": "mc",
   "lesson": "U42-L08",
   "kp": "CF-8",
   "diff": 1,
   "stem": "哪一项最能解释 accretion（每股收益增厚）？",
   "options": [
    "公司向股东分配的现金，通常按持有股份计算",
    "交易后每股收益较独立经营基准提高",
    "企业出售或移出某项业务以调整资本配置"
   ],
   "answer": 1,
   "explain": "交易后每股收益较独立经营基准提高。低息借款或估值倍数差也能形成这种现象，应再比较收购成本与新增现金流现值。",
   "check": true
  },
  {
   "id": "U42-CP-09",
   "type": "mc",
   "lesson": "U42-L09",
   "kp": "CF-8",
   "diff": 1,
   "stem": "哪一项最能解释 divestiture（业务剥离）？",
   "options": [
    "企业出售或移出某项业务以调整资本配置",
    "合并后价值相对两家公司独立价值之和的增量",
    "年度每股现金股利除以对应股价"
   ],
   "answer": 0,
   "explain": "企业出售或移出某项业务以调整资本配置。评价交易要把收到的对价与失去的未来现金流、遗留总部成本一起比较。",
   "check": true
  },
  {
   "id": "U42-CP-10",
   "type": "mc",
   "lesson": "U42-L10",
   "kp": "CF-8",
   "diff": 1,
   "stem": "哪一项最能解释 spin off（分拆）？",
   "options": [
    "收购报价超过目标公司未受消息影响时基准价值的部分",
    "企业将业务独立并把新实体股份分配给原股东的安排之一",
    "可用于分配的盈利或现金流除以现金股利，需指明分子"
   ],
   "answer": 1,
   "explain": "企业将业务独立并把新实体股份分配给原股东的安排之一。分拆后应把两家价值合计并扣新增管理成本，不能只看原公司的股价。",
   "check": true
  },
  {
   "id": "U42-MC-01",
   "type": "mc",
   "lesson": "U42-L01",
   "kp": "CF-7",
   "diff": 2,
   "stem": "除息后公司可用现金减少，分析总回报时要把现金和价格变化放在一起。<br>这段话对应哪个概念？",
   "options": [
    "股利无关命题",
    "现金股利",
    "股息率"
   ],
   "answer": 1,
   "explain": "<b>现金股利</b>。除息后公司可用现金减少，分析总回报时要把现金和价格变化放在一起。<br>现金股利：公司向股东分配的现金，通常按持有股份计算。<br>股息率：年度每股现金股利除以对应股价。<br>股利无关命题：在投资政策固定、无税无摩擦等理想假设下，分配方式本身不会创造额外价值。"
  },
  {
   "id": "U42-MC-02",
   "type": "mc",
   "lesson": "U42-L02",
   "kp": "CF-7",
   "diff": 2,
   "stem": "股价急跌也会使历史股息率升高，先检查未来分红能否由持续现金流支持。<br>这段话对应哪个概念？",
   "options": [
    "股票回购",
    "股息率",
    "股利无关命题"
   ],
   "answer": 1,
   "explain": "<b>股息率</b>。股价急跌也会使历史股息率升高，先检查未来分红能否由持续现金流支持。<br>股息率：年度每股现金股利除以对应股价。<br>股票回购：公司出资买回本公司股份的行为。<br>股利无关命题：在投资政策固定、无税无摩擦等理想假设下，分配方式本身不会创造额外价值。"
  },
  {
   "id": "U42-MC-03",
   "type": "mc",
   "lesson": "U42-L03",
   "kp": "CF-7",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>A share repurchase reduced outstanding shares.</i><br>其中的核心术语指什么？",
   "options": [
    "股票回购",
    "协同效应",
    "业务剥离"
   ],
   "answer": 0,
   "explain": "<b>股票回购</b>。股数减少可能机械抬高每股盈利，若支付明显高于内在价值的价格，剩余股东仍可能受损。<br>股票回购：公司出资买回本公司股份的行为。<br>协同效应：合并后价值相对两家公司独立价值之和的增量。<br>业务剥离：企业出售或移出某项业务以调整资本配置。"
  },
  {
   "id": "U42-MC-04",
   "type": "mc",
   "lesson": "U42-L04",
   "kp": "CF-7",
   "diff": 2,
   "stem": "净利润覆盖两倍但现金只覆盖一半时，要查大额资本支出与到期负债。<br>这段话对应哪个概念？",
   "options": [
    "协同效应",
    "股利覆盖倍数",
    "股利无关命题"
   ],
   "answer": 1,
   "explain": "<b>股利覆盖倍数</b>。净利润覆盖两倍但现金只覆盖一半时，要查大额资本支出与到期负债。<br>股利覆盖倍数：可用于分配的盈利或现金流除以现金股利，需指明分子。<br>股利无关命题：在投资政策固定、无税无摩擦等理想假设下，分配方式本身不会创造额外价值。<br>协同效应：合并后价值相对两家公司独立价值之和的增量。"
  },
  {
   "id": "U42-MC-05",
   "type": "mc",
   "lesson": "U42-L05",
   "kp": "CF-7",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Conditional independence of value from payout policy.",
   "options": [
    "dividend irrelevance",
    "dividend yield",
    "share repurchase"
   ],
   "answer": 0,
   "explain": "<b>股利无关命题</b>。现实中的税负、信号与代理问题可能改变结论。<br>股息率：年度每股现金股利除以对应股价。<br>股票回购：公司出资买回本公司股份的行为。<br>股利无关命题：在投资政策固定、无税无摩擦等理想假设下，分配方式本身不会创造额外价值。"
  },
  {
   "id": "U42-MC-06",
   "type": "mc",
   "lesson": "U42-L06",
   "kp": "CF-8",
   "diff": 2,
   "stem": "若基准股价已反映传闻，计算结果会低估实际加价幅度。<br>这段话对应哪个概念？",
   "options": [
    "业务剥离",
    "股票回购",
    "收购溢价"
   ],
   "answer": 2,
   "explain": "<b>收购溢价</b>。若基准股价已反映传闻，计算结果会低估实际加价幅度。<br>股票回购：公司出资买回本公司股份的行为。<br>收购溢价：收购报价超过目标公司未受消息影响时基准价值的部分。<br>业务剥离：企业出售或移出某项业务以调整资本配置。"
  },
  {
   "id": "U42-MC-07",
   "type": "mc",
   "lesson": "U42-L07",
   "kp": "CF-8",
   "diff": 2,
   "stem": "共同采购节省的税后成本要扣整合费用并按实现时间折现，不能只列管理层目标。<br>这段话对应哪个概念？",
   "options": [
    "分拆",
    "股利覆盖倍数",
    "协同效应"
   ],
   "answer": 2,
   "explain": "<b>协同效应</b>。共同采购节省的税后成本要扣整合费用并按实现时间折现，不能只列管理层目标。<br>股利覆盖倍数：可用于分配的盈利或现金流除以现金股利，需指明分子。<br>协同效应：合并后价值相对两家公司独立价值之和的增量。<br>分拆：企业将业务独立并把新实体股份分配给原股东的安排之一。"
  },
  {
   "id": "U42-MC-08",
   "type": "mc",
   "lesson": "U42-L08",
   "kp": "CF-8",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>Earnings accretion need not create value.</i><br>其中的核心术语指什么？",
   "options": [
    "股利覆盖倍数",
    "现金股利",
    "每股收益增厚"
   ],
   "answer": 2,
   "explain": "<b>每股收益增厚</b>。低息借款或估值倍数差也能形成这种现象，应再比较收购成本与新增现金流现值。<br>现金股利：公司向股东分配的现金，通常按持有股份计算。<br>股利覆盖倍数：可用于分配的盈利或现金流除以现金股利，需指明分子。<br>每股收益增厚：交易后每股收益较独立经营基准提高。"
  },
  {
   "id": "U42-MC-09",
   "type": "mc",
   "lesson": "U42-L09",
   "kp": "CF-8",
   "diff": 2,
   "stem": "评价交易要把收到的对价与失去的未来现金流、遗留总部成本一起比较。<br>这段话对应哪个概念？",
   "options": [
    "业务剥离",
    "协同效应",
    "股利无关命题"
   ],
   "answer": 0,
   "explain": "<b>业务剥离</b>。评价交易要把收到的对价与失去的未来现金流、遗留总部成本一起比较。<br>股利无关命题：在投资政策固定、无税无摩擦等理想假设下，分配方式本身不会创造额外价值。<br>协同效应：合并后价值相对两家公司独立价值之和的增量。<br>业务剥离：企业出售或移出某项业务以调整资本配置。"
  },
  {
   "id": "U42-MC-10",
   "type": "mc",
   "lesson": "U42-L10",
   "kp": "CF-8",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Separation through distribution of subsidiary shares.",
   "options": [
    "spin off",
    "acquisition premium",
    "dividend coverage"
   ],
   "answer": 0,
   "explain": "<b>分拆</b>。分拆后应把两家价值合计并扣新增管理成本，不能只看原公司的股价。<br>股利覆盖倍数：可用于分配的盈利或现金流除以现金股利，需指明分子。<br>收购溢价：收购报价超过目标公司未受消息影响时基准价值的部分。<br>分拆：企业将业务独立并把新实体股份分配给原股东的安排之一。"
  },
  {
   "id": "U42-CS-01",
   "type": "mc",
   "lesson": "U42-L10",
   "kp": "CF-8",
   "diff": 3,
   "stem": "对本案例「股利回购与并购重组」，最合理的判断是什么？",
   "options": [
    "借款分红永远可以持续",
    "每股收益增加就等于并购创造价值",
    "重建维持性投资后的现金预算和收购回报"
   ],
   "answer": 2,
   "explain": "重建维持性投资后的现金预算和收购回报。公司向股东分配的现金，通常按持有股份计算。除息后公司可用现金减少，分析总回报时要把现金和价格变化放在一起。",
   "caseId": "main"
  },
  {
   "id": "U42-CS-02",
   "type": "mc",
   "lesson": "U42-L02",
   "kp": "CF-7",
   "diff": 2,
   "stem": "稳定现金股利每股2元，股价40元，过去一年股息率多少？",
   "options": [
    "5%",
    "7%",
    "6%"
   ],
   "answer": 0,
   "explain": "200 ÷ (40) ≈ 5 %",
   "caseId": "main"
  },
  {
   "id": "U42-NUM-01",
   "kp": "CF-7",
   "type": "num",
   "lesson": "U42-L02",
   "stem": "稳定现金股利每股2元，股价50元，过去一年股息率多少？ 输入数值，保留两位小数。",
   "answer": 4.0,
   "tol": 0.00501,
   "unit": "%",
   "explain": "200 ÷ (50) ≈ 4 %",
   "diff": 2
  },
  {
   "id": "U42-CS-03",
   "type": "mc",
   "lesson": "U42-L07",
   "kp": "CF-8",
   "diff": 2,
   "stem": "税后协同现值80亿元，整合成本现值15亿元，收购溢价45亿元，收购方净增值多少？",
   "options": [
    "24亿元",
    "20亿元",
    "28亿元"
   ],
   "answer": 1,
   "explain": "65-(45) ≈ 20 亿元",
   "caseId": "main"
  },
  {
   "id": "U42-NUM-02",
   "kp": "CF-8",
   "type": "num",
   "lesson": "U42-L07",
   "stem": "税后协同现值80亿元，整合成本现值15亿元，收购溢价75亿元，收购方净增值多少？ 输入数值，保留两位小数。",
   "answer": -10.0,
   "tol": 0.00501,
   "unit": "亿元",
   "explain": "65-(75) ≈ -10 亿元",
   "diff": 2
  },
  {
   "id": "U42-OPEN-01",
   "type": "open",
   "kp": "CF-8",
   "lesson": "U42-L10",
   "diff": 3,
   "stem": "一家现金流稳定的企业同时宣布高分红和收购。如何判断两笔资金用途是否相互挤压？请用两条证据回应「每股收益增加就等于并购创造价值」，并指出还需要哪些数据。",
   "reference": "重建维持性投资后的现金预算和收购回报。<br>公司全年经营现金流100亿元，维持设备需45亿元，计划分红40亿元，另有收购首付款30亿元。<br>扣维持性支出后余55亿元，支付股利后仅余15亿元。若无其他来源，收购付款尚差15亿元。<br>即使收购能使下一年每股收益上升，仍需比较未来协同现值与溢价、整合费和追加资本开支。<br>分别模拟减少回购、延期收购和外部融资，记录各方案对债务压力与股东现金分配的影响。<br>可交付成果：股利可持续性指标；并购协同价值估算"
  }
 ],
 "cards": [
  {
   "id": "U42-C-01",
   "lesson": "U42-L01",
   "front": "除息后公司可用现金减少，分析总回报时要把现金和价格变化放在一起。<br>这里最相关的概念是什么？",
   "back": "<b>现金股利</b> · cash dividend /ˈkæʃ ˈdɪvɪdɛnd/<br>公司向股东分配的现金，通常按持有股份计算。"
  },
  {
   "id": "U42-C-02",
   "lesson": "U42-L02",
   "front": "股价急跌也会使历史股息率升高，先检查未来分红能否由持续现金流支持。<br>这里最相关的概念是什么？",
   "back": "<b>股息率</b> · dividend yield /ˈdɪvɪdɛnd ˈjild/<br>年度每股现金股利除以对应股价。"
  },
  {
   "id": "U42-C-03",
   "lesson": "U42-L03",
   "front": "股数减少可能机械抬高每股盈利，若支付明显高于内在价值的价格，剩余股东仍可能受损。<br>这里最相关的概念是什么？",
   "back": "<b>股票回购</b> · share repurchase /ˈʃɛɹ ɹiˈpɝtʃəs/<br>公司出资买回本公司股份的行为。"
  },
  {
   "id": "U42-C-04",
   "lesson": "U42-L04",
   "front": "净利润覆盖两倍但现金只覆盖一半时，要查大额资本支出与到期负债。<br>这里最相关的概念是什么？",
   "back": "<b>股利覆盖倍数</b> · dividend coverage /ˈdɪvɪdɛnd ˈkʌvɚɪdʒ/<br>可用于分配的盈利或现金流除以现金股利，需指明分子。"
  },
  {
   "id": "U42-C-05",
   "lesson": "U42-L05",
   "front": "现实中的税负、信号与代理问题可能改变结论。<br>这里最相关的概念是什么？",
   "back": "<b>股利无关命题</b> · dividend irrelevance /ˈdɪvɪdɛnd ɪˈɹɛləvəns/<br>在投资政策固定、无税无摩擦等理想假设下，分配方式本身不会创造额外价值。"
  },
  {
   "id": "U42-C-06",
   "lesson": "U42-L06",
   "front": "若基准股价已反映传闻，计算结果会低估实际加价幅度。<br>这里最相关的概念是什么？",
   "back": "<b>收购溢价</b> · acquisition premium /ˌækwəˈzɪʃən ˈpɹimiəm/<br>收购报价超过目标公司未受消息影响时基准价值的部分。"
  },
  {
   "id": "U42-C-07",
   "lesson": "U42-L07",
   "front": "共同采购节省的税后成本要扣整合费用并按实现时间折现，不能只列管理层目标。<br>这里最相关的概念是什么？",
   "back": "<b>协同效应</b> · synergy /ˈsɪnɝdʒi/<br>合并后价值相对两家公司独立价值之和的增量。"
  },
  {
   "id": "U42-C-08",
   "lesson": "U42-L08",
   "front": "低息借款或估值倍数差也能形成这种现象，应再比较收购成本与新增现金流现值。<br>这里最相关的概念是什么？",
   "back": "<b>每股收益增厚</b> · accretion /əˈkɹiʃən/<br>交易后每股收益较独立经营基准提高。"
  },
  {
   "id": "U42-C-09",
   "lesson": "U42-L09",
   "front": "评价交易要把收到的对价与失去的未来现金流、遗留总部成本一起比较。<br>这里最相关的概念是什么？",
   "back": "<b>业务剥离</b> · divestiture /daɪˈvɛstɪtʃɝ/<br>企业出售或移出某项业务以调整资本配置。"
  },
  {
   "id": "U42-C-10",
   "lesson": "U42-L10",
   "front": "分拆后应把两家价值合计并扣新增管理成本，不能只看原公司的股价。<br>这里最相关的概念是什么？",
   "back": "<b>分拆</b> · spin off /ˈspɪn ˈɔf/<br>企业将业务独立并把新实体股份分配给原股东的安排之一。"
  }
 ],
 "terms": [
  {
   "id": "T-U42-01",
   "kp": "CF-7",
   "lesson": "U42-L01",
   "zh": "现金股利",
   "en": "cash dividend",
   "ipa": "/ˈkæʃ ˈdɪvɪdɛnd/",
   "def_zh": "公司向股东分配的现金，通常按持有股份计算。除息后公司可用现金减少，分析总回报时要把现金和价格变化放在一起。",
   "def_en": "Cash distributed to shareholders.",
   "ex": "A cash dividend reduces corporate cash."
  },
  {
   "id": "T-U42-02",
   "kp": "CF-7",
   "lesson": "U42-L02",
   "zh": "股息率",
   "en": "dividend yield",
   "ipa": "/ˈdɪvɪdɛnd ˈjild/",
   "def_zh": "年度每股现金股利除以对应股价。股价急跌也会使历史股息率升高，先检查未来分红能否由持续现金流支持。",
   "def_en": "Annual dividends divided by share price.",
   "ex": "A falling price lifted the dividend yield."
  },
  {
   "id": "T-U42-03",
   "kp": "CF-7",
   "lesson": "U42-L03",
   "zh": "股票回购",
   "en": "share repurchase",
   "ipa": "/ˈʃɛɹ ɹiˈpɝtʃəs/",
   "def_zh": "公司出资买回本公司股份的行为。股数减少可能机械抬高每股盈利，若支付明显高于内在价值的价格，剩余股东仍可能受损。",
   "def_en": "Purchase by a company of its own shares.",
   "ex": "A share repurchase reduced outstanding shares."
  },
  {
   "id": "T-U42-04",
   "kp": "CF-7",
   "lesson": "U42-L04",
   "zh": "股利覆盖倍数",
   "en": "dividend coverage",
   "ipa": "/ˈdɪvɪdɛnd ˈkʌvɚɪdʒ/",
   "def_zh": "可用于分配的盈利或现金流除以现金股利，需指明分子。净利润覆盖两倍但现金只覆盖一半时，要查大额资本支出与到期负债。",
   "def_en": "Earnings or cash relative to distributions.",
   "ex": "Capital spending weakened dividend coverage."
  },
  {
   "id": "T-U42-05",
   "kp": "CF-7",
   "lesson": "U42-L05",
   "zh": "股利无关命题",
   "en": "dividend irrelevance",
   "ipa": "/ˈdɪvɪdɛnd ɪˈɹɛləvəns/",
   "def_zh": "在投资政策固定、无税无摩擦等理想假设下，分配方式本身不会创造额外价值。现实中的税负、信号与代理问题可能改变结论。",
   "def_en": "Conditional independence of value from payout policy.",
   "ex": "Dividend irrelevance relies on restrictive assumptions."
  },
  {
   "id": "T-U42-06",
   "kp": "CF-8",
   "lesson": "U42-L06",
   "zh": "收购溢价",
   "en": "acquisition premium",
   "ipa": "/ˌækwəˈzɪʃən ˈpɹimiəm/",
   "def_zh": "收购报价超过目标公司未受消息影响时基准价值的部分。若基准股价已反映传闻，计算结果会低估实际加价幅度。",
   "def_en": "Consideration above unaffected target value.",
   "ex": "The acquisition premium consumed expected savings."
  },
  {
   "id": "T-U42-07",
   "kp": "CF-8",
   "lesson": "U42-L07",
   "zh": "协同效应",
   "en": "synergy",
   "ipa": "/ˈsɪnɝdʒi/",
   "def_zh": "合并后价值相对两家公司独立价值之和的增量。共同采购节省的税后成本要扣整合费用并按实现时间折现，不能只列管理层目标。",
   "def_en": "Additional value created by combining businesses.",
   "ex": "Shared distribution created synergy."
  },
  {
   "id": "T-U42-08",
   "kp": "CF-8",
   "lesson": "U42-L08",
   "zh": "每股收益增厚",
   "en": "accretion",
   "ipa": "/əˈkɹiʃən/",
   "def_zh": "交易后每股收益较独立经营基准提高。低息借款或估值倍数差也能形成这种现象，应再比较收购成本与新增现金流现值。",
   "def_en": "Increase in earnings per share.",
   "ex": "Earnings accretion need not create value."
  },
  {
   "id": "T-U42-09",
   "kp": "CF-8",
   "lesson": "U42-L09",
   "zh": "业务剥离",
   "en": "divestiture",
   "ipa": "/daɪˈvɛstɪtʃɝ/",
   "def_zh": "企业出售或移出某项业务以调整资本配置。评价交易要把收到的对价与失去的未来现金流、遗留总部成本一起比较。",
   "def_en": "Disposal of a business interest.",
   "ex": "The divestiture released capital."
  },
  {
   "id": "T-U42-10",
   "kp": "CF-8",
   "lesson": "U42-L10",
   "zh": "分拆",
   "en": "spin off",
   "ipa": "/ˈspɪn ˈɔf/",
   "def_zh": "企业将业务独立并把新实体股份分配给原股东的安排之一。分拆后应把两家价值合计并扣新增管理成本，不能只看原公司的股价。",
   "def_en": "Separation through distribution of subsidiary shares.",
   "ex": "The spin off separated two businesses."
  }
 ],
 "cases": {
  "main": "一家现金流稳定的企业同时宣布高分红和收购。如何判断两笔资金用途是否相互挤压？<br>以下为教学模拟，按各题独立给定的数据作答。"
 },
 "summary": "<h1>股利回购与并购重组</h1><p>一家现金流稳定的企业同时宣布高分红和收购。如何判断两笔资金用途是否相互挤压？</p><div class=\"tip\">重建维持性投资后的现金预算和收购回报。</div><p><b>现金股利</b>　公司向股东分配的现金，通常按持有股份计算。</p><p><b>股息率</b>　年度每股现金股利除以对应股价。</p><p><b>股票回购</b>　公司出资买回本公司股份的行为。</p><p><b>股利覆盖倍数</b>　可用于分配的盈利或现金流除以现金股利，需指明分子。</p><p><b>股利无关命题</b>　在投资政策固定、无税无摩擦等理想假设下，分配方式本身不会创造额外价值。</p><p><b>收购溢价</b>　收购报价超过目标公司未受消息影响时基准价值的部分。</p><p><b>协同效应</b>　合并后价值相对两家公司独立价值之和的增量。</p><p><b>每股收益增厚</b>　交易后每股收益较独立经营基准提高。</p><p><b>业务剥离</b>　企业出售或移出某项业务以调整资本配置。</p><p><b>分拆</b>　企业将业务独立并把新实体股份分配给原股东的安排之一。</p><p>稳定现金股利每股2元，股价40元，过去一年股息率多少？</p><div class=\"formula\">200 ÷ (40) ≈ 5 %</div><p>税后协同现值80亿元，整合成本现值15亿元，收购溢价45亿元，收购方净增值多少？</p><div class=\"formula\">65-(45) ≈ 20 亿元</div><h3>案例复盘 · 教学模拟</h3><p>公司全年经营现金流100亿元，维持设备需45亿元，计划分红40亿元，另有收购首付款30亿元。</p><p>扣维持性支出后余55亿元，支付股利后仅余15亿元。若无其他来源，收购付款尚差15亿元。</p><p>即使收购能使下一年每股收益上升，仍需比较未来协同现值与溢价、整合费和追加资本开支。</p><p>分别模拟减少回购、延期收购和外部融资，记录各方案对债务压力与股东现金分配的影响。</p>",
 "weekend": {
  "minutes": 90,
  "html": "<h3>股利可持续性指标；并购协同价值估算</h3><p>先用以下模拟数据做两个独立的单元测试，再接入真实材料。公式中 x 代表题目变化的参数，** 表示乘方。</p><p>稳定现金股利每股2元，股价40元，过去一年股息率多少？</p><pre>200/x</pre><p>200 ÷ (40) ≈ 5 %</p><details><summary>稳定现金股利每股2元，股价50元，过去一年股息率多少？</summary>200 ÷ (50) ≈ 4 %</details><p>税后协同现值80亿元，整合成本现值15亿元，收购溢价45亿元，收购方净增值多少？</p><pre>65-x</pre><p>65-(45) ≈ 20 亿元</p><details><summary>税后协同现值80亿元，整合成本现值15亿元，收购溢价75亿元，收购方净增值多少？</summary>65-(75) ≈ -10 亿元</details><h3>研究记录</h3><p>一家现金流稳定的企业同时宣布高分红和收购。如何判断两笔资金用途是否相互挤压？</p><p>列出原始数据、观察日期、计量单位和缺失项。改变一个假设，比较结论。将计算与解释分开保存，记录哪条证据会使你改变判断。</p>"
 },
 "sources": [
  [
   "Analysis of Dividends and Share Repurchases",
   "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/analysis-of-dividends-and-share-repurchases"
  ]
 ],
 "refs": "链接供案例背景或方法延伸阅读。练习数据均为模拟，未代表实际成交或投资建议。"
};
