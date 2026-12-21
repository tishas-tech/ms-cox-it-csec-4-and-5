// Shared by the web page and the file builder: slide list, lesson-plan model, flowchart geometry
(function (g) {
  const sec = n => g.SECTIONS[n - 1];
  const fileName = l => `Lesson ${l.id} ${l.t.replace(/[^A-Za-z0-9 ]/g, "")}`;
  const nice = s => s.charAt(0).toUpperCase() + s.slice(1);

  function slides(l) {
    const P = g.PIX[l.id], V = g.VIDEO[l.id];
    const out = [
      { kind: "title", title: l.t, img: P.h[0], pics: P.h, note: `Lesson ${l.id}. Suggested time: ${l.h} hours. Syllabus Section ${l.s}, specific objective(s) ${l.obj.join(", ")}.` },
      { kind: "outcomes", title: "By the end you can", data: l.out, img: "target", note: "Read the outcomes aloud and return to them at the end of the lesson." },
      { kind: "starter", title: "Get thinking", data: g.STARTERS[l.id], img: P.h[1], note: "About 10 minutes, including the video on the next slide. " + l.start },
      { kind: "video", title: V.t, data: V.ask, img: "clapper", note: "Play the short video (about 30 seconds, no sound). Pause to let students predict what comes next, then discuss: " + V.ask }
    ];
    l.s_.forEach((x, i) => out.push({ kind: x[1], title: x[0], data: x[2], note: x[3], img: P.s[i] }));
    out.push({ kind: "list", title: "Write this down", data: g.KEY[l.id], img: "memo", note: "Give students time to copy these three points. The full student notes are in the Notes tab and the Word handout." });
    out.push({ kind: "activity", title: "Your turn: " + l.act[0], data: l.act[1], product: l.act[2], img: "rocket", note: `Support: ${l.sup} Extension: ${l.ext}` });
    for (let i = 0; i < l.q.length; i += 2) {
      const part = l.q.slice(i, i + 2);
      out.push({ kind: "quiz", title: "Quick check", data: part, from: i + 1, img: "game", note: "Let students vote for A, B, C or D first. Each click shows one correct answer. Answers: " + part.map((q, k) => `${i + k + 1}. ${"ABCD"[q[2]]} (${q[3]})`).join(" ") });
    }
    out.push({ kind: "answers", title: "Why those answers?", data: l.q.map((q, i) => [`${i + 1}. ${"ABCD"[q[2]]}: ${q[1][q[2]]}`, q[3]]), img: "trophy", note: "Ask students to explain why the other options are wrong." });
    out.push({ kind: "exit", title: "Before you go", data: [l.w[0], l.hw], img: "flag", note: "Exit question mark scheme: " + l.w[0][2] });
    return out;
  }

  const doing = { terms: "Record the terms and give an example of each in their own words.", table: "Predict missing entries, then copy and discuss the table.", list: "Discuss each point in pairs and add an example.", steps: "Explain each step to a partner and apply it to an example.", code: "Read the code line by line and predict the output before it is run or traced.", flow: "Name each symbol and follow the path with sample data.", chart: "Interpret the chart and suggest a conclusion." };

  function plan(l) {
    const T = l.h * 60, r5 = x => Math.max(5, Math.round(x / 5) * 5);
    const teach = r5(T * 0.36), quiz = l.h > 2 ? 15 : 10, close = l.h > 2 ? 10 : 5, practice = r5(T * 0.16);
    const activity = T - 10 - teach - quiz - close - practice;
    const nS = l.s_.length, blocks = teach / 5, share = i => 5 * Math.max(1, Math.floor(blocks / nS) + (i < blocks % nS ? 1 : 0));
    const rows = [["Starter and video", 10, l.start + " Play the lesson video and discuss: " + g.VIDEO[l.id].ask, "Respond, share ideas and link them to the topic."]];
l.s_.forEach((x, i) => rows.push(["Teaching: " + x[0], share(i), "Present and explain the slide. " + x[3], doing[x[1]]]));
    rows.push(["Activity: " + l.act[0], activity, "Explain the task, form groups, circulate and question. " + l.act[1][0], l.act[1].slice(1).join(" ") || l.act[1][0]]);
    rows.push(["Independent practice", practice, "Set the structured questions. Give feedback using the mark scheme.", "Answer the structured questions individually, showing working."]);
    rows.push(["Quick check", quiz, "Run the multiple-choice questions. Reteach any item that many students miss.", "Answer, then explain why the correct option is right."]);
    rows.push(["Closure", close, "Return to the outcomes and set the homework.", "Rate confidence on each outcome and record the homework."]);
    const same = g.LESSONS.filter(x => x.s === l.s), i = same.indexOf(l);
    const terms = l.s_.filter(x => x[1] === "terms").flatMap(x => x[2].map(t => t[0]));
    return {
      details: [["Subject", "CSEC Information Technology"], ["Class", "Forms 4 and 5"], ["Section", `${l.s}. ${sec(l.s).name}`], ["Lesson", `${l.id} ${l.t}`], ["Syllabus link", `Section ${l.s}, specific objective${l.obj.length > 1 ? "s" : ""} ${l.obj.join(", ")}`], ["Time", `${l.h} hours (${Math.round(T / 40 * 10) / 10} periods of 40 minutes; split across the week as needed)`]],
      prior: i ? `Students have completed Lesson ${same[i - 1].id}, ${same[i - 1].t}.` : l.s > 1 ? `This lesson opens Section ${l.s}. Use the starter to find out what students already know.` : "No earlier study is assumed. Everyday use of a phone or computer is enough.",
      outcomes: l.out, res: l.res, terms, rows, total: T
    };
  }
  const RUBRIC = [["Accuracy: content is correct", 4], ["Completeness: every step is done", 3], ["Explanation: choices are justified", 2], ["Presentation: neat and clearly labelled", 1]];

  // 45-minute plan in the school's template
  function plan45(l) {
    const q = g.P45[l.id], V = g.VIDEO[l.id], same = g.LESSONS.filter(x => x.s === l.s), i = same.indexOf(l), S = l.s_, n = q.s.length;
    const mins = n === 3 ? [5, 5, 5] : [8, 7], left = S.filter((_, k) => !q.s.includes(k)).map(x => x[0]), more = Math.max(0, Math.ceil(l.h * 60 / 45) - 1);
    const low = s => s.charAt(0).toLowerCase() + s.slice(1);
    return {
      subject: "Information Technology", topic: l.t, cls: "", dur: "45 minutes",
      tp: [q.tp],
      pre: [i ? `Content of Lesson ${same[i - 1].id}: ${same[i - 1].t}.` : l.s > 1 ? `Basic computer use, and the work covered in Section ${l.s - 1} (${g.SECTIONS[l.s - 2].name}).` : "Everyday use of a phone or computer."],
      res: [`Lesson ${l.id} PowerPoint with the video "${V.t}".`, l.res + "."],
      obj: q.o,
      set: [`(5 minutes) Show the question: "${g.STARTERS[l.id]}" Students think, pair and share. Play the video "${V.t}" (about 30 seconds) and link the answers to today's topic.`],
      teacher: [...q.s.map((k, j) => `${S[k][0]} (${mins[j]} minutes): Present and explain the slide. ${S[k][3]}`), `Guided task (15 minutes): ${q.t}`],
      student: [...q.s.map((k, j) => `${S[k][0]}: ${doing[S[k][1]]}`), `Guided task: ${q.a}`],
eval: ["(5 minutes) Students answer individually:", ...q.q.map((k, j) => `${j + 1}. ${l.q[k][0]} (Answer: ${l.q[k][1][l.q[k][2]]})`), ...(q.q.length < 3 ? [`${q.q.length + 1}. ${l.id === "6.4" ? l.w[0][0] + " (" + l.w[0][1] + " marks; mark scheme in the topic plan)" : "Write one example of your own and explain it."}`] : [])],
      close: [`(5 minutes) Ask: "${V.ask}" Two or three students answer. Restate the teaching point, then set the homework.`],
      hw: [l.hw],
      con: [q.c, `Early finishers: ${l.ext}`],
      follow: [`Support students who missed two or more quick check items: ${low(l.sup)}`, ...(left.length ? [`Teach next: ${left.join("; ")}.`] : []), ...(more ? [`The syllabus allows about ${l.h} hours for this topic. Use the other ${more} period${more > 1 ? "s" : ""} to complete "${l.act[0]}" and the structured questions.`] : [])]
    };
  }

  // Flowchart geometry on a 120 x 44 canvas: nodes [type,text,x,y,w,h] and edges [x1,y1,x2,y2,arrow]; labels [text,x,y]
  function flow(d) {
    const N = [], E = [], T = [];
    if (d.kind === "seq") {
      const w = 19, gap = (120 - w * d.n.length) / (d.n.length - 1);
      d.n.forEach((n, i) => { const x = i * (w + gap); N.push([n[0], n[1], x, 14, w, 15]); if (i) E.push([x - gap, 21.5, x, 21.5, 1]); });
    } else if (d.kind === "branch") {
      N.push(["t", "Start", 0, 15, 14, 12], ["io", d.input, 20, 14, 19, 14], ["d", d.cond, 46, 9, 26, 24], ["io", d.yes, 80, 1, 20, 13], ["io", d.no, 80, 28, 20, 13], ["t", "Stop", 106, 15, 14, 12]);
      E.push([14, 21, 20, 21, 1], [39, 21, 46, 21, 1], [59, 9, 59, 5, 0], [59, 5, 80, 5, 1], [59, 33, 59, 37, 0], [59, 37, 80, 37, 1], [100, 7.5, 113, 7.5, 0], [113, 7.5, 113, 15, 1], [100, 34.5, 113, 34.5, 0], [113, 34.5, 113, 27, 1]);
      T.push(["Yes", 66, 2.6], ["No", 66, 34.6]);
    } else {
      N.push(["t", "Start", 0, 6, 14, 12], ["p", d.init, 20, 5, 22, 14], ["d", d.cond, 50, 0, 27, 24], ["p", d.body, 51.5, 31, 24, 13], ["io", d.out, 85, 5, 19, 14], ["t", "Stop", 108, 6, 12, 12]);
      E.push([14, 12, 20, 12, 1], [42, 12, 50, 12, 1], [63.5, 24, 63.5, 31, 1], [77, 12, 85, 12, 1], [104, 12, 108, 12, 1], [51.5, 37.5, 46, 37.5, 0], [46, 37.5, 46, 12, 1]);
      T.push(["Yes", 67, 27.5], ["No", 81, 9.6]);
    }
    return { N, E, T };
  }
  // Notes for students to take down: every teaching point, without teacher instructions
  function notes(l) {
    const f = x => { const [h, t, d] = x;
      if (t === "terms") return { h, k: "defs", d };
      if (t === "steps") return { h, k: "steps", d: d.map(s => s[1] ? `${s[0]}: ${s[1]}` : s[0]) };
      if (t === "table") return { h, k: "table", d };
      if (t === "code") return { h, k: "code", d };
      if (t === "chart") return { h, k: "table", d: [[(d.axis || "Item").split(/ by /i)[1] ? nice(d.axis.split(/ by /i)[1]) : "Item", (d.axis || "Value").split(/ by /i)[0]], ...d.labels.map((a, i) => [a, String(d.values[i])])] };
      if (t === "flow") { const n = flow(d), T = { t: "Oval", io: "Parallelogram", d: "Diamond", p: "Rectangle" }; return { h, k: "table", d: [["Symbol", "What it says"], ...n.N.map(a => [T[a[0]], a[1]])], note: d.kind === "branch" ? "The diamond has two paths: Yes and No. Copy the flowchart from the slide." : d.kind === "seq" ? "The symbols are joined by arrows from left to right." : "The Yes path returns to the diamond, which makes the loop. Copy the flowchart from the slide." }; }
      return d.some(s => /^\s/.test(s)) ? { h, k: "code", d: d.join("\n") } : { h, k: "list", d }; };
    return { title: `${l.id} ${l.t}`, out: l.out, parts: l.s_.map(f), key: g.KEY[l.id], check: [l.w[0][0], l.w[1]?.[0]].filter(Boolean), hw: l.hw };
  }
  g.CORE = { notes, slides, plan, plan45, flow, fileName, sec, RUBRIC, nice };
})(typeof window !== "undefined" ? window : globalThis);
