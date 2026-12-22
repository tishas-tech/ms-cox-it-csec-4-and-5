// Shared by the web page and the file builder: slide list, lesson-plan model, flowchart geometry
(function (g) {
  const sec = n => g.SECTIONS[n - 1];
  const fileName = l => `Lesson ${l.id} ${l.t.replace(/[^A-Za-z0-9 ]/g, "")}`;
  const nice = s => s.charAt(0).toUpperCase() + s.slice(1);


  // Key terms for lessons that have no "terms" slide. Other lessons use their own terms slides.
  const KT = {
    "1.7": [["Specification", "A list of a computer's main parts and how powerful or large each one is"], ["Clock speed", "How many cycles a processor carries out each second, measured in gigahertz (GHz)"], ["Compatibility", "Whether hardware and software are able to work together"], ["Troubleshooting", "A step-by-step method of finding and fixing a fault"]],
    "2.1": [["LAN", "A network that covers a small area, such as one building"], ["MAN", "A network that covers a town or city"], ["WAN", "A network that covers a large area, such as a country or the world"], ["Intranet", "A private network that only members of an organisation can use"], ["Extranet", "Part of an intranet opened to approved outsiders, such as suppliers"], ["Hotspot", "A place where wireless Internet access is offered"]],
    "2.3": [["Mobile technology", "Portable devices that communicate without wires, such as smartphones and tablets"], ["E-learning", "Learning delivered through electronic devices and the Internet"], ["E-commerce", "Buying and selling goods and services online"], ["Citizen journalism", "Members of the public reporting news with mobile devices"]],
    "3.3": [["Countermeasure", "An action or device that reduces the risk from a threat"], ["Encryption", "Scrambling data so that only someone with the key can read it"], ["Firewall", "Hardware or software that filters traffic between networks"], ["Biometrics", "Identifying a person by a body feature, such as a fingerprint"], ["Backup", "A copy of data kept so that it can be restored if the original is lost"]],
    "3.4": [["Automation", "Using machines or computers to do work that people used to do"], ["Job displacement", "Workers losing their jobs because their tasks are automated"], ["Systems analyst", "Studies a system and designs a better computer-based solution"], ["Network administrator", "Manages a network's users, security and day-to-day running"], ["Database administrator", "Manages a database, its security and its backups"]],
    "3.5": [["E-commerce", "Buying and selling goods and services online"], ["Telemedicine", "Giving medical care at a distance using ICT"], ["Computer-aided learning", "Using software to teach or test students"], ["Digital forensics", "Recovering and examining data from devices as evidence"], ["Streaming", "Playing audio or video over the Internet without first downloading the whole file"]],
    "4.3": [["Autosave", "Saving a document automatically at set intervals"], ["Backup copy", "A second copy of a file kept in another place"], ["Restrict editing", "Limiting the changes other people can make to a document"], ["Heading style", "A built-in format that marks text as a heading"], ["Table of contents", "A list of headings and page numbers created from heading styles"]],
    "4.5": [["Fillable form", "A document with areas where users type or choose information"], ["Content control", "An object, such as a text box or check box, that holds a user's entry"], ["Drop-down list", "A control that lets the user pick one item from a list"], ["Protecting a form", "Locking the document so that users can only fill in the controls"]],
    "4.7": [["Web page", "A document that is viewed in a web browser"], ["Hyperlink", "Text or a picture that takes the user to another place when clicked"], ["Bookmark", "A named place on a page that a link can jump to"], ["Usability", "How easy a website is to use and find your way around"]],
    "5.2": [["Function", "A built-in formula that carries out a calculation, such as SUM"], ["Argument", "A value or range that a function uses, written inside the brackets"], ["Range", "A block of cells next to each other, such as B2:B10"], ["IF", "Returns one value when a condition is true and another when it is false"], ["VLOOKUP", "Finds a value in the first column of a table and returns a value from another column"]],
    "5.3": [["Cell address", "The column letter and row number that identify a cell, such as C4"], ["Relative address", "Changes when a formula is copied, such as B2"], ["Absolute address", "Stays the same when a formula is copied, shown with $ signs, such as $F$1"], ["Named range", "A meaningful name given to a cell or range"], ["Replicate", "To copy a formula into other cells"]],
    "5.4": [["Sort", "Arrange rows in ascending or descending order"], ["Primary sort key", "The first column used to sort the data"], ["Secondary sort key", "The column used to order rows that share the same primary key value"], ["Filter", "Show only the rows that meet given criteria"], ["Pivot table", "A table that summarises data by grouping it"]],
    "5.6": [["Worksheet", "A single sheet in a spreadsheet file"], ["Workbook", "A spreadsheet file that contains one or more worksheets"], ["Linked formula", "A formula that uses a cell on another sheet, such as =Sales!B4"], ["3-D reference", "A reference to the same cell on several sheets, such as =SUM(Jan:Mar!B4)"]],
    "6.2": [["Field", "One piece of data about each record, shown as a column"], ["Record", "All the data about one item, shown as a row"], ["Primary key", "A field whose value is different for every record"], ["Foreign key", "A field that links to the primary key of another table"], ["Relationship", "A link between two tables through a shared field"]],
    "6.3": [["Query", "A request for the records that meet given criteria"], ["Criteria", "The conditions a record must meet to be selected"], ["Relational operator", "Compares two values: =, <>, <, >, <= or >="], ["Logical operator", "Combines conditions using AND, OR or NOT"], ["Calculated field", "A query field whose value is worked out from other fields"]],
    "7.4": [["Selection", "Choosing which instructions to carry out, based on a condition"], ["Condition", "An expression that is either true or false"], ["Relational operator", "Compares two values, such as <, > or ="], ["Logical operator", "AND, OR or NOT, used to combine conditions"], ["Truth table", "Shows the result of a logical expression for every combination of inputs"]],
    "7.5": [["Loop (iteration)", "Repeating a set of instructions"], ["Definite loop", "Repeats a known number of times, such as FOR"], ["Indefinite loop", "Repeats until a condition changes, such as WHILE or REPEAT"], ["Counter", "A variable that counts how many times something happens"], ["Total (accumulator)", "A variable that adds up values as the loop runs"], ["Sentinel value", "A special value that marks the end of the input, such as -1"]],
    "8.2": [["Declaration", "Giving the name and data type of a variable or constant before it is used"], ["Assignment", "Storing a value in a variable, written := in Pascal"], ["div", "Division that gives a whole-number result: 7 div 2 = 3"], ["mod", "The remainder after division: 7 mod 2 = 1"], ["Formatted output", "Controlling how a number is shown, such as writeln(Pay:8:2)"]],
    "8.3": [["IF-THEN", "Runs statements only when a condition is true"], ["IF-THEN-ELSE", "Chooses between two sets of statements"], ["begin ... end", "Groups several statements so that they run as one branch"], ["Nested IF", "An IF statement placed inside another IF statement"]],
    "8.4": [["FOR loop", "Repeats a fixed number of times using a control variable"], ["WHILE loop", "Tests its condition before each pass, so it may not run at all"], ["REPEAT ... UNTIL", "Tests its condition after each pass, so it always runs at least once"], ["Infinite loop", "A loop whose ending condition is never met"], ["Validation", "Checking that input is sensible before it is used"]],
    "8.7": [["Problem definition", "A clear statement of what the program must do"], ["Algorithm", "A finite set of steps that solves a problem"], ["Test data", "Normal, boundary and erroneous values used to check a program"], ["Trace table", "A table that records the values of variables as an algorithm runs"], ["Documentation", "A written explanation of how a program works and how to use it"]]
  };
  const keyTerms = l => KT[l.id] || l.s_.filter(x => x[1] === "terms").flatMap(x => x[2]).slice(0, 6);
  // How to answer the command word in a CSEC question
  const TIPS = [[/\b(state|list|name|identify|give|outline)\b/i, "Short, exact answers: one clear point earns each mark."], [/\b(distinguish|difference|differences|compare)\b/i, "Say what EACH one does, and join them with 'while' or 'whereas'."], [/\b(explain|why)\b/i, "Give the point, then say why or how. Use the word 'because'."], [/\b(describe)\b/i, "Say what it is and what it does, with an example."], [/\b(recommend|justify|suggest|assess|evaluate|discuss)\b/i, "Make a clear choice, then link your reason to the situation in the question."], [/\b(write|draw|construct|complete|create|design)\b/i, "Show every part. Each correct step or symbol earns a mark."], [/\b(calculate|convert|work out)\b/i, "Show your working and give the unit."]];
  const examTip = q => (TIPS.find(t => t[0].test(q)) || [0, "Read the command word first, then match the number of points to the marks."])[1];

  function slides(l) {
    const P = g.PIX[l.id], V = g.VIDEO[l.id], F = g.P45[l.id], n = F.s.length, per = F.s.map((_, i) => Math.floor(15 / n) + (i < 15 % n ? 1 : 0));
    const taught = F.s, later = l.s_.map((_, i) => i).filter(i => !taught.includes(i));
    const quiz = F.q.map(i => l.q[i]);
    const out = [
      { kind: "title", title: l.t, img: P.h[0], pics: P.h, note: `Lesson ${l.id}. This deck is one 45-minute lesson. The syllabus allows about ${l.h} hours for the topic; slides for the later periods follow the end of the lesson. Syllabus Section ${l.s}, specific objective(s) ${l.obj.join(", ")}.` },
      { kind: "outcomes", title: "By the end of this lesson you can", data: F.o, img: "target", note: "Read the objectives aloud and return to them at the end of the lesson." },
      { kind: "agenda", title: "Today's lesson: 45 minutes", data: [["Starter and video", 5]].concat(taught.map((i, k) => [l.s_[i][0], per[k]]), [["Guided task", 15], ["Quick check", 5], ["Summary and homework", 5]]), img: "map", note: "Walk through the plan so students know what is coming and how long each part takes." },
      { kind: "starter", title: "Get thinking", mins: 5, data: g.STARTERS[l.id], img: P.h[1], note: "5 minutes, including the video on the next slide. " + l.start },
      { kind: "video", title: V.t, data: V.ask, img: "clapper", note: "Play the short video (about 30 seconds, no sound). Pause to let students predict what comes next, then discuss: " + V.ask }
    ];
    taught.forEach((i, k) => { const x = l.s_[i]; out.push({ kind: x[1], title: x[0], mins: per[k], data: x[2], note: `${per[k]} minutes. ` + x[3], img: P.s[i] }); });
    out.push({ kind: "keyterms", title: "Key terms", data: keyTerms(l), img: "memo", note: "Students copy these definitions into their notebooks while you teach. Ask for an example of each." });
    out.push({ kind: "task", title: "Guided task", mins: 15, data: F.a, img: "rocket", note: "15 minutes. " + F.t + " If something goes wrong: " + F.c });
    for (let i = 0; i < quiz.length; i += 2) {
      const part = quiz.slice(i, i + 2);
      out.push({ kind: "quiz", title: "Quick check", mins: i ? undefined : 5, data: part, from: i + 1, img: "game", note: (i ? "" : "5 minutes. ") + "Let students vote for A, B, C or D first. Each click shows one correct answer. Answers: " + part.map((q, k) => `${i + k + 1}. ${"ABCD"[q[2]]} (${q[3]})`).join(" ") });
    }
    out.push({ kind: "answers", title: "Why those answers?", data: quiz.map((q, i) => [`${i + 1}. ${"ABCD"[q[2]]}: ${q[1][q[2]]}`, q[3]]), img: "trophy", note: "Ask students to explain why the other options are wrong." });
    out.push({ kind: "summary", title: "Summary", mins: 5, data: g.KEY[l.id], outs: F.o, img: "tick", note: "5 minutes with the next slide. Restate the teaching point: " + F.tp });
    out.push({ kind: "exit", title: "Homework and exit question", data: [l.w[0], l.hw], img: "flag", note: "Exit question mark scheme: " + l.w[0][2] });
    out.push({ kind: "divider", title: "For the next periods", data: `The syllabus allows about ${l.h} hours for this topic. Use these slides in the next 45-minute periods.`, img: "calendar", note: "End of the 45-minute lesson. The slides that follow are for the next periods on this topic." });
    later.forEach(i => { const x = l.s_[i]; out.push({ kind: x[1], title: x[0], data: x[2], note: x[3], img: P.s[i] }); });
    out.push({ kind: "activity", title: "Project: " + l.act[0], data: l.act[1], product: l.act[2], img: "rocket", note: `A longer task across the next periods. Support: ${l.sup} Extension: ${l.ext}` });
    out.push({ kind: "examtip", title: "Exam tip: how CSEC asks this", data: l.w[1], tip: examTip(l.w[1][0]), img: "trophy", note: "Let students try the question for a few minutes, then reveal what earns the marks. Mark scheme: " + l.w[1][2] });
    // Student notes: the same notes as the Word handout, set out to copy into a notebook
    const N = notes(l), NI = "memo";
    const est = r => r[2] === "h" ? 1 : Math.max(1, Math.ceil([].concat(r[1]).join("").length / 80));
    const pushNotes = (title, rows) => { const parts = [[]]; let n = 0; rows.forEach(r => { const e = est(r); if (n + e > 10 && parts[parts.length - 1].length) { parts.push([]); n = 0; } parts[parts.length - 1].push(r); n += e; }); parts.forEach((rows2, i) => out.push({ kind: "notes", title: title + (i ? " (continued)" : ""), data: rows2, img: NI, note: "" })); };
    out.push({ kind: "divider", title: "Student notes", data: "Copy these notes into your notebook. They are the same as the Word handout.", img: "book", note: "The student notes for the whole topic. Give students time to copy them, or share the Word handout." });
    pushNotes("Notes: what you will learn", N.out.map(t => ["•", t]));
    N.parts.forEach(q => {
      const extra = q.note ? [["", q.note, "i"]] : [];
      if (q.k === "table") out.push({ kind: "table", title: "Notes: " + q.h, data: q.d, img: NI, note: q.note || "", nb: true });
      else if (q.k === "code") out.push({ kind: "code", title: "Notes: " + q.h, data: q.d, img: NI, note: q.note || "", nb: true });
      else if (q.k === "defs") pushNotes("Notes: " + q.h, q.d.map(x => ["•", [x[0] + ": ", x[1]]]).concat(extra));
      else if (q.k === "steps") pushNotes("Notes: " + q.h, q.d.map((x, i) => [i + 1 + ".", x]).concat(extra));
      else pushNotes("Notes: " + q.h, q.d.map(x => ["•", x]).concat(extra));
    });
    pushNotes("Notes: remember", N.key.map(t => ["•", t]));
    pushNotes("Notes: test yourself and homework", [["", "Test yourself", "h"]].concat(N.check.map((t, i) => [i + 1 + ".", t]), [["", "Homework", "h"], ["", N.hw]]));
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
