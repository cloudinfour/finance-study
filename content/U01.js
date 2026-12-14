/* U01 货币时间价值 —— 内容数据（原创） */
(window.FIN = window.FIN || { units: {} }).units["U01"] = {
  id: "U01",
  title: "货币时间价值",
  subtitle: "Time Value of Money",
  tagline: "一张彩票的两种领法",
  points: ["QM-1"],
  lessons: [
    {
      id: "U01-L01", title: "开场：你中了 20.4 亿美元", minutes: 4,
      html: `
<div class="hook">
<p>2022 年 11 月 7 日，美国强力球（Powerball）开出史上最大头奖：<b>20.4 亿美元</b>，加州一张彩票独中。</p>
<p>中奖者得先做一道选择题（两种都是税前）：</p>
<ul>
<li><b>A. 一次性领取</b>：9.976 亿美元，马上到账</li>
<li><b>B. 年金领取</b>：总共 20.4 亿美元，分 30 笔发放。第一笔立刻支付，之后每年一笔、共 29 年，每笔比上一笔多 5%</li>
</ul>
</div>
<p>B 的金额是 A 的两倍还多，可现实里<b>几乎所有大奖得主都选 A</b>。是他们不会算账，还是太会算账？</p>
<p class="tip">✋ 先凭直觉选一个，在心里记下理由。这一单元学完后，你会再回到这个问题。</p>
<h4>本单元目标 · Learning Objectives</h4>
<ol>
<li>说清楚为什么不同时点的钱不能直接相加<br><i>Explain why cash flows at different dates can't be added directly.</i></li>
<li>把一个利率拆成实际无风险利率和各类风险溢价<br><i>Decompose an interest rate into its components.</i></li>
<li>算出有效年利率，识破用「名义利率」包装的陷阱<br><i>Compute the effective annual rate.</i></li>
<li>给年金、永续年金、增长年金定价，并反推隐含利率<br><i>Value annuities and solve for an implied rate.</i></li>
</ol>`,
      checks: ["U01-CP-01"]
    },
    {
      id: "U01-L02", title: "利率是「时间的汇率」", minutes: 5,
      html: `
<p>100 美元和 700 人民币哪个多？得先换成同一种货币才能比。</p>
<p>同理，<b>今天的 1 元和一年后的 1 元是两种不同的「货币」</b>，利率就是两者之间的汇率。</p>
<p>用程序员的话说：<b>不同时点的金额是不同类型，不能直接相加。</b>把 30 年里的 30 笔钱加起来得到「20.4 亿」，这是一个<b>类型错误</b>：它只是营销口径的数字，不是价值。</p>
<div class="def"><b>Time value of money (TVM)</b> — A unit of money available today is worth more than the same nominal amount received later, because today's money can be invested to earn a return in the meantime.<br><span>货币时间价值：今天的钱可以拿去投资生息，所以比未来同样面额的钱更值钱。</span></div>
<p>要比较不同时点的钱，先把它们换算到同一个时点。换算有两个方向：</p>
<ul>
<li>往未来换算，叫<b>复利（compounding）</b></li>
<li>往现在换算，叫<b>折现（discounting）</b></li>
</ul>`,
      checks: ["U01-CP-02"]
    },
    {
      id: "U01-L03", title: "拆开利率 r", minutes: 6,
      html: `
<p>国债利率为什么比你朋友向你借钱时承诺的利率低？因为利率是一层一层叠出来的：</p>
<table>
<tr><th>组成部分</th><th>补偿的是什么</th></tr>
<tr><td>实际无风险利率<br><i>real risk-free rate</i></td><td>纯粹推迟消费的耐心</td></tr>
<tr><td>通胀溢价<br><i>inflation premium</i></td><td>等待期间钱会贬值</td></tr>
<tr><td>违约风险溢价<br><i>default risk premium</i></td><td>对方可能还不上</td></tr>
<tr><td>流动性溢价<br><i>liquidity premium</i></td><td>想卖的时候卖不掉，或者只能折价卖</td></tr>
<tr><td>期限溢价<br><i>maturity premium</i></td><td>期限越长，价格对利率越敏感</td></tr>
</table>
<p>前两项加起来，大约就是<b>名义无风险利率</b>。精确的写法是费雪关系（Fisher relation）：</p>
<div class="formula">(1 + 名义利率) = (1 + 实际利率) × (1 + 通胀率)</div>
<p class="tip">🔍 线索：彩票的年金部分，实际上是彩票机构买美国国债来支付的。所以它对应的折现率，应该接近<b>当时的美国长期国债利率</b>。第 8 节会用到这条线索。</p>`,
      checks: ["U01-CP-03"]
    },
    {
      id: "U01-L04", title: "复利与 72 法则", minutes: 5,
      html: `
<div class="formula">FV = PV × (1 + r)<sup>n</sup></div>
<p>网上流传过一个「每天进步 1%」的鸡汤公式：1.01<sup>365</sup> ≈ 37.8，而 0.99<sup>365</sup> ≈ 0.026。抛开鸡汤，它展示的是指数增长的不对称：每天只差 1%，一年下来的结果相差近 1500 倍。</p>
<p><b>72 法则（Rule of 72）</b>：心算翻倍所需的时间。</p>
<div class="formula">翻倍年数 ≈ 72 ÷ 年利率（按百分数代入）</div>
<ul>
<li>年化 6%：大约 12 年翻倍</li>
<li>通胀 3%：购买力大约 24 年减半</li>
</ul>
<p><b>连续复利</b>：让一年内的复利次数 m → ∞，就得到 FV = PV·e<sup>rn</sup>。微积分里的 <i>e</i>，最早就是从这个复利问题里冒出来的。</p>`,
      checks: ["U01-CP-04"]
    },
    {
      id: "U01-L05", title: "名义年利率 vs 有效年利率", minutes: 6,
      html: `
<div class="def"><b>Stated annual rate</b> — A quoted yearly rate that ignores intra-year compounding.<br><b>Effective annual rate (EAR)</b> — The rate actually earned or paid over a year once compounding is included.<br><span>名义年利率不考虑一年内的复利；有效年利率把复利算进去了。</span></div>
<div class="formula">EAR = (1 + r<sub>s</sub>/m)<sup>m</sup> − 1　（m = 每年复利次数）</div>
<p>例：名义 6.4% 的房贷按月计息，有效年利率是 6.59%。</p>
<h4>🪤 生活陷阱：信用卡分期</h4>
<p>12,000 元分 12 期，宣传「每期手续费仅 0.6%」，看上去年化只有 7.2%。</p>
<p>但手续费每期都按<b>最初的 12,000 元</b>收，而你欠的本金每个月都在减少。按真实现金流倒推：</p>
<ul>
<li>月利率 ≈ 1.09%</li>
<li>名义年化 ≈ 13.0%</li>
<li><b>有效年化 ≈ 13.8%</b></li>
</ul>
<p class="tip">课后题会让你亲手验证这个数字。</p>`,
      checks: ["U01-CP-05"]
    },
    {
      id: "U01-L06", title: "现值与折现", minutes: 5,
      html: `
<div class="formula">PV = FV ÷ (1 + r)<sup>n</sup></div>
<div class="formula">一串现金流的现值 = Σ CF<sub>t</sub> ÷ (1 + r)<sup>t</sup></div>
<p>写成代码，就是一行 reduce：</p>
<pre>pv = sum(cf / (1 + r) ** t
         for t, cf in enumerate(cashflows))</pre>
<div class="def"><b>Discount rate</b> — The rate used to convert future cash flows into present value; it reflects the opportunity cost and risk of waiting for that cash.<br><span>折现率：把未来现金流换算成现值时用的利率，反映等待的机会成本和风险。</span></div>
<p class="warn">⚠️ 折现率不是一个客观的常数。它是<b>你的机会成本</b>：如果不做这件事，同样风险下这笔钱还能赚多少。所以同一笔现金流，对不同的人可以有不同的价值。</p>`,
      checks: ["U01-CP-06"]
    },
    {
      id: "U01-L07", title: "年金家族", minutes: 6,
      html: `
<p>年金公式本质上都是等比数列求和，推导一次就够了。下表中，每期支付 A、利率 r、共 n 期：</p>
<table>
<tr><th>类型</th><th>现值</th></tr>
<tr><td>普通年金<br><i>ordinary annuity</i><br>每期<b>期末</b>支付（例如房贷月供）</td><td>A × [1 − (1+r)<sup>−n</sup>] ÷ r</td></tr>
<tr><td>期初年金<br><i>annuity due</i><br>每期<b>期初</b>支付（例如房租）</td><td>普通年金现值 × (1 + r)</td></tr>
<tr><td>永续年金<br><i>perpetuity</i></td><td>A ÷ r</td></tr>
<tr><td>增长年金<br><i>growing annuity</i><br>每期增长 g</td><td>A ÷ (r − g) × [1 − ((1+g)/(1+r))<sup>n</sup>]</td></tr>
</table>
<p class="tip">💡 增长<b>永续</b>年金的现值是 A ÷ (r − g)，这就是以后给股票估值要用的戈登增长模型（U27）。这里先认识一下，到时候不再重复推导。</p>`,
      checks: ["U01-CP-07"]
    },
    {
      id: "U01-L08", title: "案例解剖：彩票隐含利率", minutes: 7,
      html: `
<p><b>第一步：反推每笔金额。</b>30 笔，每笔增长 5%，合计 20.4 亿，可以解出第一笔 A ≈ <b>3,070 万美元</b>。</p>
<p><b>第二步：用不同的折现率算年金现值。</b>这是一个「增长型期初年金」：</p>
<table>
<tr><th>折现率</th><th>年金现值（亿美元）</th></tr>
<tr><td>3%</td><td>12.34</td></tr>
<tr><td>4%</td><td>10.62</td></tr>
<tr><td><b>4.43%</b></td><td><b>9.976</b></td></tr>
<tr><td>5%</td><td>9.21</td></tr>
<tr><td>6%</td><td>8.06</td></tr>
<tr><td>8%</td><td>6.31</td></tr>
</table>
<p><b>第三步：反推隐含利率。</b>找到让年金现值正好等于 9.976 亿的折现率：<b>r ≈ 4.43%</b>。这和当时美国 30 年期国债利率（4% 出头）基本一致，第 3 节的线索对上了。</p>
<h4>两个选项的真正含义</h4>
<ul>
<li><b>选年金</b>：相当于以约 4.4% 的年化利率，把 9.976 亿借给彩票机构 30 年。这几乎就是一张信用极高、每年递增 5% 的 30 年期债券。</li>
<li><b>选一次性</b>：相当于赌自己能长期跑赢 4.4%。</li>
</ul>
<p>两个选项的<b>现值相等</b>。真正决定选哪个的，是下面这几点：</p>
<ul>
<li>机会成本：你能否稳定跑赢 4.4%？</li>
<li>通胀：未来通胀会侵蚀名义收益</li>
<li>税：今天和未来的税率可能不同</li>
<li>行为：年金是一种「承诺机制」（commitment device），能防止一夜暴富后挥霍光</li>
</ul>
<p class="tip">🧠 比较现金流时，先统一时点，再比大小。「累计领取 X 万」「总奖金 X 亿」，几乎都是把不同时点的钱直接相加。</p>`,
      checks: ["U01-CP-08"]
    },
    {
      id: "U01-L09", title: "第二案例：要不要提前还房贷", minutes: 6,
      html: `
<p>2023 年初，国内出现了一波<b>提前还贷潮</b>，有媒体形容预约还款「比抢春运火车票还难」。</p>
<p>一个被报道过的例子：一位购房者 2021 年 10 月在昆山买房，贷款 120 万、30 年，利率 6.4%（LPR + 175 个基点）。一年多后，当地首套房贷利率降到了 4.1%。</p>
<table>
<tr><th></th><th>6.4%</th><th>4.1%</th></tr>
<tr><td>月供</td><td>7,506 元</td><td>5,798 元</td></tr>
<tr><td>30 年总利息</td><td>150.2 万</td><td>88.7 万</td></tr>
</table>
<p>算下来，每月多付约 1,708 元，30 年总利息多出约 <b>61.5 万</b>。</p>
<h4>决策框架（思考方法，不是建议）</h4>
<ul>
<li><b>提前还贷，等于获得一笔收益率等于房贷利率的无风险投资。</b>如果同等风险的去处（存款、国债）收益明显更低，数学上还贷更划算。</li>
<li>但还要考虑：
<ul>
<li><b>流动性</b>：钱还进去就拿不出来了，应急资金要先留够</li>
<li><b>个税扣除</b>：首套房贷利息可以抵个税，相当于降低了实际利率</li>
<li><b>政策变化</b>：2023 年 9 月起存量首套房贷利率下调，很多人的计算结果因此改变</li>
</ul>
</li>
</ul>
<p class="tip">房贷和彩票其实是<b>同一个问题</b>：拿一个利率，和你的机会成本作比较。</p>`,
      checks: ["U01-CP-09"]
    },
    {
      id: "U01-L10", title: "投资应用与常见误区", minutes: 5,
      html: `
<h4>这一课在投资里管什么</h4>
<ol>
<li><b>一切资产估值，都是未来现金流的折现。</b>股票（U27、U40）、债券（U28）、房地产（U50）都用同一个框架，区别只在于现金流怎么预测、折现率怎么定。</li>
<li><b>利率上升，越远的现金流受伤越重。</b>折现率从 3% 升到 4% 时：
<ul>
<li>1 年后的钱，现值约 −1%</li>
<li>10 年后的钱，约 −9%</li>
<li>30 年后的钱，约 <b>−25%</b></li>
</ul>
这就是 2022 年加息时，成长股和长期债券跌得最惨的原因。U29 会把这种敏感度正式叫作<b>久期</b>。</li>
<li><b>生活中到处是隐藏的利率</b>：分期付款、消费贷、年金险。销售给你看的是「累计」数字，你要倒推出有效年利率。</li>
</ol>
<h4>常见误区</h4>
<table>
<tr><th>❌ 误区</th><th>✅ 正解</th></tr>
<tr><td>不同年份的钱直接相加</td><td>先折算到同一时点</td></tr>
<tr><td>月利率 × 12 就是真实年化</td><td>那是名义年化，要用 EAR</td></tr>
<tr><td>期初还是期末支付无所谓</td><td>相差一期复利</td></tr>
<tr><td>折现率有标准答案</td><td>折现率是你的机会成本</td></tr>
<tr><td>收益率越高越好</td><td>高收益一定在补偿某种风险</td></tr>
</table>
<p class="tip">🎯 回到开场：现在你会怎么选？理由和一开始一样吗？</p>`,
      checks: ["U01-CP-10"]
    }
  ],

  cases: {
    "U01-CASE-A": `<b>案例：某地体彩大奖（虚构）</b><br>中奖者有两种领法：① 一次性领取 500 万元；② 共 20 年，每年<b>年初</b>领 40 万元（合计 800 万元）。不考虑税。`
  },

  questions: [
    // ---- 随堂检查 ----
    { id: "U01-CP-01", type: "mc", check: true, kp: "QM-1", diff: 1,
      stem: "强力球的「20.4 亿美元」是怎么得来的？",
      options: ["9.976 亿美元按复利增长 30 年后的终值", "30 笔分布在 30 年里的付款直接相加", "按当时国债利率折现后的现值"],
      answer: 1, explain: "20.4 亿只是 30 笔付款的名义加总，没有考虑时间价值，所以它既不是终值也不是现值。" },
    { id: "U01-CP-02", type: "mc", check: true, kp: "QM-1", diff: 1,
      stem: "把一年后的 100 元换算成今天的价值，这个过程叫：",
      options: ["复利", "折现", "摊销"], answer: 1, explain: "从未来换算到现在叫折现（discounting），从现在换算到未来叫复利（compounding）。" },
    { id: "U01-CP-03", type: "mc", check: true, kp: "QM-1", diff: 1,
      stem: "朋友找你借钱给的利率，通常比国债利率高。主要多出来的是哪一项？",
      options: ["违约风险溢价", "实际无风险利率", "通胀溢价"], answer: 0, explain: "实际无风险利率和通胀溢价对所有借款人都一样；多出来的主要是对「他可能还不上」的补偿。" },
    { id: "U01-CP-04", type: "mc", check: true, kp: "QM-1", diff: 1,
      stem: "按 72 法则，年化 9% 大约多少年翻倍？",
      options: ["6 年", "8 年", "12 年"], answer: 1, explain: "72 ÷ 9 = 8 年。" },
    { id: "U01-CP-05", type: "mc", check: true, kp: "QM-1", diff: 1,
      stem: "名义年利率相同时，下面哪种复利方式的有效年利率最高？",
      options: ["按年复利", "按季复利", "按月复利"], answer: 2, explain: "一年内复利次数越多，EAR 越高。" },
    { id: "U01-CP-06", type: "mc", check: true, kp: "QM-1", diff: 1,
      stem: "同一笔未来现金流，为什么对不同的人可以有不同的现值？",
      options: ["因为大家用的计算公式不同", "因为每个人的机会成本（折现率）不同", "因为现金流本身会变"], answer: 1, explain: "折现率反映的是你自己的替代选择，所以因人而异。" },
    { id: "U01-CP-07", type: "mc", check: true, kp: "QM-1", diff: 1,
      stem: "每月交房租（月初付）属于哪种年金？",
      options: ["普通年金", "期初年金", "永续年金"], answer: 1, explain: "在每期期初支付，所以是期初年金（annuity due）。" },
    { id: "U01-CP-08", type: "mc", check: true, kp: "QM-1", diff: 2,
      stem: "强力球年金的隐含利率约 4.43%。如果你确信自己能长期稳定获得 7% 的年化收益，从纯数学角度应选：",
      options: ["一次性领取", "年金", "两者没有区别"], answer: 0, explain: "用 7% 折现时，年金现值低于 9.976 亿，所以一次性领取更有利。" },
    { id: "U01-CP-09", type: "mc", check: true, kp: "QM-1", diff: 1,
      stem: "提前还掉一笔利率 4% 的房贷，从收益角度看相当于：",
      options: ["获得 4% 的无风险收益", "获得 4% 的风险收益", "没有收益，只是少了负债"], answer: 0, explain: "省下的利息是确定的，相当于一笔收益率等于房贷利率的无风险投资。" },
    { id: "U01-CP-10", type: "mc", check: true, kp: "QM-1", diff: 1,
      stem: "折现率从 3% 升到 4%，下面哪笔现金流的现值降幅最大？",
      options: ["1 年后收到的 100 万", "10 年后收到的 100 万", "30 年后收到的 100 万"], answer: 2, explain: "现金流越远，对折现率越敏感：30 年后的降幅约 25%，1 年后的只有约 1%。" },

    // ---- 单元练习：单选 ----
    { id: "U01-MC-01", lesson: "U01-L05", type: "mc", kp: "QM-1", diff: 1,
      stem: "下面哪种存款的有效年利率最高？",
      options: ["名义年利率 6.0%，按月复利", "6.1%，按年复利", "两者相同"], answer: 0,
      explain: "6% 按月复利：EAR = (1 + 0.005)<sup>12</sup> − 1 ≈ 6.17%，比 6.1% 高。B 只看名义数字、忽略了复利频率；C 误以为名义利率接近就等于实际接近。" },
    { id: "U01-MC-02", lesson: "U01-L09", type: "mc", kp: "QM-1", diff: 2,
      stem: "信用卡账单 12,000 元分 12 期，每期还本金 1,000 元，另收手续费 72 元（= 12,000 × 0.6%）。实际的有效年利率最接近：",
      options: ["7.2%", "13.0%", "13.8%"], answer: 2,
      explain: "现金流：今天 +12,000，之后每月 −1,072，共 12 期。解得月利率 ≈ 1.086%，EAR = 1.01086<sup>12</sup> − 1 ≈ 13.8%。A 是营销口径（0.6% × 12），忽略了本金在递减；B 是名义年化，忽略了复利。" },
    { id: "U01-MC-03", lesson: "U01-L04", type: "mc", kp: "QM-1", diff: 1,
      stem: "按 72 法则，年化 8% 的投资大约多少年翻倍？",
      options: ["6 年", "9 年", "12 年"], answer: 1, explain: "72 ÷ 8 = 9。精确值是 ln2 ÷ ln1.08 ≈ 9.01 年。6 年对应约 12%，12 年对应约 6%。" },
    { id: "U01-MC-04", lesson: "U01-L07", type: "mc", kp: "QM-1", diff: 1,
      stem: "每期支付额、利率、期数都相同时，期初年金的现值等于：",
      options: ["普通年金现值 × (1 + r)", "普通年金现值 ÷ (1 + r)", "普通年金现值"], answer: 0,
      explain: "期初年金的每笔钱都早一期到账，所以每笔都少折现一期，整体等于普通年金现值乘以 (1 + r)。除法会把收款推迟一期，直接照搬原值则忽略了时间差。" },
    { id: "U01-MC-05", lesson: "U01-L03", type: "mc", kp: "QM-1", diff: 2,
      stem: "同一发行人、同一期限的两只债券，一只交投清淡，另一只交易活跃。清淡的那只收益率更高，主要是因为：",
      options: ["违约风险溢价", "流动性溢价", "期限溢价"], answer: 1,
      explain: "发行人相同，违约风险就相同；期限相同，期限溢价也相同。差异来自「想卖时可能卖不掉、只能折价卖」，也就是流动性溢价。" },
    { id: "U01-MC-06", lesson: "U01-L07", type: "mc", kp: "QM-1", diff: 2,
      stem: "某优先股每年年末支付 5 元股息，永续支付。要求回报率 8% 时，它的价值是：",
      options: ["40.0 元", "67.5 元", "62.5 元"], answer: 2,
      explain: "永续年金现值 = 5 ÷ 0.08 = 62.5。67.5 是把它误当成期初支付（62.5 × 1.08）；40 是用 5 × 8 算的，属于概念错误。" },
    { id: "U01-MC-07", lesson: "U01-L03", type: "mc", kp: "QM-1", diff: 2,
      stem: "名义利率 5%，通胀率 3%。用费雪关系<b>精确</b>计算，实际利率是：",
      options: ["1.94%", "2.00%", "8.15%"], answer: 0,
      explain: "1.05 ÷ 1.03 − 1 ≈ 1.94%。2% 是近似值（5% − 3%）；8.15% 是把两者乘到一起了，方向错误。" },
    { id: "U01-MC-08", lesson: "U01-L06", type: "mc", kp: "QM-1", diff: 2,
      stem: "【读代码】下面代码的输出最接近：<pre>cfs = [100, 100]\nr = 0.1\nprint(sum(cf / (1 + r) ** t\n          for t, cf in enumerate(cfs)))</pre>",
      options: ["181.82", "190.91", "200.00"], answer: 1,
      explain: "enumerate 从 t = 0 开始：第一笔是今天的钱，不折现，得 100；第二笔折现一期，得 90.91。合计 190.91。181.82 把两笔钱都折现了一期，200 则完全没有折现。" },
    { id: "U01-MC-09", lesson: "U01-L05", type: "mc", kp: "QM-1", diff: 2,
      stem: "一笔贷款宣传「月利率 1%」。下面哪个说法正确？",
      options: ["有效年利率是 12%", "名义年利率约 12.68%", "有效年利率约 12.68%"], answer: 2,
      explain: "名义年利率 = 1% × 12 = 12%；有效年利率 = 1.01<sup>12</sup> − 1 ≈ 12.68%。" },
    { id: "U01-MC-10", lesson: "U01-L08", type: "mc", kp: "QM-1", diff: 3,
      stem: "强力球开奖时，假设长期国债利率突然从 4.4% 升到 6%，一次性领取金额仍是 9.976 亿美元。按市场利率折现，理性的中奖者应该：",
      options: ["更倾向于一次性领取", "更倾向于选年金", "两者无差别"], answer: 0,
      explain: "用 6% 折现时，年金现值约 8.06 亿，低于 9.976 亿，所以一次性领取更有利。利率越高，远期现金流越不值钱。" },

    // ---- 案例组题 ----
    { id: "U01-CS-01", lesson: "U01-L07", type: "mc", caseId: "U01-CASE-A", kp: "QM-1", diff: 1,
      stem: "领法 ② 属于哪种现金流？", options: ["普通年金", "增长年金", "期初年金"], answer: 2,
      explain: "每年年初领取，金额不变，所以是期初年金。普通年金在期末付，增长年金的金额会变。" },
    { id: "U01-CS-02", lesson: "U01-L07", type: "mc", caseId: "U01-CASE-A", kp: "QM-1", diff: 2,
      stem: "折现率 5% 时，领法 ② 的现值约为：", options: ["523.4 万元", "498.5 万元", "800.0 万元"], answer: 0,
      explain: "40 × [1 − 1.05<sup>−20</sup>] ÷ 0.05 × 1.05 ≈ 523.4 万。498.5 万是漏乘了 (1 + r)，当成了普通年金；800 万是直接相加的「类型错误」。" },
    { id: "U01-CS-03", lesson: "U01-L08", type: "mc", caseId: "U01-CASE-A", kp: "QM-1", diff: 3,
      stem: "让两种领法现值相等的隐含利率约为：", options: ["4.0%", "5.6%", "8.0%"], answer: 1,
      explain: "解方程 40 × 期初年金系数(r, 20) = 500，得 r ≈ 5.6%。也就是说，如果你的机会成本低于 5.6%，选年金更划算。" },

    // ---- 计算题 ----
    { id: "U01-NUM-01", lesson: "U01-L09", type: "num", kp: "QM-1", diff: 2,
      stem: "贷款 120 万元，30 年，年利率 4.1%，按月等额本息还款。月供是多少元？（保留整数）",
      answer: 5798.38, tol: 1, unit: "元",
      explain: "月利率 i = 0.041 ÷ 12，n = 360。PMT = 1,200,000 × i ÷ [1 − (1 + i)<sup>−360</sup>] ≈ 5,798 元。" },
    { id: "U01-NUM-02", lesson: "U01-L05", type: "num", kp: "QM-1", diff: 2,
      stem: "名义年利率 6.4%，按月复利。有效年利率是多少？（单位 %，保留两位小数）",
      answer: 6.591, tol: 0.01, unit: "%",
      explain: "(1 + 0.064 ÷ 12)<sup>12</sup> − 1 ≈ 6.59%。" },

    // ---- 开放题 ----
    { id: "U01-OPEN-01", lesson: "U01-L10", type: "open", kp: "QM-1", diff: 3,
      stem: "<b>年金险体检</b>（产品为虚构）：宣传语是「每年交 10 万，交 10 年；第 11 年起每年领 4 万，领 40 年，累计领取 160 万，是本金的 1.6 倍！」<br>① 它的真实年化收益率大约是多少？② 应该拿什么来跟它比较？③ 还需要了解哪些条款？",
      reference: "① 现金流是：第 0–9 年每年 −10 万，第 10–49 年每年 +4 万。解出隐含利率约 <b>2.0%</b>（周末代码实验里可以用 <code>solve_rate</code> 验证）。「1.6 倍」犯的正是本课说的类型错误：把 50 年里的钱直接相加。<br>② 跟同期限的无风险利率（长期国债）比。两者的差额，就是你为保障功能、资金锁定和销售费用付出的代价。<br>③ 身故怎么处理、退保损失、能否领到终身、有没有分红及是否保证。" }
  ],

  terms: [
    { id: "T-TVM", lesson: "U01-L02", en: "time value of money (TVM)", zh: "货币时间价值", def_en: "Money today is worth more than the same amount later, because it can earn a return in the meantime.", def_zh: "今天的钱可以投资生息，所以比未来同额的钱更值钱。", ex: "The jackpot headline ignores the time value of money." },
    { id: "T-COMPOUNDING", lesson: "U01-L02", en: "compounding", zh: "复利", def_en: "Earning return on previously earned return.", def_zh: "利息本身也继续生息。", confuse: "simple interest（单利）", ex: "Compounding turns small rate gaps into big wealth gaps." },
    { id: "T-DISCOUNTING", lesson: "U01-L02", en: "discounting", zh: "折现", def_en: "Converting future amounts into present value.", def_zh: "把未来的金额换算成今天的价值。", confuse: "discount（商品打折）", ex: "Discounting lets us compare payments due on different dates." },
    { id: "T-INTEREST-RATE", lesson: "U01-L03", en: "interest rate", zh: "利率", def_en: "The price of exchanging money across time.", def_zh: "在不同时点之间交换资金的价格。", confuse: "discount rate", ex: "The loan has a fixed interest rate for five years." },
    { id: "T-REAL-RF", lesson: "U01-L03", en: "real risk-free rate", zh: "实际无风险利率", def_en: "The pure time-preference rate, with no inflation and no risk.", def_zh: "不含通胀和风险的纯时间价格。", confuse: "nominal risk-free rate（名义无风险利率）", ex: "We used a real risk-free rate to value inflation-adjusted payments." },
    { id: "T-INFL-PREM", lesson: "U01-L03", en: "inflation premium", zh: "通胀溢价", def_en: "Extra return demanded for the expected loss of purchasing power.", def_zh: "为补偿预期的购买力损失而多要求的回报。", ex: "The inflation premium rose as expected inflation increased." },
    { id: "T-DEFAULT-PREM", lesson: "U01-L03", en: "default risk premium", zh: "违约风险溢价", def_en: "Extra return for the chance the borrower fails to pay.", def_zh: "为补偿借款人可能违约而多要求的回报。", confuse: "credit spread（信用利差）", ex: "The lender added a default risk premium to the quoted rate." },
    { id: "T-LIQ-PREM", lesson: "U01-L03", en: "liquidity premium", zh: "流动性溢价", def_en: "Extra return for the difficulty of selling quickly at fair value.", def_zh: "为补偿难以按公允价格快速卖出而多要求的回报。", ex: "Investors demanded a liquidity premium for the thinly traded bond." },
    { id: "T-MAT-PREM", lesson: "U01-L03", en: "maturity premium", zh: "期限溢价", def_en: "Extra return for longer-dated debt that is more sensitive to rate changes.", def_zh: "期限越长、价格对利率越敏感，因此多要求的回报。", ex: "The analyst estimated a maturity premium for the longer loan." },
    { id: "T-FV", lesson: "U01-L04", en: "future value (FV)", zh: "终值", def_en: "The value of a sum at a later date after compounding.", def_zh: "一笔钱复利到未来某个时点的价值。", ex: "What is the future value of this deposit after five years?" },
    { id: "T-CONT-COMP", lesson: "U01-L04", en: "continuous compounding", zh: "连续复利", def_en: "Compounding infinitely often; the growth factor is e^(rt).", def_zh: "复利次数趋于无穷，增长因子为 e 的 rt 次方。", ex: "The model assumes continuous compounding." },
    { id: "T-STATED-RATE", lesson: "U01-L05", en: "stated annual rate", zh: "名义年利率", def_en: "A quoted yearly rate that ignores intra-year compounding.", def_zh: "报价用的年利率，不考虑一年内的复利。", confuse: "EAR", ex: "The stated annual rate excludes the effect of monthly compounding." },
    { id: "T-EAR", lesson: "U01-L05", en: "effective annual rate (EAR)", zh: "有效年利率", def_en: "The yearly rate including the effect of compounding.", def_zh: "把复利算进去之后的真实年利率。", formula: "EAR = (1 + r/m)^m − 1", confuse: "stated annual rate", ex: "Compare the two loans using their effective annual rates." },
    { id: "T-PV", lesson: "U01-L06", en: "present value (PV)", zh: "现值", def_en: "Today's value of a future cash flow after discounting.", def_zh: "未来现金流折现到今天的价值。", confuse: "face value（面值）", ex: "The present value of the next ten payments is shown below." },
    { id: "T-DISCOUNT-RATE", lesson: "U01-L06", en: "discount rate", zh: "折现率", def_en: "The rate used to bring future cash flows to the present.", def_zh: "把未来现金流换算成现值时使用的利率。", confuse: "interest rate", ex: "A higher discount rate reduces the value of future receipts." },
    { id: "T-OPP-COST", lesson: "U01-L06", en: "opportunity cost", zh: "机会成本", def_en: "The return given up on the best alternative use of the funds.", def_zh: "放弃的最佳替代用途所能带来的回报。", confuse: "sunk cost（沉没成本）", ex: "The interest I could have earned is an opportunity cost." },
    { id: "T-ORD-ANNUITY", lesson: "U01-L07", en: "ordinary annuity", zh: "普通年金", def_en: "Equal payments at the end of each period.", def_zh: "每期期末等额支付。", confuse: "annuity due", ex: "Equal payments at each month-end form an ordinary annuity." },
    { id: "T-ANNUITY-DUE", lesson: "U01-L07", en: "annuity due", zh: "期初年金", def_en: "Equal payments at the start of each period.", def_zh: "每期期初等额支付。", confuse: "ordinary annuity", ex: "Rent paid at the start of each month is an annuity due." },
    { id: "T-PERPETUITY", lesson: "U01-L07", en: "perpetuity", zh: "永续年金", def_en: "Equal payments that continue forever.", def_zh: "永远持续的等额支付。", formula: "PV = A / r", ex: "We modeled the constant annual payment as a perpetuity." },
    { id: "T-GROWING-ANNUITY", lesson: "U01-L07", en: "growing annuity", zh: "增长年金", def_en: "Payments that grow at a constant rate for a set number of periods.", def_zh: "按固定增长率增长、持续一定期数的支付。", confuse: "growing perpetuity（增长永续年金）", ex: "The lease payments rise by 2% a year, forming a growing annuity." },
    { id: "T-AMORTIZING", lesson: "U01-L09", en: "amortizing loan", zh: "分期摊还贷款（等额本息）", def_en: "A loan repaid by level payments covering both interest and principal.", def_zh: "每期还款额相同，同时偿还利息和本金的贷款。", confuse: "equal-principal loan（等额本金）", ex: "Each payment on the amortizing loan reduces the outstanding balance." },
    { id: "T-PREPAYMENT", lesson: "U01-L09", en: "prepayment", zh: "提前还款", def_en: "Repaying loan principal ahead of schedule.", def_zh: "在约定时间之前偿还贷款本金。", ex: "Check the contract for a prepayment fee." }
  ],

  cards: [
    { id: "C-U01-1", lesson: "U01-L02", front: "为什么不能把不同年份的钱直接相加？", back: "不同时点的钱是不同的「类型」，要先用利率折算到同一个时点才能比较或相加。" },
    { id: "C-U01-2", lesson: "U01-L03", front: "利率由哪 5 部分组成？", back: "实际无风险利率 + 通胀溢价 + 违约风险溢价 + 流动性溢价 + 期限溢价。" },
    { id: "C-U01-3", lesson: "U01-L03", front: "费雪关系（精确式）", back: "(1 + 名义利率) = (1 + 实际利率) × (1 + 通胀率)" },
    { id: "C-U01-4", lesson: "U01-L04", front: "72 法则", back: "翻倍年数 ≈ 72 ÷ 年利率（按百分数代入）" },
    { id: "C-U01-5", lesson: "U01-L05", front: "EAR 公式", back: "EAR = (1 + r<sub>s</sub>/m)<sup>m</sup> − 1，m 是每年复利次数" },
    { id: "C-U01-6", lesson: "U01-L06", front: "折现率的本质是什么？", back: "你的机会成本：同等风险下，这笔钱放在别处能赚的回报。所以因人而异。" },
    { id: "C-U01-7", lesson: "U01-L07", front: "期初年金和普通年金的关系", back: "期初年金现值 = 普通年金现值 × (1 + r)" },
    { id: "C-U01-8", lesson: "U01-L07", front: "永续年金和增长永续年金的现值", back: "A ÷ r；A ÷ (r − g)，要求 r > g" },
    { id: "C-U01-9", lesson: "U01-L08", front: "强力球年金的隐含利率约多少？说明什么？", back: "约 4.43%，接近当时的美国长期国债利率。两种领法现值相等，「20.4 亿」只是名义加总。" },
    { id: "C-U01-10", lesson: "U01-L10", front: "利率上升时，哪种现金流受伤最重？", back: "越远期的现金流越重：3%→4% 时，30 年后的现金流现值约 −25%，1 年后的只有约 −1%。" }
  ],

  summary: `
<h4>一页纸总结 · U01 货币时间价值</h4>
<p><b>一句话：</b>先统一时点，再比较大小。</p>
<ul>
<li><b>利率</b>：可以看成「时间的汇率」，由实际无风险利率、通胀溢价、违约风险溢价、流动性溢价、期限溢价组成</li>
<li>FV = PV(1+r)<sup>n</sup>；PV = FV/(1+r)<sup>n</sup>；72 法则：翻倍年数 ≈ 72/r</li>
<li>EAR = (1 + r<sub>s</sub>/m)<sup>m</sup> − 1。「月利率 × 12」只是名义年化</li>
<li><b>年金现值</b>：
<ul>
<li>普通年金：A[1−(1+r)<sup>−n</sup>]/r</li>
<li>期初年金：普通年金 × (1+r)</li>
<li>永续年金：A/r</li>
<li>增长永续年金：A/(r−g)</li>
</ul>
</li>
<li><b>折现率 = 机会成本</b>，不存在客观常数</li>
<li><b>两个案例</b>：
<ul>
<li>强力球：隐含利率 4.43%，约等于国债利率，两种领法现值相等</li>
<li>提前还贷：等于获得房贷利率的无风险收益，但要考虑流动性、个税扣除和政策</li>
</ul>
</li>
<li><b>投资含义</b>：一切估值都是折现；利率上升时，远期现金流受伤最重（久期，见 U29）</li>
</ul>
<p><b>常见陷阱：</b>「累计领取 X 万」、信用卡分期的「手续费率」、期初和期末支付搞混。</p>`,

  weekend: {
    minutes: 90,
    html: `
<p><b>周末代码实验（在电脑上完成）</b>：在 <code>C:\\财经APP\\finkit</code> 里实现 <code>finkit/tvm.py</code>，跑通 <code>python -m pytest tests/test_u01_tvm.py</code>。</p>
<ol>
<li>实现以下函数：
<ul>
<li><code>fv</code> / <code>pv</code> / <code>pv_cashflows</code></li>
<li><code>pmt</code></li>
<li><code>pv_growing_annuity</code></li>
<li><code>ear</code></li>
<li><code>solve_rate</code>（用二分法；选做：改用牛顿法，比较两者的迭代次数）</li>
</ul>
</li>
<li>用 <code>solve_rate</code> 验证三个数字：
<ul>
<li>信用卡分期的 13.8%</li>
<li>年金险的 2.0%</li>
<li>强力球的 4.43%</li>
</ul>
</li>
<li><b>Agent 拓展</b>：
<ul>
<li>把 <code>solve_rate</code> 写成 JSON Schema 工具（模板见 <code>finkit/agent_tools.py</code>），接到你常用的 Agent 框架上。</li>
<li>然后用自然语言问它分期的真实利率。</li>
<li>重点观察：它能不能把一段文字<b>正确翻译成现金流数组</b>？这正是这个工具的价值所在。</li>
</ul>
</li>
</ol>
<p class="tip">设计原则：LLM 负责理解问题、选择方法，确定性代码负责计算。</p>`
  },

  sources: [
    ["Powerball 官方公告：$2.04 Billion Jackpot（2022-11）", "https://www.powerball.com/ticket-california-wins-world-record-204-billion-powerball-jackpot"],
    ["中新网：存量房贷利率加点部分能否下调？（2023-02）", "https://www.chinanews.com.cn/cj/2023/02-06/9948009.shtml"],
    ["中新网：提前还贷为何「井喷」？（2023-02）", "https://www.chinanews.com.cn/cj/2023/02-07/9948830.shtml"],
    ["第一财经：存量首套房贷利率下调（2023-09）", "https://www.yicai.com/news/101865548.html"]
  ],
  refs: "参考书 [1]《投资学精要》中关于利率决定因素与复利的内容"
};
// GENERATED VOCABULARY
;{
const words={
 "T-TVM": [
  "/ˈtaɪm ˈvælju əv ˈmʌni/",
  "比较不同日期的收款，要先把它们移到同一天。若年回报率为 5%，今天的 100 元和一年后确定收到的 105 元等值。不能直接用两张支票的面额判断哪张更值钱。"
 ],
 "T-COMPOUNDING": [
  "/kəmˈpaʊndɪŋ/",
  "上一期产生的利息也加入下一期的计息本金。100 元按年利率 10% 连存两年，第二年利息为 11 元，到期共 121 元。若每年取走利息且不再投资，合计只有 120 元。"
 ],
 "T-DISCOUNTING": [
  "/ˈdɪskaʊntɪŋ/",
  "把未来现金流按要求回报率换成估值日的等值金额。两年后收 121 元，按每年 10% 折现，今天值 100 元。多笔收款要按各自的期限分别折算。"
 ],
 "T-INTEREST-RATE": [
  "/ˈɪntɹəst ˈɹeɪt/",
  "每一单位本金在约定期间内的资金价格。借 1 万元一年付息 400 元，若期末才还本且无其他费用，年利率为 4%。比较报价前要统一期间和计息频率。"
 ],
 "T-REAL-RF": [
  "/ˈɹil ɹɪsk fɹi ˈɹeɪt/",
  "剔除通胀影响、假定没有违约风险时，推迟消费所获得的购买力补偿。名义无风险利率 5%、预期通胀 3% 时，事前实际利率约为 1.94%。事后结果还取决于真实通胀。"
 ],
 "T-INFL-PREM": [
  "/ˌɪnˈfleɪʃən ˈpɹimiəm/",
  "出借人预计还款时货币购买力下降，因而在名义利率中要求的补偿。若实际回报要求不变，预期通胀从 2% 升到 3%，名义利率通常也会上移。市场价差还可能包含通胀不确定性的补偿。"
 ],
 "T-DEFAULT-PREM": [
  "/dɪˈfɔlt ɹɪsk ˈpɹimiəm/",
  "资金提供者因借款人可能不能足额按时偿付而要求的额外回报。比较同币种同期限的债券时，信用较弱者往往需要提供更高收益率。观察到的全部利差还包含流动性等因素。"
 ],
 "T-LIQ-PREM": [
  "/lɪˈkwɪdəti ˈpɹimiəm/",
  "持有人可能无法迅速按合理价格卖出资产，因此要求的额外回报。两只信用相近的债券中，成交稀少、买卖价差大的那只可能更便宜。它与发行人能否还款是两个问题。"
 ],
 "T-MAT-PREM": [
  "/məˈtʃʊɹəti ˈpɹimiəm/",
  "持有较长期资产，相对于滚动持有短期资产所要求的额外补偿。长期债券价格通常对利率变动更敏感。长短利差还包含未来短期利率预期，不能直接当作期限溢价，期限溢价也可能为负。"
 ],
 "T-FV": [
  "/ˈfjutʃɝ ˈvælju/",
  "把一笔钱按指定利率累积到未来某个日期的金额。今天投入 1 万元，年复利 5%，两年后终值为 11,025 元，其中本金为 1 万元。终值包含本金，投资收益只算增量。"
 ],
 "T-CONT-COMP": [
  "/kənˈtɪnjuəs kəmˈpaʊndɪŋ/",
  "把一年内的计息次数推到无限多次得到的数学极限。以连续复利年率 5% 计息，100 元一年后约为 105.13 元。与普通年复利比较时应先换成相同期间的增长倍数。"
 ],
 "T-STATED-RATE": [
  "/ˈsteɪtɪd ˈænjuəl ˈɹeɪt/",
  "在分期计息的报价中，通常等于每期利率乘以全年期数。每月 1% 对应名义年率 12%，没有把月内利息继续滚存算进去。此处的名义与扣除通胀语境下的名义含义不同。"
 ],
 "T-EAR": [
  "/ɪˈfɛktɪv ˈænjuəl ˈɹeɪt/",
  "把一年内所有复利效果合并后得到的实际增长比例。每月计息 1%，一年增长约 12.68%。它能对齐复利频率，但若现金流中另有手续费，还要把费用纳入计算。"
 ],
 "T-PV": [
  "/ˈpɹɛzənt ˈvælju/",
  "按给定折现率计算，一笔或一组未来收款在今天值多少钱。一年后收 105 元，折现率 5% 时现值是 100 元。相同的未来收款，要求回报率越高，正现金流的现值越低。"
 ],
 "T-DISCOUNT-RATE": [
  "/ˈdɪskaʊnt ˈɹeɪt/",
  "将未来收款换成今天价值时使用的每期要求回报率。按 10% 而非 5% 折现，一年后 110 元的现值会从约 104.76 元降到 100 元。利率的币种、风险和期间要与现金流匹配。"
 ],
 "T-OPP-COST": [
  "/ˌɑpɝˈtunəti ˈkɑst/",
  "选择一个方案时放弃的最佳可行替代方案的价值。拿 1 万元提前还贷，就失去了这笔钱原可取得的收益和备用流动性。比较时要对齐风险、期限和税费。"
 ],
 "T-ORD-ANNUITY": [
  "/ˈɔɹdəˌnɛɹi əˈnuəti/",
  "每隔相同时间在期末收付相同金额的有限现金流。月末还贷 12 次，第一笔在一个月后，估值日没有立即支付。若首笔今天支付，折现期数就少一期。"
 ],
 "T-ANNUITY-DUE": [
  "/əˈnuəti du/",
  "每个计息期一开始就收付等额款项。今天先付首月租金，连续付 12 个月，最后一笔在第 12 个月初，即距今天 11 个月。相对期末支付，每笔都提前一期。"
 ],
 "T-PERPETUITY": [
  "/ˌpɝpəˈtuəti/",
  "按固定间隔无限期支付等额款项的模型。若第一笔在一年后，每年支付 5 元，折现率恒为 8%，现值为 62.5 元。公式要求正折现率，也不保证现实中的付款一定持续。"
 ],
 "T-GROWING-ANNUITY": [
  "/ˈɡɹoʊɪŋ əˈnuəti/",
  "在有限期内，每期金额按固定比例变化。第一年末收 100 元、之后每年增长 3%，第二年就是 103 元。建模要区分首笔金额、增长率和折现率，不能用总金额除以期数代替。"
 ],
 "T-AMORTIZING": [
  "/ˈæmɚtaɪzɪŋ ˈloʊn/",
  "每期付款含利息和部分本金，未还本金逐期下降。等额本息是其中一种安排，固定利率下月供不变，利息占比逐渐降低。分期摊还也可以采取等额本金等方式。"
 ],
 "T-PREPAYMENT": [
  "/pɹiˈpeɪmənt/",
  "在约定还款日之前归还部分或全部本金。偿还后未来利息通常随剩余本金下降。要分清缩短期限和降低月供两种方案，还要考虑提前还款费用与应急资金需求。"
 ]
};
for (const t of window.FIN.units.U01.terms) [t.ipa,t.def_zh]=words[t.id];
}
