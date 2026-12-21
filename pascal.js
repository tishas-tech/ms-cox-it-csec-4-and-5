// A small Pascal runner for the class programs. It checks types, runs the code and records a trace.
(function (g) {
  const KW = "program const var begin end if then else for to downto do while repeat until and or not div mod integer real string char boolean true false".split(" ");
  function lex(src) {
    const T = []; let line = 1, i = 0; const re = /\s+|\{[^}]*\}|\(\*[\s\S]*?\*\)|'(?:[^'\n]|'')*'|\d+(?:\.\d+)?|[A-Za-z_]\w*|:=|<>|<=|>=|[-+*\/=<>();:,.]/y;
    while (i < src.length) { re.lastIndex = i; const m = re.exec(src); if (!m) throw Error(`Line ${line}: "${src[i]}" is not understood here.`); const s = m[0]; if (!/^(\s|\{|\(\*)/.test(s)) T.push({ s, l: line, k: s[0] === "'" ? "str" : /^\d/.test(s) ? "num" : /^[A-Za-z_]/.test(s) ? (KW.includes(s.toLowerCase()) ? "kw" : "id") : "sym", v: s.toLowerCase() }); line += (s.match(/\n/g) || []).length; i += s.length; }
    T.push({ s: "end of the program", v: "", k: "eof", l: line }); return T;
  }
  function parse(src) {
    const T = lex(src); let p = 0; const is = v => T[p].v === v && T[p].k !== "str", bad = m => { throw Error(`Line ${T[p].l}: ${m}`); };
    const eat = v => is(v) ? T[p++] : bad(`expected "${v}" before "${T[p].s}".`), id = () => T[p].k === "id" ? T[p++].v : bad(`expected a name before "${T[p].s}".`);
    const vars = {}, names = {}, con = {}, dl = {};
    eat("program"); id(); eat(";");
    if (is("const")) { p++; while (T[p].k === "id") { const n = T[p].s, l = T[p].l, k = id(); eat("="); con[k] = { n, e: expr(), l }; eat(";"); } }
    if (is("var")) { p++; while (T[p].k === "id") { const L = []; do { if (L.length) p++; names[T[p].v] = T[p].s; dl[T[p].v] = T[p].l; L.push(id()); } while (is(",")); eat(":"); const t = { integer: "i", real: "r", string: "s", char: "s", boolean: "b" }[T[p].v] || bad("unknown data type."); p++; eat(";"); L.forEach(x => vars[x] = t); } }
    const body = block(); eat("."); if (T[p].k !== "eof") bad("there is text after the end of the program."); return { vars, names, con, dl, body };
    function block() { const l = eat("begin").l, S = []; while (!is("end")) { S.push(stmt()); if (is(";")) p++; else if (!is("end")) bad(`a semicolon is missing before "${T[p].s}".`); } const e = eat("end").l; return { k: "block", l, e, S: S.filter(Boolean) }; }
    function stmt() { const l = T[p].l;
      if (is("begin")) return block();
      if (is("if")) { p++; const c = expr(); eat("then"); const a = stmt(); let b = null; if (is("else")) { p++; b = stmt(); } return { k: "if", l, c, a, b }; }
      if (is("while")) { p++; const c = expr(); eat("do"); return { k: "while", l, c, a: stmt() }; }
      if (is("for")) { p++; const v = id(); eat(":="); const a = expr(), d = is("downto") ? -1 : 1; p += is("to") || is("downto") ? 1 : bad('expected "to" or "downto".'); const b = expr(); eat("do"); return { k: "for", l, v, a, b, d, s: stmt() }; }
      if (is("repeat")) { p++; const S = []; while (!is("until")) { S.push(stmt()); if (is(";")) p++; else if (!is("until")) bad("a semicolon is missing."); } const u = eat("until").l; return { k: "repeat", l, u, S: S.filter(Boolean), c: expr() }; }
      if (T[p].k === "id") { const n = id(); if (/^(write|writeln|read|readln)$/.test(n)) { const A = []; if (is("(")) { p++; do { if (A.length) p++; const e = expr(), a = { e }; if (is(":")) { p++; a.w = expr(); if (is(":")) { p++; a.d = expr(); } } A.push(a); } while (is(",")); eat(")"); } return { k: n.startsWith("w") ? "write" : "read", nl: n.endsWith("ln"), l, A }; } eat(":="); return { k: "set", l, n, e: expr() }; }
      if (is(";") || is("end") || is("until")) return null; bad(`"${T[p].s}" cannot start a statement.`); }
    function bin(ops, next) { return function me() { let a = next(); while (T[p].k !== "str" && ops.includes(T[p].v)) { const o = T[p++]; a = { k: "op", o: o.v, a, b: next(), l: o.l }; } return a; }; }
    function fac() { const t = T[p]; if (t.k === "num") { p++; return { k: "v", v: [t.v.includes(".") ? "r" : "i", +t.v] }; } if (t.k === "str") { p++; return { k: "v", v: ["s", t.s.slice(1, -1).replace(/''/g, "'")] }; } if (is("true") || is("false")) { p++; return { k: "v", v: ["b", t.v === "true"] }; } if (is("not")) { p++; return { k: "not", a: fac() }; } if (is("-")) { p++; return { k: "neg", a: fac() }; } if (is("(")) { p++; const e = expr(); eat(")"); return e; } if (t.k === "id") { p++; return { k: "id", n: t.v, s: t.s, l: t.l }; } bad(`"${t.s}" is not expected here.`); }
    function expr() { const mul = bin(["*", "/", "div", "mod", "and"], fac), add = bin(["+", "-", "or"], mul); return bin(["=", "<>", "<", ">", "<=", ">="], add)(); }
  }
  // Runs the program. Each trace row: line, what happened, all values, condition and output so far
  function run(src, input) {
    const P = parse(src), V = {}, C = {}, R = [], In = [...input]; let out = "", steps = 0;
    const err = (l, m) => { throw Error(`Line ${l}: ${m}`); };
    const val = (e, l) => { if (e.k === "v") return e.v; if (e.k === "id") { if (e.n in C) return C[e.n]; if (!(e.n in P.vars)) err(e.l, `${e.s} was not declared.`); if (!V[e.n]) err(e.l, `${e.s} has no value yet.`); return V[e.n]; } if (e.k === "neg") { const a = val(e.a, l); return [a[0], -a[1]]; } if (e.k === "not") { const a = val(e.a, l); if (a[0] !== "b") err(l, "NOT needs a condition."); return ["b", !a[1]]; }
      const a = val(e.a, l), b = val(e.b, l), o = e.o, x = a[1], y = b[1], num = /[ir]/.test(a[0]) && /[ir]/.test(b[0]); if (o === "and" || o === "or") { if (a[0] + b[0] !== "bb") err(e.l, "put brackets around each condition."); return ["b", o === "and" ? x && y : x || y]; }
      if (/^[<>=]/.test(o)) { if (!num && a[0] !== b[0]) err(e.l, "the two values are of different types."); return ["b", { "=": x === y, "<>": x !== y, "<": x < y, ">": x > y, "<=": x <= y, ">=": x >= y }[o]]; } if (o === "+" && a[0] + b[0] === "ss") return ["s", x + y]; if (!num) err(e.l, "arithmetic needs numbers."); if (/div|mod/.test(o)) { if (a[0] + b[0] !== "ii") err(e.l, `${o} needs whole numbers.`); if (!y) err(e.l, "cannot divide by zero."); return ["i", o === "div" ? Math.trunc(x / y) : x % y]; } if (o === "/") { if (!y) err(e.l, "cannot divide by zero."); return ["r", x / y]; } return [a[0] === "r" || b[0] === "r" ? "r" : "i", o === "+" ? x + y : o === "-" ? x - y : x * y]; };
    const put = (n, v, l) => { const t = P.vars[n]; if (!t) err(l, `${n} was not declared.`); if (t !== v[0] && !(t === "r" && v[0] === "i")) err(l, `${P.names[n]} cannot store that type of value.`); V[n] = [t, v[1]]; };
    const show = v => v ? (v[0] === "b" ? String(v[1]).toUpperCase() : v[0] === "r" ? String(+v[1].toFixed(4)) : String(v[1])) : "", snap = () => Object.fromEntries(Object.keys(P.vars).map(n => [P.names[n], show(V[n])]));
    const row = (l, what, x = {}) => { if (++steps > 600) throw Error("The program has run for a very long time. Check that the loop can end."); R.push({ line: l, what, vars: snap(), cond: "", out: "", ...x }); };
    const cond = (e, l, txt) => { const v = val(e, l); if (v[0] !== "b") err(l, "a condition is needed here."); row(l, txt(v[1]), { cond: v[1] ? "True" : "False" }); return v[1]; };
    const go = s => { if (!s) return; switch (s.k) {
      case "block": return s.S.forEach(go);
      case "set": put(s.n, val(s.e, s.l), s.l); return row(s.l, `${P.names[s.n]} becomes ${show(V[s.n])}`, { set: P.names[s.n] });
      case "if": return cond(s.c, s.l, v => v ? "The condition is true" : "The condition is false") ? go(s.a) : go(s.b);
      case "while": while (cond(s.c, s.l, v => v ? "True, so the loop repeats" : "False, so the loop ends")) go(s.a); return;
      case "repeat": do s.S.forEach(go); while (!cond(s.c, s.u, v => v ? "True, so the loop ends" : "False, so the loop repeats")); return;
      case "for": { const a = val(s.a, s.l)[1], b = val(s.b, s.l)[1]; if (P.vars[s.v] !== "i") err(s.l, "the loop counter must be an integer."); for (let i = a; s.d > 0 ? i <= b : i >= b; i += s.d) { V[s.v] = ["i", i]; row(s.l, `${P.names[s.v]} is ${i}`, { set: P.names[s.v] }); go(s.s); } return; }
      case "write": { let t = ""; for (const a of s.A) { const v = val(a.e, s.l); let x; if (a.d) x = v[1].toFixed(val(a.d)[1]); else { if (v[0] === "r") err(s.l, "give the number of decimal places, such as Total:0:2."); x = v[0] === "b" ? show(v) : String(v[1]); } t += a.w ? x.padStart(val(a.w)[1]) : x; } out += t + (s.nl ? "\n" : ""); return row(s.l, "Output", { out: t }); }
      case "read": for (const a of s.A) { const n = a.e.n, t = P.vars[n]; if (!t) err(s.l, `${a.e.s} was not declared.`); if (!In.length) err(s.l, `the program needs another input value for ${a.e.s}.`); const r = String(In.shift()).trim(); if (t === "i" && !/^-?\d+$/.test(r)) err(s.l, `"${r}" is not a whole number.`); if (t === "r" && !/^-?\d+(\.\d+)?$/.test(r)) err(s.l, `"${r}" is not a number.`); V[n] = [t, t === "s" ? r : +r]; out += r + "\n"; row(s.l, `${r} is read into ${P.names[n]}`, { set: P.names[n] }); } return; } };
    for (const [k, c] of Object.entries(P.con)) { C[k] = val(c.e, c.l); }
    go(P.body); return { rows: R, out, left: In.length, vars: Object.keys(P.vars).map(n => P.names[n]) };
  }
  g.PASCAL = { run, parse };
})(typeof window !== "undefined" ? window : globalThis);
