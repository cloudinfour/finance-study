(window.FIN = window.FIN || {units:{}}).units.U21 = {
 "id": "U21",
 "title": "长期负债：债券、租赁与养老金",
 "subtitle": "Non-Current Liabilities",
 "tagline": "案例推演与计算练习",
 "opening": "航空公司把多年租机义务列入负债，资产和负债同时增加。如何判断是否真的新增融资？",
 "points": [
  "FSA-9"
 ],
 "lessons": [
  {
   "id": "U21-L01",
   "title": "账面金额",
   "minutes": 4,
   "html": "<div class=\"def\"><b>carrying amount</b><br>The carrying amount changes each period.</div><div class=\"hook\"><p>航空公司把多年租机义务列入负债，资产和负债同时增加。如何判断是否真的新增融资？</p></div><p>资产或负债在报表日记录的净额。</p><p>折价发行的债券会随折价摊销逐步接近面值，不能始终按收到的现金衡量。</p><div class=\"muted small\">所属知识点 · 负债：债券、租赁与养老金</div>",
   "checks": [
    "U21-CP-01"
   ]
  },
  {
   "id": "U21-L02",
   "title": "实际利率法",
   "minutes": 5,
   "html": "<div class=\"def\"><b>effective interest method</b><br>The effective interest method spreads the discount.</div><p>按期初摊余成本乘实际利率确定利息，再以现金付息调整账面金额。</p><p>折价债券的费用一般高于当期实际支付的票息。</p><h3>模拟案例 · 阅读数据</h3><p>两年租约每年末付110万元，折现率10%，忽略税费、预付与初始成本。</p><h3>动手算 · 教学模拟</h3><p>期初债券账面96元，实际年利率5%，年末支付票息3元，期末账面多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">96 × 1.05-(3) ≈ 97.8 元</div></details><div class=\"muted small\">所属知识点 · 负债：债券、租赁与养老金</div>",
   "checks": [
    "U21-CP-02"
   ]
  },
  {
   "id": "U21-L03",
   "title": "债券折价",
   "minutes": 4,
   "html": "<div class=\"def\"><b>bond discount</b><br>The bond discount raises borrowing cost.</div><p>发行价低于到期面值的差额。</p><p>面值100元只收到96元，若到期按面值偿还，差额也是借款人承担的融资成本。</p><h3>想一想</h3><p>债券利息与现金票息为什么不同？</p><details class=\"card\"><summary>对照推理过程</summary><p>面值100元、账面96元、实际利率5%、票息3元，第一年费用4.8元。减去付款后余额升至97.8元，差额形成折价摊销。</p></details><details class=\"card\"><summary>回忆上一节 · 实际利率法</summary><p>按期初摊余成本乘实际利率确定利息，再以现金付息调整账面金额。折价债券的费用一般高于当期实际支付的票息。</p></details><div class=\"muted small\">所属知识点 · 负债：债券、租赁与养老金</div>",
   "checks": [
    "U21-CP-03"
   ]
  },
  {
   "id": "U21-L04",
   "title": "承租人",
   "minutes": 4,
   "html": "<div class=\"def\"><b>lessee</b><br>The lessee controls the use of the aircraft.</div><p>按合同取得特定资产使用权并支付对价的一方。</p><p>判断航空公司是否控制飞机使用，要核对可替换权与谁决定使用方式。</p><details class=\"card\"><summary>回忆上一节 · 债券折价</summary><p>发行价低于到期面值的差额。面值100元只收到96元，若到期按面值偿还，差额也是借款人承担的融资成本。</p></details><div class=\"muted small\">所属知识点 · 负债：债券、租赁与养老金</div>",
   "checks": [
    "U21-CP-04"
   ]
  },
  {
   "id": "U21-L05",
   "title": "使用权资产",
   "minutes": 4,
   "html": "<div class=\"def\"><b>right of use asset</b><br>The right of use asset reflects contractual access.</div><p>承租人在租赁期内控制已识别资产使用的权利。</p><p>初始值可能包含预付款和初始直接费用，未必等于租赁负债余额。</p><h3>模拟案例 · 拆解问题</h3><details class=\"card\"><summary>回看前面的推演</summary><p>两年租约每年末付110万元，折现率10%，忽略税费、预付与初始成本。</p></details><p>开始日两笔现值分别为100万元和约90.91万元，合计190.91万元。</p><details class=\"card\"><summary>回忆上一节 · 承租人</summary><p>按合同取得特定资产使用权并支付对价的一方。判断航空公司是否控制飞机使用，要核对可替换权与谁决定使用方式。</p></details><div class=\"muted small\">所属知识点 · 负债：债券、租赁与养老金</div>",
   "checks": [
    "U21-CP-05"
   ]
  },
  {
   "id": "U21-L06",
   "title": "租赁负债",
   "minutes": 4,
   "html": "<div class=\"def\"><b>lease liability</b><br>Rent payments reduce the lease liability.</div><p>对尚未支付的约定租赁付款按适用利率折现形成的义务。</p><p>以后每期先计息再扣除付款，剩余期限缩短时余额通常下降。</p><h3>想一想</h3><p>福利义务与计划资产怎样分开？</p><details class=\"card\"><summary>对照推理过程</summary><p>先按预计给付折现得到义务，再独立取得计划资产公允价值。负债期限长时，微小折现率变化也可能显著影响缺口。</p></details><details class=\"card\"><summary>回忆上一节 · 使用权资产</summary><p>承租人在租赁期内控制已识别资产使用的权利。初始值可能包含预付款和初始直接费用，未必等于租赁负债余额。</p></details><div class=\"muted small\">所属知识点 · 负债：债券、租赁与养老金</div>",
   "checks": [
    "U21-CP-06"
   ]
  },
  {
   "id": "U21-L07",
   "title": "设定提存计划",
   "minutes": 4,
   "html": "<div class=\"def\"><b>defined contribution plan</b><br>A defined contribution plan specifies payments.</div><p>雇主按约定金额或比例缴款且通常无进一步补足义务。</p><p>账户未来积累取决于缴费和投资表现，收益波动主要由参与者承担。</p><h3>模拟案例 · 验证假设</h3><details class=\"card\"><summary>回看前面的推演</summary><p>两年租约每年末付110万元，折现率10%，忽略税费、预付与初始成本。</p><p>开始日两笔现值分别为100万元和约90.91万元，合计190.91万元。</p></details><p>第一年利息约19.09万元，付出110万元后负债剩100万元。第二年再计息10万元并支付110万元后归零。</p><details class=\"card\"><summary>回忆上一节 · 租赁负债</summary><p>对尚未支付的约定租赁付款按适用利率折现形成的义务。以后每期先计息再扣除付款，剩余期限缩短时余额通常下降。</p></details><div class=\"muted small\">所属知识点 · 负债：债券、租赁与养老金</div>",
   "checks": [
    "U21-CP-07"
   ]
  },
  {
   "id": "U21-L08",
   "title": "设定受益计划",
   "minutes": 4,
   "html": "<div class=\"def\"><b>defined benefit plan</b><br>A defined benefit plan promises future benefits.</div><p>按工资和工龄等约定未来福利，雇主承担相应精算或投资风险。</p><p>折现率下降时，同样未来给付对应的现值通常上升。</p><h3>想一想</h3><p>表外排查从哪里开始？</p><details class=\"card\"><summary>对照推理过程</summary><p>从担保、租约、未执行采购承诺和诉讼附注摘出最大金额、触发条件与已确认负债。对已入账部分标记，避免重复计入压力损失。</p></details><details class=\"card\"><summary>回忆上一节 · 设定提存计划</summary><p>雇主按约定金额或比例缴款且通常无进一步补足义务。账户未来积累取决于缴费和投资表现，收益波动主要由参与者承担。</p></details><div class=\"muted small\">所属知识点 · 负债：债券、租赁与养老金</div>",
   "checks": [
    "U21-CP-08"
   ]
  },
  {
   "id": "U21-L09",
   "title": "资金覆盖状况",
   "minutes": 5,
   "html": "<div class=\"def\"><b>funded status</b><br>Lower asset values weakened funded status.</div><p>计划资产公允价值与福利义务现值之间的差额。</p><p>资产90亿元、义务100亿元时存在10亿元缺口，先明确报告采用正负号方向。</p><h3>动手算 · 教学模拟</h3><p>养老金义务现值150亿元，计划资产125亿元，未覆盖缺口多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">150-(125) ≈ 25 亿元</div></details><div class=\"muted small\">所属知识点 · 负债：债券、租赁与养老金</div>",
   "checks": [
    "U21-CP-09"
   ]
  },
  {
   "id": "U21-L10",
   "title": "或有负债",
   "minutes": 5,
   "html": "<div class=\"def\"><b>contingent liability</b><br>A guarantee may create a contingent liability.</div><p>依赖未来不确定事项确认的潜在义务或未达到确认条件的现时义务。</p><p>阅读担保附注时，要区分最大合同金额、预期损失和已入账准备。</p><h3>模拟案例 · 形成判断</h3><details class=\"card\"><summary>回看前面的推演</summary><p>两年租约每年末付110万元，折现率10%，忽略税费、预付与初始成本。</p><p>开始日两笔现值分别为100万元和约90.91万元，合计190.91万元。</p><p>第一年利息约19.09万元，付出110万元后负债剩100万元。第二年再计息10万元并支付110万元后归零。</p></details><p>识别初始确认、利息、还本和资产折旧。若合同原已存在，列报变化未必意味着同一天新增等额现金借款。</p><h3>回到开场问题</h3><p>航空公司把多年租机义务列入负债，资产和负债同时增加。如何判断是否真的新增融资？</p><div class=\"tip\">对照旧租约承诺和新增合同。</div><p>复盘时排除两种误读：① 所有新增账面负债都是现金借款；② 租机无需未来付款。用本节笔记记录你的判断依据。</p><div class=\"muted small\">所属知识点 · 负债：债券、租赁与养老金</div>",
   "checks": [
    "U21-CP-10"
   ]
  }
 ],
 "questions": [
  {
   "id": "U21-CP-01",
   "type": "mc",
   "lesson": "U21-L01",
   "kp": "FSA-9",
   "diff": 1,
   "stem": "哪一项最能解释 carrying amount（账面金额）？",
   "options": [
    "资产或负债在报表日记录的净额",
    "依赖未来不确定事项确认的潜在义务或未达到确认条件的现时义务",
    "按期初摊余成本乘实际利率确定利息，再以现金付息调整账面金额"
   ],
   "answer": 0,
   "explain": "资产或负债在报表日记录的净额。折价发行的债券会随折价摊销逐步接近面值，不能始终按收到的现金衡量。",
   "check": true
  },
  {
   "id": "U21-CP-02",
   "type": "mc",
   "lesson": "U21-L02",
   "kp": "FSA-9",
   "diff": 1,
   "stem": "哪一项最能解释 effective interest method（实际利率法）？",
   "options": [
    "发行价低于到期面值的差额",
    "按合同取得特定资产使用权并支付对价的一方",
    "按期初摊余成本乘实际利率确定利息，再以现金付息调整账面金额"
   ],
   "answer": 2,
   "explain": "按期初摊余成本乘实际利率确定利息，再以现金付息调整账面金额。折价债券的费用一般高于当期实际支付的票息。",
   "check": true
  },
  {
   "id": "U21-CP-03",
   "type": "mc",
   "lesson": "U21-L03",
   "kp": "FSA-9",
   "diff": 1,
   "stem": "哪一项最能解释 bond discount（债券折价）？",
   "options": [
    "发行价低于到期面值的差额",
    "资产或负债在报表日记录的净额",
    "按工资和工龄等约定未来福利，雇主承担相应精算或投资风险"
   ],
   "answer": 0,
   "explain": "发行价低于到期面值的差额。面值100元只收到96元，若到期按面值偿还，差额也是借款人承担的融资成本。",
   "check": true
  },
  {
   "id": "U21-CP-04",
   "type": "mc",
   "lesson": "U21-L04",
   "kp": "FSA-9",
   "diff": 1,
   "stem": "哪一项最能解释 lessee（承租人）？",
   "options": [
    "按合同取得特定资产使用权并支付对价的一方",
    "资产或负债在报表日记录的净额",
    "计划资产公允价值与福利义务现值之间的差额"
   ],
   "answer": 0,
   "explain": "按合同取得特定资产使用权并支付对价的一方。判断航空公司是否控制飞机使用，要核对可替换权与谁决定使用方式。",
   "check": true
  },
  {
   "id": "U21-CP-05",
   "type": "mc",
   "lesson": "U21-L05",
   "kp": "FSA-9",
   "diff": 1,
   "stem": "哪一项最能解释 right of use asset（使用权资产）？",
   "options": [
    "按期初摊余成本乘实际利率确定利息，再以现金付息调整账面金额",
    "雇主按约定金额或比例缴款且通常无进一步补足义务",
    "承租人在租赁期内控制已识别资产使用的权利"
   ],
   "answer": 2,
   "explain": "承租人在租赁期内控制已识别资产使用的权利。初始值可能包含预付款和初始直接费用，未必等于租赁负债余额。",
   "check": true
  },
  {
   "id": "U21-CP-06",
   "type": "mc",
   "lesson": "U21-L06",
   "kp": "FSA-9",
   "diff": 1,
   "stem": "哪一项最能解释 lease liability（租赁负债）？",
   "options": [
    "依赖未来不确定事项确认的潜在义务或未达到确认条件的现时义务",
    "按期初摊余成本乘实际利率确定利息，再以现金付息调整账面金额",
    "对尚未支付的约定租赁付款按适用利率折现形成的义务"
   ],
   "answer": 2,
   "explain": "对尚未支付的约定租赁付款按适用利率折现形成的义务。以后每期先计息再扣除付款，剩余期限缩短时余额通常下降。",
   "check": true
  },
  {
   "id": "U21-CP-07",
   "type": "mc",
   "lesson": "U21-L07",
   "kp": "FSA-9",
   "diff": 1,
   "stem": "哪一项最能解释 defined contribution plan（设定提存计划）？",
   "options": [
    "雇主按约定金额或比例缴款且通常无进一步补足义务",
    "对尚未支付的约定租赁付款按适用利率折现形成的义务",
    "发行价低于到期面值的差额"
   ],
   "answer": 0,
   "explain": "雇主按约定金额或比例缴款且通常无进一步补足义务。账户未来积累取决于缴费和投资表现，收益波动主要由参与者承担。",
   "check": true
  },
  {
   "id": "U21-CP-08",
   "type": "mc",
   "lesson": "U21-L08",
   "kp": "FSA-9",
   "diff": 1,
   "stem": "哪一项最能解释 defined benefit plan（设定受益计划）？",
   "options": [
    "发行价低于到期面值的差额",
    "按工资和工龄等约定未来福利，雇主承担相应精算或投资风险",
    "依赖未来不确定事项确认的潜在义务或未达到确认条件的现时义务"
   ],
   "answer": 1,
   "explain": "按工资和工龄等约定未来福利，雇主承担相应精算或投资风险。折现率下降时，同样未来给付对应的现值通常上升。",
   "check": true
  },
  {
   "id": "U21-CP-09",
   "type": "mc",
   "lesson": "U21-L09",
   "kp": "FSA-9",
   "diff": 1,
   "stem": "哪一项最能解释 funded status（资金覆盖状况）？",
   "options": [
    "按工资和工龄等约定未来福利，雇主承担相应精算或投资风险",
    "按合同取得特定资产使用权并支付对价的一方",
    "计划资产公允价值与福利义务现值之间的差额"
   ],
   "answer": 2,
   "explain": "计划资产公允价值与福利义务现值之间的差额。资产90亿元、义务100亿元时存在10亿元缺口，先明确报告采用正负号方向。",
   "check": true
  },
  {
   "id": "U21-CP-10",
   "type": "mc",
   "lesson": "U21-L10",
   "kp": "FSA-9",
   "diff": 1,
   "stem": "哪一项最能解释 contingent liability（或有负债）？",
   "options": [
    "按期初摊余成本乘实际利率确定利息，再以现金付息调整账面金额",
    "按合同取得特定资产使用权并支付对价的一方",
    "依赖未来不确定事项确认的潜在义务或未达到确认条件的现时义务"
   ],
   "answer": 2,
   "explain": "依赖未来不确定事项确认的潜在义务或未达到确认条件的现时义务。阅读担保附注时，要区分最大合同金额、预期损失和已入账准备。",
   "check": true
  },
  {
   "id": "U21-MC-01",
   "type": "mc",
   "lesson": "U21-L01",
   "kp": "FSA-9",
   "diff": 2,
   "stem": "折价发行的债券会随折价摊销逐步接近面值，不能始终按收到的现金衡量。<br>这段话对应哪个概念？",
   "options": [
    "设定受益计划",
    "或有负债",
    "账面金额"
   ],
   "answer": 2,
   "explain": "<b>账面金额</b>。折价发行的债券会随折价摊销逐步接近面值，不能始终按收到的现金衡量。<br>账面金额：资产或负债在报表日记录的净额。<br>设定受益计划：按工资和工龄等约定未来福利，雇主承担相应精算或投资风险。<br>或有负债：依赖未来不确定事项确认的潜在义务或未达到确认条件的现时义务。"
  },
  {
   "id": "U21-MC-02",
   "type": "mc",
   "lesson": "U21-L02",
   "kp": "FSA-9",
   "diff": 2,
   "stem": "折价债券的费用一般高于当期实际支付的票息。<br>这段话对应哪个概念？",
   "options": [
    "实际利率法",
    "设定受益计划",
    "承租人"
   ],
   "answer": 0,
   "explain": "<b>实际利率法</b>。折价债券的费用一般高于当期实际支付的票息。<br>实际利率法：按期初摊余成本乘实际利率确定利息，再以现金付息调整账面金额。<br>承租人：按合同取得特定资产使用权并支付对价的一方。<br>设定受益计划：按工资和工龄等约定未来福利，雇主承担相应精算或投资风险。"
  },
  {
   "id": "U21-MC-03",
   "type": "mc",
   "lesson": "U21-L03",
   "kp": "FSA-9",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>The bond discount raises borrowing cost.</i><br>其中的核心术语指什么？",
   "options": [
    "设定受益计划",
    "资金覆盖状况",
    "债券折价"
   ],
   "answer": 2,
   "explain": "<b>债券折价</b>。面值100元只收到96元，若到期按面值偿还，差额也是借款人承担的融资成本。<br>债券折价：发行价低于到期面值的差额。<br>设定受益计划：按工资和工龄等约定未来福利，雇主承担相应精算或投资风险。<br>资金覆盖状况：计划资产公允价值与福利义务现值之间的差额。"
  },
  {
   "id": "U21-MC-04",
   "type": "mc",
   "lesson": "U21-L04",
   "kp": "FSA-9",
   "diff": 2,
   "stem": "判断航空公司是否控制飞机使用，要核对可替换权与谁决定使用方式。<br>这段话对应哪个概念？",
   "options": [
    "设定受益计划",
    "承租人",
    "租赁负债"
   ],
   "answer": 1,
   "explain": "<b>承租人</b>。判断航空公司是否控制飞机使用，要核对可替换权与谁决定使用方式。<br>承租人：按合同取得特定资产使用权并支付对价的一方。<br>租赁负债：对尚未支付的约定租赁付款按适用利率折现形成的义务。<br>设定受益计划：按工资和工龄等约定未来福利，雇主承担相应精算或投资风险。"
  },
  {
   "id": "U21-MC-05",
   "type": "mc",
   "lesson": "U21-L05",
   "kp": "FSA-9",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Recognized right to use a leased resource.",
   "options": [
    "funded status",
    "right of use asset",
    "bond discount"
   ],
   "answer": 1,
   "explain": "<b>使用权资产</b>。初始值可能包含预付款和初始直接费用，未必等于租赁负债余额。<br>债券折价：发行价低于到期面值的差额。<br>使用权资产：承租人在租赁期内控制已识别资产使用的权利。<br>资金覆盖状况：计划资产公允价值与福利义务现值之间的差额。"
  },
  {
   "id": "U21-MC-06",
   "type": "mc",
   "lesson": "U21-L06",
   "kp": "FSA-9",
   "diff": 2,
   "stem": "以后每期先计息再扣除付款，剩余期限缩短时余额通常下降。<br>这段话对应哪个概念？",
   "options": [
    "租赁负债",
    "实际利率法",
    "承租人"
   ],
   "answer": 0,
   "explain": "<b>租赁负债</b>。以后每期先计息再扣除付款，剩余期限缩短时余额通常下降。<br>实际利率法：按期初摊余成本乘实际利率确定利息，再以现金付息调整账面金额。<br>承租人：按合同取得特定资产使用权并支付对价的一方。<br>租赁负债：对尚未支付的约定租赁付款按适用利率折现形成的义务。"
  },
  {
   "id": "U21-MC-07",
   "type": "mc",
   "lesson": "U21-L07",
   "kp": "FSA-9",
   "diff": 2,
   "stem": "账户未来积累取决于缴费和投资表现，收益波动主要由参与者承担。<br>这段话对应哪个概念？",
   "options": [
    "或有负债",
    "设定提存计划",
    "实际利率法"
   ],
   "answer": 1,
   "explain": "<b>设定提存计划</b>。账户未来积累取决于缴费和投资表现，收益波动主要由参与者承担。<br>实际利率法：按期初摊余成本乘实际利率确定利息，再以现金付息调整账面金额。<br>设定提存计划：雇主按约定金额或比例缴款且通常无进一步补足义务。<br>或有负债：依赖未来不确定事项确认的潜在义务或未达到确认条件的现时义务。"
  },
  {
   "id": "U21-MC-08",
   "type": "mc",
   "lesson": "U21-L08",
   "kp": "FSA-9",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>A defined benefit plan promises future benefits.</i><br>其中的核心术语指什么？",
   "options": [
    "或有负债",
    "租赁负债",
    "设定受益计划"
   ],
   "answer": 2,
   "explain": "<b>设定受益计划</b>。折现率下降时，同样未来给付对应的现值通常上升。<br>租赁负债：对尚未支付的约定租赁付款按适用利率折现形成的义务。<br>设定受益计划：按工资和工龄等约定未来福利，雇主承担相应精算或投资风险。<br>或有负债：依赖未来不确定事项确认的潜在义务或未达到确认条件的现时义务。"
  },
  {
   "id": "U21-MC-09",
   "type": "mc",
   "lesson": "U21-L09",
   "kp": "FSA-9",
   "diff": 2,
   "stem": "资产90亿元、义务100亿元时存在10亿元缺口，先明确报告采用正负号方向。<br>这段话对应哪个概念？",
   "options": [
    "资金覆盖状况",
    "承租人",
    "实际利率法"
   ],
   "answer": 0,
   "explain": "<b>资金覆盖状况</b>。资产90亿元、义务100亿元时存在10亿元缺口，先明确报告采用正负号方向。<br>实际利率法：按期初摊余成本乘实际利率确定利息，再以现金付息调整账面金额。<br>承租人：按合同取得特定资产使用权并支付对价的一方。<br>资金覆盖状况：计划资产公允价值与福利义务现值之间的差额。"
  },
  {
   "id": "U21-MC-10",
   "type": "mc",
   "lesson": "U21-L10",
   "kp": "FSA-9",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Possible or qualifying unrecognized obligation.",
   "options": [
    "defined contribution plan",
    "contingent liability",
    "bond discount"
   ],
   "answer": 1,
   "explain": "<b>或有负债</b>。阅读担保附注时，要区分最大合同金额、预期损失和已入账准备。<br>债券折价：发行价低于到期面值的差额。<br>设定提存计划：雇主按约定金额或比例缴款且通常无进一步补足义务。<br>或有负债：依赖未来不确定事项确认的潜在义务或未达到确认条件的现时义务。"
  },
  {
   "id": "U21-CS-01",
   "type": "mc",
   "lesson": "U21-L10",
   "kp": "FSA-9",
   "diff": 3,
   "stem": "对本案例「长期负债：债券、租赁与养老金」，最合理的判断是什么？",
   "options": [
    "对照旧租约承诺和新增合同",
    "所有新增账面负债都是现金借款",
    "租机无需未来付款"
   ],
   "answer": 0,
   "explain": "对照旧租约承诺和新增合同。资产或负债在报表日记录的净额。折价发行的债券会随折价摊销逐步接近面值，不能始终按收到的现金衡量。",
   "caseId": "main"
  },
  {
   "id": "U21-CS-02",
   "type": "mc",
   "lesson": "U21-L02",
   "kp": "FSA-9",
   "diff": 2,
   "stem": "期初债券账面96元，实际年利率5%，年末支付票息3元，期末账面多少？",
   "options": [
    "97.8元",
    "78.24元",
    "58.68元"
   ],
   "answer": 0,
   "explain": "96 × 1.05-(3) ≈ 97.8 元",
   "caseId": "main"
  },
  {
   "id": "U21-NUM-01",
   "kp": "FSA-9",
   "type": "num",
   "lesson": "U21-L02",
   "stem": "期初债券账面96元，实际年利率5%，年末支付票息4元，期末账面多少？ 输入数值，保留两位小数。",
   "answer": 96.8,
   "tol": 0.00501,
   "unit": "元",
   "explain": "96 × 1.05-(4) ≈ 96.8 元",
   "diff": 2
  },
  {
   "id": "U21-CS-03",
   "type": "mc",
   "lesson": "U21-L09",
   "kp": "FSA-9",
   "diff": 2,
   "stem": "养老金义务现值150亿元，计划资产125亿元，未覆盖缺口多少？",
   "options": [
    "20亿元",
    "30亿元",
    "25亿元"
   ],
   "answer": 2,
   "explain": "150-(125) ≈ 25 亿元",
   "caseId": "main"
  },
  {
   "id": "U21-NUM-02",
   "kp": "FSA-9",
   "type": "num",
   "lesson": "U21-L09",
   "stem": "养老金义务现值150亿元，计划资产110亿元，未覆盖缺口多少？ 输入数值，保留两位小数。",
   "answer": 40.0,
   "tol": 0.00501,
   "unit": "亿元",
   "explain": "150-(110) ≈ 40 亿元",
   "diff": 2
  },
  {
   "id": "U21-OPEN-01",
   "type": "open",
   "kp": "FSA-9",
   "lesson": "U21-L10",
   "diff": 3,
   "stem": "航空公司把多年租机义务列入负债，资产和负债同时增加。如何判断是否真的新增融资？请用两条证据回应「所有新增账面负债都是现金借款」，并指出还需要哪些数据。",
   "reference": "对照旧租约承诺和新增合同。<br>两年租约每年末付110万元，折现率10%，忽略税费、预付与初始成本。<br>开始日两笔现值分别为100万元和约90.91万元，合计190.91万元。<br>第一年利息约19.09万元，付出110万元后负债剩100万元。第二年再计息10万元并支付110万元后归零。<br>识别初始确认、利息、还本和资产折旧。若合同原已存在，列报变化未必意味着同一天新增等额现金借款。<br>可交付成果：把经营租赁资本化的重算演示"
  }
 ],
 "cards": [
  {
   "id": "U21-C-01",
   "lesson": "U21-L01",
   "front": "折价发行的债券会随折价摊销逐步接近面值，不能始终按收到的现金衡量。<br>这里最相关的概念是什么？",
   "back": "<b>账面金额</b> · carrying amount /ˈkæɹiɪŋ əˈmaʊnt/<br>资产或负债在报表日记录的净额。"
  },
  {
   "id": "U21-C-02",
   "lesson": "U21-L02",
   "front": "折价债券的费用一般高于当期实际支付的票息。<br>这里最相关的概念是什么？",
   "back": "<b>实际利率法</b> · effective interest method /ɪˈfɛktɪv ˈɪntɹəst ˈmɛθəd/<br>按期初摊余成本乘实际利率确定利息，再以现金付息调整账面金额。"
  },
  {
   "id": "U21-C-03",
   "lesson": "U21-L03",
   "front": "面值100元只收到96元，若到期按面值偿还，差额也是借款人承担的融资成本。<br>这里最相关的概念是什么？",
   "back": "<b>债券折价</b> · bond discount /ˈbɑnd ˈdɪskaʊnt/<br>发行价低于到期面值的差额。"
  },
  {
   "id": "U21-C-04",
   "lesson": "U21-L04",
   "front": "判断航空公司是否控制飞机使用，要核对可替换权与谁决定使用方式。<br>这里最相关的概念是什么？",
   "back": "<b>承租人</b> · lessee /lɛˈsi/<br>按合同取得特定资产使用权并支付对价的一方。"
  },
  {
   "id": "U21-C-05",
   "lesson": "U21-L05",
   "front": "初始值可能包含预付款和初始直接费用，未必等于租赁负债余额。<br>这里最相关的概念是什么？",
   "back": "<b>使用权资产</b> · right of use asset /ˈɹaɪt əv ˈjus ˈæsɛt/<br>承租人在租赁期内控制已识别资产使用的权利。"
  },
  {
   "id": "U21-C-06",
   "lesson": "U21-L06",
   "front": "以后每期先计息再扣除付款，剩余期限缩短时余额通常下降。<br>这里最相关的概念是什么？",
   "back": "<b>租赁负债</b> · lease liability /ˈlis ˌlaɪəˈbɪlɪti/<br>对尚未支付的约定租赁付款按适用利率折现形成的义务。"
  },
  {
   "id": "U21-C-07",
   "lesson": "U21-L07",
   "front": "账户未来积累取决于缴费和投资表现，收益波动主要由参与者承担。<br>这里最相关的概念是什么？",
   "back": "<b>设定提存计划</b> · defined contribution plan /dɪˈfaɪnd ˌkɑntɹəbˈjuʃən ˈplæn/<br>雇主按约定金额或比例缴款且通常无进一步补足义务。"
  },
  {
   "id": "U21-C-08",
   "lesson": "U21-L08",
   "front": "折现率下降时，同样未来给付对应的现值通常上升。<br>这里最相关的概念是什么？",
   "back": "<b>设定受益计划</b> · defined benefit plan /dɪˈfaɪnd ˈbɛnəfɪt ˈplæn/<br>按工资和工龄等约定未来福利，雇主承担相应精算或投资风险。"
  },
  {
   "id": "U21-C-09",
   "lesson": "U21-L09",
   "front": "资产90亿元、义务100亿元时存在10亿元缺口，先明确报告采用正负号方向。<br>这里最相关的概念是什么？",
   "back": "<b>资金覆盖状况</b> · funded status /ˈfʌndɪd ˈstætəs/<br>计划资产公允价值与福利义务现值之间的差额。"
  },
  {
   "id": "U21-C-10",
   "lesson": "U21-L10",
   "front": "阅读担保附注时，要区分最大合同金额、预期损失和已入账准备。<br>这里最相关的概念是什么？",
   "back": "<b>或有负债</b> · contingent liability /kənˈtɪndʒənt ˌlaɪəˈbɪlɪti/<br>依赖未来不确定事项确认的潜在义务或未达到确认条件的现时义务。"
  }
 ],
 "terms": [
  {
   "id": "T-U21-01",
   "kp": "FSA-9",
   "lesson": "U21-L01",
   "zh": "账面金额",
   "en": "carrying amount",
   "ipa": "/ˈkæɹiɪŋ əˈmaʊnt/",
   "def_zh": "资产或负债在报表日记录的净额。折价发行的债券会随折价摊销逐步接近面值，不能始终按收到的现金衡量。",
   "def_en": "Net amount recognized on the balance sheet.",
   "ex": "The carrying amount changes each period."
  },
  {
   "id": "T-U21-02",
   "kp": "FSA-9",
   "lesson": "U21-L02",
   "zh": "实际利率法",
   "en": "effective interest method",
   "ipa": "/ɪˈfɛktɪv ˈɪntɹəst ˈmɛθəd/",
   "def_zh": "按期初摊余成本乘实际利率确定利息，再以现金付息调整账面金额。折价债券的费用一般高于当期实际支付的票息。",
   "def_en": "Interest allocation using the original effective yield.",
   "ex": "The effective interest method spreads the discount."
  },
  {
   "id": "T-U21-03",
   "kp": "FSA-9",
   "lesson": "U21-L03",
   "zh": "债券折价",
   "en": "bond discount",
   "ipa": "/ˈbɑnd ˈdɪskaʊnt/",
   "def_zh": "发行价低于到期面值的差额。面值100元只收到96元，若到期按面值偿还，差额也是借款人承担的融资成本。",
   "def_en": "Shortfall of issue proceeds below face value.",
   "ex": "The bond discount raises borrowing cost."
  },
  {
   "id": "T-U21-04",
   "kp": "FSA-9",
   "lesson": "U21-L04",
   "zh": "承租人",
   "en": "lessee",
   "ipa": "/lɛˈsi/",
   "def_zh": "按合同取得特定资产使用权并支付对价的一方。判断航空公司是否控制飞机使用，要核对可替换权与谁决定使用方式。",
   "def_en": "Party obtaining asset use under a lease.",
   "ex": "The lessee controls the use of the aircraft."
  },
  {
   "id": "T-U21-05",
   "kp": "FSA-9",
   "lesson": "U21-L05",
   "zh": "使用权资产",
   "en": "right of use asset",
   "ipa": "/ˈɹaɪt əv ˈjus ˈæsɛt/",
   "def_zh": "承租人在租赁期内控制已识别资产使用的权利。初始值可能包含预付款和初始直接费用，未必等于租赁负债余额。",
   "def_en": "Recognized right to use a leased resource.",
   "ex": "The right of use asset reflects contractual access."
  },
  {
   "id": "T-U21-06",
   "kp": "FSA-9",
   "lesson": "U21-L06",
   "zh": "租赁负债",
   "en": "lease liability",
   "ipa": "/ˈlis ˌlaɪəˈbɪlɪti/",
   "def_zh": "对尚未支付的约定租赁付款按适用利率折现形成的义务。以后每期先计息再扣除付款，剩余期限缩短时余额通常下降。",
   "def_en": "Present obligation for lease payments.",
   "ex": "Rent payments reduce the lease liability."
  },
  {
   "id": "T-U21-07",
   "kp": "FSA-9",
   "lesson": "U21-L07",
   "zh": "设定提存计划",
   "en": "defined contribution plan",
   "ipa": "/dɪˈfaɪnd ˌkɑntɹəbˈjuʃən ˈplæn/",
   "def_zh": "雇主按约定金额或比例缴款且通常无进一步补足义务。账户未来积累取决于缴费和投资表现，收益波动主要由参与者承担。",
   "def_en": "Plan fixing employer contributions.",
   "ex": "A defined contribution plan specifies payments."
  },
  {
   "id": "T-U21-08",
   "kp": "FSA-9",
   "lesson": "U21-L08",
   "zh": "设定受益计划",
   "en": "defined benefit plan",
   "ipa": "/dɪˈfaɪnd ˈbɛnəfɪt ˈplæn/",
   "def_zh": "按工资和工龄等约定未来福利，雇主承担相应精算或投资风险。折现率下降时，同样未来给付对应的现值通常上升。",
   "def_en": "Plan specifying promised retirement benefits.",
   "ex": "A defined benefit plan promises future benefits."
  },
  {
   "id": "T-U21-09",
   "kp": "FSA-9",
   "lesson": "U21-L09",
   "zh": "资金覆盖状况",
   "en": "funded status",
   "ipa": "/ˈfʌndɪd ˈstætəs/",
   "def_zh": "计划资产公允价值与福利义务现值之间的差额。资产90亿元、义务100亿元时存在10亿元缺口，先明确报告采用正负号方向。",
   "def_en": "Plan assets less benefit obligations.",
   "ex": "Lower asset values weakened funded status."
  },
  {
   "id": "T-U21-10",
   "kp": "FSA-9",
   "lesson": "U21-L10",
   "zh": "或有负债",
   "en": "contingent liability",
   "ipa": "/kənˈtɪndʒənt ˌlaɪəˈbɪlɪti/",
   "def_zh": "依赖未来不确定事项确认的潜在义务或未达到确认条件的现时义务。阅读担保附注时，要区分最大合同金额、预期损失和已入账准备。",
   "def_en": "Possible or qualifying unrecognized obligation.",
   "ex": "A guarantee may create a contingent liability."
  }
 ],
 "cases": {
  "main": "航空公司把多年租机义务列入负债，资产和负债同时增加。如何判断是否真的新增融资？<br>以下为教学模拟，按各题独立给定的数据作答。"
 },
 "summary": "<h1>长期负债：债券、租赁与养老金</h1><p>航空公司把多年租机义务列入负债，资产和负债同时增加。如何判断是否真的新增融资？</p><div class=\"tip\">对照旧租约承诺和新增合同。</div><p><b>账面金额</b>　资产或负债在报表日记录的净额。</p><p><b>实际利率法</b>　按期初摊余成本乘实际利率确定利息，再以现金付息调整账面金额。</p><p><b>债券折价</b>　发行价低于到期面值的差额。</p><p><b>承租人</b>　按合同取得特定资产使用权并支付对价的一方。</p><p><b>使用权资产</b>　承租人在租赁期内控制已识别资产使用的权利。</p><p><b>租赁负债</b>　对尚未支付的约定租赁付款按适用利率折现形成的义务。</p><p><b>设定提存计划</b>　雇主按约定金额或比例缴款且通常无进一步补足义务。</p><p><b>设定受益计划</b>　按工资和工龄等约定未来福利，雇主承担相应精算或投资风险。</p><p><b>资金覆盖状况</b>　计划资产公允价值与福利义务现值之间的差额。</p><p><b>或有负债</b>　依赖未来不确定事项确认的潜在义务或未达到确认条件的现时义务。</p><p>期初债券账面96元，实际年利率5%，年末支付票息3元，期末账面多少？</p><div class=\"formula\">96 × 1.05-(3) ≈ 97.8 元</div><p>养老金义务现值150亿元，计划资产125亿元，未覆盖缺口多少？</p><div class=\"formula\">150-(125) ≈ 25 亿元</div><h3>案例复盘 · 教学模拟</h3><p>两年租约每年末付110万元，折现率10%，忽略税费、预付与初始成本。</p><p>开始日两笔现值分别为100万元和约90.91万元，合计190.91万元。</p><p>第一年利息约19.09万元，付出110万元后负债剩100万元。第二年再计息10万元并支付110万元后归零。</p><p>识别初始确认、利息、还本和资产折旧。若合同原已存在，列报变化未必意味着同一天新增等额现金借款。</p>",
 "weekend": {
  "minutes": 90,
  "html": "<h3>把经营租赁资本化的重算演示</h3><p>先用以下模拟数据做两个独立的单元测试，再接入真实材料。公式中 x 代表题目变化的参数，** 表示乘方。</p><p>期初债券账面96元，实际年利率5%，年末支付票息3元，期末账面多少？</p><pre>96*1.05-x</pre><p>96 × 1.05-(3) ≈ 97.8 元</p><details><summary>期初债券账面96元，实际年利率5%，年末支付票息4元，期末账面多少？</summary>96 × 1.05-(4) ≈ 96.8 元</details><p>养老金义务现值150亿元，计划资产125亿元，未覆盖缺口多少？</p><pre>150-x</pre><p>150-(125) ≈ 25 亿元</p><details><summary>养老金义务现值150亿元，计划资产110亿元，未覆盖缺口多少？</summary>150-(110) ≈ 40 亿元</details><h3>研究记录</h3><p>航空公司把多年租机义务列入负债，资产和负债同时增加。如何判断是否真的新增融资？</p><p>列出原始数据、观察日期、计量单位和缺失项。改变一个假设，比较结论。将计算与解释分开保存，记录哪条证据会使你改变判断。</p>"
 },
 "sources": [
  [
   "IFRS - Post-implementation Review of IFRS 16 Leases",
   "https://www.ifrs.org/projects/completed-projects/2026/post-implementation-review-of-ifrs-16-leases/"
  ]
 ],
 "refs": "链接供案例背景或方法延伸阅读。练习数据均为模拟，未代表实际成交或投资建议。"
};
