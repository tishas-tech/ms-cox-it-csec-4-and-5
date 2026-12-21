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
      async load() { const [profiles, subs, reviews, drafts] = await Promise.all([one(sb.from("profiles").select("*").order("full_name")), one(sb.from("submissions").select("*").order("created_at")), one(sb.from("reviews").select("*")), one(sb.from("ai_drafts").select("*"))]); return { profiles, subs, reviews, drafts }; },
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
      load: () => later(who.role === "teacher" ? D : { profiles: [who], subs: D.subs.filter(s => s.student === who.id), reviews: D.reviews.filter(r => r.released && D.subs.find(s => s.id === r.submission).student === who.id), drafts: [] }),
      async submit(me, task, comment, files, extract) { const a = D.subs.filter(s => s.student === me.id && s.task === task).length + 1, id = S(me.id, task, a, "submitted", 0, extract); Object.assign(D.subs.at(-1), { comment, files: files.map(f => ({ name: f.name, size: f.size })) }); return id; },
      open: async () => { throw Error("Files open here once the portal is switched on."); },
      async review(r) { const i = D.reviews.findIndex(x => x.submission === r.submission); i < 0 ? D.reviews.push(r) : D.reviews[i] = r; D.subs.find(s => s.id === r.submission).status = r.released ? r.outcome : "submitted"; },
      async add(l) { return l.map(s => { if (D.profiles.some(p => p.username === s.username)) return { username: s.username, error: "Username already used." }; D.profiles.push({ ...P(s.username, s.full_name, s.exam_year) }); return { username: s.username, ok: true }; }); }, reset: async () => { }, async remove(id) { D.profiles = D.profiles.filter(p => p.id !== id); D.subs = D.subs.filter(s => s.student !== id); }
    };
  }
  window.API = location.hash === "#demo" || !C.url ? demo() : real();
})();
