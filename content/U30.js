(window.FIN = window.FIN || {units:{}}).units.U30 = {
 "id": "U30",
 "title": "信用风险与资产证券化",
 "subtitle": "Credit Risk Basics · Securitization: ABS & MBS",
 "tagline": "案例推演与计算练习",
 "opening": "一批房贷被分为优先和次级两层。若借款人受同一地区失业冲击，高评级层是否仍可能损失？",
 "points": [
  "FI-5",
  "FI-4"
 ],
 "lessons": [
  {
   "id": "U30-L01",
   "title": "资产证券化",
   "minutes": 4,
   "html": "<div class=\"def\"><b>securitization</b><br>Securitization transforms loan payments into securities.</div><div class=\"hook\"><p>一批房贷被分为优先和次级两层。若借款人受同一地区失业冲击，高评级层是否仍可能损失？</p></div><p>把贷款等资产池的现金流转成可持有的证券。</p><p>先检查基础债务人还款来源，再看现金流分配顺序，不能只看证券名称。</p><div class=\"muted small\">所属知识点 · 资产证券化</div>",
   "checks": [
    "U30-CP-01"
   ]
  },
  {
   "id": "U30-L02",
   "title": "发起人",
   "minutes": 4,
   "html": "<div class=\"def\"><b>originator</b><br>The originator screened borrowers.</div><p>最初形成或持有基础债权并安排转入证券化结构的一方。</p><p>若放贷后立即转出全部风险，审查激励可能减弱，应关注追索条款。</p><h3>模拟案例 · 阅读数据</h3><p>资产池本金100万元，次级15万元，中间层10万元，优先层75万元，损失自下而上吸收。</p><details class=\"card\"><summary>回忆上一节 · 资产证券化</summary><p>把贷款等资产池的现金流转成可持有的证券。先检查基础债务人还款来源，再看现金流分配顺序，不能只看证券名称。</p></details><div class=\"muted small\">所属知识点 · 资产证券化</div>",
   "checks": [
    "U30-CP-02"
   ]
  },
  {
   "id": "U30-L03",
   "title": "特殊目的载体",
   "minutes": 4,
   "html": "<div class=\"def\"><b>special purpose vehicle</b><br>A special purpose vehicle holds the loans.</div><p>为特定交易设立、持有资产并安排证券发行的载体。</p><p>是否真正实现风险隔离取决于资产转让及法律安排，不能从名称判断。</p><h3>想一想</h3><p>信用调查的四个方向是什么？</p><details class=\"card\"><summary>对照推理过程</summary><p>分别核查偿债能力、抵押或回收支持、契约保护和履约意愿。分析政府债时还需结合税基、币种、外汇来源和再融资渠道。</p></details><details class=\"card\"><summary>回忆上一节 · 发起人</summary><p>最初形成或持有基础债权并安排转入证券化结构的一方。若放贷后立即转出全部风险，审查激励可能减弱，应关注追索条款。</p></details><div class=\"muted small\">所属知识点 · 资产证券化</div>",
   "checks": [
    "U30-CP-03"
   ]
  },
  {
   "id": "U30-L04",
   "title": "分层份额",
   "minutes": 5,
   "html": "<div class=\"def\"><b>tranche</b><br>The junior tranche absorbs losses first.</div><p>在同一资产池中拥有特定收款与损失顺序的一组权益。</p><p>次级先承担损失，优先级在保护耗尽后也可能受损，分层只是重新分配风险。</p><h3>动手算 · 教学模拟</h3><p>资产池100万元，次级先承担15万元，总损失22万元，优先层损失多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">(22)-15 ≈ 7 万元</div></details><div class=\"muted small\">所属知识点 · 资产证券化</div>",
   "checks": [
    "U30-CP-04"
   ]
  },
  {
   "id": "U30-L05",
   "title": "信用增级",
   "minutes": 4,
   "html": "<div class=\"def\"><b>credit enhancement</b><br>Subordination provides credit enhancement.</div><p>通过超额抵押、准备金或次级保护等降低特定层级承担的信用损失。</p><p>资产池100、优先层80时，剩余20可形成初始缓冲。</p><h3>模拟案例 · 拆解问题</h3><details class=\"card\"><summary>回看前面的推演</summary><p>资产池本金100万元，次级15万元，中间层10万元，优先层75万元，损失自下而上吸收。</p></details><p>损失22万元时次级全损，中间层承担7万元，优先层尚未受损。</p><details class=\"card\"><summary>回忆上一节 · 分层份额</summary><p>在同一资产池中拥有特定收款与损失顺序的一组权益。次级先承担损失，优先级在保护耗尽后也可能受损，分层只是重新分配风险。</p></details><div class=\"muted small\">所属知识点 · 资产证券化</div>",
   "checks": [
    "U30-CP-05"
   ]
  },
  {
   "id": "U30-L06",
   "title": "抵押贷款支持证券",
   "minutes": 4,
   "html": "<div class=\"def\"><b>mortgage backed security</b><br>Refinancing changes mortgage backed security payments.</div><p>以住房等抵押贷款本金和利息为主要现金流来源的证券。</p><p>借款人在降息时提前还贷，会缩短收款时间并增加再投资压力。</p><h3>想一想</h3><p>回款加快一定好吗？</p><details class=\"card\"><summary>对照推理过程</summary><p>住房贷款在利率下降后被提前偿还，证券持有人较早收回本金，却可能只能按更低利率再投资。区分本金损失与收益率下降。</p></details><details class=\"card\"><summary>回忆上一节 · 信用增级</summary><p>通过超额抵押、准备金或次级保护等降低特定层级承担的信用损失。资产池100、优先层80时，剩余20可形成初始缓冲。</p></details><div class=\"muted small\">所属知识点 · 资产证券化</div>",
   "checks": [
    "U30-CP-06"
   ]
  },
  {
   "id": "U30-L07",
   "title": "违约概率",
   "minutes": 4,
   "html": "<div class=\"def\"><b>probability of default</b><br>The probability of default rose in recession.</div><p>在指定期限和违约定义下债务人发生违约的可能性。</p><p>一年期2%不能直接当作五年期2%，还应区分评级迁移和实际违约。</p><h3>模拟案例 · 验证假设</h3><details class=\"card\"><summary>回看前面的推演</summary><p>资产池本金100万元，次级15万元，中间层10万元，优先层75万元，损失自下而上吸收。</p><p>损失22万元时次级全损，中间层承担7万元，优先层尚未受损。</p></details><p>损失35万元时前两层耗尽，优先层也损失10万元。若大批借款人受同一冲击，独立违约模型会低估后一情景。</p><details class=\"card\"><summary>回忆上一节 · 抵押贷款支持证券</summary><p>以住房等抵押贷款本金和利息为主要现金流来源的证券。借款人在降息时提前还贷，会缩短收款时间并增加再投资压力。</p></details><div class=\"muted small\">所属知识点 · 信用风险基础</div>",
   "checks": [
    "U30-CP-07"
   ]
  },
  {
   "id": "U30-L08",
   "title": "违约损失率",
   "minutes": 4,
   "html": "<div class=\"def\"><b>loss given default</b><br>Collateral reduces loss given default.</div><p>已经违约的条件下，考虑回收后的损失占敞口比例。</p><p>若100元最终按现值回收40元，损失率为60%，与违约发生频率不同。</p><h3>想一想</h3><p>如何拆一笔预期损失？</p><details class=\"card\"><summary>对照推理过程</summary><p>敞口1000万元、违约概率2%、回收率40%，损失率60%，预期损失12万元。若违约时客户还会提款，就要重新估计敞口。</p></details><details class=\"card\"><summary>回忆上一节 · 违约概率</summary><p>在指定期限和违约定义下债务人发生违约的可能性。一年期2%不能直接当作五年期2%，还应区分评级迁移和实际违约。</p></details><div class=\"muted small\">所属知识点 · 信用风险基础</div>",
   "checks": [
    "U30-CP-08"
   ]
  },
  {
   "id": "U30-L09",
   "title": "违约风险暴露",
   "minutes": 4,
   "html": "<div class=\"def\"><b>exposure at default</b><br>Further borrowing increases exposure at default.</div><p>违约发生时可能尚未偿付的风险金额。</p><p>循环授信客户在恶化时可能继续提款，因此不能总用今天的已使用额度代替。</p><details class=\"card\"><summary>回忆上一节 · 违约损失率</summary><p>已经违约的条件下，考虑回收后的损失占敞口比例。若100元最终按现值回收40元，损失率为60%，与违约发生频率不同。</p></details><div class=\"muted small\">所属知识点 · 信用风险基础</div>",
   "checks": [
    "U30-CP-09"
   ]
  },
  {
   "id": "U30-L10",
   "title": "预期损失",
   "minutes": 5,
   "html": "<div class=\"def\"><b>expected loss</b><br>Expected loss combines frequency and severity.</div><p>简化模型下等于违约概率乘违约损失率再乘违约敞口。</p><p>它是长期平均损失预算，集中违约时单期实际损失可远高于此。</p><h3>模拟案例 · 形成判断</h3><details class=\"card\"><summary>回看前面的推演</summary><p>资产池本金100万元，次级15万元，中间层10万元，优先层75万元，损失自下而上吸收。</p><p>损失22万元时次级全损，中间层承担7万元，优先层尚未受损。</p><p>损失35万元时前两层耗尽，优先层也损失10万元。若大批借款人受同一冲击，独立违约模型会低估后一情景。</p></details><p>把违约与提前还款分开模拟，前者影响本金回收，后者改变收款时间和再投资条件。</p><h3>动手算 · 教学模拟</h3><p>敞口500万元，违约概率2%，违约损失率40%，预期损失多少？</p><details class=\"card\"><summary>展开推导</summary><div class=\"formula\">500 × (2) ÷ 100 × 0.4 ≈ 4 万元</div></details><div class=\"muted small\">所属知识点 · 信用风险基础</div>",
   "checks": [
    "U30-CP-10"
   ]
  }
 ],
 "questions": [
  {
   "id": "U30-CP-01",
   "type": "mc",
   "lesson": "U30-L01",
   "kp": "FI-4",
   "diff": 1,
   "stem": "哪一项最能解释 securitization（资产证券化）？",
   "options": [
    "最初形成或持有基础债权并安排转入证券化结构的一方",
    "通过超额抵押、准备金或次级保护等降低特定层级承担的信用损失",
    "把贷款等资产池的现金流转成可持有的证券"
   ],
   "answer": 2,
   "explain": "把贷款等资产池的现金流转成可持有的证券。先检查基础债务人还款来源，再看现金流分配顺序，不能只看证券名称。",
   "check": true
  },
  {
   "id": "U30-CP-02",
   "type": "mc",
   "lesson": "U30-L02",
   "kp": "FI-4",
   "diff": 1,
   "stem": "哪一项最能解释 originator（发起人）？",
   "options": [
    "最初形成或持有基础债权并安排转入证券化结构的一方",
    "在同一资产池中拥有特定收款与损失顺序的一组权益",
    "已经违约的条件下，考虑回收后的损失占敞口比例"
   ],
   "answer": 0,
   "explain": "最初形成或持有基础债权并安排转入证券化结构的一方。若放贷后立即转出全部风险，审查激励可能减弱，应关注追索条款。",
   "check": true
  },
  {
   "id": "U30-CP-03",
   "type": "mc",
   "lesson": "U30-L03",
   "kp": "FI-4",
   "diff": 1,
   "stem": "哪一项最能解释 special purpose vehicle（特殊目的载体）？",
   "options": [
    "最初形成或持有基础债权并安排转入证券化结构的一方",
    "为特定交易设立、持有资产并安排证券发行的载体",
    "简化模型下等于违约概率乘违约损失率再乘违约敞口"
   ],
   "answer": 1,
   "explain": "为特定交易设立、持有资产并安排证券发行的载体。是否真正实现风险隔离取决于资产转让及法律安排，不能从名称判断。",
   "check": true
  },
  {
   "id": "U30-CP-04",
   "type": "mc",
   "lesson": "U30-L04",
   "kp": "FI-4",
   "diff": 1,
   "stem": "哪一项最能解释 tranche（分层份额）？",
   "options": [
    "以住房等抵押贷款本金和利息为主要现金流来源的证券",
    "在同一资产池中拥有特定收款与损失顺序的一组权益",
    "通过超额抵押、准备金或次级保护等降低特定层级承担的信用损失"
   ],
   "answer": 1,
   "explain": "在同一资产池中拥有特定收款与损失顺序的一组权益。次级先承担损失，优先级在保护耗尽后也可能受损，分层只是重新分配风险。",
   "check": true
  },
  {
   "id": "U30-CP-05",
   "type": "mc",
   "lesson": "U30-L05",
   "kp": "FI-4",
   "diff": 1,
   "stem": "哪一项最能解释 credit enhancement（信用增级）？",
   "options": [
    "通过超额抵押、准备金或次级保护等降低特定层级承担的信用损失",
    "以住房等抵押贷款本金和利息为主要现金流来源的证券",
    "最初形成或持有基础债权并安排转入证券化结构的一方"
   ],
   "answer": 0,
   "explain": "通过超额抵押、准备金或次级保护等降低特定层级承担的信用损失。资产池100、优先层80时，剩余20可形成初始缓冲。",
   "check": true
  },
  {
   "id": "U30-CP-06",
   "type": "mc",
   "lesson": "U30-L06",
   "kp": "FI-4",
   "diff": 1,
   "stem": "哪一项最能解释 mortgage backed security（抵押贷款支持证券）？",
   "options": [
    "以住房等抵押贷款本金和利息为主要现金流来源的证券",
    "为特定交易设立、持有资产并安排证券发行的载体",
    "通过超额抵押、准备金或次级保护等降低特定层级承担的信用损失"
   ],
   "answer": 0,
   "explain": "以住房等抵押贷款本金和利息为主要现金流来源的证券。借款人在降息时提前还贷，会缩短收款时间并增加再投资压力。",
   "check": true
  },
  {
   "id": "U30-CP-07",
   "type": "mc",
   "lesson": "U30-L07",
   "kp": "FI-5",
   "diff": 1,
   "stem": "哪一项最能解释 probability of default（违约概率）？",
   "options": [
    "通过超额抵押、准备金或次级保护等降低特定层级承担的信用损失",
    "最初形成或持有基础债权并安排转入证券化结构的一方",
    "在指定期限和违约定义下债务人发生违约的可能性"
   ],
   "answer": 2,
   "explain": "在指定期限和违约定义下债务人发生违约的可能性。一年期2%不能直接当作五年期2%，还应区分评级迁移和实际违约。",
   "check": true
  },
  {
   "id": "U30-CP-08",
   "type": "mc",
   "lesson": "U30-L08",
   "kp": "FI-5",
   "diff": 1,
   "stem": "哪一项最能解释 loss given default（违约损失率）？",
   "options": [
    "最初形成或持有基础债权并安排转入证券化结构的一方",
    "以住房等抵押贷款本金和利息为主要现金流来源的证券",
    "已经违约的条件下，考虑回收后的损失占敞口比例"
   ],
   "answer": 2,
   "explain": "已经违约的条件下，考虑回收后的损失占敞口比例。若100元最终按现值回收40元，损失率为60%，与违约发生频率不同。",
   "check": true
  },
  {
   "id": "U30-CP-09",
   "type": "mc",
   "lesson": "U30-L09",
   "kp": "FI-5",
   "diff": 1,
   "stem": "哪一项最能解释 exposure at default（违约风险暴露）？",
   "options": [
    "简化模型下等于违约概率乘违约损失率再乘违约敞口",
    "通过超额抵押、准备金或次级保护等降低特定层级承担的信用损失",
    "违约发生时可能尚未偿付的风险金额"
   ],
   "answer": 2,
   "explain": "违约发生时可能尚未偿付的风险金额。循环授信客户在恶化时可能继续提款，因此不能总用今天的已使用额度代替。",
   "check": true
  },
  {
   "id": "U30-CP-10",
   "type": "mc",
   "lesson": "U30-L10",
   "kp": "FI-5",
   "diff": 1,
   "stem": "哪一项最能解释 expected loss（预期损失）？",
   "options": [
    "简化模型下等于违约概率乘违约损失率再乘违约敞口",
    "已经违约的条件下，考虑回收后的损失占敞口比例",
    "以住房等抵押贷款本金和利息为主要现金流来源的证券"
   ],
   "answer": 0,
   "explain": "简化模型下等于违约概率乘违约损失率再乘违约敞口。它是长期平均损失预算，集中违约时单期实际损失可远高于此。",
   "check": true
  },
  {
   "id": "U30-MC-01",
   "type": "mc",
   "lesson": "U30-L01",
   "kp": "FI-4",
   "diff": 2,
   "stem": "先检查基础债务人还款来源，再看现金流分配顺序，不能只看证券名称。<br>这段话对应哪个概念？",
   "options": [
    "违约概率",
    "预期损失",
    "资产证券化"
   ],
   "answer": 2,
   "explain": "<b>资产证券化</b>。先检查基础债务人还款来源，再看现金流分配顺序，不能只看证券名称。<br>资产证券化：把贷款等资产池的现金流转成可持有的证券。<br>违约概率：在指定期限和违约定义下债务人发生违约的可能性。<br>预期损失：简化模型下等于违约概率乘违约损失率再乘违约敞口。"
  },
  {
   "id": "U30-MC-02",
   "type": "mc",
   "lesson": "U30-L02",
   "kp": "FI-4",
   "diff": 2,
   "stem": "若放贷后立即转出全部风险，审查激励可能减弱，应关注追索条款。<br>这段话对应哪个概念？",
   "options": [
    "违约风险暴露",
    "发起人",
    "特殊目的载体"
   ],
   "answer": 1,
   "explain": "<b>发起人</b>。若放贷后立即转出全部风险，审查激励可能减弱，应关注追索条款。<br>发起人：最初形成或持有基础债权并安排转入证券化结构的一方。<br>特殊目的载体：为特定交易设立、持有资产并安排证券发行的载体。<br>违约风险暴露：违约发生时可能尚未偿付的风险金额。"
  },
  {
   "id": "U30-MC-03",
   "type": "mc",
   "lesson": "U30-L03",
   "kp": "FI-4",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>A special purpose vehicle holds the loans.</i><br>其中的核心术语指什么？",
   "options": [
    "特殊目的载体",
    "违约风险暴露",
    "抵押贷款支持证券"
   ],
   "answer": 0,
   "explain": "<b>特殊目的载体</b>。是否真正实现风险隔离取决于资产转让及法律安排，不能从名称判断。<br>特殊目的载体：为特定交易设立、持有资产并安排证券发行的载体。<br>抵押贷款支持证券：以住房等抵押贷款本金和利息为主要现金流来源的证券。<br>违约风险暴露：违约发生时可能尚未偿付的风险金额。"
  },
  {
   "id": "U30-MC-04",
   "type": "mc",
   "lesson": "U30-L04",
   "kp": "FI-4",
   "diff": 2,
   "stem": "次级先承担损失，优先级在保护耗尽后也可能受损，分层只是重新分配风险。<br>这段话对应哪个概念？",
   "options": [
    "分层份额",
    "预期损失",
    "特殊目的载体"
   ],
   "answer": 0,
   "explain": "<b>分层份额</b>。次级先承担损失，优先级在保护耗尽后也可能受损，分层只是重新分配风险。<br>特殊目的载体：为特定交易设立、持有资产并安排证券发行的载体。<br>分层份额：在同一资产池中拥有特定收款与损失顺序的一组权益。<br>预期损失：简化模型下等于违约概率乘违约损失率再乘违约敞口。"
  },
  {
   "id": "U30-MC-05",
   "type": "mc",
   "lesson": "U30-L05",
   "kp": "FI-4",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Additional protection against credit losses.",
   "options": [
    "credit enhancement",
    "tranche",
    "loss given default"
   ],
   "answer": 0,
   "explain": "<b>信用增级</b>。资产池100、优先层80时，剩余20可形成初始缓冲。<br>分层份额：在同一资产池中拥有特定收款与损失顺序的一组权益。<br>信用增级：通过超额抵押、准备金或次级保护等降低特定层级承担的信用损失。<br>违约损失率：已经违约的条件下，考虑回收后的损失占敞口比例。"
  },
  {
   "id": "U30-MC-06",
   "type": "mc",
   "lesson": "U30-L06",
   "kp": "FI-4",
   "diff": 2,
   "stem": "借款人在降息时提前还贷，会缩短收款时间并增加再投资压力。<br>这段话对应哪个概念？",
   "options": [
    "违约概率",
    "违约损失率",
    "抵押贷款支持证券"
   ],
   "answer": 2,
   "explain": "<b>抵押贷款支持证券</b>。借款人在降息时提前还贷，会缩短收款时间并增加再投资压力。<br>抵押贷款支持证券：以住房等抵押贷款本金和利息为主要现金流来源的证券。<br>违约概率：在指定期限和违约定义下债务人发生违约的可能性。<br>违约损失率：已经违约的条件下，考虑回收后的损失占敞口比例。"
  },
  {
   "id": "U30-MC-07",
   "type": "mc",
   "lesson": "U30-L07",
   "kp": "FI-5",
   "diff": 2,
   "stem": "一年期2%不能直接当作五年期2%，还应区分评级迁移和实际违约。<br>这段话对应哪个概念？",
   "options": [
    "预期损失",
    "违约概率",
    "违约损失率"
   ],
   "answer": 1,
   "explain": "<b>违约概率</b>。一年期2%不能直接当作五年期2%，还应区分评级迁移和实际违约。<br>违约概率：在指定期限和违约定义下债务人发生违约的可能性。<br>违约损失率：已经违约的条件下，考虑回收后的损失占敞口比例。<br>预期损失：简化模型下等于违约概率乘违约损失率再乘违约敞口。"
  },
  {
   "id": "U30-MC-08",
   "type": "mc",
   "lesson": "U30-L08",
   "kp": "FI-5",
   "diff": 2,
   "stem": "阅读研报用语：<br><i>Collateral reduces loss given default.</i><br>其中的核心术语指什么？",
   "options": [
    "违约损失率",
    "违约风险暴露",
    "信用增级"
   ],
   "answer": 0,
   "explain": "<b>违约损失率</b>。若100元最终按现值回收40元，损失率为60%，与违约发生频率不同。<br>信用增级：通过超额抵押、准备金或次级保护等降低特定层级承担的信用损失。<br>违约损失率：已经违约的条件下，考虑回收后的损失占敞口比例。<br>违约风险暴露：违约发生时可能尚未偿付的风险金额。"
  },
  {
   "id": "U30-MC-09",
   "type": "mc",
   "lesson": "U30-L09",
   "kp": "FI-5",
   "diff": 2,
   "stem": "循环授信客户在恶化时可能继续提款，因此不能总用今天的已使用额度代替。<br>这段话对应哪个概念？",
   "options": [
    "预期损失",
    "特殊目的载体",
    "违约风险暴露"
   ],
   "answer": 2,
   "explain": "<b>违约风险暴露</b>。循环授信客户在恶化时可能继续提款，因此不能总用今天的已使用额度代替。<br>特殊目的载体：为特定交易设立、持有资产并安排证券发行的载体。<br>违约风险暴露：违约发生时可能尚未偿付的风险金额。<br>预期损失：简化模型下等于违约概率乘违约损失率再乘违约敞口。"
  },
  {
   "id": "U30-MC-10",
   "type": "mc",
   "lesson": "U30-L10",
   "kp": "FI-5",
   "diff": 2,
   "stem": "哪项最符合这个定义？<br>Average probability weighted credit loss.",
   "options": [
    "credit enhancement",
    "expected loss",
    "mortgage backed security"
   ],
   "answer": 1,
   "explain": "<b>预期损失</b>。它是长期平均损失预算，集中违约时单期实际损失可远高于此。<br>信用增级：通过超额抵押、准备金或次级保护等降低特定层级承担的信用损失。<br>抵押贷款支持证券：以住房等抵押贷款本金和利息为主要现金流来源的证券。<br>预期损失：简化模型下等于违约概率乘违约损失率再乘违约敞口。"
  },
  {
   "id": "U30-CS-01",
   "type": "mc",
   "lesson": "U30-L10",
   "kp": "FI-5",
   "diff": 3,
   "stem": "对本案例「信用风险与资产证券化」，最合理的判断是什么？",
   "options": [
    "联合损失可能超过次级保护",
    "评级等于发行人兜底",
    "分层会消灭全部违约损失"
   ],
   "answer": 0,
   "explain": "联合损失可能超过次级保护。把贷款等资产池的现金流转成可持有的证券。先检查基础债务人还款来源，再看现金流分配顺序，不能只看证券名称。",
   "caseId": "main"
  },
  {
   "id": "U30-CS-02",
   "type": "mc",
   "lesson": "U30-L04",
   "kp": "FI-4",
   "diff": 2,
   "stem": "资产池100万元，次级先承担15万元，总损失22万元，优先层损失多少？",
   "options": [
    "4.2万元",
    "7万元",
    "5.6万元"
   ],
   "answer": 1,
   "explain": "(22)-15 ≈ 7 万元",
   "caseId": "main"
  },
  {
   "id": "U30-NUM-01",
   "kp": "FI-4",
   "type": "num",
   "lesson": "U30-L04",
   "stem": "资产池100万元，次级先承担15万元，总损失30万元，优先层损失多少？ 输入数值，保留两位小数。",
   "answer": 15.0,
   "tol": 0.00501,
   "unit": "万元",
   "explain": "(30)-15 ≈ 15 万元",
   "diff": 2
  },
  {
   "id": "U30-CS-03",
   "type": "mc",
   "lesson": "U30-L10",
   "kp": "FI-5",
   "diff": 2,
   "stem": "敞口500万元，违约概率2%，违约损失率40%，预期损失多少？",
   "options": [
    "3.2万元",
    "4.8万元",
    "4万元"
   ],
   "answer": 2,
   "explain": "500 × (2) ÷ 100 × 0.4 ≈ 4 万元",
   "caseId": "main"
  },
  {
   "id": "U30-NUM-02",
   "kp": "FI-5",
   "type": "num",
   "lesson": "U30-L10",
   "stem": "敞口500万元，违约概率5%，违约损失率40%，预期损失多少？ 输入数值，保留两位小数。",
   "answer": 10.0,
   "tol": 0.00501,
   "unit": "万元",
   "explain": "500 × (5) ÷ 100 × 0.4 ≈ 10 万元",
   "diff": 2
  },
  {
   "id": "U30-OPEN-01",
   "type": "open",
   "kp": "FI-5",
   "lesson": "U30-L10",
   "diff": 3,
   "stem": "一批房贷被分为优先和次级两层。若借款人受同一地区失业冲击，高评级层是否仍可能损失？请用两条证据回应「分层会消灭全部违约损失」，并指出还需要哪些数据。",
   "reference": "联合损失可能超过次级保护。<br>资产池本金100万元，次级15万元，中间层10万元，优先层75万元，损失自下而上吸收。<br>损失22万元时次级全损，中间层承担7万元，优先层尚未受损。<br>损失35万元时前两层耗尽，优先层也损失10万元。若大批借款人受同一冲击，独立违约模型会低估后一情景。<br>把违约与提前还款分开模拟，前者影响本金回收，后者改变收款时间和再投资条件。<br>可交付成果：预期损失计算；简单分层（tranche）现金流瀑布模拟"
  }
 ],
 "cards": [
  {
   "id": "U30-C-01",
   "lesson": "U30-L01",
   "front": "先检查基础债务人还款来源，再看现金流分配顺序，不能只看证券名称。<br>这里最相关的概念是什么？",
   "back": "<b>资产证券化</b> · securitization /sɪkˌjʊɹətəˈzeɪʃən/<br>把贷款等资产池的现金流转成可持有的证券。"
  },
  {
   "id": "U30-C-02",
   "lesson": "U30-L02",
   "front": "若放贷后立即转出全部风险，审查激励可能减弱，应关注追索条款。<br>这里最相关的概念是什么？",
   "back": "<b>发起人</b> · originator /ɝˈɪdʒəˌneɪtɝ/<br>最初形成或持有基础债权并安排转入证券化结构的一方。"
  },
  {
   "id": "U30-C-03",
   "lesson": "U30-L03",
   "front": "是否真正实现风险隔离取决于资产转让及法律安排，不能从名称判断。<br>这里最相关的概念是什么？",
   "back": "<b>特殊目的载体</b> · special purpose vehicle /ˈspɛʃəl ˈpɝpəs ˈvihɪkəl/<br>为特定交易设立、持有资产并安排证券发行的载体。"
  },
  {
   "id": "U30-C-04",
   "lesson": "U30-L04",
   "front": "次级先承担损失，优先级在保护耗尽后也可能受损，分层只是重新分配风险。<br>这里最相关的概念是什么？",
   "back": "<b>分层份额</b> · tranche /ˈtɹæntʃ/<br>在同一资产池中拥有特定收款与损失顺序的一组权益。"
  },
  {
   "id": "U30-C-05",
   "lesson": "U30-L05",
   "front": "资产池100、优先层80时，剩余20可形成初始缓冲。<br>这里最相关的概念是什么？",
   "back": "<b>信用增级</b> · credit enhancement /ˈkɹɛdət ɛnˈhænsmənt/<br>通过超额抵押、准备金或次级保护等降低特定层级承担的信用损失。"
  },
  {
   "id": "U30-C-06",
   "lesson": "U30-L06",
   "front": "借款人在降息时提前还贷，会缩短收款时间并增加再投资压力。<br>这里最相关的概念是什么？",
   "back": "<b>抵押贷款支持证券</b> · mortgage backed security /ˈmɔɹɡədʒ ˈbækt sɪkˈjʊɹəti/<br>以住房等抵押贷款本金和利息为主要现金流来源的证券。"
  },
  {
   "id": "U30-C-07",
   "lesson": "U30-L07",
   "front": "一年期2%不能直接当作五年期2%，还应区分评级迁移和实际违约。<br>这里最相关的概念是什么？",
   "back": "<b>违约概率</b> · probability of default /ˌpɹɑbəˈbɪləˌti əv dɪˈfɔlt/<br>在指定期限和违约定义下债务人发生违约的可能性。"
  },
  {
   "id": "U30-C-08",
   "lesson": "U30-L08",
   "front": "若100元最终按现值回收40元，损失率为60%，与违约发生频率不同。<br>这里最相关的概念是什么？",
   "back": "<b>违约损失率</b> · loss given default /ˈlɔs ˈɡɪvən dɪˈfɔlt/<br>已经违约的条件下，考虑回收后的损失占敞口比例。"
  },
  {
   "id": "U30-C-09",
   "lesson": "U30-L09",
   "front": "循环授信客户在恶化时可能继续提款，因此不能总用今天的已使用额度代替。<br>这里最相关的概念是什么？",
   "back": "<b>违约风险暴露</b> · exposure at default /ɪkˈspoʊʒɝ ˈæt dɪˈfɔlt/<br>违约发生时可能尚未偿付的风险金额。"
  },
  {
   "id": "U30-C-10",
   "lesson": "U30-L10",
   "front": "它是长期平均损失预算，集中违约时单期实际损失可远高于此。<br>这里最相关的概念是什么？",
   "back": "<b>预期损失</b> · expected loss /ɪkˈspɛktɪd ˈlɔs/<br>简化模型下等于违约概率乘违约损失率再乘违约敞口。"
  }
 ],
 "terms": [
  {
   "id": "T-U30-01",
   "kp": "FI-4",
   "lesson": "U30-L01",
   "zh": "资产证券化",
   "en": "securitization",
   "ipa": "/sɪkˌjʊɹətəˈzeɪʃən/",
   "def_zh": "把贷款等资产池的现金流转成可持有的证券。先检查基础债务人还款来源，再看现金流分配顺序，不能只看证券名称。",
   "def_en": "Conversion of pooled payments into securities.",
   "ex": "Securitization transforms loan payments into securities."
  },
  {
   "id": "T-U30-02",
   "kp": "FI-4",
   "lesson": "U30-L02",
   "zh": "发起人",
   "en": "originator",
   "ipa": "/ɝˈɪdʒəˌneɪtɝ/",
   "def_zh": "最初形成或持有基础债权并安排转入证券化结构的一方。若放贷后立即转出全部风险，审查激励可能减弱，应关注追索条款。",
   "def_en": "Institution creating or contributing loans.",
   "ex": "The originator screened borrowers."
  },
  {
   "id": "T-U30-03",
   "kp": "FI-4",
   "lesson": "U30-L03",
   "zh": "特殊目的载体",
   "en": "special purpose vehicle",
   "ipa": "/ˈspɛʃəl ˈpɝpəs ˈvihɪkəl/",
   "def_zh": "为特定交易设立、持有资产并安排证券发行的载体。是否真正实现风险隔离取决于资产转让及法律安排，不能从名称判断。",
   "def_en": "Entity established for a specific transaction.",
   "ex": "A special purpose vehicle holds the loans."
  },
  {
   "id": "T-U30-04",
   "kp": "FI-4",
   "lesson": "U30-L04",
   "zh": "分层份额",
   "en": "tranche",
   "ipa": "/ˈtɹæntʃ/",
   "def_zh": "在同一资产池中拥有特定收款与损失顺序的一组权益。次级先承担损失，优先级在保护耗尽后也可能受损，分层只是重新分配风险。",
   "def_en": "Class of claims with defined priority.",
   "ex": "The junior tranche absorbs losses first."
  },
  {
   "id": "T-U30-05",
   "kp": "FI-4",
   "lesson": "U30-L05",
   "zh": "信用增级",
   "en": "credit enhancement",
   "ipa": "/ˈkɹɛdət ɛnˈhænsmənt/",
   "def_zh": "通过超额抵押、准备金或次级保护等降低特定层级承担的信用损失。资产池100、优先层80时，剩余20可形成初始缓冲。",
   "def_en": "Additional protection against credit losses.",
   "ex": "Subordination provides credit enhancement."
  },
  {
   "id": "T-U30-06",
   "kp": "FI-4",
   "lesson": "U30-L06",
   "zh": "抵押贷款支持证券",
   "en": "mortgage backed security",
   "ipa": "/ˈmɔɹɡədʒ ˈbækt sɪkˈjʊɹəti/",
   "def_zh": "以住房等抵押贷款本金和利息为主要现金流来源的证券。借款人在降息时提前还贷，会缩短收款时间并增加再投资压力。",
   "def_en": "Security backed by mortgage payments.",
   "ex": "Refinancing changes mortgage backed security payments."
  },
  {
   "id": "T-U30-07",
   "kp": "FI-5",
   "lesson": "U30-L07",
   "zh": "违约概率",
   "en": "probability of default",
   "ipa": "/ˌpɹɑbəˈbɪləˌti əv dɪˈfɔlt/",
   "def_zh": "在指定期限和违约定义下债务人发生违约的可能性。一年期2%不能直接当作五年期2%，还应区分评级迁移和实际违约。",
   "def_en": "Chance of default over a stated horizon.",
   "ex": "The probability of default rose in recession."
  },
  {
   "id": "T-U30-08",
   "kp": "FI-5",
   "lesson": "U30-L08",
   "zh": "违约损失率",
   "en": "loss given default",
   "ipa": "/ˈlɔs ˈɡɪvən dɪˈfɔlt/",
   "def_zh": "已经违约的条件下，考虑回收后的损失占敞口比例。若100元最终按现值回收40元，损失率为60%，与违约发生频率不同。",
   "def_en": "Fraction lost conditional on default.",
   "ex": "Collateral reduces loss given default."
  },
  {
   "id": "T-U30-09",
   "kp": "FI-5",
   "lesson": "U30-L09",
   "zh": "违约风险暴露",
   "en": "exposure at default",
   "ipa": "/ɪkˈspoʊʒɝ ˈæt dɪˈfɔlt/",
   "def_zh": "违约发生时可能尚未偿付的风险金额。循环授信客户在恶化时可能继续提款，因此不能总用今天的已使用额度代替。",
   "def_en": "Amount exposed when default occurs.",
   "ex": "Further borrowing increases exposure at default."
  },
  {
   "id": "T-U30-10",
   "kp": "FI-5",
   "lesson": "U30-L10",
   "zh": "预期损失",
   "en": "expected loss",
   "ipa": "/ɪkˈspɛktɪd ˈlɔs/",
   "def_zh": "简化模型下等于违约概率乘违约损失率再乘违约敞口。它是长期平均损失预算，集中违约时单期实际损失可远高于此。",
   "def_en": "Average probability weighted credit loss.",
   "ex": "Expected loss combines frequency and severity."
  }
 ],
 "cases": {
  "main": "一批房贷被分为优先和次级两层。若借款人受同一地区失业冲击，高评级层是否仍可能损失？<br>以下为教学模拟，按各题独立给定的数据作答。"
 },
 "summary": "<h1>信用风险与资产证券化</h1><p>一批房贷被分为优先和次级两层。若借款人受同一地区失业冲击，高评级层是否仍可能损失？</p><div class=\"tip\">联合损失可能超过次级保护。</div><p><b>资产证券化</b>　把贷款等资产池的现金流转成可持有的证券。</p><p><b>发起人</b>　最初形成或持有基础债权并安排转入证券化结构的一方。</p><p><b>特殊目的载体</b>　为特定交易设立、持有资产并安排证券发行的载体。</p><p><b>分层份额</b>　在同一资产池中拥有特定收款与损失顺序的一组权益。</p><p><b>信用增级</b>　通过超额抵押、准备金或次级保护等降低特定层级承担的信用损失。</p><p><b>抵押贷款支持证券</b>　以住房等抵押贷款本金和利息为主要现金流来源的证券。</p><p><b>违约概率</b>　在指定期限和违约定义下债务人发生违约的可能性。</p><p><b>违约损失率</b>　已经违约的条件下，考虑回收后的损失占敞口比例。</p><p><b>违约风险暴露</b>　违约发生时可能尚未偿付的风险金额。</p><p><b>预期损失</b>　简化模型下等于违约概率乘违约损失率再乘违约敞口。</p><p>资产池100万元，次级先承担15万元，总损失22万元，优先层损失多少？</p><div class=\"formula\">(22)-15 ≈ 7 万元</div><p>敞口500万元，违约概率2%，违约损失率40%，预期损失多少？</p><div class=\"formula\">500 × (2) ÷ 100 × 0.4 ≈ 4 万元</div><h3>案例复盘 · 教学模拟</h3><p>资产池本金100万元，次级15万元，中间层10万元，优先层75万元，损失自下而上吸收。</p><p>损失22万元时次级全损，中间层承担7万元，优先层尚未受损。</p><p>损失35万元时前两层耗尽，优先层也损失10万元。若大批借款人受同一冲击，独立违约模型会低估后一情景。</p><p>把违约与提前还款分开模拟，前者影响本金回收，后者改变收款时间和再投资条件。</p>",
 "weekend": {
  "minutes": 90,
  "html": "<h3>预期损失计算；简单分层（tranche）现金流瀑布模拟</h3><p>先用以下模拟数据做两个独立的单元测试，再接入真实材料。公式中 x 代表题目变化的参数，** 表示乘方。</p><p>资产池100万元，次级先承担15万元，总损失22万元，优先层损失多少？</p><pre>x-15</pre><p>(22)-15 ≈ 7 万元</p><details><summary>资产池100万元，次级先承担15万元，总损失30万元，优先层损失多少？</summary>(30)-15 ≈ 15 万元</details><p>敞口500万元，违约概率2%，违约损失率40%，预期损失多少？</p><pre>500*x/100*0.4</pre><p>500 × (2) ÷ 100 × 0.4 ≈ 4 万元</p><details><summary>敞口500万元，违约概率5%，违约损失率40%，预期损失多少？</summary>500 × (5) ÷ 100 × 0.4 ≈ 10 万元</details><h3>研究记录</h3><p>一批房贷被分为优先和次级两层。若借款人受同一地区失业冲击，高评级层是否仍可能损失？</p><p>列出原始数据、观察日期、计量单位和缺失项。改变一个假设，比较结论。将计算与解释分开保存，记录哪条证据会使你改变判断。</p>"
 },
 "sources": [
  [
   "Federal Reserve · Residential Mortgage-Backed Securities",
   "https://www.federalreserve.gov/boarddocs/supmanual/trading/4000p1.pdf#page=66"
  ]
 ],
 "refs": "链接供案例背景或方法延伸阅读。练习数据均为模拟，未代表实际成交或投资建议。"
};
