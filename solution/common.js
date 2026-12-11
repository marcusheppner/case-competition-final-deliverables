// Shared helpers for the three tool pages.
const STORE_KEY = "sky-finalist-ratings-v3"; // v3: five criteria

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const $ = (sel) => document.querySelector(sel);
const recById = (id) => RECS.find((r) => r.id === id);
const listHTML = (items) => `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
    if (saved && saved.ratings) return saved;
  } catch (e) { /* storage unavailable */ }
  return { reviewer: "", ratings: {} };
}
function saveState(state) {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {}
}

// Briefly highlight an element after jumping to it (used with #anchors).
function flashTarget(prefix) {
  const id = location.hash.slice(1);
  if (!id) return;
  const el = document.getElementById(prefix + id);
  if (!el) return;
  el.scrollIntoView({ block: "start" });
  el.classList.add("flash");
  setTimeout(() => el.classList.remove("flash"), 1800);
}

// Risks with the team's response underneath, where they gave one.
function riskListHTML(items) {
  if (!items.length) return `<p class="muted none">None listed.</p>`;
  return `<ul class="risks">${items.map((x) => `<li>${esc(x.risk)}${
    x.response ? `<div class="response"><span>Team's response:</span> ${esc(x.response)}</div>` : ""
  }</li>`).join("")}</ul>`;
}

// Tool tabs. root = path from this page back to /solution/ ("" , "../").
function renderTabs(active, root) {
  const tabs = [["findings", "", "Findings"], ["partners", "partners/", "Partners"], ["activations", "activations/", "Activations"], ["rate", "rate/", "Rate &amp; rank"]];
  document.getElementById("tool-tabs").innerHTML = tabs.map(([key, path, label], i) =>
    `<li><a href="${(root + path) || "./"}"${key === active ? ' aria-current="page"' : ""}><span class="n">${i + 1}</span> ${label}</a></li>`
  ).join("");
}

// Finalist + category filter bar shared by Partners and Activations.
function setupFilters(onChange) {
  const filters = { team: "all", category: "all" };
  const teamWrap = $("#team-filter");
  teamWrap.innerHTML = [["all", "All"], ["1", "Finalist 1"], ["2", "Finalist 2"], ["3", "Finalist 3"]]
    .map(([v, l]) => `<button type="button" class="chip" data-team="${v}" aria-pressed="${v === "all"}">${l}</button>`).join("");
  teamWrap.addEventListener("click", (e) => {
    const b = e.target.closest("[data-team]");
    if (!b) return;
    filters.team = b.dataset.team;
    teamWrap.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", c.dataset.team === filters.team));
    onChange(filters);
  });
  const cat = $("#cat-filter");
  CATEGORIES.forEach((c) => cat.insertAdjacentHTML("beforeend", `<option value="${esc(c)}">${esc(c)}</option>`));
  cat.addEventListener("change", () => { filters.category = cat.value; onChange(filters); });
  return filters;
}
const matches = (r, f) => (f.team === "all" || String(r.team) === f.team) && (f.category === "all" || r.category === f.category);
