(window.FIN = window.FIN || {units:{}}).units.U57 = {
 "id": "U57",
 "title": "固定收益组合管理",
 "subtitle": "Fixed-Income Portfolio Management",
 "tagline": "案例推演与计算练习",
 "opening": "2022年英国养老金面临追加担保压力。负债现值下降时，为什么仍会发生被迫出售资产？",
 "points": [
  "FI-10"
 ],
 "lessons": [
  {
   "id": "U57-L01",
   "title": "负债驱动投资",
   "minutes": 4,
   "html": "<div class=\"def\"><b>liability driven investment</b><br>Liability driven investment targets pension obligations.</div><div class=\"hook\"><p>2022年英国养老金面临追加担保压力。负债现值下降时，为什么仍会发生被迫出售资产？</p></div><p>围绕未来支付义务配置资产并管理利率和通胀敏感度。</p><p>养老金经济净值可能改善，同时对冲合约需要立即补充现金。</p><div class=\"muted small\">所属知识点 · 固定收益组合管理</div>",
   "checks": [
    "U57-CP-01"
   ]
  },
  {
   "id": "U57-L02",
   "title": "现值缺口",
   "minutes": 4,
   "html": "<div class=\"def\"><b>present value gap</b><br>A discount rate change widened the present value gap.</div><p>未来义务现值超过可覆盖资产价值的部分，本节以负债减资产计。</p><p>资产增长仍慢于负债增长时，绝对收益为正也会扩大缺口。</p><h3>模拟案例 · 阅读数据</h3><p>模拟养老金资产100亿元、负债现值110亿元；利率变化后资产降到94亿元，负债现值降至100亿元。</p><details class=\"card\"><summary>回忆上一节 · 负债驱动投资</summary><p>围绕未来支付义务配置资产并管理利率和通胀敏感度。养老金经济净值可能改善，同时对冲合约需要立即补充现金。</p></details><div class=\"muted small\">所属知识点 · 固定收益组合管理</div>",
   "checks": [
    "U57-CP-02"
   ]
  },
  {
   "id": "U57-L03",
   "title": "免疫策略",
   "minutes": 4,
   "html": "<div class=\"def\"><b>immunization</b><br>Immunization requires periodic adjustment.</div><p>在一定利率变化假设下匹配资产和负债现值及敏感度，以降低资金缺口波动。</p><p>时间经过后久期会改变，需要定期重算。</p><h3>想一想</h3><p>现金流匹配和久期匹配差在哪里？</p><details class=\"card\"><summary>对照推理过程</summary><p>前者按日期安排收到的钱满足支付，后者只在给定假设下抵消价值对小幅利率变动的敏感度。久期相同的组合仍可能在付款日缺钱。</p></details><details class=\"card\"><summary>回忆上一节 · 现值缺口</summary><p>未来义务现值超过可覆盖资产价值的部分，本节以负债减资产计。资产增长仍慢于负债增长时，绝对收益为正也会扩大缺口。</p></details><div class=\"muted small\">所属知识点 · 固定收益组合管理</div>",
   "checks": [
    "U57-CP-03"
   ]
  },
  {
   "id": "U57-L04",
   "title": "现金流匹配",
   "minutes": 4,
   "html": "<div class=\"def\"><b>cash flow matching</b><br>Cash flow matching aligns payment dates.</div><p>让资产各期本金和利息按时间及金额对应计划给付。</p><p>某年需支付100万元却只能在次年收回本金时，合计金额相等仍然不够。</p><details class=\"card\"><summary>回忆上一节 · 免疫策略</summary><p>在一定利率变化假设下匹配资产和负债现值及敏感度，以降低资金缺口波动。时间经过后久期会改变，需要定期重算。</p></details><div class=\"muted small\">所属知识点 · 固定收益组合管理</div>",
   "checks": [
    "U57-CP-04"
   ]
  },
  {
   "id": "U57-L05",
   "title": "金额久期",
   "minutes": 5,
   "html": "<div class=\"def\"><b>dollar duration</b><br>Dollar duration combines value and sensitivity.</div><p>市值乘以修正久期，对应利率单位变化的近似金额敏感度。</p><p>匹配规模不同的资产和负债时，不能只比较久期年数。</p><h3>模拟案例 · 拆解问题</h3><details class=\"card\"><summary>回看前面的推演</summary><p>模拟养老金资产100亿元、负债现值110亿元；利率变化后资产降到94亿元，负债现值降至100亿元。</p></details><p>经济缺口从10亿元缩小至6亿元，长期覆盖情况改善。若同期需追加现金担保8亿元，账上只有3亿元，短期仍缺5亿元。</p><h3>动手算 · 教学模拟</h3><p>负债现值120万元、修正久期8，资产市值160万元。采用同一平移假设，匹配金额久期要求资产修正久期多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">960 ÷ (160) ≈ 6 年</div></details><div class=\"muted small\">所属知识点 · 固定收益组合管理</div>",
   "checks": [
    "U57-CP-05"
   ]
  },
  {
   "id": "U57-L06",
   "title": "担保品",
   "minutes": 5,
   "html": "<div class=\"def\"><b>collateral</b><br>Collateral must meet eligibility rules.</div><p>为保障合同履约而提供的合资格资产。</p><p>价值随市场波动且可能需要折价，已质押资产通常不能再随意拿去支付其他义务。</p><h3>想一想</h3><p>曲线扭转怎样检查？</p><details class=\"card\"><summary>对照推理过程</summary><p>对两年、五年和十年节点分别施加冲击。即便两组合总久期相同，短端上涨长端下降时，哑铃与集中期限结构也可能反向变化。</p></details><h3>动手算 · 教学模拟</h3><p>担保品市值100万元，适用折价率20%，需要交付担保价值85万元，折后不足多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">85-(100-(20)) ≈ 5 万元</div></details><div class=\"muted small\">所属知识点 · 固定收益组合管理</div>",
   "checks": [
    "U57-CP-06"
   ]
  },
  {
   "id": "U57-L07",
   "title": "变动保证金",
   "minutes": 4,
   "html": "<div class=\"def\"><b>variation margin</b><br>Variation margin creates short notice cash needs.</div><p>随头寸盯市盈亏收付的资金或担保品。</p><p>即使另一笔长期资产在经济上对冲了损失，也需要在清算要求的期限内交付。</p><h3>模拟案例 · 验证假设</h3><details class=\"card\"><summary>回看前面的推演</summary><p>模拟养老金资产100亿元、负债现值110亿元；利率变化后资产降到94亿元，负债现值降至100亿元。</p><p>经济缺口从10亿元缩小至6亿元，长期覆盖情况改善。若同期需追加现金担保8亿元，账上只有3亿元，短期仍缺5亿元。</p></details><p>把未来给付折现表、抵押品清单和现金划拨截止日并排核对，区分合同净值和今日流动性。</p><details class=\"card\"><summary>回忆上一节 · 担保品</summary><p>为保障合同履约而提供的合资格资产。价值随市场波动且可能需要折价，已质押资产通常不能再随意拿去支付其他义务。</p></details><div class=\"muted small\">所属知识点 · 固定收益组合管理</div>",
   "checks": [
    "U57-CP-07"
   ]
  },
  {
   "id": "U57-L08",
   "title": "集中期限组合",
   "minutes": 4,
   "html": "<div class=\"def\"><b>bullet portfolio</b><br>A bullet portfolio clusters maturities.</div><p>将主要债券到期时间集中在一个目标附近的结构。</p><p>适合研究单一未来给付，但特定期限节点变化会影响大部分持仓。</p><h3>想一想</h3><p>债券指数怎样低成本复制？</p><details class=\"card\"><summary>对照推理过程</summary><p>按发行人类型、信用等级和关键期限分桶抽样，匹配基点价值。再检查新券发行、评级迁移和成分剔除带来的强制交易成本。</p></details><details class=\"card\"><summary>回忆上一节 · 变动保证金</summary><p>随头寸盯市盈亏收付的资金或担保品。即使另一笔长期资产在经济上对冲了损失，也需要在清算要求的期限内交付。</p></details><div class=\"muted small\">所属知识点 · 固定收益组合管理</div>",
   "checks": [
    "U57-CP-08"
   ]
  },
  {
   "id": "U57-L09",
   "title": "哑铃型组合",
   "minutes": 4,
   "html": "<div class=\"def\"><b>barbell portfolio</b><br>A barbell portfolio holds short and long bonds.</div><p>把持仓主要放在短端和长端，中间期限较少。</p><p>即便平均久期与集中期限方案相同，对曲线扭转和凸性的反应仍有差别。</p><details class=\"card\"><summary>回忆上一节 · 集中期限组合</summary><p>将主要债券到期时间集中在一个目标附近的结构。适合研究单一未来给付，但特定期限节点变化会影响大部分持仓。</p></details><div class=\"muted small\">所属知识点 · 固定收益组合管理</div>",
   "checks": [
    "U57-CP-09"
   ]
  },
  {
   "id": "U57-L10",
   "title": "信用迁移",
   "minutes": 5,
   "html": "<div class=\"def\"><b>credit migration</b><br>Credit migration affects bond index membership.</div><p>发行人信用质量或评级在持有期间变化。</p><p>即使未实际违约，评级下降也可能引起利差扩大、价格下跌和被动调整。</p><h3>模拟案例 · 形成判断</h3><details class=\"card\"><summary>回看前面的推演</summary><p>模拟养老金资产100亿元、负债现值110亿元；利率变化后资产降到94亿元，负债现值降至100亿元。</p><p>经济缺口从10亿元缩小至6亿元，长期覆盖情况改善。若同期需追加现金担保8亿元，账上只有3亿元，短期仍缺5亿元。</p><p>把未来给付折现表、抵押品清单和现金划拨截止日并排核对，区分合同净值和今日流动性。</p></details><p>压力测试里同时加入担保品折价与强制出售影响。久期免疫主要应对特定利率变化，不能替代现金匹配。</p><h3>回到开场问题</h3><p>2022年英国养老金面临追加担保压力。负债现值下降时，为什么仍会发生被迫出售资产？</p><div class=\"tip\">长期偿付改善与当日现金短缺可以并存。</div><p>复盘时排除两种误读：① 负债现值下降自动带来现金流入；② 只看年末资产负债表即可。用本节笔记记录你的判断依据。</p><div class=\"muted small\">所属知识点 · 固定收益组合管理</div>",
   "checks": [
    "U57-CP-10"
   ]
  }
 ],
 "questions": [
  {
   "id": "U57-CP-01",
   "type": "mc",
   "lesson": "U57-L01",
   "kp": "FI-10",
   "diff": 1,
   "stem": "哪一项最能解释 liability driven investment（负债驱动投资）？",
   "options": [
    "围绕未来支付义务配置资产并管理利率和通胀敏感度",
    "未来义务现值超过可覆盖资产价值的部分，本节以负债减资产计",
    "让资产各期本金和利息按时间及金额对应计划给付"
   ],
   "answer": 0,
   "explain": "围绕未来支付义务配置资产并管理利率和通胀敏感度。养老金经济净值可能改善，同时对冲合约需要立即补充现金。",
   "check": true
  },
  {
   "id": "U57-CP-02",
   "type": "mc",
   "lesson": "U57-L02",
   "kp": "FI-10",
   "diff": 1,
   "stem": "哪一项最能解释 present value gap（现值缺口）？",
   "options": [
    "发行人信用质量或评级在持有期间变化",
    "将主要债券到期时间集中在一个目标附近的结构",
    "未来义务现值超过可覆盖资产价值的部分，本节以负债减资产计"
   ],
   "answer": 2,
   "explain": "未来义务现值超过可覆盖资产价值的部分，本节以负债减资产计。资产增长仍慢于负债增长时，绝对收益为正也会扩大缺口。",
   "check": true
  },
  {
   "id": "U57-CP-03",
   "type": "mc",
   "lesson": "U57-L03",
   "kp": "FI-10",
   "diff": 1,
   "stem": "哪一项最能解释 immunization（免疫策略）？",
   "options": [
    "发行人信用质量或评级在持有期间变化",
    "在一定利率变化假设下匹配资产和负债现值及敏感度，以降低资金缺口波动",
    "为保障合同履约而提供的合资格资产"
   ],
   "answer": 1,
   "explain": "在一定利率变化假设下匹配资产和负债现值及敏感度，以降低资金缺口波动。时间经过后久期会改变，需要定期重算。",
   "check": true
  },
  {
   "id": "U57-CP-04",
   "type": "mc",
   "lesson": "U57-L04",
   "kp": "FI-10",
   "diff": 1,
   "stem": "哪一项最能解释 cash flow matching（现金流匹配）？",
   "options": [
    "发行人信用质量或评级在持有期间变化",
    "让资产各期本金和利息按时间及金额对应计划给付",
    "在一定利率变化假设下匹配资产和负债现值及敏感度，以降低资金缺口波动"
   ],
   "answer": 1,
   "explain": "让资产各期本金和利息按时间及金额对应计划给付。某年需支付100万元却只能在次年收回本金时，合计金额相等仍然不够。",
   "check": true
  },
  {
   "id": "U57-CP-05",
   "type": "mc",
   "lesson": "U57-L05",
   "kp": "FI-10",
   "diff": 1,
   "stem": "哪一项最能解释 dollar duration（金额久期）？",
   "options": [
    "市值乘以修正久期，对应利率单位变化的近似金额敏感度",
    "将主要债券到期时间集中在一个目标附近的结构",
    "在一定利率变化假设下匹配资产和负债现值及敏感度，以降低资金缺口波动"
   ],
   "answer": 0,
   "explain": "市值乘以修正久期，对应利率单位变化的近似金额敏感度。匹配规模不同的资产和负债时，不能只比较久期年数。",
   "check": true
  },
  {
   "id": "U57-CP-06",
   "type": "mc",
   "lesson": "U57-L06",
   "kp": "FI-10",
   "diff": 1,
   "stem": "哪一项最能解释 collateral（担保品）？",
   "options": [
    "让资产各期本金和利息按时间及金额对应计划给付",
    "随头寸盯市盈亏收付的资金或担保品",
    "为保障合同履约而提供的合资格资产"
   ],
   "answer": 2,
   "explain": "为保障合同履约而提供的合资格资产。价值随市场波动且可能需要折价，已质押资产通常不能再随意拿去支付其他义务。",
   "check": true
  },
  {
   "id": "U57-CP-07",
   "type": "mc",
   "lesson": "U57-L07",
   "kp": "FI-10",
   "diff": 1,
   "stem": "哪一项最能解释 variation margin（变动保证金）？",
   "options": [
    "随头寸盯市盈亏收付的资金或担保品",
    "让资产各期本金和利息按时间及金额对应计划给付",
    "将主要债券到期时间集中在一个目标附近的结构"
   ],
   "answer": 0,
   "explain": "随头寸盯市盈亏收付的资金或担保品。即使另一笔长期资产在经济上对冲了损失，也需要在清算要求的期限内交付。",
   "check": true
  },
  {
   "id": "U57-CP-08",
   "type": "mc",
   "lesson": "U57-L08",
   "kp": "FI-10",
   "diff": 1,
   "stem": "哪一项最能解释 bullet portfolio（集中期限组合）？",
   "options": [
    "把持仓主要放在短端和长端，中间期限较少",
    "将主要债券到期时间集中在一个目标附近的结构",
    "围绕未来支付义务配置资产并管理利率和通胀敏感度"
   ],
   "answer": 1,
   "explain": "将主要债券到期时间集中在一个目标附近的结构。适合研究单一未来给付，但特定期限节点变化会影响大部分持仓。",
   "check": true
  },
  {
   "id": "U57-CP-09",
   "type": "mc",
   "lesson": "U57-L09",
   "kp": "FI-10",
   "diff": 1,
   "stem": "哪一项最能解释 barbell portfolio（哑铃型组合）？",
   "options": [
    "把持仓主要放在短端和长端，中间期限较少",
    "随头寸盯市盈亏收付的资金或担保品",
    "围绕未来支付义务配置资产并管理利率和通胀敏感度"
   ],
   "answer": 0,
   "explain": "把持仓主要放在短端和长端，中间期限较少。即便平均久期与集中期限方案相同，对曲线扭转和凸性的反应仍有差别。",
   "check": true
  },
  {
   "id": "U57-CP-10",
   "type": "mc",
   "lesson": "U57-L10",
   "kp": "FI-10",
   "diff": 1,
   "stem": "哪一项最能解释 credit migration（信用迁移）？",
   "options": [
    "发行人信用质量或评级在持有期间变化",
    "将主要债券到期时间集中在一个目标附近的结构",
    "围绕未来支付义务配置资产并管理利率和通胀敏感度"
   ],
   "answer": 0,
   "explain": "发行人信用质量或评级在持有期间变化。即使未实际违约，评级下降也可能引起利差扩大、价格下跌和被动调整。",
   "check": true
  },
  {
   "id": "U57-MC-01",
   "type": "mc",
   "lesson": "U57-L01",
   "kp": "FI-10",
   "diff": 2,
   "stem": "养老金经济净值可能改善，同时对冲合约需要立即补充现金。<br>这段话对应哪个概念？",
   "options": [
    "负债驱动投资",
    "现值缺口",
    "信用迁移"
   ],
   "answer": 0,
   "explain": "<b>负债驱动投资</b>。养老金经济净值可能改善，同时对冲合约需要立即补充现金。<br>负债驱动投资：围绕未来支付义务配置资产并管理利率和通胀敏感度。<br>现值缺口：未来义务现值超过可覆盖资产价值的部分，本节以负债减资产计。<br>信用迁移：发行人信用质量或评级在持有期间变化。"
  },
  {
   "id": "U57-MC-02",
   "type": "mc",
   "lesson": "U57-L02",
   "kp": "FI-10",
   "diff": 2,
   "stem": "资产增长仍慢于负债增长时，绝对收益为正也会扩大缺口。<br>这段话对应哪个概念？",
   "options": [
    "变动保证金",
    "担保品",
    "现值缺口"
   ],
   "answer": 2,
   "explain": "<b>现值缺口</b>。资产增长仍慢于负债增长时，绝对收益为正也会扩大缺口。<br>现值缺口：未来义务现值超过可覆盖资产价值的部分，本节以负债减资产计。<br>担保品：为保障合同履约而提供的合资格资产。<br>变动保证金：随头寸盯市盈亏收付的资金或担保品。"
  },
  {
   "id": "U57-MC-03",
   "type": "mc",
   "lesson": "U57-L03",
   "kp": "FI-10",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>Immunization requires periodic adjustment.</i><br>其中的核心术语指什么？",
   "options": [
    "免疫策略",
    "负债驱动投资",
    "担保品"
   ],
   "answer": 0,
   "explain": "<b>免疫策略</b>。时间经过后久期会改变，需要定期重算。<br>负债驱动投资：围绕未来支付义务配置资产并管理利率和通胀敏感度。<br>免疫策略：在一定利率变化假设下匹配资产和负债现值及敏感度，以降低资金缺口波动。<br>担保品：为保障合同履约而提供的合资格资产。"
  },
  {
   "id": "U57-MC-04",
   "type": "mc",
   "lesson": "U57-L04",
   "kp": "FI-10",
   "diff": 2,
   "stem": "某年需支付100万元却只能在次年收回本金时，合计金额相等仍然不够。<br>这段话对应哪个概念？",
   "options": [
    "免疫策略",
    "现金流匹配",
    "负债驱动投资"
   ],
   "answer": 1,
   "explain": "<b>现金流匹配</b>。某年需支付100万元却只能在次年收回本金时，合计金额相等仍然不够。<br>负债驱动投资：围绕未来支付义务配置资产并管理利率和通胀敏感度。<br>免疫策略：在一定利率变化假设下匹配资产和负债现值及敏感度，以降低资金缺口波动。<br>现金流匹配：让资产各期本金和利息按时间及金额对应计划给付。"
  },
  {
   "id": "U57-MC-05",
   "type": "mc",
   "lesson": "U57-L05",
   "kp": "FI-10",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Market value multiplied by modified duration.",
   "options": [
    "dollar duration",
    "immunization",
    "collateral"
   ],
   "answer": 0,
   "explain": "<b>金额久期</b>。匹配规模不同的资产和负债时，不能只比较久期年数。<br>免疫策略：在一定利率变化假设下匹配资产和负债现值及敏感度，以降低资金缺口波动。<br>金额久期：市值乘以修正久期，对应利率单位变化的近似金额敏感度。<br>担保品：为保障合同履约而提供的合资格资产。"
  },
  {
   "id": "U57-MC-06",
   "type": "mc",
   "lesson": "U57-L06",
   "kp": "FI-10",
   "diff": 2,
   "stem": "价值随市场波动且可能需要折价，已质押资产通常不能再随意拿去支付其他义务。<br>这段话对应哪个概念？",
   "options": [
    "担保品",
    "集中期限组合",
    "现金流匹配"
   ],
   "answer": 0,
   "explain": "<b>担保品</b>。价值随市场波动且可能需要折价，已质押资产通常不能再随意拿去支付其他义务。<br>现金流匹配：让资产各期本金和利息按时间及金额对应计划给付。<br>担保品：为保障合同履约而提供的合资格资产。<br>集中期限组合：将主要债券到期时间集中在一个目标附近的结构。"
  },
  {
   "id": "U57-MC-07",
   "type": "mc",
   "lesson": "U57-L07",
   "kp": "FI-10",
   "diff": 2,
   "stem": "即使另一笔长期资产在经济上对冲了损失，也需要在清算要求的期限内交付。<br>这段话对应哪个概念？",
   "options": [
    "负债驱动投资",
    "变动保证金",
    "现值缺口"
   ],
   "answer": 1,
   "explain": "<b>变动保证金</b>。即使另一笔长期资产在经济上对冲了损失，也需要在清算要求的期限内交付。<br>负债驱动投资：围绕未来支付义务配置资产并管理利率和通胀敏感度。<br>现值缺口：未来义务现值超过可覆盖资产价值的部分，本节以负债减资产计。<br>变动保证金：随头寸盯市盈亏收付的资金或担保品。"
  },
  {
   "id": "U57-MC-08",
   "type": "mc",
   "lesson": "U57-L08",
   "kp": "FI-10",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>A bullet portfolio clusters maturities.</i><br>其中的核心术语指什么？",
   "options": [
    "现金流匹配",
    "免疫策略",
    "集中期限组合"
   ],
   "answer": 2,
   "explain": "<b>集中期限组合</b>。适合研究单一未来给付，但特定期限节点变化会影响大部分持仓。<br>免疫策略：在一定利率变化假设下匹配资产和负债现值及敏感度，以降低资金缺口波动。<br>现金流匹配：让资产各期本金和利息按时间及金额对应计划给付。<br>集中期限组合：将主要债券到期时间集中在一个目标附近的结构。"
  },
  {
   "id": "U57-MC-09",
   "type": "mc",
   "lesson": "U57-L09",
   "kp": "FI-10",
   "diff": 2,
   "stem": "即便平均久期与集中期限方案相同，对曲线扭转和凸性的反应仍有差别。<br>这段话对应哪个概念？",
   "options": [
    "负债驱动投资",
    "哑铃型组合",
    "免疫策略"
   ],
   "answer": 1,
   "explain": "<b>哑铃型组合</b>。即便平均久期与集中期限方案相同，对曲线扭转和凸性的反应仍有差别。<br>负债驱动投资：围绕未来支付义务配置资产并管理利率和通胀敏感度。<br>免疫策略：在一定利率变化假设下匹配资产和负债现值及敏感度，以降低资金缺口波动。<br>哑铃型组合：把持仓主要放在短端和长端，中间期限较少。"
  },
  {
   "id": "U57-MC-10",
   "type": "mc",
   "lesson": "U57-L10",
   "kp": "FI-10",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Movement between credit quality categories.",
   "options": [
    "immunization",
    "bullet portfolio",
    "credit migration"
   ],
   "answer": 2,
   "explain": "<b>信用迁移</b>。即使未实际违约，评级下降也可能引起利差扩大、价格下跌和被动调整。<br>免疫策略：在一定利率变化假设下匹配资产和负债现值及敏感度，以降低资金缺口波动。<br>集中期限组合：将主要债券到期时间集中在一个目标附近的结构。<br>信用迁移：发行人信用质量或评级在持有期间变化。"
  },
  {
   "id": "U57-CS-01",
   "type": "mc",
   "lesson": "U57-L10",
   "kp": "FI-10",
   "diff": 3,
   "stem": "对本案例「固定收益组合管理」，最合理的判断是什么？",
   "options": [
    "只看年末资产负债表即可",
    "长期偿付改善与当日现金短缺可以并存",
    "负债现值下降自动带来现金流入"
   ],
   "answer": 1,
   "explain": "长期偿付改善与当日现金短缺可以并存。围绕未来支付义务配置资产并管理利率和通胀敏感度。养老金经济净值可能改善，同时对冲合约需要立即补充现金。",
   "caseId": "main"
  },
  {
   "id": "U57-CS-02",
   "type": "mc",
   "lesson": "U57-L05",
   "kp": "FI-10",
   "diff": 2,
   "stem": "负债现值120万元、修正久期8，资产市值160万元。采用同一平移假设，匹配金额久期要求资产修正久期多少？",
   "options": [
    "6年",
    "7.2年",
    "8.4年"
   ],
   "answer": 0,
   "explain": "960 ÷ (160) ≈ 6 年",
   "caseId": "main"
  },
  {
   "id": "U57-NUM-01",
   "kp": "FI-10",
   "type": "num",
   "lesson": "U57-L05",
   "stem": "负债现值120万元、修正久期8，资产市值100万元。采用同一平移假设，匹配金额久期要求资产修正久期多少？ 输入数值，保留两位小数。",
   "answer": 9.6,
   "tol": 0.00501,
   "unit": "年",
   "explain": "960 ÷ (100) ≈ 9.6 年",
   "diff": 2
  },
  {
   "id": "U57-CS-03",
   "type": "mc",
   "lesson": "U57-L06",
   "kp": "FI-10",
   "diff": 2,
   "stem": "担保品市值100万元，适用折价率20%，需要交付担保价值85万元，折后不足多少？",
   "options": [
    "6万元",
    "7万元",
    "5万元"
   ],
   "answer": 2,
   "explain": "85-(100-(20)) ≈ 5 万元",
   "caseId": "main"
  },
  {
   "id": "U57-NUM-02",
   "kp": "FI-10",
   "type": "num",
   "lesson": "U57-L06",
   "stem": "担保品市值100万元，适用折价率30%，需要交付担保价值85万元，折后不足多少？ 输入数值，保留两位小数。",
   "answer": 15.0,
   "tol": 0.00501,
   "unit": "万元",
   "explain": "85-(100-(30)) ≈ 15 万元",
   "diff": 2
  },
  {
   "id": "U57-OPEN-01",
   "type": "open",
   "kp": "FI-10",
   "lesson": "U57-L10",
   "diff": 3,
   "stem": "2022年英国养老金面临追加担保压力。负债现值下降时，为什么仍会发生被迫出售资产？请用两条证据回应「负债现值下降自动带来现金流入」，并指出还需要哪些数据。",
   "reference": "长期偿付改善与当日现金短缺可以并存。<br>模拟养老金资产100亿元、负债现值110亿元；利率变化后资产降到94亿元，负债现值降至100亿元。<br>经济缺口从10亿元缩小至6亿元，长期覆盖情况改善。若同期需追加现金担保8亿元，账上只有3亿元，短期仍缺5亿元。<br>把未来给付折现表、抵押品清单和现金划拨截止日并排核对，区分合同净值和今日流动性。<br>压力测试里同时加入担保品折价与强制出售影响。久期免疫主要应对特定利率变化，不能替代现金匹配。<br>可交付成果：久期匹配与免疫策略模拟"
  }
 ],
 "cards": [
  {
   "id": "U57-C-01",
   "lesson": "U57-L01",
   "front": "养老金经济净值可能改善，同时对冲合约需要立即补充现金。<br>这里最相关的概念是什么？",
   "back": "<b>负债驱动投资</b> · liability driven investment /ˌlaɪəˈbɪlɪti ˈdɹɪvən ɪnˈvɛstmənt/<br>围绕未来支付义务配置资产并管理利率和通胀敏感度。"
  },
  {
   "id": "U57-C-02",
   "lesson": "U57-L02",
   "front": "资产增长仍慢于负债增长时，绝对收益为正也会扩大缺口。<br>这里最相关的概念是什么？",
   "back": "<b>现值缺口</b> · present value gap /ˈpɹɛzənt ˈvælju ˈɡæp/<br>未来义务现值超过可覆盖资产价值的部分，本节以负债减资产计。"
  },
  {
   "id": "U57-C-03",
   "lesson": "U57-L03",
   "front": "时间经过后久期会改变，需要定期重算。<br>这里最相关的概念是什么？",
   "back": "<b>免疫策略</b> · immunization /ˌɪmjunəˈzeɪʃən/<br>在一定利率变化假设下匹配资产和负债现值及敏感度，以降低资金缺口波动。"
  },
  {
   "id": "U57-C-04",
   "lesson": "U57-L04",
   "front": "某年需支付100万元却只能在次年收回本金时，合计金额相等仍然不够。<br>这里最相关的概念是什么？",
   "back": "<b>现金流匹配</b> · cash flow matching /ˈkæʃ ˈfloʊ ˈmætʃɪŋ/<br>让资产各期本金和利息按时间及金额对应计划给付。"
  },
  {
   "id": "U57-C-05",
   "lesson": "U57-L05",
   "front": "匹配规模不同的资产和负债时，不能只比较久期年数。<br>这里最相关的概念是什么？",
   "back": "<b>金额久期</b> · dollar duration /ˈdɑlɝ dʊˈɹeɪʃən/<br>市值乘以修正久期，对应利率单位变化的近似金额敏感度。"
  },
  {
   "id": "U57-C-06",
   "lesson": "U57-L06",
   "front": "价值随市场波动且可能需要折价，已质押资产通常不能再随意拿去支付其他义务。<br>这里最相关的概念是什么？",
   "back": "<b>担保品</b> · collateral /kəˈlætɝəl/<br>为保障合同履约而提供的合资格资产。"
  },
  {
   "id": "U57-C-07",
   "lesson": "U57-L07",
   "front": "即使另一笔长期资产在经济上对冲了损失，也需要在清算要求的期限内交付。<br>这里最相关的概念是什么？",
   "back": "<b>变动保证金</b> · variation margin /ˌvɛɹiˈeɪʃən ˈmɑɹdʒən/<br>随头寸盯市盈亏收付的资金或担保品。"
  },
  {
   "id": "U57-C-08",
   "lesson": "U57-L08",
   "front": "适合研究单一未来给付，但特定期限节点变化会影响大部分持仓。<br>这里最相关的概念是什么？",
   "back": "<b>集中期限组合</b> · bullet portfolio /ˈbʊlət pɔɹtˈfoʊliˌoʊ/<br>将主要债券到期时间集中在一个目标附近的结构。"
  },
  {
   "id": "U57-C-09",
   "lesson": "U57-L09",
   "front": "即便平均久期与集中期限方案相同，对曲线扭转和凸性的反应仍有差别。<br>这里最相关的概念是什么？",
   "back": "<b>哑铃型组合</b> · barbell portfolio /ˈbɑɹˌbɛl pɔɹtˈfoʊliˌoʊ/<br>把持仓主要放在短端和长端，中间期限较少。"
  },
  {
   "id": "U57-C-10",
   "lesson": "U57-L10",
   "front": "即使未实际违约，评级下降也可能引起利差扩大、价格下跌和被动调整。<br>这里最相关的概念是什么？",
   "back": "<b>信用迁移</b> · credit migration /ˈkɹɛdət maɪˈɡɹeɪʃən/<br>发行人信用质量或评级在持有期间变化。"
  }
 ],
 "terms": [
  {
   "id": "T-U57-01",
   "kp": "FI-10",
   "lesson": "U57-L01",
   "zh": "负债驱动投资",
   "en": "liability driven investment",
   "ipa": "/ˌlaɪəˈbɪlɪti ˈdɹɪvən ɪnˈvɛstmənt/",
   "def_zh": "围绕未来支付义务配置资产并管理利率和通胀敏感度。养老金经济净值可能改善，同时对冲合约需要立即补充现金。",
   "def_en": "Portfolio design around future obligations.",
   "ex": "Liability driven investment targets pension obligations."
  },
  {
   "id": "T-U57-02",
   "kp": "FI-10",
   "lesson": "U57-L02",
   "zh": "现值缺口",
   "en": "present value gap",
   "ipa": "/ˈpɹɛzənt ˈvælju ˈɡæp/",
   "def_zh": "未来义务现值超过可覆盖资产价值的部分，本节以负债减资产计。资产增长仍慢于负债增长时，绝对收益为正也会扩大缺口。",
   "def_en": "Difference between discounted obligations and assets.",
   "ex": "A discount rate change widened the present value gap."
  },
  {
   "id": "T-U57-03",
   "kp": "FI-10",
   "lesson": "U57-L03",
   "zh": "免疫策略",
   "en": "immunization",
   "ipa": "/ˌɪmjunəˈzeɪʃən/",
   "def_zh": "在一定利率变化假设下匹配资产和负债现值及敏感度，以降低资金缺口波动。时间经过后久期会改变，需要定期重算。",
   "def_en": "Matching sensitivities to protect future funding.",
   "ex": "Immunization requires periodic adjustment."
  },
  {
   "id": "T-U57-04",
   "kp": "FI-10",
   "lesson": "U57-L04",
   "zh": "现金流匹配",
   "en": "cash flow matching",
   "ipa": "/ˈkæʃ ˈfloʊ ˈmætʃɪŋ/",
   "def_zh": "让资产各期本金和利息按时间及金额对应计划给付。某年需支付100万元却只能在次年收回本金时，合计金额相等仍然不够。",
   "def_en": "Alignment of scheduled receipts and payments.",
   "ex": "Cash flow matching aligns payment dates."
  },
  {
   "id": "T-U57-05",
   "kp": "FI-10",
   "lesson": "U57-L05",
   "zh": "金额久期",
   "en": "dollar duration",
   "ipa": "/ˈdɑlɝ dʊˈɹeɪʃən/",
   "def_zh": "市值乘以修正久期，对应利率单位变化的近似金额敏感度。匹配规模不同的资产和负债时，不能只比较久期年数。",
   "def_en": "Market value multiplied by modified duration.",
   "ex": "Dollar duration combines value and sensitivity."
  },
  {
   "id": "T-U57-06",
   "kp": "FI-10",
   "lesson": "U57-L06",
   "zh": "担保品",
   "en": "collateral",
   "ipa": "/kəˈlætɝəl/",
   "def_zh": "为保障合同履约而提供的合资格资产。价值随市场波动且可能需要折价，已质押资产通常不能再随意拿去支付其他义务。",
   "def_en": "Assets pledged to support performance.",
   "ex": "Collateral must meet eligibility rules."
  },
  {
   "id": "T-U57-07",
   "kp": "FI-10",
   "lesson": "U57-L07",
   "zh": "变动保证金",
   "en": "variation margin",
   "ipa": "/ˌvɛɹiˈeɪʃən ˈmɑɹdʒən/",
   "def_zh": "随头寸盯市盈亏收付的资金或担保品。即使另一笔长期资产在经济上对冲了损失，也需要在清算要求的期限内交付。",
   "def_en": "Transfers reflecting updated market values.",
   "ex": "Variation margin creates short notice cash needs."
  },
  {
   "id": "T-U57-08",
   "kp": "FI-10",
   "lesson": "U57-L08",
   "zh": "集中期限组合",
   "en": "bullet portfolio",
   "ipa": "/ˈbʊlət pɔɹtˈfoʊliˌoʊ/",
   "def_zh": "将主要债券到期时间集中在一个目标附近的结构。适合研究单一未来给付，但特定期限节点变化会影响大部分持仓。",
   "def_en": "Portfolio with clustered maturities.",
   "ex": "A bullet portfolio clusters maturities."
  },
  {
   "id": "T-U57-09",
   "kp": "FI-10",
   "lesson": "U57-L09",
   "zh": "哑铃型组合",
   "en": "barbell portfolio",
   "ipa": "/ˈbɑɹˌbɛl pɔɹtˈfoʊliˌoʊ/",
   "def_zh": "把持仓主要放在短端和长端，中间期限较少。即便平均久期与集中期限方案相同，对曲线扭转和凸性的反应仍有差别。",
   "def_en": "Portfolio concentrated at short and long maturities.",
   "ex": "A barbell portfolio holds short and long bonds."
  },
  {
   "id": "T-U57-10",
   "kp": "FI-10",
   "lesson": "U57-L10",
   "zh": "信用迁移",
   "en": "credit migration",
   "ipa": "/ˈkɹɛdət maɪˈɡɹeɪʃən/",
   "def_zh": "发行人信用质量或评级在持有期间变化。即使未实际违约，评级下降也可能引起利差扩大、价格下跌和被动调整。",
   "def_en": "Movement between credit quality categories.",
   "ex": "Credit migration affects bond index membership."
  }
 ],
 "cases": {
  "main": "2022年英国养老金面临追加担保压力。负债现值下降时，为什么仍会发生被迫出售资产？<br>以下为教学模拟，按各题独立给定的数据作答。"
 },
 "summary": "<h1>固定收益组合管理</h1><p>2022年英国养老金面临追加担保压力。负债现值下降时，为什么仍会发生被迫出售资产？</p><div class=\"tip\">长期偿付改善与当日现金短缺可以并存。</div><p><b>负债驱动投资</b>　围绕未来支付义务配置资产并管理利率和通胀敏感度。</p><p><b>现值缺口</b>　未来义务现值超过可覆盖资产价值的部分，本节以负债减资产计。</p><p><b>免疫策略</b>　在一定利率变化假设下匹配资产和负债现值及敏感度，以降低资金缺口波动。</p><p><b>现金流匹配</b>　让资产各期本金和利息按时间及金额对应计划给付。</p><p><b>金额久期</b>　市值乘以修正久期，对应利率单位变化的近似金额敏感度。</p><p><b>担保品</b>　为保障合同履约而提供的合资格资产。</p><p><b>变动保证金</b>　随头寸盯市盈亏收付的资金或担保品。</p><p><b>集中期限组合</b>　将主要债券到期时间集中在一个目标附近的结构。</p><p><b>哑铃型组合</b>　把持仓主要放在短端和长端，中间期限较少。</p><p><b>信用迁移</b>　发行人信用质量或评级在持有期间变化。</p><p>负债现值120万元、修正久期8，资产市值160万元。采用同一平移假设，匹配金额久期要求资产修正久期多少？</p><div class=\"formula\">960 ÷ (160) ≈ 6 年</div><p>担保品市值100万元，适用折价率20%，需要交付担保价值85万元，折后不足多少？</p><div class=\"formula\">85-(100-(20)) ≈ 5 万元</div><h3>案例复盘 · 教学模拟</h3><p>模拟养老金资产100亿元、负债现值110亿元；利率变化后资产降到94亿元，负债现值降至100亿元。</p><p>经济缺口从10亿元缩小至6亿元，长期覆盖情况改善。若同期需追加现金担保8亿元，账上只有3亿元，短期仍缺5亿元。</p><p>把未来给付折现表、抵押品清单和现金划拨截止日并排核对，区分合同净值和今日流动性。</p><p>压力测试里同时加入担保品折价与强制出售影响。久期免疫主要应对特定利率变化，不能替代现金匹配。</p>",
 "weekend": {
  "minutes": 90,
  "html": "<h3>久期匹配与免疫策略模拟</h3><p>先用以下模拟数据做两个独立的单元测试，再接入真实材料。公式中 x 代表题目变化的参数，** 表示乘方。</p><p>负债现值120万元、修正久期8，资产市值160万元。采用同一平移假设，匹配金额久期要求资产修正久期多少？</p><pre>960/x</pre><p>960 ÷ (160) ≈ 6 年</p><details><summary>负债现值120万元、修正久期8，资产市值100万元。采用同一平移假设，匹配金额久期要求资产修正久期多少？</summary>960 ÷ (100) ≈ 9.6 年</details><p>担保品市值100万元，适用折价率20%，需要交付担保价值85万元，折后不足多少？</p><pre>85-(100-x)</pre><p>85-(100-(20)) ≈ 5 万元</p><details><summary>担保品市值100万元，适用折价率30%，需要交付担保价值85万元，折后不足多少？</summary>85-(100-(30)) ≈ 15 万元</details><h3>研究记录</h3><p>2022年英国养老金面临追加担保压力。负债现值下降时，为什么仍会发生被迫出售资产？</p><p>列出原始数据、观察日期、计量单位和缺失项。改变一个假设，比较结论。将计算与解释分开保存，记录哪条证据会使你改变判断。</p>"
 },
 "sources": [
  [
   "Bank of England · Anatomy of the 2022 gilt market crisis",
   "https://www.bankofengland.co.uk/-/media/boe/files/working-paper/2023/an-anatomy-of-the-2022-gilt-market-crisis.pdf?hash=457865BF50832AE68BA8A0009A70574F17097FAC&la=en#page=4"
  ]
 ],
 "refs": "链接供案例背景或方法延伸阅读。练习数据均为模拟，未代表实际成交或投资建议。"
};
