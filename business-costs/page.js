{
  const $ = id => document.getElementById(id);
  const BOXES = ["sales", ...COSTS, "other"];
  const EXAMPLE = { type: "cafe", place: "0c", sales: 420000, stock: 162000, wages: 118000, rent: 78000, vehicle: 5000, other: 42000 };
  const dollars = n => (n < 0 ? "-$" : "$") + Math.round(Math.abs(n)).toLocaleString("en-AU");
  const about = n => dollars(n >= 10000 ? Math.round(n / 100) * 100 : n >= 1000 ? Math.round(n / 50) * 50 : Math.round(n / 10) * 10);
  const range = (lo, hi) => hi < 1 ? "under $1" : lo < 1 ? `up to $${hi}` : lo === hi ? `about $${hi}` : `$${lo} to $${hi}`;
  const read = id => {
    const raw = $(id).value.replace(/[$,\s]/g, "");
    return raw === "" ? 0 : /^\d*\.?\d+$|^\d+\.$/.test(raw) ? Number(raw) : NaN;
  };

  let bad = {};
  const picker = typePicker($("type"), $("type-list"), BENCHMARKS.types, () => { bad.type = ""; form(); });
  $("place").innerHTML = `<option value="">Choose a location</option>` + PLACES.map((x, i) => `<optgroup label="${x.state.replace("the ", "")}"><option value="${i}c">${x.city}</option>${x.region ? `<option value="${i}r">${x.region}</option>` : ""}</optgroup>`).join("");
  const place = () => { const v = $("place").value; if (!v) return null; const x = PLACES[parseInt(v)], city = v.endsWith("c"); return { ...x, isCity: city, label: city ? x.city : x.region }; };
  const type = () => picker.get();

  const WORDS = { "in": "In the range", over: "A little high", "well-over": "Well above", under: "A little low", "well-under": "Well below" };
  const COLOUR = { "in": "", over: "bit", under: "bit", "well-under": "bit", "well-over": "high" };

  function row(name, c, extra = "") {
    const most = Math.max(c.hi * 1.9, c.exact * 1.12, 3), at = x => (Math.min(x, most) / most * 100).toFixed(2) + "%";
    const wide = Math.max(c.hi - c.lo, most * .03);
    return `<div class="row ${extra}"><div class="a"><span class="n">${name}</span><span class="v ${COLOUR[c.where]}">${WORDS[c.where]}</span></div>
<div class="track" aria-hidden="true"><i style="left:${at(c.lo - (wide - (c.hi - c.lo)) / 2)};width:${at(wide)}"></i><b class="${COLOUR[c.where]}" style="left:${at(c.exact)}"></b></div>
<div class="b"><span>You <strong>$${c.pct}</strong> of every $100</span><span>Range ${range(c.lo, c.hi)}</span></div></div>`;
  }
  const plain = (name, amount, sales, why) => `<div class="row"><div class="a"><span class="n">${name}</span><span class="v">Not compared</span></div>
<div class="b" style="margin-top:6px"><span>You <strong>$${Math.round(amount / sales * 100)}</strong> of every $100</span><span>${why}</span></div></div>`;

  function headline(r, t, n) {
    const p = (...x) => x.map(s => `<p>${s}</p>`).join("");
    if (r.sales > 15000000) return `<h2>Your business is bigger than these figures cover</h2>` + p("The tax office only looks at businesses with sales up to $15 million a year.");
    if (!r.size) return `<h2>There are no tax office figures for this size</h2>` + p(`The tax office&rsquo;s ${t.name.toLowerCase()} figures start at ${dollars(t.from)} in yearly sales. Check that you entered a full year.`);
    const peers = `${t.like} your size`;
    if (r.elsewhere) {
      const what = { stock: "stock and materials", wages: "wages and contractors", rent: "rent", vehicle: "vehicle costs", other: "&ldquo;Everything else&rdquo;" }[r.elsewhere];
      return `<h2>Your costs add up to more than usual</h2>`
        + p(`${r.over.length ? "Together" : "No single cost here looks high, but together"} they&rsquo;re about <b>${about(r.all.gap)}</b> a year above the range for ${peers}.`,
          `Look at ${what} first. The tax office has no range for ${r.elsewhere === "other" || r.elsewhere === "rent" ? "it" : "them"}, and it&rsquo;s your biggest cost that isn&rsquo;t compared here.`);
    }
    if (r.worst) {
      const c = r.costs[r.worst], name = ADVICE[r.worst].name;
      return `<h2>${name === "Wages and contractors" ? "Wages are" : name === "Stock and materials" ? "Stock and materials are" : name + " is"} the cost to look at first</h2>`
        + p(`You spend about <b>${about(c.gap)}</b> a year more than the top of the range for ${peers}. That&rsquo;s about ${about(c.gap / 52)} a week.`,
          c.where === "over" ? "It&rsquo;s only a little outside the range, which is common." : "It&rsquo;s well outside the range, so it&rsquo;s worth finding out why.");
    }
    if (r.under.length || (r.all && r.all.where.endsWith("under"))) return `<h2>Nothing looks high</h2>`
      + p(`Some of your costs are lower than for most ${peers}. That can be good news, or it can mean a cost is missing.`);
    if (!Object.keys(r.costs).length && !r.all) return `<h2>Add your other costs</h2>` + p("There&rsquo;s nothing here that the tax office publishes a range for.");
    return `<h2>Nothing stands out</h2>` + p(`What you&rsquo;ve entered is in line with ${peers}.`);
  }

  function rows(r, t, n) {
    let h = "";
    if (!r.size) return `<div class="row"><div class="a"><span class="n">Total costs</span><span class="v bit">${dollars(r.total)}</span></div></div><div class="row"><div class="a"><span class="n">Left before tax and your own pay</span><span class="v bit">${dollars(r.left)}</span></div></div>`;
    for (const k of COSTS) {
      if (r.costs[k]) h += row(ADVICE[k].name, r.costs[k]);
      else if (n[k] > 0) h += plain(ADVICE[k].name, n[k], r.sales, "No tax office range for this one");
    }
    if (r.all) {
      h += row("All your costs", r.all, "all");
      const l = 100 - r.all.pct, s = r.size.all;
      h += `<div class="row"><div class="a"><span class="n">Left before tax and your own pay</span><span class="v bit">${dollars(r.left)}</span></div><div class="b" style="margin-top:6px"><span>${l < 0 ? `You spent <strong>$${100 - l}</strong> for every $100 you made` : `You keep <strong>$${l}</strong> of every $100`}</span><span>Others keep ${range(100 - s[1], 100 - s[0])}</span></div></div>`;
    } else h += `<p class="hint" style="padding:16px 0;border-top:1.5px solid var(--dark)">Fill in &ldquo;Everything else&rdquo; to compare your total costs and see what you keep.</p>`;
    const size = r.size.top === Infinity ? `more than ${dollars(r.size.from)}` : `${dollars(r.size.from)} to ${dollars(r.size.top)}`;
    return h + `<div class="key"><span><b></b>You</span><span><i></i>Tax office range, Australia-wide, for sales of ${size}</span></div>`;
  }

  function tips(k, t, r, where) {
    const a = ADVICE[k === "all" && r.elsewhere !== "other" ? r.elsewhere : k], c = k === "all" ? r.all : r.costs[k], high = c.where.endsWith("over");
    const list = [...((high ? a.high : a.low)[t.kind] || []), ...((high ? a.high : a.low).all || [])];
    const extra = (PLACE_NOTES[k] || {})[(where.isCity ? "city" : "region") + (high ? "High" : "Low")];
    if (extra) list.unshift(extra);
    if (high && k === "rent") {
      const need = salesNeeded(t, "rent", c.exact / 100 * r.sales);
      if (need) list.push(`The same rent would fit the range at about ${about(need)} a year in sales.`);
    }
    return `<div><h3>${k === "all" ? `${r.elsewhere === "other" ? "Everything else" : a.name}: look here for the extra ${about(r.unexplained)}` : `${a.name}: ${about(c.gap)} ${high ? "above" : "below"} the range`}</h3><ul>${list.map(x => `<li>${x}</li>`).join("")}</ul>${high ? `<p class="ask"><b>Ask your accountant</b>${a.ask}</p>` : ""}</div>`;
  }

  function summary(r, t, n, where) {
    const lines = [`Cost check: ${t.name}, ${where.label}, yearly sales ${dollars(r.sales)}`, `Compared with ATO small business benchmarks ${BENCHMARKS.year} (national)`, ""];
    for (const k of COSTS) if (n[k] > 0) {
      const c = r.costs[k];
      lines.push(`${ADVICE[k].name}: ${dollars(n[k])}` + (c ? `, ${c.exact.toFixed(1)}% of sales (range ${c.lo}% to ${c.hi}%)${c.gap ? `, ${dollars(c.gap)} ${c.where.endsWith("over") ? "above" : "below"}` : ""}` : `, ${(n[k] / r.sales * 100).toFixed(1)}% of sales (no ATO range)`));
    }
    if (n.other > 0) lines.push(`Everything else: ${dollars(n.other)}`);
    lines.push(`Total costs: ${dollars(r.total)}` + (r.all ? `, ${r.all.exact.toFixed(1)}% of sales (range ${r.all.lo}% to ${r.all.hi}%)` : ""), `Left before tax and owner's pay: ${dollars(r.left)}`);
    const asks = [...(r.over || []), ...(r.elsewhere ? [r.elsewhere === "other" ? "all" : r.elsewhere] : [])];
    if (asks.length) lines.push("", "Questions:", ...asks.map(k => "- " + ADVICE[k].ask));
    return lines.join("\n");
  }

  let text = "";
  const figures = () => Object.fromEntries(BOXES.map(id => [id, read(id) || 0]));

  // Step 1: the form. Nothing is compared until the button is pressed.
  function form() {
    const t = type(), n = figures();
    $("type-note").textContent = t && t.note || "";
    $("total").textContent = dollars(BOXES.slice(1).reduce((sum, id) => sum + n[id], 0));
    for (const id of ["type", "place", ...BOXES]) { $("e-" + id).textContent = bad[id] || ""; $(id).setAttribute("aria-invalid", !!bad[id]); }
  }
  function problems() {
    const e = {};
    if (!type()) e.type = "Pick your type of business from the list.";
    if (!place()) e.place = "Choose where your business is.";
    for (const id of BOXES) if (Number.isNaN(read(id))) e[id] = "Use digits only, like 42000 or 42,000.";
    if (!e.sales && !read("sales")) e.sales = "Enter your sales for the year.";
    if (!Object.keys(e).length && !BOXES.slice(1).some(id => read(id) > 0)) e.stock = "Enter at least one cost.";
    return e;
  }

  // Step 2: the comparison.
  function compareAll() {
    const t = type(), n = figures(), where = place(), r = check(t, n);
    r.over = r.over || []; r.under = r.under || [];
    const flagged = [...(r.elsewhere ? ["all"] : []), ...r.over, ...r.under];
    text = summary(r, t, n, where);
    const [who, what, link] = where.help;
    const local = `<div class="local"><h3>Help in ${where.state}</h3><p><a href="${link}">${who}</a>. ${what}</p></div>`;
    $("step2").innerHTML = `<div class="bar"><p><b>${t.name}</b>, ${where.label}, ${dollars(r.sales)} in sales</p><button class="quiet" type="button" id="back">Change my figures</button></div>
<div id="headline">${headline(r, t, n)}</div>
<div class="two"><div>${rows(r, t, n)}</div><div class="side">${flagged.length ? `<h2>What to check</h2><div class="cards">${flagged.map(k => tips(k, t, r, where)).join("")}</div>` : ""}${local}</div></div>
<div class="last"><div class="act"><button class="go" id="copy" type="button">Copy this for your accountant</button></div><p id="copied" role="status"></p></div>`;
  }

  function show(two) {
    if (two) compareAll(); else form();
    $("step1").hidden = two; $("step2").hidden = !two; $("top").hidden = two;
  }
  const ready = () => !Object.keys(problems()).length;
  // The address gets #comparison, so the browser's Back button returns to the form with everything still filled in.
  addEventListener("hashchange", () => { const two = location.hash === "#comparison" && ready(); show(two); scrollTo(0, 0); });

  $("form").addEventListener("submit", e => {
    e.preventDefault();
    bad = problems();
    form();
    const first = Object.keys(bad)[0];
    if (first) { $(first).focus(); return; }
    location.hash = "comparison";
    show(true); scrollTo(0, 0);
    $("step2").tabIndex = -1; setTimeout(() => $("step2").focus({ preventScroll: true }), 60);
  });
  $("form").addEventListener("input", e => { if (e.target.id === "type") return; delete bad[e.target.id]; form(); });
  $("form").addEventListener("focusout", e => {
    if (!BOXES.includes(e.target.id)) return;
    const v = read(e.target.id);
    if (v) e.target.value = v.toLocaleString("en-AU", { maximumFractionDigits: 2 });
  });
  $("example").addEventListener("click", () => {
    picker.set(EXAMPLE.type); $("place").value = EXAMPLE.place;
    for (const id of BOXES) $(id).value = EXAMPLE[id].toLocaleString("en-AU");
    bad = {}; form();
  });
  $("step2").addEventListener("click", e => {
    if (e.target.id === "back") { location.hash = "top"; show(false); scrollTo(0, 0); return; }
    if (e.target.id !== "copy") return;
    const said = $("copied"), byHand = () => {
      said.textContent = "Your browser blocked that, so copy it from here.";
      if (!$("sum")) said.insertAdjacentHTML("afterend", '<textarea id="sum" readonly aria-label="Summary to copy"></textarea>');
      $("sum").value = text; $("sum").select();
    };
    try { navigator.clipboard.writeText(text).then(() => { said.textContent = "Copied. Paste it into an email."; }, byHand); } catch { byHand(); }
  });

  function start(saved) {
    const s = saved && saved.boxes ? saved : null;
    if (s) { picker.set(s.type); $("place").value = s.place || ""; for (const id of BOXES) $(id).value = s.boxes[id]; }
    show(location.hash === "#comparison" && ready());
  }
  start();
}
