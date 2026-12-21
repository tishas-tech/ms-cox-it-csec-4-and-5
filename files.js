// Builds the PowerPoint and Word files, both in the browser and in Node
(function (g) {
  const theme = c => ({ dk1: "14161A", lt1: "FFFFFF", dk2: c.deep, lt2: c.soft, accent1: c.main, accent2: c.main, accent3: "1E7F48", accent4: c.pop, accent5: "1F66C7", accent6: "5B6472", hlink: c.main, folHlink: c.deep });
  const TILES = ["C93434", "1F66C7", "A66400", "1E7F48"];

  // PowerPoint animations: shapes named "a<step>.<effect>..." appear in step order. Step 0 plays by itself; later steps wait for a click.
  function animate(xml) {
    let id = 1; xml = xml.replace(/<p:cNvPr id="\d+"/g, () => `<p:cNvPr id="${id++}"`);
    const steps = {}, sps = [];
    for (const m of xml.matchAll(/<p:(sp|pic|cxnSp|graphicFrame)>.*?<p:cNvPr id="(\d+)" name="a(\d+)\.(\w+)[^"]*"/gs)) { (steps[m[3]] ??= []).push([m[2], m[4]]); if (m[1] === "sp") sps.push(m[2]); }
    let n = 3; const cond = d => `<p:stCondLst><p:cond delay="${d}"/></p:stCondLst>`, tgt = s => `<p:tgtEl><p:spTgt spid="${s}"/></p:tgtEl>`;
    const eff = ([s, e], type, delay) => {
      const P = { zoom: [23, 16], wipe: [22, 8], fade: [10, 0] }[e] || [10, 0], dur = 450;
      const grow = a => `<p:anim calcmode="lin" valueType="num"><p:cBhvr><p:cTn id="${n++}" dur="${dur}" fill="hold"/>${tgt(s)}<p:attrNameLst><p:attrName>ppt_${a}</p:attrName></p:attrNameLst></p:cBhvr><p:tavLst><p:tav tm="0"><p:val><p:fltVal val="0"/></p:val></p:tav><p:tav tm="100000"><p:val><p:strVal val="#ppt_${a}"/></p:val></p:tav></p:tavLst></p:anim>`;
      return `<p:par><p:cTn id="${n++}" presetID="${P[0]}" presetClass="entr" presetSubtype="${P[1]}" fill="hold" ${sps.includes(s) ? 'grpId="0" ' : ""}nodeType="${type}">${cond(delay)}<p:childTnLst><p:set><p:cBhvr><p:cTn id="${n++}" dur="1" fill="hold">${cond(0)}</p:cTn>${tgt(s)}<p:attrNameLst><p:attrName>style.visibility</p:attrName></p:attrNameLst></p:cBhvr><p:to><p:strVal val="visible"/></p:to></p:set>${e === "zoom" ? grow("w") + grow("h") : `<p:animEffect transition="in" filter="${e === "wipe" ? "wipe(left)" : "fade"}"><p:cBhvr><p:cTn id="${n++}" dur="${dur}"/>${tgt(s)}</p:cBhvr></p:animEffect>`}</p:childTnLst></p:cTn></p:par>`;
    };
    const body = Object.keys(steps).map(Number).sort((a, b) => a - b).map(k => {
      const auto = k === 0, a = n++, b = n++;
      return `<p:par><p:cTn id="${a}" fill="hold"><p:stCondLst><p:cond delay="indefinite"/>${auto ? '<p:cond evt="onBegin" delay="0"><p:tn val="2"/></p:cond>' : ""}</p:stCondLst><p:childTnLst><p:par><p:cTn id="${b}" fill="hold">${cond(0)}<p:childTnLst>${steps[k].map((x, i) => eff(x, i ? "withEffect" : auto ? "afterEffect" : "clickEffect", auto ? i * 180 : 0)).join("")}</p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn></p:par>`;
    }).join("");
    const timing = body ? `<p:timing><p:tnLst><p:par><p:cTn id="1" dur="indefinite" restart="never" nodeType="tmRoot"><p:childTnLst><p:seq concurrent="1" nextAc="seek"><p:cTn id="2" dur="indefinite" nodeType="mainSeq"><p:childTnLst>${body}</p:childTnLst></p:cTn><p:prevCondLst><p:cond evt="onPrev" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:prevCondLst><p:nextCondLst><p:cond evt="onNext" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:nextCondLst></p:seq></p:childTnLst></p:cTn></p:par></p:tnLst>${sps.length ? `<p:bldLst>${sps.map(s => `<p:bldP spid="${s}" grpId="0" animBg="1"/>`).join("")}</p:bldLst>` : ""}</p:timing>` : "";
    return xml.replace("</p:clrMapOvr>", `</p:clrMapOvr><p:transition spd="med"><p:push dir="l"/></p:transition>${timing}`);
  }

  // asset(path) returns base64 text for a file in the site folder
  async function deck(l, Pptx, JSZip, asset) {
    const C0 = g.CORE, p = new Pptx(), C = p.SchemeColor, THEME = theme(g.COL[l.s]), S = C0.slides(l);
    p.layout = "LAYOUT_WIDE"; p.theme = { headFontFace: "Arial", bodyFontFace: "Calibri" };
    p.title = `Lesson ${l.id} ${l.t}`; p.author = "CSEC IT teaching site"; p.subject = "CSEC Information Technology";
    const pic = {}, want = new Set(["tick", "talk", "book", "think"]);
    S.forEach(d => { want.add(d.img); (d.pics || []).forEach(n => want.add(n)); d.icons = d.kind === "terms" || d.kind === "steps" ? (u => d.data.map(t => g.iconFor(t[0] + " ", u) ))(new Set([d.img])) : []; d.icons.forEach(n => want.add(n)); });
    for (const n of want) pic[n] = "image/png;base64," + await asset(`img/${n}.png`);
    const vid = "video-" + l.id.replace(".", "-"), clip = "video/mp4;base64," + await asset(vid + ".mp4"), cover = "image/jpeg;base64," + await asset(vid + ".jpg");
    const num = c => ({ x: 12.2, y: 6.98, w: 0.7, h: 0.3, fontSize: 11, color: c, align: "right" });
    const title = (y, h, fs, color, w) => ({ placeholder: { options: { name: "title", type: "title", x: 0.7, y, w, h, fontSize: fs, bold: true, color, valign: "middle", align: "left", margin: 0 }, text: "" } });
    const foot = c => ({ text: { text: `CSEC IT  |  Lesson ${l.id}`, options: { x: 0.7, y: 6.98, w: 6, h: 0.3, fontSize: 11, color: c, margin: 0 } } });
    const orb = (x, y, d, c) => ({ text: { text: " ", options: { shape: "ellipse", x, y, w: d, h: d, fill: { color: c }, line: { color: c, width: 0.5 } } } });
    p.defineSlideMaster({ title: "OPENING", background: { color: C.text2 }, objects: [orb(7.2, 0.35, 6.8, C.accent1),
      { placeholder: { options: { name: "title", type: "title", x: 0.7, y: 2.05, w: 6.3, h: 2.6, fontSize: 40, bold: true, color: C.background1, valign: "top", align: "left", margin: 0 }, text: "" } },
      { placeholder: { options: { name: "body", type: "body", x: 0.7, y: 5.0, w: 6, h: 1.2, fontSize: 20, color: C.background2, valign: "top", align: "left", margin: 0 }, text: "" } }] });
    p.defineSlideMaster({ title: "CONTENT", background: { color: C.background1 }, slideNumber: num(C.accent6), objects: [orb(11.2, -0.85, 2.9, C.background2), title(0.42, 0.9, 32, C.accent1, 10.3), foot(C.accent6)] });
    p.defineSlideMaster({ title: "BOLD", background: { color: C.text2 }, slideNumber: num(C.background2), objects: [orb(11.2, -0.85, 2.9, C.accent1), title(0.42, 0.9, 32, C.background1, 10.3), foot(C.background2)] });
    const X = 0.7, W = 11.93, Y = 1.6, H = 5.15;
    S.forEach((d, si) => {
      const k = d.kind, D = d.data, bold = ["starter", "video", "quiz"].includes(k), used = {};
      const s = p.addSlide({ masterName: k === "title" ? "OPENING" : bold ? "BOLD" : "CONTENT" });
      s.addNotes(d.note || "");
      const nm = (a, what) => a ? { objectName: `a${a[0]}.${a[1]} ${what} ${used[what] = (used[what] || 0) + 1}` } : {};
      const tx = (t, o, a) => s.addText(t, { isTextBox: true, margin: 0, color: C.text1, valign: "top", ...o, ...nm(a, "Text") });
      const box = (x, y, w, h, fill, a) => s.addShape("roundRect", { x, y, w, h, rectRadius: 0.12, fill: { color: fill }, line: { color: fill, width: 0.5 }, ...nm(a, "Card") });
      const im = (n, x, y, z, a, rot) => s.addImage({ data: pic[n], x, y, w: z, h: z, altText: "Picture: " + n, ...(rot ? { rotate: rot } : {}), ...nm(a, "Picture") });
      if (k === "title") {
        s.addText(d.title, { placeholder: "title" });
        s.addText(`Section ${l.s}: ${C0.sec(l.s).name}`, { placeholder: "body" });
        tx(l.id, { x: 0.7, y: 0.7, w: 4, h: 1.1, fontSize: 60, bold: true, color: C.accent4 });
        [[9.2, 0.6, 3.2], [7.9, 4.1, 2.35], [10.55, 4.1, 2.35]].forEach((q, i) => { box(q[0], q[1], q[2], q[2], C.background1, [0, "zoom"]); im(d.pics[i], q[0] + q[2] * 0.15, q[1] + q[2] * 0.15, q[2] * 0.7, [0, "zoom"]); });
        return;
      }
      s.addText(d.title, { placeholder: "title" });
      im(d.img, 11.75, 0.2, 1.2, [0, "zoom"]);
      if (k === "outcomes" || k === "list" || k === "activity") {
        const sub = k === "list" && D.some(t => /^\s/.test(t)), auto = k === "outcomes";
        const n = D.length, extra = k === "activity" ? 0.85 : 0, h = Math.min(1.25, (H - extra) / n - 0.13);
        D.forEach((t, i) => {
          const y = Y + i * (h + 0.13), ind = sub && /^\s/.test(t) ? 0.7 : 0, a = [auto ? 0 : i + 1, "wipe"];
          box(X + ind, y, W - ind, h, C.background2, a);
          if (!sub) s.addText(String(i + 1), { shape: "ellipse", x: X + 0.2, y: y + h / 2 - 0.24, w: 0.48, h: 0.48, fill: { color: C.accent1 }, color: C.background1, bold: true, fontSize: 16, align: "center", valign: "middle", margin: 0, ...nm(a, "Number") });
          tx(t.trim(), { x: X + (sub ? ind + 0.3 : 0.95), y, w: W - (sub ? ind + 0.45 : 1.15), h, fontSize: k === "activity" ? 19 : 22, bold: auto || (sub && !ind), valign: "middle" }, a);
        });
        if (k === "activity") { box(X, Y + H - 0.62, W, 0.58, C.accent1); tx([{ text: "Hand in: ", options: { bold: true, color: C.accent4 } }, { text: d.product }], { x: X + 0.3, y: Y + H - 0.62, w: W - 0.6, h: 0.58, fontSize: 18, color: C.background1, valign: "middle" }); }
      } else if (k === "starter") {
        tx(D, { x: X, y: Y + 0.1, w: 7.5, h: 4.0, fontSize: D.length > 130 ? 28 : 32, bold: true, color: C.background1, valign: "middle" }, [0, "fade"]);
        box(8.75, 1.95, 3.9, 3.9, C.background1, [0, "zoom"]); im(d.img, 9.3, 2.5, 2.8, [0, "zoom"]);
        im("talk", X, 5.85, 0.7); tx("Think, pair, share", { x: X + 0.9, y: 5.85, w: 5, h: 0.7, fontSize: 20, bold: true, color: C.accent4, valign: "middle" });
      } else if (k === "video") {
        s.addMedia({ type: "video", data: clip, cover, x: X, y: Y, w: 8.75, h: 4.92, objectName: "Lesson video", altText: "Lesson video: " + d.title });
        im("talk", 9.85, Y, 0.9);
        tx([{ text: "Talk about it", options: { bold: true, color: C.accent4, fontSize: 22, breakLine: true } }, { text: D, options: { fontSize: 24, bold: true } }], { x: 9.85, y: Y + 1.05, w: 2.8, h: 3.8, color: C.background1 });
      } else if (k === "terms") {
        const rows = Math.ceil(D.length / 2), h = (H - 0.2 * (rows - 1)) / rows, w = (W - 0.25) / 2, z = Math.min(1.1, h - 0.4);
        D.forEach((t, i) => {
          const x = X + (i % 2) * (w + 0.25), y = Y + Math.floor(i / 2) * (h + 0.2), a = i + 1;
          box(x, y, w, h, C.background2, [a, "fade"]); im(d.icons[i], x + 0.25, y + (h - z) / 2, z, [a, "zoom"]);
          tx([{ text: t[0], options: { bold: true, fontSize: 21, color: C.accent1, breakLine: true } }, { text: t[1], options: { fontSize: 18 } }], { x: x + z + 0.5, y: y + 0.08, w: w - z - 0.7, h: h - 0.16, valign: "middle" }, [a, "fade"]);
        });
      } else if (k === "table") {
        const n = D.length, nc = D[0].length, fs = n > 7 ? 16 : 18;
        const len = D[0].map((_, c) => Math.max(8, Math.min(42, Math.max(...D.map(r => (r[c] || "").length))))), min = 1.35, tot = len.reduce((a, b) => a + b, 0), free = W - min * nc;
        s.addTable(D.map((r, i) => r.map((t, c) => ({ text: t || "", options: i === 0 ? { bold: true, color: C.background1, fill: { color: C.accent1 } } : { bold: c === 0, color: c === 0 ? C.accent1 : C.text1, fill: { color: i % 2 ? C.background1 : C.background2 } } }))),
          { x: X, y: Y, w: W, colW: len.map(v => min + free * v / tot), rowH: Math.min(0.85, H / n), fontSize: fs, valign: "middle", margin: [0.04, 0.12, 0.04, 0.12], border: { type: "solid", pt: 0.75, color: "D3D8DF" }, objectName: "a0.wipe Table" });
      } else if (k === "steps") {
        const n = D.length, gap = 0.35, w = (W - gap * (n - 1)) / n;
        D.forEach((t, i) => {
          const x = X + i * (w + gap), a = i + 1;
          if (i) s.addShape("rightArrow", { x: x - gap + 0.03, y: Y + 2.3, w: gap - 0.06, h: 0.32, fill: { color: C.accent1 }, line: { color: C.accent1, width: 0.5 }, ...nm([a, "fade"], "Arrow") });
          box(x, Y + 0.3, w, 4.4, C.background2, [a, "fade"]); im(d.icons[i], x + w / 2 - 0.65, Y + 0.6, 1.3, [a, "zoom"]);
          s.addText(String(i + 1), { shape: "ellipse", x: x + 0.12, y: Y + 0.42, w: 0.5, h: 0.5, fill: { color: C.accent1 }, color: C.background1, bold: true, fontSize: 17, align: "center", valign: "middle", margin: 0, ...nm([a, "fade"], "Number") });
          tx(t[0], { x: x + 0.15, y: Y + 2.05, w: w - 0.3, h: 0.85, fontSize: 20, bold: true, color: C.accent1, align: "center", valign: "middle" }, [a, "fade"]);
          tx(t[1], { x: x + 0.15, y: Y + 2.95, w: w - 0.3, h: 1.6, fontSize: 17, align: "center" }, [a, "fade"]);
        });
      } else if (k === "code") {
        const L = D.split("\n"), n = L.length, m = Math.max(...L.map(t => t.length)), side = n <= 13, w = side ? 8.7 : W;
        const fs = Math.floor(Math.min(24, (H - 0.95) * 72 / 1.2 / n, (w - 0.8) * 72 / 0.602 / m)), h = Math.min(H, n * fs * 1.2 / 72 + 0.95);
        box(X, Y, w, h, C.text2, [0, "fade"]);
        ["FF6058", "FFBD2E", "28CA42"].forEach((c, i) => s.addShape("ellipse", { x: X + 0.3 + i * 0.28, y: Y + 0.2, w: 0.17, h: 0.17, fill: { color: c }, line: { color: c, width: 0.5 }, ...nm([0, "fade"], "Dot") }));
        tx(L.map((t, i) => ({ text: t || " ", options: { breakLine: i < n - 1 } })), { x: X + 0.4, y: Y + 0.52, w: w - 0.6, h: h - 0.7, fontFace: "Courier New", bold: true, fontSize: fs, color: C.background1 }, [0, "wipe"]);
        if (side) { box(9.75, Y, 2.88, 2.88, C.background2, [0, "zoom"]); im("think", 10.2, Y + 0.45, 1.98, [0, "zoom"]); tx("Predict the output first", { x: 9.75, y: Y + 3.05, w: 2.88, h: 0.9, fontSize: 20, bold: true, color: C.accent1, align: "center" }); }
      } else if (k === "flow") {
        const f = C0.flow(D), u = W / 120, oy = Y + 0.35;
        f.E.forEach(e => s.addShape("line", { x: X + Math.min(e[0], e[2]) * u, y: oy + Math.min(e[1], e[3]) * u, w: Math.abs(e[2] - e[0]) * u, h: Math.abs(e[3] - e[1]) * u, flipH: e[2] < e[0], flipV: e[3] < e[1], line: { color: C.accent1, width: 2.5, ...(e[4] ? { endArrowType: "triangle" } : {}) } }));
        const sh = { t: "flowChartTerminator", io: "flowChartInputOutput", p: "rect", d: "diamond" };
        f.N.forEach((q, i) => s.addText(q[1], { shape: sh[q[0]], x: X + q[2] * u, y: oy + q[3] * u, w: q[4] * u, h: q[5] * u, fill: { color: q[0] === "d" ? C.accent4 : q[0] === "t" ? C.accent1 : C.background2 }, line: { color: C.accent1, width: 1.5 }, color: q[0] === "t" ? C.background1 : C.text1, bold: true, fontSize: 15, align: "center", valign: "middle", margin: q[0] === "io" ? 0 : 2, ...nm([i + 1, "fade"], "Symbol") }));
        f.T.forEach(t => tx(t[0], { x: X + (t[1] - 3) * u, y: oy + (t[2] - 1.8) * u, w: 6 * u, h: 3.6 * u, fontSize: 16, bold: true, color: C.accent1, align: "center", valign: "middle" }));
      } else if (k === "chart") {
        s.addChart("bar", [{ name: D.axis, labels: D.labels, values: D.values }], { x: X, y: Y, w: W, h: H, barDir: "col", chartColors: [THEME.accent1], showValue: true, dataLabelPosition: "outEnd", dataLabelFontSize: 16, dataLabelColor: THEME.dk1, dataLabelFontFace: "+mn-lt", catAxisLabelFontSize: 16, valAxisLabelFontSize: 14, catAxisLabelFontFace: "+mn-lt", valAxisLabelFontFace: "+mn-lt", showValAxisTitle: true, valAxisTitle: D.axis, valAxisTitleFontSize: 16, valGridLine: { color: "D5DAE0", size: 0.5 }, catGridLine: { style: "none" }, showLegend: false, showTitle: true, title: d.title.replace("Example: b", "B"), titleFontSize: 18, titleFontFace: "+mn-lt", barGapWidthPct: 60, objectName: "a0.wipe Chart", altText: "Column chart: " + D.labels.map((x, i) => `${x} ${D.values[i]}`).join(", ") });
      } else if (k === "quiz") {
        const one = D.length === 1, w = one ? W : (W - 0.5) / 2;
        D.forEach((q, i) => {
          const x = X + i * (w + 0.5), cols = one ? 2 : 1, tw = (w - 0.25 * (cols - 1)) / cols, th = one ? 1.4 : 0.82, y0 = Y + 1.45;
          tx(`${d.from + i}. ${q[0]}`, { x, y: Y - 0.05, w, h: 1.35, fontSize: one ? 28 : 21, bold: true, color: C.background1, valign: "middle" });
          q[1].forEach((o, j) => {
            const tx0 = x + (j % cols) * (tw + 0.25), ty = y0 + Math.floor(j / cols) * (th + (one ? 0.25 : 0.1));
            box(tx0, ty, tw, th, TILES[j], [0, "zoom"]);
            tx([{ text: "ABCD"[j] + "   ", options: { bold: true } }, { text: o }], { x: tx0 + 0.25, y: ty, w: tw - 1.05, h: th, fontSize: one ? 24 : 18, bold: true, color: C.background1, valign: "middle" }, [0, "fade"]);
            if (j === q[2]) im("tick", tx0 + tw - 0.72, ty + th / 2 - 0.28, 0.56, [i + 1, "zoom"]);
          });
        });
      } else if (k === "answers") {
        const h = Math.min(1.2, H / D.length - 0.15);
        D.forEach((t, i) => {
          const y = Y + i * (h + 0.15), a = i + 1;
          box(X, y, W, h, C.background2, [a, "wipe"]); im("tick", X + 0.25, y + h / 2 - 0.32, 0.64, [a, "zoom"]);
          tx([{ text: t[0], options: { bold: true, fontSize: 20, color: C.accent1, breakLine: true } }, { text: t[1], options: { fontSize: 18 } }], { x: X + 1.15, y, w: W - 1.4, h, valign: "middle" }, [a, "wipe"]);
        });
      } else if (k === "exit") {
        const w = (W - 0.4) / 2, q = D[0];
        [[`Exit question (${q[1]} marks)`, q[0], C.text2, C.background1, C.accent4, "talk"], ["Homework", D[1], C.background2, C.text1, C.accent1, "book"]].forEach((b, i) => {
          const x = X + i * (w + 0.4), a = i + 1;
          box(x, Y, w, 4.9, b[2], [a, "fade"]); im(b[5], x + 0.4, Y + 0.3, 0.9, [a, "zoom"]);
          tx(b[0], { x: x + 1.5, y: Y + 0.3, w: w - 1.9, h: 0.9, fontSize: 22, bold: true, color: b[4], valign: "middle" }, [a, "fade"]);
          tx(b[1], { x: x + 0.4, y: Y + 1.45, w: w - 0.8, h: 3.25, fontSize: q[0].length > 190 && !i ? 19 : 22, color: b[3] }, [a, "fade"]);
        });
      }
    });
    const zip = await JSZip.loadAsync(await p.write({ outputType: "arraybuffer" }));
    for (const f of Object.keys(zip.files)) {
      if (zip.files[f].dir) { delete zip.files[f]; continue; }
      if (/theme\/theme\d+\.xml$/.test(f)) { let x = await zip.file(f).async("string"); for (const k in THEME) x = x.replace(new RegExp(`<a:${k}>.*?</a:${k}>`, "s"), `<a:${k}><a:srgbClr val="${THEME[k]}"/></a:${k}>`); zip.file(f, x, { createFolders: false }); }
      if (/slides\/slide\d+\.xml$/.test(f)) zip.file(f, animate(await zip.file(f).async("string")), { createFolders: false });
    }
    return zip;
  }

  // ---- Word files ----
  function kit(D) {
    const run = (t, o = {}) => new D.TextRun({ text: t, ...o });
    const P = (t, o = {}) => new D.Paragraph({ spacing: { after: 100 }, ...o, children: Array.isArray(t) ? t : [run(t)] });
    const H = (t, l = 1) => new D.Paragraph({ heading: l === 0 ? D.HeadingLevel.TITLE : l === 1 ? D.HeadingLevel.HEADING_1 : D.HeadingLevel.HEADING_2, keepNext: true, children: [run(t)] });
    const B = t => P(t, { bullet: { level: 0 }, spacing: { after: 50 } });
    const table = (rows, widths, head = true) => {
      const tot = widths.reduce((a, b) => a + b, 0), wd = widths.map(w => Math.round(w / tot * 9972));
      return new D.Table({ width: { size: 9972, type: D.WidthType.DXA }, columnWidths: wd, layout: D.TableLayoutType.FIXED, rows: rows.map((r, i) => new D.TableRow({ tableHeader: head && i === 0, cantSplit: true, children: r.map((t, c) => new D.TableCell({ width: { size: wd[c], type: D.WidthType.DXA }, margins: { top: 60, bottom: 60, left: 100, right: 100 }, shading: (head && i === 0) || (!head && c === 0) ? { type: D.ShadingType.CLEAR, color: "auto", fill: head ? "0B5D63" : "E6F0F0" } : undefined, children: [P([run(String(t), { bold: (head && i === 0) || c === 0, color: head && i === 0 ? "FFFFFF" : undefined })], { spacing: { after: 0 } })] })) })) });
    };
    const doc = (title, children, landscape) => new D.Document({ title, creator: "CSEC IT teaching site", styles: { default: { document: { run: { font: "Calibri", size: 22 } }, title: { run: { font: "Cambria", size: 40, bold: true, color: "0B4A50" }, paragraph: { spacing: { after: 160 } } }, heading1: { run: { font: "Cambria", size: 28, bold: true, color: "0B5D63" }, paragraph: { spacing: { before: 260, after: 100 } } }, heading2: { run: { font: "Calibri", size: 24, bold: true, color: "14161A" }, paragraph: { spacing: { before: 160, after: 60 } } } } },
      sections: [{ properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1000, bottom: 1000, left: 1134, right: 1134 } } }, footers: { default: new D.Footer({ children: [new D.Paragraph({ alignment: D.AlignmentType.RIGHT, children: [run(title + "  |  Page ", { size: 18, color: "5A6A6B" }), new D.TextRun({ children: [D.PageNumber.CURRENT], size: 18, color: "5A6A6B" })] })] }) }, children }] });
    return { run, P, H, B, table, doc };
  }
  const mcq = (K, q, i) => [K.P([K.run(`${i}. ${q[0]}`)], { keepNext: true, spacing: { before: 100, after: 40 } }), ...q[1].map((o, j) => K.P(`${"ABCD"[j]}.  ${o}`, { indent: { left: 500 }, spacing: { after: 20 }, keepNext: j < 3 }))];

  function planDoc(l, D) {
    const K = kit(D), m = g.CORE.plan(l), { P, H, B, table, run } = K;
    return K.doc(`Lesson ${l.id} ${l.t}`, [
      H(`Full topic plan ${l.id}: ${l.t}`, 0), table(m.details, [1, 4], false),
      H("Prior knowledge"), P(m.prior),
      H("Learning outcomes"), P("By the end of the lesson students should be able to:"), ...m.outcomes.map(B),
      H("Resources"), P(l.res + ". Lesson " + l.id + " PowerPoint and video."),
      ...(m.terms.length ? [H("Key vocabulary"), P(m.terms.join(", "))] : []),
      H("Procedure"), table([["Stage", "Min", "Teacher", "Students"], ...m.rows], [2, 0.7, 4, 3.2]), P(`Total: ${m.total} minutes`, { spacing: { before: 80 } }),
      H("Main activity: " + l.act[0]), ...l.act[1].map((t, i) => P(`${i + 1}. ${t}`, { spacing: { after: 50 } })), P([run("Hand in: ", { bold: true }), run(l.act[2])]),
      table([["Activity marking guide", "Marks"], ...g.CORE.RUBRIC, ["Total", 10]], [5, 1]),
      H("Differentiation"), P([run("Support: ", { bold: true }), run(l.sup)]), P([run("Extension: ", { bold: true }), run(l.ext)]),
      H("Assessment"), H("Multiple choice", 2), ...l.q.flatMap((q, i) => mcq(K, q, i + 1)),
      H("Structured questions", 2), ...l.w.map((w, i) => P(`${i + 1}. ${w[0]} (${w[1]} marks)`)),
      H("Homework"), P(l.hw),
      H("Teacher's reflection"), P("What worked well?"), P("_".repeat(80)), P("Which outcome needs reteaching, and for whom?"), P("_".repeat(80)),
      new D.Paragraph({ pageBreakBefore: true, heading: D.HeadingLevel.HEADING_1, children: [run("Answers and mark scheme (teacher only)")] }),
      table([["No.", "Answer", "Reason"], ...l.q.map((q, i) => [i + 1, `${"ABCD"[q[2]]}: ${q[1][q[2]]}`, q[3]])], [0.5, 2.5, 4]),
      H("Structured questions", 2), ...l.w.map((w, i) => P([run(`${i + 1}. (${w[1]} marks) `, { bold: true }), run(w[2])]))
    ]);
  }
  function testDoc(n, D) {
    const K = kit(D), { P, H, table, run } = K, S = g.CORE.sec(n), t = g.TESTS[n], ls = g.LESSONS.filter(l => l.s === n), qs = ls.flatMap(l => l.q).filter((q, i, a) => a.length <= 24 || i % 2 === 0 || i > a.length - 5).slice(0, 24), tot = t.parts.reduce((a, b) => a + b[1], 0);
    return K.doc(`Section ${n} test`, [
      H(`Section ${n} test: ${S.name}`, 0), P("Name: ______________________________    Class: ____________    Date: ____________"),
      P(`Total: ${qs.length + tot} marks. Answer all questions.`),
      H(`Part A: Multiple choice (${qs.length} marks)`), ...qs.flatMap((q, i) => mcq(K, q, i + 1)),
      H(`Part B: Structured question (${tot} marks)`), P(t.intro),
      ...t.parts.flatMap((p, i) => [P(`(${"abcdefgh"[i]}) ${p[0]} (${p[1]} mark${p[1] > 1 ? "s" : ""})`, { keepNext: true }), ...Array.from({ length: Math.min(8, p[1] + 1) }, () => P("_".repeat(84), { spacing: { after: 60 } }))]),
      new D.Paragraph({ pageBreakBefore: true, heading: D.HeadingLevel.HEADING_1, children: [run("Mark scheme (teacher only)")] }),
      table([["No.", "Answer", "Reason"], ...qs.map((q, i) => [i + 1, `${"ABCD"[q[2]]}: ${q[1][q[2]]}`, q[3]])], [0.5, 2.5, 4]),
      H("Part B", 2), ...t.parts.map((p, i) => P([run(`(${"abcdefgh"[i]}) [${p[1]}] `, { bold: true }), run(p[2])]))
    ]);
  }
  function notesDoc(l, D) {
    const K = kit(D), { P, H, B, table, run } = K, n = g.CORE.notes(l);
    const code = t => t.split("\n").map((x, i, a) => new D.Paragraph({ keepNext: i < a.length - 1, spacing: { after: 0 }, indent: { left: 300 }, children: [run(x || " ", { font: "Courier New", size: 21 })] }));
    return K.doc(`Notes ${l.id} ${l.t}`, [
      H(n.title, 0), P("Information Technology student notes. Name: ______________________    Date: ______________"),
      H("What you will learn"), ...n.out.map(B),
      ...n.parts.flatMap(p => [H(p.h), ...(p.k === "defs" ? p.d.map(d => P([run(d[0] + ": ", { bold: true }), run(d[1])])) : p.k === "table" ? [table(p.d, p.d[0].map((_, i) => i ? 2 : 1.3))] : p.k === "code" ? code(p.d) : p.k === "steps" ? p.d.map((d, i) => P(`${i + 1}. ${d}`)) : p.d.map(B)), ...(p.note ? [P(p.note, { spacing: { before: 80 } })] : [])]),
      H("Remember"), ...n.key.map(B), H("Test yourself"), ...n.check.map((q, i) => P(`${i + 1}. ${q}`)), H("Homework"), P(n.hw)
    ]);
  }
  function codeDoc(p, D, R) {
    const K = kit(D), { P, H, table, run } = K, mono = { font: "Courier New", size: 20 };
    return K.doc(p.title, [H(`Pascal: ${p.title}`, 0), P([run("Purpose: ", { bold: true }), run(p.purpose)]), P([run("It teaches: ", { bold: true }), run(p.uses + ".")]), P([run("Level: ", { bold: true }), run(p.level)]), H("The program"),
      ...p.lines.map((l, i) => new D.Paragraph({ spacing: { after: 0 }, keepNext: i < p.lines.length - 1, children: [run(String(i + 1).padStart(2) + "  " + l[0], mono)] })), H("Explanation of each line"), table([["Line", "Code", "What it does"], ...p.lines.map((l, i) => [i + 1, l[0].trim(), l[1]])], [0.5, 3, 4]),
      H("Trace table"), ...(p.input.length ? [P(`Input used: ${p.input.join(", ")}`)] : []), table([["Step", "Line", ...R.vars, ...(R.rows.some(r => r.cond) ? ["Condition"] : []), "Output"], ...R.rows.map((r, i) => [i + 1, r.line, ...R.vars.map(v => r.vars[v] || "-"), ...(R.rows.some(x => x.cond) ? [r.cond || " "] : []), r.out || " "])], [0.6, 0.6, ...R.vars.map(() => 1), ...(R.rows.some(r => r.cond) ? [1.2] : []), 2]), H("Output"), ...R.out.trimEnd().split("\n").map(x => new D.Paragraph({ spacing: { after: 0 }, children: [run(x || " ", mono)] }))]);
  }
  // The school's examination cover page
  const examName = it => { const y = +g.TERMYEAR?.[it.form + it.term] || ({ "Form 4I": 2026, "Form 4II": 2027, "Form 4III": 2027, "Form 5I": 2027, "Form 5II": 2028 })[it.form + it.term]; return it.term === "I" ? `NATIVITY TERM EXAMINATION ${y}` : `TERM ${it.term} EXAMINATION ${y}`; };
  function cover(it, D, K) {
    const { run } = K, C = (t, o = {}, a = 160) => new D.Paragraph({ alignment: D.AlignmentType.CENTER, spacing: { after: a }, children: [run(t, o)] }), I = [`This paper has ${it.parts.length} SECTIONS.`, "Answer ALL questions in all sections on this paper.", "Read ALL instructions before answering questions.", "Ensure that your name and class are inserted on all pages used.", "All answers are to be written in BLACK or BLUE ink ONLY. Pencil may be used for drawings and working ONLY."];
    return [C("CORPUS CHRISTI COLLEGE OF OCCUPATIONAL EDUCATION & TRAINING", { italics: true, bold: true, size: 24 }), C("Mathematics & Science Department", { italics: true, size: 24 }, 300), C(it.form.toUpperCase(), { bold: true, size: 28 }, 240), C("SUBJECT - Information Technology", { bold: true, size: 26 }, 240), C(examName(it), { bold: true, size: 26 }, 240), C(`Time: ${it.time}`, { bold: true, size: 24 }), C(`Total: ${it.marks} marks`, { size: 24 }, 240), C("Please read the instructions below carefully.", { size: 24 }, 200),
      new D.Table({ width: { size: 9000, type: D.WidthType.DXA }, alignment: D.AlignmentType.CENTER, columnWidths: [9000], rows: [new D.TableRow({ children: [new D.TableCell({ width: { size: 9000, type: D.WidthType.DXA }, margins: { top: 140, bottom: 100, left: 200, right: 200 }, children: I.map((t, i) => new D.Paragraph({ spacing: { after: 90 }, children: [run(`${i + 1}. ${t}`, { size: 23 })] })) })] })] }),
      ...["Name", "Class", "Date"].map((t, i) => new D.Paragraph({ spacing: { before: i ? 200 : 700 }, children: [run(`${t}:  ______________________________________________________`, { size: 24 })] })),
      new D.Paragraph({ spacing: { before: 500 }, alignment: D.AlignmentType.RIGHT, children: [run("Teacher: Ms. Tisha Cox", { size: 22 })] })];
  }
  // Question paper (key false) or mark scheme (key true) for a CAP, exam or pop quiz
  function paperDoc(it0, D, key) {
    const it = it0.custom && it0.kind === "pop" ? { ...it0, kind: "quiz" } : it0;
    const K = kit(D), { P, H, table, run } = K, m = n => `(${n} mark${n > 1 ? "s" : ""})`, name = it.kind === "exam" ? it.title : it.kind === "pop" ? `Pop quiz: Lesson ${it.lesson} ${it.title}` : it.kind === "quiz" ? `Quiz: ${it.title}` : `CAP ${it.no}: ${it.title}`;
    const out = [H(name + (key ? " (mark scheme)" : ""), 0), P(`Information Technology${it.form ? `, ${it.form} Term ${it.term}` : ""}. ${it.type}. Total: ${it.marks} marks.${it.time ? " Time: " + it.time + "." : ""}`)];
    if (key) out.push(P([run("Teacher only.", { bold: true })])); else out.push(P(it.project ? "Group members: ____________________________________________    Class: ____________" : "Name: ______________________________    Class: ____________    Date: ____________"));
    if (it.project) { const j = it.project;
      if (!key) out.push(H("The task"), P(j.brief), H("What to do"), ...j.steps.map((x, i) => P(`${i + 1}. ${x}`)), H("What to hand in"), P(j.hand + "."), H("Who did what"), table([["Name", "Job", "What I did"], ...Array(4).fill([" ", " ", " "])], [2, 1.5, 3]));
      out.push(H("How it is marked"), table([["What to look for", "Marks", "Awarded"], ...j.rubric.map(r => [r[0], r[1], " "]), ["Total", it.marks, " "]], [5, 1, 1]));
      if (key && j.note) out.push(H("Notes for marking"), P(j.note));
      return K.doc(name, out); }
    if (it.kind === "exam" && !key) out.splice(0, out.length, ...cover(it, D, K));
    if (it.kind === "exam" && key) out.splice(1, 0, P(`${it.form}, ${examName(it)}`));
    it.parts.forEach((p, pi) => { const h = it.kind === "exam" && ((!pi && !key) || (pi && it.marks > 100)) ? { pageBreakBefore: true } : {};
      out.push(new D.Paragraph({ ...h, heading: D.HeadingLevel.HEADING_1, keepNext: true, children: [run(`${p.h}${it.kind === "pop" ? "" : ` (${(p.mc?.length || 0) + (p.tf?.length || 0) + (p.fill?.key.length || 0) + (p.grid?.key.length || 0) + [...(p.q || []), ...(p.draw || [])].reduce((a, q) => a + q[1], 0)} marks)`}`)] }));
      if (p.note && !(key && it.kind === "pop")) out.push(P(p.note, { keepNext: true }));
      if (p.code) out.push(...p.code.split("\n").map(x => new D.Paragraph({ keepNext: true, spacing: { after: 0 }, indent: { left: 300 }, children: [run(x || " ", { font: "Courier New", size: 20 })] })), P(" "));
      if (p.mc) key ? out.push(table([["No.", "Answer", ""], ...p.mc.map((q, i) => [i + 1, "ABCD"[q[2]], q[1][q[2]]])], [0.6, 0.8, 5])) : out.push(...p.mc.flatMap((q, i) => mcq(K, q, i + 1)));
      if (p.data) out.push(table([p.data.head.map(x => x || " "), ...p.data.rows.map(r => r.map(x => x || " "))], p.data.head.map((x, i) => x ? 2 : 0.6)), P(" "));
      if (p.grid) { let n = 0; const RR = p.grid.rows.map(r => r.map(x => x !== "" ? x : key ? p.grid.key[n++][0] : " ")); out.push(table([p.grid.head, ...RR], p.grid.head.map(() => 1))); if (key) out.push(P(`1 mark for each answer: ${p.grid.key.map(k => k[0]).join("; ")}`, { spacing: { before: 80 } })); }
      if (p.tf) key ? out.push(table([["No.", "Answer", "Correct statement"], ...p.tf.map((q, i) => [i + 1, q[1] ? "True" : "False", q[2] || " "])], [0.6, 0.8, 5])) : out.push(table([["No.", "Statement", "True or False"], ...p.tf.map((q, i) => [i + 1, q[0], " "])], [0.6, 5, 1.4]));
      if (p.fill) { const cd = p.fill.code.split("\n").map(x => new D.Paragraph({ keepNext: true, spacing: { after: 0 }, indent: { left: 300 }, children: [run(x.replace(/\((\d)\)/g, "__($1)__") || " ", { font: "Courier New", size: 21 })] }));
        if (key) out.push(...p.fill.key.map((k, i) => P(`(${i + 1}) ${k.join(" or ")}`))); else out.push(...cd, P(" "), ...p.fill.key.map((_, i) => P(`(${i + 1})  ______________________________`, { spacing: { after: 90 } }))); }
      (p.draw || []).forEach((q, i) => { const L = `(${"abcdefgh"[i]})`; if (key) out.push(P([run(`${L} [${q[1]}] `, { bold: true }), run(q[2])])); else out.push(P(`${L} ${q[0]} ${m(q[1])}`, { keepNext: true }), new D.Table({ width: { size: 9972, type: D.WidthType.DXA }, columnWidths: [9972], rows: [new D.TableRow({ cantSplit: true, height: { value: 4600, rule: D.HeightRule.EXACT }, children: [new D.TableCell({ width: { size: 9972, type: D.WidthType.DXA }, children: [P(" ")] })] })] }), P(" ")); });
      (p.q || []).forEach((q, i) => { const L = it.kind === "pop" ? `${i + 1}.` : `(${"abcdefgh"[i]})`;
        if (key) out.push(P([run(`${L} [${q[1]}] `, { bold: true }), run(q[2])]));
        else out.push(P(`${L} ${q[0]}${it.kind === "pop" ? "" : " " + m(q[1])}`, { keepNext: !p.lab, spacing: { before: 100, after: 80 } }), ...(p.lab ? [] : Array.from({ length: it.kind === "pop" ? 1 : Math.min(9, q[1] + 1) }, () => P("_".repeat(84), { spacing: { after: 60 } })))); });
    });
    if (!key && it.kind !== "pop") out.push(new D.Paragraph({ alignment: D.AlignmentType.CENTER, spacing: { before: 300 }, children: [run("END OF TEST", { bold: true })] }), new D.Paragraph({ alignment: D.AlignmentType.CENTER, children: [run("If you finish before time is called, check your work.")] }));
    return K.doc(name, out);
  }
  function schemeDoc(D) {
    const K = kit(D), { P, H, table } = K;
    return K.doc("Scheme of work", [H("CSEC Information Technology scheme of work", 0), P("Based on the syllabus effective for examinations from May-June 2020 (CXC 30/G/SYLL 17). Hours follow the suggested section allocations. Total: 167 hours."),
      ...g.SECTIONS.flatMap(S => [H(`Section ${S.n}: ${S.name} (${S.h} hours)`), table([["Lesson", "Topic", "Objectives", "Hours", "Main activity", "Product assessed"], ...g.LESSONS.filter(l => l.s === S.n).map(l => [l.id, l.t, l.obj.join(", "), l.h, l.act[0], l.act[2]])], [1, 2.4, 1.3, 0.9, 2, 2.4])]),
      H("Examination format"), table([["Paper", "Time", "Content", "Weight"], ...g.EXAM], [1.4, 1.2, 5, 0.9]),
      H("School-Based Assessment"), table([["Component", "Marks", "What is expected", "Lessons"], ...g.SBA], [1.5, 0.7, 5, 1.2])]);
  }
  // Fills the school's Word template
  async function plan45Doc(l, JSZip) {
    const m = g.CORE.plan45(l), z = await JSZip.loadAsync(g.PLAN_TPL, { base64: true }), f = "word/document.xml";
    const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    let x = await z.file(f).async("string");
    x = x.replace(/<w:p[ >](?:(?!<\/w:p>).)*?\{\{(\w+)\}\}.*?<\/w:p>/gs, (p, k) => {
      const v = m[k];
      if (!Array.isArray(v)) return p.replace(`{{${k}}}`, () => esc(v));
      const num = k === "obj" || k === "teacher" || k === "student";
      return v.map((t, i) => p.replace(`{{${k}}}`, () => esc((num ? i + 1 + ". " : "") + t)).replace(/ w14:paraId="\w+"| w14:textId="\w+"/g, "")).join("");
    });
    z.file(f, x, { createFolders: false });
    for (const n of Object.keys(z.files)) if (z.files[n].dir) delete z.files[n];
    return z;
  }
  g.FILES = { codeDoc, notesDoc, paperDoc, plan45Doc, deck, planDoc, testDoc, schemeDoc };
})(typeof window !== "undefined" ? window : globalThis);
