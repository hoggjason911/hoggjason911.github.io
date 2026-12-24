// The sums. No page code in here, so the tests can run them on their own.
const COSTS = ["stock", "wages", "rent", "vehicle"];

function sizeFor(type, sales) {
  if (!(sales >= type.from) || sales > 15000000) return null; // the ATO left out businesses over $15 million
  const i = type.sizes.findIndex(s => sales <= s[0]);
  const [top, all, stock, wages, rent, vehicle] = type.sizes[i];
  return { from: i ? type.sizes[i - 1][0] : type.from, top, all, stock, wages, rent, vehicle };
}

// The ATO publishes whole percentages, so the cost is rounded the same way before it's compared.
// A published 0% means under half a per cent, so the gap is measured from there.
// "well" outside means past the edge by more than half the width of the range (at least 1 point). That cut-off isn't the ATO's.
function compare(amount, sales, range) {
  const exact = amount * 100 / sales, pct = Math.round(exact), [lo, hi] = range, far = Math.max((hi - lo) / 2, 1);
  let where = "in", gap = 0;
  if (pct > hi) { where = pct > hi + far ? "well-over" : "over"; gap = amount - sales * (hi || 0.5) / 100; }
  if (pct < lo) { where = pct < lo - far ? "well-under" : "under"; gap = sales * lo / 100 - amount; }
  return { exact, pct, lo, hi, where, gap };
}

// The smallest yearly sales that would put this cost inside the range, moving up through the ATO's size groups.
function salesNeeded(type, cost, amount) {
  let floor = type.from;
  for (const s of type.sizes) {
    const range = s[2 + COSTS.indexOf(cost)];
    const need = Math.max(amount / range[1] * 100, floor);
    if (need <= s[0]) return need;
    floor = s[0] + 1;
  }
  return null;
}

function check(type, n) {
  const sales = n.sales || 0, out = { sales, total: 0, costs: {}, worst: null, size: sizeFor(type, sales) };
  out.total = [...COSTS, "other"].reduce((t, k) => t + (n[k] || 0), 0);
  out.left = sales - out.total;
  if (!sales) return out;
  if (!out.size) return out;
  for (const k of COSTS) if (n[k] > 0 && out.size[k]) out.costs[k] = compare(n[k], sales, out.size[k]);
  if (n.other > 0 && out.total > 0) out.all = compare(out.total, sales, out.size.all);
  const over = Object.entries(out.costs).filter(([, c]) => c.where.endsWith("over")).sort((a, b) => b[1].gap - a[1].gap);
  if (over.length) out.worst = over[0][0];
  out.over = over.map(o => o[0]);
  out.under = Object.keys(out.costs).filter(k => out.costs[k].where.endsWith("under"));
  // When the total is over by more than the compared costs explain, point at the biggest cost with no range of its own.
  if (out.all && out.all.where.endsWith("over")) {
    out.unexplained = out.all.gap - over.reduce((t, [, c]) => t + c.gap, 0);
    if (out.unexplained > (over.length ? over[0][1].gap : 0))
      out.elsewhere = [...COSTS, "other"].filter(k => n[k] > 0 && !out.costs[k]).sort((a, b) => n[b] - n[a])[0];
  }
  return out;
}
if (typeof module !== "undefined") module.exports = { sizeFor, compare, salesNeeded, check, COSTS };
