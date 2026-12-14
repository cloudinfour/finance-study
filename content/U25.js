(window.FIN = window.FIN || {units:{}}).units.U25 = {
 "id": "U25",
 "title": "杠杆与资本结构",
 "subtitle": "Leverage & Capital Structure",
 "tagline": "案例推演与计算练习",
 "opening": "高负债开发商还有大量在建资产，却无法按期偿还短债。账面净资产为正能排除违约吗？",
 "points": [
  "CF-6"
 ],
 "lessons": [
  {
   "id": "U25-L01",
   "title": "固定成本",
   "minutes": 4,
   "html": "<div class=\"def\"><b>fixed cost</b><br>Rent is a fixed cost within the contract.</div><div class=\"hook\"><p>高负债开发商还有大量在建资产，却无法按期偿还短债。账面净资产为正能排除违约吗？</p></div><p>在相关产量范围内不随销量同步变化的总成本。</p><p>工厂租金每月相同时，销量下降会提高单位产品分摊的租金。</p><div class=\"muted small\">所属知识点 · 杠杆与资本结构</div>",
   "checks": [
    "U25-CP-01"
   ]
  },
  {
   "id": "U25-L02",
   "title": "边际贡献",
   "minutes": 4,
   "html": "<div class=\"def\"><b>contribution margin</b><br>Contribution margin covers fixed expenses.</div><p>收入扣除变动成本后可覆盖固定支出并形成利润的金额。</p><p>售价100元、单位变动成本65元，每多卖一件可贡献35元。</p><h3>模拟案例 · 阅读数据</h3><p>一家项目公司账面资产500万元，债务300万元。下月须付90万元，现金30万元，可提款25万元。</p><details class=\"card\"><summary>回忆上一节 · 固定成本</summary><p>在相关产量范围内不随销量同步变化的总成本。工厂租金每月相同时，销量下降会提高单位产品分摊的租金。</p></details><div class=\"muted small\">所属知识点 · 杠杆与资本结构</div>",
   "checks": [
    "U25-CP-02"
   ]
  },
  {
   "id": "U25-L03",
   "title": "盈亏平衡点",
   "minutes": 5,
   "html": "<div class=\"def\"><b>break-even point</b><br>Higher rent raises the break-even point.</div><p>总收入刚好覆盖相关总成本的销量或收入水平。</p><p>固定支出3500元、单位贡献35元时，需要售出100件才达到经营零利润。</p><h3>想一想</h3><p>利润敏感度怎样测？</p><details class=\"card\"><summary>对照推理过程</summary><p>销售收入200、变动成本120、固定成本60，营业利润20。边际贡献80除以20，经营杠杆为4。销量下降5%时，在单位价格与成本不变下营业利润约降20%。</p></details><h3>动手算 · 教学模拟</h3><p>每件售价100元，变动成本60元，固定成本4000元，盈亏平衡销量多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">(4000) ÷ 40 ≈ 100 件</div></details><div class=\"muted small\">所属知识点 · 杠杆与资本结构</div>",
   "checks": [
    "U25-CP-03"
   ]
  },
  {
   "id": "U25-L04",
   "title": "经营杠杆",
   "minutes": 4,
   "html": "<div class=\"def\"><b>operating leverage</b><br>High operating leverage amplifies sales shocks.</div><p>固定经营成本使营业利润对销量变化更敏感的现象。</p><p>固定成本较重的企业在盈亏平衡附近，小幅销售波动就能使利润大幅改变。</p><details class=\"card\"><summary>回忆上一节 · 盈亏平衡点</summary><p>总收入刚好覆盖相关总成本的销量或收入水平。固定支出3500元、单位贡献35元时，需要售出100件才达到经营零利润。</p></details><div class=\"muted small\">所属知识点 · 杠杆与资本结构</div>",
   "checks": [
    "U25-CP-04"
   ]
  },
  {
   "id": "U25-L05",
   "title": "财务杠杆",
   "minutes": 5,
   "html": "<div class=\"def\"><b>financial leverage</b><br>Financial leverage magnifies losses.</div><p>固定融资支出使股东收益对经营利润更加敏感。</p><p>付息后可归属权益的利润基数较小时，经营利润下滑可能迅速抹掉净收益。</p><h3>模拟案例 · 拆解问题</h3><details class=\"card\"><summary>回看前面的推演</summary><p>一家项目公司账面资产500万元，债务300万元。下月须付90万元，现金30万元，可提款25万元。</p></details><p>资金缺口为35万元。若一项账面50万元的资产必须打六折出售，只能回收30万元。</p><h3>动手算 · 教学模拟</h3><p>下月到期债务90亿元，可用现金30亿元，确定可提款25亿元，无其他收付，缺口多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">60-(25) ≈ 35 亿元</div></details><div class=\"muted small\">所属知识点 · 杠杆与资本结构</div>",
   "checks": [
    "U25-CP-05"
   ]
  },
  {
   "id": "U25-L06",
   "title": "总杠杆",
   "minutes": 4,
   "html": "<div class=\"def\"><b>combined leverage</b><br>Combined leverage links sales to earnings per share.</div><p>销售变化经经营成本和融资成本两层放大后对每股收益的影响。</p><p>简化模型中相应两项杠杆系数相乘，接近零利润时比值很不稳定。</p><h3>想一想</h3><p>融资杠杆怎样叠加？</p><details class=\"card\"><summary>对照推理过程</summary><p>营业利润20、固定利息10，税前利润仅10，财务杠杆为2。与经营杠杆4相乘，总杠杆为8，需留意接近亏损时的非线性。</p></details><details class=\"card\"><summary>回忆上一节 · 财务杠杆</summary><p>固定融资支出使股东收益对经营利润更加敏感。付息后可归属权益的利润基数较小时，经营利润下滑可能迅速抹掉净收益。</p></details><div class=\"muted small\">所属知识点 · 杠杆与资本结构</div>",
   "checks": [
    "U25-CP-06"
   ]
  },
  {
   "id": "U25-L07",
   "title": "资本结构",
   "minutes": 4,
   "html": "<div class=\"def\"><b>capital structure</b><br>Capital structure changes financing risk.</div><p>企业用债务、权益等方式筹资的组合。</p><p>在无税无摩擦等理想条件下改变融资比例不创造价值，现实还要计入税盾和困境成本。</p><h3>模拟案例 · 验证假设</h3><details class=\"card\"><summary>回看前面的推演</summary><p>一家项目公司账面资产500万元，债务300万元。下月须付90万元，现金30万元，可提款25万元。</p><p>资金缺口为35万元。若一项账面50万元的资产必须打六折出售，只能回收30万元。</p></details><p>即使接受20万元账面损失，仍有5万元缺口。若处置款两个月后才能到账，下月缺口仍是35万元。</p><details class=\"card\"><summary>回忆上一节 · 总杠杆</summary><p>销售变化经经营成本和融资成本两层放大后对每股收益的影响。简化模型中相应两项杠杆系数相乘，接近零利润时比值很不稳定。</p></details><div class=\"muted small\">所属知识点 · 杠杆与资本结构</div>",
   "checks": [
    "U25-CP-07"
   ]
  },
  {
   "id": "U25-L08",
   "title": "再融资风险",
   "minutes": 4,
   "html": "<div class=\"def\"><b>refinancing risk</b><br>Short maturities increase refinancing risk.</div><p>债务到期时无法取得足额新融资或成本突然上升的可能。</p><p>长期项目靠滚动短债融资时，即使最终盈利也可能在施工期断流。</p><h3>想一想</h3><p>为何不能无限增加债务？</p><details class=\"card\"><summary>对照推理过程</summary><p>理想无税模型下融资重排不自动增加价值。考虑税盾后还要扣预期财务困境损失、限制性条款和放弃未来融资弹性的代价。</p></details><details class=\"card\"><summary>回忆上一节 · 资本结构</summary><p>企业用债务、权益等方式筹资的组合。在无税无摩擦等理想条件下改变融资比例不创造价值，现实还要计入税盾和困境成本。</p></details><div class=\"muted small\">所属知识点 · 杠杆与资本结构</div>",
   "checks": [
    "U25-CP-08"
   ]
  },
  {
   "id": "U25-L09",
   "title": "财务困境",
   "minutes": 4,
   "html": "<div class=\"def\"><b>financial distress</b><br>Financial distress changed supplier terms.</div><p>企业难以履行财务承诺时产生的经营和融资压力。</p><p>供应商改要求预付款会进一步抽走现金，形成间接损失。</p><details class=\"card\"><summary>回忆上一节 · 再融资风险</summary><p>债务到期时无法取得足额新融资或成本突然上升的可能。长期项目靠滚动短债融资时，即使最终盈利也可能在施工期断流。</p></details><div class=\"muted small\">所属知识点 · 杠杆与资本结构</div>",
   "checks": [
    "U25-CP-09"
   ]
  },
  {
   "id": "U25-L10",
   "title": "优序融资理论",
   "minutes": 5,
   "html": "<div class=\"def\"><b>pecking order theory</b><br>Pecking order theory predicts a funding preference.</div><p>信息不对称下企业可能先用内部资金，再用债务，最后发行股权。</p><p>观察一次增发还要结合偿债约束，不能直接推断管理层认为股价过高。</p><h3>模拟案例 · 形成判断</h3><details class=\"card\"><summary>回看前面的推演</summary><p>一家项目公司账面资产500万元，债务300万元。下月须付90万元，现金30万元，可提款25万元。</p><p>资金缺口为35万元。若一项账面50万元的资产必须打六折出售，只能回收30万元。</p><p>即使接受20万元账面损失，仍有5万元缺口。若处置款两个月后才能到账，下月缺口仍是35万元。</p></details><p>用日期而非全年合计检验偿债压力。记录抵押顺位、授信取消条件和各项目可否相互调拨。</p><h3>回到开场问题</h3><p>高负债开发商还有大量在建资产，却无法按期偿还短债。账面净资产为正能排除违约吗？</p><div class=\"tip\">按月排列可用现金和必须付款。</div><p>复盘时排除两种误读：① 总资产大于负债就不会违约；② 预售款永远可跨项目调拨。用本节笔记记录你的判断依据。</p><div class=\"muted small\">所属知识点 · 杠杆与资本结构</div>",
   "checks": [
    "U25-CP-10"
   ]
  }
 ],
 "questions": [
  {
   "id": "U25-CP-01",
   "type": "mc",
   "lesson": "U25-L01",
   "kp": "CF-6",
   "diff": 1,
   "stem": "哪一项最能解释 fixed cost（固定成本）？",
   "options": [
    "总收入刚好覆盖相关总成本的销量或收入水平",
    "在相关产量范围内不随销量同步变化的总成本",
    "信息不对称下企业可能先用内部资金，再用债务，最后发行股权"
   ],
   "answer": 1,
   "explain": "在相关产量范围内不随销量同步变化的总成本。工厂租金每月相同时，销量下降会提高单位产品分摊的租金。",
   "check": true
  },
  {
   "id": "U25-CP-02",
   "type": "mc",
   "lesson": "U25-L02",
   "kp": "CF-6",
   "diff": 1,
   "stem": "哪一项最能解释 contribution margin（边际贡献）？",
   "options": [
    "企业用债务、权益等方式筹资的组合",
    "信息不对称下企业可能先用内部资金，再用债务，最后发行股权",
    "收入扣除变动成本后可覆盖固定支出并形成利润的金额"
   ],
   "answer": 2,
   "explain": "收入扣除变动成本后可覆盖固定支出并形成利润的金额。售价100元、单位变动成本65元，每多卖一件可贡献35元。",
   "check": true
  },
  {
   "id": "U25-CP-03",
   "type": "mc",
   "lesson": "U25-L03",
   "kp": "CF-6",
   "diff": 1,
   "stem": "哪一项最能解释 break-even point（盈亏平衡点）？",
   "options": [
    "信息不对称下企业可能先用内部资金，再用债务，最后发行股权",
    "总收入刚好覆盖相关总成本的销量或收入水平",
    "企业难以履行财务承诺时产生的经营和融资压力"
   ],
   "answer": 1,
   "explain": "总收入刚好覆盖相关总成本的销量或收入水平。固定支出3500元、单位贡献35元时，需要售出100件才达到经营零利润。",
   "check": true
  },
  {
   "id": "U25-CP-04",
   "type": "mc",
   "lesson": "U25-L04",
   "kp": "CF-6",
   "diff": 1,
   "stem": "哪一项最能解释 operating leverage（经营杠杆）？",
   "options": [
    "固定经营成本使营业利润对销量变化更敏感的现象",
    "企业用债务、权益等方式筹资的组合",
    "收入扣除变动成本后可覆盖固定支出并形成利润的金额"
   ],
   "answer": 0,
   "explain": "固定经营成本使营业利润对销量变化更敏感的现象。固定成本较重的企业在盈亏平衡附近，小幅销售波动就能使利润大幅改变。",
   "check": true
  },
  {
   "id": "U25-CP-05",
   "type": "mc",
   "lesson": "U25-L05",
   "kp": "CF-6",
   "diff": 1,
   "stem": "哪一项最能解释 financial leverage（财务杠杆）？",
   "options": [
    "固定融资支出使股东收益对经营利润更加敏感",
    "固定经营成本使营业利润对销量变化更敏感的现象",
    "总收入刚好覆盖相关总成本的销量或收入水平"
   ],
   "answer": 0,
   "explain": "固定融资支出使股东收益对经营利润更加敏感。付息后可归属权益的利润基数较小时，经营利润下滑可能迅速抹掉净收益。",
   "check": true
  },
  {
   "id": "U25-CP-06",
   "type": "mc",
   "lesson": "U25-L06",
   "kp": "CF-6",
   "diff": 1,
   "stem": "哪一项最能解释 combined leverage（总杠杆）？",
   "options": [
    "信息不对称下企业可能先用内部资金，再用债务，最后发行股权",
    "销售变化经经营成本和融资成本两层放大后对每股收益的影响",
    "收入扣除变动成本后可覆盖固定支出并形成利润的金额"
   ],
   "answer": 1,
   "explain": "销售变化经经营成本和融资成本两层放大后对每股收益的影响。简化模型中相应两项杠杆系数相乘，接近零利润时比值很不稳定。",
   "check": true
  },
  {
   "id": "U25-CP-07",
   "type": "mc",
   "lesson": "U25-L07",
   "kp": "CF-6",
   "diff": 1,
   "stem": "哪一项最能解释 capital structure（资本结构）？",
   "options": [
    "信息不对称下企业可能先用内部资金，再用债务，最后发行股权",
    "企业用债务、权益等方式筹资的组合",
    "总收入刚好覆盖相关总成本的销量或收入水平"
   ],
   "answer": 1,
   "explain": "企业用债务、权益等方式筹资的组合。在无税无摩擦等理想条件下改变融资比例不创造价值，现实还要计入税盾和困境成本。",
   "check": true
  },
  {
   "id": "U25-CP-08",
   "type": "mc",
   "lesson": "U25-L08",
   "kp": "CF-6",
   "diff": 1,
   "stem": "哪一项最能解释 refinancing risk（再融资风险）？",
   "options": [
    "信息不对称下企业可能先用内部资金，再用债务，最后发行股权",
    "总收入刚好覆盖相关总成本的销量或收入水平",
    "债务到期时无法取得足额新融资或成本突然上升的可能"
   ],
   "answer": 2,
   "explain": "债务到期时无法取得足额新融资或成本突然上升的可能。长期项目靠滚动短债融资时，即使最终盈利也可能在施工期断流。",
   "check": true
  },
  {
   "id": "U25-CP-09",
   "type": "mc",
   "lesson": "U25-L09",
   "kp": "CF-6",
   "diff": 1,
   "stem": "哪一项最能解释 financial distress（财务困境）？",
   "options": [
    "企业难以履行财务承诺时产生的经营和融资压力",
    "债务到期时无法取得足额新融资或成本突然上升的可能",
    "企业用债务、权益等方式筹资的组合"
   ],
   "answer": 0,
   "explain": "企业难以履行财务承诺时产生的经营和融资压力。供应商改要求预付款会进一步抽走现金，形成间接损失。",
   "check": true
  },
  {
   "id": "U25-CP-10",
   "type": "mc",
   "lesson": "U25-L10",
   "kp": "CF-6",
   "diff": 1,
   "stem": "哪一项最能解释 pecking order theory（优序融资理论）？",
   "options": [
    "债务到期时无法取得足额新融资或成本突然上升的可能",
    "信息不对称下企业可能先用内部资金，再用债务，最后发行股权",
    "企业难以履行财务承诺时产生的经营和融资压力"
   ],
   "answer": 1,
   "explain": "信息不对称下企业可能先用内部资金，再用债务，最后发行股权。观察一次增发还要结合偿债约束，不能直接推断管理层认为股价过高。",
   "check": true
  },
  {
   "id": "U25-MC-01",
   "type": "mc",
   "lesson": "U25-L01",
   "kp": "CF-6",
   "diff": 2,
   "stem": "工厂租金每月相同时，销量下降会提高单位产品分摊的租金。<br>这段话对应哪个概念？",
   "options": [
    "财务困境",
    "固定成本",
    "总杠杆"
   ],
   "answer": 1,
   "explain": "<b>固定成本</b>。工厂租金每月相同时，销量下降会提高单位产品分摊的租金。<br>固定成本：在相关产量范围内不随销量同步变化的总成本。<br>总杠杆：销售变化经经营成本和融资成本两层放大后对每股收益的影响。<br>财务困境：企业难以履行财务承诺时产生的经营和融资压力。"
  },
  {
   "id": "U25-MC-02",
   "type": "mc",
   "lesson": "U25-L02",
   "kp": "CF-6",
   "diff": 2,
   "stem": "售价100元、单位变动成本65元，每多卖一件可贡献35元。<br>这段话对应哪个概念？",
   "options": [
    "再融资风险",
    "边际贡献",
    "优序融资理论"
   ],
   "answer": 1,
   "explain": "<b>边际贡献</b>。售价100元、单位变动成本65元，每多卖一件可贡献35元。<br>边际贡献：收入扣除变动成本后可覆盖固定支出并形成利润的金额。<br>再融资风险：债务到期时无法取得足额新融资或成本突然上升的可能。<br>优序融资理论：信息不对称下企业可能先用内部资金，再用债务，最后发行股权。"
  },
  {
   "id": "U25-MC-03",
   "type": "mc",
   "lesson": "U25-L03",
   "kp": "CF-6",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>Higher rent raises the break-even point.</i><br>其中的核心术语指什么？",
   "options": [
    "财务困境",
    "盈亏平衡点",
    "固定成本"
   ],
   "answer": 1,
   "explain": "<b>盈亏平衡点</b>。固定支出3500元、单位贡献35元时，需要售出100件才达到经营零利润。<br>固定成本：在相关产量范围内不随销量同步变化的总成本。<br>盈亏平衡点：总收入刚好覆盖相关总成本的销量或收入水平。<br>财务困境：企业难以履行财务承诺时产生的经营和融资压力。"
  },
  {
   "id": "U25-MC-04",
   "type": "mc",
   "lesson": "U25-L04",
   "kp": "CF-6",
   "diff": 2,
   "stem": "固定成本较重的企业在盈亏平衡附近，小幅销售波动就能使利润大幅改变。<br>这段话对应哪个概念？",
   "options": [
    "资本结构",
    "边际贡献",
    "经营杠杆"
   ],
   "answer": 2,
   "explain": "<b>经营杠杆</b>。固定成本较重的企业在盈亏平衡附近，小幅销售波动就能使利润大幅改变。<br>边际贡献：收入扣除变动成本后可覆盖固定支出并形成利润的金额。<br>经营杠杆：固定经营成本使营业利润对销量变化更敏感的现象。<br>资本结构：企业用债务、权益等方式筹资的组合。"
  },
  {
   "id": "U25-MC-05",
   "type": "mc",
   "lesson": "U25-L05",
   "kp": "CF-6",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Equity sensitivity arising from financing commitments.",
   "options": [
    "contribution margin",
    "operating leverage",
    "financial leverage"
   ],
   "answer": 2,
   "explain": "<b>财务杠杆</b>。付息后可归属权益的利润基数较小时，经营利润下滑可能迅速抹掉净收益。<br>边际贡献：收入扣除变动成本后可覆盖固定支出并形成利润的金额。<br>经营杠杆：固定经营成本使营业利润对销量变化更敏感的现象。<br>财务杠杆：固定融资支出使股东收益对经营利润更加敏感。"
  },
  {
   "id": "U25-MC-06",
   "type": "mc",
   "lesson": "U25-L06",
   "kp": "CF-6",
   "diff": 2,
   "stem": "简化模型中相应两项杠杆系数相乘，接近零利润时比值很不稳定。<br>这段话对应哪个概念？",
   "options": [
    "总杠杆",
    "经营杠杆",
    "盈亏平衡点"
   ],
   "answer": 0,
   "explain": "<b>总杠杆</b>。简化模型中相应两项杠杆系数相乘，接近零利润时比值很不稳定。<br>盈亏平衡点：总收入刚好覆盖相关总成本的销量或收入水平。<br>经营杠杆：固定经营成本使营业利润对销量变化更敏感的现象。<br>总杠杆：销售变化经经营成本和融资成本两层放大后对每股收益的影响。"
  },
  {
   "id": "U25-MC-07",
   "type": "mc",
   "lesson": "U25-L07",
   "kp": "CF-6",
   "diff": 2,
   "stem": "在无税无摩擦等理想条件下改变融资比例不创造价值，现实还要计入税盾和困境成本。<br>这段话对应哪个概念？",
   "options": [
    "经营杠杆",
    "资本结构",
    "盈亏平衡点"
   ],
   "answer": 1,
   "explain": "<b>资本结构</b>。在无税无摩擦等理想条件下改变融资比例不创造价值，现实还要计入税盾和困境成本。<br>盈亏平衡点：总收入刚好覆盖相关总成本的销量或收入水平。<br>经营杠杆：固定经营成本使营业利润对销量变化更敏感的现象。<br>资本结构：企业用债务、权益等方式筹资的组合。"
  },
  {
   "id": "U25-MC-08",
   "type": "mc",
   "lesson": "U25-L08",
   "kp": "CF-6",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>Short maturities increase refinancing risk.</i><br>其中的核心术语指什么？",
   "options": [
    "再融资风险",
    "财务杠杆",
    "总杠杆"
   ],
   "answer": 0,
   "explain": "<b>再融资风险</b>。长期项目靠滚动短债融资时，即使最终盈利也可能在施工期断流。<br>财务杠杆：固定融资支出使股东收益对经营利润更加敏感。<br>总杠杆：销售变化经经营成本和融资成本两层放大后对每股收益的影响。<br>再融资风险：债务到期时无法取得足额新融资或成本突然上升的可能。"
  },
  {
   "id": "U25-MC-09",
   "type": "mc",
   "lesson": "U25-L09",
   "kp": "CF-6",
   "diff": 2,
   "stem": "供应商改要求预付款会进一步抽走现金，形成间接损失。<br>这段话对应哪个概念？",
   "options": [
    "财务困境",
    "优序融资理论",
    "再融资风险"
   ],
   "answer": 0,
   "explain": "<b>财务困境</b>。供应商改要求预付款会进一步抽走现金，形成间接损失。<br>再融资风险：债务到期时无法取得足额新融资或成本突然上升的可能。<br>财务困境：企业难以履行财务承诺时产生的经营和融资压力。<br>优序融资理论：信息不对称下企业可能先用内部资金，再用债务，最后发行股权。"
  },
  {
   "id": "U25-MC-10",
   "type": "mc",
   "lesson": "U25-L10",
   "kp": "CF-6",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Theory prioritizing internal financing over external capital.",
   "options": [
    "pecking order theory",
    "capital structure",
    "refinancing risk"
   ],
   "answer": 0,
   "explain": "<b>优序融资理论</b>。观察一次增发还要结合偿债约束，不能直接推断管理层认为股价过高。<br>资本结构：企业用债务、权益等方式筹资的组合。<br>再融资风险：债务到期时无法取得足额新融资或成本突然上升的可能。<br>优序融资理论：信息不对称下企业可能先用内部资金，再用债务，最后发行股权。"
  },
  {
   "id": "U25-CS-01",
   "type": "mc",
   "lesson": "U25-L10",
   "kp": "CF-6",
   "diff": 3,
   "stem": "对本案例「杠杆与资本结构」，最合理的判断是什么？",
   "options": [
    "预售款永远可跨项目调拨",
    "总资产大于负债就不会违约",
    "按月排列可用现金和必须付款"
   ],
   "answer": 2,
   "explain": "按月排列可用现金和必须付款。在相关产量范围内不随销量同步变化的总成本。工厂租金每月相同时，销量下降会提高单位产品分摊的租金。",
   "caseId": "main"
  },
  {
   "id": "U25-CS-02",
   "type": "mc",
   "lesson": "U25-L03",
   "kp": "CF-6",
   "diff": 2,
   "stem": "每件售价100元，变动成本60元，固定成本4000元，盈亏平衡销量多少？",
   "options": [
    "80件",
    "120件",
    "100件"
   ],
   "answer": 2,
   "explain": "(4000) ÷ 40 ≈ 100 件",
   "caseId": "main"
  },
  {
   "id": "U25-NUM-01",
   "kp": "CF-6",
   "type": "num",
   "lesson": "U25-L03",
   "stem": "每件售价100元，变动成本60元，固定成本6000元，盈亏平衡销量多少？ 输入数值，保留两位小数。",
   "answer": 150.0,
   "tol": 0.00501,
   "unit": "件",
   "explain": "(6000) ÷ 40 ≈ 150 件",
   "diff": 2
  },
  {
   "id": "U25-CS-03",
   "type": "mc",
   "lesson": "U25-L05",
   "kp": "CF-6",
   "diff": 2,
   "stem": "下月到期债务90亿元，可用现金30亿元，确定可提款25亿元，无其他收付，缺口多少？",
   "options": [
    "28亿元",
    "35亿元",
    "21亿元"
   ],
   "answer": 1,
   "explain": "60-(25) ≈ 35 亿元",
   "caseId": "main"
  },
  {
   "id": "U25-NUM-02",
   "kp": "CF-6",
   "type": "num",
   "lesson": "U25-L05",
   "stem": "下月到期债务90亿元，可用现金30亿元，确定可提款10亿元，无其他收付，缺口多少？ 输入数值，保留两位小数。",
   "answer": 50.0,
   "tol": 0.00501,
   "unit": "亿元",
   "explain": "60-(10) ≈ 50 亿元",
   "diff": 2
  },
  {
   "id": "U25-OPEN-01",
   "type": "open",
   "kp": "CF-6",
   "lesson": "U25-L10",
   "diff": 3,
   "stem": "高负债开发商还有大量在建资产，却无法按期偿还短债。账面净资产为正能排除违约吗？请用两条证据回应「总资产大于负债就不会违约」，并指出还需要哪些数据。",
   "reference": "按月排列可用现金和必须付款。<br>一家项目公司账面资产500万元，债务300万元。下月须付90万元，现金30万元，可提款25万元。<br>资金缺口为35万元。若一项账面50万元的资产必须打六折出售，只能回收30万元。<br>即使接受20万元账面损失，仍有5万元缺口。若处置款两个月后才能到账，下月缺口仍是35万元。<br>用日期而非全年合计检验偿债压力。记录抵押顺位、授信取消条件和各项目可否相互调拨。<br>可交付成果：经营杠杆/财务杠杆模拟：收入下滑 10% 时利润的变化"
  }
 ],
 "cards": [
  {
   "id": "U25-C-01",
   "lesson": "U25-L01",
   "front": "工厂租金每月相同时，销量下降会提高单位产品分摊的租金。<br>这里最相关的概念是什么？",
   "back": "<b>固定成本</b> · fixed cost /ˈfɪkst ˈkɑst/<br>在相关产量范围内不随销量同步变化的总成本。"
  },
  {
   "id": "U25-C-02",
   "lesson": "U25-L02",
   "front": "售价100元、单位变动成本65元，每多卖一件可贡献35元。<br>这里最相关的概念是什么？",
   "back": "<b>边际贡献</b> · contribution margin /ˌkɑntɹəbˈjuʃən ˈmɑɹdʒən/<br>收入扣除变动成本后可覆盖固定支出并形成利润的金额。"
  },
  {
   "id": "U25-C-03",
   "lesson": "U25-L03",
   "front": "固定支出3500元、单位贡献35元时，需要售出100件才达到经营零利润。<br>这里最相关的概念是什么？",
   "back": "<b>盈亏平衡点</b> · break-even point /ˈbɹeɪk ˈivɪn ˈpɔɪnt/<br>总收入刚好覆盖相关总成本的销量或收入水平。"
  },
  {
   "id": "U25-C-04",
   "lesson": "U25-L04",
   "front": "固定成本较重的企业在盈亏平衡附近，小幅销售波动就能使利润大幅改变。<br>这里最相关的概念是什么？",
   "back": "<b>经营杠杆</b> · operating leverage /ˈɑpɝˌeɪtɪŋ ˈlɛvɝɪdʒ/<br>固定经营成本使营业利润对销量变化更敏感的现象。"
  },
  {
   "id": "U25-C-05",
   "lesson": "U25-L05",
   "front": "付息后可归属权益的利润基数较小时，经营利润下滑可能迅速抹掉净收益。<br>这里最相关的概念是什么？",
   "back": "<b>财务杠杆</b> · financial leverage /ˌfaɪˈnænʃəl ˈlɛvɝɪdʒ/<br>固定融资支出使股东收益对经营利润更加敏感。"
  },
  {
   "id": "U25-C-06",
   "lesson": "U25-L06",
   "front": "简化模型中相应两项杠杆系数相乘，接近零利润时比值很不稳定。<br>这里最相关的概念是什么？",
   "back": "<b>总杠杆</b> · combined leverage /kəmˈbaɪnd ˈlɛvɝɪdʒ/<br>销售变化经经营成本和融资成本两层放大后对每股收益的影响。"
  },
  {
   "id": "U25-C-07",
   "lesson": "U25-L07",
   "front": "在无税无摩擦等理想条件下改变融资比例不创造价值，现实还要计入税盾和困境成本。<br>这里最相关的概念是什么？",
   "back": "<b>资本结构</b> · capital structure /ˈkæpətəl ˈstɹʌktʃɚ/<br>企业用债务、权益等方式筹资的组合。"
  },
  {
   "id": "U25-C-08",
   "lesson": "U25-L08",
   "front": "长期项目靠滚动短债融资时，即使最终盈利也可能在施工期断流。<br>这里最相关的概念是什么？",
   "back": "<b>再融资风险</b> · refinancing risk /ˌɹifaɪˈnænsɪŋ ɹɪsk/<br>债务到期时无法取得足额新融资或成本突然上升的可能。"
  },
  {
   "id": "U25-C-09",
   "lesson": "U25-L09",
   "front": "供应商改要求预付款会进一步抽走现金，形成间接损失。<br>这里最相关的概念是什么？",
   "back": "<b>财务困境</b> · financial distress /ˌfaɪˈnænʃəl dɪˈstɹɛs/<br>企业难以履行财务承诺时产生的经营和融资压力。"
  },
  {
   "id": "U25-C-10",
   "lesson": "U25-L10",
   "front": "观察一次增发还要结合偿债约束，不能直接推断管理层认为股价过高。<br>这里最相关的概念是什么？",
   "back": "<b>优序融资理论</b> · pecking order theory /ˈpɛkɪŋ ˈɔɹdɝ ˈθiɝi/<br>信息不对称下企业可能先用内部资金，再用债务，最后发行股权。"
  }
 ],
 "terms": [
  {
   "id": "T-U25-01",
   "kp": "CF-6",
   "lesson": "U25-L01",
   "zh": "固定成本",
   "en": "fixed cost",
   "ipa": "/ˈfɪkst ˈkɑst/",
   "def_zh": "在相关产量范围内不随销量同步变化的总成本。工厂租金每月相同时，销量下降会提高单位产品分摊的租金。",
   "def_en": "Cost unchanged within a relevant activity range.",
   "ex": "Rent is a fixed cost within the contract."
  },
  {
   "id": "T-U25-02",
   "kp": "CF-6",
   "lesson": "U25-L02",
   "zh": "边际贡献",
   "en": "contribution margin",
   "ipa": "/ˌkɑntɹəbˈjuʃən ˈmɑɹdʒən/",
   "def_zh": "收入扣除变动成本后可覆盖固定支出并形成利润的金额。售价100元、单位变动成本65元，每多卖一件可贡献35元。",
   "def_en": "Sales less variable costs.",
   "ex": "Contribution margin covers fixed expenses."
  },
  {
   "id": "T-U25-03",
   "kp": "CF-6",
   "lesson": "U25-L03",
   "zh": "盈亏平衡点",
   "en": "break-even point",
   "ipa": "/ˈbɹeɪk ˈivɪn ˈpɔɪnt/",
   "def_zh": "总收入刚好覆盖相关总成本的销量或收入水平。固定支出3500元、单位贡献35元时，需要售出100件才达到经营零利润。",
   "def_en": "Activity level where revenue equals cost.",
   "ex": "Higher rent raises the break-even point."
  },
  {
   "id": "T-U25-04",
   "kp": "CF-6",
   "lesson": "U25-L04",
   "zh": "经营杠杆",
   "en": "operating leverage",
   "ipa": "/ˈɑpɝˌeɪtɪŋ ˈlɛvɝɪdʒ/",
   "def_zh": "固定经营成本使营业利润对销量变化更敏感的现象。固定成本较重的企业在盈亏平衡附近，小幅销售波动就能使利润大幅改变。",
   "def_en": "Operating profit sensitivity to sales.",
   "ex": "High operating leverage amplifies sales shocks."
  },
  {
   "id": "T-U25-05",
   "kp": "CF-6",
   "lesson": "U25-L05",
   "zh": "财务杠杆",
   "en": "financial leverage",
   "ipa": "/ˌfaɪˈnænʃəl ˈlɛvɝɪdʒ/",
   "def_zh": "固定融资支出使股东收益对经营利润更加敏感。付息后可归属权益的利润基数较小时，经营利润下滑可能迅速抹掉净收益。",
   "def_en": "Equity sensitivity arising from financing commitments.",
   "ex": "Financial leverage magnifies losses."
  },
  {
   "id": "T-U25-06",
   "kp": "CF-6",
   "lesson": "U25-L06",
   "zh": "总杠杆",
   "en": "combined leverage",
   "ipa": "/kəmˈbaɪnd ˈlɛvɝɪdʒ/",
   "def_zh": "销售变化经经营成本和融资成本两层放大后对每股收益的影响。简化模型中相应两项杠杆系数相乘，接近零利润时比值很不稳定。",
   "def_en": "Earnings sensitivity from operating and financial commitments.",
   "ex": "Combined leverage links sales to earnings per share."
  },
  {
   "id": "T-U25-07",
   "kp": "CF-6",
   "lesson": "U25-L07",
   "zh": "资本结构",
   "en": "capital structure",
   "ipa": "/ˈkæpətəl ˈstɹʌktʃɚ/",
   "def_zh": "企业用债务、权益等方式筹资的组合。在无税无摩擦等理想条件下改变融资比例不创造价值，现实还要计入税盾和困境成本。",
   "def_en": "Mix of financing claims.",
   "ex": "Capital structure changes financing risk."
  },
  {
   "id": "T-U25-08",
   "kp": "CF-6",
   "lesson": "U25-L08",
   "zh": "再融资风险",
   "en": "refinancing risk",
   "ipa": "/ˌɹifaɪˈnænsɪŋ ɹɪsk/",
   "def_zh": "债务到期时无法取得足额新融资或成本突然上升的可能。长期项目靠滚动短债融资时，即使最终盈利也可能在施工期断流。",
   "def_en": "Uncertainty about replacing maturing debt.",
   "ex": "Short maturities increase refinancing risk."
  },
  {
   "id": "T-U25-09",
   "kp": "CF-6",
   "lesson": "U25-L09",
   "zh": "财务困境",
   "en": "financial distress",
   "ipa": "/ˌfaɪˈnænʃəl dɪˈstɹɛs/",
   "def_zh": "企业难以履行财务承诺时产生的经营和融资压力。供应商改要求预付款会进一步抽走现金，形成间接损失。",
   "def_en": "Difficulty meeting financial commitments.",
   "ex": "Financial distress changed supplier terms."
  },
  {
   "id": "T-U25-10",
   "kp": "CF-6",
   "lesson": "U25-L10",
   "zh": "优序融资理论",
   "en": "pecking order theory",
   "ipa": "/ˈpɛkɪŋ ˈɔɹdɝ ˈθiɝi/",
   "def_zh": "信息不对称下企业可能先用内部资金，再用债务，最后发行股权。观察一次增发还要结合偿债约束，不能直接推断管理层认为股价过高。",
   "def_en": "Theory prioritizing internal financing over external capital.",
   "ex": "Pecking order theory predicts a funding preference."
  }
 ],
 "cases": {
  "main": "高负债开发商还有大量在建资产，却无法按期偿还短债。账面净资产为正能排除违约吗？<br>以下为教学模拟，按各题独立给定的数据作答。"
 },
 "summary": "<h1>杠杆与资本结构</h1><p>高负债开发商还有大量在建资产，却无法按期偿还短债。账面净资产为正能排除违约吗？</p><div class=\"tip\">按月排列可用现金和必须付款。</div><p><b>固定成本</b>　在相关产量范围内不随销量同步变化的总成本。</p><p><b>边际贡献</b>　收入扣除变动成本后可覆盖固定支出并形成利润的金额。</p><p><b>盈亏平衡点</b>　总收入刚好覆盖相关总成本的销量或收入水平。</p><p><b>经营杠杆</b>　固定经营成本使营业利润对销量变化更敏感的现象。</p><p><b>财务杠杆</b>　固定融资支出使股东收益对经营利润更加敏感。</p><p><b>总杠杆</b>　销售变化经经营成本和融资成本两层放大后对每股收益的影响。</p><p><b>资本结构</b>　企业用债务、权益等方式筹资的组合。</p><p><b>再融资风险</b>　债务到期时无法取得足额新融资或成本突然上升的可能。</p><p><b>财务困境</b>　企业难以履行财务承诺时产生的经营和融资压力。</p><p><b>优序融资理论</b>　信息不对称下企业可能先用内部资金，再用债务，最后发行股权。</p><p>每件售价100元，变动成本60元，固定成本4000元，盈亏平衡销量多少？</p><div class=\"formula\">(4000) ÷ 40 ≈ 100 件</div><p>下月到期债务90亿元，可用现金30亿元，确定可提款25亿元，无其他收付，缺口多少？</p><div class=\"formula\">60-(25) ≈ 35 亿元</div><h3>案例复盘 · 教学模拟</h3><p>一家项目公司账面资产500万元，债务300万元。下月须付90万元，现金30万元，可提款25万元。</p><p>资金缺口为35万元。若一项账面50万元的资产必须打六折出售，只能回收30万元。</p><p>即使接受20万元账面损失，仍有5万元缺口。若处置款两个月后才能到账，下月缺口仍是35万元。</p><p>用日期而非全年合计检验偿债压力。记录抵押顺位、授信取消条件和各项目可否相互调拨。</p>",
 "weekend": {
  "minutes": 90,
  "html": "<h3>经营杠杆/财务杠杆模拟：收入下滑 10% 时利润的变化</h3><p>先用以下模拟数据做两个独立的单元测试，再接入真实材料。公式中 x 代表题目变化的参数，** 表示乘方。</p><p>每件售价100元，变动成本60元，固定成本4000元，盈亏平衡销量多少？</p><pre>x/40</pre><p>(4000) ÷ 40 ≈ 100 件</p><details><summary>每件售价100元，变动成本60元，固定成本6000元，盈亏平衡销量多少？</summary>(6000) ÷ 40 ≈ 150 件</details><p>下月到期债务90亿元，可用现金30亿元，确定可提款25亿元，无其他收付，缺口多少？</p><pre>60-x</pre><p>60-(25) ≈ 35 亿元</p><details><summary>下月到期债务90亿元，可用现金30亿元，确定可提款10亿元，无其他收付，缺口多少？</summary>60-(10) ≈ 50 亿元</details><h3>研究记录</h3><p>高负债开发商还有大量在建资产，却无法按期偿还短债。账面净资产为正能排除违约吗？</p><p>列出原始数据、观察日期、计量单位和缺失项。改变一个假设，比较结论。将计算与解释分开保存，记录哪条证据会使你改变判断。</p>"
 },
 "sources": [
  [
   "Corporate Finance Lecture Notes",
   "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/cflect.htm"
  ]
 ],
 "refs": "链接供案例背景或方法延伸阅读。练习数据均为模拟，未代表实际成交或投资建议。"
};
