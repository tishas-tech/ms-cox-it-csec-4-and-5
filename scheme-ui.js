// Scheme of work in the portals. Students: week, topic, objectives and CAP dates. Teacher: the full scheme.
(function (g) {
  const e = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const load = () => g.SCHEME ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement("script"); s.src = "scheme-data.js?v=11"; s.onload = ok; s.onerror = () => no(Error("The scheme of work did not load. Check your connection.")); document.head.append(s); });
  const cell = a => a.map(x => `<div>${e(x)}</div>`).join("");
  const fmtDue = d => new Date(d).toLocaleDateString("en-TT", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
  // caps: the CAPs posted in the portal, to show their due dates
  function html(full, caps = []) {
    const due = c => { const p = caps.find(x => x.bank === c.id && x.due); return p ? `Due ${fmtDue(p.due)}` : ""; };
    const capCell = (T, r) => { const C = T.caps.filter(c => c.week === +r.wk); return C.map(c => `<div class="sc-cap"><b>${c.kind === "exam" ? "Final exam" : "CAP " + c.no}</b> ${e(c.title)}<small>${e(c.kind === "exam" ? "Written" : c.type)}, ${c.marks} marks${due(c) ? ". " + due(c) : ""}</small></div>`).join(""); };
    const head = full ? ["Week", "Topic", "Objectives", "Strategies", "Assessment"] : ["Week", "Topic", "Objectives", "CAP or exam"];
    return `<p style="margin-top:14px">${full ? "The full scheme of work for Forms 4 and 5. Students see the weeks, topics, objectives and CAP dates only." : "What we cover each week, what you should be able to do, and when each CAP and exam takes place."} Form 4 dates follow the 2026-2027 school calendar. Form 5 uses week numbers until the next year's dates are published.</p>
      ${full ? `<p><a class="btn pri" href="Scheme%20of%20work%20Forms%204%20and%205.docx" download>Download the scheme of work (Word)</a></p>` : ""}
      <div class="row sc-jump">${SCHEME.map((T, i) => `<a class="btn" href="javascript:void 0" data-sc="${i}">${T.form} Term ${T.term}</a>`).join("")}</div>
      ${SCHEME.map((T, i) => `<h2 id="sc-${i}">${T.form} Term ${T.term}, ${T.year}</h2><div class="scroll"><table class="stack sc"><thead><tr>${head.map(x => `<th scope="col">${x}</th>`).join("")}</tr></thead><tbody>${T.rows.map(r => `<tr${T.caps.some(c => c.week === +r.wk) ? ' class="sc-has"' : ""}><td data-l="Week"><b>${r.wk}</b><div>${e(r.date)}</div></td><td data-l="Topic">${cell(r.topic.split("\n"))}${r.note ? `<div><i>${e(r.note)}</i></div>` : ""}</td><td data-l="Objectives">${cell(r.obj)}</td>${full ? `<td data-l="Strategies">${cell(r.strat)}</td><td data-l="Assessment">${cell(r.assess)}</td>` : `<td data-l="CAP or exam">${capCell(T, r)}</td>`}</tr>`).join("")}</tbody></table></div>
        <h3>CAPs and exam: ${T.form} Term ${T.term}</h3><div class="scroll"><table class="stack"><thead><tr>${["Assessment", "Type", "Title", "Topics", "When", "Marks"].map(x => `<th scope="col">${x}</th>`).join("")}</tr></thead><tbody>${T.caps.map(c => { const r = T.rows[c.week - 1]; return `<tr><td data-l="Assessment">${c.kind === "exam" ? "Final exam" : "CAP " + c.no}</td><td data-l="Type">${e(c.fmt ? "Written: " + c.fmt : c.type)}</td><td data-l="Title">${e(c.title)}</td><td data-l="Topics">${e(c.covers)}</td><td data-l="When">Week ${c.week}${r?.date ? ` (${e(r.date)})` : ""}${due(c) ? `<br><b>${due(c)}</b>` : ""}</td><td data-l="Marks">${c.marks}</td></tr>`; }).join("")}</tbody></table></div>`).join("")}`;
  }
  async function mount(el, full, caps) {
    el.innerHTML = `<p style="margin-top:14px">Loading the scheme of work…</p>`;
    try { await load(); } catch (x) { el.innerHTML = `<p class="err">${e(x.message)}</p>`; return; }
    el.innerHTML = html(full, caps);
    el.querySelectorAll("[data-sc]").forEach(a => a.onclick = () => el.querySelector("#sc-" + a.dataset.sc).scrollIntoView({ behavior: "smooth" }));
  }
  const css = document.createElement("style");
  css.textContent = `.sc td{vertical-align:top}.sc td>div{margin-bottom:4px}.sc-has{background:light-dark(#fff8e6,#2a2414)}.sc-cap{margin-bottom:8px}.sc-cap small{display:block;color:var(--mute)}.sc-jump{margin:12px 0}.sc-jump .btn{min-height:40px}`;
  document.head.append(css);
  g.SCHEMEUI = { mount };
})(window);
