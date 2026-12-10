// Shared helpers for the three tool pages.
const STORE_KEY = "sky-finalist-ratings-v1";

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const $ = (sel) => document.querySelector(sel);
const recById = (id) => RECS.find((r) => r.id === id);
const flagsFor = (id) => CONFLICTS.filter((c) => (c.recs || []).includes(id));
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
