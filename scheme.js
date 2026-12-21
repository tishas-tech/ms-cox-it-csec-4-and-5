// Two-year scheme of work for the class sitting CSEC in 2028 (Paper 032, no SBA). Row: [lessons taught, extra note or special week, practical task]. An id ending in a or b is part one or part two.
window.TERMS = [
 { form: "Form 4", year: "2026-2027", term: "I", start: "2026-09-07", end: "2026-12-11", rows: [["1.1"],["1.2"],["1.3","Republic Day: Thursday 24 September"],["1.4a"],["1.4b 1.6"],["1.5"],["1.7"],["1.8"],["1.9"],["1.10"],["2.1"],["","REV:1:Revision of Section 1"],["","EXAM:End-of-term examinations"],["","BACK:Examination review and corrections"]] },
 { form: "Form 4", year: "2026-2027", term: "II", start: "2027-01-04", end: "2027-03-25", rows: [["2.2","","Section 1 practical task: choose a computer system"],["2.3 2.4"],["3.1","","Section 2 practical task: design a network"],["3.2 3.3"],["3.4"],["3.5","Short week: Carnival Monday and Tuesday, 8 and 9 February"],["4.1","","Section 3 practical task: security report"],["4.2"],["4.3 4.5"],["4.4"],["4.6"],["","EXAM:End-of-term assessment (Sections 2 to 4). School closes on Thursday 25 March"]] },
 { form: "Form 4", year: "2026-2027", term: "III", start: "2027-04-12", end: "2027-07-09", rows: [["4.7"],["5.1","","Section 4 practical task: mail merge invitation"],["5.2"],["5.3"],["5.4"],["5.5 5.6"],["6.1","Corpus Christi: Thursday 27 May","Section 5 practical task: fundraiser workbook"],["6.2a","Indian Arrival Day holiday: Monday 31 May"],["6.2b"],["6.3"],["","REV:0:Revision of Sections 1 to 6"],["","EXAM:End-of-year examinations"],["","SBA0"]] },
 { form: "Form 5", year: "2027-2028", term: "I", weeks: 14, rows: [["6.4"],["6.5"],["7.1","","Section 6 practical task: music school database"],["7.2"],["7.3"],["7.4"],["7.5"],["7.6"],["8.1","","Section 7 practical task: taxi fare algorithm"],["8.2a"],["8.2b"],["8.3a"],["","EXAM:End-of-term examinations"],["","BACK:Examination review and corrections"]] },
 { form: "Form 5", year: "2027-2028", term: "II", weeks: 12, rows: [["8.3b"],["8.4a"],["8.4b"],["8.5a"],["8.5b"],["8.6"],["8.7","","Section 8 practical task: taxi fare program"],["","EXAM:Mock examinations (Papers 01, 02 and 032)"],["","BACK:Mock examination review"],["","SBA1"],["","REV:0:Revision of Sections 1 to 4"],["","REV:0:Revision of Sections 5 to 8 and timed practice"]] }
];
(function (g) {
  const SPEC = {
    EXAM: n => ({ topic: n, obj: ["Assess achievement of the objectives taught to date"], content: ["Written paper: multiple-choice and structured questions", "Practical test where computers are available"], strat: ["Supervised examination"], assess: ["Summative: written examination, marked with the mark scheme"], res: ["Examination papers", "Computer laboratory"] }),
    BACK: n => ({ topic: n, obj: ["Identify and correct errors", "Set a target for the next term"], content: ["Common errors in the examination", "Model answers"], strat: ["Whole-class feedback", "Peer correction in pairs", "Reteaching of weak topics"], assess: ["Formative: students rewrite three incorrect answers and explain each correction"], res: ["Marked scripts", "Mark scheme", "Projector"] }),
    REV: (n, s) => ({ topic: n, obj: ["Recall and apply the content of the sections named", "Answer examination questions within a time limit"], content: ["Key terms, worked examples and past-paper style questions", "Quick check slides from the lessons"], strat: ["Quiz teams", "Concept maps", "Stations with one question each"], assess: [s ? "Formative: class quiz before the test" : "Formative: timed multiple-choice quiz and one structured question for each section, marked in class"], res: ["Lesson PowerPoint files", "Student notes", "Projector"] })
  };
  const FIX = {
    SBA0: { topic: "Examination review and introduction to Paper 032", obj: ["Correct errors from the end-of-year examination", "Describe how Paper 032 is taken"], content: ["Model answers", "Paper 032: an online examination of practical skills that replaces the SBA from 2028", "Topics are issued about one month before the examination"], strat: ["Whole-class feedback", "Discussion of the practical tasks completed so far"], assess: ["Formative: students improve any practical task returned to them in the student portal"], res: ["Marked scripts", "Student portal", "CXC guidance on Paper 032", "Projector"] },
    SBA1: { topic: "Preparation for Paper 032", obj: ["Complete practical tasks under timed conditions", "Prepare printed or handwritten notes on the issued topics"], content: ["Topics issued by CXC", "Mixed practical tasks: word-processing, spreadsheet, database and programming"], strat: ["Timed practice at the computer", "Individual conferences", "Peer review of notes"], assess: ["Formative: two timed practical tasks marked out of 20. Confirm the current format and dates with the school's CXC notice"], res: ["Computer laboratory", "Student portal", "CXC specimen papers"] }
  };
  const D = d => { const n = d.getUTCDate(), s = n > 3 && n < 21 ? "th" : ["th", "st", "nd", "rd"][n % 10] || "th"; return [n + s, d.toLocaleString("en-GB", { month: "short", timeZone: "UTC" })]; };
  g.capRows = T => [...g.CAPS.filter(c => c.form === T.form && c.term === T.term)].map(c => [c.kind === "exam" ? "Final exam" : "CAP " + c.no, c.fmt ? "Written: " + c.fmt : c.type, c.title, c.covers, "Week " + c.week, c.marks]);
  g.schemeRows = T => T.rows.map((r, i) => {
    let wk = String(i + 1), date = "", out;
    if (T.start) { const a = new Date(T.start + "T00:00Z"); a.setUTCDate(a.getUTCDate() + 7 * i); const b = new Date(a); b.setUTCDate(b.getUTCDate() + 4); const e = new Date(T.end + "T00:00Z"), z = b > e ? e : b, p = D(a), q = D(z); date = p[1] === q[1] ? `${p[0]} - ${q[0]} ${q[1]}` : `${p[0]} ${p[1]} - ${q[0]} ${q[1]}`; }
    const x = r[1] || "", k = x.split(":")[0], ids = r[0] ? r[0].split(" ") : [];
    if (FIX[x]) { out = { ...FIX[x] }; }
    else if (SPEC[k]) { const m = x.split(":"); out = k === "REV" ? SPEC.REV(m.slice(2).join(":"), +m[1]) : SPEC[k](m.slice(1).join(":")); }
    else {
      const L = ids.map(id => { const p = /[ab]$/.test(id) ? id.slice(-1) : "", l = g.LESSONS.find(y => y.id === id.replace(/[ab]$/, "")); const h = Math.ceil(l.s_.length / 2); return { l, p, sl: p === "a" ? l.s_.slice(0, h) : p === "b" ? l.s_.slice(h) : l.s_ }; });
      const S = [...new Set(L.map(y => y.l.s))].map(n => `Section ${n}: ${g.SECTIONS[n - 1].name}`);
      out = {
        topic: [...S, ...L.map(y => `${y.l.id} ${y.l.t}${y.p ? ` (part ${y.p === "a" ? 1 : 2})` : ""}`)].join("\n"),
        obj: L.flatMap(y => [...(y.p ? (y.p === "a" ? y.l.out.slice(0, 2) : y.l.out.slice(1)) : y.l.out), `(Syllabus Section ${y.l.s}, specific objective${y.l.obj.length > 1 ? "s" : ""} ${y.l.obj.join(", ")})`]),
        content: L.flatMap(y => y.sl.map(z => z[0] + (z[1] === "terms" ? ": " + z[2].map(t => t[0].split(" (")[0]).join(", ") : z[1] === "table" && /^(Type|Device|Check|Tool|Role|Function|Control|Medium|Network|Term|Key|Misuse|Countermeasure|Chart|Loop|Error|Technology|Interface|Method|Feature|Setting|Part|Relationship|Operator|Field|Use|Object)s?$/.test(z[2][0][0]) && z[2].length < 9 && z[2][1][0].length < 40 && !/^(Test data|RAM|Off-the|Low-level|Compar)/.test(z[0]) ? ": " + z[2].slice(1).map(t => t[0]).filter(Boolean).slice(0, 7).join(", ") : ""))),
        strat: ["Think, pair, share using the starter question", ...L.map(y => `Video and discussion: "${g.VIDEO[y.l.id].t}"`), ...([4, 5, 6, 8].includes(L[0].l.s) ? ["Demonstration followed by guided practice at the computer"] : ["Interactive presentation with questioning"]), ...L.map(y => y.p === "a" ? "Worked examples and guided practice in pairs" : `Student activity: ${y.l.act[0]}`)],
        assess: L.flatMap(y => y.p === "a" ? [`Formative: quick check of ${y.l.q.length} items, with corrections discussed in class`] : [`Formative: ${y.l.act[2]} (10 marks)`, `Quick check: ${y.l.q.length} multiple-choice items`, `Homework: ${y.l.hw}`]),
        res: [...new Set(L.flatMap(y => [y.l.res, `Lesson ${y.l.id} PowerPoint, video and student notes`])), "Class text (add title and pages)"]
      };
      if (x) out.note = x;
      if (r[2]) { out.content.push(r[2]); out.assess.push("Formative: practice task submitted in the student portal"); }
    }
    const C = g.CAPS.filter(c => c.form === T.form && c.term === T.term && c.week === i + 1);
    if (C.length) out.assess = [...C.map(c => c.kind === "exam" ? `Summative: ${c.title} (Written, ${c.marks} marks)` : `CAP ${c.no} (${c.type}, ${c.marks} marks): ${c.title}`), ...out.assess.filter(a => !/^Summative/.test(a))];
    return { wk, date, ...out };
  });
})(typeof window !== "undefined" ? window : globalThis);
