#!/usr/bin/env node
/* Lista (JSON) todos os textos em luxemburguês que precisam de áudio: conteudo/*.js e index.html. */
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
global.window = {};
for (const f of fs.readdirSync(path.join(root, "conteudo")).filter(f => f.endsWith(".js")).sort()) require(path.join(root, "conteudo", f));
const out = new Set();
const add = t => { if (typeof t === "string" && t.trim()) out.add(t); };
const says = html => { for (const m of String(html).matchAll(/data-say="([^"]+)"/g)) add(m[1].replace(/&quot;/g, '"').replace(/&amp;/g, "&")); };
for (const part of window.MOIEN_CURSO || []) for (const u of part.units || []){
  says(u.notes);
  (u.vocab || []).forEach(v => add(v[0]));
  ((u.dialog || {}).lines || []).forEach(l => add(l[1]));
  (u.drills || []).forEach(d => { add(d.lb.replace("___", d.answer)); });
}
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
says(html);
const pron = html.match(/const PRON = \[([\s\S]*?)\];/);
if (pron) for (const m of pron[1].matchAll(/\["[^"]*","[^"]*","([^"]+)"\]/g)) add(m[1]);
process.stdout.write(JSON.stringify([...out]));
