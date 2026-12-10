// Finalist Ideas tool: filtering, 1–5 ratings, ranking, saving.
(function () {
  const STORE_KEY = "sky-finalist-ratings-v1";

  // ---------- state ----------
  // ratings[recId] = { cost, revenue, fit, practicality, note }
  let state = { reviewer: "", ratings: {} };
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
    if (saved && saved.ratings) state = saved;
  } catch (e) { /* storage unavailable: ratings live only on this page */ }

  function persist() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  const filters = { team: "all", category: "all", rated: "all" };

  // ---------- helpers ----------
  const $ = (sel) => document.querySelector(sel);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const recById = (id) => RECS.find((r) => r.id === id);

  function scoreOf(id) {
    const r = state.ratings[id];
    if (!r) return null;
    const vals = CRITERIA.map((c) => r[c.key]).filter((v) => typeof v === "number");
    if (!vals.length) return null;
    return vals.reduce((a, b) => a + b, 0) / vals.length;
  }
  function ratedCount(id) {
    const r = state.ratings[id];
    return r ? CRITERIA.filter((c) => typeof r[c.key] === "number").length : 0;
  }
  const fmt = (n) => (n == null ? "–" : n.toFixed(1));

  // Conflicts that mention a given idea, shown as a flag on its card.
  function flagsFor(id) {
    return CONFLICTS.filter((c) => (c.recs || []).includes(id));
  }

  // ---------- filters ----------
  function buildFilters() {
    const teamWrap = $("#team-filter");
    const opts = [["all", "All"], ["1", "Finalist 1"], ["2", "Finalist 2"], ["3", "Finalist 3"]];
    teamWrap.innerHTML = opts
      .map(([v, l]) => `<button type="button" class="chip" data-team="${v}" aria-pressed="${filters.team === v}">${l}</button>`)
      .join("");
    teamWrap.addEventListener("click", (e) => {
      const b = e.target.closest("[data-team]");
      if (!b) return;
      filters.team = b.dataset.team;
      teamWrap.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", c.dataset.team === filters.team));
      renderRecs();
    });

    const cat = $("#cat-filter");
    CATEGORIES.forEach((c) => cat.insertAdjacentHTML("beforeend", `<option value="${esc(c)}">${esc(c)}</option>`));
    cat.addEventListener("change", () => { filters.category = cat.value; renderRecs(); });

    $("#rated-filter").addEventListener("change", (e) => { filters.rated = e.target.value; renderRecs(); });
  }

  function visibleRecs() {
    return RECS.filter((r) => {
      if (filters.team !== "all" && String(r.team) !== filters.team) return false;
      if (filters.category !== "all" && r.category !== filters.category) return false;
      const done = ratedCount(r.id) > 0;
      if (filters.rated === "rated" && !done) return false;
      if (filters.rated === "unrated" && done) return false;
      return true;
    });
  }

  // ---------- idea cards ----------
  function cardHTML(r) {
    const t = TEAMS[r.team];
    const rating = state.ratings[r.id] || {};
    const s = scoreOf(r.id);
    const list = (items) => `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;
    const flags = flagsFor(r.id)
      .map((f) => `<div class="flagnote">⚠ <strong>${esc(f.title)}</strong> ${esc(f.detail)}</div>`)
      .join("");

    const crits = CRITERIA.map((c) => {
      const btns = [1, 2, 3, 4, 5]
        .map((n) => `<button type="button" data-rec="${r.id}" data-crit="${c.key}" data-val="${n}" aria-pressed="${rating[c.key] === n}" aria-label="${esc(c.label)} ${n} of 5">${n}</button>`)
        .join("");
      return `<div class="crit">
          <span class="crit-name">${esc(c.label)}</span>
          <div class="scale" role="group" aria-label="${esc(c.label)}">${btns}</div>
          <span class="crit-hint">${esc(c.hint)}</span>
        </div>`;
    }).join("");

    return `<article class="rec" id="rec-${r.id}">
      <div class="rec-top">
        <div>
          <h3>${esc(r.brand)}</h3>
          <div class="meta">
            <span class="tag team">${esc(t.label)}</span>
            <span class="tag">${esc(r.category)}</span>
          </div>
          <p class="members">${esc(t.members)}</p>
        </div>
        <div class="score-badge ${s != null ? "rated" : ""}" id="badge-${r.id}">
          <div class="num">${fmt(s)}</div>
          <div class="lbl">Your score</div>
        </div>
      </div>
      <p class="summary">${esc(r.summary)}</p>
      <p class="gap"><strong>Gap it fills:</strong> ${esc(r.gap)}</p>
      <details>
        <summary>Why, activation ideas and risks</summary>
        <div class="detail-cols">
          <div><h4>Why this partner</h4>${list(r.why)}</div>
          <div><h4>Activation ideas</h4>${list(r.activations)}</div>
          <div><h4>Risks the team flagged</h4>${list(r.risks)}</div>
        </div>
      </details>
      ${flags}
      <div class="rating">
        ${crits}
        <div class="rationale">
          <label for="note-${r.id}">Why this rating? (optional)</label>
          <textarea id="note-${r.id}" data-note="${r.id}" placeholder="e.g. Great fit, but we already have a food partner on a long contract.">${esc(rating.note || "")}</textarea>
        </div>
      </div>
    </article>`;
  }

  function renderRecs() {
    const list = visibleRecs();
    $("#recs").innerHTML = list.length
      ? list.map(cardHTML).join("")
      : `<p class="placeholder">No ideas match these filters.</p>`;
    $("#count").textContent = `Showing ${list.length} of ${RECS.length} ideas`;
  }

  $("#recs").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-crit]");
    if (!b) return;
    const { rec, crit } = b.dataset;
    const val = Number(b.dataset.val);
    const r = (state.ratings[rec] = state.ratings[rec] || {});
    r[crit] = r[crit] === val ? undefined : val; // click again to clear
    if (r[crit] === undefined) delete r[crit];
    persist();
    b.parentElement.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", Number(x.dataset.val) === r[crit]));
    const s = scoreOf(rec);
    const badge = $("#badge-" + rec);
    badge.classList.toggle("rated", s != null);
    badge.querySelector(".num").textContent = fmt(s);
    renderRanked();
  });

  $("#recs").addEventListener("input", (e) => {
    const id = e.target.dataset.note;
    if (!id) return;
    (state.ratings[id] = state.ratings[id] || {}).note = e.target.value;
    persist();
  });

  // ---------- agree / conflict ----------
  function noteHTML(n, kind) {
    const chips = (n.recs || [])
      .map((id) => `<button type="button" class="linkchip" data-goto="${id}">${esc(recById(id).brand)} ↓</button>`)
      .join("");
    return `<div class="note ${kind}"><h3>${esc(n.title)}</h3><p>${esc(n.detail)}</p>${chips}</div>`;
  }
  function renderCompare() {
    $("#agreements").innerHTML = AGREEMENTS.map((n) => noteHTML(n, "agree")).join("");
    $("#conflicts").innerHTML = CONFLICTS.map((n) => noteHTML(n, "conflict")).join("");
  }
  document.addEventListener("click", (e) => {
    const g = e.target.closest("[data-goto]");
    if (!g) return;
    let el = document.getElementById("rec-" + g.dataset.goto);
    if (!el) {
      // Card hidden by a filter: clear filters first.
      filters.team = "all"; filters.category = "all"; filters.rated = "all";
      $("#cat-filter").value = "all"; $("#rated-filter").value = "all";
      document.querySelectorAll("#team-filter .chip").forEach((c) => c.setAttribute("aria-pressed", c.dataset.team === "all"));
      renderRecs();
      el = document.getElementById("rec-" + g.dataset.goto);
    }
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    el.classList.add("flash");
    setTimeout(() => el.classList.remove("flash"), 1600);
  });

  // ---------- ranked list ----------
  function rankedRows() {
    return RECS.map((r) => ({ r, s: scoreOf(r.id), n: ratedCount(r.id) }))
      .filter((x) => x.s != null)
      .sort((a, b) => b.s - a.s || b.n - a.n);
  }

  function renderRanked() {
    const rows = rankedRows();
    const body = $("#ranked tbody");
    if (!rows.length) {
      body.innerHTML = `<tr><td colspan="8">Rate at least one idea to start your ranked list.</td></tr>`;
      $("#ranked-note").textContent = "Score = the average of the criteria you've rated. 5 is best.";
      return;
    }
    body.innerHTML = rows.map((x, i) => {
      const rt = state.ratings[x.r.id];
      const cell = (k) => (typeof rt[k] === "number" ? rt[k] : "–");
      return `<tr class="${i < 3 ? "top" : ""}">
        <td>${i + 1}</td>
        <td><button type="button" class="linkchip" data-goto="${x.r.id}">${esc(x.r.brand)}</button></td>
        <td>${esc(TEAMS[x.r.team].label)}</td>
        <td>${cell("cost")}</td><td>${cell("revenue")}</td><td>${cell("fit")}</td><td>${cell("practicality")}</td>
        <td class="score">${fmt(x.s)}</td>
      </tr>`;
    }).join("");
    const partial = rows.filter((x) => x.n < CRITERIA.length).length;
    $("#ranked-note").textContent =
      `${rows.length} of ${RECS.length} ideas rated. Score = the average of the criteria you've rated. 5 is best.` +
      (partial ? ` ${partial} idea${partial > 1 ? "s are" : " is"} only partly rated.` : "");
  }

  // ---------- saving ----------
  function csvCell(v) {
    const s = v == null ? "" : String(v);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  }
  $("#save-csv").addEventListener("click", () => {
    const rows = rankedRows();
    if (!rows.length) { alertInline("Rate at least one idea first."); return; }
    const head = ["Rank", "Idea", "Finalist", "Category", "Cost", "Revenue potential", "Fit", "Practicality", "Score", "Rationale"];
    const lines = [head.join(",")];
    rows.forEach((x, i) => {
      const rt = state.ratings[x.r.id];
      lines.push([i + 1, x.r.brand, TEAMS[x.r.team].label, x.r.category, rt.cost, rt.revenue, rt.fit, rt.practicality, x.s.toFixed(2), rt.note || ""].map(csvCell).join(","));
    });
    const who = state.reviewer ? `Rated by: ${state.reviewer}` : "Rated by: (not given)";
    const csv = `Chicago Sky Finalist Ideas - ranked list\n${csvCell(who)}\nSaved: ${new Date().toLocaleString()}\n\n` + lines.join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "chicago-sky-ranked-ideas.csv";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });

  $("#save-pdf").addEventListener("click", () => window.print());

  let resetArmed = false;
  $("#reset").addEventListener("click", (e) => {
    if (!resetArmed) {
      resetArmed = true;
      e.target.textContent = "Click again to clear everything";
      setTimeout(() => { resetArmed = false; e.target.textContent = "Clear all ratings"; }, 3000);
      return;
    }
    state.ratings = {};
    persist();
    resetArmed = false;
    e.target.textContent = "Clear all ratings";
    renderRecs(); renderRanked();
  });

  function alertInline(msg) {
    $("#ranked-note").textContent = msg;
  }

  // ---------- reviewer ----------
  const reviewer = $("#reviewer");
  reviewer.value = state.reviewer || "";
  reviewer.addEventListener("input", () => { state.reviewer = reviewer.value; persist(); });

  // ---------- start ----------
  buildFilters();
  renderRecs();
  renderCompare();
  renderRanked();
})();
