// The teacher's assessment bank: CAPs, final examinations and pop quizzes. Used by the private site and the teacher login.
(function (g) {
  const e = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const load = u => new Promise((r, j) => { const s = document.createElement("script"); s.src = u; s.onload = r; s.onerror = () => j(Error("The file " + u + " did not load. Check your connection.")); document.head.append(s); });
  async function save(name, blob) {
    if (g.claude?.use) { const dl = await claude.use("downloads"); if (!dl) throw Error("Downloads are not available in this view."); return dl.save({ filename: name, data: blob }); }
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 6e4);
  }
  const label = it => it.kind === "exam" ? `Final exam: ${it.title}` : it.kind === "pop" ? `Lesson ${it.lesson}: ${it.title}` : `CAP ${it.no}: ${it.title}`;
  const file = (it, key) => `${it.kind === "pop" ? `Pop quiz ${it.lesson}` : `${it.form} Term ${it.term} ${it.kind === "exam" ? "Exam" : "CAP " + it.no}`} ${key ? "mark scheme" : "paper"}.docx`;
  async function word(it, key) { if (!g.docx) await load("lib-docx.js"); if (!g.FILES) await load("files.js"); await save(file(it, key), await docx.Packer.toBlob(FILES.paperDoc(it, docx, key))); return file(it, key); }
  const marks = p => (p.mc?.length || 0) + (p.tf?.length || 0) + (p.fill?.key.length || 0) + (p.grid?.key.length || 0) + [...(p.q || []), ...(p.draw || [])].reduce((a, q) => a + q[1], 0);
  const tab = (h, R) => `<div class="scroll"><table class="gt"><thead><tr>${h.map(x => `<th>${e(x)}</th>`).join("")}</tr></thead><tbody>${R.map(r => `<tr>${r.map(x => `<td>${e(x)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  function paper(it) {
    if (it.project) { const j = it.project; return `<p>${e(j.brief)}</p><h2>What to do</h2><ol>${j.steps.map(x => `<li>${e(x)}</li>`).join("")}</ol><p><b>Hand in:</b> ${e(j.hand)}</p><h2>How it is marked</h2><table><tbody>${j.rubric.map(r => `<tr><td>${e(r[0])}</td><td>${r[1]}</td></tr>`).join("")}</tbody></table>${j.note ? `<p class="bk" hidden>${e(j.note)}</p>` : ""}`; }
    return it.parts.map(p => `<h2>${e(p.h)} (${marks(p)} marks)</h2>${p.note ? `<p>${e(p.note)}</p>` : ""}${p.data ? tab(p.data.head, p.data.rows) : ""}${p.code ? `<pre class="bc" tabindex="0">${e(p.code)}</pre>` : ""}${(p.mc || []).map((q, i) => `<div class="bm"><b>${i + 1}. ${e(q[0])}</b>${q[1].map((o, k) => `<div>${"ABCD"[k]}. ${e(o)}</div>`).join("")}<p class="bk" hidden>Answer: ${"ABCD"[q[2]]}</p></div>`).join("")}${(p.tf || []).map((q, i) => `<div class="bm"><b>${i + 1}. ${e(q[0])}</b><div>True &nbsp; / &nbsp; False</div><p class="bk" hidden>${q[1] ? "True" : "False. " + e(q[2])}</p></div>`).join("")}${p.grid ? tab(p.grid.head, p.grid.rows) + `<p class="bk" hidden>${p.grid.key.map((k, i) => `${i + 1}. ${e(k[0])}`).join("<br>")}</p>` : ""}${p.fill ? `<pre class="bc" tabindex="0">${e(p.fill.code)}</pre><p class="bk" hidden>${p.fill.key.map((k, i) => `(${i + 1}) ${e(k.join(" or "))}`).join("<br>")}</p>` : ""}${(p.draw || []).map((q, i) => `<p><b>(${"abcdefgh"[i]})</b> ${e(q[0])} <b>(${q[1]})</b></p><p class="bk" hidden>${e(q[2])}</p>`).join("")}${(p.q || []).map((q, i) => `<p><b>${it.kind === "pop" ? i + 1 + "." : `(${"abcdefgh"[i]})`}</b> ${e(q[0])} <b>(${q[1]})</b></p><p class="bk" hidden>${e(q[2])}</p>`).join("")}`).join("");
  }
  let kind = "cap";
  // opt: say(text), post(item) or null, posted(item) true when already with students
  function mount(el, bank, opt) {
    const btn = (it, a, t, c = "") => `<button data-a="${a}" data-i="${it.id}"${c}>${t}</button>`;
    function list() {
      const L = bank.filter(b => b.kind === kind), groups = [...new Set(L.map(b => kind === "pop" ? "Section " + b.lesson[0] : `${b.form} Term ${b.term}`))];
      el.innerHTML = `<div class="tabs" role="tablist">${[["cap", "CAPs"], ["exam", "Final exams"], ["pop", "Pop quizzes"]].map(k => `<button role="tab" aria-selected="${k[0] === kind}" data-kind="${k[0]}">${k[1]} (${bank.filter(b => b.kind === k[0]).length})</button>`).join("")}</div>${groups.map(G => `<h2>${G}</h2>${L.filter(b => (kind === "pop" ? "Section " + b.lesson[0] : `${b.form} Term ${b.term}`) === G).map(b => `<div class="br"><span><b>${e(label(b))}</b><small>${b.kind === "pop" ? "5 questions, 5 marks" : `${b.fmt ? "Written: " + b.fmt : b.type}. ${e(b.covers)}. Week ${b.week}. ${b.marks} marks`}${opt.posted?.(b) ? ". Posted" : ""}</small></span><span class="row">${btn(b, "open", "Open")}${btn(b, "paper", "Paper")}${btn(b, "key", "Mark scheme")}</span></div>`).join("")}`).join("")}`;
    }
    function open(it) {
      el.innerHTML = `<p style="margin-top:16px"><button data-a="back">Back to the list</button></p><h2>${e(label(it))}</h2><p>${it.form ? `${it.form} Term ${it.term}. ` : ""}${it.type}. ${it.marks} marks.${it.time ? " Time: " + e(it.time) + "." : ""}</p><div class="row">${opt.post ? btn(it, "post", "Post to students", ' class="pri"') : ""}<button data-a="show" aria-expanded="false">Show mark scheme</button>${btn(it, "paper", "Download paper")}${btn(it, "key", "Download mark scheme")}</div>${paper(it)}`;
      el.scrollIntoView();
    }
    el.onclick = async ev => {
      const b = ev.target.closest("button"); if (!b) return; const it = bank.find(x => x.id === b.dataset.i), a = b.dataset.a;
      if (b.dataset.kind) { kind = b.dataset.kind; list(); } if (a === "back") list(); if (a === "open") open(it); if (a === "post") opt.post(it);
      if (a === "show") { const on = b.getAttribute("aria-expanded") !== "true"; b.setAttribute("aria-expanded", on); b.textContent = on ? "Hide mark scheme" : "Show mark scheme"; el.querySelectorAll(".bk").forEach(x => x.hidden = !on); }
      if (a === "paper" || a === "key") { const t = b.textContent; b.disabled = true; b.textContent = "Preparing"; try { opt.say(await word(it, a === "key") + " is ready."); } catch (x) { opt.say(x.message); } finally { b.disabled = false; b.textContent = t; } }
    };
    if (bank.length) list(); else el.innerHTML = `<div class="box"><p>No papers are stored here yet.</p></div>`;
  }
  const css = document.createElement("style"); css.textContent = `.br{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;justify-content:space-between;padding:12px 0;border-bottom:1px solid var(--line)}.br>span:first-child{flex:1 1 300px}.br small{display:block;color:var(--mute);font-size:14px}.br .row,.row{display:flex;gap:10px;flex-wrap:wrap;margin:0}.gt{width:auto;margin:0 0 16px}.gt th,.gt td{border:1px solid var(--line);padding:8px 12px;min-width:44px;height:40px}.bk{background:var(--soft);border-radius:6px;padding:10px 14px}.bm{margin:0 0 18px}.bm div{margin-left:22px}.bc{background:var(--soft);border-radius:6px;padding:14px;overflow-x:auto;font:15px/1.45 "Courier New",monospace}.tabs>button[role=tab]{flex:none;border:0;border-bottom:3px solid transparent;border-radius:0;color:var(--mute);background:none}.tabs>button[aria-selected=true]{color:var(--teal);border-color:var(--red)}`; document.head.append(css);
  g.BANKUI = { marks, mount, save, load, label };
})(window);
