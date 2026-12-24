// The searchable "type of business" box. Works with a mouse, touch or the keyboard, and shows the full list by group when it's empty.
function typePicker(input, list, types, onChange) {
  let chosen = null, shown = [], at = -1;
  const plain = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]/g, " ");
  const index = types.map(t => ({ t, name: plain(t.name).trim().split(/\s+/), all: plain(`${t.name} ${t.like} ${t.words}`).split(/\s+/) }));

  function search(text) {
    const words = plain(text).split(/\s+/).filter(Boolean);
    const has = (list, w) => list.some(x => x.startsWith(w));
    const hits = index.filter(x => words.every(w => has(x.all, w)));
    if (words.length) hits.sort((a, b) => has(b.name, words[0]) - has(a.name, words[0]));
    return hits.map(x => x.t);
  }
  function draw(text) {
    shown = search(text); at = -1;
    let group = "";
    list.innerHTML = shown.map((t, i) => {
      const head = !text && t.group !== group ? `<li class="group" role="presentation">${group = t.group}</li>` : "";
      return `${head}<li role="option" id="type-${i}" data-i="${i}" aria-selected="${t === chosen}">${t.name}</li>`;
    }).join("") || `<li class="none" role="presentation">Nothing matches that. The tax office covers 100 kinds of business, so yours may not be one of them.</li>`;
  }
  const isOpen = () => !list.hidden;
  function open(text) { draw(text); list.hidden = false; list.scrollTop = 0; input.setAttribute("aria-expanded", "true"); }
  function close() { list.hidden = true; input.setAttribute("aria-expanded", "false"); input.setAttribute("aria-activedescendant", ""); }
  function mark(i) {
    const rows = list.querySelectorAll("[role=option]");
    if (!rows.length) return;
    if (rows[at]) rows[at].className = "";
    at = (i + rows.length) % rows.length;
    rows[at].className = "on";
    if (rows[at].scrollIntoView) rows[at].scrollIntoView({ block: "nearest" });
    input.setAttribute("aria-activedescendant", rows[at].id);
  }
  function choose(t) { chosen = t; input.value = t ? t.name : ""; close(); onChange(); }

  input.addEventListener("focus", () => { input.select(); if (!chosen) open(input.value); });
  input.addEventListener("click", () => { if (!isOpen()) open(chosen ? "" : input.value); });
  input.addEventListener("input", () => { chosen = null; open(input.value); onChange(); });
  input.addEventListener("keydown", e => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!isOpen()) open(chosen ? "" : input.value);
      mark(e.key === "ArrowDown" ? at + 1 : at < 0 ? -1 : at - 1);
    } else if (e.key === "Enter" && isOpen()) {
      e.preventDefault();
      const t = shown[at] || (shown.length === 1 && shown[0]);
      if (t) choose(t);
    } else if (e.key === "Escape" && isOpen()) { e.stopPropagation(); close(); }
  });
  // Pressing on the list must not take focus from the box, or the list would close before the click lands.
  list.addEventListener("mousedown", e => e.preventDefault());
  list.addEventListener("click", e => { const row = e.target.closest("[data-i]"); if (row) choose(shown[row.dataset.i]); });
  input.addEventListener("blur", () => {
    if (!chosen && input.value.trim()) {
      const hits = search(input.value), typed = plain(input.value).trim();
      const same = hits.find(t => plain(t.name).trim() === typed) || (hits.length === 1 && hits[0]);
      if (same) return choose(same);
    }
    close();
  });
  return { get: () => chosen, set: id => choose(types.find(t => t.id === id) || null), search };
}
if (typeof module !== "undefined") module.exports = { typePicker };
