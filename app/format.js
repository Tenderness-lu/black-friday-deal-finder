// Price formatting and discount math. The discount is always computed from
// the two prices, never stored, so the number on screen always matches them.

export function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}

export function discountPct(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function saveAmount(deal) {
  return deal.was - deal.price;
}

export function saveLabel(deal) {
  return "Save " + money(saveAmount(deal));
}
