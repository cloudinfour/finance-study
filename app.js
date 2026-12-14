/* 财经学习 App —— 离线 PWA。数据全部存在本机 localStorage。 */
(function () {
  "use strict";
  const FIN = window.FIN;
  const KEY = "finapp.v1";
  const DAY = 86400000;
  const $ = (s, el = document) => el.querySelector(s);
  const app = $("#app");

  // ---------- 状态 ----------
  const blank = () => ({ lessons: {}, ans: {}, srs: {}, weekend: {}, drafts: {}, notes: {}, goal:20, plan:{}, last: null, activity: {}, created: Date.now() });
  const PREV = KEY + ".previous";
  const dict = x => x && typeof x === "object" && !Array.isArray(x);
  function validate(x) {
    const time = n => Number.isFinite(n) && n >= 0;
    const count = n => Number.isSafeInteger(n) && n >= 0;
    const rules = {
      lessons: time, weekend: time, activity: count,
      notes: v => typeof v === "string", drafts: v => typeof v === "string",
      ans: a => dict(a) && count(a.n) && typeof a.ok === "boolean" && time(a.last)
        && (a.first === undefined || typeof a.first === "boolean") && (a.correct === undefined || (count(a.correct) && count(a.tracked) && a.correct <= a.tracked && a.tracked <= a.n)),
      srs: c => dict(c) && time(c.due) && time(c.ivl) && time(c.ef) && count(c.reps)
    };
    if (!dict(x) || !time(x.created) || !(x.last === null || typeof x.last === "string")) throw Error();
    const state = { ...blank(), last:x.last, created:x.created };
    for (const [k, valid] of Object.entries(rules)) {
      if (["drafts","notes"].includes(k) && x[k] === undefined) continue;
      if (!dict(x[k]) || Object.entries(x[k]).some(([id,v]) => id in Object.prototype || !valid(v))) throw Error();
      state[k] = x[k];
    }
    if ([10,20,30,45,60].includes(x.goal)) state.goal = x.goal;
    if (dict(x.plan) && typeof x.plan.date === "string" && ["quiz","cards","lessons"].every(k => count(x.plan[k]))) {
      state.plan = {date:x.plan.date,quiz:x.plan.quiz,cards:x.plan.cards,lessons:x.plan.lessons};
    }
    return state;
  }
  let S = blank(), blocked = false;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw !== null) S = validate(JSON.parse(raw));
  } catch { blocked = true; }
  function save() {
    try {
      if (blocked) throw Error();
      localStorage.setItem(KEY, JSON.stringify(S));
      return true;
    } catch { toast("进度未保存，请导出备份并检查存储空间"); return false; }
  }
  function replaceState(next, action) {
    const summary = x => `${Object.keys(x.lessons).length} 节课、${Object.keys(x.ans).length} 道题、${Object.keys(x.srs).length} 张卡`;
    if (!confirm(`${action}？\n当前：${summary(S)}\n替换为：${summary(next)}\n会保留替换前的本机记录，供撤销一次。`)) return;
    try {
      if (!blocked) localStorage.setItem(PREV, JSON.stringify(S));
      else {
        const raw = localStorage.getItem(KEY);
        if (raw !== null) localStorage.setItem(KEY + ".unreadable", raw);
      }
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch { return toast("写入失败，未替换当前进度"); }
    S = next; blocked = false; vMe(); toast("进度已更新");
  }
  const dayKey = (t = Date.now()) => { const d = new Date(t); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); };
  const bump = () => { const k = dayKey(); S.activity[k] = (S.activity[k] || 0) + 1; };

  // ---------- 内容索引 ----------
  const CAT = FIN.catalog;                       // 全部 61 单元目录
  const U = FIN.units;                           // 已发布单元
  const published = CAT.units.filter(u => U[u.id]);
  const allQ = {}, allTerms = {}, allCards = {}, lessonUnit = {};
  published.forEach(cu => {
    const u = U[cu.id];
    u.lessons.forEach(l => lessonUnit[l.id] = u.id);
    u.questions.forEach(q => { q.unitId = u.id; allQ[q.id] = q; });
    u.terms.forEach(t => { t.unit = u.id; allTerms[t.id] = t; });
    u.cards.forEach(c => { c.unit = u.id; allCards[c.id] = c; });
  });
  const quizQs = uid => U[uid].questions.filter(q => !q.check);
  const lessonDone = id => !!S.lessons[id];
  const unitLessonsDone = uid => U[uid].lessons.filter(l => lessonDone(l.id)).length;
  const unitAcc = uid => {
    const qs = quizQs(uid).filter(q => q.type !== "open" && S.ans[q.id]);
    if (!qs.length) return null;
    return qs.filter(q => S.ans[q.id].ok).length / qs.length;
  };
  const unitStatus = uid => {
    if (!U[uid]) return { k: "na", t: "未发布" };
    const n = U[uid].lessons.length, d = unitLessonsDone(uid);
    const answered = quizQs(uid).filter(q => S.ans[q.id]).length, total = quizQs(uid).length;
    const acc = unitAcc(uid);
    if (d === 0 && !answered) return { k: "new", t: "未开始" };
    if (d < n || answered < total) return { k: "doing", t: `学习中 ${d}/${n}节 · 练习 ${answered}/${total}` };
    if (acc !== null && acc < 0.8) return { k: "weak", t: `需巩固 · 客观题正确率 ${Math.round(acc * 100)}%` };
    return { k: "done", t: `已掌握 · 客观题正确率 ${Math.round((acc || 1) * 100)}%` };
  };

  // ---------- 间隔复习（简化 SM-2） ----------
  const unlock = (id) => { if (!S.srs[id]) S.srs[id] = { due: Date.now(), ivl: 0, ef: 2.5, reps: 0 }; };
  function grade(id, g) { // 0 忘了 1 模糊 2 记得 3 简单
    const c = S.srs[id] || { due: 0, ivl: 0, ef: 2.5, reps: 0 };
    if (g === 0) { c.reps = 0; c.ivl = 0; c.ef = Math.max(1.3, c.ef - 0.2); c.due = Date.now() + 10 * 60000; }
    else {
      if (g === 1) { c.ivl = Math.max(1, c.ivl * 1.2); c.ef = Math.max(1.3, c.ef - 0.15); }
      else if (g === 2) c.ivl = c.reps === 0 ? 1 : c.reps === 1 ? 3 : c.ivl * c.ef;
      else { c.ivl = c.reps === 0 ? 2 : c.reps === 1 ? 5 : c.ivl * c.ef * 1.3; c.ef = Math.min(3, c.ef + 0.15); }
      c.reps++; c.due = Date.now() + c.ivl * DAY;
    }
    S.srs[id] = c;
  }
  const dueItems = () => Object.keys(S.srs).filter(id => S.srs[id].due <= Date.now() && itemExists(id))
    .sort((a, b) => S.srs[a].due - S.srs[b].due);
  const itemExists = id => { const [k, ...r] = id.split(":"); const x = r.join(":");
    return k === "T" ? !!allTerms[x] : k === "C" ? !!allCards[x] : k === "Q" ? !!allQ[x] : false; };
  const wrongList = () => Object.keys(S.ans).filter(id => allQ[id] && !S.ans[id].ok);

  function completeLesson(lid) {
    if (!S.lessons[lid]) {
      S.lessons[lid] = Date.now(); bump();
      const u = U[lessonUnit[lid]];
      daily().lessons += u.lessons.find(l => l.id === lid).minutes;
      u.terms.filter(t => t.lesson === lid).forEach(t => unlock("T:" + t.id));
      u.cards.filter(c => c.lesson === lid).forEach(c => unlock("C:" + c.id));
    }
    S.last = lid; return save();
  }
  function record(q, ok) {
    const a = S.ans[q.id] || { n: 0 };
    if (!a.n) a.first = ok;
    if (a.n === 1 && a.first === undefined) a.first = a.ok;
    if (a.tracked === undefined) { a.tracked = a.n ? 1 : 0; a.correct = a.ok ? 1 : 0; }
    a.tracked++; a.correct += Number(ok);
    a.n++; a.ok = ok; a.last = Date.now(); S.ans[q.id] = a; bump();
    if (!q.check) daily().quiz++;
    if (!ok && !q.check) unlock("Q:" + q.id);
    return save();
  }

  // ---------- 小工具 ----------
  function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove("show"), 2200); }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const diff = d => "★".repeat(d || 1);
  function streak() { let n = 0, t = Date.now(); if (!S.activity[dayKey(t)]) t -= DAY; while (S.activity[dayKey(t)]) { n++; t -= DAY; } return n; }
  function view(html, tab) {
    app.innerHTML = (blocked ? '<p role="alert">本机进度读取失败，已暂停自动保存。请在「我的」恢复备份。</p>' : '') + html; window.scrollTo(0, 0);
    document.querySelectorAll("nav a").forEach(a => a.classList.toggle("on", a.dataset.tab === tab));
    const n = dueItems().length, b = $("#revBadge"); b.textContent = n; b.style.display = n ? "" : "none";
  }
  function quickPool() {
    return published.flatMap(c => quizQs(c.id)).filter(q => q.type !== "open" && lessonDone(q.lesson));
  }
  function nextStep() {
    const uid = Object.hasOwn(lessonUnit, S.last) && lessonUnit[S.last];
    if (uid && !lessonDone(S.last)) {
      const l = U[uid].lessons.find(x => x.id === S.last);
      return { unit:uid, href: "#/lesson/" + l.id, title: `${uid} · ${l.title}`, sub: `约 ${l.minutes} 分钟`, label: "接着上次学" };
    }
    const weak = published.find(c => unitStatus(c.id).k === "weak");
    if (weak) return { unit:weak.id, href:"#/quiz/wrong", title:weak.id + " · 巩固错题", sub:"客观题正确率达到 80% 即可掌握", label:"优先复练" };
    for (const cu of published) {
      const u = U[cu.id];
      const l = u.lessons.find(x => !lessonDone(x.id));
      if (l) return { unit:u.id, href: "#/lesson/" + l.id, title: `${u.id} · ${l.title}`, sub: `约 ${l.minutes} 分钟 · 第 ${u.lessons.indexOf(l) + 1}/${u.lessons.length} 节`, label: unitLessonsDone(u.id) ? "继续学习" : "开始学习" };
      const left = quizQs(u.id).filter(q => !S.ans[q.id]).length;
      if (left) return { unit:u.id, href: "#/quiz/" + u.id, title: `${u.id} 单元练习`, sub: `还剩 ${left} 题 · 可分几次做完`, label: "做练习" };
    }
    const nxt = CAT.units.find(u => !U[u.id]);
    return nxt ? { href: "#/map", title: `${nxt.id} ${nxt.title} 尚未发布`, sub: "已发布的单元都学完了，先把复习清零吧", label: "下一单元" } : null;
  }

  // ---------- 视图：今天 ----------
  // 计划以标准用时计量，随堂题已包含在微课时长内。
  function daily() {
    if (S.plan.date !== dayKey()) {
      S.plan = { date:dayKey(), lessons:0, cards:0, quiz:0 };
    }
    return S.plan;
  }
  function vToday() {
    const d = new Date(), day = daily(), due = dueItems().length, wrong = wrongList().length;
    const quick = Math.min(3, quickPool().length);
    const first = published.flatMap(c => U[c.id].lessons).find(l => quizQs(lessonUnit[l.id]).some(q => q.type !== "open" && q.lesson === l.id));
    const unlock = first ? "第 "+(U[lessonUnit[first.id]].lessons.indexOf(first)+1)+" 节解锁" : "暂无题目";
    const ns = nextStep();
    const unit = U[ns?.unit] || U[published[0]?.id];
    const done = day.lessons + day.quiz + day.cards / 3;
    const left = Math.max(0, S.goal - done);
    const questionDue = dueItems().filter(id => id.startsWith("Q:")).length;
    const reviews = Math.min(due - questionDue, 20, Math.round(left * 3));
    const pendingQuiz = ns?.href.startsWith("#/quiz/");
    const practice = pendingQuiz || day.quiz >= 3 ? 0 : Math.max(0, Math.min(quick, 3-day.quiz, Math.floor(left - reviews / 3 + 1e-8)));
    const remaining = published.flatMap(c => U[c.id].lessons).filter(l => !lessonDone(l.id));
    const resume = remaining.find(l => l.id === S.last);
    if (resume) remaining.unshift(...remaining.splice(remaining.indexOf(resume),1));
    let minutes = 0, count = 0;
    const budget = pendingQuiz ? 0 : left - reviews / 3 - practice;
    for (const l of remaining) {
      if (budget <= 0 || minutes >= budget || (count && minutes + l.minutes > budget)) break;
      minutes += l.minutes; count++;
    }
    const tasks = [];
    function task(link, title, time) {
      tasks.push(`<a class="task" href="${link}"><span>${title}</span><small>约 ${time} 分钟　›</small></a>`);
    }
    if (reviews) task("#/review?n="+reviews, `复习 ${reviews} 张到期卡`, Math.ceil(reviews / 3));
    if (count) task("#/lesson/" + remaining[0].id, `学习 ${count} 节微课`, minutes);
    if (practice) task("#/quiz/quick?n="+practice, `随手练 ${practice} 题`, practice);
    if (!pendingQuiz && questionDue && !practice && !count && left > reviews / 3) task("#/review","复习到期题目",questionDue);
    if (pendingQuiz && left > reviews / 3) {
      const wrongOnly = ns.href === "#/quiz/wrong";
      const available = wrongOnly ? wrong : quizQs(ns.unit).filter(q => !S.ans[q.id]).length;
      const num = Math.min(available,Math.ceil(left - reviews / 3));
      if (num) task(ns.href+"?n="+num, (wrongOnly ? "重做错题" : "单元练习")+" "+num+" 题",num);
    }
    const wk = published.find(c => unitLessonsDone(c.id) === U[c.id].lessons.length && !S.weekend[c.id]);
    const title = ns?.title.replace(/^U\d+ · /,"") || "所有单元已学完";
    view(`<section class="dashboard">
<header class="dayhead"><div><div class="muted small">${d.getMonth()+1}月${d.getDate()}日 · 星期${"日一二三四五六"[d.getDay()]}</div><h1>今天</h1></div><span class="streak">连续学习 ${streak()} 天</span></header>
<a class="card hero course" href="${ns?.href || '#/review'}">
<svg class="art" viewBox="0 0 146 132" aria-hidden="true">
<g fill="#75e2b3">${[13,22,35,53,76,108].map((h,i)=>`<rect opacity="${.15+i*.072}" x="${i*22+8}" y="${132-h}" width="15" height="${h}" rx="3"/>`).join("")}</g>
<path d="M1 103 Q78 98 123 12" fill="none" stroke="#f2d58b" stroke-width="2.5"/><circle cx="123" cy="12" r="5" fill="#ffe6a8"/></svg>
<div class="lbl">${ns?.unit ? esc(unit.id+"　"+unit.title) : "学习进度"}</div><h2>${esc(title)}</h2>
<div class="small">${ns?.sub || '复习已学内容'}</div><b>${ns?.label || "去复习"}　→</b></a>
<section class="card schedule">
<div class="line"><h3>今日计划</h3><label class="goal">目标 <select id="goal" aria-label="每日目标分钟">${[10,20,30,45,60].map(v=>`<option value="${v}" ${S.goal===v?"selected":""}>${v} 分钟</option>`).join("")}</select></label></div>
<progress aria-label="今日学习进度" value="${Math.min(done,S.goal)}" max="${S.goal}"></progress>
<div class="muted small">${left ? "已完成约 "+Number(done.toFixed(1))+" 分钟 · 按任务估算" : "今日目标已完成 ✓"}</div>
${tasks.join("") || (left ? '<a class="task" href="#/map">暂无待办，回顾已学课程　›</a>' : "")}
</section>
<a class="card lablink" href="#/calc/fv"><span class="labicon">ƒx</span><div class="grow"><b>金融计算器</b><div class="muted small">复利增长 · 折现现值 · 房贷月供</div></div>›</a>
<div class="grid2 shortcuts">
<a class="card stat" href="#/review">到期复习<b>${due} 张</b></a>
<a class="card stat" href="${quick ? '#/quiz/quick' : ns?.href || '#/map'}">随手练<b>${quick ? quick+' 题' : unlock}</b></a>
<a class="card stat" href="#/wrong">错题本<b>${wrong} 道</b></a>
<a class="card stat" href="#/map">已发布<b>${published.length}/${CAT.units.length} 单元</b></a></div>
${unit ? `<a class="card" href="#/unit/${unit.id}"><div class="line"><b>${esc(unit.title)}</b><span class="small">${unitLessonsDone(unit.id)}/${unit.lessons.length} 节　›</span></div><progress aria-label="微课进度" value="${unitLessonsDone(unit.id)}" max="${unit.lessons.length}"></progress><div class="small muted">${unitStatus(unit.id).t}</div></a>` : ""}
${wk ? `<a class="card" href="#/weekend/${wk.id}">周末代码实验 · ${wk.id}　›</a>` : ""}</section>`, "today");
    $("#goal").onchange = e => { S.goal = Number(e.target.value); save(); vToday(); };
  }
  // U01 互动实验
  const labs = {
    fv: ["复利增长","初始本金","年利率","到期本息",10000,5,10,"按年复利，不追加本金。终值 = 本金 × (1 + 年利率)ⁿ。"],
    pv: ["折现现值","未来金额","年折现率","今天的价值",10000,5,10,"未来一次收款。现值 = 未来金额 ÷ (1 + 年折现率)ⁿ。"],
    loan: ["房贷月供","贷款本金","名义年利率","每月还款",1200000,4.1,30,"按月等额本息，利率固定，不含税费。月利率 = 年利率 ÷ 12，首期在一个月后支付。"]
  };
  const lessonLabs = {"U01-L04":"fv","U01-L05":"fv","U01-L06":"pv","U01-L09":"loan"};
  const money = x => x.toLocaleString("zh-CN",{minimumFractionDigits:2,maximumFractionDigits:2});
  function vCalc(mode,query) {
    if (!Object.hasOwn(labs,mode)) mode = "fv";
    const source = new URLSearchParams(query).get("from");
    const from = Object.hasOwn(lessonLabs,source) ? source : null;
    const [name,amountLabel,rateLabel,resultLabel,initial,rate,years,hint] = labs[mode];
    const loan = mode === "loan";
    const limit = loan ? 50 : 80;
    view(`<header class="top"><a class="back" href="${from ? '#/lesson/'+from : '#/today'}">‹ 返回${from ? '微课' : '今天'}</a><h1>金融计算器</h1></header>
<div class="modes">${Object.entries(labs).map(([id,l])=>`<a href="#/calc/${id}${from ? '?from='+from : ''}" ${mode===id?'aria-current="page"':''}>${l[0]}</a>`).join("")}</div>
<section id="result" class="card hero" aria-live="polite"></section>
<form class="card inputs">
<div class="line"><b>调整参数</b><button type="reset">恢复示例</button></div>
<label>${amountLabel}（元）<input id="principal" type="number" inputmode="decimal" min="0.01" max="10000000000" step="any" required value="${initial}"></label>
<div class="grid2"><label>${rateLabel}（%）<input id="rate" type="number" inputmode="decimal" min="0" max="100" step="any" required value="${rate}"></label>
<label>期限（年）<input id="years" type="number" inputmode="numeric" min="1" max="${limit}" required value="${years}"></label></div>
<input type="range" aria-label="调整期限" min="1" max="${limit}" value="${years}" id="spanYears">
<div class="line muted small"><span>1 年</span><span>${limit} 年</span></div>
</form><div class="muted small">${hint} 金额保留两位小数，合计按未取整金额计算。</div>`,"today");
    const form = $(".inputs"), out = $("#result");
    function draw() {
      const [a,r,n] = ["principal","rate","years"].map(id => $("#"+id).valueAsNumber);
      if (!form.checkValidity()) {
        out.textContent = `请输入 0.01 元至 100 亿元的金额、0 至 100% 的利率，以及 1 至 ${limit} 的整年数。`;
        return;
      }
      $("#spanYears").value = n;
      const i = r / 1200;
      const discount = m => -Math.expm1(-m*Math.log1p(i));
      const payment = i ? a*i/discount(n*12) : a/(n*12);
      const valueAt = t => loan ? (i ? a*discount((n-t)*12)/discount(n*12) : a*(1-t/n)) :
        a*Math.pow(1+r/100,mode==="pv" ? -t : t);
      const end = valueAt(n);
      const total = loan ? payment*n*12 : end;
      const points = Array.from({length:n+1},(_,t)=>[300*t/n,76-68*valueAt(t)/Math.max(a,end)]);
      const ds = points.map(([x,y])=>x.toFixed(2)+","+y.toFixed(2)).join(" ");
      out.innerHTML = `<div class="small">${resultLabel}（元）</div><strong id="amount">${money(loan ? payment : end)}</strong>
<div class="small">${loan ? '总利息' : mode==="fv" ? '累计利息' : '折现金额差'}　${money(Math.abs(total-a))} 元</div>
${loan ? `<div class="small">还款总额　${money(total)} 元</div>` : ""}
<svg viewBox="0 0 300 80" aria-hidden="true"><polygon points="0,80 ${ds} 300,80" fill="#71deac" opacity=".22"/><polyline points="${ds}" fill="none" stroke="#ffe5a1" stroke-width="2.5"/></svg>
<div class="line small"><span>${loan ? "剩余本金" : mode==="pv" ? "不同期限的现值" : "本息变化"}</span><span>0 → ${n} 年</span></div>`;
    }
    form.oninput = e => { if (e.target.id==="spanYears") $("#years").value=e.target.value; draw(); };
    form.onreset = () => setTimeout(draw,0);
    form.onsubmit = e => e.preventDefault();
    draw();
  }
  // ---------- 视图：地图 ----------
  function vMap() {
    let h = `<header class="top"><h1>知识地图</h1><span class="muted">${CAT.units.length} 个单元 · ${CAT.points} 个知识点 · 4 个阶段</span></header>`;
    for (const st of Object.keys(CAT.stages)) {
      const s = CAT.stages[st];
      h += `<h3 class="stage">阶段 ${st} · ${esc(s.title)}<br><span class="muted small">例子市场：${esc(s.market)}</span></h3>`;
      CAT.units.filter(u => String(u.stage) === st).forEach(u => {
        const s2 = unitStatus(u.id);
        h += `<a class="row ${s2.k}" ${U[u.id] ? `href="#/unit/${u.id}"` : ""}>
<div class="uid">${u.id}</div><div class="grow"><div class="h">${esc(u.title)}</div><div class="muted small">${esc(U[u.id]?.opening || u.case)}</div><div class="chip ${s2.k}">${s2.t}</div></div></a>`;
      });
    }
    view(h, "map");
  }

  // ---------- 视图：单元 ----------
  function vUnit(uid) {
    const u = U[uid]; if (!u) return vMap();
    const cu = CAT.units.find(x => x.id === uid), st = unitStatus(uid);
    view(`
<header class="top"><a class="back" href="#/map">‹ 地图</a><h1>${u.id} ${esc(u.title)}</h1><div class="muted">${esc(u.subtitle)} · ${esc(u.tagline)}</div><div class="chip ${st.k}">${st.t}</div></header>
<div class="card"><div class="lbl">主线案例</div>${esc(u.opening || cu.case)}<div class="muted small">知识点：${cu.points.map(p => p.id + " " + p.zh).join("、")}</div></div>
<h3>微课</h3>
${u.lessons.map((l, i) => `<a class="row ${lessonDone(l.id) ? "done" : ""}" href="#/lesson/${l.id}"><div class="uid">${lessonDone(l.id) ? "✓" : i + 1}</div><div class="grow"><div class="h">${esc(l.title)}</div><div class="muted small">约 ${l.minutes} 分钟</div></div></a>`).join("")}
<h3>巩固</h3>
<p class="small muted">完成全部微课和练习，客观题最近正确率达到 80% 即为已掌握。随堂检查和开放题不计分。</p>
<div class="btns">
<a class="btn" href="#/quiz/${uid}">单元练习（${quizQs(uid).length} 题）</a>
<a class="btn" href="#/summary/${uid}">一页纸总结</a>
<a class="btn" href="#/terms?u=${uid}">本单元词条（${u.terms.length}）</a>
<a class="btn" href="#/weekend/${uid}">💻 周末代码实验${S.weekend[uid] ? " ✓" : ""}</a>
<a class="btn ghost" href="#/sources/${uid}">案例来源</a>
</div>`, "map");
  }

  // ---------- 题目渲染 ----------
  function renderQ(q, host, onDone) {
    const caseHtml = q.caseId ? `<div class="case">${U[q.unitId].cases[q.caseId]}</div>` : "";
    const head = `${caseHtml}<div class="qmeta">${q.check ? "随堂检查" : q.type === "num" ? "计算题" : q.type === "open" ? "开放题" : q.caseId ? "案例题" : "单选题"} · ${diff(q.diff)}</div><div class="stem">${q.stem}</div>`;
    if (q.type === "mc") {
      host.innerHTML = head + `<div class="opts">${q.options.map((o, i) => `<button class="opt" data-i="${i}"><b>${"ABC"[i]}.</b> ${o}</button>`).join("")}</div><div class="fb"></div>`;
      host.querySelectorAll(".opt").forEach(b => b.onclick = () => {
        if (host.dataset.done) return; host.dataset.done = 1;
        const i = +b.dataset.i, ok = i === q.answer;
        host.querySelectorAll(".opt").forEach((x, j) => { if (j === q.answer) x.classList.add("right"); else if (j === i) x.classList.add("wrong"); });
        $(".fb", host).innerHTML = `<div class="${ok ? "okfb" : "badfb"}">${ok ? "✓ 正确" : "✗ 答错了，正确答案是 " + "ABC"[q.answer]}</div><div class="exp">${q.explain}</div>`;
        record(q, ok); onDone && onDone(ok);
      });
    } else if (q.type === "num") {
      host.innerHTML = head + `<div class="numrow"><input type="number" inputmode="decimal" step="any" placeholder="输入答案"><span>${esc(q.unit || "")}</span><button class="btn small">提交</button><button type="button" class="sign" aria-label="切换正负号">±</button></div><div class="fb"></div>`;
      const inp = $("input", host);
      $(".sign",host).onclick = () => {
        if (host.dataset.done) return;
        if (!inp.value) return toast("请先输入数字，再点 ± 切换正负");
        inp.value = String(-Number(inp.value));
      };
      $("button", host).onclick = () => {
        if (host.dataset.done || inp.value === "") return; host.dataset.done = 1; inp.readOnly = true;
        const ok = Math.abs(parseFloat(inp.value) - q.answer) <= q.tol;
        $(".fb", host).innerHTML = `<div class="${ok ? "okfb" : "badfb"}">${ok ? "✓ 正确" : "✗ 参考答案 " + q.answer + " " + (q.unit || "")}</div><div class="exp">${q.explain}</div>`;
        record(q, ok); onDone && onDone(ok);
      };
    } else {
      host.innerHTML = head + `<textarea rows="4" placeholder="先写下你的要点（可选，自动保存，含在导出文件中）"></textarea><button class="btn small">查看参考思路</button><div class="fb"></div>`;
      const draft = $("textarea", host);
      draft.value = S.drafts[q.id] || "";
      draft.oninput = () => { S.drafts[q.id] = draft.value; save(); };
      $("button", host).onclick = () => {
        if (host.dataset.shown) return; host.dataset.shown = 1;
        $(".fb", host).innerHTML = `<div class="exp">${q.reference}</div><div class="muted small">对照参考思路，你答到要点了吗？</div><div class="btns row2"><button class="btn small" data-ok="1">答到了</button><button class="btn small ghost" data-ok="0">没答好</button></div>`;
        host.querySelectorAll("[data-ok]").forEach(b => b.onclick = () => { if (host.dataset.done) return; host.dataset.done = 1; const ok = b.dataset.ok === "1"; if (record(q, ok)) toast(ok ? "已记录" : "已加入错题本"); onDone && onDone(ok); });
      };
    }
  }

  // ---------- 视图：微课 ----------
  function termLabel(t) {
    return `<span class="ipa" data-word="${esc(t.id)}" lang="en-US">${esc(t.ipa)}</span>`;
  }
  function annotateLesson(u, l) {
    const article = $("article.lesson");
    const extra = [];
    const walker = document.createTreeWalker(article, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) {
      if (!walker.currentNode.parentElement.closest("code,pre,svg")) nodes.push(walker.currentNode);
    }
    const marked = new Set();
    const words = u.terms.map(t => ({t, key:t.en.split(" (")[0]})).sort((a,b)=>b.key.length-a.key.length);
    for (const node of nodes) {
      const hits = [];
      for (const {t,key} of words) {
        if (marked.has(t)) continue;
        const value=node.data.toLowerCase();
        let at=value.indexOf(key.toLowerCase());
        while (at>=0 && (/[a-z]/i.test(value[at-1]||"") || /[a-z]/i.test(value[at+key.length]||"")))
          at=value.indexOf(key.toLowerCase(),at+1);
        if (at<0) continue;
        if (hits.some(h=>at<h.end && at+key.length>h.at)) continue;
        marked.add(t); hits.push({at,end:at+key.length,t});
      }
      for (const {end,t} of hits.sort((a,b)=>b.end-a.end)) {
        const after = node.splitText(end);
        const link = document.createElement("a");
        link.href="#/terms?id="+encodeURIComponent(t.id);
        link.innerHTML=termLabel(t);
        after.before(link);
      }
    }
    // Insert the English spelling next to the first Chinese definition if the
    // original lesson used only Chinese (or just a formula).
    for (const t of u.terms) if (t.lesson===l.id && !marked.has(t)) {
      const zh = t.zh.split("（")[0];
      const w = document.createTreeWalker(article,NodeFilter.SHOW_TEXT);
      while (w.nextNode()) {
        const node = w.currentNode;
        if (node.parentElement.closest("code,pre,svg,a,table,.formula")) continue;
        const pos = node.data.indexOf(zh);
        if (pos < 0) continue;
        const after = node.splitText(pos+zh.length);
        const link = document.createElement("a");
        link.href="#/terms?id="+encodeURIComponent(t.id);
        link.innerHTML="（"+esc(t.en)+" "+termLabel(t)+"）";
        after.before(link); marked.add(t); break;
      }
    }
    for (const t of u.terms) if (t.lesson===l.id && !marked.has(t))
      extra.push(`<a href="#/terms?id=${encodeURIComponent(t.id)}"><b>${esc(t.en)}</b> ${termLabel(t)}<br>${esc(t.zh)}</a>`);
    if (extra.length) article.insertAdjacentHTML("beforeend",`<section class="vocab"><h3>本节词汇</h3>${extra.join("")}</section>`);
  }
  function vLesson(lid) {
    const uid = Object.hasOwn(lessonUnit, lid) && lessonUnit[lid]; if (!uid) return vMap();
    const u = U[uid], i = u.lessons.findIndex(l => l.id === lid), l = u.lessons[i], nx = u.lessons[i + 1];
    S.last = lid; save();
    view(`
<header class="top"><a class="back" href="#/unit/${uid}">‹ ${uid} ${esc(u.title)}</a><div class="muted small">第 ${i + 1}/${u.lessons.length} 节 · 约 ${l.minutes} 分钟</div><h1>${esc(l.title)}</h1></header>
<progress aria-label="当前节次" value="${i+1}" max="${u.lessons.length}"></progress>
<article class="lesson">${l.html}</article>
${lessonLabs[lid] ? `<a class="card lablink" href="#/calc/${lessonLabs[lid]}?from=${lid}"><span class="labicon">ƒx</span><b class="grow">试算 · ${labs[lessonLabs[lid]][0]}</b>→</a>` : ""}
<details class="card jot" ${S.notes[lid] || location.hash.endsWith("?note") ? "open":""}><summary>课堂笔记</summary>
<textarea rows="4" id="note" aria-label="课堂笔记" placeholder="写下自己的理解或还没想通的问题"></textarea>
<div class="line small"><span id="saved" role="status">自动保存在本机</span><a href="#/notes">全部笔记 →</a></div></details>
<h3>随堂检查</h3><div id="checks"></div>
<div class="btns"><button class="btn" id="doneBtn">${lessonDone(lid) ? "已完成 ✓ " : "完成本节"}${nx ? " → 下一节" : " → 去做练习"}</button></div>`, "map");
    annotateLesson(u,l);
    const note = $("#note");
    note.value = S.notes[lid] || "";
    note.oninput = () => {
      if (note.value.trim()) S.notes[lid] = note.value;
      else delete S.notes[lid];
      $("#saved").textContent = save() ? (S.notes[lid] ? "已保存" : "已清空") : "保存失败";
    };
    if (location.hash.endsWith("?note")) note.scrollIntoView({block:"center"});
    const box = $("#checks");
    (l.checks || []).forEach(qid => { const d = document.createElement("div"); d.className = "q"; box.appendChild(d); renderQ(allQ[qid], d); });
    $("#doneBtn").onclick = () => { if (completeLesson(lid)) toast("本节完成，词条和概念卡已加入复习"); location.hash = nx ? "#/lesson/" + nx.id : "#/quiz/" + uid; };
  }

  // ---------- 视图：练习 ----------
  function vQuiz(arg,query) {
    let qs, title, back = "#/today";

    if (arg === "quick") {
      const pool = quickPool();
      const fresh = pool.filter(q => !S.ans[q.id]), wrong = pool.filter(q => S.ans[q.id] && !S.ans[q.id].ok), rest = pool.filter(q => S.ans[q.id] && S.ans[q.id].ok);
      const shuf = a => a.sort(() => Math.random() - 0.5);
      qs = [...shuf(wrong), ...shuf(fresh), ...shuf(rest)].filter(q => q.type !== "open").slice(0, Math.max(1, Math.min(3, Number(new URLSearchParams(query).get("n")) || 3)));
      title = `随手练 ${qs.length} 题`;
      if (!qs.length) return view(`<header class="top"><a class="back" href="#/today">‹ 今天</a><h1>随手练</h1></header><div class="card">学完对应微课后会解锁练习。</div>`, "today");
    } else if (arg === "point") {
      const kp = new URLSearchParams(query).get("kp");
      qs = wrongList().map(id=>allQ[id]).filter(q=>q.kp===kp && q.type!=="open" && !q.check);
      if (!qs.length) return vMe();
      title="知识点错题"; back="#/me";
    } else if (arg === "wrong") {
      qs = wrongList().map(id => allQ[id]); title = "重做错题"; back = "#/wrong";
    } else {
      if (!U[arg]) return vMap();
      const all = quizQs(arg); const left = all.filter(q => !S.ans[q.id]);
      qs = left.length ? left : all; title = `${arg} 单元练习${left.length ? `（剩 ${left.length} 题）` : "（全部重做）"}`; back = "#/unit/" + arg;
    }
    const batch = Number(new URLSearchParams(query).get("n"));
    if (Number.isInteger(batch) && batch > 0) qs = qs.slice(0,batch);
    let k = 0, right = 0, assessed = 0, met = 0;
    const step = () => {
      if (k >= qs.length) {
        return view(`<header class="top"><a class="back" href="${back}">‹ 返回</a><h1>${title}</h1></header>
<div class="card hero center"><div class="n big">${qs.length > assessed ? right + "/" + (qs.length-assessed) : "—"}</div><div>本轮客观题答对</div>${assessed ? `<div>开放题自评达标 ${met}/${assessed}</div>` : ""}</div>
<div class="btns"><a class="btn" href="#/today">回到今天</a>${wrongList().length ? `<a class="btn ghost" href="#/wrong">看错题本</a>` : ""}</div>`, "today");
      }
      view(`<header class="top"><a class="back" href="${back}">‹ 返回</a><div class="muted small">${title} · ${k + 1}/${qs.length}</div></header><div class="q" id="qh"></div><div class="btns sticky"><button class="btn" id="nx" disabled>下一题</button></div>`, "today");
      const nx = $("#nx");
      renderQ(qs[k], $("#qh"), ok => { if (qs[k].type === "open") { assessed++; if (ok) met++; } else if (ok) right++; nx.disabled = false; });
      nx.onclick = () => { k++; step(); };
    };
    step();
  }

  // ---------- 视图：复习 ----------
  function vReview(_,query) {
    const limit = Number(new URLSearchParams(query).get("n"));
    const q = dueItems().filter(id => !(limit > 0 && id.startsWith("Q:"))).slice(0, limit > 0 ? Math.min(limit,20) : 20);
    if (!q.length) {
      const next = Object.values(S.srs).map(c => c.due).filter(t => t > Date.now()).sort((a, b) => a - b)[0];
      return view(`<header class="top"><h1>复习</h1></header><div class="card center"><div class="n big">✓</div>今天的复习已清零。<div class="muted small">${next ? "下一张卡到期：" + new Date(next).toLocaleString("zh-CN", { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" }) : "学完微课后，词条和概念卡会自动加入复习队列"}</div></div><p class="muted small center">共 ${Object.keys(S.srs).length} 张卡在复习系统里</p>`, "review");
    }
    let k = 0;
    const step = () => {
      if (k >= q.length) { save(); if (limit>0) {location.hash="#/today"; return;} return vReview(); }
      const id = q[k], [kind, ...r] = id.split(":"), x = r.join(":");
      view(`<header class="top"><h1>复习</h1><span class="muted">${k + 1}/${q.length} · 剩余到期 ${dueItems().length}</span></header><div class="card flash" id="fc"></div><div id="gr"></div>`, "review");
      const fc = $("#fc"), gr = $("#gr");
      const grades = () => { gr.innerHTML = `<div class="grades"><button data-g="0">忘了</button><button data-g="1">模糊</button><button data-g="2">记得</button><button data-g="3">简单</button></div>`;
        gr.querySelectorAll("button").forEach(b => b.onclick = () => { grade(id, +b.dataset.g); daily().cards++; bump(); save(); k++; step(); }); };
      if (kind === "T") {
        const t = allTerms[x];
        fc.innerHTML = `<div class="lbl">词条 · ${t.unit}</div><div class="h big">${esc(t.en)}</div>${termLabel(t)}<div class="muted">说出中文和含义</div>`;
        gr.innerHTML = `<button class="btn" id="show">显示答案</button>`;
        $("#show").onclick = () => { fc.innerHTML += `<hr><div class="h">${esc(t.zh)}</div><div>${esc(t.def_zh)}</div><div class="muted small">${esc(t.def_en)}</div>${t.formula ? `<div class="formula">${esc(t.formula)}</div>` : ""}`; grades(); };
      } else if (kind === "C") {
        const c = allCards[x];
        fc.innerHTML = `<div class="lbl">概念卡 · ${c.unit}</div><div class="h">${c.front}</div>`;
        gr.innerHTML = `<button class="btn" id="show">显示答案</button>`;
        $("#show").onclick = () => { fc.innerHTML += `<hr><div>${c.back}</div>`; grades(); };
      } else {
        const qq = allQ[x]; fc.className = "q";
        renderQ(qq, fc, ok => { grade(id, ok ? 2 : 0); save(); gr.innerHTML = `<button class="btn" id="go">继续</button>`; $("#go").onclick = () => { k++; step(); }; });
      }
    };
    step();
  }

  // ---------- 视图：错题 / 词条 / 总结 / 周末 / 来源 ----------
  function vWrong() {
    const w = wrongList();
    view(`<header class="top"><h1>错题本</h1><span class="muted">${w.length} 道</span></header>
${w.length ? `<div class="btns"><a class="btn" href="#/quiz/wrong">全部重做</a></div>` + w.map(id => { const q = allQ[id]; return `<div class="row"><div class="uid">${q.unitId}</div><div class="grow small">${q.stem.replace(/<[^>]+>/g, " ").slice(0, 70)}…<div class="muted">已作答 ${S.ans[id].n} 次，最近一次答错</div></div></div>`; }).join("") : `<div class="card center">没有错题 👍</div>`}`, "today");
  }
  function vTerms(qs) {
    const p = new URLSearchParams(qs || ""), uf = p.get("u") || "";
    const list = Object.values(allTerms).filter(t => !uf || t.unit === uf);
    view(`<header class="top"><h1>词条库</h1><span class="muted">${Object.keys(allTerms).length} 条已发布${uf ? " · 筛选 " + esc(uf) : ""}</span></header>
<input class="search" id="sq" placeholder="搜索英文 / 中文">
<div class="muted small">美式音标 · 点击词条展开释义和例句</div><div id="tl"></div><a class="small muted" href="pronunciation.txt">音标数据来源与许可</a>`, "terms");
    const draw = (f) => { $("#tl").innerHTML = list.filter(t => !f || (t.en + t.zh + t.def_zh).toLowerCase().includes(f.toLowerCase())).map(t => {
      const learned = lessonDone(t.lesson);
      return `<details class="term ${learned ? "" : "locked"}"><summary><b>${esc(t.en)}</b> · ${esc(t.zh)}<br>${termLabel(t)}${learned ? "" : ' <span class="chip new">未学</span>'}</summary>
<div>${esc(t.def_zh)}</div><div class="muted small">${esc(t.def_en)}</div>${t.formula ? `<div class="formula">${esc(t.formula)}</div>` : ""}${t.ex ? `<div class="small"><i>e.g. ${esc(t.ex)}</i></div>` : ""}${t.confuse ? `<div class="small">易混：${esc(t.confuse)}</div>` : ""}<div class="muted small"><a class="back" href="#/lesson/${t.lesson}">回到微课 · ${t.lesson} →</a></div></details>`; }).join(""); };
    draw("");
    const target = p.get("id");
    if (target) {
      const index = list.findIndex(t=>t.id===target);
      const item = document.querySelectorAll("details.term")[index];
      if (item) { item.open=true; item.scrollIntoView({block:"center"}); }
    }
    $("#sq").oninput = e => draw(e.target.value);
  }
  function vSummary(uid) { const u = U[uid]; if (!u) return vMap(); view(`<header class="top"><a class="back" href="#/unit/${uid}">‹ ${uid}</a></header><article class="lesson">${u.summary}</article>`, "map"); }
  function vWeekend(uid) {
    const u = U[uid]; if (!u) return vMap();
    view(`<header class="top"><a class="back" href="#/unit/${uid}">‹ ${uid}</a><h1>💻 周末代码实验</h1><span class="muted">约 ${u.weekend.minutes} 分钟 · 在电脑上完成</span></header><article class="lesson">${u.weekend.html}</article>
<div class="btns"><button class="btn" id="wd">${S.weekend[uid] ? "已完成 ✓（点击撤销）" : "我已在电脑上完成"}</button></div>`, "map");
    $("#wd").onclick = () => { if (S.weekend[uid]) delete S.weekend[uid]; else { S.weekend[uid] = Date.now(); bump(); } save(); vWeekend(uid); };
  }
  function vSources(uid) { const u = U[uid]; if (!u) return vMap(); view(`<header class="top"><a class="back" href="#/unit/${uid}">‹ ${uid}</a><h1>案例来源</h1></header><ul class="src">${u.sources.map(s => `<li><a href="${s[1]}" target="_blank" rel="noopener">${esc(s[0])}</a></li>`).join("")}</ul><p class="muted small">${esc(u.refs || "")}</p>`, "map"); }

  // ---------- 视图：我的 ----------
  function vNotes() {
    const rows = published.flatMap(c => U[c.id].lessons).filter(l => S.notes[l.id]);
    view(`<header class="top"><a class="back" href="#/me">‹ 我的</a><h1>课堂笔记</h1></header>
<input type="search" id="findNote" aria-label="搜索笔记" placeholder="搜索课程标题或笔记内容">
<section id="notebook"></section>`,"me");
    const draw = () => {
      const term = $("#findNote").value.trim().toLowerCase();
      $("#notebook").innerHTML = rows.filter(l => (l.id+l.title+S.notes[l.id]).toLowerCase().includes(term))
        .map(l => `<a class="card" href="#/lesson/${l.id}?note"><div class="small muted">${l.id} · 返回编辑 →</div><b>${esc(l.title)}</b><div class="noteText">${esc(S.notes[l.id])}</div></a>`).join("")
        || (rows.length ? "<p>没有匹配的笔记</p>" : '<a class="card" href="#/map">在微课末尾记录第一条笔记 →</a>');
    };
    $("#findNote").oninput = draw; draw();
  }
  function activityChart(days) {
    const rows = Array.from({length:days},(_,i) => {
      const date = new Date();
      date.setDate(date.getDate()-days+1+i);
      return {label:(date.getMonth()+1)+"/"+date.getDate(),n:S.activity[dayKey(date)] || 0};
    });
    const peak = Math.max(1,...rows.map(r => r.n));
    return `<div class="line"><b>学习趋势</b><select id="period" aria-label="统计周期"><option value="7">近 7 天</option><option value="14" ${days===14?"selected":""}>近 14 天</option></select></div>
<div class="muted small">${rows.filter(r=>r.n).length} 天有学习 · 共 ${rows.reduce((n,r)=>n+r.n,0)} 次活动</div>
<div class="bars">${rows.map((r,i)=>`<div aria-label="${r.label}，${r.n}次"><small>${r.n || ""}</small><i style="height:${2+74*r.n/peak}px"></i><small>${i===days-1?"今":days===7?r.label:r.label.split("/")[1]}</small></div>`).join("")}</div>
<div class="muted small">完成微课、答题、复习卡和完成实验各计一次。</div>`;
  }
  function mastery(c) {
    return c.points.map(point => {
      const pool = quizQs(c.id).filter(q => q.kp === point.id && q.type !== "open");
      const tried = pool.filter(q=>S.ans[q.id]);
      const missed = tried.filter(q=>!S.ans[q.id].ok);
      const rate = tried.length ? Math.round(100*(1-missed.length/tried.length)) : null;
      const status = !tried.length ? "待练习" : tried.length < pool.length ? "练习中" :
        missed.length > pool.length*.2 ? "需巩固" : "练习达标";
      const link = missed.length ? "#/quiz/point?kp="+encodeURIComponent(point.id) : "#/unit/"+c.id;
      return `<a class="card mastery" href="${link}"><div class="line"><b>${c.id} · ${esc(point.zh)}</b><span class="chip">${status}</span></div>
<progress aria-label="答题覆盖" max="${pool.length || 1}" value="${tried.length}"></progress>
<div class="small muted">已答 ${tried.length}/${pool.length} · 最近正确率 ${rate===null?"—":rate+"%"}</div>
<div class="small">${missed.length ? "重练本知识点 "+missed.length+" 道错题" : "查看单元"} →</div></a>`;
    }).join("");
  }
  function vMe() {
    const answered = Object.keys(S.ans).filter(id => allQ[id] && !allQ[id].check && allQ[id].type !== "open"), ok = answered.filter(id => S.ans[id].ok).length;
    const records = answered.map(id => S.ans[id]);
    const self = Object.values(allQ).filter(q => q.type === "open" && S.ans[q.id]);
    const first = records.filter(a => a.first !== undefined || a.n === 1);
    const attempts = records.reduce((n,a) => n + (a.tracked ?? 1), 0);
    const hits = records.reduce((n,a) => n + (a.correct ?? Number(a.ok)), 0);
    view(`<header class="top"><h1>我的</h1></header>
<a class="card line" href="#/notes"><b>课堂笔记</b><span>${Object.keys(S.notes).length} 条　›</span></a>
<section class="card" id="trend">${activityChart(7)}</section>
<h3>知识点掌握度</h3>
<p class="small muted">进度条表示客观题覆盖率。全部答完且最近正确率达到 80% 即为练习达标。</p>
${published.map(mastery).join("")}
<h3>学习统计</h3>
<div class="grid2">
<div class="card stat"><div class="n">${Object.keys(S.lessons).length}</div><div>节已学</div></div>
<div class="card stat"><div class="n">${answered.length ? Math.round(ok / answered.length * 100) + "%" : "—"}</div><div>客观题最近正确率</div></div>
<div class="card stat"><div class="n">${Object.keys(S.srs).length}</div><div>张复习卡</div></div>
<div class="card stat"><div class="n">${Object.keys(S.activity).length}</div><div>天有学习记录</div></div>
</div>
<p class="muted small">客观题首次答对 ${first.filter(a => a.first ?? a.ok).length}/${first.length} · 累计答对 ${hits}/${attempts} 次。只统计有记录的作答，包含重练，随堂检查和开放题不计分。</p>
<div class="card"><div class="h">开放题自评达标 ${self.filter(q => S.ans[q.id].ok).length}/${self.length}</div>
${Object.values(allQ).filter(q => q.type === "open" && S.drafts[q.id]).map(q =>
  `<details><summary>${esc(q.unitId)} · 查看我的笔记</summary><div style="white-space:pre-wrap;overflow-wrap:anywhere">${esc(S.drafts[q.id])}</div></details>`).join("")}</div>
<h3>备份与迁移</h3>
<p class="muted small">进度和笔记只保存在这台设备的这个浏览器里。建议定期导出备份；换手机时导入即可。</p>
<div class="btns"><button class="btn" id="exp">导出进度文件</button><button class="btn ghost" id="cpy">复制进度（含个人笔记）</button><label class="btn ghost">导入进度文件<input type="file" id="imp" accept=".json,application/json" hidden></label></div>
<button class="btn ghost" id="undo">恢复上次替换前的进度</button>
<h3>离线</h3>
<p class="small" id="offl">检查中…</p>
<p class="muted small">iPhone：Safari 分享 → 添加到主屏幕。安卓：Chrome 菜单 → 安装应用 / 添加到主屏幕。添加后从桌面图标打开，可以完全离线使用，进度也不容易被系统清理。</p>
<h3>危险操作</h3><div class="btns"><button class="btn danger" id="rst">清空当前进度（可撤销一次）</button></div>
<p class="muted small center">内容版本 ${FIN.version} · ${published.length}/${CAT.units.length} 单元已发布</p>`, "me");
    $("#trend").onchange = e => { $("#trend").innerHTML=activityChart(Number(e.target.value)); };
    if (blocked) $("#rst").disabled = true;
    const data = () => JSON.stringify({ app: "finapp", schema: 2, version: FIN.version, exportedAt: new Date().toISOString(), state: S });
    $("#exp").onclick = () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([data()], { type: "application/json" })); a.download = `财经app进度_${dayKey()}.json`; a.click(); };
    $("#cpy").onclick = async () => { try { await navigator.clipboard.writeText(data()); toast("已复制"); } catch (e) { toast("复制失败，请用导出"); } };
    $("#imp").onchange = async e => {
      const f = e.target.files[0]; if (!f) return;
      e.target.value = "";
      try {
        const o = JSON.parse(await f.text());
        if (o.app !== "finapp" || ![undefined, 1, 2].includes(o.schema)) throw Error();
        replaceState(validate(o.state), "导入并替换本机进度");
      } catch { toast("备份格式或版本不支持，原进度未变"); }
    };
    try { $("#undo").hidden = !localStorage.getItem(PREV); } catch { $("#undo").hidden = true; }
    $("#undo").onclick = () => {
      try { replaceState(validate(JSON.parse(localStorage.getItem(PREV))), "恢复旧进度"); }
      catch { toast("没有可用的历史记录"); }
    };
    $("#rst").onclick = () => replaceState(blank(), "清空当前学习进度");
    const o = $("#offl");
    if (!("serviceWorker" in navigator)) o.textContent = "此浏览器不支持离线缓存。";
    else navigator.serviceWorker.getRegistration().then(async r => {
      const name = r && "finapp-" + r.scope + "-" + FIN.version;
      const files = ["./","index.html","app.js","app.css","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png","icons/apple-touch-icon.png","content/index.js", ...published.map(c => "content/" + c.id + ".js")];
      const ready = r?.active && "caches" in window && await caches.has(name) &&
        (await Promise.all(files.map(f => caches.match(f, {cacheName:name})))).every(Boolean);
      o.textContent = ready ? "✓ 已缓存，可离线使用" : "尚未完成离线缓存：请在有网络时打开一次"; }).catch(() => { o.textContent = "无法验证离线资源"; });
  }

  // ---------- 路由 ----------
  function route() {
    const h = location.hash.replace(/^#\/?/, ""), [path, qs] = h.split("?"), [p, a] = path.split("/");
    const m = { "": vToday, today: vToday, calc:vCalc, map: vMap, unit: vUnit, lesson: vLesson, quiz: vQuiz, review: vReview, wrong: vWrong, terms: () => vTerms(qs), summary: vSummary, weekend: vWeekend, sources: vSources, me: vMe, notes:vNotes };
    (Object.hasOwn(m,p) ? m[p] : vToday)(a && a in Object.prototype ? undefined : a, qs);
  }
  function refreshDay() {
    if ($(".dashboard") && S.plan.date !== dayKey()) vToday();
  }
  document.addEventListener("visibilitychange", refreshDay);
  setInterval(refreshDay, 60000);
  window.addEventListener("hashchange", route);
  route();

  // ---------- Service Worker ----------
  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    navigator.serviceWorker.register("sw.js").then(reg => {
      const ask = w => { const b = $("#upd"); b.style.display = "block"; b.onclick = () => w.postMessage("skip"); };
      if (reg.waiting) ask(reg.waiting);
      reg.addEventListener("updatefound", () => { const w = reg.installing; w.addEventListener("statechange", () => { if (w.state === "installed" && navigator.serviceWorker.controller) ask(w); }); });
    });
    let reloaded = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => { if (!reloaded) { reloaded = true; location.reload(); } });
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist();
  }
})();
