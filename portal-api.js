// Two versions of the same functions: the real one (Supabase) and a demo with invented students
(function () {
  const C = window.PORTAL || {}, DOM = "@students.example.com";
  const fail = e => { if (e) throw Error(e.message || String(e)); };
  function real() {
    const sb = supabase.createClient(C.url, C.key), one = async q => { const { data, error } = await q; fail(error); return data; };
    const fn = async body => { const { data, error } = await sb.functions.invoke("students", { body }); if (error) { let m = "The request failed. Try again."; try { m = (await error.context.json()).error || m; } catch { } throw Error(m); } return data; };
    return {
      async me() { const { data: { user } } = await sb.auth.getUser(); return user ? one(sb.from("profiles").select("*").eq("id", user.id).maybeSingle()) : null; },
      async signIn(u, p) { const { error } = await sb.auth.signInWithPassword({ email: u.includes("@") ? u : u.toLowerCase() + DOM, password: p }); if (error) throw Error(/invalid/i.test(error.message) ? "That username or password is not right." : "Could not log in. Check your connection and try again."); return this.me(); },
      signOut: () => sb.auth.signOut(),
      async setPassword(p) { fail((await sb.auth.updateUser({ password: p })).error); const { data: { user } } = await sb.auth.getUser(); await one(sb.from("profiles").update({ must_change: false }).eq("id", user.id)); },
      async load() { const [attempts, past, caps, groups, work, cmarks, bank, profiles, subs, reviews, drafts] = await Promise.all([one(sb.from("cap_attempts").select("*")), one(sb.from("past_papers").select("*").order("created_at")), one(sb.from("caps").select("*").order("created_at")), one(sb.from("cap_groups").select("*")), one(sb.from("cap_work").select("*")), one(sb.from("cap_marks").select("*")), one(sb.from("bank").select("data")), one(sb.from("profiles").select("*").order("full_name")), one(sb.from("submissions").select("*").order("created_at")), one(sb.from("reviews").select("*")), one(sb.from("ai_drafts").select("*"))]); const O = { cap: 0, exam: 1, pop: 2 }, key = b => [O[b.kind], b.form || "", b.term || "", b.no || 0], cmp = (a, b) => { if (a.kind === "pop" && b.kind === "pop") { const [x, y] = [a, b].map(q => q.lesson.split(".").map(Number)); return x[0] - y[0] || x[1] - y[1]; } const x = key(a), y = key(b); for (let i = 0; i < 4; i++) if (x[i] !== y[i]) return x[i] < y[i] ? -1 : 1; return 0; }; return { attempts, past, caps, groups, work, cmarks, bank: bank.map(b => b.data).sort(cmp), profiles, subs, reviews, drafts }; },
      startCap: c => one(sb.rpc("start_cap", { c })), saveCap2: (c, ans, done) => one(sb.rpc("save_cap", { c, ans, done })),
      moreTime: (cap, student, mins) => one(sb.from("cap_attempts").update({ submitted_at: null, ends_at: new Date(Date.now() + mins * 6e4).toISOString() }).eq("cap", cap).eq("student", student)),
      openCap: (id, open) => one(sb.from("caps").update({ open }).eq("id", id)),
      async addPaper(row, f) { if (f) { const path = `${Date.now()}/${f.name.replace(/[^A-Za-z0-9._-]/g, "_")}`; fail((await sb.storage.from("papers").upload(path, f)).error); row = { ...row, url: null, file: { name: f.name, path, size: f.size } }; } await one(sb.from("past_papers").insert(row)); },
      showPaper: (id, visible) => one(sb.from("past_papers").update({ visible }).eq("id", id)),
      async dropPaper(p) { await one(sb.from("past_papers").delete().eq("id", p.id)); if (p.file) await sb.storage.from("papers").remove([p.file.path]); },
      async openPaper(p) { const { data, error } = await sb.storage.from("papers").createSignedUrl(p.file.path, 120, { download: p.file.name }); fail(error); location.href = data.signedUrl; },
      saveCap: ({ id, ...c }) => one(id ? sb.from("caps").update(c).eq("id", id) : sb.from("caps").insert(c)),
      async saveGroups(cap, rows, gone) { if (rows.length) await one(sb.from("cap_groups").upsert(rows)); if (gone.length) await one(sb.from("cap_groups").delete().eq("cap", cap).in("student", gone)); },
      saveMarks: rows => one(sb.from("cap_marks").upsert(rows)),
      async submitCap(me, cap, comment, files, extract) { await one(sb.from("cap_work").insert({ cap, comment, files: await this.up(me, "cap", files), extract })); },
      async up(me, tag, files) { const out = [], dir = `${me.id}/${tag}-${Date.now()}`; for (const f of files) { const path = `${dir}/${f.name.replace(/[^A-Za-z0-9._-]/g, "_")}`; fail((await sb.storage.from("work").upload(path, f)).error); out.push({ name: f.name, path, size: f.size }); } return out; },
      async submit(me, task, comment, files, extract) {
        const up = [], dir = `${me.id}/${task}-${Date.now()}`;
        for (const f of files) { const path = `${dir}/${f.name.replace(/[^A-Za-z0-9._-]/g, "_")}`; fail((await sb.storage.from("work").upload(path, f)).error); up.push({ name: f.name, path, size: f.size }); }
        await one(sb.from("submissions").insert({ task, comment, files: up, extract }));
      },
      async open(f) { const { data, error } = await sb.storage.from("work").createSignedUrl(f.path, 120, { download: f.name }); fail(error); location.href = data.signedUrl; },
      review: r => one(sb.from("reviews").upsert(r)),
      add: students => fn({ action: "add", students }).then(d => d.results), reset: (id, password) => fn({ action: "reset", id, password }), remove: id => fn({ action: "remove", id })
    };
  }
  function demo() {
    const day = n => new Date(Date.now() - n * 864e5).toISOString(), P = (id, full_name, exam_year) => ({ id, username: id, full_name, exam_year, role: "student", must_change: false });
    const D = { profiles: [{ id: "t", full_name: "Ms. Tisha Cox", role: "teacher" }, P("student1", "Sample Student One", 2028), P("student2", "Sample Student Two", 2027), P("student3", "Sample Student Three", 2028)], subs: [], reviews: [], drafts: [] };
    let n = 0; const S = (student, task, attempt, status, d, extract) => { const id = "s" + ++n; D.subs.push({ id, student, task, attempt, status, comment: "", created_at: day(d), extract: extract || "", files: [{ name: task + "-work.docx", size: 48000, path: "" }] }); return id; };
    const R = (submission, scores, outcome, feedback) => D.reviews.push({ submission, scores, mark: scores.reduce((a, b) => a + b, 0), outcome, feedback, released: true });
    R(S("student1", "p1", 1, "returned", 20), [2, 3, 2, 1, 2], "returned", "Good list of needs. Each device needs a reason linked to the clinic, and the validation checks need exact limits.");
    R(S("student1", "p1", 2, "complete", 14), [3, 4, 4, 3, 4], "complete", "Much clearer. Every choice now links to the clinic.");
    R(S("student1", "p2", 1, "complete", 9), [5, 2, 4, 3, 3], "complete", "Neat, well-labelled diagram. Give a second reason for choosing fibre.");
    const q = S("student1", "p3", 1, "submitted", 1, "Phishing is when someone sends a fake message to trick you. The agency worker clicked a link in an email that looked like the bank. The customers can lose money and their privacy.\nCountermeasures: locks, cameras, antivirus, firewall, passwords.\nRules: do not open links, use strong passwords, update software, lock the office, report strange emails.");
    D.drafts.push({ submission: q, scores: [3, 2, 2, 3, 0], feedback: "You explained phishing clearly and your staff rules are practical.\n\nTo improve:\n1. Describe the effect on the business as well as on the customers.\n2. Say how each countermeasure would help. You listed five but did not explain them.\n3. The last part is missing. Discuss for and against an online booking system, then give your judgement." });
    S("student2", "s1", 1, "submitted", 2, "Word-processing component"); R(S("student2", "p1", 1, "complete", 30), [3, 5, 4, 2, 4], "complete", "Strong work.");
    let who = null; const later = v => new Promise(r => setTimeout(() => r(structuredClone(v)), 120));
    return {
      demo: true, me: () => later(who), async signIn(u) { who = D.profiles.find(p => p.id === (u === "teacher" ? "t" : u)); if (!who) throw Error("Try student1 or teacher."); return later(who); }, signOut: async () => { who = null; }, setPassword: async () => { },
      async load() {
        if (!D.caps) { D.attempts = []; D.past = ["01", "02", "032"].map((p, i) => ({ id: "p" + i, paper: p, title: `CXC specimen Paper ${p} with mark scheme (2020 syllabus)`, url: "https://www.bookfusion.com/books/740295-csec-information-technology-syllabus-specimen-paper-mark-scheme-and-subject-reports", visible: i === 0 })); Object.assign(D, { caps: [], groups: [], work: [], cmarks: [], bank: [] }); try { await BANKUI.load("bank.js"); D.bank = window.BANK; } catch { }
          const C = (id, x) => { const b = D.bank.find(q => q.id === id); if (b) D.caps.push({ id: "c" + id, bank: id, exam_year: 2028, kind: "cap", form: b.form, term: b.term, no: b.no, type: b.type, title: b.title, covers: b.covers, marks: b.marks, details: b.project ? { brief: b.project.brief, steps: b.project.steps, hand: b.project.hand, rubric: b.project.rubric } : {}, message: "", accept: !!b.project, posted: true, online: false, open: false, minutes: 40, created_at: day(30), ...x }); };
          C("4i-cap1", { due: "2026-10-02" }); C("4i-cap2", { due: "2026-10-23" }); C("4i-cap3", { due: "2026-11-13" }); C("4i-cap4", { due: "2026-12-01", online: true, open: true }); C("5i-cap3", { due: "2027-11-10", online: true, open: true, minutes: 60 });
          if (D.caps.length) { const M = (cap, student, mark, feedback, released = true, absent = false) => D.cmarks.push({ cap, student, mark, feedback, released, absent }); M("c4i-cap1", "student1", 14, "Good definitions. Show your working when you convert units."); M("c4i-cap1", "student3", 0, "", true, true); M("c4i-cap2", "student1", 17, "Clear advice, and every device was justified.");
            for (const c of ["c4i-cap2", "c4i-cap3"]) for (const p of ["student1", "student3"]) D.groups.push({ cap: c, student: p, grp: 1, name: D.profiles.find(q => q.id === p).full_name });
            D.work.push({ id: "w1", cap: "c4i-cap3", student: "student3", comment: "", files: [{ name: "survey-report.docx", size: 61000 }], extract: "", created_at: "2026-11-12T14:00:00Z" }); } }
        if (who.role === "teacher") return later(D);
        const K = D.caps.filter(c => c.posted && c.exam_year === who.exam_year), G = D.groups.filter(x => K.some(c => c.id === x.cap) && D.groups.some(y => y.cap === x.cap && y.grp === x.grp && y.student === who.id));
        return later({ attempts: D.attempts.filter(x => x.student === who.id), past: D.past.filter(p => p.visible), caps: K, groups: G, work: D.work.filter(w => w.student === who.id || G.some(x => x.cap === w.cap && x.student === w.student)), cmarks: D.cmarks.filter(m => m.released && m.student === who.id), bank: [], profiles: [who], subs: D.subs.filter(s => s.student === who.id), reviews: D.reviews.filter(r => r.released && D.subs.find(s => s.id === r.submission).student === who.id), drafts: [] }); },
      async startCap(c) { const k = D.caps.find(x => x.id === c), b = D.bank.find(x => x.id === k.bank); let a = D.attempts.find(x => x.cap === c && x.student === who.id); if (!a) { if (!k.open) throw Error("Ms. Cox has not opened this test yet."); a = { cap: c, student: who.id, answers: {}, started_at: new Date().toISOString(), ends_at: new Date(Date.now() + k.minutes * 6e4).toISOString(), submitted_at: null }; D.attempts.push(a); } if (a.submitted_at) throw Error("You have already handed in this test."); const cut = L => L?.map(q => q.slice(0, 2)); return structuredClone({ paper: b ? b.parts.map(p => ({ ...p, mc: cut(p.mc), q: cut(p.q), draw: cut(p.draw), tf: p.tf?.map(q => [q[0]]), grid: p.grid && { head: p.grid.head, rows: p.grid.rows }, fill: p.fill && { code: p.fill.code, n: p.fill.key.length } })) : [{ h: "Your answer", q: [[k.message, k.marks]] }], answers: a.answers, ends_at: a.ends_at, now: new Date().toISOString() }); },
      async saveCap2(c, ans, done) { const a = D.attempts.find(x => x.cap === c && x.student === who.id); a.answers = structuredClone(ans); a.saved_at = new Date().toISOString(); if (done) a.submitted_at = a.saved_at; },
      async moreTime(cap, student, m) { Object.assign(D.attempts.find(x => x.cap === cap && x.student === student), { submitted_at: null, ends_at: new Date(Date.now() + m * 6e4).toISOString() }); }, async openCap(id, open) { D.caps.find(c => c.id === id).open = open; },
      async addPaper(row, f) { D.past.push({ id: "p" + Date.now(), ...row, ...(f ? { url: null, file: { name: f.name, size: f.size } } : {}) }); }, async showPaper(id, v) { D.past.find(p => p.id === id).visible = v; }, async dropPaper(p) { D.past = D.past.filter(x => x.id !== p.id); }, openPaper: async () => { throw Error("Files open here once the portal is switched on."); },
      async saveCap({ id, ...c }) { if (id) Object.assign(D.caps.find(k => k.id === id), c); else D.caps.push({ id: "c" + Date.now(), created_at: new Date().toISOString(), ...c }); },
      async saveGroups(cap, rows, gone) { D.groups = D.groups.filter(x => x.cap !== cap || !(gone.includes(x.student) || rows.some(r => r.student === x.student))).concat(rows); },
      async saveMarks(rows) { D.cmarks = D.cmarks.filter(m => !rows.some(r => r.cap === m.cap && r.student === m.student)).concat(rows); },
      async submitCap(me, cap, comment, files, extract) { D.work.push({ id: "w" + Date.now(), cap, student: me.id, comment, extract, files: files.map(f => ({ name: f.name, size: f.size })), created_at: new Date().toISOString() }); },
      async submit(me, task, comment, files, extract) { const a = D.subs.filter(s => s.student === me.id && s.task === task).length + 1, id = S(me.id, task, a, "submitted", 0, extract); Object.assign(D.subs.at(-1), { comment, files: files.map(f => ({ name: f.name, size: f.size })) }); return id; },
      open: async () => { throw Error("Files open here once the portal is switched on."); },
      async review(r) { const i = D.reviews.findIndex(x => x.submission === r.submission); i < 0 ? D.reviews.push(r) : D.reviews[i] = r; D.subs.find(s => s.id === r.submission).status = r.released ? r.outcome : "submitted"; },
      async add(l) { return l.map(s => { if (D.profiles.some(p => p.username === s.username)) return { username: s.username, error: "Username already used." }; D.profiles.push({ ...P(s.username, s.full_name, s.exam_year) }); return { username: s.username, ok: true }; }); }, reset: async () => { }, async remove(id) { D.profiles = D.profiles.filter(p => p.id !== id); D.subs = D.subs.filter(s => s.student !== id); }
    };
  }
  window.API = location.hash === "#demo" || !C.url ? demo() : real();
})();
