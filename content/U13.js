(window.FIN = window.FIN || {units:{}}).units.U13 = {
 "id": "U13",
 "title": "市场组织、指数与有效性",
 "subtitle": "Market Organization & Structure · Security Market Indexes · Market Efficiency",
 "tagline": "案例推演与计算练习",
 "opening": "2021年游戏驿站交易引发市场结构讨论。成交量激增时，屏幕上的最后成交价能保证下一笔大单也按此价格成交吗？",
 "points": [
  "EQ-1",
  "EQ-2",
  "EQ-3"
 ],
 "lessons": [
  {
   "id": "U13-L01",
   "title": "经纪商",
   "minutes": 4,
   "html": "<div class=\"def\"><b>broker</b><br>The broker routed the order.</div><div class=\"hook\"><p>2021年游戏驿站交易引发市场结构讨论。成交量激增时，屏幕上的最后成交价能保证下一笔大单也按此价格成交吗？</p></div><p>受托处理客户委托并安排成交的中介。</p><p>评价服务要比较路由、费用和实际成交结果，佣金为零也可能存在买卖价差。</p><div class=\"muted small\">所属知识点 · 市场组织与交易机制</div>",
   "checks": [
    "U13-CP-01"
   ]
  },
  {
   "id": "U13-L02",
   "title": "做市商",
   "minutes": 4,
   "html": "<div class=\"def\"><b>market maker</b><br>The market maker quoted both sides.</div><p>持续提供买卖报价并承担库存风险的交易参与者。</p><p>波动突然增大时，报价数量可能减少，成交价格也可能明显偏离中间价。</p><h3>模拟案例 · 阅读数据</h3><p>某证券最近成交10元。盘口卖一10.01元有100股，卖二10.10元有400股，买方希望成交300股。</p><details class=\"card\"><summary>回忆上一节 · 经纪商</summary><p>受托处理客户委托并安排成交的中介。评价服务要比较路由、费用和实际成交结果，佣金为零也可能存在买卖价差。</p></details><div class=\"muted small\">所属知识点 · 市场组织与交易机制</div>",
   "checks": [
    "U13-CP-02"
   ]
  },
  {
   "id": "U13-L03",
   "title": "市价单",
   "minutes": 5,
   "html": "<div class=\"def\"><b>market order</b><br>A market order may fill at several prices.</div><p>优先按可获得的市场报价尽快成交的指令。</p><p>最优卖价只有100股时，大额买入可能逐档消耗更高报价，实际均价随后上升。</p><h3>想一想</h3><p>一次交易涉及哪些角色？</p><details class=\"card\"><summary>对照推理过程</summary><p>发行人通过一级市场筹资，已有证券在二级市场转手。经纪商处理委托，交易场所组织撮合，做市商可能用自身库存提供报价，清算机构处理履约安排。</p></details><h3>动手算 · 教学模拟</h3><p>市价买200股，前100股每股10元，其余100股每股10.4元，不计费用，成交均价多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">(10+(10.4)) ÷ 2 ≈ 10.2 元</div></details><div class=\"muted small\">所属知识点 · 市场组织与交易机制</div>",
   "checks": [
    "U13-CP-03"
   ]
  },
  {
   "id": "U13-L04",
   "title": "限价单",
   "minutes": 4,
   "html": "<div class=\"def\"><b>limit order</b><br>A limit order can remain unfilled.</div><p>给买入设最高价或卖出设最低价的指令。</p><p>触及设定价格时仍要排队，成交量不足可能只执行一部分。</p><details class=\"card\"><summary>回忆上一节 · 市价单</summary><p>优先按可获得的市场报价尽快成交的指令。最优卖价只有100股时，大额买入可能逐档消耗更高报价，实际均价随后上升。</p></details><div class=\"muted small\">所属知识点 · 市场组织与交易机制</div>",
   "checks": [
    "U13-CP-04"
   ]
  },
  {
   "id": "U13-L05",
   "title": "追加保证金通知",
   "minutes": 4,
   "html": "<div class=\"def\"><b>margin call</b><br>A margin call creates a cash need.</div><p>账户担保水平不足时要求补充资金或降低头寸的通知。</p><p>价格急变时应核对合同中的处置条件，不同市场的交收与融资规则各异。</p><h3>模拟案例 · 拆解问题</h3><details class=\"card\"><summary>回看前面的推演</summary><p>某证券最近成交10元。盘口卖一10.01元有100股，卖二10.10元有400股，买方希望成交300股。</p></details><p>若报价不撤且无其他人抢先成交，立即买入的成本为100×10.01+200×10.10=3021元。</p><details class=\"card\"><summary>回忆上一节 · 限价单</summary><p>给买入设最高价或卖出设最低价的指令。触及设定价格时仍要排队，成交量不足可能只执行一部分。</p></details><div class=\"muted small\">所属知识点 · 市场组织与交易机制</div>",
   "checks": [
    "U13-CP-05"
   ]
  },
  {
   "id": "U13-L06",
   "title": "未平仓卖空量",
   "minutes": 4,
   "html": "<div class=\"def\"><b>short interest</b><br>Short interest differs from daily volume.</div><p>某一时点尚未回补的卖空头寸规模。</p><p>与流通股相比可以描述拥挤程度，却无法仅凭余额确认未来买盘时间或规模。</p><h3>想一想</h3><p>同样两只股票如何产生三种指数收益？</p><details class=\"card\"><summary>对照推理过程</summary><p>甲涨10%、乙不动，若甲价格权重80%、市值权重30%、等权50%，则三种组合分别涨8%、3%、5%。先看编制方法再解释大盘。</p></details><details class=\"card\"><summary>回忆上一节 · 追加保证金通知</summary><p>账户担保水平不足时要求补充资金或降低头寸的通知。价格急变时应核对合同中的处置条件，不同市场的交收与融资规则各异。</p></details><div class=\"muted small\">所属知识点 · 市场组织与交易机制</div>",
   "checks": [
    "U13-CP-06"
   ]
  },
  {
   "id": "U13-L07",
   "title": "价格加权",
   "minutes": 5,
   "html": "<div class=\"def\"><b>price weighting</b><br>Price weighting favors high share prices.</div><p>以单股报价高低决定成分影响力的指数构造。</p><p>两只股票价格为90和10时前者约占九成，拆股时还要调整除数保持连续。</p><h3>模拟案例 · 验证假设</h3><details class=\"card\"><summary>回看前面的推演</summary><p>某证券最近成交10元。盘口卖一10.01元有100股，卖二10.10元有400股，买方希望成交300股。</p><p>若报价不撤且无其他人抢先成交，立即买入的成本为100×10.01+200×10.10=3021元。</p></details><p>均价10.07元，比最后成交价高0.07元。若限价10.05元，眼下只有100股可成交。</p><h3>动手算 · 教学模拟</h3><p>价格加权指数只有两只股票，第一只报价60元，第二只40元。第一只权重多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">6000 ÷ (60+(40)) ≈ 60 %</div></details><div class=\"muted small\">所属知识点 · 证券市场指数</div>",
   "checks": [
    "U13-CP-07"
   ]
  },
  {
   "id": "U13-L08",
   "title": "市值",
   "minutes": 4,
   "html": "<div class=\"def\"><b>market capitalization</b><br>Market capitalization includes share count.</div><p>股价乘以相应股份数量，衡量权益市场价值。</p><p>指数可能只取自由流通部分，与总股本口径不同，调样时还涉及交易成本。</p><h3>想一想</h3><p>如何检验有效性？</p><details class=\"card\"><summary>对照推理过程</summary><p>只使用历史量价规则针对弱式假说，研究公开公告后的持续反应涉及半强式。须控制共同风险、交易成本和多重尝试，再判断是否有异常收益。</p></details><details class=\"card\"><summary>回忆上一节 · 价格加权</summary><p>以单股报价高低决定成分影响力的指数构造。两只股票价格为90和10时前者约占九成，拆股时还要调整除数保持连续。</p></details><div class=\"muted small\">所属知识点 · 证券市场指数</div>",
   "checks": [
    "U13-CP-08"
   ]
  },
  {
   "id": "U13-L09",
   "title": "等权配置",
   "minutes": 4,
   "html": "<div class=\"def\"><b>equal weighting</b><br>Equal weighting requires periodic trades.</div><p>在调整日让每项成分占相同比重。</p><p>之后涨幅大的成分权重自然上升，恢复等权需要交易，收益比较要包含成本。</p><details class=\"card\"><summary>回忆上一节 · 市值</summary><p>股价乘以相应股份数量，衡量权益市场价值。指数可能只取自由流通部分，与总股本口径不同，调样时还涉及交易成本。</p></details><div class=\"muted small\">所属知识点 · 证券市场指数</div>",
   "checks": [
    "U13-CP-09"
   ]
  },
  {
   "id": "U13-L10",
   "title": "市场有效性",
   "minutes": 5,
   "html": "<div class=\"def\"><b>market efficiency</b><br>Market efficiency depends on the information set.</div><p>讨论价格反映某类信息的程度，弱式看历史交易信息，半强式扩至公开信息，强式还包括私人信息。</p><p>一次暴涨无法单独证明某种策略可持续获利。</p><h3>模拟案例 · 形成判断</h3><details class=\"card\"><summary>回看前面的推演</summary><p>某证券最近成交10元。盘口卖一10.01元有100股，卖二10.10元有400股，买方希望成交300股。</p><p>若报价不撤且无其他人抢先成交，立即买入的成本为100×10.01+200×10.10=3021元。</p><p>均价10.07元，比最后成交价高0.07元。若限价10.05元，眼下只有100股可成交。</p></details><p>估算交易前要对比成交概率和价格风险。跨市场复盘时分开查交易时段、申报单位、交收规则和可卖空资格。</p><h3>回到开场问题</h3><p>2021年游戏驿站交易引发市场结构讨论。成交量激增时，屏幕上的最后成交价能保证下一笔大单也按此价格成交吗？</p><div class=\"tip\">检查盘口深度、订单条件及交易限制。</div><p>复盘时排除两种误读：① 最后成交价等于无限量报价；② 指数上涨会保证个股成交。用本节笔记记录你的判断依据。</p><div class=\"muted small\">所属知识点 · 市场有效性</div>",
   "checks": [
    "U13-CP-10"
   ]
  }
 ],
 "questions": [
  {
   "id": "U13-CP-01",
   "type": "mc",
   "lesson": "U13-L01",
   "kp": "EQ-1",
   "diff": 1,
   "stem": "哪一项最能解释 broker（经纪商）？",
   "options": [
    "持续提供买卖报价并承担库存风险的交易参与者",
    "受托处理客户委托并安排成交的中介",
    "某一时点尚未回补的卖空头寸规模"
   ],
   "answer": 1,
   "explain": "受托处理客户委托并安排成交的中介。评价服务要比较路由、费用和实际成交结果，佣金为零也可能存在买卖价差。",
   "check": true
  },
  {
   "id": "U13-CP-02",
   "type": "mc",
   "lesson": "U13-L02",
   "kp": "EQ-1",
   "diff": 1,
   "stem": "哪一项最能解释 market maker（做市商）？",
   "options": [
    "受托处理客户委托并安排成交的中介",
    "某一时点尚未回补的卖空头寸规模",
    "持续提供买卖报价并承担库存风险的交易参与者"
   ],
   "answer": 2,
   "explain": "持续提供买卖报价并承担库存风险的交易参与者。波动突然增大时，报价数量可能减少，成交价格也可能明显偏离中间价。",
   "check": true
  },
  {
   "id": "U13-CP-03",
   "type": "mc",
   "lesson": "U13-L03",
   "kp": "EQ-1",
   "diff": 1,
   "stem": "哪一项最能解释 market order（市价单）？",
   "options": [
    "优先按可获得的市场报价尽快成交的指令",
    "某一时点尚未回补的卖空头寸规模",
    "在调整日让每项成分占相同比重"
   ],
   "answer": 0,
   "explain": "优先按可获得的市场报价尽快成交的指令。最优卖价只有100股时，大额买入可能逐档消耗更高报价，实际均价随后上升。",
   "check": true
  },
  {
   "id": "U13-CP-04",
   "type": "mc",
   "lesson": "U13-L04",
   "kp": "EQ-1",
   "diff": 1,
   "stem": "哪一项最能解释 limit order（限价单）？",
   "options": [
    "某一时点尚未回补的卖空头寸规模",
    "给买入设最高价或卖出设最低价的指令",
    "优先按可获得的市场报价尽快成交的指令"
   ],
   "answer": 1,
   "explain": "给买入设最高价或卖出设最低价的指令。触及设定价格时仍要排队，成交量不足可能只执行一部分。",
   "check": true
  },
  {
   "id": "U13-CP-05",
   "type": "mc",
   "lesson": "U13-L05",
   "kp": "EQ-1",
   "diff": 1,
   "stem": "哪一项最能解释 margin call（追加保证金通知）？",
   "options": [
    "账户担保水平不足时要求补充资金或降低头寸的通知",
    "在调整日让每项成分占相同比重",
    "股价乘以相应股份数量，衡量权益市场价值"
   ],
   "answer": 0,
   "explain": "账户担保水平不足时要求补充资金或降低头寸的通知。价格急变时应核对合同中的处置条件，不同市场的交收与融资规则各异。",
   "check": true
  },
  {
   "id": "U13-CP-06",
   "type": "mc",
   "lesson": "U13-L06",
   "kp": "EQ-1",
   "diff": 1,
   "stem": "哪一项最能解释 short interest（未平仓卖空量）？",
   "options": [
    "股价乘以相应股份数量，衡量权益市场价值",
    "某一时点尚未回补的卖空头寸规模",
    "以单股报价高低决定成分影响力的指数构造"
   ],
   "answer": 1,
   "explain": "某一时点尚未回补的卖空头寸规模。与流通股相比可以描述拥挤程度，却无法仅凭余额确认未来买盘时间或规模。",
   "check": true
  },
  {
   "id": "U13-CP-07",
   "type": "mc",
   "lesson": "U13-L07",
   "kp": "EQ-2",
   "diff": 1,
   "stem": "哪一项最能解释 price weighting（价格加权）？",
   "options": [
    "以单股报价高低决定成分影响力的指数构造",
    "某一时点尚未回补的卖空头寸规模",
    "账户担保水平不足时要求补充资金或降低头寸的通知"
   ],
   "answer": 0,
   "explain": "以单股报价高低决定成分影响力的指数构造。两只股票价格为90和10时前者约占九成，拆股时还要调整除数保持连续。",
   "check": true
  },
  {
   "id": "U13-CP-08",
   "type": "mc",
   "lesson": "U13-L08",
   "kp": "EQ-2",
   "diff": 1,
   "stem": "哪一项最能解释 market capitalization（市值）？",
   "options": [
    "股价乘以相应股份数量，衡量权益市场价值",
    "优先按可获得的市场报价尽快成交的指令",
    "讨论价格反映某类信息的程度，弱式看历史交易信息，半强式扩至公开信息，强式还包括私人信息"
   ],
   "answer": 0,
   "explain": "股价乘以相应股份数量，衡量权益市场价值。指数可能只取自由流通部分，与总股本口径不同，调样时还涉及交易成本。",
   "check": true
  },
  {
   "id": "U13-CP-09",
   "type": "mc",
   "lesson": "U13-L09",
   "kp": "EQ-2",
   "diff": 1,
   "stem": "哪一项最能解释 equal weighting（等权配置）？",
   "options": [
    "优先按可获得的市场报价尽快成交的指令",
    "在调整日让每项成分占相同比重",
    "讨论价格反映某类信息的程度，弱式看历史交易信息，半强式扩至公开信息，强式还包括私人信息"
   ],
   "answer": 1,
   "explain": "在调整日让每项成分占相同比重。之后涨幅大的成分权重自然上升，恢复等权需要交易，收益比较要包含成本。",
   "check": true
  },
  {
   "id": "U13-CP-10",
   "type": "mc",
   "lesson": "U13-L10",
   "kp": "EQ-3",
   "diff": 1,
   "stem": "哪一项最能解释 market efficiency（市场有效性）？",
   "options": [
    "讨论价格反映某类信息的程度，弱式看历史交易信息，半强式扩至公开信息，强式还包括私人信息",
    "某一时点尚未回补的卖空头寸规模",
    "优先按可获得的市场报价尽快成交的指令"
   ],
   "answer": 0,
   "explain": "讨论价格反映某类信息的程度，弱式看历史交易信息，半强式扩至公开信息，强式还包括私人信息。一次暴涨无法单独证明某种策略可持续获利。",
   "check": true
  },
  {
   "id": "U13-MC-01",
   "type": "mc",
   "lesson": "U13-L01",
   "kp": "EQ-1",
   "diff": 2,
   "stem": "评价服务要比较路由、费用和实际成交结果，佣金为零也可能存在买卖价差。<br>这段话对应哪个概念？",
   "options": [
    "等权配置",
    "未平仓卖空量",
    "经纪商"
   ],
   "answer": 2,
   "explain": "<b>经纪商</b>。评价服务要比较路由、费用和实际成交结果，佣金为零也可能存在买卖价差。<br>经纪商：受托处理客户委托并安排成交的中介。<br>未平仓卖空量：某一时点尚未回补的卖空头寸规模。<br>等权配置：在调整日让每项成分占相同比重。"
  },
  {
   "id": "U13-MC-02",
   "type": "mc",
   "lesson": "U13-L02",
   "kp": "EQ-1",
   "diff": 2,
   "stem": "波动突然增大时，报价数量可能减少，成交价格也可能明显偏离中间价。<br>这段话对应哪个概念？",
   "options": [
    "市值",
    "做市商",
    "限价单"
   ],
   "answer": 1,
   "explain": "<b>做市商</b>。波动突然增大时，报价数量可能减少，成交价格也可能明显偏离中间价。<br>做市商：持续提供买卖报价并承担库存风险的交易参与者。<br>限价单：给买入设最高价或卖出设最低价的指令。<br>市值：股价乘以相应股份数量，衡量权益市场价值。"
  },
  {
   "id": "U13-MC-03",
   "type": "mc",
   "lesson": "U13-L03",
   "kp": "EQ-1",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>A market order may fill at several prices.</i><br>其中的核心术语指什么？",
   "options": [
    "市场有效性",
    "追加保证金通知",
    "市价单"
   ],
   "answer": 2,
   "explain": "<b>市价单</b>。最优卖价只有100股时，大额买入可能逐档消耗更高报价，实际均价随后上升。<br>市价单：优先按可获得的市场报价尽快成交的指令。<br>追加保证金通知：账户担保水平不足时要求补充资金或降低头寸的通知。<br>市场有效性：讨论价格反映某类信息的程度，弱式看历史交易信息，半强式扩至公开信息，强式还包括私人信息。"
  },
  {
   "id": "U13-MC-04",
   "type": "mc",
   "lesson": "U13-L04",
   "kp": "EQ-1",
   "diff": 2,
   "stem": "触及设定价格时仍要排队，成交量不足可能只执行一部分。<br>这段话对应哪个概念？",
   "options": [
    "限价单",
    "追加保证金通知",
    "价格加权"
   ],
   "answer": 0,
   "explain": "<b>限价单</b>。触及设定价格时仍要排队，成交量不足可能只执行一部分。<br>限价单：给买入设最高价或卖出设最低价的指令。<br>追加保证金通知：账户担保水平不足时要求补充资金或降低头寸的通知。<br>价格加权：以单股报价高低决定成分影响力的指数构造。"
  },
  {
   "id": "U13-MC-05",
   "type": "mc",
   "lesson": "U13-L05",
   "kp": "EQ-1",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Demand for additional account collateral.",
   "options": [
    "equal weighting",
    "margin call",
    "market capitalization"
   ],
   "answer": 1,
   "explain": "<b>追加保证金通知</b>。价格急变时应核对合同中的处置条件，不同市场的交收与融资规则各异。<br>追加保证金通知：账户担保水平不足时要求补充资金或降低头寸的通知。<br>市值：股价乘以相应股份数量，衡量权益市场价值。<br>等权配置：在调整日让每项成分占相同比重。"
  },
  {
   "id": "U13-MC-06",
   "type": "mc",
   "lesson": "U13-L06",
   "kp": "EQ-1",
   "diff": 2,
   "stem": "与流通股相比可以描述拥挤程度，却无法仅凭余额确认未来买盘时间或规模。<br>这段话对应哪个概念？",
   "options": [
    "市值",
    "未平仓卖空量",
    "经纪商"
   ],
   "answer": 1,
   "explain": "<b>未平仓卖空量</b>。与流通股相比可以描述拥挤程度，却无法仅凭余额确认未来买盘时间或规模。<br>经纪商：受托处理客户委托并安排成交的中介。<br>未平仓卖空量：某一时点尚未回补的卖空头寸规模。<br>市值：股价乘以相应股份数量，衡量权益市场价值。"
  },
  {
   "id": "U13-MC-07",
   "type": "mc",
   "lesson": "U13-L07",
   "kp": "EQ-2",
   "diff": 2,
   "stem": "两只股票价格为90和10时前者约占九成，拆股时还要调整除数保持连续。<br>这段话对应哪个概念？",
   "options": [
    "等权配置",
    "价格加权",
    "市场有效性"
   ],
   "answer": 1,
   "explain": "<b>价格加权</b>。两只股票价格为90和10时前者约占九成，拆股时还要调整除数保持连续。<br>价格加权：以单股报价高低决定成分影响力的指数构造。<br>等权配置：在调整日让每项成分占相同比重。<br>市场有效性：讨论价格反映某类信息的程度，弱式看历史交易信息，半强式扩至公开信息，强式还包括私人信息。"
  },
  {
   "id": "U13-MC-08",
   "type": "mc",
   "lesson": "U13-L08",
   "kp": "EQ-2",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>Market capitalization includes share count.</i><br>其中的核心术语指什么？",
   "options": [
    "市价单",
    "价格加权",
    "市值"
   ],
   "answer": 2,
   "explain": "<b>市值</b>。指数可能只取自由流通部分，与总股本口径不同，调样时还涉及交易成本。<br>市价单：优先按可获得的市场报价尽快成交的指令。<br>价格加权：以单股报价高低决定成分影响力的指数构造。<br>市值：股价乘以相应股份数量，衡量权益市场价值。"
  },
  {
   "id": "U13-MC-09",
   "type": "mc",
   "lesson": "U13-L09",
   "kp": "EQ-2",
   "diff": 2,
   "stem": "之后涨幅大的成分权重自然上升，恢复等权需要交易，收益比较要包含成本。<br>这段话对应哪个概念？",
   "options": [
    "等权配置",
    "未平仓卖空量",
    "限价单"
   ],
   "answer": 0,
   "explain": "<b>等权配置</b>。之后涨幅大的成分权重自然上升，恢复等权需要交易，收益比较要包含成本。<br>限价单：给买入设最高价或卖出设最低价的指令。<br>未平仓卖空量：某一时点尚未回补的卖空头寸规模。<br>等权配置：在调整日让每项成分占相同比重。"
  },
  {
   "id": "U13-MC-10",
   "type": "mc",
   "lesson": "U13-L10",
   "kp": "EQ-3",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Extent to which prices reflect information.",
   "options": [
    "market efficiency",
    "equal weighting",
    "market order"
   ],
   "answer": 0,
   "explain": "<b>市场有效性</b>。一次暴涨无法单独证明某种策略可持续获利。<br>市价单：优先按可获得的市场报价尽快成交的指令。<br>等权配置：在调整日让每项成分占相同比重。<br>市场有效性：讨论价格反映某类信息的程度，弱式看历史交易信息，半强式扩至公开信息，强式还包括私人信息。"
  },
  {
   "id": "U13-CS-01",
   "type": "mc",
   "lesson": "U13-L10",
   "kp": "EQ-3",
   "diff": 3,
   "stem": "对本案例「市场组织、指数与有效性」，最合理的判断是什么？",
   "options": [
    "最后成交价等于无限量报价",
    "检查盘口深度、订单条件及交易限制",
    "指数上涨会保证个股成交"
   ],
   "answer": 1,
   "explain": "检查盘口深度、订单条件及交易限制。受托处理客户委托并安排成交的中介。评价服务要比较路由、费用和实际成交结果，佣金为零也可能存在买卖价差。",
   "caseId": "main"
  },
  {
   "id": "U13-CS-02",
   "type": "mc",
   "lesson": "U13-L03",
   "kp": "EQ-1",
   "diff": 2,
   "stem": "市价买200股，前100股每股10元，其余100股每股10.4元，不计费用，成交均价多少？",
   "options": [
    "12.24元",
    "14.28元",
    "10.2元"
   ],
   "answer": 2,
   "explain": "(10+(10.4)) ÷ 2 ≈ 10.2 元",
   "caseId": "main"
  },
  {
   "id": "U13-NUM-01",
   "kp": "EQ-1",
   "type": "num",
   "lesson": "U13-L03",
   "stem": "市价买200股，前100股每股10元，其余100股每股11元，不计费用，成交均价多少？ 输入数值，保留两位小数。",
   "answer": 10.5,
   "tol": 0.00501,
   "unit": "元",
   "explain": "(10+(11)) ÷ 2 ≈ 10.5 元",
   "diff": 2
  },
  {
   "id": "U13-CS-03",
   "type": "mc",
   "lesson": "U13-L07",
   "kp": "EQ-2",
   "diff": 2,
   "stem": "价格加权指数只有两只股票，第一只报价60元，第二只40元。第一只权重多少？",
   "options": [
    "60%",
    "48%",
    "36%"
   ],
   "answer": 0,
   "explain": "6000 ÷ (60+(40)) ≈ 60 %",
   "caseId": "main"
  },
  {
   "id": "U13-NUM-02",
   "kp": "EQ-2",
   "type": "num",
   "lesson": "U13-L07",
   "stem": "价格加权指数只有两只股票，第一只报价60元，第二只20元。第一只权重多少？ 输入数值，保留两位小数。",
   "answer": 75.0,
   "tol": 0.00501,
   "unit": "%",
   "explain": "6000 ÷ (60+(20)) ≈ 75 %",
   "diff": 2
  },
  {
   "id": "U13-OPEN-01",
   "type": "open",
   "kp": "EQ-3",
   "lesson": "U13-L10",
   "diff": 3,
   "stem": "2021年游戏驿站交易引发市场结构讨论。成交量激增时，屏幕上的最后成交价能保证下一笔大单也按此价格成交吗？请用两条证据回应「最后成交价等于无限量报价」，并指出还需要哪些数据。",
   "reference": "检查盘口深度、订单条件及交易限制。<br>某证券最近成交10元。盘口卖一10.01元有100股，卖二10.10元有400股，买方希望成交300股。<br>若报价不撤且无其他人抢先成交，立即买入的成本为100×10.01+200×10.10=3021元。<br>均价10.07元，比最后成交价高0.07元。若限价10.05元，眼下只有100股可成交。<br>估算交易前要对比成交概率和价格风险。跨市场复盘时分开查交易时段、申报单位、交收规则和可卖空资格。<br>可交付成果：比较市值加权、等权、价格加权指数的构建差异"
  }
 ],
 "cards": [
  {
   "id": "U13-C-01",
   "lesson": "U13-L01",
   "front": "评价服务要比较路由、费用和实际成交结果，佣金为零也可能存在买卖价差。<br>这里最相关的概念是什么？",
   "back": "<b>经纪商</b> · broker /ˈbɹoʊkɝ/<br>受托处理客户委托并安排成交的中介。"
  },
  {
   "id": "U13-C-02",
   "lesson": "U13-L02",
   "front": "波动突然增大时，报价数量可能减少，成交价格也可能明显偏离中间价。<br>这里最相关的概念是什么？",
   "back": "<b>做市商</b> · market maker /ˈmɑɹkɪt ˈmeɪkɝ/<br>持续提供买卖报价并承担库存风险的交易参与者。"
  },
  {
   "id": "U13-C-03",
   "lesson": "U13-L03",
   "front": "最优卖价只有100股时，大额买入可能逐档消耗更高报价，实际均价随后上升。<br>这里最相关的概念是什么？",
   "back": "<b>市价单</b> · market order /ˈmɑɹkɪt ˈɔɹdɝ/<br>优先按可获得的市场报价尽快成交的指令。"
  },
  {
   "id": "U13-C-04",
   "lesson": "U13-L04",
   "front": "触及设定价格时仍要排队，成交量不足可能只执行一部分。<br>这里最相关的概念是什么？",
   "back": "<b>限价单</b> · limit order /ˈlɪmət ˈɔɹdɝ/<br>给买入设最高价或卖出设最低价的指令。"
  },
  {
   "id": "U13-C-05",
   "lesson": "U13-L05",
   "front": "价格急变时应核对合同中的处置条件，不同市场的交收与融资规则各异。<br>这里最相关的概念是什么？",
   "back": "<b>追加保证金通知</b> · margin call /ˈmɑɹdʒən ˈkɔl/<br>账户担保水平不足时要求补充资金或降低头寸的通知。"
  },
  {
   "id": "U13-C-06",
   "lesson": "U13-L06",
   "front": "与流通股相比可以描述拥挤程度，却无法仅凭余额确认未来买盘时间或规模。<br>这里最相关的概念是什么？",
   "back": "<b>未平仓卖空量</b> · short interest /ˈʃɔɹt ˈɪntɹəst/<br>某一时点尚未回补的卖空头寸规模。"
  },
  {
   "id": "U13-C-07",
   "lesson": "U13-L07",
   "front": "两只股票价格为90和10时前者约占九成，拆股时还要调整除数保持连续。<br>这里最相关的概念是什么？",
   "back": "<b>价格加权</b> · price weighting /ˈpɹaɪs ˈweɪtɪŋ/<br>以单股报价高低决定成分影响力的指数构造。"
  },
  {
   "id": "U13-C-08",
   "lesson": "U13-L08",
   "front": "指数可能只取自由流通部分，与总股本口径不同，调样时还涉及交易成本。<br>这里最相关的概念是什么？",
   "back": "<b>市值</b> · market capitalization /ˈmɑɹkɪt ˌkæpɪtəlɪˈzeɪʃən/<br>股价乘以相应股份数量，衡量权益市场价值。"
  },
  {
   "id": "U13-C-09",
   "lesson": "U13-L09",
   "front": "之后涨幅大的成分权重自然上升，恢复等权需要交易，收益比较要包含成本。<br>这里最相关的概念是什么？",
   "back": "<b>等权配置</b> · equal weighting /ˈikwəl ˈweɪtɪŋ/<br>在调整日让每项成分占相同比重。"
  },
  {
   "id": "U13-C-10",
   "lesson": "U13-L10",
   "front": "一次暴涨无法单独证明某种策略可持续获利。<br>这里最相关的概念是什么？",
   "back": "<b>市场有效性</b> · market efficiency /ˈmɑɹkɪt ɪˈfɪʃənsi/<br>讨论价格反映某类信息的程度，弱式看历史交易信息，半强式扩至公开信息，强式还包括私人信息。"
  }
 ],
 "terms": [
  {
   "id": "T-U13-01",
   "kp": "EQ-1",
   "lesson": "U13-L01",
   "zh": "经纪商",
   "en": "broker",
   "ipa": "/ˈbɹoʊkɝ/",
   "def_zh": "受托处理客户委托并安排成交的中介。评价服务要比较路由、费用和实际成交结果，佣金为零也可能存在买卖价差。",
   "def_en": "Intermediary handling client orders.",
   "ex": "The broker routed the order."
  },
  {
   "id": "T-U13-02",
   "kp": "EQ-1",
   "lesson": "U13-L02",
   "zh": "做市商",
   "en": "market maker",
   "ipa": "/ˈmɑɹkɪt ˈmeɪkɝ/",
   "def_zh": "持续提供买卖报价并承担库存风险的交易参与者。波动突然增大时，报价数量可能减少，成交价格也可能明显偏离中间价。",
   "def_en": "Dealer providing two sided quotes.",
   "ex": "The market maker quoted both sides."
  },
  {
   "id": "T-U13-03",
   "kp": "EQ-1",
   "lesson": "U13-L03",
   "zh": "市价单",
   "en": "market order",
   "ipa": "/ˈmɑɹkɪt ˈɔɹdɝ/",
   "def_zh": "优先按可获得的市场报价尽快成交的指令。最优卖价只有100股时，大额买入可能逐档消耗更高报价，实际均价随后上升。",
   "def_en": "Instruction prioritizing execution at available prices.",
   "ex": "A market order may fill at several prices."
  },
  {
   "id": "T-U13-04",
   "kp": "EQ-1",
   "lesson": "U13-L04",
   "zh": "限价单",
   "en": "limit order",
   "ipa": "/ˈlɪmət ˈɔɹdɝ/",
   "def_zh": "给买入设最高价或卖出设最低价的指令。触及设定价格时仍要排队，成交量不足可能只执行一部分。",
   "def_en": "Instruction imposing a price boundary.",
   "ex": "A limit order can remain unfilled."
  },
  {
   "id": "T-U13-05",
   "kp": "EQ-1",
   "lesson": "U13-L05",
   "zh": "追加保证金通知",
   "en": "margin call",
   "ipa": "/ˈmɑɹdʒən ˈkɔl/",
   "def_zh": "账户担保水平不足时要求补充资金或降低头寸的通知。价格急变时应核对合同中的处置条件，不同市场的交收与融资规则各异。",
   "def_en": "Demand for additional account collateral.",
   "ex": "A margin call creates a cash need."
  },
  {
   "id": "T-U13-06",
   "kp": "EQ-1",
   "lesson": "U13-L06",
   "zh": "未平仓卖空量",
   "en": "short interest",
   "ipa": "/ˈʃɔɹt ˈɪntɹəst/",
   "def_zh": "某一时点尚未回补的卖空头寸规模。与流通股相比可以描述拥挤程度，却无法仅凭余额确认未来买盘时间或规模。",
   "def_en": "Outstanding shares sold short.",
   "ex": "Short interest differs from daily volume."
  },
  {
   "id": "T-U13-07",
   "kp": "EQ-2",
   "lesson": "U13-L07",
   "zh": "价格加权",
   "en": "price weighting",
   "ipa": "/ˈpɹaɪs ˈweɪtɪŋ/",
   "def_zh": "以单股报价高低决定成分影响力的指数构造。两只股票价格为90和10时前者约占九成，拆股时还要调整除数保持连续。",
   "def_en": "Index construction based on share prices.",
   "ex": "Price weighting favors high share prices."
  },
  {
   "id": "T-U13-08",
   "kp": "EQ-2",
   "lesson": "U13-L08",
   "zh": "市值",
   "en": "market capitalization",
   "ipa": "/ˈmɑɹkɪt ˌkæpɪtəlɪˈzeɪʃən/",
   "def_zh": "股价乘以相应股份数量，衡量权益市场价值。指数可能只取自由流通部分，与总股本口径不同，调样时还涉及交易成本。",
   "def_en": "Share price times outstanding shares.",
   "ex": "Market capitalization includes share count."
  },
  {
   "id": "T-U13-09",
   "kp": "EQ-2",
   "lesson": "U13-L09",
   "zh": "等权配置",
   "en": "equal weighting",
   "ipa": "/ˈikwəl ˈweɪtɪŋ/",
   "def_zh": "在调整日让每项成分占相同比重。之后涨幅大的成分权重自然上升，恢复等权需要交易，收益比较要包含成本。",
   "def_en": "Identical target allocation across constituents.",
   "ex": "Equal weighting requires periodic trades."
  },
  {
   "id": "T-U13-10",
   "kp": "EQ-3",
   "lesson": "U13-L10",
   "zh": "市场有效性",
   "en": "market efficiency",
   "ipa": "/ˈmɑɹkɪt ɪˈfɪʃənsi/",
   "def_zh": "讨论价格反映某类信息的程度，弱式看历史交易信息，半强式扩至公开信息，强式还包括私人信息。一次暴涨无法单独证明某种策略可持续获利。",
   "def_en": "Extent to which prices reflect information.",
   "ex": "Market efficiency depends on the information set."
  }
 ],
 "cases": {
  "main": "2021年游戏驿站交易引发市场结构讨论。成交量激增时，屏幕上的最后成交价能保证下一笔大单也按此价格成交吗？<br>以下为教学模拟，按各题独立给定的数据作答。"
 },
 "summary": "<h1>市场组织、指数与有效性</h1><p>2021年游戏驿站交易引发市场结构讨论。成交量激增时，屏幕上的最后成交价能保证下一笔大单也按此价格成交吗？</p><div class=\"tip\">检查盘口深度、订单条件及交易限制。</div><p><b>经纪商</b>　受托处理客户委托并安排成交的中介。</p><p><b>做市商</b>　持续提供买卖报价并承担库存风险的交易参与者。</p><p><b>市价单</b>　优先按可获得的市场报价尽快成交的指令。</p><p><b>限价单</b>　给买入设最高价或卖出设最低价的指令。</p><p><b>追加保证金通知</b>　账户担保水平不足时要求补充资金或降低头寸的通知。</p><p><b>未平仓卖空量</b>　某一时点尚未回补的卖空头寸规模。</p><p><b>价格加权</b>　以单股报价高低决定成分影响力的指数构造。</p><p><b>市值</b>　股价乘以相应股份数量，衡量权益市场价值。</p><p><b>等权配置</b>　在调整日让每项成分占相同比重。</p><p><b>市场有效性</b>　讨论价格反映某类信息的程度，弱式看历史交易信息，半强式扩至公开信息，强式还包括私人信息。</p><p>市价买200股，前100股每股10元，其余100股每股10.4元，不计费用，成交均价多少？</p><div class=\"formula\">(10+(10.4)) ÷ 2 ≈ 10.2 元</div><p>价格加权指数只有两只股票，第一只报价60元，第二只40元。第一只权重多少？</p><div class=\"formula\">6000 ÷ (60+(40)) ≈ 60 %</div><h3>案例复盘 · 教学模拟</h3><p>某证券最近成交10元。盘口卖一10.01元有100股，卖二10.10元有400股，买方希望成交300股。</p><p>若报价不撤且无其他人抢先成交，立即买入的成本为100×10.01+200×10.10=3021元。</p><p>均价10.07元，比最后成交价高0.07元。若限价10.05元，眼下只有100股可成交。</p><p>估算交易前要对比成交概率和价格风险。跨市场复盘时分开查交易时段、申报单位、交收规则和可卖空资格。</p>",
 "weekend": {
  "minutes": 90,
  "html": "<h3>比较市值加权、等权、价格加权指数的构建差异</h3><p>先用以下模拟数据做两个独立的单元测试，再接入真实材料。公式中 x 代表题目变化的参数，** 表示乘方。</p><p>市价买200股，前100股每股10元，其余100股每股10.4元，不计费用，成交均价多少？</p><pre>(10+x)/2</pre><p>(10+(10.4)) ÷ 2 ≈ 10.2 元</p><details><summary>市价买200股，前100股每股10元，其余100股每股11元，不计费用，成交均价多少？</summary>(10+(11)) ÷ 2 ≈ 10.5 元</details><p>价格加权指数只有两只股票，第一只报价60元，第二只40元。第一只权重多少？</p><pre>6000/(60+x)</pre><p>6000 ÷ (60+(40)) ≈ 60 %</p><details><summary>价格加权指数只有两只股票，第一只报价60元，第二只20元。第一只权重多少？</summary>6000 ÷ (60+(20)) ≈ 75 %</details><h3>研究记录</h3><p>2021年游戏驿站交易引发市场结构讨论。成交量激增时，屏幕上的最后成交价能保证下一笔大单也按此价格成交吗？</p><p>列出原始数据、观察日期、计量单位和缺失项。改变一个假设，比较结论。将计算与解释分开保存，记录哪条证据会使你改变判断。</p>"
 },
 "sources": [
  [
   "SEC · Equity and options market structure in early 2021",
   "https://www.sec.gov/newsroom/press-releases/2021-212"
  ]
 ],
 "refs": "链接供案例背景或方法延伸阅读。练习数据均为模拟，未代表实际成交或投资建议。"
};
