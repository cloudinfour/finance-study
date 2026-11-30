/* 财经学习 App —— 离线 PWA。数据全部存在本机 localStorage。 */
(function () {
  "use strict";
  const FIN = window.FIN;
  const KEY = "finapp.v1";
  const DAY = 86400000;
  const $ = (s, el = document) => el.querySelector(s);
  const app = $("#app");

  // ---------- 状态 ----------
  const blank = () => ({ lessons: {}, ans: {}, srs: {}, weekend: {}, last: null, activity: {}, created: Date.now() });
  let S;
  try { S = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) { S = blank(); }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast("保存失败：存储空间不足？"); } };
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
    u.questions.forEach(q => { q.unit = u.id; allQ[q.id] = q; });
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
    if (acc !== null && acc < 0.8) return { k: "weak", t: `需巩固 · 正确率 ${Math.round(acc * 100)}%` };
    return { k: "done", t: `已掌握 · 正确率 ${Math.round((acc || 1) * 100)}%` };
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
      u.terms.filter(t => t.lesson === lid).forEach(t => unlock("T:" + t.id));
      u.cards.filter(c => c.lesson === lid).forEach(c => unlock("C:" + c.id));
    }
    S.last = lid; save();
  }
  function record(q, ok) {
    const a = S.ans[q.id] || { n: 0 };
    a.n++; a.ok = ok; a.last = Date.now(); S.ans[q.id] = a; bump();
    if (!ok && !q.check) unlock("Q:" + q.id);
    save();
  }

  // ---------- 小工具 ----------
  function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove("show"), 2200); }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const diff = d => "★".repeat(d || 1);
  function streak() { let n = 0, t = Date.now(); if (!S.activity[dayKey(t)]) t -= DAY; while (S.activity[dayKey(t)]) { n++; t -= DAY; } return n; }
  function view(html, tab) {
    app.innerHTML = html; window.scrollTo(0, 0);
    document.querySelectorAll("nav a").forEach(a => a.classList.toggle("on", a.dataset.tab === tab));
    const n = dueItems().length, b = $("#revBadge"); b.textContent = n; b.style.display = n ? "" : "none";
  }
  function nextStep() {
    for (const cu of published) {
      const u = U[cu.id];
      const l = u.lessons.find(x => !lessonDone(x.id));
      if (l) return { href: "#/lesson/" + l.id, title: `${u.id} · ${l.title}`, sub: `约 ${l.minutes} 分钟 · 第 ${u.lessons.indexOf(l) + 1}/${u.lessons.length} 节`, label: "继续学习" };
      const left = quizQs(u.id).filter(q => !S.ans[q.id]).length;
      if (left) return { href: "#/quiz/" + u.id, title: `${u.id} 单元练习`, sub: `还剩 ${left} 题 · 可分几次做完`, label: "做练习" };
    }
    const nxt = CAT.units.find(u => !U[u.id]);
    return nxt ? { href: "#/map", title: `${nxt.id} ${nxt.title} 尚未发布`, sub: "已发布的单元都学完了，先把复习清零吧", label: "下一单元" } : null;
  }

  // ---------- 视图：今天 ----------
  function vToday() {
    const ns = nextStep(), due = dueItems().length, wrong = wrongList().length;
    const totalL = published.reduce((s, c) => s + U[c.id].lessons.length, 0);
    const doneL = Object.keys(S.lessons).filter(id => lessonUnit[id]).length;
    const mastered = published.filter(c => unitStatus(c.id).k === "done").length;
    const wk = published.find(c => unitLessonsDone(c.id) === U[c.id].lessons.length && !S.weekend[c.id]);
    const d = new Date();
    view(`
<header class="top"><h1>今天</h1><span class="muted">${d.getMonth() + 1}月${d.getDate()}日 · 连续 ${streak()} 天 · 今日 ${S.activity[dayKey()] || 0} 项</span></header>
${ns ? `<a class="card hero" href="${ns.href}"><div class="lbl">${ns.label}</div><div class="h">${esc(ns.title)}</div><div class="muted">${ns.sub}</div></a>` : ""}
<div class="grid2">
  <a class="card stat" href="#/review"><div class="n">${due}</div><div>张待复习</div><div class="muted">${due ? "约 " + Math.max(1, Math.round(due * 0.3)) + " 分钟" : "已清零 ✓"}</div></a>
  <a class="card stat" href="#/quiz/quick"><div class="n">3</div><div>题随手练</div><div class="muted">1–3 分钟</div></a>
  <a class="card stat" href="#/wrong"><div class="n">${wrong}</div><div>道错题</div><div class="muted">${wrong ? "去重做" : "没有错题"}</div></a>
  <a class="card stat" href="#/map"><div class="n">${mastered}/${CAT.units.length}</div><div>单元已掌握</div><div class="muted">${doneL}/${totalL} 节已学</div></a>
</div>
${wk ? `<a class="card" href="#/weekend/${wk.id}"><div class="lbl">💻 周末任务（电脑）</div><div class="h">${wk.id} 代码实验</div><div class="muted">${U[wk.id].weekend.minutes} 分钟左右 · 不影响手机端进度</div></a>` : ""}
<p class="muted center small">碎片时间用法：1 分钟清几张复习卡，5 分钟学一节，3 分钟做几道题。</p>`, "today");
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
<div class="uid">${u.id}</div><div class="grow"><div class="h">${esc(u.title)}</div><div class="muted small">${esc(u.case)}</div><div class="chip ${s2.k}">${s2.t}</div></div></a>`;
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
<div class="card"><div class="lbl">主线案例</div>${esc(cu.case)}<div class="muted small">知识点：${cu.points.map(p => p.id + " " + p.zh).join("、")}</div></div>
<h3>微课</h3>
${u.lessons.map((l, i) => `<a class="row ${lessonDone(l.id) ? "done" : ""}" href="#/lesson/${l.id}"><div class="uid">${lessonDone(l.id) ? "✓" : i + 1}</div><div class="grow"><div class="h">${esc(l.title)}</div><div class="muted small">约 ${l.minutes} 分钟</div></div></a>`).join("")}
<h3>巩固</h3>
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
    const caseHtml = q.caseId ? `<div class="case">${U[q.unit].cases[q.caseId]}</div>` : "";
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
      host.innerHTML = head + `<div class="numrow"><input type="number" inputmode="decimal" step="any" placeholder="输入答案"><span>${q.unit || ""}</span><button class="btn small">提交</button></div><div class="fb"></div>`;
      const inp = $("input", host);
      $("button", host).onclick = () => {
        if (host.dataset.done || inp.value === "") return; host.dataset.done = 1;
        const ok = Math.abs(parseFloat(inp.value) - q.answer) <= q.tol;
        $(".fb", host).innerHTML = `<div class="${ok ? "okfb" : "badfb"}">${ok ? "✓ 正确" : "✗ 参考答案 " + q.answer + " " + (q.unit || "")}</div><div class="exp">${q.explain}</div>`;
        record(q, ok); onDone && onDone(ok);
      };
    } else {
      host.innerHTML = head + `<textarea rows="4" placeholder="先写下你的要点（可选，只存在本机）"></textarea><button class="btn small">查看参考思路</button><div class="fb"></div>`;
      $("button", host).onclick = () => {
        if (host.dataset.shown) return; host.dataset.shown = 1;
        $(".fb", host).innerHTML = `<div class="exp">${q.reference}</div><div class="muted small">对照参考思路，你答到要点了吗？</div><div class="btns row2"><button class="btn small" data-ok="1">答到了</button><button class="btn small ghost" data-ok="0">没答好</button></div>`;
        host.querySelectorAll("[data-ok]").forEach(b => b.onclick = () => { if (host.dataset.done) return; host.dataset.done = 1; const ok = b.dataset.ok === "1"; record(q, ok); toast(ok ? "已记录" : "已加入错题本"); onDone && onDone(ok); });
      };
    }
  }

  // ---------- 视图：微课 ----------
  function vLesson(lid) {
    const uid = lessonUnit[lid]; if (!uid) return vMap();
    const u = U[uid], i = u.lessons.findIndex(l => l.id === lid), l = u.lessons[i], nx = u.lessons[i + 1];
    S.last = lid; save();
    view(`
<header class="top"><a class="back" href="#/unit/${uid}">‹ ${uid} ${esc(u.title)}</a><div class="muted small">第 ${i + 1}/${u.lessons.length} 节 · 约 ${l.minutes} 分钟</div><h1>${esc(l.title)}</h1></header>
<article class="lesson">${l.html}</article>
<h3>✋ 随堂检查</h3><div id="checks"></div>
<div class="btns"><button class="btn" id="doneBtn">${lessonDone(lid) ? "已完成 ✓ " : "完成本节"}${nx ? " → 下一节" : " → 去做练习"}</button></div>`, "map");
    const box = $("#checks");
    (l.checks || []).forEach(qid => { const d = document.createElement("div"); d.className = "q"; box.appendChild(d); renderQ(allQ[qid], d); });
    $("#doneBtn").onclick = () => { completeLesson(lid); toast("本节完成，词条和概念卡已加入复习"); location.hash = nx ? "#/lesson/" + nx.id : "#/quiz/" + uid; };
  }

  // ---------- 视图：练习 ----------
  function vQuiz(arg) {
    let qs, title, back = "#/today";
    const learnedUnits = published.map(c => c.id).filter(uid => unitLessonsDone(uid) > 0);
    if (arg === "quick") {
      const pool = learnedUnits.flatMap(quizQs);
      const fresh = pool.filter(q => !S.ans[q.id]), wrong = pool.filter(q => S.ans[q.id] && !S.ans[q.id].ok), rest = pool.filter(q => S.ans[q.id] && S.ans[q.id].ok);
      const shuf = a => a.sort(() => Math.random() - 0.5);
      qs = [...shuf(wrong), ...shuf(fresh), ...shuf(rest)].filter(q => q.type !== "open").slice(0, 3);
      title = "随手练 3 题";
      if (!qs.length) return view(`<header class="top"><a class="back" href="#/today">‹ 今天</a><h1>随手练</h1></header><div class="card">先学完一节微课，这里才会有题。</div>`, "today");
    } else if (arg === "wrong") {
      qs = wrongList().map(id => allQ[id]); title = "重做错题"; back = "#/wrong";
    } else {
      if (!U[arg]) return vMap();
      const all = quizQs(arg); const left = all.filter(q => !S.ans[q.id]);
      qs = left.length ? left : all; title = `${arg} 单元练习${left.length ? `（剩 ${left.length} 题）` : "（全部重做）"}`; back = "#/unit/" + arg;
    }
    let k = 0, right = 0;
    const step = () => {
      if (k >= qs.length) {
        return view(`<header class="top"><a class="back" href="${back}">‹ 返回</a><h1>${title}</h1></header>
<div class="card hero center"><div class="n big">${right}/${qs.length}</div><div>本轮答对</div></div>
<div class="btns"><a class="btn" href="#/today">回到今天</a>${wrongList().length ? `<a class="btn ghost" href="#/wrong">看错题本</a>` : ""}</div>`, "today");
      }
      view(`<header class="top"><a class="back" href="${back}">‹ 返回</a><div class="muted small">${title} · ${k + 1}/${qs.length}</div></header><div class="q" id="qh"></div><div class="btns sticky"><button class="btn" id="nx" disabled>下一题</button></div>`, "today");
      const nx = $("#nx");
      renderQ(qs[k], $("#qh"), ok => { if (ok) right++; nx.disabled = false; });
      nx.onclick = () => { k++; step(); };
    };
    step();
  }

  // ---------- 视图：复习 ----------
  function vReview() {
    const q = dueItems().slice(0, 20);
    if (!q.length) {
      const next = Object.values(S.srs).map(c => c.due).filter(t => t > Date.now()).sort((a, b) => a - b)[0];
      return view(`<header class="top"><h1>复习</h1></header><div class="card center"><div class="n big">✓</div>今天的复习已清零。<div class="muted small">${next ? "下一张卡到期：" + new Date(next).toLocaleString("zh-CN", { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" }) : "学完微课后，词条和概念卡会自动加入复习队列"}</div></div><p class="muted small center">共 ${Object.keys(S.srs).length} 张卡在复习系统里</p>`, "review");
    }
    let k = 0;
    const step = () => {
      if (k >= q.length) { save(); return vReview(); }
      const id = q[k], [kind, ...r] = id.split(":"), x = r.join(":");
      view(`<header class="top"><h1>复习</h1><span class="muted">${k + 1}/${q.length} · 剩余到期 ${dueItems().length}</span></header><div class="card flash" id="fc"></div><div id="gr"></div>`, "review");
      const fc = $("#fc"), gr = $("#gr");
      const grades = () => { gr.innerHTML = `<div class="grades"><button data-g="0">忘了</button><button data-g="1">模糊</button><button data-g="2">记得</button><button data-g="3">简单</button></div>`;
        gr.querySelectorAll("button").forEach(b => b.onclick = () => { grade(id, +b.dataset.g); bump(); save(); k++; step(); }); };
      if (kind === "T") {
        const t = allTerms[x];
        fc.innerHTML = `<div class="lbl">词条 · ${t.unit}</div><div class="h big">${esc(t.en)}</div><div class="muted">说出中文和含义</div>`;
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
${w.length ? `<div class="btns"><a class="btn" href="#/quiz/wrong">全部重做</a></div>` + w.map(id => { const q = allQ[id]; return `<div class="row"><div class="uid">${q.unit}</div><div class="grow small">${q.stem.replace(/<[^>]+>/g, " ").slice(0, 70)}…<div class="muted">已作答 ${S.ans[id].n} 次，最近一次答错</div></div></div>`; }).join("") : `<div class="card center">没有错题 👍</div>`}`, "today");
  }
  function vTerms(qs) {
    const p = new URLSearchParams(qs || ""), uf = p.get("u") || "";
    const list = Object.values(allTerms).filter(t => !uf || t.unit === uf);
    view(`<header class="top"><h1>词条库</h1><span class="muted">${Object.keys(allTerms).length} 条已发布${uf ? " · 筛选 " + uf : ""}</span></header>
<input class="search" id="sq" placeholder="搜索英文 / 中文">
<div id="tl"></div>`, "terms");
    const draw = (f) => { $("#tl").innerHTML = list.filter(t => !f || (t.en + t.zh + t.def_zh).toLowerCase().includes(f.toLowerCase())).map(t => {
      const learned = lessonDone(t.lesson);
      return `<details class="term ${learned ? "" : "locked"}"><summary><b>${esc(t.en)}</b> · ${esc(t.zh)}${learned ? "" : ' <span class="chip new">未学</span>'}</summary>
<div>${esc(t.def_zh)}</div><div class="muted small">${esc(t.def_en)}</div>${t.formula ? `<div class="formula">${esc(t.formula)}</div>` : ""}${t.ex ? `<div class="small"><i>e.g. ${esc(t.ex)}</i></div>` : ""}${t.confuse ? `<div class="small">易混：${esc(t.confuse)}</div>` : ""}<div class="muted small">${t.unit} · ${t.lesson}</div></details>`; }).join(""); };
    draw(""); $("#sq").oninput = e => draw(e.target.value);
  }
  function vSummary(uid) { const u = U[uid]; if (!u) return vMap(); view(`<header class="top"><a class="back" href="#/unit/${uid}">‹ ${uid}</a></header><article class="lesson">${u.summary}</article>`, "map"); }
  function vWeekend(uid) {
    const u = U[uid]; if (!u) return vMap();
    view(`<header class="top"><a class="back" href="#/unit/${uid}">‹ ${uid}</a><h1>💻 周末代码实验</h1><span class="muted">约 ${u.weekend.minutes} 分钟 · 在电脑上完成</span></header><article class="lesson">${u.weekend.html}</article>
<div class="btns"><button class="btn" id="wd">${S.weekend[uid] ? "已完成 ✓（点击撤销）" : "我已在电脑上完成"}</button></div>`, "map");
    $("#wd").onclick = () => { if (S.weekend[uid]) delete S.weekend[uid]; else { S.weekend[uid] = Date.now(); bump(); } save(); vWeekend(uid); };
  }
  function vSources(uid) { const u = U[uid]; view(`<header class="top"><a class="back" href="#/unit/${uid}">‹ ${uid}</a><h1>案例来源</h1></header><ul class="src">${u.sources.map(s => `<li><a href="${s[1]}" target="_blank" rel="noopener">${esc(s[0])}</a></li>`).join("")}</ul><p class="muted small">${esc(u.refs || "")}</p>`, "map"); }

  // ---------- 视图：我的 ----------
  function vMe() {
    const answered = Object.keys(S.ans).filter(id => allQ[id] && !allQ[id].check), ok = answered.filter(id => S.ans[id].ok).length;
    view(`<header class="top"><h1>我的</h1></header>
<div class="grid2">
<div class="card stat"><div class="n">${Object.keys(S.lessons).length}</div><div>节已学</div></div>
<div class="card stat"><div class="n">${answered.length ? Math.round(ok / answered.length * 100) + "%" : "—"}</div><div>练习正确率</div></div>
<div class="card stat"><div class="n">${Object.keys(S.srs).length}</div><div>张复习卡</div></div>
<div class="card stat"><div class="n">${Object.keys(S.activity).length}</div><div>天有学习记录</div></div>
</div>
<h3>备份与迁移</h3>
<p class="muted small">进度只保存在这台设备的这个浏览器里。建议定期导出备份；换手机时导入即可。</p>
<div class="btns"><button class="btn" id="exp">导出进度文件</button><button class="btn ghost" id="cpy">复制进度（发给 Claude 分析）</button><label class="btn ghost">导入进度文件<input type="file" id="imp" accept=".json,application/json" hidden></label></div>
<h3>离线</h3>
<p class="small" id="offl">检查中…</p>
<p class="muted small">iPhone：Safari 分享 → 添加到主屏幕。安卓：Chrome 菜单 → 安装应用 / 添加到主屏幕。添加后从桌面图标打开，可以完全离线使用，进度也不容易被系统清理。</p>
<h3>危险操作</h3><div class="btns"><button class="btn danger" id="rst">清空全部进度</button></div>
<p class="muted small center">内容版本 ${FIN.version} · ${published.length}/${CAT.units.length} 单元已发布</p>`, "me");
    const data = () => JSON.stringify({ app: "finapp", version: FIN.version, exportedAt: new Date().toISOString(), state: S });
    $("#exp").onclick = () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([data()], { type: "application/json" })); a.download = `财经app进度_${dayKey()}.json`; a.click(); };
    $("#cpy").onclick = async () => { try { await navigator.clipboard.writeText(data()); toast("已复制"); } catch (e) { toast("复制失败，请用导出"); } };
    $("#imp").onchange = e => { const f = e.target.files[0]; if (!f) return; f.text().then(t => { const o = JSON.parse(t); if (o.app !== "finapp") throw 0; S = Object.assign(blank(), o.state); save(); toast("导入成功"); vMe(); }).catch(() => toast("文件格式不对")); };
    $("#rst").onclick = () => { if (confirm("确定清空全部学习进度？此操作不能撤销。建议先导出备份。")) { S = blank(); save(); vMe(); } };
    const o = $("#offl");
    if (!("serviceWorker" in navigator)) o.textContent = "此浏览器不支持离线缓存。";
    else navigator.serviceWorker.getRegistration().then(r => { o.textContent = r && r.active ? "✓ 已缓存，可离线使用" : "尚未完成离线缓存：请在有网络时打开一次"; });
  }

  // ---------- 路由 ----------
  function route() {
    const h = location.hash.replace(/^#\/?/, ""), [path, qs] = h.split("?"), [p, a] = path.split("/");
    const m = { "": vToday, today: vToday, map: vMap, unit: vUnit, lesson: vLesson, quiz: vQuiz, review: vReview, wrong: vWrong, terms: () => vTerms(qs), summary: vSummary, weekend: vWeekend, sources: vSources, me: vMe };
    (m[p] || vToday)(a);
  }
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
