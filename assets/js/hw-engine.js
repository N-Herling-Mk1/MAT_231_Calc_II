/* Homework engine: renders window.HW (one WebAssign section) with three view modes.
 *   Blind   — the problem only; answer slots are blank (click a blank to reveal just that part)
 *   Answers — the final answer under each part
 *   Work    — the final answer plus the worked solution
 * The original WebAssign screenshots show the submitted (graded) answers, so they are hidden
 * behind a separate "Screenshot" toggle. Each problem also takes a self-mark (Got it / Review),
 * kept in localStorage per set, with a filter to show only the problems marked Review.
 * Deep link: page.html#p12 jumps to problem 12.
 *
 * Section tiles (above the top bar, built here from assets/js/manifest.js): one large tile per homework set in this
 *   page's chapter — section number, title, problem count, and a got-it / review bar read from that set's saved marks.
 *   The current set is highlighted. The strip scrolls away; the top bar below it stays pinned.
 *
 * Pages outside the homework sets (e.g. review/final/): give HW.root (path to the site root) and HW.sections =
 *   [{ n: 1, title, secs: "7.1", first, last }] — the tile strip then shows those sections (click = jump to the first
 *   problem, the tile under the current problem lights up, bars count Got it / Review per section), the set picker
 *   shows this page as its own entry, and problems without screenshots (no src) get no Screenshot buttons.
 *
 * In-place switching: tiles, ◀ Set / Set ▶, the set picker, [ ] and "End of set" do not reload the page. The engine
 *   loads the target set's data.js, moves the URL there with history.pushState (so img/ and notes.js resolve against
 *   the new set, and Back / Forward work), and re-mounts the set below the tile strip, which is built once and stays.
 *   If any of that is unavailable (e.g. pushState refused), it falls back to a normal page load.
 *
 * Navigation bar (second row of the top bar, built here, so every set gets it without editing its index.html):
 *   ◀ set ▶ + a picker of every homework set in every chapter (from assets/js/manifest.js)
 *   ◀ Problem 3 / 15 ▶, and a List / One switch (One = one problem on screen at a time)
 *   Keys: ← →  previous / next problem · [ ]  previous / next set · o  List / One · b a w  mode of the current problem
 *         n  notes shown / hidden · e  edit the current problem's note · Esc  close the editor
 *
 * Notes (per problem, optional):
 *   ch<N>/hw/<set>/notes.js  →  window.HW_NOTES = { id: "<HW.id>", notes: { "3": String.raw`text with $\TeX$`, ... } }
 *   Plain text with $...$ / $$...$$ math; a blank line starts a new paragraph. The file is the saved copy (commit it).
 *   Notes typed on the page are drafts in localStorage until "Export notes.js" writes a new file to drop into the
 *   set's folder; drafts that match the file are cleared on the next load. A draft set to empty deletes that note.
 *
 * Data (ch<N>/hw/<set>/data.js):
 *   window.HW = { id, sec, title, deck, quiz, intro, problems: [
 *     { n, tags: [..], src: ["p1_.png"], fig: [{ img, alt, wide }], prompt: "html + $tex$",   // wide: up to 980 px (option grids)
 *       parts: [{ l: "a", q: "ask", a: "answer", w: "work" }],   // or a / w directly on the problem
 *       // multiple choice part: { opts: ["...", "..."], key: 2 (or [0, 3] with multi: true) }; a defaults to the letter(s)
 *       w: "work shared by all parts (shown after the parts in Work mode)" } ] }
 */
(function () {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  function loadScript(src, done) {
    const s = document.createElement("script");
    s.src = src;
    s.onload = () => done(true, s);
    s.onerror = () => done(false, s);
    document.head.appendChild(s);
  }
  // head links (CSS, favicon) were written relative to this page; pin them to absolute URLs before any pushState
  document.querySelectorAll("head link[href]").forEach((l) => { l.href = l.href; });
  // the page's own top bar and main area before any set is mounted; each re-mount starts from fresh copies
  const PRISTINE = { top: $(".hw-top").cloneNode(true), main: $("main.hw-layout").cloneNode(true) };
  const ROOT = (window.HW && window.HW.root) || "../../../";
  // section tiles: built once, kept across set switches (filled from manifest.js by wireSets)
  const tiles = document.createElement("nav");
  tiles.className = "sec-tiles";
  tiles.setAttribute("aria-label", "Homework sections in this chapter");
  tiles.hidden = true;
  document.body.insertBefore(tiles, $(".hw-top"));
  let current = null;                            // { id, destroy } of the mounted set
  let switching = 0;                             // token: only the latest requested switch wins

  function mount(HW) {
  let dead = false;
  const offs = [];                               // window / document listeners, removed on unmount
  const on = (t, e, f, o) => { t.addEventListener(e, f, o); offs.push([t, e, f, o]); };
  const KEY = "hw-state:" + HW.id;
  const NKEY = "hw-notes:" + HW.id;               // note drafts for this set
  const UKEY = "hw-ui";                          // view settings shared by every set (List / One, notes shown)
  let st = { mode: "blind", per: {}, marks: {}, rev: {}, shots: {}, filter: "all" };
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s) st = Object.assign(st, s); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
  let ui = { view: "list", notes: true };
  try { const s = JSON.parse(localStorage.getItem(UKEY)); if (s) ui = Object.assign(ui, s); } catch (e) {}
  const saveUi = () => { try { localStorage.setItem(UKEY, JSON.stringify(ui)); } catch (e) {} };
  let drafts = {};
  try { drafts = JSON.parse(localStorage.getItem(NKEY)) || {}; } catch (e) {}
  const saveDrafts = () => { try { Object.keys(drafts).length ? localStorage.setItem(NKEY, JSON.stringify(drafts)) : localStorage.removeItem(NKEY); } catch (e) {} };
  let fileNotes = {};                            // from notes.js, filled in when it loads
  let editing = null;                            // problem number whose note editor is open
  let cur = HW.problems.length ? HW.problems[0].n : null;   // current problem (One view; tracked on scroll in List view)

  const MODES = [["blind", "Blind"], ["answers", "Answers"], ["work", "Work"]];
  const modeOf = (p) => st.per[p.n] || st.mode;
  const partsOf = (p) => p.parts || [{ l: "", q: "", a: p.a, w: p.w || "", opts: p.opts, key: p.key, multi: p.multi }];
  const root = HW.root || "../../../";          // site root (assets, viewer, search) from ch<N>/hw/<set>/
  const chRoot = HW.chRoot || "../../";         // chapter folder: HW.quiz / HW.deck paths are chapter-relative
  const byN = {};
  HW.problems.forEach((p) => (byN[p.n] = p));

  function typeset(node) {
    if (!window.renderMathInElement) return;
    try {
      window.renderMathInElement(node, {
        delimiters: [{ left: "$$", right: "$$", display: true }, { left: "\\[", right: "\\]", display: true }, { left: "$", right: "$", display: false }],
        throwOnError: false,
      });
    } catch (e) {}
  }
  // ---------------- top bar ----------------
  // HW.heading / HW.source: pages that are not WebAssign homework (e.g. the final review) name themselves
  document.title = HW.heading ? `${HW.heading} · MAT 231` : `${HW.sec} ${HW.title} · Homework · MAT 231`;
  $("#hw-title").textContent = HW.heading || `HW ${HW.sec} · ${HW.title}`;
  if (HW.deck) { const a = $("#deck-link"); a.href = `${root}viewer.html?d=${HW.deck}`; a.hidden = false; a.textContent = `${HW.sec} slides ↗`; }
  if (HW.quiz) { const a = $("#quiz-link"); a.href = chRoot + HW.quiz; a.hidden = false; }
  const seg = $("#mode");
  MODES.forEach(([k, label]) => {
    const b = document.createElement("button");
    b.type = "button"; b.dataset.mode = k; b.textContent = label;
    b.title = { blind: "Hide all answers (click a blank to reveal one part)", answers: "Show final answers", work: "Show answers and worked solutions" }[k];
    b.addEventListener("click", () => { st.mode = k; st.per = {}; st.rev = {}; save(); renderAll(); });
    seg.appendChild(b);
  });
  const hasShots = HW.problems.some((p) => p.src && p.src.length);
  if (!hasShots) $("#btn-shots").hidden = true;
  $("#btn-shots").addEventListener("click", () => {
    const anyOff = HW.problems.some((p) => !st.shots[p.n]);
    HW.problems.forEach((p) => { st.shots[p.n] = anyOff; });
    save(); renderAll();
  });
  $("#btn-filter").addEventListener("click", () => { st.filter = st.filter === "all" ? "review" : "all"; save(); applyFilter(); });
  let armed = 0;
  $("#btn-reset").addEventListener("click", (ev) => {
    const b = ev.currentTarget;
    if (Date.now() - armed < 3000) { st.marks = {}; st.per = {}; st.rev = {}; st.shots = {}; save(); renderAll(); b.textContent = "Reset marks"; armed = 0; return; }
    armed = Date.now(); b.textContent = "Click again to reset";
    setTimeout(() => { if (armed && Date.now() - armed >= 3000) { b.textContent = "Reset marks"; armed = 0; } }, 3100);
  });

  // ---------------- navigation row (sets + problems + view + notes) ----------------
  const nav = document.createElement("div");
  nav.className = "row hw-nav";
  nav.innerHTML = `
    <span class="navgrp" aria-label="Homework sets">
      <button class="tbtn small" id="set-prev" type="button" title="Previous homework set  [">◀ Set</button>
      <select id="set-pick" title="Jump to any homework set"><option>HW ${esc(HW.sec)} · ${esc(HW.title)}</option></select>
      <button class="tbtn small" id="set-next" type="button" title="Next homework set  ]">Set ▶</button>
    </span>
    <span class="navgrp" aria-label="Problems">
      <button class="tbtn small" id="p-prev" type="button" title="Previous problem  ←">◀</button>
      <span class="pcount" id="pcount" aria-live="polite"></span>
      <button class="tbtn small" id="p-next" type="button" title="Next problem  →">▶</button>
      <span class="seg small" id="view-seg" role="group" aria-label="Problems on screen">
        <button type="button" data-view="list" title="Every problem on one scrolling page  (o)">List</button>
        <button type="button" data-view="one" title="One problem at a time  (o)">One</button>
      </span>
      <a class="tbtn small nextset" id="end-next" hidden></a>
    </span>
    <span class="navgrp" aria-label="Notes">
      <button class="tbtn small" id="btn-notes" type="button" title="Show or hide notes  (n)">Notes</button>
    </span>
    <span class="keys" title="← → problem · [ ] set · o List/One · b a w mode · n notes · e edit note">keys: ← → [ ] o b a w n e</span>`;
  $(".hw-top").appendChild(nav);
  const setHeaderH = () => { const t = $(".hw-top"); document.documentElement.style.setProperty("--hw-top-h", (getComputedStyle(t).position === "sticky" ? t.offsetHeight : 0) + "px"); };
  setHeaderH();
  on(window, "resize", setHeaderH);

  // ---------------- intro ----------------
  const nParts = HW.problems.reduce((t, p) => t + partsOf(p).length, 0);
  $("#hw-intro").innerHTML = `<p><strong>MAT 231 · ${HW.source || "WebAssign " + HW.sec}</strong> · ${HW.problems.length} problems · ${nParts} answer slots.</p>
    <p><b>Blind</b> hides every answer (click a blank to reveal that one part), <b>Answers</b> shows the final answers, <b>Work</b> adds the worked solution. The buttons on each problem override the page mode for that problem.
    ${hasShots ? "<b>Screenshot</b> shows the original WebAssign capture, which includes the graded submission. " : ""}Mark each problem <b>Got it</b> or <b>Review</b>; the filter shows only the Review ones.</p>
    <p><b>◀ ▶</b> (or the arrow keys) step through the problems; <b>One</b> shows a single problem at a time. <b>◀ Set / Set ▶</b> (or <b>[ ]</b>) move between homework sets. <b>✎ Note</b> on a problem adds your own note.</p>
    ${HW.intro ? `<p>${HW.intro}</p>` : ""}`;

  // ---------------- problems ----------------
  const list = $("#probs");
  const cards = {};
  HW.problems.forEach((p) => {
    const card = document.createElement("section");
    card.className = "prob"; card.id = "p" + p.n;
    cards[p.n] = card;
    list.appendChild(card);
    card.addEventListener("click", (ev) => {
      const b = ev.target.closest("[data-act]");
      if (!b) return;
      const act = b.dataset.act;
      if (act === "mode") { st.per[p.n] = b.dataset.mode; partsOf(p).forEach((_, i) => delete st.rev[p.n + "." + i]); }
      else if (act === "reveal") st.rev[p.n + "." + b.dataset.i] = true;
      else if (act === "shots") st.shots[p.n] = !st.shots[p.n];
      else if (act === "ok") st.marks[p.n] = st.marks[p.n] === "ok" ? undefined : "ok";
      else if (act === "review") st.marks[p.n] = st.marks[p.n] === "review" ? undefined : "review";
      else if (act === "note") { openEditor(p.n); return; }
      else if (act === "note-save") { saveNote(p.n, $("textarea", card).value); return; }
      else if (act === "note-cancel") { editing = null; render(p); updateSide(); return; }
      else if (act === "note-revert") { delete drafts[p.n]; saveDrafts(); editing = null; render(p); updateSide(); return; }
      else return;
      if (act !== "reveal") cur = p.n;
      save(); render(p); updateSide();
    });
  });

  // ---------------- notes ----------------
  const noteOf = (n) => (Object.prototype.hasOwnProperty.call(drafts, n) ? drafts[n] : fileNotes[n] || "");
  const isDraft = (n) => Object.prototype.hasOwnProperty.call(drafts, n) && drafts[n] !== (fileNotes[n] || "");
  // plain text → HTML: escaped, blank line = new paragraph, single newline = line break; $TeX$ is left for KaTeX
  const noteHtml = (t) => t.trim().split(/\n\s*\n/).map((para) => `<p>${esc(para).replace(/\n/g, "<br>")}</p>`).join("");
  function openEditor(n) {
    if (editing !== null && editing !== n && byN[editing]) { const prev = editing; editing = null; render(byN[prev]); }
    editing = n; cur = n;
    if (!ui.notes) { ui.notes = true; saveUi(); renderAll(); } else render(byN[n]);
    updateSide();
    const ta = $("textarea", cards[n]);
    if (ta) { ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); }
  }
  function saveNote(n, text) {
    const t = text.replace(/\s+$/, "");
    if (t === (fileNotes[n] || "")) delete drafts[n]; else drafts[n] = t;
    saveDrafts(); editing = null; render(byN[n]); updateSide();
  }
  function notesPanel(p) {
    const t = noteOf(p.n), draft = isDraft(p.n);
    if (editing === p.n) {
      return `<div class="note editing"><div class="note-k">Note · Problem ${p.n}${draft ? ' <span class="draft">draft</span>' : ""}</div>
        <textarea rows="${Math.min(14, Math.max(4, t.split("\n").length + 1))}" spellcheck="true" placeholder="Plain text with $math$. A blank line starts a new paragraph.">${esc(t)}</textarea>
        <div class="note-btns"><button type="button" class="tbtn small" data-act="note-save" title="Save the draft in this browser  (Ctrl+Enter)">Save</button>
          <button type="button" class="tbtn small" data-act="note-cancel" title="Close without saving  (Esc)">Cancel</button>
          ${Object.prototype.hasOwnProperty.call(drafts, p.n) ? `<button type="button" class="tbtn small" data-act="note-revert" title="Drop the draft and go back to notes.js">Revert to file</button>` : ""}
          <span class="note-hint">Saved in this browser · <b>Export notes.js</b> (side panel) writes the file to commit.</span></div></div>`;
    }
    if (!ui.notes || !t) return "";
    return `<div class="note"><div class="note-k">Note${draft ? ' <span class="draft" title="Typed on this page; not in notes.js yet — use Export notes.js">draft</span>' : ""}
      <button type="button" class="note-edit" data-act="note" title="Edit this note  (e)">✎ edit</button></div>${noteHtml(t)}</div>`;
  }

  function render(p) {
    const card = cards[p.n];
    const mode = modeOf(p);
    const mark = st.marks[p.n];
    card.className = "prob" + (mark ? " m-" + mark : "") + (p.n === cur ? " cur" : "");
    const tags = (p.tags || []).map((t) => `<a class="tag" href="${root}search.html?tag=${encodeURIComponent(t)}" title="Search the site for this tag">#${t}</a>`).join("");
    const modeBtns = MODES.map(([k, label]) => `<button type="button" data-act="mode" data-mode="${k}" class="${mode === k ? "on" : ""}" title="${label} for this problem">${label}</button>`).join("");
    const hasNote = !!noteOf(p.n);
    let h = `<div class="prob-head"><h2>Problem ${p.n}</h2><span class="tags">${tags}</span>
      <span class="ctl"><span class="seg small">${modeBtns}</span>
      ${p.src && p.src.length ? `<button type="button" class="tbtn small${st.shots[p.n] ? " on" : ""}" data-act="shots" title="Original WebAssign screenshot (shows the graded submission)">Screenshot</button>` : ""}
      <button type="button" class="tbtn small note-btn${hasNote ? " has" : ""}" data-act="note" title="${hasNote ? "Edit your note" : "Add a note"}  (e)">✎ Note${hasNote && !ui.notes ? " •" : ""}</button>
      <button type="button" class="tbtn small mark-ok${mark === "ok" ? " on" : ""}" data-act="ok" title="Mark as understood">✓ Got it</button>
      <button type="button" class="tbtn small mark-rv${mark === "review" ? " on" : ""}" data-act="review" title="Flag for review">↻ Review</button></span></div>`;
    h += `<div class="prob-body"><div class="prompt">${p.prompt}</div>`;
    if (p.fig && p.fig.length) h += `<div class="fig">${p.fig.map((f) => `<img${f.wide ? ' class="wide"' : ""} src="${f.img}" alt="${(f.alt || "").replace(/"/g, "&quot;")}" loading="lazy">`).join("")}</div>`;
    h += `<div class="parts">`;
    partsOf(p).forEach((pt, i) => {
      const shown = mode !== "blind" || st.rev[p.n + "." + i];
      const compact = pt.l && !pt.q && !pt.opts;   // short slot (e.g. "a_3"): label and answer on one row
      h += `<div class="part${compact ? " compact" : ""}">`;
      if (!compact && (pt.l || pt.q)) h += `<div class="ask">${pt.l ? `<span class="lbl">${pt.l}</span>` : ""}<span class="q">${pt.q || ""}</span></div>`;
      // multiple choice: list the options; the keyed option(s) light up once the part is shown
      if (pt.opts) {
        const key = [].concat(pt.key);
        h += `<ol class="optlist${pt.multi ? " multi" : ""}" type="A">${pt.opts.map((o, j) => `<li class="${shown && key.includes(j) ? "key" : ""}">${o}</li>`).join("")}</ol>`;
      }
      const ansText = pt.a !== undefined ? pt.a : pt.opts ? [].concat(pt.key).map((j) => String.fromCharCode(65 + j)).join(", ") : "";
      h += `<div class="ansrow">${compact ? `<span class="lbl">${pt.l}</span>` : `<span class="k">Answer</span>`}${shown ? `<span class="ans">${ansText}</span>` : `<button type="button" class="blank" data-act="reveal" data-i="${i}" title="Reveal this answer">? reveal</button>`}</div>`;
      if (mode === "work" && pt.w) h += `<div class="work"><span class="k">Work</span>${pt.w}</div>`;
      h += `</div>`;
    });
    h += `</div>`;
    if (mode === "work" && p.parts && p.w) h += `<div class="work"><span class="k">Work</span>${p.w}</div>`;
    h += notesPanel(p);
    if (st.shots[p.n] && p.src && p.src.length) {
      h += `<div class="shots"><div class="warn">Original WebAssign screenshot${p.src.length > 1 ? "s" : ""} — shows the graded submission.</div>${p.src.map((f) => `<img src="img/${f}" alt="WebAssign screenshot ${f}" loading="lazy">`).join("")}</div>`;
    }
    h += `</div>`;
    card.innerHTML = h;
    typeset(card);
    applyFilterOne(p);
  }

  // ---------------- side map / progress / filter / notes box ----------------
  const pmap = $("#pmap");
  HW.problems.forEach((p) => {
    const a = document.createElement("a");
    a.href = "#p" + p.n; a.textContent = p.n; a.dataset.n = p.n;
    a.addEventListener("click", (ev) => { ev.preventDefault(); go(p.n, true); });
    pmap.appendChild(a);
  });
  const side = $(".hw-side");
  const nbox = document.createElement("div");
  nbox.className = "notes-box";
  side.appendChild(nbox);
  nbox.addEventListener("click", (ev) => {
    const b = ev.target.closest("[data-nact]");
    if (!b) return;
    if (b.dataset.nact === "export") exportNotes();
    else if (b.dataset.nact === "copy") exportNotes(true);
    else if (b.dataset.nact === "toggle") { ui.notes = !ui.notes; saveUi(); renderAll(); }
  });

  const visible = () => HW.problems.filter((p) => !(st.filter === "review" && st.marks[p.n] !== "review"));
  function updateSide() {
    let ok = 0, rv = 0;
    [...pmap.children].forEach((a) => {
      const m = st.marks[a.dataset.n];
      a.className = (m || "") + (noteOf(a.dataset.n) ? " has-note" : "") + (String(cur) === a.dataset.n ? " cur" : "");
      if (m === "ok") ok++; else if (m === "review") rv++;
    });
    const n = HW.problems.length;
    $("#prog-text").textContent = `${ok} got it · ${rv} review · ${n - ok - rv} open`;
    refreshTiles();
    $("#bar-ok").style.width = (100 * ok) / n + "%";
    $("#bar-rv").style.width = (100 * rv) / n + "%";
    [...seg.children].forEach((b) => b.classList.toggle("on", b.dataset.mode === st.mode && !Object.keys(st.per).length));
    $("#btn-shots").classList.toggle("on", HW.problems.every((p) => st.shots[p.n]));
    $("#btn-filter").classList.toggle("on", st.filter === "review");
    $("#btn-filter").textContent = st.filter === "review" ? "Showing: Review only" : "Show Review only";
    // nav row
    const vis = visible(), i = vis.findIndex((p) => p.n === cur);
    $("#pcount").textContent = vis.length ? `Problem ${cur} · ${i + 1} / ${vis.length}` : "No problems in view";
    $("#p-prev").disabled = i <= 0;
    $("#p-next").disabled = i < 0 || i >= vis.length - 1;
    [...$("#view-seg").children].forEach((b) => b.classList.toggle("on", b.dataset.view === ui.view));
    const nb = $("#btn-notes"), nNotes = HW.problems.filter((p) => noteOf(p.n)).length;
    nb.classList.toggle("on", ui.notes);
    nb.textContent = `Notes: ${ui.notes ? "shown" : "hidden"}${nNotes ? ` (${nNotes})` : ""}`;
    const end = $("#end-next");
    end.hidden = !(ui.view === "one" && nextSet && vis.length && i === vis.length - 1);
    // notes box in the side panel
    const nd = HW.problems.filter((p) => isDraft(p.n)).length;
    nbox.innerHTML = `<h3>Notes</h3>
      <div class="hw-prog"><span>${nNotes} note${nNotes === 1 ? "" : "s"}${nd ? ` · <b class="draft">${nd} draft${nd === 1 ? "" : "s"}</b>` : ""}</span></div>
      <div class="sidebtns">
        <button class="tbtn" type="button" data-nact="toggle">${ui.notes ? "Hide notes" : "Show notes"}</button>
        <button class="tbtn" type="button" data-nact="export" title="Download notes.js (file notes + drafts) to save into this set's folder">Export notes.js</button>
        <button class="tbtn" type="button" data-nact="copy" title="Copy the notes.js text to the clipboard">Copy notes.js</button>
      </div>
      <p class="note-hint">${nd ? "Drafts live in this browser only. Export, then save the file as" : "The saved notes come from"} <code>notes.js</code> in this set's folder.</p>`;
  }
  function applyFilterOne(p) {
    const off = st.filter === "review" && st.marks[p.n] !== "review";
    cards[p.n].classList.toggle("hidden-by-filter", off);
    cards[p.n].classList.toggle("hidden-by-one", ui.view === "one" && p.n !== cur);
  }
  function applyFilter() {
    const vis = visible();
    if (vis.length && !vis.some((p) => p.n === cur)) cur = vis[0].n;
    HW.problems.forEach(applyFilterOne); updateSide();
  }
  function renderAll() { HW.problems.forEach(render); updateSide(); }

  // ---------------- problem stepping ----------------
  // pinned: a problem we scrolled to on purpose. Images above it can finish loading and push it down, so while pinned the
  // scroll tracker leaves `cur` alone and each image load re-aligns the card; any scrolling by the user unpins.
  let pinned = null;
  const unpin = () => { pinned = null; };
  ["wheel", "touchstart", "mousedown"].forEach((e) => on(window, e, unpin, { passive: true }));
  on(document, "keydown", (e) => { if (["PageUp", "PageDown", "Home", "End", " ", "ArrowUp", "ArrowDown"].includes(e.key)) unpin(); }, true);
  on(document, "load", (e) => { if (e.target.tagName === "IMG" && pinned !== null && ui.view === "list" && cards[pinned]) cards[pinned].scrollIntoView({ block: "start" }); }, true);
  function go(n, scroll) {
    if (!byN[n]) return;
    if (st.filter === "review" && st.marks[n] !== "review") { st.filter = "all"; save(); }
    const prev = cur;
    cur = n;
    if (byN[prev]) cards[prev].classList.remove("cur");
    cards[n].classList.add("cur");
    HW.problems.forEach(applyFilterOne);
    updateSide();
    history.replaceState(null, "", "#p" + n);
    if (ui.view === "one") cards[n].scrollIntoView({ block: "start" });
    else if (scroll) { pinned = n; cards[n].scrollIntoView({ block: "start" }); cards[n].classList.remove("flash"); void cards[n].offsetWidth; cards[n].classList.add("flash"); }
  }
  function step(d) {
    const vis = visible(), i = vis.findIndex((p) => p.n === cur);
    const j = i < 0 ? 0 : i + d;
    if (j >= 0 && j < vis.length) go(vis[j].n, true);
  }
  $("#p-prev").addEventListener("click", () => step(-1));
  $("#p-next").addEventListener("click", () => step(1));
  $("#view-seg").addEventListener("click", (ev) => {
    const b = ev.target.closest("[data-view]");
    if (b) setView(b.dataset.view);
  });
  function setView(v) {
    ui.view = v; saveUi();
    HW.problems.forEach(applyFilterOne); updateSide();
    if (byN[cur]) { if (v === "one") cards[cur].scrollIntoView({ block: "start" }); else { pinned = cur; cards[cur].scrollIntoView({ block: "start" }); } }
  }
  $("#btn-notes").addEventListener("click", () => { ui.notes = !ui.notes; saveUi(); renderAll(); });

  // List view: the current problem follows the scroll (first card whose bottom is below the top bar)
  let ticking = false;
  on(window, "scroll", () => {
    if (ticking || ui.view !== "list" || pinned !== null) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      const t = $(".hw-top"), top = (getComputedStyle(t).position === "sticky" ? t.offsetHeight : 0) + 10;
      const vis = visible();
      let best = vis.length ? vis[0].n : null;
      for (const p of vis) { const r = cards[p.n].getBoundingClientRect(); if (r.bottom > top + 40) { best = p.n; break; } }
      if (best !== null && best !== cur) {
        if (byN[cur]) cards[cur].classList.remove("cur");
        cur = best; cards[cur].classList.add("cur"); updateSide();
      }
    });
  }, { passive: true });

  // got-it / review counts on each section tile, from each set's saved marks (this set: live state)
  function refreshTiles() {
    if (tiles.hidden) return;
    if (HW.sections) { if (tiles.querySelector(".sec-topic")) refreshSectionTiles(); return; }
    [...tiles.querySelectorAll(".sec-tile")].forEach((t) => {
      let marks = {};
      if (t.dataset.id === HW.id) marks = st.marks;
      else { try { const s = JSON.parse(localStorage.getItem("hw-state:" + t.dataset.id)); if (s && s.marks) marks = s.marks; } catch (e) {} }
      const v = Object.values(marks), ok = v.filter((m) => m === "ok").length, rv = v.filter((m) => m === "review").length;
      const n = Number(t.dataset.n) || 1;
      t.querySelector(".ok").style.width = (100 * ok) / n + "%";
      t.querySelector(".rv").style.width = (100 * rv) / n + "%";
      t.querySelector(".mk").textContent = ok || rv ? `${ok} ✓${rv ? ` · ${rv} ↻` : ""}` : "";
      t.classList.toggle("done", ok === n);
    });
  }

  // ---------------- homework sets (manifest) ----------------
  let prevSet = null, nextSet = null;
  function wireSets() {
    const M = window.MANIFEST, CHS = window.CHAPTERS || [];
    if (dead) return;
    if (!M || !M.hw) { ["#set-prev", "#set-next", "#set-pick"].forEach((s) => ($(s).disabled = true)); return; }
    const all = M.hw.slice();
    const k = all.findIndex((h) => h.id === HW.id);
    const href = (h) => `${root}${h.dir}/${h.href}`;
    prevSet = k > 0 ? all[k - 1] : null;
    nextSet = k >= 0 && k < all.length - 1 ? all[k + 1] : null;
    const pick = $("#set-pick");
    const chs = [...new Set(all.map((h) => h.ch))];
    pick.innerHTML = chs.map((c) => {
      const C = CHS.find((x) => x.ch === c);
      return `<optgroup label="Ch. ${c}${C ? " · " + esc(C.title) : ""}">${all.filter((h) => h.ch === c).map((h) =>
        `<option value="${esc(href(h))}"${h.id === HW.id ? " selected" : ""}>HW ${esc(h.sec)} · ${esc(h.title)} (${h.problems})</option>`).join("")}</optgroup>`;
    }).join("");
    if (k < 0) pick.insertAdjacentHTML("afterbegin", `<option value="" selected disabled>${esc(HW.title)}</option>`);
    pick.addEventListener("change", () => { const h = all.find((x) => href(x) === pick.value); if (h) goSet(h); else location.href = pick.value; });
    // section tiles: every set in this page's chapter
    const me = HW.sections ? null : all[k];
    if (me && tiles.dataset.ch === String(me.ch)) {
      // same chapter as the strip already shows: just move the highlight (the strip is never rebuilt)
      [...tiles.querySelectorAll(".sec-tile")].forEach((t) => {
        const here = t.dataset.id === HW.id;
        t.classList.toggle("on", here);
        if (here) t.setAttribute("aria-current", "page"); else t.removeAttribute("aria-current");
      });
      refreshTiles();
    } else if (me) {
      const C = CHS.find((x) => x.ch === me.ch);
      const mine = all.filter((h) => h.ch === me.ch);
      tiles.innerHTML = `<div class="sec-tiles-in">
        <div class="sec-tiles-head"><span class="kick">Ch. ${me.ch} · Homework</span>${C ? `<span class="ttl">${esc(C.title)}</span>` : ""}
          <span class="cnt">${mine.length} section${mine.length === 1 ? "" : "s"} · ${mine.reduce((t, h) => t + (h.problems || 0), 0)} problems</span></div>
        <div class="sec-grid" style="--n:${mine.length}">${mine.map((h) => {
          const here = h.id === HW.id;
          return `<a class="sec-tile${here ? " on" : ""}" href="${esc(href(h))}" data-id="${esc(h.id)}" data-n="${h.problems || 0}"${here ? ' aria-current="page"' : ""}
            title="HW ${esc(h.sec)} · ${esc(h.title)} (${h.problems} problems)">
            <span class="num">${esc(h.sec)}</span><span class="name">${esc(h.title)}</span>
            <span class="mk"></span><span class="meta"><span class="np">${h.problems} problems</span></span>
            <span class="bar"><i class="ok"></i><i class="rv"></i></span></a>`;
        }).join("")}</div></div>`;
      tiles.dataset.ch = String(me.ch);
      tiles.hidden = false;
      refreshTiles();
      setHeaderH();
    }
    const onTile = $(".sec-tile.on", tiles), grid = $(".sec-grid", tiles);
    if (onTile && grid && grid.scrollWidth > grid.clientWidth) grid.scrollLeft = onTile.offsetLeft - (grid.clientWidth - onTile.offsetWidth) / 2;
    const sp = $("#set-prev"), sn = $("#set-next");
    sp.disabled = !prevSet; sn.disabled = !nextSet;
    if (prevSet) { sp.title = `Previous set: HW ${prevSet.sec} · ${prevSet.title}  [`; sp.onclick = () => goSet(prevSet); }
    if (nextSet) {
      sn.title = `Next set: HW ${nextSet.sec} · ${nextSet.title}  ]`; sn.onclick = () => goSet(nextSet);
      const e = $("#end-next"); e.href = href(nextSet); e.textContent = `End of set → HW ${nextSet.sec}`;
      e.onclick = (ev) => { if (plainClick(ev)) { ev.preventDefault(); goSet(nextSet); } };
    }
    updateSide();
  }
  // chapters.js (titles) then manifest.js (sets); either may be missing when a page is opened on its own
  // ---------------- section tiles for a page with its own sections (HW.sections) ----------------
  function sectionOf(n) { return (HW.sections || []).find((s) => n >= s.first && n <= s.last); }
  function buildSectionTiles() {
    const S = HW.sections;
    tiles.innerHTML = `<div class="sec-tiles-in">
      <div class="sec-tiles-head"><span class="kick">${esc(HW.kicker || HW.sec)}</span><span class="ttl">${esc(HW.title)}</span>
        <span class="cnt">${S.length} sections · ${HW.problems.length} problems</span></div>
      <div class="sec-grid" style="--n:${S.length}">${S.map((s) => `<a class="sec-tile sec-topic" href="#p${s.first}" data-go="${s.first}" data-sec="${s.n}"
          title="${esc(s.title)} (Stewart ${esc(s.secs)}) · Problems ${s.first}–${s.last}">
          <span class="num">${s.n}</span><span class="name">${esc(s.title)}</span>
          <span class="mk"></span><span class="meta"><span class="np">${s.last > s.first ? "P" + s.first + "–" + s.last : "P" + s.first}</span><span>§${esc(s.secs.replace(/ & /g, "/"))}</span></span>
          <span class="bar"><i class="ok"></i><i class="rv"></i></span></a>`).join("")}</div></div>`;
    tiles.dataset.ch = "page:" + HW.id;
    tiles.hidden = false;
    setHeaderH();
  }
  function refreshSectionTiles() {
    const cs = sectionOf(cur);
    [...tiles.querySelectorAll(".sec-topic")].forEach((t) => {
      const s = HW.sections.find((x) => String(x.n) === t.dataset.sec), n = s.last - s.first + 1;
      let ok = 0, rv = 0;
      for (let i = s.first; i <= s.last; i++) { if (st.marks[i] === "ok") ok++; else if (st.marks[i] === "review") rv++; }
      t.querySelector(".ok").style.width = (100 * ok) / n + "%";
      t.querySelector(".rv").style.width = (100 * rv) / n + "%";
      t.querySelector(".mk").textContent = ok || rv ? `${ok} ✓${rv ? ` · ${rv} ↻` : ""}` : "";
      t.classList.toggle("done", ok === n);
      const here = cs && cs.n === s.n;
      t.classList.toggle("on", !!here);
      if (here) t.setAttribute("aria-current", "true"); else t.removeAttribute("aria-current");
    });
  }
  if (HW.sections) {
    buildSectionTiles();
    on(tiles, "click", (ev) => {
      const t = ev.target.closest(".sec-topic");
      if (!t || !plainClick(ev)) return;
      ev.preventDefault();
      go(Number(t.dataset.go), true);
    });
  }

  if (window.MANIFEST) wireSets();               // already loaded by an earlier mount
  else loadScript(root + "assets/js/chapters.js", () => loadScript(root + "assets/js/manifest.js", wireSets));

  // ---------------- notes.js ----------------
  delete window.HW_NOTES;                        // a previous set's notes must not leak into this one
  loadScript("notes.js", (ok, el) => {
    if (el) el.remove();
    if (dead) return;
    const N = window.HW_NOTES;
    if (ok && N && N.notes) {
      if (N.id && N.id !== HW.id) console.warn(`notes.js is for ${N.id}, this page is ${HW.id}; ignoring it`);
      else Object.keys(N.notes).forEach((k) => { if (N.notes[k]) fileNotes[k] = String(N.notes[k]); });
    }
    // drop drafts that the file now matches (after an export was committed)
    let changed = false;
    Object.keys(drafts).forEach((k) => { if (drafts[k] === (fileNotes[k] || "")) { delete drafts[k]; changed = true; } });
    if (changed) saveDrafts();
    renderAll();
  });

  function notesFileText() {
    const merged = Object.assign({}, fileNotes, drafts);
    const keys = Object.keys(merged).filter((k) => merged[k] && merged[k].trim()).sort((a, b) => Number(a) - Number(b) || a.localeCompare(b));
    const lit = (t) => (/`|\$\{|\\$/.test(t) ? JSON.stringify(t) : "String.raw`" + t + "`");
    const day = new Date().toISOString().slice(0, 10);
    return `/* Notes for HW ${HW.sec} · ${HW.title} — written by the homework page (Export notes.js), ${day}.
 * Save as notes.js in this set's folder (next to data.js). Edit here or on the page.
 * Keys are problem numbers. Text is plain text with $...$ / $$...$$ math; a blank line starts a new paragraph.
 * String.raw\`...\` keeps backslashes as typed (\\frac, \\int). */
window.HW_NOTES = {
  id: ${JSON.stringify(HW.id)},
  notes: {
${keys.map((k) => `    ${JSON.stringify(k)}: ${lit(merged[k])},`).join("\n")}
  },
};
`;
  }
  function exportNotes(copy) {
    const text = notesFileText();
    if (copy) {
      const done = () => flashSide("Copied notes.js to the clipboard.");
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, () => fallbackCopy(text, done));
      else fallbackCopy(text, done);
      return;
    }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type: "text/javascript" }));
    a.download = "notes.js";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    flashSide(`Downloaded notes.js — move it into ${location.pathname.split("/").slice(-4, -1).join("/")}/`);
  }
  function fallbackCopy(text, done) {
    const ta = document.createElement("textarea");
    ta.value = text; document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); done(); } catch (e) {}
    ta.remove();
  }
  function flashSide(msg) {
    const p = document.createElement("p");
    p.className = "note-hint flashmsg"; p.textContent = msg;
    nbox.appendChild(p);
    setTimeout(() => p.remove(), 6000);
  }

  // ---------------- keyboard ----------------
  on(document, "keydown", (ev) => {
    const t = ev.target;
    if (t && t.tagName === "TEXTAREA") {
      if (ev.key === "Escape") { editing = null; render(byN[t.closest(".prob").id.slice(1)] || HW.problems[0]); updateSide(); }
      else if (ev.key === "Enter" && (ev.ctrlKey || ev.metaKey)) { ev.preventDefault(); saveNote(Number(t.closest(".prob").id.slice(1)) || t.closest(".prob").id.slice(1), t.value); }
      return;
    }
    if (ev.ctrlKey || ev.metaKey || ev.altKey || (t && /^(INPUT|SELECT)$/.test(t.tagName))) return;
    const k = ev.key;
    if (k === "ArrowRight" || k === "j") { ev.preventDefault(); step(1); }
    else if (k === "ArrowLeft" || k === "k") { ev.preventDefault(); step(-1); }
    else if (k === "]" && nextSet) $("#set-next").click();
    else if (k === "[" && prevSet) $("#set-prev").click();
    else if (k === "o") setView(ui.view === "one" ? "list" : "one");
    else if (k === "n") $("#btn-notes").click();
    else if (k === "e" && byN[cur]) { ev.preventDefault(); openEditor(cur); }
    else if ((k === "b" || k === "a" || k === "w") && byN[cur]) {
      const m = { b: "blind", a: "answers", w: "work" }[k];
      st.per[cur] = m; partsOf(byN[cur]).forEach((_, i) => delete st.rev[cur + "." + i]); save(); render(byN[cur]); updateSide();
    }
  });

  // ---------------- start ----------------
  const m = location.hash.match(/^#p(\d+)$/);
  if (m && byN[m[1]]) cur = Number(m[1]);
  renderAll();
  typeset($("#hw-intro"));
  if (m && cards[m[1]]) {
    if (st.filter === "review") { st.filter = "all"; save(); applyFilter(); }
    requestAnimationFrame(() => { if (ui.view === "list") { pinned = cur; cards[m[1]].scrollIntoView({ block: "start" }); } cards[m[1]].classList.add("flash"); });
  }
  // Chapter label on the home button: pages live in ch<N>/..., and "Home" leads back to that chapter's hub.
  const chm = location.pathname.match(/\/ch(\d+)\//), hb = $(".home-btn");
  if (chm && hb && hb.lastChild && hb.lastChild.nodeType === 3) hb.lastChild.textContent = " Ch. " + chm[1];

  return { id: HW.id, destroy() { dead = true; offs.forEach(([t, e, f, o]) => t.removeEventListener(e, f, o)); } };
  }   // end mount

  // ---------------- switching sets in place ----------------
  const plainClick = (ev) => ev.button === 0 && !(ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.altKey);
  const setUrl = (h) => new URL(`${ROOT}${h.dir}/${h.href}`, location.href);
  // Load h's data.js, point the URL at h (relative img/ and notes.js then resolve there), re-mount below the tiles.
  function goSet(h, opts) {
    opts = opts || {};
    if (!h) return;
    if (current && h.id === current.id && !opts.force) { window.scrollTo(0, 0); return; }
    const url = setUrl(h), token = ++switching;
    document.documentElement.classList.add("hw-switching");
    const prevHW = window.HW;
    delete window.HW;
    loadScript(new URL("data.js", url).href, (ok, el) => {
      if (el) el.remove();
      if (token !== switching) return;           // a later switch took over
      const next = window.HW;
      if (!ok || !next || next.id !== h.id) { window.HW = prevHW; location.href = url.href; return; }
      if (opts.push !== false) {
        try { history.pushState({ hwId: h.id }, "", url.pathname + url.search + (opts.hash || "")); }
        catch (e) { location.href = url.href; return; }
      }
      if (current) current.destroy();
      $(".hw-top").replaceWith(PRISTINE.top.cloneNode(true));
      $("main.hw-layout").replaceWith(PRISTINE.main.cloneNode(true));
      window.scrollTo(0, 0);
      current = mount(next);
      document.documentElement.classList.remove("hw-switching");
    });
  }
  // tile clicks switch in place (Ctrl / Shift / middle click still open a new tab or window)
  tiles.addEventListener("click", (ev) => {
    const t = ev.target.closest(".sec-tile");
    if (!t || !plainClick(ev) || !window.MANIFEST) return;
    const h = window.MANIFEST.hw.find((x) => x.id === t.dataset.id);
    if (!h) return;
    ev.preventDefault();
    goSet(h);
  });
  // Back / Forward between sets
  window.addEventListener("popstate", () => {
    const M = window.MANIFEST;
    const h = M && M.hw.find((x) => setUrl(x).pathname === location.pathname);
    if (!h) { location.reload(); return; }
    if (current && h.id === current.id) return;  // only the #pN hash changed
    goSet(h, { push: false });
  });
  try { history.replaceState(Object.assign({}, history.state, { hwId: window.HW.id }), ""); } catch (e) {}

  current = mount(window.HW);
})();
