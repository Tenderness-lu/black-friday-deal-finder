// Rendering: deal cards, the deal detail page, and the cross-store table.
// All text comes from data.js; the only links out are the store links.
import { deals, VERDICTS, COMPARED, CHECKED_LABEL } from "./data.js";
import { money, discountPct, saveLabel } from "./format.js";

export function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

export function verdictBadge(deal) {
  const v = VERDICTS[deal.verdict];
  return `<span class="verdict ${v.cls}">${escapeHtml(v.label)}</span>`;
}

export function storeBadge(store) {
  return `<span class="store">${escapeHtml(store)}</span>`;
}

export function dealCard(deal) {
  const pct = discountPct(deal);
  const also = deal.alsoAt
    ? `<p class="also">Also at ${escapeHtml(deal.alsoAt.store)} for ${money(deal.alsoAt.price)}</p>`
    : "";
  return `<article class="card" data-id="${deal.id}">
    <div class="card-top"><span class="cat">${escapeHtml(deal.category)}</span>${storeBadge(deal.store)}</div>
    <h3><a href="#/deal/${deal.id}">${escapeHtml(deal.title)}</a></h3>
    <p class="prices"><span class="now">${money(deal.price)}</span>
      <span class="was">${money(deal.was)}</span>
      <span class="off">-${pct}%</span></p>
    <p class="save">${saveLabel(deal)} ${verdictBadge(deal)}</p>
    <p class="evidence">${escapeHtml(deal.evidence)}</p>
    ${also}
    <p class="meta">Checked ${CHECKED_LABEL} &middot; ${escapeHtml(deal.source)}</p>
    <a class="buy" href="${deal.url}" target="_blank" rel="noopener">View at ${escapeHtml(deal.store)} &rarr;</a>
  </article>`;
}

export function dealList(list) {
  if (!list.length) {
    return `<p class="empty">No deals match. Clear a filter or try another search.</p>`;
  }
  return `<div class="grid">${list.map(dealCard).join("")}</div>`;
}

export function dealDetail(deal) {
  const pct = discountPct(deal);
  const also = deal.alsoAt
    ? `<tr><th>Also at</th><td>${escapeHtml(deal.alsoAt.store)} — ${money(deal.alsoAt.price)} (checked ${CHECKED_LABEL})</td></tr>`
    : "";
  return `<section class="detail">
    <p><a href="#/">&larr; All deals</a></p>
    <div class="detail-top"><span class="cat">${escapeHtml(deal.category)}</span>${storeBadge(deal.store)} ${verdictBadge(deal)}</div>
    <h2>${escapeHtml(deal.title)}</h2>
    <p class="prices big"><span class="now">${money(deal.price)}</span>
      <span class="was">${money(deal.was)}</span>
      <span class="off">-${pct}%</span></p>
    <p class="save">${saveLabel(deal)} &middot; ${escapeHtml(deal.evidence)}</p>
    <table class="facts">
      <tr><th>Store</th><td>${escapeHtml(deal.store)}</td></tr>
      <tr><th>Sale price</th><td>${money(deal.price)}</td></tr>
      <tr><th>Usual price</th><td>${money(deal.was)}</td></tr>
      <tr><th>Discount</th><td>${pct}% (${saveLabel(deal)})</td></tr>
      <tr><th>Price checked</th><td>${CHECKED_LABEL}</td></tr>
      <tr><th>Where it was read</th><td>${escapeHtml(deal.source)}</td></tr>
      ${also}
    </table>
    <p><a class="buy big" href="${deal.url}" target="_blank" rel="noopener">View at ${escapeHtml(deal.store)} &rarr;</a></p>
    <p class="meta">Prices change fast on Black Friday. This price was read at the source above on ${CHECKED_LABEL}; check the store page before you buy.</p>
  </section>`;
}

export function compareTable() {
  const rows = COMPARED.map((id) => {
    const d = deals.find((x) => x.id === id);
    if (!d || !d.alsoAt) return "";
    const best = d.price <= d.alsoAt.price ? d.store : d.alsoAt.store;
    return `<tr>
      <td><a href="#/deal/${d.id}">${escapeHtml(d.title)}</a></td>
      <td>${escapeHtml(d.store)} — <strong>${money(d.price)}</strong></td>
      <td>${escapeHtml(d.alsoAt.store)} — <strong>${money(d.alsoAt.price)}</strong></td>
      <td>${escapeHtml(best)} wins by ${money(Math.abs(d.price - d.alsoAt.price))}</td>
    </tr>`;
  }).join("");
  return `<section class="compare">
    <h2>Same product, two stores</h2>
    <p>Five products we found at two stores. Both prices were checked ${CHECKED_LABEL}.</p>
    <table class="compare-table">
      <tr><th>Product</th><th>Our pick</th><th>Also at</th><th>Cheapest</th></tr>
      ${rows}
    </table>
  </section>`;
}

export function statsBar(list) {
  const newLows = list.filter((d) => d.verdict === "NEW LOW").length;
  const best = list.length ? Math.max(...list.map(discountPct)) : 0;
  return `<p class="stats"><strong>${list.length} deals</strong> &middot; ${newLows} new lows &middot; up to ${best}% off &middot; prices checked ${CHECKED_LABEL}</p>`;
}
