// Rate & rank page: 1–5 ratings, optional activation picks, ranked list, saving.
(function () {
  renderTabs("rate", "../");
  const state = loadState();
  let ratedFilter = "all";

  const entry = (id) => (state.ratings[id] = state.ratings[id] || {});
  function scoreOf(id) {
    const r = state.ratings[id];
    if (!r) return null;
    const vals = CRITERIA.map((c) => r[c.key]).filter((v) => typeof v === "number");
    return vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : null;
  }
  const ratedCount = (id) => {
    const r = state.ratings[id];
    return r ? CRITERIA.filter((c) => typeof r[c.key] === "number").length : 0;
  };
  const kept = (id) => ((state.ratings[id] || {}).keep || []);
  const keptText = (r) => kept(r.id).length ? `${kept(r.id).length} of ${r.activations.length}` : "–";
  const fmt = (n) => (n == null ? "–" : n.toFixed(1));

  // Criterion name with a hover/tap tooltip showing its question.
  const critTip = (c, text) =>
    `<span class="tip" tabindex="0">${esc(text)}<span class="tip-box" role="tooltip">${esc(c.question)}</span></span>`;

  function keepSummary(r) {
    const n = kept(r.id).length;
    return n ? `Keeping ${n} of ${r.activations.length}` : "Pick activations to keep (optional)";
  }

  function rowHTML(r) {
    const t = TEAMS[r.team];
    const rt = state.ratings[r.id] || {};
    const keep = rt.keep || [];
    const s = scoreOf(r.id);
    const acts = r.activations.map((a, i) => `<li>
        <label class="keep">
          <input type="checkbox" data-keep="${r.id}" data-i="${i}" ${keep.includes(i) ? "checked" : ""}>
          <span>${esc(a)}</span>
        </label>
      </li>`).join("");
    const crits = CRITERIA.map((c) => {
      const btns = [1, 2, 3, 4, 5].map((n) =>
        `<button type="button" data-rec="${r.id}" data-crit="${c.key}" data-val="${n}" aria-pressed="${rt[c.key] === n}" aria-label="${esc(c.label)} ${n} of 5">${n}</button>`).join("");
      return `<div class="crit"><span class="crit-name">${critTip(c, c.label)}</span><div class="scale" role="group" aria-label="${esc(c.label)}">${btns}</div></div>`;
    }).join("");

    return `<article class="rate-row" id="row-${r.id}">
      <div>
        <h3>${esc(r.brand)}</h3>
        <div class="meta"><span class="tag team">${esc(t.label)}</span><span class="tag">${esc(r.category)}</span></div>
        <p class="summary">${esc(r.summary)}</p>
        <div class="acts-head">
          <p class="acts-title">Activation ideas</p>
          <button type="button" class="pick-toggle" data-pick="${r.id}" aria-expanded="false">${keepSummary(r)} ▾</button>
        </div>
        <ul class="acts">${acts}</ul>
        <p class="pick-note">Optional. Check the ideas you'd keep. This doesn't change the score.</p>
        <span class="card-links" style="margin-top:8px"><a class="more" href="../partners/#${r.id}">Why this partner →</a><a class="more" href="../activations/#${r.id}">Activation details →</a></span>
      </div>
      <div class="rate-side">
        <div class="score-badge ${s != null ? "rated" : ""}" id="badge-${r.id}">
          <div class="num">${fmt(s)}</div><div class="lbl">Your score</div>
        </div>
        <div class="rating">
          ${crits}
          <div class="rationale">
            <label for="note-${r.id}">Why this rating? (optional)</label>
            <textarea id="note-${r.id}" data-note="${r.id}" placeholder="e.g. Love the room packages, but courtside signage is already sold.">${esc(rt.note || "")}</textarea>
          </div>
        </div>
      </div>
    </article>`;
  }

  function updateCount() {
    const total = RECS.filter((r) => ratedCount(r.id) > 0).length;
    $("#count").textContent = `${total} of ${RECS.length} partners rated`;
  }

  function renderRows() {
    const list = RECS.filter((r) => {
      const done = ratedCount(r.id) > 0;
      return ratedFilter === "all" || (ratedFilter === "rated" ? done : !done);
    });
    $("#rows").innerHTML = list.length ? list.map(rowHTML).join("") : `<p class="placeholder">Nothing here yet.</p>`;
    updateCount();
  }

  $("#rated-filter").addEventListener("change", (e) => { ratedFilter = e.target.value; renderRows(); });

  $("#rows").addEventListener("click", (e) => {
    // Open / close the activation picker
    const tog = e.target.closest("[data-pick]");
    if (tog) {
      const row = $("#row-" + tog.dataset.pick);
      const open = row.classList.toggle("picking");
      tog.setAttribute("aria-expanded", open);
      tog.textContent = (open ? "Done picking" : keepSummary(recById(tog.dataset.pick))) + (open ? " ▴" : " ▾");
      return;
    }
    // Rating buttons
    const b = e.target.closest("button[data-crit]");
    if (!b) return;
    const { rec, crit } = b.dataset;
    const val = Number(b.dataset.val);
    const r = entry(rec);
    if (r[crit] === val) delete r[crit]; else r[crit] = val; // click again to clear
    saveState(state);
    b.parentElement.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", Number(x.dataset.val) === r[crit]));
    const s = scoreOf(rec);
    const badge = $("#badge-" + rec);
    badge.classList.toggle("rated", s != null);
    badge.querySelector(".num").textContent = fmt(s);
    updateCount();
    renderRanked();
  });

  $("#rows").addEventListener("change", (e) => {
    const box = e.target.closest("[data-keep]");
    if (!box) return;
    const r = entry(box.dataset.keep);
    const i = Number(box.dataset.i);
    const set = new Set(r.keep || []);
    box.checked ? set.add(i) : set.delete(i);
    r.keep = [...set].sort((a, b) => a - b);
    saveState(state);
    renderRanked();
  });

  $("#rows").addEventListener("input", (e) => {
    const id = e.target.dataset.note;
    if (!id) return;
    entry(id).note = e.target.value;
    saveState(state);
  });

  // ----- ranked list -----
  $("#ranked-head").innerHTML = `<th>#</th><th>Partner</th>` +
    CRITERIA.map((c) => `<th>${critTip(c, c.short)}</th>`).join("") +
    `<th>Score</th><th>Activations kept</th>`;

  function rankedRows() {
    return RECS.map((r) => ({ r, s: scoreOf(r.id), n: ratedCount(r.id) }))
      .filter((x) => x.s != null)
      // Fully rated partners rank above partly rated ones, so one high score can't jump the list.
      .sort((a, b) => (b.n === CRITERIA.length) - (a.n === CRITERIA.length) || b.s - a.s || b.n - a.n);
  }

  function renderRanked() {
    const rows = rankedRows();
    const body = $("#ranked tbody");
    const cols = CRITERIA.length + 4;
    if (!rows.length) {
      body.innerHTML = `<tr><td colspan="${cols}">Rate at least one partner to start your ranked list.</td></tr>`;
      $("#ranked-note").textContent = "Score = the average of the criteria you've rated. 5 is best.";
      return;
    }
    body.innerHTML = rows.map((x, i) => {
      const rt = state.ratings[x.r.id];
      const cells = CRITERIA.map((c) => `<td>${typeof rt[c.key] === "number" ? rt[c.key] : "–"}</td>`).join("");
      return `<tr class="${i < 3 ? "top" : ""}">
        <td>${i + 1}</td><td><a class="linkchip" href="#${x.r.id}">${esc(x.r.brand)}</a></td>
        ${cells}
        <td class="score">${fmt(x.s)}</td><td>${keptText(x.r)}</td></tr>`;
    }).join("");
    const partial = rows.filter((x) => x.n < CRITERIA.length).length;
    $("#ranked-note").textContent =
      `${rows.length} of ${RECS.length} partners rated. Score = the average of the criteria you've rated. 5 is best.` +
      (partial ? ` ${partial} partner${partial > 1 ? "s are" : " is"} only partly rated and listed after the fully rated ones.` : "");
  }

  // ----- saving -----
  const csvCell = (v) => {
    const s = v == null ? "" : String(v);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  $("#save-csv").addEventListener("click", () => {
    const rows = rankedRows();
    if (!rows.length) { $("#ranked-note").textContent = "Rate at least one partner first."; return; }
    const head = ["Rank", "Partner", "Category", ...CRITERIA.map((c) => c.label), "Score", "Activations kept", "Rationale"];
    const lines = [head.join(",")];
    rows.forEach((x, i) => {
      const rt = state.ratings[x.r.id];
      const keptNames = (rt.keep || []).map((k) => x.r.activations[k]).join("; ");
      lines.push([i + 1, x.r.brand, x.r.category, ...CRITERIA.map((c) => rt[c.key]), x.s.toFixed(2), keptNames, rt.note || ""].map(csvCell).join(","));
    });
    const who = `Rated by: ${state.reviewer || "(not given)"}`;
    const csv = `Chicago Sky Finalist Ideas - ranked list\n${csvCell(who)}\nSaved: ${new Date().toLocaleString()}\n\n` + lines.join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.download = "chicago-sky-ranked-partners.csv";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });
  $("#save-pdf").addEventListener("click", () => window.print());

  let armed = false;
  $("#reset").addEventListener("click", (e) => {
    if (!armed) {
      armed = true;
      e.target.textContent = "Click again to clear everything";
      setTimeout(() => { armed = false; e.target.textContent = "Clear all ratings"; }, 3000);
      return;
    }
    armed = false;
    e.target.textContent = "Clear all ratings";
    state.ratings = {};
    saveState(state);
    renderRows(); renderRanked();
  });

  // ----- example ratings (class demo only; the button is hidden on /sky/) -----
  // The tester's ratings: brand fit, category need, fan appeal, value proposition, feasibility.
  const EXAMPLE = {
    bmw: [5, 5, 5, 5, 5], hyatt: [5, 5, 4, 5, 4], kendra: [5, 4, 5, 4, 5],
    athletico: [5, 5, 4, 4, 5], umg: [4, 4, 5, 4, 5], kumon: [4, 4, 4, 5, 5],
    ley: [4, 4, 4, 4, 4], spotify: [4, 4, 3, 4, 4], parks: [3, 3, 4, 4, 5]
  };
  const demoBtn = document.getElementById("load-example");
  if (demoBtn) demoBtn.addEventListener("click", () => {
    Object.entries(EXAMPLE).forEach(([id, vals]) => {
      const r = entry(id);
      CRITERIA.forEach((c, i) => { r[c.key] = vals[i]; });
    });
    saveState(state);
    renderRows(); renderRanked();
    document.getElementById("ranked-section").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  // ----- reviewer -----
  const reviewer = $("#reviewer");
  reviewer.value = state.reviewer || "";
  reviewer.addEventListener("input", () => { state.reviewer = reviewer.value; saveState(state); });

  renderRows();
  renderRanked();
  flashTarget("row-");
  window.addEventListener("hashchange", () => flashTarget("row-"));
})();
