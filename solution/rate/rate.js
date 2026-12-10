// Rate & rank page: 1–5 ratings, ranked list, saving.
(function () {
  const state = loadState();
  let ratedFilter = "all";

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
  const fmt = (n) => (n == null ? "–" : n.toFixed(1));

  function rowHTML(r) {
    const t = TEAMS[r.team];
    const rt = state.ratings[r.id] || {};
    const s = scoreOf(r.id);
    const flag = flagsFor(r.id).length
      ? `<span class="flag-mini">⚠ Research conflict: see <a href="../partners/#${r.id}">details</a></span>` : "";
    const crits = CRITERIA.map((c) => {
      const btns = [1, 2, 3, 4, 5].map((n) =>
        `<button type="button" data-rec="${r.id}" data-crit="${c.key}" data-val="${n}" aria-pressed="${rt[c.key] === n}" aria-label="${esc(c.label)} ${n} of 5">${n}</button>`).join("");
      return `<div class="crit"><span class="crit-name">${esc(c.label)}</span><div class="scale" role="group" aria-label="${esc(c.label)}">${btns}</div></div>`;
    }).join("");

    return `<article class="rate-row" id="row-${r.id}">
      <div>
        <h3>${esc(r.brand)}</h3>
        <div class="meta"><span class="tag team">${esc(t.label)}</span><span class="tag">${esc(r.category)}</span></div>
        <p class="summary">${esc(r.summary)}</p>
        <p class="acts-title">Activation ideas</p>
        <ul class="acts">${r.activations.map((a) => `<li>${esc(a)}</li>`).join("")}</ul>
        ${flag}
        <a class="more" href="../partners/#${r.id}">Full pitch, reasons and risks →</a>
      </div>
      <div class="rate-side">
        <div class="score-badge ${s != null ? "rated" : ""}" id="badge-${r.id}">
          <div class="num">${fmt(s)}</div><div class="lbl">Your score</div>
        </div>
        <div class="rating">
          ${crits}
          <div class="rationale">
            <label for="note-${r.id}">Why this rating? (optional)</label>
            <textarea id="note-${r.id}" data-note="${r.id}" placeholder="e.g. Great fit, but we already have a food partner.">${esc(rt.note || "")}</textarea>
          </div>
        </div>
      </div>
    </article>`;
  }

  function renderRows() {
    const list = RECS.filter((r) => {
      const done = ratedCount(r.id) > 0;
      return ratedFilter === "all" || (ratedFilter === "rated" ? done : !done);
    });
    $("#rows").innerHTML = list.length ? list.map(rowHTML).join("") : `<p class="placeholder">Nothing here yet.</p>`;
    const total = RECS.filter((r) => ratedCount(r.id) > 0).length;
    $("#count").textContent = `${total} of ${RECS.length} partners rated`;
  }

  $("#rated-filter").addEventListener("change", (e) => { ratedFilter = e.target.value; renderRows(); });

  $("#rows").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-crit]");
    if (!b) return;
    const { rec, crit } = b.dataset;
    const val = Number(b.dataset.val);
    const r = (state.ratings[rec] = state.ratings[rec] || {});
    if (r[crit] === val) delete r[crit]; else r[crit] = val; // click again to clear
    saveState(state);
    b.parentElement.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", Number(x.dataset.val) === r[crit]));
    const s = scoreOf(rec);
    const badge = $("#badge-" + rec);
    badge.classList.toggle("rated", s != null);
    badge.querySelector(".num").textContent = fmt(s);
    const total = RECS.filter((x) => ratedCount(x.id) > 0).length;
    $("#count").textContent = `${total} of ${RECS.length} partners rated`;
    renderRanked();
  });

  $("#rows").addEventListener("input", (e) => {
    const id = e.target.dataset.note;
    if (!id) return;
    (state.ratings[id] = state.ratings[id] || {}).note = e.target.value;
    saveState(state);
  });

  // ----- ranked list -----
  function rankedRows() {
    return RECS.map((r) => ({ r, s: scoreOf(r.id), n: ratedCount(r.id) }))
      .filter((x) => x.s != null)
      // Fully rated partners rank above partly rated ones, so one high score can't jump the list.
      .sort((a, b) => (b.n === CRITERIA.length) - (a.n === CRITERIA.length) || b.s - a.s || b.n - a.n);
  }

  function renderRanked() {
    const rows = rankedRows();
    const body = $("#ranked tbody");
    if (!rows.length) {
      body.innerHTML = `<tr><td colspan="8">Rate at least one partner to start your ranked list.</td></tr>`;
      $("#ranked-note").textContent = "Score = the average of the criteria you've rated. 5 is best.";
      return;
    }
    body.innerHTML = rows.map((x, i) => {
      const rt = state.ratings[x.r.id];
      const cell = (k) => (typeof rt[k] === "number" ? rt[k] : "–");
      return `<tr class="${i < 3 ? "top" : ""}">
        <td>${i + 1}</td><td><a class="linkchip" href="#${x.r.id}">${esc(x.r.brand)}</a></td>
        <td>${esc(TEAMS[x.r.team].label)}</td>
        <td>${cell("cost")}</td><td>${cell("revenue")}</td><td>${cell("fit")}</td><td>${cell("practicality")}</td>
        <td class="score">${fmt(x.s)}</td></tr>`;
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
    const head = ["Rank", "Partner", "Finalist", "Category", "Cost", "Revenue potential", "Fit", "Practicality", "Score", "Rationale"];
    const lines = [head.join(",")];
    rows.forEach((x, i) => {
      const rt = state.ratings[x.r.id];
      lines.push([i + 1, x.r.brand, TEAMS[x.r.team].label, x.r.category, rt.cost, rt.revenue, rt.fit, rt.practicality, x.s.toFixed(2), rt.note || ""].map(csvCell).join(","));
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

  // ----- reviewer -----
  const reviewer = $("#reviewer");
  reviewer.value = state.reviewer || "";
  reviewer.addEventListener("input", () => { state.reviewer = reviewer.value; saveState(state); });

  renderRows();
  renderRanked();
  flashTarget("row-");
  window.addEventListener("hashchange", () => flashTarget("row-"));
})();
