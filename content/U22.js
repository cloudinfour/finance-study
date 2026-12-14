(window.FIN = window.FIN || {units:{}}).units.U22 = {
 "id": "U22",
 "title": "财报质量与排雷",
 "subtitle": "Financial Reporting Quality",
 "tagline": "案例推演与计算练习",
 "opening": "读到一份质疑销售真实性的做空报告。如何区分有用线索与未经验证的推断？",
 "points": [
  "FSA-10"
 ],
 "lessons": [
  {
   "id": "U22-L01",
   "title": "盈余质量",
   "minutes": 5,
   "html": "<div class=\"def\"><b>earnings quality</b><br>Recurring sales support earnings quality.</div><div class=\"hook\"><p>读到一份质疑销售真实性的做空报告。如何区分有用线索与未经验证的推断？</p></div><p>利润反映持续经营表现并能够转化为现金的程度。</p><p>一次处置收益可以完全合规，却很难支持未来每年的利润预测。</p><h3>动手算 · 教学模拟</h3><p>净利润85万元，经营现金净流入40万元，按两者差额估计应计项目？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">85-(40) ≈ 45 万元</div></details><div class=\"muted small\">所属知识点 · 财报质量与风险识别</div>",
   "checks": [
    "U22-CP-01"
   ]
  },
  {
   "id": "U22-L02",
   "title": "应计项目",
   "minutes": 4,
   "html": "<div class=\"def\"><b>accruals</b><br>Large accruals deserve investigation.</div><p>收入费用确认和现金收付不同步形成的调整。</p><p>用净利减经营现金做简化筛查时，先剔除季节性备货和快速扩张的影响。</p><h3>模拟案例 · 阅读数据</h3><p>连锁店宣称同店销售增长20%。调查者仅在促销周末访问三家核心商圈门店，估计实际增长5%。</p><details class=\"card\"><summary>回忆上一节 · 盈余质量</summary><p>利润反映持续经营表现并能够转化为现金的程度。一次处置收益可以完全合规，却很难支持未来每年的利润预测。</p></details><div class=\"muted small\">所属知识点 · 财报质量与风险识别</div>",
   "checks": [
    "U22-CP-02"
   ]
  },
  {
   "id": "U22-L03",
   "title": "渠道压货",
   "minutes": 4,
   "html": "<div class=\"def\"><b>channel stuffing</b><br>Channel stuffing can precede returns.</div><p>通过提前向经销商大量发货使短期销售看起来强劲。</p><p>比较经销库存、期后退货和终端动销，分清真实消费与销售时点前移。</p><h3>想一想</h3><p>存货和应收同时上升意味着什么？</p><details class=\"card\"><summary>对照推理过程</summary><p>可能是新品备货与账期延长，也可能是渠道消化变慢。对比应收账龄、期后回款、退货及存货跌价，将替代解释分别列出。</p></details><details class=\"card\"><summary>回忆上一节 · 应计项目</summary><p>收入费用确认和现金收付不同步形成的调整。用净利减经营现金做简化筛查时，先剔除季节性备货和快速扩张的影响。</p></details><div class=\"muted small\">所属知识点 · 财报质量与风险识别</div>",
   "checks": [
    "U22-CP-03"
   ]
  },
  {
   "id": "U22-L04",
   "title": "应收周转天数",
   "minutes": 5,
   "html": "<div class=\"def\"><b>days sales outstanding</b><br>Longer payment terms increased days sales outstanding.</div><p>平均贸易应收除以同期赊销收入再乘期间天数。</p><p>若从30天升至70天，先查客户结构及信用政策，不能直接认定虚构销售。</p><h3>动手算 · 教学模拟</h3><p>全年赊销730万元，平均应收120万元，按365天计算应收周转天数？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">(120) ÷ 730 × 365 ≈ 60 天</div></details><div class=\"muted small\">所属知识点 · 财报质量与风险识别</div>",
   "checks": [
    "U22-CP-04"
   ]
  },
  {
   "id": "U22-L05",
   "title": "存货周转率",
   "minutes": 4,
   "html": "<div class=\"def\"><b>inventory turnover</b><br>Inventory turnover slowed after expansion.</div><p>销售成本除以平均存货，描述存货在期内转化为销售成本的速度。</p><p>收入增长而周转放慢时，要检查积压、扩产备料和跌价准备。</p><h3>模拟案例 · 拆解问题</h3><details class=\"card\"><summary>回看前面的推演</summary><p>连锁店宣称同店销售增长20%。调查者仅在促销周末访问三家核心商圈门店，估计实际增长5%。</p></details><p>先核对同店范围、营业时长和线上订单。不同门店与日期无法直接替代全年全渠道数据。</p><details class=\"card\"><summary>回忆上一节 · 应收周转天数</summary><p>平均贸易应收除以同期赊销收入再乘期间天数。若从30天升至70天，先查客户结构及信用政策，不能直接认定虚构销售。</p></details><div class=\"muted small\">所属知识点 · 财报质量与风险识别</div>",
   "checks": [
    "U22-CP-05"
   ]
  },
  {
   "id": "U22-L06",
   "title": "关联方",
   "minutes": 4,
   "html": "<div class=\"def\"><b>related party</b><br>A related party supplied key materials.</div><p>能施加控制、共同控制或重大影响等特殊关系的交易对象。</p><p>核对成交价格、付款期限和最终受益人，判断条件是否接近独立交易。</p><h3>想一想</h3><p>怎样验证月底突增的销售？</p><details class=\"card\"><summary>对照推理过程</summary><p>跨月抽取发货、签收、收款和退货时间，特别查看次月红字冲销。按最终控制权转移时点重新归期，比较调整前后利润。</p></details><details class=\"card\"><summary>回忆上一节 · 存货周转率</summary><p>销售成本除以平均存货，描述存货在期内转化为销售成本的速度。收入增长而周转放慢时，要检查积压、扩产备料和跌价准备。</p></details><div class=\"muted small\">所属知识点 · 财报质量与风险识别</div>",
   "checks": [
    "U22-CP-06"
   ]
  },
  {
   "id": "U22-L07",
   "title": "截止测试",
   "minutes": 4,
   "html": "<div class=\"def\"><b>cutoff test</b><br>A cutoff test checks transaction dates.</div><p>检查资产负债表日前后交易是否计入正确期间。</p><p>把年末发货单与次年验收和退货记录匹配，可发现收入提前确认的迹象。</p><h3>模拟案例 · 验证假设</h3><details class=\"card\"><summary>回看前面的推演</summary><p>连锁店宣称同店销售增长20%。调查者仅在促销周末访问三家核心商圈门店，估计实际增长5%。</p><p>先核对同店范围、营业时长和线上订单。不同门店与日期无法直接替代全年全渠道数据。</p></details><p>按地区、店龄、工作日与节假日分层，逐层估算客流、成交率和客单价，给出区间而非单点。</p><details class=\"card\"><summary>回忆上一节 · 关联方</summary><p>能施加控制、共同控制或重大影响等特殊关系的交易对象。核对成交价格、付款期限和最终受益人，判断条件是否接近独立交易。</p></details><div class=\"muted small\">所属知识点 · 财报质量与风险识别</div>",
   "checks": [
    "U22-CP-07"
   ]
  },
  {
   "id": "U22-L08",
   "title": "外部函证",
   "minutes": 4,
   "html": "<div class=\"def\"><b>confirmation</b><br>Independent confirmation supports the reported balance.</div><p>向独立第三方直接核实余额或交易条件的取证方法。</p><p>核对银行余额时还需控制寄送和回函路径，避免只依赖企业提供的截图。</p><h3>想一想</h3><p>有审计就可以取消调查吗？</p><details class=\"card\"><summary>对照推理过程</summary><p>审计有重要性和证据范围，不能保证发现每笔异常。阅读关键审计事项及程序，再核查治理层如何回应重要判断和内控缺口。</p></details><details class=\"card\"><summary>回忆上一节 · 截止测试</summary><p>检查资产负债表日前后交易是否计入正确期间。把年末发货单与次年验收和退货记录匹配，可发现收入提前确认的迹象。</p></details><div class=\"muted small\">所属知识点 · 财报质量与风险识别</div>",
   "checks": [
    "U22-CP-08"
   ]
  },
  {
   "id": "U22-L09",
   "title": "财报重述",
   "minutes": 4,
   "html": "<div class=\"def\"><b>restatement</b><br>A restatement changed prior earnings.</div><p>对先前发布的报表数字进行更正或按要求重列。</p><p>重建历史序列要分清投资当时可见的版本和后来修订的版本。</p><details class=\"card\"><summary>回忆上一节 · 外部函证</summary><p>向独立第三方直接核实余额或交易条件的取证方法。核对银行余额时还需控制寄送和回函路径，避免只依赖企业提供的截图。</p></details><div class=\"muted small\">所属知识点 · 财报质量与风险识别</div>",
   "checks": [
    "U22-CP-09"
   ]
  },
  {
   "id": "U22-L10",
   "title": "审计委员会",
   "minutes": 5,
   "html": "<div class=\"def\"><b>audit committee</b><br>The audit committee questioned the estimate.</div><p>董事会中负责监督财务报告、内控和审计沟通的机构。</p><p>遇到重大分歧时可查独立成员背景、会议披露和整改跟踪。</p><h3>模拟案例 · 形成判断</h3><details class=\"card\"><summary>回看前面的推演</summary><p>连锁店宣称同店销售增长20%。调查者仅在促销周末访问三家核心商圈门店，估计实际增长5%。</p><p>先核对同店范围、营业时长和线上订单。不同门店与日期无法直接替代全年全渠道数据。</p><p>按地区、店龄、工作日与节假日分层，逐层估算客流、成交率和客单价，给出区间而非单点。</p></details><p>再用采购、税费和回款交叉验证。披露调查者利益关系，列出能推翻各方说法的原始材料。</p><h3>回到开场问题</h3><p>读到一份质疑销售真实性的做空报告。如何区分有用线索与未经验证的推断？</p><div class=\"tip\">还原样本和口径，再独立验证。</div><p>复盘时排除两种误读：① 做空者获利说明结论一定正确；② 只要有利益关系就忽略所有证据。用本节笔记记录你的判断依据。</p><div class=\"muted small\">所属知识点 · 财报质量与风险识别</div>",
   "checks": [
    "U22-CP-10"
   ]
  }
 ],
 "questions": [
  {
   "id": "U22-CP-01",
   "type": "mc",
   "lesson": "U22-L01",
   "kp": "FSA-10",
   "diff": 1,
   "stem": "哪一项最能解释 earnings quality（盈余质量）？",
   "options": [
    "收入费用确认和现金收付不同步形成的调整",
    "利润反映持续经营表现并能够转化为现金的程度",
    "检查资产负债表日前后交易是否计入正确期间"
   ],
   "answer": 1,
   "explain": "利润反映持续经营表现并能够转化为现金的程度。一次处置收益可以完全合规，却很难支持未来每年的利润预测。",
   "check": true
  },
  {
   "id": "U22-CP-02",
   "type": "mc",
   "lesson": "U22-L02",
   "kp": "FSA-10",
   "diff": 1,
   "stem": "哪一项最能解释 accruals（应计项目）？",
   "options": [
    "董事会中负责监督财务报告、内控和审计沟通的机构",
    "收入费用确认和现金收付不同步形成的调整",
    "向独立第三方直接核实余额或交易条件的取证方法"
   ],
   "answer": 1,
   "explain": "收入费用确认和现金收付不同步形成的调整。用净利减经营现金做简化筛查时，先剔除季节性备货和快速扩张的影响。",
   "check": true
  },
  {
   "id": "U22-CP-03",
   "type": "mc",
   "lesson": "U22-L03",
   "kp": "FSA-10",
   "diff": 1,
   "stem": "哪一项最能解释 channel stuffing（渠道压货）？",
   "options": [
    "通过提前向经销商大量发货使短期销售看起来强劲",
    "能施加控制、共同控制或重大影响等特殊关系的交易对象",
    "利润反映持续经营表现并能够转化为现金的程度"
   ],
   "answer": 0,
   "explain": "通过提前向经销商大量发货使短期销售看起来强劲。比较经销库存、期后退货和终端动销，分清真实消费与销售时点前移。",
   "check": true
  },
  {
   "id": "U22-CP-04",
   "type": "mc",
   "lesson": "U22-L04",
   "kp": "FSA-10",
   "diff": 1,
   "stem": "哪一项最能解释 days sales outstanding（应收周转天数）？",
   "options": [
    "销售成本除以平均存货，描述存货在期内转化为销售成本的速度",
    "通过提前向经销商大量发货使短期销售看起来强劲",
    "平均贸易应收除以同期赊销收入再乘期间天数"
   ],
   "answer": 2,
   "explain": "平均贸易应收除以同期赊销收入再乘期间天数。若从30天升至70天，先查客户结构及信用政策，不能直接认定虚构销售。",
   "check": true
  },
  {
   "id": "U22-CP-05",
   "type": "mc",
   "lesson": "U22-L05",
   "kp": "FSA-10",
   "diff": 1,
   "stem": "哪一项最能解释 inventory turnover（存货周转率）？",
   "options": [
    "董事会中负责监督财务报告、内控和审计沟通的机构",
    "销售成本除以平均存货，描述存货在期内转化为销售成本的速度",
    "检查资产负债表日前后交易是否计入正确期间"
   ],
   "answer": 1,
   "explain": "销售成本除以平均存货，描述存货在期内转化为销售成本的速度。收入增长而周转放慢时，要检查积压、扩产备料和跌价准备。",
   "check": true
  },
  {
   "id": "U22-CP-06",
   "type": "mc",
   "lesson": "U22-L06",
   "kp": "FSA-10",
   "diff": 1,
   "stem": "哪一项最能解释 related party（关联方）？",
   "options": [
    "向独立第三方直接核实余额或交易条件的取证方法",
    "能施加控制、共同控制或重大影响等特殊关系的交易对象",
    "销售成本除以平均存货，描述存货在期内转化为销售成本的速度"
   ],
   "answer": 1,
   "explain": "能施加控制、共同控制或重大影响等特殊关系的交易对象。核对成交价格、付款期限和最终受益人，判断条件是否接近独立交易。",
   "check": true
  },
  {
   "id": "U22-CP-07",
   "type": "mc",
   "lesson": "U22-L07",
   "kp": "FSA-10",
   "diff": 1,
   "stem": "哪一项最能解释 cutoff test（截止测试）？",
   "options": [
    "销售成本除以平均存货，描述存货在期内转化为销售成本的速度",
    "检查资产负债表日前后交易是否计入正确期间",
    "董事会中负责监督财务报告、内控和审计沟通的机构"
   ],
   "answer": 1,
   "explain": "检查资产负债表日前后交易是否计入正确期间。把年末发货单与次年验收和退货记录匹配，可发现收入提前确认的迹象。",
   "check": true
  },
  {
   "id": "U22-CP-08",
   "type": "mc",
   "lesson": "U22-L08",
   "kp": "FSA-10",
   "diff": 1,
   "stem": "哪一项最能解释 confirmation（外部函证）？",
   "options": [
    "利润反映持续经营表现并能够转化为现金的程度",
    "向独立第三方直接核实余额或交易条件的取证方法",
    "检查资产负债表日前后交易是否计入正确期间"
   ],
   "answer": 1,
   "explain": "向独立第三方直接核实余额或交易条件的取证方法。核对银行余额时还需控制寄送和回函路径，避免只依赖企业提供的截图。",
   "check": true
  },
  {
   "id": "U22-CP-09",
   "type": "mc",
   "lesson": "U22-L09",
   "kp": "FSA-10",
   "diff": 1,
   "stem": "哪一项最能解释 restatement（财报重述）？",
   "options": [
    "对先前发布的报表数字进行更正或按要求重列",
    "检查资产负债表日前后交易是否计入正确期间",
    "销售成本除以平均存货，描述存货在期内转化为销售成本的速度"
   ],
   "answer": 0,
   "explain": "对先前发布的报表数字进行更正或按要求重列。重建历史序列要分清投资当时可见的版本和后来修订的版本。",
   "check": true
  },
  {
   "id": "U22-CP-10",
   "type": "mc",
   "lesson": "U22-L10",
   "kp": "FSA-10",
   "diff": 1,
   "stem": "哪一项最能解释 audit committee（审计委员会）？",
   "options": [
    "检查资产负债表日前后交易是否计入正确期间",
    "董事会中负责监督财务报告、内控和审计沟通的机构",
    "对先前发布的报表数字进行更正或按要求重列"
   ],
   "answer": 1,
   "explain": "董事会中负责监督财务报告、内控和审计沟通的机构。遇到重大分歧时可查独立成员背景、会议披露和整改跟踪。",
   "check": true
  },
  {
   "id": "U22-MC-01",
   "type": "mc",
   "lesson": "U22-L01",
   "kp": "FSA-10",
   "diff": 2,
   "stem": "一次处置收益可以完全合规，却很难支持未来每年的利润预测。<br>这段话对应哪个概念？",
   "options": [
    "盈余质量",
    "截止测试",
    "关联方"
   ],
   "answer": 0,
   "explain": "<b>盈余质量</b>。一次处置收益可以完全合规，却很难支持未来每年的利润预测。<br>盈余质量：利润反映持续经营表现并能够转化为现金的程度。<br>关联方：能施加控制、共同控制或重大影响等特殊关系的交易对象。<br>截止测试：检查资产负债表日前后交易是否计入正确期间。"
  },
  {
   "id": "U22-MC-02",
   "type": "mc",
   "lesson": "U22-L02",
   "kp": "FSA-10",
   "diff": 2,
   "stem": "用净利减经营现金做简化筛查时，先剔除季节性备货和快速扩张的影响。<br>这段话对应哪个概念？",
   "options": [
    "关联方",
    "应计项目",
    "外部函证"
   ],
   "answer": 1,
   "explain": "<b>应计项目</b>。用净利减经营现金做简化筛查时，先剔除季节性备货和快速扩张的影响。<br>应计项目：收入费用确认和现金收付不同步形成的调整。<br>关联方：能施加控制、共同控制或重大影响等特殊关系的交易对象。<br>外部函证：向独立第三方直接核实余额或交易条件的取证方法。"
  },
  {
   "id": "U22-MC-03",
   "type": "mc",
   "lesson": "U22-L03",
   "kp": "FSA-10",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>Channel stuffing can precede returns.</i><br>其中的核心术语指什么？",
   "options": [
    "审计委员会",
    "渠道压货",
    "应计项目"
   ],
   "answer": 1,
   "explain": "<b>渠道压货</b>。比较经销库存、期后退货和终端动销，分清真实消费与销售时点前移。<br>应计项目：收入费用确认和现金收付不同步形成的调整。<br>渠道压货：通过提前向经销商大量发货使短期销售看起来强劲。<br>审计委员会：董事会中负责监督财务报告、内控和审计沟通的机构。"
  },
  {
   "id": "U22-MC-04",
   "type": "mc",
   "lesson": "U22-L04",
   "kp": "FSA-10",
   "diff": 2,
   "stem": "若从30天升至70天，先查客户结构及信用政策，不能直接认定虚构销售。<br>这段话对应哪个概念？",
   "options": [
    "外部函证",
    "应收周转天数",
    "应计项目"
   ],
   "answer": 1,
   "explain": "<b>应收周转天数</b>。若从30天升至70天，先查客户结构及信用政策，不能直接认定虚构销售。<br>应计项目：收入费用确认和现金收付不同步形成的调整。<br>应收周转天数：平均贸易应收除以同期赊销收入再乘期间天数。<br>外部函证：向独立第三方直接核实余额或交易条件的取证方法。"
  },
  {
   "id": "U22-MC-05",
   "type": "mc",
   "lesson": "U22-L05",
   "kp": "FSA-10",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Cost of sales relative to average inventory.",
   "options": [
    "audit committee",
    "days sales outstanding",
    "inventory turnover"
   ],
   "answer": 2,
   "explain": "<b>存货周转率</b>。收入增长而周转放慢时，要检查积压、扩产备料和跌价准备。<br>应收周转天数：平均贸易应收除以同期赊销收入再乘期间天数。<br>存货周转率：销售成本除以平均存货，描述存货在期内转化为销售成本的速度。<br>审计委员会：董事会中负责监督财务报告、内控和审计沟通的机构。"
  },
  {
   "id": "U22-MC-06",
   "type": "mc",
   "lesson": "U22-L06",
   "kp": "FSA-10",
   "diff": 2,
   "stem": "核对成交价格、付款期限和最终受益人，判断条件是否接近独立交易。<br>这段话对应哪个概念？",
   "options": [
    "应计项目",
    "关联方",
    "财报重述"
   ],
   "answer": 1,
   "explain": "<b>关联方</b>。核对成交价格、付款期限和最终受益人，判断条件是否接近独立交易。<br>应计项目：收入费用确认和现金收付不同步形成的调整。<br>关联方：能施加控制、共同控制或重大影响等特殊关系的交易对象。<br>财报重述：对先前发布的报表数字进行更正或按要求重列。"
  },
  {
   "id": "U22-MC-07",
   "type": "mc",
   "lesson": "U22-L07",
   "kp": "FSA-10",
   "diff": 2,
   "stem": "把年末发货单与次年验收和退货记录匹配，可发现收入提前确认的迹象。<br>这段话对应哪个概念？",
   "options": [
    "截止测试",
    "外部函证",
    "盈余质量"
   ],
   "answer": 0,
   "explain": "<b>截止测试</b>。把年末发货单与次年验收和退货记录匹配，可发现收入提前确认的迹象。<br>盈余质量：利润反映持续经营表现并能够转化为现金的程度。<br>截止测试：检查资产负债表日前后交易是否计入正确期间。<br>外部函证：向独立第三方直接核实余额或交易条件的取证方法。"
  },
  {
   "id": "U22-MC-08",
   "type": "mc",
   "lesson": "U22-L08",
   "kp": "FSA-10",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>Independent confirmation supports the reported balance.</i><br>其中的核心术语指什么？",
   "options": [
    "关联方",
    "审计委员会",
    "外部函证"
   ],
   "answer": 2,
   "explain": "<b>外部函证</b>。核对银行余额时还需控制寄送和回函路径，避免只依赖企业提供的截图。<br>关联方：能施加控制、共同控制或重大影响等特殊关系的交易对象。<br>外部函证：向独立第三方直接核实余额或交易条件的取证方法。<br>审计委员会：董事会中负责监督财务报告、内控和审计沟通的机构。"
  },
  {
   "id": "U22-MC-09",
   "type": "mc",
   "lesson": "U22-L09",
   "kp": "FSA-10",
   "diff": 2,
   "stem": "重建历史序列要分清投资当时可见的版本和后来修订的版本。<br>这段话对应哪个概念？",
   "options": [
    "财报重述",
    "外部函证",
    "盈余质量"
   ],
   "answer": 0,
   "explain": "<b>财报重述</b>。重建历史序列要分清投资当时可见的版本和后来修订的版本。<br>盈余质量：利润反映持续经营表现并能够转化为现金的程度。<br>外部函证：向独立第三方直接核实余额或交易条件的取证方法。<br>财报重述：对先前发布的报表数字进行更正或按要求重列。"
  },
  {
   "id": "U22-MC-10",
   "type": "mc",
   "lesson": "U22-L10",
   "kp": "FSA-10",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Board group overseeing reporting and audit.",
   "options": [
    "days sales outstanding",
    "audit committee",
    "accruals"
   ],
   "answer": 1,
   "explain": "<b>审计委员会</b>。遇到重大分歧时可查独立成员背景、会议披露和整改跟踪。<br>应计项目：收入费用确认和现金收付不同步形成的调整。<br>应收周转天数：平均贸易应收除以同期赊销收入再乘期间天数。<br>审计委员会：董事会中负责监督财务报告、内控和审计沟通的机构。"
  },
  {
   "id": "U22-CS-01",
   "type": "mc",
   "lesson": "U22-L10",
   "kp": "FSA-10",
   "diff": 3,
   "stem": "对本案例「财报质量与排雷」，最合理的判断是什么？",
   "options": [
    "还原样本和口径，再独立验证",
    "只要有利益关系就忽略所有证据",
    "做空者获利说明结论一定正确"
   ],
   "answer": 0,
   "explain": "还原样本和口径，再独立验证。利润反映持续经营表现并能够转化为现金的程度。一次处置收益可以完全合规，却很难支持未来每年的利润预测。",
   "caseId": "main"
  },
  {
   "id": "U22-CS-02",
   "type": "mc",
   "lesson": "U22-L04",
   "kp": "FSA-10",
   "diff": 2,
   "stem": "全年赊销730万元，平均应收120万元，按365天计算应收周转天数？",
   "options": [
    "72天",
    "84天",
    "60天"
   ],
   "answer": 2,
   "explain": "(120) ÷ 730 × 365 ≈ 60 天",
   "caseId": "main"
  },
  {
   "id": "U22-NUM-01",
   "kp": "FSA-10",
   "type": "num",
   "lesson": "U22-L04",
   "stem": "全年赊销730万元，平均应收180万元，按365天计算应收周转天数？ 输入数值，保留两位小数。",
   "answer": 90.0,
   "tol": 0.00501,
   "unit": "天",
   "explain": "(180) ÷ 730 × 365 ≈ 90 天",
   "diff": 2
  },
  {
   "id": "U22-CS-03",
   "type": "mc",
   "lesson": "U22-L01",
   "kp": "FSA-10",
   "diff": 2,
   "stem": "净利润85万元，经营现金净流入40万元，按两者差额估计应计项目？",
   "options": [
    "63万元",
    "54万元",
    "45万元"
   ],
   "answer": 2,
   "explain": "85-(40) ≈ 45 万元",
   "caseId": "main"
  },
  {
   "id": "U22-NUM-02",
   "kp": "FSA-10",
   "type": "num",
   "lesson": "U22-L01",
   "stem": "净利润85万元，经营现金净流入65万元，按两者差额估计应计项目？ 输入数值，保留两位小数。",
   "answer": 20.0,
   "tol": 0.00501,
   "unit": "万元",
   "explain": "85-(65) ≈ 20 万元",
   "diff": 2
  },
  {
   "id": "U22-OPEN-01",
   "type": "open",
   "kp": "FSA-10",
   "lesson": "U22-L10",
   "diff": 3,
   "stem": "读到一份质疑销售真实性的做空报告。如何区分有用线索与未经验证的推断？请用两条证据回应「做空者获利说明结论一定正确」，并指出还需要哪些数据。",
   "reference": "还原样本和口径，再独立验证。<br>连锁店宣称同店销售增长20%。调查者仅在促销周末访问三家核心商圈门店，估计实际增长5%。<br>先核对同店范围、营业时长和线上订单。不同门店与日期无法直接替代全年全渠道数据。<br>按地区、店龄、工作日与节假日分层，逐层估算客流、成交率和客单价，给出区间而非单点。<br>再用采购、税费和回款交叉验证。披露调查者利益关系，列出能推翻各方说法的原始材料。<br>可交付成果：★ 排雷规则引擎：应收、存货、现金流背离等 10+ 条预警规则"
  }
 ],
 "cards": [
  {
   "id": "U22-C-01",
   "lesson": "U22-L01",
   "front": "一次处置收益可以完全合规，却很难支持未来每年的利润预测。<br>这里最相关的概念是什么？",
   "back": "<b>盈余质量</b> · earnings quality /ˈɝnɪŋz ˈkwɑləti/<br>利润反映持续经营表现并能够转化为现金的程度。"
  },
  {
   "id": "U22-C-02",
   "lesson": "U22-L02",
   "front": "用净利减经营现金做简化筛查时，先剔除季节性备货和快速扩张的影响。<br>这里最相关的概念是什么？",
   "back": "<b>应计项目</b> · accruals /əˈkɹuəlz/<br>收入费用确认和现金收付不同步形成的调整。"
  },
  {
   "id": "U22-C-03",
   "lesson": "U22-L03",
   "front": "比较经销库存、期后退货和终端动销，分清真实消费与销售时点前移。<br>这里最相关的概念是什么？",
   "back": "<b>渠道压货</b> · channel stuffing /ˈtʃænəl ˈstəfɪŋ/<br>通过提前向经销商大量发货使短期销售看起来强劲。"
  },
  {
   "id": "U22-C-04",
   "lesson": "U22-L04",
   "front": "若从30天升至70天，先查客户结构及信用政策，不能直接认定虚构销售。<br>这里最相关的概念是什么？",
   "back": "<b>应收周转天数</b> · days sales outstanding /ˈdeɪz ˈseɪlz ˌaʊtˈstændɪŋ/<br>平均贸易应收除以同期赊销收入再乘期间天数。"
  },
  {
   "id": "U22-C-05",
   "lesson": "U22-L05",
   "front": "收入增长而周转放慢时，要检查积压、扩产备料和跌价准备。<br>这里最相关的概念是什么？",
   "back": "<b>存货周转率</b> · inventory turnover /ˌɪnvənˈtɔɹi ˈtɝˌnoʊvɝ/<br>销售成本除以平均存货，描述存货在期内转化为销售成本的速度。"
  },
  {
   "id": "U22-C-06",
   "lesson": "U22-L06",
   "front": "核对成交价格、付款期限和最终受益人，判断条件是否接近独立交易。<br>这里最相关的概念是什么？",
   "back": "<b>关联方</b> · related party /ˌɹiˈleɪtɪd ˈpɑɹti/<br>能施加控制、共同控制或重大影响等特殊关系的交易对象。"
  },
  {
   "id": "U22-C-07",
   "lesson": "U22-L07",
   "front": "把年末发货单与次年验收和退货记录匹配，可发现收入提前确认的迹象。<br>这里最相关的概念是什么？",
   "back": "<b>截止测试</b> · cutoff test /ˈkəˌtɔf ˈtɛst/<br>检查资产负债表日前后交易是否计入正确期间。"
  },
  {
   "id": "U22-C-08",
   "lesson": "U22-L08",
   "front": "核对银行余额时还需控制寄送和回函路径，避免只依赖企业提供的截图。<br>这里最相关的概念是什么？",
   "back": "<b>外部函证</b> · confirmation /ˌkɑnfɝˈmeɪʃən/<br>向独立第三方直接核实余额或交易条件的取证方法。"
  },
  {
   "id": "U22-C-09",
   "lesson": "U22-L09",
   "front": "重建历史序列要分清投资当时可见的版本和后来修订的版本。<br>这里最相关的概念是什么？",
   "back": "<b>财报重述</b> · restatement /ɹiˈsteɪtmənt/<br>对先前发布的报表数字进行更正或按要求重列。"
  },
  {
   "id": "U22-C-10",
   "lesson": "U22-L10",
   "front": "遇到重大分歧时可查独立成员背景、会议披露和整改跟踪。<br>这里最相关的概念是什么？",
   "back": "<b>审计委员会</b> · audit committee /ˈɔdɪt kəˈmɪti/<br>董事会中负责监督财务报告、内控和审计沟通的机构。"
  }
 ],
 "terms": [
  {
   "id": "T-U22-01",
   "kp": "FSA-10",
   "lesson": "U22-L01",
   "zh": "盈余质量",
   "en": "earnings quality",
   "ipa": "/ˈɝnɪŋz ˈkwɑləti/",
   "def_zh": "利润反映持续经营表现并能够转化为现金的程度。一次处置收益可以完全合规，却很难支持未来每年的利润预测。",
   "def_en": "Sustainability and cash support of earnings.",
   "ex": "Recurring sales support earnings quality."
  },
  {
   "id": "T-U22-02",
   "kp": "FSA-10",
   "lesson": "U22-L02",
   "zh": "应计项目",
   "en": "accruals",
   "ipa": "/əˈkɹuəlz/",
   "def_zh": "收入费用确认和现金收付不同步形成的调整。用净利减经营现金做简化筛查时，先剔除季节性备货和快速扩张的影响。",
   "def_en": "Timing differences between recognition and cash flows.",
   "ex": "Large accruals deserve investigation."
  },
  {
   "id": "T-U22-03",
   "kp": "FSA-10",
   "lesson": "U22-L03",
   "zh": "渠道压货",
   "en": "channel stuffing",
   "ipa": "/ˈtʃænəl ˈstəfɪŋ/",
   "def_zh": "通过提前向经销商大量发货使短期销售看起来强劲。比较经销库存、期后退货和终端动销，分清真实消费与销售时点前移。",
   "def_en": "Excess shipments to distributors.",
   "ex": "Channel stuffing can precede returns."
  },
  {
   "id": "T-U22-04",
   "kp": "FSA-10",
   "lesson": "U22-L04",
   "zh": "应收周转天数",
   "en": "days sales outstanding",
   "ipa": "/ˈdeɪz ˈseɪlz ˌaʊtˈstændɪŋ/",
   "def_zh": "平均贸易应收除以同期赊销收入再乘期间天数。若从30天升至70天，先查客户结构及信用政策，不能直接认定虚构销售。",
   "def_en": "Average collection period for credit sales.",
   "ex": "Longer payment terms increased days sales outstanding."
  },
  {
   "id": "T-U22-05",
   "kp": "FSA-10",
   "lesson": "U22-L05",
   "zh": "存货周转率",
   "en": "inventory turnover",
   "ipa": "/ˌɪnvənˈtɔɹi ˈtɝˌnoʊvɝ/",
   "def_zh": "销售成本除以平均存货，描述存货在期内转化为销售成本的速度。收入增长而周转放慢时，要检查积压、扩产备料和跌价准备。",
   "def_en": "Cost of sales relative to average inventory.",
   "ex": "Inventory turnover slowed after expansion."
  },
  {
   "id": "T-U22-06",
   "kp": "FSA-10",
   "lesson": "U22-L06",
   "zh": "关联方",
   "en": "related party",
   "ipa": "/ˌɹiˈleɪtɪd ˈpɑɹti/",
   "def_zh": "能施加控制、共同控制或重大影响等特殊关系的交易对象。核对成交价格、付款期限和最终受益人，判断条件是否接近独立交易。",
   "def_en": "Person or entity with a specified close relationship.",
   "ex": "A related party supplied key materials."
  },
  {
   "id": "T-U22-07",
   "kp": "FSA-10",
   "lesson": "U22-L07",
   "zh": "截止测试",
   "en": "cutoff test",
   "ipa": "/ˈkəˌtɔf ˈtɛst/",
   "def_zh": "检查资产负债表日前后交易是否计入正确期间。把年末发货单与次年验收和退货记录匹配，可发现收入提前确认的迹象。",
   "def_en": "Check of transaction timing around period end.",
   "ex": "A cutoff test checks transaction dates."
  },
  {
   "id": "T-U22-08",
   "kp": "FSA-10",
   "lesson": "U22-L08",
   "zh": "外部函证",
   "en": "confirmation",
   "ipa": "/ˌkɑnfɝˈmeɪʃən/",
   "def_zh": "向独立第三方直接核实余额或交易条件的取证方法。核对银行余额时还需控制寄送和回函路径，避免只依赖企业提供的截图。",
   "def_en": "Evidence obtained directly from another party.",
   "ex": "Independent confirmation supports the reported balance."
  },
  {
   "id": "T-U22-09",
   "kp": "FSA-10",
   "lesson": "U22-L09",
   "zh": "财报重述",
   "en": "restatement",
   "ipa": "/ɹiˈsteɪtmənt/",
   "def_zh": "对先前发布的报表数字进行更正或按要求重列。重建历史序列要分清投资当时可见的版本和后来修订的版本。",
   "def_en": "Revision of previously reported figures.",
   "ex": "A restatement changed prior earnings."
  },
  {
   "id": "T-U22-10",
   "kp": "FSA-10",
   "lesson": "U22-L10",
   "zh": "审计委员会",
   "en": "audit committee",
   "ipa": "/ˈɔdɪt kəˈmɪti/",
   "def_zh": "董事会中负责监督财务报告、内控和审计沟通的机构。遇到重大分歧时可查独立成员背景、会议披露和整改跟踪。",
   "def_en": "Board group overseeing reporting and audit.",
   "ex": "The audit committee questioned the estimate."
  }
 ],
 "cases": {
  "main": "读到一份质疑销售真实性的做空报告。如何区分有用线索与未经验证的推断？<br>以下为教学模拟，按各题独立给定的数据作答。"
 },
 "summary": "<h1>财报质量与排雷</h1><p>读到一份质疑销售真实性的做空报告。如何区分有用线索与未经验证的推断？</p><div class=\"tip\">还原样本和口径，再独立验证。</div><p><b>盈余质量</b>　利润反映持续经营表现并能够转化为现金的程度。</p><p><b>应计项目</b>　收入费用确认和现金收付不同步形成的调整。</p><p><b>渠道压货</b>　通过提前向经销商大量发货使短期销售看起来强劲。</p><p><b>应收周转天数</b>　平均贸易应收除以同期赊销收入再乘期间天数。</p><p><b>存货周转率</b>　销售成本除以平均存货，描述存货在期内转化为销售成本的速度。</p><p><b>关联方</b>　能施加控制、共同控制或重大影响等特殊关系的交易对象。</p><p><b>截止测试</b>　检查资产负债表日前后交易是否计入正确期间。</p><p><b>外部函证</b>　向独立第三方直接核实余额或交易条件的取证方法。</p><p><b>财报重述</b>　对先前发布的报表数字进行更正或按要求重列。</p><p><b>审计委员会</b>　董事会中负责监督财务报告、内控和审计沟通的机构。</p><p>全年赊销730万元，平均应收120万元，按365天计算应收周转天数？</p><div class=\"formula\">(120) ÷ 730 × 365 ≈ 60 天</div><p>净利润85万元，经营现金净流入40万元，按两者差额估计应计项目？</p><div class=\"formula\">85-(40) ≈ 45 万元</div><h3>案例复盘 · 教学模拟</h3><p>连锁店宣称同店销售增长20%。调查者仅在促销周末访问三家核心商圈门店，估计实际增长5%。</p><p>先核对同店范围、营业时长和线上订单。不同门店与日期无法直接替代全年全渠道数据。</p><p>按地区、店龄、工作日与节假日分层，逐层估算客流、成交率和客单价，给出区间而非单点。</p><p>再用采购、税费和回款交叉验证。披露调查者利益关系，列出能推翻各方说法的原始材料。</p>",
 "weekend": {
  "minutes": 90,
  "html": "<h3>★ 排雷规则引擎：应收、存货、现金流背离等 10+ 条预警规则</h3><p>先用以下模拟数据做两个独立的单元测试，再接入真实材料。公式中 x 代表题目变化的参数，** 表示乘方。</p><p>全年赊销730万元，平均应收120万元，按365天计算应收周转天数？</p><pre>x/730*365</pre><p>(120) ÷ 730 × 365 ≈ 60 天</p><details><summary>全年赊销730万元，平均应收180万元，按365天计算应收周转天数？</summary>(180) ÷ 730 × 365 ≈ 90 天</details><p>净利润85万元，经营现金净流入40万元，按两者差额估计应计项目？</p><pre>85-x</pre><p>85-(40) ≈ 45 万元</p><details><summary>净利润85万元，经营现金净流入65万元，按两者差额估计应计项目？</summary>85-(65) ≈ 20 万元</details><h3>研究记录</h3><p>读到一份质疑销售真实性的做空报告。如何区分有用线索与未经验证的推断？</p><p>列出原始数据、观察日期、计量单位和缺失项。改变一个假设，比较结论。将计算与解释分开保存，记录哪条证据会使你改变判断。</p>"
 },
 "sources": [
  [
   "Financial Reporting Quality",
   "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/financial-reporting-quality"
  ]
 ],
 "refs": "链接供案例背景或方法延伸阅读。练习数据均为模拟，未代表实际成交或投资建议。"
};
