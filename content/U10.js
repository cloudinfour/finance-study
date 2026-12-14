(window.FIN = window.FIN || {units:{}}).units.U10 = {
 "id": "U10",
 "title": "宏观：产出、周期与通胀",
 "subtitle": "Output, Business Cycles & Inflation",
 "tagline": "案例推演与计算练习",
 "opening": "美国2022年6月消费者价格同比上涨9.1%。一年后同比涨幅回落，购物账单一定变小了吗？",
 "points": [
  "EC-3"
 ],
 "lessons": [
  {
   "id": "U10-L01",
   "title": "国内生产总值",
   "minutes": 5,
   "html": "<div class=\"def\"><b>gross domestic product</b><br>Gross domestic product measures domestic production.</div><div class=\"hook\"><p>美国2022年6月消费者价格同比上涨9.1%。一年后同比涨幅回落，购物账单一定变小了吗？</p></div><p>一段时间内经济体境内最终产品和服务的市场价值。</p><p>面粉已计入面包售价，若再把全部面粉销售额相加就会重复计算。</p><h3>动手算 · 教学模拟</h3><p>消费60、投资20、政府购买25、出口10、进口15，支出法国内生产总值多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">115-(15) ≈ 100 亿元</div></details><div class=\"muted small\">所属知识点 · 总产出、经济周期与通胀</div>",
   "checks": [
    "U10-CP-01"
   ]
  },
  {
   "id": "U10-L02",
   "title": "增加值",
   "minutes": 4,
   "html": "<div class=\"def\"><b>value added</b><br>The bakery generated value added.</div><p>产出价值扣除生产中消耗的外购中间投入。</p><p>面包店卖出100元面包，外购原料40元，这一环节新增60元，尚未扣工资。</p><h3>模拟案例 · 阅读数据</h3><p>一个固定购物篮从100元涨到109.10元，下一年又涨3%。</p><details class=\"card\"><summary>回忆上一节 · 国内生产总值</summary><p>一段时间内经济体境内最终产品和服务的市场价值。面粉已计入面包售价，若再把全部面粉销售额相加就会重复计算。</p></details><div class=\"muted small\">所属知识点 · 总产出、经济周期与通胀</div>",
   "checks": [
    "U10-CP-02"
   ]
  },
  {
   "id": "U10-L03",
   "title": "实际产出",
   "minutes": 4,
   "html": "<div class=\"def\"><b>real output</b><br>Real output excludes pure price changes.</div><p>剔除价格变化后衡量生产数量的指标。</p><p>销售额增加10%且所有价格同涨10%时，数量可能完全没有增加。</p><h3>想一想</h3><p>支出法为什么要减进口？</p><details class=\"card\"><summary>对照推理过程</summary><p>消费、投资和政府购买可能已含境外生产的产品。用消费加投资加政府购买加出口减进口，是把核算范围还原到境内生产。</p></details><details class=\"card\"><summary>回忆上一节 · 增加值</summary><p>产出价值扣除生产中消耗的外购中间投入。面包店卖出100元面包，外购原料40元，这一环节新增60元，尚未扣工资。</p></details><div class=\"muted small\">所属知识点 · 总产出、经济周期与通胀</div>",
   "checks": [
    "U10-CP-03"
   ]
  },
  {
   "id": "U10-L04",
   "title": "总需求",
   "minutes": 4,
   "html": "<div class=\"def\"><b>aggregate demand</b><br>Higher borrowing costs dampened aggregate demand.</div><p>在不同总体价格水平下，家庭、企业、政府和海外对本国产出的需求总量。</p><p>融资变贵压低投资时，支出端可能整体转弱。</p><details class=\"card\"><summary>回忆上一节 · 实际产出</summary><p>剔除价格变化后衡量生产数量的指标。销售额增加10%且所有价格同涨10%时，数量可能完全没有增加。</p></details><div class=\"muted small\">所属知识点 · 总产出、经济周期与通胀</div>",
   "checks": [
    "U10-CP-04"
   ]
  },
  {
   "id": "U10-L05",
   "title": "供给冲击",
   "minutes": 4,
   "html": "<div class=\"def\"><b>supply shock</b><br>A supply shock raised production costs.</div><p>突然改变生产能力或成本的事件。</p><p>能源供应中断可能同时推高物价并压低产量，不能只用需求过热解释。</p><h3>模拟案例 · 拆解问题</h3><details class=\"card\"><summary>回看前面的推演</summary><p>一个固定购物篮从100元涨到109.10元，下一年又涨3%。</p></details><p>第二年末价格约112.37元。同比增速比第一年低6.1个百分点，累计成本却提高约12.37%。</p><details class=\"card\"><summary>回忆上一节 · 总需求</summary><p>在不同总体价格水平下，家庭、企业、政府和海外对本国产出的需求总量。融资变贵压低投资时，支出端可能整体转弱。</p></details><div class=\"muted small\">所属知识点 · 总产出、经济周期与通胀</div>",
   "checks": [
    "U10-CP-05"
   ]
  },
  {
   "id": "U10-L06",
   "title": "经济周期",
   "minutes": 4,
   "html": "<div class=\"def\"><b>business cycle</b><br>Hiring varies over the business cycle.</div><p>整体经济围绕长期趋势发生扩张、见顶、收缩和触底的过程。</p><p>库存调整与就业往往不同步，单月数据不足以确认转折。</p><h3>想一想</h3><p>怎样区分需求冲击与供应冲击？</p><details class=\"card\"><summary>对照推理过程</summary><p>其他条件不变，需求扩张常伴随产出和价格同升；不利供给冲击可能让价格涨、产出降。实际数据可能叠加两种作用，应对照订单和产能。</p></details><details class=\"card\"><summary>回忆上一节 · 供给冲击</summary><p>突然改变生产能力或成本的事件。能源供应中断可能同时推高物价并压低产量，不能只用需求过热解释。</p></details><div class=\"muted small\">所属知识点 · 总产出、经济周期与通胀</div>",
   "checks": [
    "U10-CP-06"
   ]
  },
  {
   "id": "U10-L07",
   "title": "领先指标",
   "minutes": 4,
   "html": "<div class=\"def\"><b>leading indicator</b><br>New orders serve as a leading indicator.</div><p>往往在整体活动转向之前先变化的序列。</p><p>新订单可能先于产量恶化，失业数据则可能滞后，信号需要交叉验证。</p><h3>模拟案例 · 验证假设</h3><details class=\"card\"><summary>回看前面的推演</summary><p>一个固定购物篮从100元涨到109.10元，下一年又涨3%。</p><p>第二年末价格约112.37元。同比增速比第一年低6.1个百分点，累计成本却提高约12.37%。</p></details><p>若收入两年只增长10%，可买到的篮子数相对起点约为110÷112.37，购买力下降约2.11%。</p><details class=\"card\"><summary>回忆上一节 · 经济周期</summary><p>整体经济围绕长期趋势发生扩张、见顶、收缩和触底的过程。库存调整与就业往往不同步，单月数据不足以确认转折。</p></details><div class=\"muted small\">所属知识点 · 总产出、经济周期与通胀</div>",
   "checks": [
    "U10-CP-07"
   ]
  },
  {
   "id": "U10-L08",
   "title": "消费者价格指数",
   "minutes": 5,
   "html": "<div class=\"def\"><b>consumer price index</b><br>Rent affects the consumer price index.</div><p>追踪代表性消费篮子价格随时间的变化。</p><p>家庭租金占比高于统计权重时，自身感受可能与公布均值不同。</p><h3>想一想</h3><p>什么叫领先与滞后？</p><details class=\"card\"><summary>对照推理过程</summary><p>把新订单、当期生产、就业调整按日期排在同一时间线上。若某指标要几个月后才发布，研究时必须按可见日期回放。</p></details><h3>动手算 · 教学模拟</h3><p>去年价格指数120，今年126，同比涨幅多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">((126) ÷ 120-1) × 100 ≈ 5 %</div></details><div class=\"muted small\">所属知识点 · 总产出、经济周期与通胀</div>",
   "checks": [
    "U10-CP-08"
   ]
  },
  {
   "id": "U10-L09",
   "title": "通胀放缓",
   "minutes": 4,
   "html": "<div class=\"def\"><b>disinflation</b><br>Disinflation slowed the rise in prices.</div><p>物价涨幅下降但价格水平仍可继续上升。</p><p>从同比上涨8%降为3%，同一篮子仍比上年贵，只有增速低于零才表示同比下降。</p><details class=\"card\"><summary>回忆上一节 · 消费者价格指数</summary><p>追踪代表性消费篮子价格随时间的变化。家庭租金占比高于统计权重时，自身感受可能与公布均值不同。</p></details><div class=\"muted small\">所属知识点 · 总产出、经济周期与通胀</div>",
   "checks": [
    "U10-CP-09"
   ]
  },
  {
   "id": "U10-L10",
   "title": "菲利普斯曲线",
   "minutes": 5,
   "html": "<div class=\"def\"><b>Phillips curve</b><br>Expectations shift the Phillips curve.</div><p>描述通胀与经济闲置或失业之间关系的模型。</p><p>供给冲击和通胀预期会移动这条关系，不能据此假设存在永久固定的交换比例。</p><h3>模拟案例 · 形成判断</h3><details class=\"card\"><summary>回看前面的推演</summary><p>一个固定购物篮从100元涨到109.10元，下一年又涨3%。</p><p>第二年末价格约112.37元。同比增速比第一年低6.1个百分点，累计成本却提高约12.37%。</p><p>若收入两年只增长10%，可买到的篮子数相对起点约为110÷112.37，购买力下降约2.11%。</p></details><p>把统计同比、指数水平与家庭消费结构分开。若要解释涨价原因，再分别核对需求增长、供给瓶颈和基期效应。</p><h3>回到开场问题</h3><p>美国2022年6月消费者价格同比上涨9.1%。一年后同比涨幅回落，购物账单一定变小了吗？</p><div class=\"tip\">对比价格水平和统计基期。</div><p>复盘时排除两种误读：① 只要通胀下降物价就回落；② 所有商品都涨了9.1%。用本节笔记记录你的判断依据。</p><div class=\"muted small\">所属知识点 · 总产出、经济周期与通胀</div>",
   "checks": [
    "U10-CP-10"
   ]
  }
 ],
 "questions": [
  {
   "id": "U10-CP-01",
   "type": "mc",
   "lesson": "U10-L01",
   "kp": "EC-3",
   "diff": 1,
   "stem": "哪一项最能解释 gross domestic product（国内生产总值）？",
   "options": [
    "剔除价格变化后衡量生产数量的指标",
    "往往在整体活动转向之前先变化的序列",
    "一段时间内经济体境内最终产品和服务的市场价值"
   ],
   "answer": 2,
   "explain": "一段时间内经济体境内最终产品和服务的市场价值。面粉已计入面包售价，若再把全部面粉销售额相加就会重复计算。",
   "check": true
  },
  {
   "id": "U10-CP-02",
   "type": "mc",
   "lesson": "U10-L02",
   "kp": "EC-3",
   "diff": 1,
   "stem": "哪一项最能解释 value added（增加值）？",
   "options": [
    "追踪代表性消费篮子价格随时间的变化",
    "一段时间内经济体境内最终产品和服务的市场价值",
    "产出价值扣除生产中消耗的外购中间投入"
   ],
   "answer": 2,
   "explain": "产出价值扣除生产中消耗的外购中间投入。面包店卖出100元面包，外购原料40元，这一环节新增60元，尚未扣工资。",
   "check": true
  },
  {
   "id": "U10-CP-03",
   "type": "mc",
   "lesson": "U10-L03",
   "kp": "EC-3",
   "diff": 1,
   "stem": "哪一项最能解释 real output（实际产出）？",
   "options": [
    "剔除价格变化后衡量生产数量的指标",
    "描述通胀与经济闲置或失业之间关系的模型",
    "追踪代表性消费篮子价格随时间的变化"
   ],
   "answer": 0,
   "explain": "剔除价格变化后衡量生产数量的指标。销售额增加10%且所有价格同涨10%时，数量可能完全没有增加。",
   "check": true
  },
  {
   "id": "U10-CP-04",
   "type": "mc",
   "lesson": "U10-L04",
   "kp": "EC-3",
   "diff": 1,
   "stem": "哪一项最能解释 aggregate demand（总需求）？",
   "options": [
    "在不同总体价格水平下，家庭、企业、政府和海外对本国产出的需求总量",
    "物价涨幅下降但价格水平仍可继续上升",
    "剔除价格变化后衡量生产数量的指标"
   ],
   "answer": 0,
   "explain": "在不同总体价格水平下，家庭、企业、政府和海外对本国产出的需求总量。融资变贵压低投资时，支出端可能整体转弱。",
   "check": true
  },
  {
   "id": "U10-CP-05",
   "type": "mc",
   "lesson": "U10-L05",
   "kp": "EC-3",
   "diff": 1,
   "stem": "哪一项最能解释 supply shock（供给冲击）？",
   "options": [
    "剔除价格变化后衡量生产数量的指标",
    "突然改变生产能力或成本的事件",
    "往往在整体活动转向之前先变化的序列"
   ],
   "answer": 1,
   "explain": "突然改变生产能力或成本的事件。能源供应中断可能同时推高物价并压低产量，不能只用需求过热解释。",
   "check": true
  },
  {
   "id": "U10-CP-06",
   "type": "mc",
   "lesson": "U10-L06",
   "kp": "EC-3",
   "diff": 1,
   "stem": "哪一项最能解释 business cycle（经济周期）？",
   "options": [
    "物价涨幅下降但价格水平仍可继续上升",
    "追踪代表性消费篮子价格随时间的变化",
    "整体经济围绕长期趋势发生扩张、见顶、收缩和触底的过程"
   ],
   "answer": 2,
   "explain": "整体经济围绕长期趋势发生扩张、见顶、收缩和触底的过程。库存调整与就业往往不同步，单月数据不足以确认转折。",
   "check": true
  },
  {
   "id": "U10-CP-07",
   "type": "mc",
   "lesson": "U10-L07",
   "kp": "EC-3",
   "diff": 1,
   "stem": "哪一项最能解释 leading indicator（领先指标）？",
   "options": [
    "剔除价格变化后衡量生产数量的指标",
    "在不同总体价格水平下，家庭、企业、政府和海外对本国产出的需求总量",
    "往往在整体活动转向之前先变化的序列"
   ],
   "answer": 2,
   "explain": "往往在整体活动转向之前先变化的序列。新订单可能先于产量恶化，失业数据则可能滞后，信号需要交叉验证。",
   "check": true
  },
  {
   "id": "U10-CP-08",
   "type": "mc",
   "lesson": "U10-L08",
   "kp": "EC-3",
   "diff": 1,
   "stem": "哪一项最能解释 consumer price index（消费者价格指数）？",
   "options": [
    "整体经济围绕长期趋势发生扩张、见顶、收缩和触底的过程",
    "描述通胀与经济闲置或失业之间关系的模型",
    "追踪代表性消费篮子价格随时间的变化"
   ],
   "answer": 2,
   "explain": "追踪代表性消费篮子价格随时间的变化。家庭租金占比高于统计权重时，自身感受可能与公布均值不同。",
   "check": true
  },
  {
   "id": "U10-CP-09",
   "type": "mc",
   "lesson": "U10-L09",
   "kp": "EC-3",
   "diff": 1,
   "stem": "哪一项最能解释 disinflation（通胀放缓）？",
   "options": [
    "物价涨幅下降但价格水平仍可继续上升",
    "追踪代表性消费篮子价格随时间的变化",
    "描述通胀与经济闲置或失业之间关系的模型"
   ],
   "answer": 0,
   "explain": "物价涨幅下降但价格水平仍可继续上升。从同比上涨8%降为3%，同一篮子仍比上年贵，只有增速低于零才表示同比下降。",
   "check": true
  },
  {
   "id": "U10-CP-10",
   "type": "mc",
   "lesson": "U10-L10",
   "kp": "EC-3",
   "diff": 1,
   "stem": "哪一项最能解释 Phillips curve（菲利普斯曲线）？",
   "options": [
    "产出价值扣除生产中消耗的外购中间投入",
    "描述通胀与经济闲置或失业之间关系的模型",
    "整体经济围绕长期趋势发生扩张、见顶、收缩和触底的过程"
   ],
   "answer": 1,
   "explain": "描述通胀与经济闲置或失业之间关系的模型。供给冲击和通胀预期会移动这条关系，不能据此假设存在永久固定的交换比例。",
   "check": true
  },
  {
   "id": "U10-MC-01",
   "type": "mc",
   "lesson": "U10-L01",
   "kp": "EC-3",
   "diff": 2,
   "stem": "面粉已计入面包售价，若再把全部面粉销售额相加就会重复计算。<br>这段话对应哪个概念？",
   "options": [
    "供给冲击",
    "国内生产总值",
    "消费者价格指数"
   ],
   "answer": 1,
   "explain": "<b>国内生产总值</b>。面粉已计入面包售价，若再把全部面粉销售额相加就会重复计算。<br>国内生产总值：一段时间内经济体境内最终产品和服务的市场价值。<br>供给冲击：突然改变生产能力或成本的事件。<br>消费者价格指数：追踪代表性消费篮子价格随时间的变化。"
  },
  {
   "id": "U10-MC-02",
   "type": "mc",
   "lesson": "U10-L02",
   "kp": "EC-3",
   "diff": 2,
   "stem": "面包店卖出100元面包，外购原料40元，这一环节新增60元，尚未扣工资。<br>这段话对应哪个概念？",
   "options": [
    "通胀放缓",
    "增加值",
    "国内生产总值"
   ],
   "answer": 1,
   "explain": "<b>增加值</b>。面包店卖出100元面包，外购原料40元，这一环节新增60元，尚未扣工资。<br>国内生产总值：一段时间内经济体境内最终产品和服务的市场价值。<br>增加值：产出价值扣除生产中消耗的外购中间投入。<br>通胀放缓：物价涨幅下降但价格水平仍可继续上升。"
  },
  {
   "id": "U10-MC-03",
   "type": "mc",
   "lesson": "U10-L03",
   "kp": "EC-3",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>Real output excludes pure price changes.</i><br>其中的核心术语指什么？",
   "options": [
    "增加值",
    "实际产出",
    "菲利普斯曲线"
   ],
   "answer": 1,
   "explain": "<b>实际产出</b>。销售额增加10%且所有价格同涨10%时，数量可能完全没有增加。<br>增加值：产出价值扣除生产中消耗的外购中间投入。<br>实际产出：剔除价格变化后衡量生产数量的指标。<br>菲利普斯曲线：描述通胀与经济闲置或失业之间关系的模型。"
  },
  {
   "id": "U10-MC-04",
   "type": "mc",
   "lesson": "U10-L04",
   "kp": "EC-3",
   "diff": 2,
   "stem": "融资变贵压低投资时，支出端可能整体转弱。<br>这段话对应哪个概念？",
   "options": [
    "领先指标",
    "实际产出",
    "总需求"
   ],
   "answer": 2,
   "explain": "<b>总需求</b>。融资变贵压低投资时，支出端可能整体转弱。<br>实际产出：剔除价格变化后衡量生产数量的指标。<br>总需求：在不同总体价格水平下，家庭、企业、政府和海外对本国产出的需求总量。<br>领先指标：往往在整体活动转向之前先变化的序列。"
  },
  {
   "id": "U10-MC-05",
   "type": "mc",
   "lesson": "U10-L05",
   "kp": "EC-3",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Unexpected change in costs or productive capacity.",
   "options": [
    "supply shock",
    "real output",
    "disinflation"
   ],
   "answer": 0,
   "explain": "<b>供给冲击</b>。能源供应中断可能同时推高物价并压低产量，不能只用需求过热解释。<br>实际产出：剔除价格变化后衡量生产数量的指标。<br>供给冲击：突然改变生产能力或成本的事件。<br>通胀放缓：物价涨幅下降但价格水平仍可继续上升。"
  },
  {
   "id": "U10-MC-06",
   "type": "mc",
   "lesson": "U10-L06",
   "kp": "EC-3",
   "diff": 2,
   "stem": "库存调整与就业往往不同步，单月数据不足以确认转折。<br>这段话对应哪个概念？",
   "options": [
    "菲利普斯曲线",
    "经济周期",
    "消费者价格指数"
   ],
   "answer": 1,
   "explain": "<b>经济周期</b>。库存调整与就业往往不同步，单月数据不足以确认转折。<br>经济周期：整体经济围绕长期趋势发生扩张、见顶、收缩和触底的过程。<br>消费者价格指数：追踪代表性消费篮子价格随时间的变化。<br>菲利普斯曲线：描述通胀与经济闲置或失业之间关系的模型。"
  },
  {
   "id": "U10-MC-07",
   "type": "mc",
   "lesson": "U10-L07",
   "kp": "EC-3",
   "diff": 2,
   "stem": "新订单可能先于产量恶化，失业数据则可能滞后，信号需要交叉验证。<br>这段话对应哪个概念？",
   "options": [
    "供给冲击",
    "领先指标",
    "实际产出"
   ],
   "answer": 1,
   "explain": "<b>领先指标</b>。新订单可能先于产量恶化，失业数据则可能滞后，信号需要交叉验证。<br>实际产出：剔除价格变化后衡量生产数量的指标。<br>供给冲击：突然改变生产能力或成本的事件。<br>领先指标：往往在整体活动转向之前先变化的序列。"
  },
  {
   "id": "U10-MC-08",
   "type": "mc",
   "lesson": "U10-L08",
   "kp": "EC-3",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>Rent affects the consumer price index.</i><br>其中的核心术语指什么？",
   "options": [
    "供给冲击",
    "增加值",
    "消费者价格指数"
   ],
   "answer": 2,
   "explain": "<b>消费者价格指数</b>。家庭租金占比高于统计权重时，自身感受可能与公布均值不同。<br>增加值：产出价值扣除生产中消耗的外购中间投入。<br>供给冲击：突然改变生产能力或成本的事件。<br>消费者价格指数：追踪代表性消费篮子价格随时间的变化。"
  },
  {
   "id": "U10-MC-09",
   "type": "mc",
   "lesson": "U10-L09",
   "kp": "EC-3",
   "diff": 2,
   "stem": "从同比上涨8%降为3%，同一篮子仍比上年贵，只有增速低于零才表示同比下降。<br>这段话对应哪个概念？",
   "options": [
    "通胀放缓",
    "菲利普斯曲线",
    "实际产出"
   ],
   "answer": 0,
   "explain": "<b>通胀放缓</b>。从同比上涨8%降为3%，同一篮子仍比上年贵，只有增速低于零才表示同比下降。<br>实际产出：剔除价格变化后衡量生产数量的指标。<br>通胀放缓：物价涨幅下降但价格水平仍可继续上升。<br>菲利普斯曲线：描述通胀与经济闲置或失业之间关系的模型。"
  },
  {
   "id": "U10-MC-10",
   "type": "mc",
   "lesson": "U10-L10",
   "kp": "EC-3",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Relation between economic slack and inflation.",
   "options": [
    "disinflation",
    "business cycle",
    "Phillips curve"
   ],
   "answer": 2,
   "explain": "<b>菲利普斯曲线</b>。供给冲击和通胀预期会移动这条关系，不能据此假设存在永久固定的交换比例。<br>经济周期：整体经济围绕长期趋势发生扩张、见顶、收缩和触底的过程。<br>通胀放缓：物价涨幅下降但价格水平仍可继续上升。<br>菲利普斯曲线：描述通胀与经济闲置或失业之间关系的模型。"
  },
  {
   "id": "U10-CS-01",
   "type": "mc",
   "lesson": "U10-L10",
   "kp": "EC-3",
   "diff": 3,
   "stem": "对本案例「宏观：产出、周期与通胀」，最合理的判断是什么？",
   "options": [
    "对比价格水平和统计基期",
    "只要通胀下降物价就回落",
    "所有商品都涨了9.1%"
   ],
   "answer": 0,
   "explain": "对比价格水平和统计基期。一段时间内经济体境内最终产品和服务的市场价值。面粉已计入面包售价，若再把全部面粉销售额相加就会重复计算。",
   "caseId": "main"
  },
  {
   "id": "U10-CS-02",
   "type": "mc",
   "lesson": "U10-L01",
   "kp": "EC-3",
   "diff": 2,
   "stem": "消费60、投资20、政府购买25、出口10、进口15，支出法国内生产总值多少？",
   "options": [
    "100亿元",
    "120亿元",
    "80亿元"
   ],
   "answer": 0,
   "explain": "115-(15) ≈ 100 亿元",
   "caseId": "main"
  },
  {
   "id": "U10-NUM-01",
   "kp": "EC-3",
   "type": "num",
   "lesson": "U10-L01",
   "stem": "消费60、投资20、政府购买25、出口10、进口20，支出法国内生产总值多少？ 输入数值，保留两位小数。",
   "answer": 95.0,
   "tol": 0.00501,
   "unit": "亿元",
   "explain": "115-(20) ≈ 95 亿元",
   "diff": 2
  },
  {
   "id": "U10-CS-03",
   "type": "mc",
   "lesson": "U10-L08",
   "kp": "EC-3",
   "diff": 2,
   "stem": "去年价格指数120，今年126，同比涨幅多少？",
   "options": [
    "7%",
    "6%",
    "5%"
   ],
   "answer": 2,
   "explain": "((126) ÷ 120-1) × 100 ≈ 5 %",
   "caseId": "main"
  },
  {
   "id": "U10-NUM-02",
   "kp": "EC-3",
   "type": "num",
   "lesson": "U10-L08",
   "stem": "去年价格指数120，今年132，同比涨幅多少？ 输入数值，保留两位小数。",
   "answer": 10.0,
   "tol": 0.00501,
   "unit": "%",
   "explain": "((132) ÷ 120-1) × 100 ≈ 10 %",
   "diff": 2
  },
  {
   "id": "U10-OPEN-01",
   "type": "open",
   "kp": "EC-3",
   "lesson": "U10-L10",
   "diff": 3,
   "stem": "美国2022年6月消费者价格同比上涨9.1%。一年后同比涨幅回落，购物账单一定变小了吗？请用两条证据回应「只要通胀下降物价就回落」，并指出还需要哪些数据。",
   "reference": "对比价格水平和统计基期。<br>一个固定购物篮从100元涨到109.10元，下一年又涨3%。<br>第二年末价格约112.37元。同比增速比第一年低6.1个百分点，累计成本却提高约12.37%。<br>若收入两年只增长10%，可买到的篮子数相对起点约为110÷112.37，购买力下降约2.11%。<br>把统计同比、指数水平与家庭消费结构分开。若要解释涨价原因，再分别核对需求增长、供给瓶颈和基期效应。<br>可交付成果：抓取并绘制 CPI、PMI 等指标，标注经济周期阶段"
  }
 ],
 "cards": [
  {
   "id": "U10-C-01",
   "lesson": "U10-L01",
   "front": "面粉已计入面包售价，若再把全部面粉销售额相加就会重复计算。<br>这里最相关的概念是什么？",
   "back": "<b>国内生产总值</b> · gross domestic product /ˈɡɹoʊs dəˈmɛstɪk ˈpɹɑdəkt/<br>一段时间内经济体境内最终产品和服务的市场价值。"
  },
  {
   "id": "U10-C-02",
   "lesson": "U10-L02",
   "front": "面包店卖出100元面包，外购原料40元，这一环节新增60元，尚未扣工资。<br>这里最相关的概念是什么？",
   "back": "<b>增加值</b> · value added /ˈvælju ˈædəd/<br>产出价值扣除生产中消耗的外购中间投入。"
  },
  {
   "id": "U10-C-03",
   "lesson": "U10-L03",
   "front": "销售额增加10%且所有价格同涨10%时，数量可能完全没有增加。<br>这里最相关的概念是什么？",
   "back": "<b>实际产出</b> · real output /ˈɹil ˈaʊtˌpʊt/<br>剔除价格变化后衡量生产数量的指标。"
  },
  {
   "id": "U10-C-04",
   "lesson": "U10-L04",
   "front": "融资变贵压低投资时，支出端可能整体转弱。<br>这里最相关的概念是什么？",
   "back": "<b>总需求</b> · aggregate demand /ˈæɡɹəɡeɪt dɪˈmænd/<br>在不同总体价格水平下，家庭、企业、政府和海外对本国产出的需求总量。"
  },
  {
   "id": "U10-C-05",
   "lesson": "U10-L05",
   "front": "能源供应中断可能同时推高物价并压低产量，不能只用需求过热解释。<br>这里最相关的概念是什么？",
   "back": "<b>供给冲击</b> · supply shock /səˈplaɪ ˈʃɑk/<br>突然改变生产能力或成本的事件。"
  },
  {
   "id": "U10-C-06",
   "lesson": "U10-L06",
   "front": "库存调整与就业往往不同步，单月数据不足以确认转折。<br>这里最相关的概念是什么？",
   "back": "<b>经济周期</b> · business cycle /ˈbɪznəs ˈsaɪkəl/<br>整体经济围绕长期趋势发生扩张、见顶、收缩和触底的过程。"
  },
  {
   "id": "U10-C-07",
   "lesson": "U10-L07",
   "front": "新订单可能先于产量恶化，失业数据则可能滞后，信号需要交叉验证。<br>这里最相关的概念是什么？",
   "back": "<b>领先指标</b> · leading indicator /ˈlidɪŋ ˈɪndəˌkeɪtɝ/<br>往往在整体活动转向之前先变化的序列。"
  },
  {
   "id": "U10-C-08",
   "lesson": "U10-L08",
   "front": "家庭租金占比高于统计权重时，自身感受可能与公布均值不同。<br>这里最相关的概念是什么？",
   "back": "<b>消费者价格指数</b> · consumer price index /kənˈsumɝ ˈpɹaɪs ˈɪndɛks/<br>追踪代表性消费篮子价格随时间的变化。"
  },
  {
   "id": "U10-C-09",
   "lesson": "U10-L09",
   "front": "从同比上涨8%降为3%，同一篮子仍比上年贵，只有增速低于零才表示同比下降。<br>这里最相关的概念是什么？",
   "back": "<b>通胀放缓</b> · disinflation /ˌdɪsɪnˈfleɪʃən/<br>物价涨幅下降但价格水平仍可继续上升。"
  },
  {
   "id": "U10-C-10",
   "lesson": "U10-L10",
   "front": "供给冲击和通胀预期会移动这条关系，不能据此假设存在永久固定的交换比例。<br>这里最相关的概念是什么？",
   "back": "<b>菲利普斯曲线</b> · Phillips curve /ˈfɪlɪps ˈkɝv/<br>描述通胀与经济闲置或失业之间关系的模型。"
  }
 ],
 "terms": [
  {
   "id": "T-U10-01",
   "kp": "EC-3",
   "lesson": "U10-L01",
   "zh": "国内生产总值",
   "en": "gross domestic product",
   "ipa": "/ˈɡɹoʊs dəˈmɛstɪk ˈpɹɑdəkt/",
   "def_zh": "一段时间内经济体境内最终产品和服务的市场价值。面粉已计入面包售价，若再把全部面粉销售额相加就会重复计算。",
   "def_en": "Value of final domestic production.",
   "ex": "Gross domestic product measures domestic production."
  },
  {
   "id": "T-U10-02",
   "kp": "EC-3",
   "lesson": "U10-L02",
   "zh": "增加值",
   "en": "value added",
   "ipa": "/ˈvælju ˈædəd/",
   "def_zh": "产出价值扣除生产中消耗的外购中间投入。面包店卖出100元面包，外购原料40元，这一环节新增60元，尚未扣工资。",
   "def_en": "Output value less intermediate inputs.",
   "ex": "The bakery generated value added."
  },
  {
   "id": "T-U10-03",
   "kp": "EC-3",
   "lesson": "U10-L03",
   "zh": "实际产出",
   "en": "real output",
   "ipa": "/ˈɹil ˈaʊtˌpʊt/",
   "def_zh": "剔除价格变化后衡量生产数量的指标。销售额增加10%且所有价格同涨10%时，数量可能完全没有增加。",
   "def_en": "Production adjusted for price changes.",
   "ex": "Real output excludes pure price changes."
  },
  {
   "id": "T-U10-04",
   "kp": "EC-3",
   "lesson": "U10-L04",
   "zh": "总需求",
   "en": "aggregate demand",
   "ipa": "/ˈæɡɹəɡeɪt dɪˈmænd/",
   "def_zh": "在不同总体价格水平下，家庭、企业、政府和海外对本国产出的需求总量。融资变贵压低投资时，支出端可能整体转弱。",
   "def_en": "Economy wide planned expenditure.",
   "ex": "Higher borrowing costs dampened aggregate demand."
  },
  {
   "id": "T-U10-05",
   "kp": "EC-3",
   "lesson": "U10-L05",
   "zh": "供给冲击",
   "en": "supply shock",
   "ipa": "/səˈplaɪ ˈʃɑk/",
   "def_zh": "突然改变生产能力或成本的事件。能源供应中断可能同时推高物价并压低产量，不能只用需求过热解释。",
   "def_en": "Unexpected change in costs or productive capacity.",
   "ex": "A supply shock raised production costs."
  },
  {
   "id": "T-U10-06",
   "kp": "EC-3",
   "lesson": "U10-L06",
   "zh": "经济周期",
   "en": "business cycle",
   "ipa": "/ˈbɪznəs ˈsaɪkəl/",
   "def_zh": "整体经济围绕长期趋势发生扩张、见顶、收缩和触底的过程。库存调整与就业往往不同步，单月数据不足以确认转折。",
   "def_en": "Fluctuations around economic trend.",
   "ex": "Hiring varies over the business cycle."
  },
  {
   "id": "T-U10-07",
   "kp": "EC-3",
   "lesson": "U10-L07",
   "zh": "领先指标",
   "en": "leading indicator",
   "ipa": "/ˈlidɪŋ ˈɪndəˌkeɪtɝ/",
   "def_zh": "往往在整体活动转向之前先变化的序列。新订单可能先于产量恶化，失业数据则可能滞后，信号需要交叉验证。",
   "def_en": "Series tending to turn before activity.",
   "ex": "New orders serve as a leading indicator."
  },
  {
   "id": "T-U10-08",
   "kp": "EC-3",
   "lesson": "U10-L08",
   "zh": "消费者价格指数",
   "en": "consumer price index",
   "ipa": "/kənˈsumɝ ˈpɹaɪs ˈɪndɛks/",
   "def_zh": "追踪代表性消费篮子价格随时间的变化。家庭租金占比高于统计权重时，自身感受可能与公布均值不同。",
   "def_en": "Index of household consumption prices.",
   "ex": "Rent affects the consumer price index."
  },
  {
   "id": "T-U10-09",
   "kp": "EC-3",
   "lesson": "U10-L09",
   "zh": "通胀放缓",
   "en": "disinflation",
   "ipa": "/ˌdɪsɪnˈfleɪʃən/",
   "def_zh": "物价涨幅下降但价格水平仍可继续上升。从同比上涨8%降为3%，同一篮子仍比上年贵，只有增速低于零才表示同比下降。",
   "def_en": "A declining rate of inflation.",
   "ex": "Disinflation slowed the rise in prices."
  },
  {
   "id": "T-U10-10",
   "kp": "EC-3",
   "lesson": "U10-L10",
   "zh": "菲利普斯曲线",
   "en": "Phillips curve",
   "ipa": "/ˈfɪlɪps ˈkɝv/",
   "def_zh": "描述通胀与经济闲置或失业之间关系的模型。供给冲击和通胀预期会移动这条关系，不能据此假设存在永久固定的交换比例。",
   "def_en": "Relation between economic slack and inflation.",
   "ex": "Expectations shift the Phillips curve."
  }
 ],
 "cases": {
  "main": "美国2022年6月消费者价格同比上涨9.1%。一年后同比涨幅回落，购物账单一定变小了吗？<br>以下为教学模拟，按各题独立给定的数据作答。"
 },
 "summary": "<h1>宏观：产出、周期与通胀</h1><p>美国2022年6月消费者价格同比上涨9.1%。一年后同比涨幅回落，购物账单一定变小了吗？</p><div class=\"tip\">对比价格水平和统计基期。</div><p><b>国内生产总值</b>　一段时间内经济体境内最终产品和服务的市场价值。</p><p><b>增加值</b>　产出价值扣除生产中消耗的外购中间投入。</p><p><b>实际产出</b>　剔除价格变化后衡量生产数量的指标。</p><p><b>总需求</b>　在不同总体价格水平下，家庭、企业、政府和海外对本国产出的需求总量。</p><p><b>供给冲击</b>　突然改变生产能力或成本的事件。</p><p><b>经济周期</b>　整体经济围绕长期趋势发生扩张、见顶、收缩和触底的过程。</p><p><b>领先指标</b>　往往在整体活动转向之前先变化的序列。</p><p><b>消费者价格指数</b>　追踪代表性消费篮子价格随时间的变化。</p><p><b>通胀放缓</b>　物价涨幅下降但价格水平仍可继续上升。</p><p><b>菲利普斯曲线</b>　描述通胀与经济闲置或失业之间关系的模型。</p><p>消费60、投资20、政府购买25、出口10、进口15，支出法国内生产总值多少？</p><div class=\"formula\">115-(15) ≈ 100 亿元</div><p>去年价格指数120，今年126，同比涨幅多少？</p><div class=\"formula\">((126) ÷ 120-1) × 100 ≈ 5 %</div><h3>案例复盘 · 教学模拟</h3><p>一个固定购物篮从100元涨到109.10元，下一年又涨3%。</p><p>第二年末价格约112.37元。同比增速比第一年低6.1个百分点，累计成本却提高约12.37%。</p><p>若收入两年只增长10%，可买到的篮子数相对起点约为110÷112.37，购买力下降约2.11%。</p><p>把统计同比、指数水平与家庭消费结构分开。若要解释涨价原因，再分别核对需求增长、供给瓶颈和基期效应。</p>",
 "weekend": {
  "minutes": 90,
  "html": "<h3>抓取并绘制 CPI、PMI 等指标，标注经济周期阶段</h3><p>先用以下模拟数据做两个独立的单元测试，再接入真实材料。公式中 x 代表题目变化的参数，** 表示乘方。</p><p>消费60、投资20、政府购买25、出口10、进口15，支出法国内生产总值多少？</p><pre>115-x</pre><p>115-(15) ≈ 100 亿元</p><details><summary>消费60、投资20、政府购买25、出口10、进口20，支出法国内生产总值多少？</summary>115-(20) ≈ 95 亿元</details><p>去年价格指数120，今年126，同比涨幅多少？</p><pre>(x/120-1)*100</pre><p>((126) ÷ 120-1) × 100 ≈ 5 %</p><details><summary>去年价格指数120，今年132，同比涨幅多少？</summary>((132) ÷ 120-1) × 100 ≈ 10 %</details><h3>研究记录</h3><p>美国2022年6月消费者价格同比上涨9.1%。一年后同比涨幅回落，购物账单一定变小了吗？</p><p>列出原始数据、观察日期、计量单位和缺失项。改变一个假设，比较结论。将计算与解释分开保存，记录哪条证据会使你改变判断。</p>"
 },
 "sources": [
  [
   "Consumer Price Index - June 2022",
   "https://www.bls.gov/news.release/archives/cpi_07132022.pdf#page=1"
  ]
 ],
 "refs": "链接供案例背景或方法延伸阅读。练习数据均为模拟，未代表实际成交或投资建议。"
};
