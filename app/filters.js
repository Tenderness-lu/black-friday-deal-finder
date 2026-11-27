// Filtering and sorting for the deal list. State is plain data; nothing here
// touches the DOM, so the list logic is testable on its own.
import { discountPct, saveAmount } from "./format.js";
import { VERDICTS } from "./data.js";

export function blankState() {
  return { query: "", category: "All", store: "All stores", minDiscount: 0, sort: "discount", verdict: "All" };
}

export function applyFilters(deals, state) {
  const q = state.query.trim().toLowerCase();
  return deals.filter((d) => {
    if (state.category !== "All" && d.category !== state.category) return false;
    if (state.store !== "All stores" && d.store !== state.store) return false;
    if (state.verdict !== "All" && d.verdict !== state.verdict) return false;
    if (discountPct(d) < state.minDiscount) return false;
    if (q && !(d.title.toLowerCase().includes(q) || d.store.toLowerCase().includes(q) || d.category.toLowerCase().includes(q))) return false;
    return true;
  });
}

export function applySort(list, sort) {
  const out = [...list];
  if (sort === "discount") out.sort((a, b) => discountPct(b) - discountPct(a) || saveAmount(b) - saveAmount(a));
  else if (sort === "price-low") out.sort((a, b) => a.price - b.price);
  else if (sort === "price-high") out.sort((a, b) => b.price - a.price);
  else if (sort === "saving") out.sort((a, b) => saveAmount(b) - saveAmount(a));
  else if (sort === "verdict") out.sort((a, b) => VERDICTS[b.verdict].rank - VERDICTS[a.verdict].rank || discountPct(b) - discountPct(a));
  return out;
}

export function visibleDeals(deals, state) {
  return applySort(applyFilters(deals, state), state.sort);
}
