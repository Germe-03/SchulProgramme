// Prüft eine Daten-Datei für die Lücken-Trainer.
// Aufruf: node validate.js <datei.js> [mindestAnzahlAufgaben]
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const file = process.argv[2];
const minItems = parseInt(process.argv[3] || "1", 10);
if (!file) { console.error("Aufruf: node validate.js <datei.js> [min]"); process.exit(2); }

const src = fs.readFileSync(path.resolve(file), "utf8");
const errs = [];
if (src.includes("ß")) errs.push("Die Datei enthält ß (bitte immer ss schreiben).");

const sandbox = { window: {} };
try { vm.runInNewContext(src, sandbox, { filename: file }); }
catch (e) { console.error("JavaScript-Fehler: " + e.message); process.exit(1); }
const T = sandbox.window.TRAINER;
if (!T || typeof T !== "object") { console.error("window.TRAINER fehlt."); process.exit(1); }

const isStr = s => typeof s === "string" && s.trim().length > 0;
if (!/^[a-z_]+$/.test(T.id || "")) errs.push("id muss aus a-z und _ bestehen.");
if (!isStr(T.title)) errs.push("title fehlt.");
if (!isStr(T.intro)) errs.push("intro (Aufgabenstellung auf Spanisch) fehlt.");
if (!isStr(T.introDe)) errs.push("introDe (deutsche Übersetzung der Aufgabenstellung) fehlt.");
if (typeof T.keys !== "string") errs.push("keys (Sonderzeichen-String) fehlt.");
if (!T.rules || typeof T.rules !== "object" || !Object.keys(T.rules).length) errs.push("rules fehlt oder leer.");
if (!Array.isArray(T.items)) { errs.push("items muss ein Array sein."); }
const items = Array.isArray(T.items) ? T.items : [];
if (items.length < minItems) errs.push(`Nur ${items.length} Aufgaben, mindestens ${minItems} verlangt.`);

const groups = {};
const seen = new Set();
items.forEach((it, i) => {
  const w = m => errs.push(`items[${i}] (${(it && it.q || "").slice(0, 40)}): ${m}`);
  if (!it || typeof it !== "object") { w("kein Objekt"); return; }
  if (!isStr(it.q)) { w("q fehlt"); return; }
  const n = it.q.split("___").length - 1;
  if (n < 1) w("q enthält keine Lücke ___");
  if (!Array.isArray(it.a) || it.a.length !== n) w(`a muss genau ${n} Einträge haben (einen pro Lücke)`);
  else it.a.forEach((alts, g) => {
    if (!Array.isArray(alts) || !alts.length || !alts.every(isStr)) w(`a[${g}] muss ein nicht leeres Array von Strings sein`);
  });
  if (it.opts !== undefined && it.opts !== null) {
    if (!Array.isArray(it.opts) || it.opts.length !== n) w(`opts muss ${n} Einträge haben (null oder Array pro Lücke)`);
    else it.opts.forEach((o, g) => {
      if (o === null) return;
      if (!Array.isArray(o) || o.length < 2 || !o.every(isStr)) w(`opts[${g}] braucht mindestens 2 Strings`);
      else if (Array.isArray(it.a) && it.a[g] && !o.includes(it.a[g][0])) w(`opts[${g}] enthält die Musterlösung "${it.a[g][0]}" nicht`);
    });
  }
  if (it.ev !== undefined && it.ev !== null) {
    // Belegstellen: pro Lücke eine Liste von Textausschnitten, die genau einmal im Text stehen, ohne Überschneidung
    if (!isStr(it.text)) w("ev braucht einen text");
    else if (!Array.isArray(it.ev) || it.ev.length !== n) w(`ev muss ${n} Einträge haben (Liste pro Lücke)`);
    else {
      const used = [];
      it.ev.forEach((spans, g) => {
        if (!Array.isArray(spans) || !spans.length || !spans.every(isStr)) { w(`ev[${g}] muss eine nicht leere Liste von Strings sein`); return; }
        spans.forEach(s => {
          const at = it.text.indexOf(s);
          if (at < 0) { w(`ev[${g}] "${s}" steht nicht im Text`); return; }
          if (it.text.indexOf(s, at + 1) >= 0) w(`ev[${g}] "${s}" steht mehrfach im Text`);
          if (s.includes("\n")) w(`ev[${g}] darf keinen Zeilenumbruch enthalten`);
          used.forEach(u => { if (at < u.b && at + s.length > u.a) w(`ev[${g}] "${s}" überschneidet sich mit ev[${u.g}]`); });
          used.push({ a: at, b: at + s.length, g });
        });
      });
      // Die richtige Antwort darf nicht (fast) wörtlich im Text stehen: sonst genügt Suchen und Abschreiben
      if (Array.isArray(it.a)) it.a.forEach((alts, g) => {
        const c = alts && alts[0];
        if (isStr(c) && c.trim().split(/\s+/).length >= 4 && it.text.toLowerCase().includes(c.toLowerCase())) w(`a[${g}] "${c}" steht wörtlich im Text (bitte umschreiben)`);
      });
    }
  }
  if (!isStr(it.group)) w("group fehlt");
  if (!isStr(it.tag)) w("tag (1. Tipp) fehlt");
  if (!isStr(it.hint)) w("hint (2. Tipp) fehlt");
  if (!isStr(it.rule) || !T.rules || !T.rules[it.rule]) w(`rule "${it.rule}" fehlt in rules`);
  if (it.text !== undefined && !isStr(it.text)) w("text muss ein String sein");
  if (it.de !== undefined && !isStr(it.de)) w("de muss ein String sein");
  const key = (it.text || "") + "|" + it.q;
  if (seen.has(key)) w("doppelte Aufgabe");
  seen.add(key);
  groups[it.group] = (groups[it.group] || 0) + 1;
});

if (!Array.isArray(T.modes) || !T.modes.length) errs.push("modes fehlt oder leer.");
else {
  const ids = new Set();
  T.modes.forEach((m, i) => {
    if (!m || !/^[a-z_0-9]+$/.test(m.id || "")) errs.push(`modes[${i}].id ungültig`);
    if (ids.has(m.id)) errs.push(`modes[${i}].id doppelt`);
    ids.add(m.id);
    if (!isStr(m.label)) errs.push(`modes[${i}].label fehlt`);
    if (!Number.isInteger(m.pick) || m.pick < 0) errs.push(`modes[${i}].pick muss eine ganze Zahl >= 0 sein`);
    if (m.groups !== undefined && m.groups !== null) {
      if (!Array.isArray(m.groups) || !m.groups.length) errs.push(`modes[${i}].groups muss ein nicht leeres Array sein`);
      else m.groups.forEach(g => { if (!groups[g]) errs.push(`modes[${i}]: Gruppe "${g}" hat keine Aufgaben`); });
    }
  });
}

if (T.pools !== undefined) {
  // Möglichkeiten-Knopf: pro Modus (oder "*") eine Liste aus [Beschriftung, [Wörter]]
  const modeIds = new Set((T.modes || []).map(m => m.id));
  Object.entries(T.pools).forEach(([k, v]) => {
    if (k !== "*" && !modeIds.has(k) && !items.some(i => i.group === k)) errs.push(`pools["${k}"]: weder Modus noch Gruppe`);
    if (v === null) return;
    if (!Array.isArray(v) || !v.length || !v.every(l => Array.isArray(l) && typeof l[0] === "string" && Array.isArray(l[1]) && l[1].length && l[1].every(isStr))) errs.push(`pools["${k}"] muss eine Liste aus [Beschriftung, [Wörter]] sein`);
  });
}

console.log(`${T.id}: ${items.length} Aufgaben, Gruppen: ` + Object.entries(groups).map(([g, c]) => `${g}=${c}`).join(", "));
if (errs.length) { console.error("FEHLER:\n- " + errs.slice(0, 40).join("\n- ")); process.exit(1); }
console.log("OK");
