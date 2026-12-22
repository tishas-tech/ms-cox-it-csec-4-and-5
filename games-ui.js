// Games: a YouTube video pauses at each checkpoint for a question. Points, streaks and stars.
(function (g) {
  const e = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const SEC = ["Computer Fundamentals", "Networks and the Web", "Social and Economic Impact", "Word-Processing and Web Pages", "Spreadsheets", "Database Management", "Problem-Solving and Program Design", "Program Implementation"];
  const best = (n, v) => { try { const k = "game-best-" + n; if (v != null) { if (v > (+localStorage.getItem(k) || 0)) localStorage.setItem(k, v); } return +localStorage.getItem(k) || 0; } catch { return 0; } };
  const total = G => G.cps.length * 150;
  let api;
  const loadApi = () => api || (api = new Promise((ok, no) => {
    if (g.YT?.Player) return ok();
    const t = setTimeout(() => no(Error("blocked")), 12000), prev = g.onYouTubeIframeAPIReady;
    g.onYouTubeIframeAPIReady = () => { clearTimeout(t); prev?.(); ok(); };
    const s = document.createElement("script"); s.src = "https://www.youtube.com/iframe_api"; s.onerror = () => { clearTimeout(t); no(Error("blocked")); }; document.head.append(s);
  }));

  function list() {
    return `<h1 style="margin-top:32px">Games</h1><p style="margin-top:14px">Watch a short video. It stops at each checkpoint with a question. Answer right to earn points, and keep a streak going for bonus points. You cannot skip past a checkpoint.</p>
      ${SEC.map((t, i) => { const L = GAMES.map((x, n) => [x, n + 1]).filter(x => x[0].s === i + 1); return L.length ? `<h2>${i + 1}. ${t}</h2><div class="gl">${L.map(([x, n]) => { const b = best(n); return `<a class="gc" href="#game-${n}"><img src="https://i.ytimg.com/vi/${x.yt}/mqdefault.jpg" alt="" loading="lazy"><span><b>${e(x.title)}</b><small>${x.cps.length} checkpoints. Video by ${e(x.by)}.${b ? ` Best: ${b} points` : ""}</small></span></a>`; }).join("")}</div>` : ""; }).join("")}
      <p class="gnote">Videos play from YouTube and belong to their makers. The questions were written for this site.</p>`;
  }

  // Interactive Video (H5P, the format Lumi makes): the questions appear inside the video
  const loadScript = src => new Promise((ok, no) => { if (document.querySelector(`script[src="${src}"]`)) return ok(); const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = () => no(Error(src)); document.head.append(s); });
  const durOf = id => loadApi().then(() => new Promise((ok, no) => {
    const box = document.createElement("div"); box.style.cssText = "position:absolute;left:-9999px;width:320px;height:180px"; const d = document.createElement("div"); box.append(d); document.body.append(box);
    const t = setTimeout(() => { box.remove(); no(Error("slow")); }, 15000);
    const p = new YT.Player(d, { videoId: id, events: { onReady: () => { const s = p.getDuration(); clearTimeout(t); try { p.destroy(); } catch { } box.remove(); s ? ok(s) : no(Error("no length")); }, onError: () => { clearTimeout(t); box.remove(); no(Error("blocked")); } } });
  }));
  let CUR = null; const realFetch = g.fetch.bind(g);
  g.fetch = (u, o) => (CUR && String(u.url || u).includes("h5p/game/content.json")) ? Promise.resolve(new Response(JSON.stringify(CUR), { headers: { "Content-Type": "application/json" } })) : realFetch(u, o);
  const HB = location.hostname.endsWith("github.io") || location.hostname === "localhost" ? "h5p" : "https://tishas-tech.github.io/ms-cox-it-csec-4-and-5/h5p";
  function page(V, n, opt) {
    const G = GAMES[n - 1], st = { pts: 0, streak: 0, right: 0, seen: new Set() };
    V.innerHTML = `<div class="crumb"><a href="#games">Games</a><span>Section ${G.s}</span></div><div class="top"><h1>${e(G.title)}</h1><div class="acts"><a class="btn" href="#l${G.lesson.replace(".", "-")}">Lesson ${G.lesson}</a><a class="btn" target="_blank" rel="noopener" href="${e(TEAMS("#game-" + n, `Game: ${G.title}. Watch the video and answer the questions inside it. Beat my score!`))}">Share to Teams</a></div></div>
      <div class="gbar" role="status"><span>Answered <b id="gi">0</b> of ${G.cps.length}</span><span>Points <b id="gp">0</b></span><span>Streak <b id="gs">0</b></span><span id="gb2"></span></div>
      <p style="margin-top:0">Press play. The video stops and a question appears inside it. You cannot skip ahead past a question.</p>
      <div id="gh" class="gh"><p>Loading the video…</p></div><p class="gnote">Video by ${e(G.by)}, from YouTube. Interactive video made with H5P, the format Lumi uses.</p>`;
    const $ = id => V.querySelector("#" + id), bar = () => { $("gi").textContent = st.seen.size; $("gp").textContent = st.pts; $("gs").textContent = st.streak; };
    const b0 = best(n); if (b0) $("gb2").textContent = `Best ${b0}`;
    durOf(G.yt).then(async dur => {
      await loadScript(HB + "/player/main.bundle.js");
      CUR = IVBUILD.build(G, n, dur).content; $("gh").innerHTML = "";
      await new H5PStandalone.H5P($("gh"), { id: "game-" + n, h5pJsonPath: HB, librariesPath: HB, contentJsonPath: HB + "/game", frameJs: HB + "/player/frame.bundle.js", frameCss: HB + "/player/styles/h5p.css", fullScreen: true, frame: false, icon: false, embedType: "div" });
      CUR = null;
      H5P.externalDispatcher.on("xAPI", ev => {
        const s = ev.data?.statement, id = s?.object?.id || "", r = s?.result; if (!r || !/subContentId=/.test(id) || !V.isConnected) return; const k = id.split("subContentId=")[1];
        if (st.seen.has(k)) return; st.seen.add(k);
        if (r.success || (r.score && r.score.raw === r.score.max)) { st.streak++; st.right++; st.pts += 100 + (st.streak > 1 ? 50 : 0); } else st.streak = 0;
        bar(); if (st.seen.size === G.cps.length) { best(n, st.pts); opt.say?.(`Finished: ${st.pts} points, ${st.right} of ${G.cps.length} right.`); $("gb2").textContent = `Best ${best(n)}`; }
      });
    }).catch(() => fallback(V, G, n));
  }
  // If YouTube or H5P cannot load: link to the video and ask the questions here
  function fallback(V, G, n) {
    const st = { i: 0, pts: 0, streak: 0, right: 0 }, $ = id => V.querySelector("#" + id);
    $("gh").outerHTML = `<div class="gwrap"><div class="gno"><p>The video cannot play here.</p><p><a class="btn" target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=${G.yt}">Watch it on YouTube</a></p><p>Then answer the questions.</p></div><div id="gq" class="gq"><button class="pri" id="gb">Start the questions</button></div></div>`;
    const bar = () => { $("gi").textContent = st.i; $("gp").textContent = st.pts; $("gs").textContent = st.streak; };
    function ask() {
      const c = G.cps[st.i], o = c.q[1].map((t, k) => [t, k === c.q[2]]).sort(() => Math.random() - 0.5);
      $("gq").innerHTML = `<p class="gk">Question ${st.i + 1}</p><h2>${e(c.q[0])}</h2><div class="go">${o.map((x, k) => `<button data-gk="${k}">${e(x[0])}</button>`).join("")}</div><div id="gf"></div>`;
      $("gq").onclick = ev => { const b = ev.target.closest("[data-gk]"); if (!b || b.disabled) return; const ok = o[+b.dataset.gk][1];
        $("gq").querySelectorAll("[data-gk]").forEach(x => { x.disabled = true; if (o[+x.dataset.gk][1]) x.classList.add("ok"); }); if (!ok) b.classList.add("no");
        if (ok) { st.streak++; st.right++; st.pts += 100 + (st.streak > 1 ? 50 : 0); } else st.streak = 0; st.i++; bar(); const last = st.i === G.cps.length;
        $("gf").innerHTML = `<p class="${ok ? "gy" : "gn"}"><b>${ok ? "Right!" : "Not this time."}</b> ${e(c.q[3])}</p><button class="pri" id="gc">${last ? "See my score" : "Next question"}</button>`;
        $("gc").onclick = () => last ? done() : ask(); };
    }
    function done() { best(n, st.pts); const pc = st.right / G.cps.length, s = pc === 1 ? 3 : pc >= 0.6 ? 2 : pc > 0 ? 1 : 0; $("gq").innerHTML = `<p class="stars">${"★".repeat(s)}${"☆".repeat(3 - s)}</p><h2>${st.pts} points</h2><p>${st.right} of ${G.cps.length} right.</p><div class="go"><a class="btn" href="#games">All games</a></div>`; }
    $("gb").onclick = ask;
  }

  const css = document.createElement("style");
  css.textContent = `.gl{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,260px),1fr));gap:16px;margin:12px 0 8px}.gc{display:flex;flex-direction:column;border:1px solid var(--line);border-radius:8px;overflow:hidden;text-decoration:none;color:var(--ink);background:var(--bg)}.gc:hover{border-color:var(--teal)}.gc img{width:100%;aspect-ratio:16/9;object-fit:cover;background:var(--soft)}.gc span{padding:12px 14px}.gc b{display:block}.gc small{display:block;color:var(--mute);margin-top:4px;font-size:14px}.gnote{color:var(--mute);font-size:14px;margin-top:18px}
  .gbar{display:flex;flex-wrap:wrap;gap:8px 28px;padding:12px 0;border-block:1px solid var(--line);margin:16px 0}.gbar b{font-size:20px;color:var(--teal);margin-left:4px}
  .gh{max-width:1000px}.gh .h5p-iframe-wrapper,.gh iframe{width:100%}.gwrap{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr);gap:20px;align-items:start}.gv{aspect-ratio:16/9;background:#000;border-radius:8px;overflow:hidden}.gv iframe,.gv>div{width:100%;height:100%;display:block;border:0}
  .gq{background:var(--soft);border-radius:8px;padding:18px 20px;min-height:180px}.gq h2{margin:4px 0 14px;font-size:22px}.gk{color:var(--mute);font-weight:600;margin:0}.go{display:flex;flex-direction:column;gap:8px;margin-bottom:12px}.go button{text-align:left;padding:10px 14px;font-weight:500;color:var(--ink);border-color:var(--line);background:var(--bg);min-height:48px}.go button.ok{border:2px solid #0b7a55;font-weight:700}.go button.no{border:2px solid var(--red);text-decoration:line-through}.go .btn{text-align:center;justify-content:center}
  .gy{border-left:0;color:light-dark(#0b6b4b,#6fd8a8)}.gn{color:light-dark(#9a2b1b,#ff9a85)}.gy b,.gn b{display:block}.stars{font-size:40px;color:#e0a53a;margin:4px 0;letter-spacing:4px}.gno .btn{color:#fff;border-color:#fff}.gno{aspect-ratio:16/9;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;color:#fff;text-align:center;padding:16px}
  @media(max-width:800px){.gwrap{grid-template-columns:1fr}}`;
  document.head.append(css);
  g.GAMESUI = { list, page };
})(window);
