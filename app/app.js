// Wiring: controls, hash routing, and rendering. The page has two views:
// the deal list (#/) and one deal's detail page (#/deal/<id>).
import { deals, CATEGORIES, STORES } from "./data.js";
import { blankState, visibleDeals } from "./filters.js";
import { dealList, dealDetail, compareTable, statsBar } from "./render.js";

const state = blankState();
const root = document.getElementById("view");
const count = document.getElementById("count");
const search = document.getElementById("search");
const categoryRow = document.getElementById("categories");
const storeSel = document.getElementById("store");
const discountSel = document.getElementById("discount");
const sortSel = document.getElementById("sort");
const verdictSel = document.getElementById("verdict");

function render() {
  const hash = location.hash || "#/";
  const match = hash.match(/^#\/deal\/([\w-]+)$/);
  if (match) {
    const deal = deals.find((d) => d.id === match[1]);
    root.innerHTML = deal ? dealDetail(deal) : `<p class="empty">No such deal. <a href="#/">Back to all deals</a>.</p>`;
    count.textContent = deal ? deal.title : "";
    document.title = deal ? deal.title + " — Deal Beacon" : "Deal Beacon";
    window.scrollTo(0, 0);
    return;
  }
  const list = visibleDeals(deals, state);
  root.innerHTML = statsBar(list) + dealList(list) + compareTable();
  count.textContent = list.length + " of " + deals.length + " deals";
  document.title = "Deal Beacon — Black Friday 2026";
}

function buildControls() {
  categoryRow.innerHTML = CATEGORIES.map((c) =>
    `<button type="button" data-cat="${c}" class="${c === state.category ? "on" : ""}">${c}</button>`).join("");
  categoryRow.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-cat]");
    if (!b) return;
    state.category = b.dataset.cat;
    categoryRow.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
    render();
  });
  storeSel.innerHTML = STORES.map((s) => `<option>${s}</option>`).join("");
  storeSel.addEventListener("change", () => { state.store = storeSel.value; render(); });
  discountSel.addEventListener("change", () => { state.minDiscount = Number(discountSel.value); render(); });
  sortSel.addEventListener("change", () => { state.sort = sortSel.value; render(); });
  verdictSel.addEventListener("change", () => { state.verdict = verdictSel.value; render(); });
  search.addEventListener("input", () => { state.query = search.value; render(); });
}

buildControls();
window.addEventListener("hashchange", render);
render();
