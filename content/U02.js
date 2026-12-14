/* U02 · 课件、题库和复习素材共用稳定编号 */
(() => {
  const id = "U02", kp = "QM-2";
  const code = (type,n) => id+"-"+type+String(n).padStart(2,"0");
  const lesson = n => code("L",n);
  const questions = [], cards = [];
  function mc(kind,n,l,diff,stem,options,answer,explain) {
    const q = {id:code(kind+"-",n),type:"mc",kp,lesson:lesson(l),diff,stem,options,answer,explain};
    if (kind==="CP") q.check=true;
    if (kind==="CS") q.caseId="flow";
    questions.push(q);
    return q.id;
  }
  const lessons = [];
  function part(title,minutes,goal,body,front,options,answer,back) {
    const n=lessons.length+1;
    const check=mc("CP",n,n,1,front,options,answer,back);
    lessons.push({id:lesson(n),title,minutes,html:'<div class="def">'+goal+'</div>'+body,checks:[check]});
    cards.push({id:code("C-",n),lesson:lesson(n),front,back});
  }
  part("基金赚了，我为什么亏了？",5,"分清基金表现与个人回报 · Fund vs. investor return",
    `<div class="hook"><p>一只基金第一年涨 50%，第二年跌 20%。你第一年初买 100 元，第一年底追加 900 元，第二年底全部卖出。你和基金都赚了吗？先猜，再算。</p></div>
    <p>晨星《Mind the Gap 2025》估算，在截至 2024 年底的十年里，美国共同基金与 ETF 中每一美元的年均回报约 7.0%，比基金整体总回报低约 1.2 个百分点。这个差距反映买卖金额和时点的影响。研究按资金统计，不能由此推断多数人亏损。</p>
    <p>回到上面的模拟账户。基金净值从 1 到 1.5，再到 1.2。你的第一笔钱变成 120 元，第二笔却只剩 720 元。最终收回 840 元，亏了 160 元。</p>
    <p>试着把追加金额改为零。收益路径没变，个人盈亏却翻了方向。后面我们会给两条路径分别算年化回报。</p>`,
    "在模拟账户中，哪笔投入承受了第二年的下跌？",["只有最初的 100 元","只有追加的 900 元","两笔都承受了"],2,"两笔资金在第二年都在场，但只有最初的资金经历了第一年的上涨。");
  part("一笔投资到底赚多少",5,"把现金分配计入持有期收益 · Holding period return",
    `<p>买入价 20 元，持有期间每份收到现金 1 元，卖出价 21 元。用价格变化计算只得到 5%，还漏了口袋里的现金。</p>
    <div class="formula">HPR = (期末价 − 期初价 + 现金分配) ÷ 期初价</div>
    <p>未再投资时，每份总收益为 2 元，除以投入的 20 元得到 10%。持有三个月或两年都可以算 HPR，比较前先对齐期限。</p>
    <div class="tip">如果所用总回报指数已含分红再投资，直接取首尾比值减一。再加一次分红会重复计算。</div>
    <p>自查习惯：给每个价格字段注明是否复权、分红是否再投资、是否扣费。账户入金是外部现金流，不能当作股息。</p>`,
    "买入 50 元，卖出 48 元，另收 3 元现金，期间总回报是多少？",["2%","−4%","6%"],0,"净赚 1 元，除以最初的 50 元得 2%。价格回报与现金收益相加才完整。");
  part("平均涨幅和财富增长",6,"选择合适的平均数 · Arithmetic and geometric means",
    `<p>连续两年先涨 50%、再跌 50%。算术平均是零，100 元却变成 75 元。下跌作用在更大的基数上。</p>
    <div class="formula">算术平均 = Σr ÷ n<br>几何平均 = [∏(1+r)]<sup>1/n</sup> − 1</div>
    <p>要找一个每年重复后能得到同样终值的收益率，解 (1+g)² = 0.75，得到约 −13.40%。程序里先把收益转成增长倍数，连乘后开方，最后减一。</p>
    <p>如果随机抽取这两年中的一年、等概率观察单年收益，平均值就用算术平均。若各期长度不同，先计算总增长，再按实际年数折算。</p>`,
    "同一笔钱连续两年分别涨 20%、跌 20%，两年累计收益是多少？",["0%","−4%","−2%"],1,"累计增长倍数为 1.2 × 0.8 = 0.96。−2% 接近每年的几何平均，不能当成累计值。");
  part("年化和对数收益",5,"对齐持有期限 · Annualization and log returns",
    `<p>半年赚 10%。若下一半年重复相同收益，一年增长倍数为 1.1²，年化为 21%。这个数表达换算假设，未来半年仍可能亏损。</p>
    <div class="formula">年化 = (1 + R)<sup>1 / 年数</sup> − 1<br>对数收益 = ln(1 + R)</div>
    <p>对数把连乘变成相加。两期分别涨 10%、跌 10%，把 ln(1.1) 和 ln(0.9) 相加，得到 ln(0.99)，用 exp 转回后累计跌 1%。</p>
    <pre>from math import log1p, expm1\nexpm1(log1p(.10) + log1p(-.10))</pre>
    <p>注意边界：本金全损时，简单收益为 −100%，对数收益没有有限值。程序应显式处理。</p>`,
    "三个月涨 2%，假设每季度重复，年化约为多少？",["2%","8%","8.24%"],2,"一年四个季度，1.02 的四次方减一约为 8.24%。");
  part("切开现金流，评价基金",6,"剔除申赎规模的影响 · Time-weighted return",
    `<p>把账户看成事件日志。外部资金每次进入或退出时，先记下变动前的市值，再把变动后的市值作为下一段起点。</p>
    <table><tr><th>年度</th><th>期初</th><th>申赎前期末</th><th>收益</th></tr><tr><td>一</td><td>100</td><td>150</td><td>50%</td></tr><tr><td>二</td><td>1,050</td><td>840</td><td>−20%</td></tr></table>
    <p>中间的 900 元改变了分母。第一段用 150 ÷ 100，第二段用 840 ÷ 1,050。时间加权收益 TWR 把各段增长倍数相乘。</p>
    <div class="formula">1.5 × 0.8 − 1 = 20%</div>
    <p>若直接用 840 ÷ 100，会把追加的钱当成利润。用 TWR 比较策略时还要对齐币种、费用和衡量区间。</p>`,
    "年初 200 元，年末入金前 220 元，随后追加 80 元。下一段的起始市值是多少？",["300 元","220 元","280 元"],0,"入金后账户有 220 + 80 = 300 元，前一段的盈利也留在账户里。");
  part("按自己的钱计算回报",7,"从现金流求资金加权收益 · Money-weighted return",
    `<p>切换到投资者视角。投入记负，取回记正。开场案例三个年末时点（含起点）的现金流为 −100、−900、+840。</p>
    <div class="formula">−100 − 900/(1+r) + 840/(1+r)² = 0</div>
    <p>这就是 U01 的折现。求净现值为零的利率，得到每年约 −14.74%。同一段时间，基金的年化 TWR 为 √1.2 − 1 ≈ 9.54%。现在两个数字都按年表达，可以对照。</p>
    <p>用程序复核时，把 −14.74% 代回方程，看残差是否接近零。等间隔现金流可用 IRR。若交易日期不规则，要按实际日期折现，例如使用 XIRR。</p>
    <div class="warn">现金流多次改变符号时可能有多个根。求解器返回一个数，并不能证明它唯一。</div>`,
    "求个人 IRR，投资者把 500 元转入基金，应记什么符号？",["正数","负数","忽略"],1,"资金从投资者的钱包流出，记 −500。赎回收到钱时再记正数。");
  part("把账户流水还原成收益",5,"区分损益和净入金 · Reconcile cash flows",
    `<p>模拟一张人民币对账单。期初资产 2 万元，年中追加 1 万元，年末资产 3.15 万元。没有其他转账，收益都留在账户。</p>
    <div class="formula">损益 = 期末 − 期初 − 净入金 = 1,500 元</div>
    <p>能直接算出 TWR 吗？还缺入金前的账户市值。假如它是 2.1 万元，第一段收益 5%，第二段收益 3.15 ÷ 3.1 − 1 ≈ 1.61%，累计约 6.69%。</p>
    <p>若只有流水与首尾余额，仍可用日期求资金加权收益。把缺失的估值标为未知，别填零。复盘时依次检查转账、分红、费用和期末未卖出的资产。</p>`,
    "期初 1 万，提走 2 千，期末剩 9 千，无其他外部现金流。损益是多少？",["亏 1 千","赚 3 千","赚 1 千"],2,"净入金为 −2 千，所以损益为 9 千 − 1 万 + 2 千。");
  part("扣掉费用、税和通胀",5,"估算购买力变化 · Net and real returns",
    `<p>假设年初投 100 元，税费前赚 10 元，年末收固定费用 1 元，再对剩余正收益按假设税率 20% 计税。税额为 1.8 元，到手 107.2 元。这里只演示计算顺序。</p>
    <div class="formula">实际收益率 = (1 + 税费后名义收益率) ÷ (1 + 通胀率) − 1</div>
    <p>若物价上涨 3%，购买力增长为 107.2 ÷ 103 − 1 ≈ 4.08%。直接用 7.2% 减 3% 得到 4.2%，适合粗估。</p>
    <p>换到真实报表，先查披露的收益是否已经扣管理费。费用计提时间、税基和分红再投资方式都会改变结果。</p>`,
    "账户税费后增长 5%，同期物价也增长 5%，实际回报是多少？",["0%","5%","−5%"],0,"账户和物价增长倍数相等，购买力不变。");
  part("杠杆改变了分母",5,"区分资产与自有资金回报 · Leveraged return",
    `<p>自有 100 元，借入 100 元，借款年利率 4%，持有一年。资产上涨 8% 时，赚 16 元，减利息 4 元，净赚 12 元。</p>
    <div class="formula">权益收益率 = 资产收益率 + 债务/权益 × (资产收益率 − 借款利率)</div>
    <p>若资产跌 8%，亏损 16 元，再支付 4 元利息，权益回报为 −20%。若资产只涨 2%，全部利润刚好付息，权益回报归零。</p>
    <p>上式假设债务不变且期间无追加资金，未模拟强制平仓。练习时先画出期末资产、欠款和剩余权益三栏。</p>`,
    "权益 100，借款 50，年息 6%，资产全年持平。权益回报是多少？",["0%","−3%","−6%"],1,"利息 50 × 6% = 3 元，除以自有资金 100 元，得到 −3%。");
  part("给收益数字写一张说明卡",4,"选对指标并交代假设 · Report performance",
    `<p>回到开场案例。你要给两个人写报告。基金研究员需要比较同区间策略，看到累计 TWR +20%、年化约 +9.54%。账户持有人关心自己的钱，看到亏损 160 元、年化 IRR 约 −14.74%。</p>
    <p>再做一个反事实实验。若 1,000 元都在第一年初投入，两年后是 1,200 元。同样的市场路径，入金时点改变了个人结果。这个例子不能证明一次投入永远更好。</p>
    <div class="tip">报告模板：区间和币种 → 现金流及估值时点 → 累计或年化 → 税费与分红 → 指标选择理由 → 数据缺口。</div>
    <p>给自己的程序加一道检查：只有首笔投入和最后赎回，且口径一致时，年化 TWR 与有唯一解的年化 IRR 应相同。</p>`,
    "两人买同一基金，谁的结果更受各自追加时点影响？",["基金净值路径","基金本身的 TWR","各自的资金加权收益"],2,"投资者的申赎规模和时间决定了每期有多少钱参与涨跌。");
  mc("MC",1,2,1,"买价 40，卖价 42，期间现金分配 2，未再投资。总收益率为？",["5%","10%","15%"],1,"价差与现金各贡献 5%，合计 10%。5% 漏掉一项，15% 多算了一次。");
  mc("MC",2,3,2,"先跌 20%，下一期涨多少才能恢复本金？",["20%","40%","25%"],2,"100 跌至 80，需要赚回 20，分母为 80。涨 20% 只能到 96，涨 40% 会到 112。");
  mc("MC",3,3,1,"从三个等长历史年度中等概率抽一个，想估计抽中年份的期望收益，选哪个？",["算术平均","几何平均","三年累计收益"],0,"等概率期望是三项之和除以 3。几何平均和累计值回答的是连投问题。");
  mc("MC",4,4,2,"两年累计增长 44%，年复合增长率为？",["22%","44%","20%"],2,"√1.44 = 1.2。22% 忽略复利，44% 是累计值。");
  mc("MC",5,4,2,"两段连续的对数收益分别是 0.12 和 −0.05。全程对数收益为？",["0.07","0.064","0.17"],0,"直接相加为 0.07。0.064 来自误用简单收益连乘，0.17 忽略负号。");
  mc("MC",6,5,1,"评价不控制客户申赎的管理人，在费用口径一致时优先看哪项？",["账户利润金额","时间加权收益","投资者 IRR"],1,"利润受规模影响，IRR 受入金时点影响。TWR 可拆掉外部资金的影响。");
  mc("MC",7,6,2,"三次申购相隔天数不等，已知每笔日期和最终赎回额。怎样估算个人年化？",["把每次间隔都视为一年","只看净值首尾","按实际日期求 XIRR"],2,"等期 IRR 会改写时间轴，净值首尾忽略追加资金，应逐笔按日期折现。");
  mc("MC",8,7,2,"账户初值 5 万元，期间追加 2 万又取出 1 万，期末 6.3 万。利润为？",["3,000 元","13,000 元","−7,000 元"],0,"净入金 1 万。13,000 包含净入金，−7,000 忽略了取款。");
  mc("MC",9,8,2,"基金公布的是已扣管理费的收益。估算个人收益时如何处理这笔管理费？",["再扣一次","不重复扣除","加回管理费当作到手收益"],1,"再扣会低估，加回会高估。另行收取的费用仍需按实际情况处理。");
  mc("MC",10,9,3,"自有资金 200，借款 100，年息 5%，一年后资产涨 10%。权益回报是多少？",["10%","15%","12.5%"],2,"资产赚 30，付息 5，净赚 25。10% 是资产回报，15% 漏扣利息。");
  mc("CS",1,6,2,"第一年投资收益率为？",["10%","60%","−40%"],0,"追加前市值 110，除以 100 再减一。60% 混入新钱，−40% 错把入金从 110 中扣除。");
  mc("CS",2,6,2,"两年的累计时间加权收益约为？",["4.5%","5%","52%"],0,"第二年 152/160 − 1 = −5%。连乘得 4.5%，5% 是简单相加，52% 包含入金。");
  mc("CS",3,6,3,"按投资者视角，求年 IRR 应输入哪组现金流？",["−100, +50, +152","−100, −50, +152","−100, −110, +152"],1,"追加为流出，期末清仓为流入。110 是账户估值，并未转账。");
  questions.push(
    {id:"U02-NUM-01",lesson:lesson(3),kp,type:"num",diff:2,stem:"两年先涨 25% 再跌 10%，年几何平均收益率为多少？输入百分数，保留两位小数。",answer:6.066017,tol:.005,unit:"%",explain:"√(1.25 × 0.90) − 1 ≈ 6.07%。"},
    {id:"U02-NUM-02",lesson:lesson(8),kp,type:"num",diff:2,stem:"税费后名义收益率 8%，通胀率 2%，实际收益率为多少？输入百分数，保留两位小数。",answer:5.882353,tol:.005,unit:"%",explain:"1.08 ÷ 1.02 − 1 ≈ 5.88%。"},
    {id:"U02-OPEN-01",lesson:lesson(10),kp,type:"open",diff:3,stem:"有人用晨星报告里的回报差距断言多数人亏损。请写一段回应，并说明验证这个结论还缺什么数据。",reference:"先说明按资金加权的回报差距与按人数统计的亏损比例口径不同。再举出高位大额申购拉低资金回报的例子。验证人数占比需要逐户申赎、分红、费用及期末估值，统一区间，处理退出账户和多人多账户问题。"}
  );
  const terms = [
    [1,"investor return","投资者回报","Return experienced by invested money.","反映实际资金参与涨跌的结果。","Late inflows reduced investor return."],
    [2,"holding period return","持有期收益率","Gain relative to the initial value over a given interval.","持有期间损益相对起始投入的比例。","The holding period return includes the dividend."],
    [2,"total return","总回报","Performance combining price changes and distributions.","同时考虑价格变化和现金分配。","We compared total return over the same year."],
    [2,"price return","价格收益率","Return from price changes alone.","仅计价格变化。","The price return excludes income."],
    [3,"arithmetic mean","算术平均数","The sum divided by the observation count.","每个观测值等权参与平均。","One extreme year raised the arithmetic mean."],
    [3,"geometric mean return","几何平均收益率","Constant periodic rate reproducing compounded growth.","能复制相同终值的恒定每期增长率。","The geometric mean return reflects compounding."],
    [4,"annualized return","年化收益率","Return expressed at an equivalent yearly rate.","将一段表现折算为等效年度增长率。","The annualized return assumes reinvestment."],
    [4,"log return","对数收益率","Natural logarithm of the growth factor.","增长倍数的自然对数，可跨期相加。","Add each daily log return to get the monthly figure."],
    [5,"external cash flow","外部现金流","Money moving across the portfolio boundary.","从组合外部转入或向外转出的资金。","The deposit is an external cash flow."],
    [5,"time-weighted return","时间加权收益率","Linked returns across intervals separated by external flows.","在外部收付时切段，连乘增长倍数。","We use time-weighted return to compare managers."],
    [6,"money-weighted return","资金加权收益率","Return sensitive to cash flow timing and size.","反映投入金额与时点影响的回报。","A large withdrawal changed the money-weighted return."],
    [6,"internal rate of return","内部收益率","Rate that sets net present value to zero.","令现金流净现值为零的折现率。","The internal rate of return may have multiple solutions."],
    [7,"net inflow","净流入","Inflows less outflows.","资金流入减去流出。","The account had a net inflow of 500 yuan."],
    [8,"real return","实际收益率","Return adjusted for inflation.","扣除物价变化后的购买力增长率。","The real return was close to zero."],
    [8,"net return","净收益率","Return after specified deductions.","扣除约定费用或税款后的收益率。","The net return reflects trading costs."],
    [9,"leverage","杠杆","Use of debt to increase exposure relative to equity.","通过借款扩大相对于本金的风险敞口。","Leverage amplified the loss."]
  ].map(([n,en,zh,def_en,def_zh,ex])=>({id:"T-"+en.toUpperCase().replaceAll(" ","-"),lesson:lesson(n),en,zh,def_en,def_zh,ex}));
  (window.FIN=window.FIN||{units:{}}).units.U02={id,title:"收益率怎么算",subtitle:"Rates and Returns",tagline:"同一只基金，两本账",points:[kp],lessons,questions,cards,terms,
    cases:{flow:"模拟账户第一年初投入 100 元，第一年底市值 110 元，随即追加 50 元。第二年底清仓收到 152 元。无其他现金流，忽略税费。"},
    summary:`<h1>收益率速查</h1><p>先画现金流时间线，标出每次转账前后的市值。</p><table><tr><th>你想知道什么</th><th>计算方法</th></tr><tr><td>赚多少钱</td><td>期末 − 期初 − 净入金</td></tr><tr><td>策略表现</td><td>申赎时切段，连乘增长倍数后减一</td></tr><tr><td>个人回报</td><td>等期用 IRR，不等期按日期求解</td></tr><tr><td>年化增长</td><td>总增长倍数开年数次方再减一</td></tr><tr><td>购买力</td><td>税费后增长倍数除以物价增长倍数再减一</td></tr></table><p>例题复核：100 → 150，追加 900 → 1,050 → 840。累计 TWR +20%，年化 +9.54%，个人年 IRR −14.74%。</p><p>复盘别漏掉币种、持有期、分红、费用和杠杆。</p>`,
    weekend:{minutes:90,html:`<p>在电脑上打开 finkit，完成 finkit/returns.py。先用两段起止市值计算 TWR，再用二分法求等期 IRR。</p><pre>python -m unittest discover -s tests -p test_u02_returns.py</pre><p>把追加金额从 900 改为 0、100、300，期末金额同步改成 (150 + 追加额) × 0.8。记录 TWR 和 IRR，解释哪个不变。尝试把追加改成赎回 50 元。</p><p>Agent 拓展：为工具输出加上时间单位、现金流视角和求根区间。缺少申赎前估值时指出数据缺口。参考实现在 solutions/returns_reference.py。</p>`},
    sources:[["Morningstar · Mind the Gap 2025","https://www.morningstar.com/content/cs-assets/v3/assets/blt9415ea4cc4157833/blt2c5c4d9171638c42/689b424311f3880edc4b4813/US_Mind_the_Gap_2025.pdf"],["CFA Institute · Rates and Returns","https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/rates-and-returns"]],
    refs:"晨星报告用于第 1 节的美国市场统计。其余账户、税费和收益路径均为教学模拟。延伸阅读见书单 [1]。"};
})();
// GENERATED VOCABULARY
;{
const words={
 "T-INVESTOR-RETURN": [
  "/ɪnˈvɛstɚ ɹɪˈtɝn/",
  "把个人资金实际进入和退出的时间考虑在内，衡量投入的钱经历了怎样的增长。若小额持有时大涨、大额追加后下跌，个人回报可能低于基金净值回报。资金平均表现不能推断盈利人数。"
 ],
 "T-HOLDING-PERIOD-RETURN": [
  "/ˈhoʊldɪŋ ˈpɪɹiəd ɹɪˈtɝn/",
  "把买入到卖出之间的价差和现金收入相加，再除以期初投入。20 元买入、21 元卖出、期间收 1 元，收益率为 10%。它可以覆盖任意持有期，不能默认是一年。"
 ],
 "T-TOTAL-RETURN": [
  "/ˈtoʊtəl ɹɪˈtɝn/",
  "同时计入价格变化和分红、利息等收入的收益口径。只看除息后的价格可能低估持有结果。若使用已经计入分红再投资的总回报指数，不能再把分红加一次。"
 ],
 "T-PRICE-RETURN": [
  "/ˈpɹaɪs ɹɪˈtɝn/",
  "只衡量价格本身相对起点的变化。100 元买入、98 元卖出，价格回报是 −2%。若期间还收到 5 元分红，忽略再投资和税费的总回报则为 3%。"
 ],
 "T-ARITHMETIC-MEAN": [
  "/ˌæɹɪθˈmɛtɪk ˈmin/",
  "把每个观测值相加后除以观测个数。两年分别涨 50%、跌 50%，单年收益的算术平均是零。它适合描述等权样本中心，但不能直接表示这两年复合持有的结果。"
 ],
 "T-GEOMETRIC-MEAN-RETURN": [
  "/ˌdʒiəˈmɛtɹɪk ˈmin ɹɪˈtɝn/",
  "寻找一个恒定的每期增长率，使连续复利后的终值与真实路径相同。先涨 50% 再跌 50%，两年只剩本金的 75%，每年等效约 −13.40%。各期应等长。"
 ],
 "T-ANNUALIZED-RETURN": [
  "/ˈænjuəlaɪzd ɹɪˈtɝn/",
  "把不同长度期间的累计增长倍数折算到一年。半年增长 10% 对应复合年化 21%，隐含相同半年表现可以重复。短期年化会放大偶然波动，不能当作未来兑现承诺。"
 ],
 "T-LOG-RETURN": [
  "/lɔɡ ɹɪˈtɝn/",
  "对总增长倍数取自然对数，连续各期结果可以直接相加。价格从 100 到 110，对数收益约为 0.0953，简单收益则为 10%。需要还原时取指数再减一。"
 ],
 "T-EXTERNAL-CASH-FLOW": [
  "/ɪkˈstɝnəl ˈkæʃ ˈfloʊ/",
  "跨过所研究账户边界的资金转入与转出。工资转入证券账户属于外部流入，账户内卖股换成现金只是持仓形态变化。先定义账户边界，才能分清收益和存取款。"
 ],
 "T-TIME-WEIGHTED-RETURN": [
  "/ˈtaɪm ˈweɪtɪd ɹɪˈtɝn/",
  "在每次外部资金变动时切分期间，再把各段增长倍数连乘。上涨 50% 后追加资金，随后下跌 20%，累计仍为 20%。它适合评价不控制客户申赎的管理人。"
 ],
 "T-MONEY-WEIGHTED-RETURN": [
  "/ˈmʌni ˈweɪtɪd ɹɪˈtɝn/",
  "让资金规模和投入时间影响结果，通常通过投资者现金流的内部收益率衡量。若大额追加恰逢下跌，个人回报会受到更大拖累。不规则日期应使用实际间隔。"
 ],
 "T-INTERNAL-RATE-OF-RETURN": [
  "/ˌɪnˈtɝnəl ˈɹeɪt əv ɹɪˈtɝn/",
  "让各笔正负现金流折现后合计为零的利率。今天投入 100 元，一年后收回 110 元，年内部收益率为 10%。若现金流多次变号，方程可能有多个解或无可用解。"
 ],
 "T-NET-INFLOW": [
  "/ˈnɛt ˈɪnˌfloʊ/",
  "在一个时期内用流入总额减去流出总额。存入 2 万元又取出 8 千元，净流入 1.2 万元。计算账户损益时须从余额增量中扣除这部分，负值表示净流出。"
 ],
 "T-REAL-RETURN": [
  "/ˈɹil ɹɪˈtɝn/",
  "把名义财富增长倍数除以同期物价增长倍数再减一，衡量购买力变化。名义赚 8%、物价涨 2%，实际约赚 5.88%。简单相减只在数值较小时近似成立。"
 ],
 "T-NET-RETURN": [
  "/ˈnɛt ɹɪˈtɝn/",
  "按事先说明的范围扣除成本后留下的收益率。税前赚 10 元、费用 1 元，本金 100 元，扣费后税前净收益率为 9%。阅读基金材料时需确认是否还要另扣交易费用和税款。"
 ],
 "T-LEVERAGE": [
  "/ˈlɛvɝɪdʒ/",
  "借款或其他合约使资产敞口相对自有资金放大。自有 100 元再借 100 元，资产波动 5% 会产生相当于本金 10% 的盈亏，尚未扣利息。还需考虑融资到期和追加担保的风险。"
 ]
};
for (const t of window.FIN.units.U02.terms) [t.ipa,t.def_zh]=words[t.id];
}
