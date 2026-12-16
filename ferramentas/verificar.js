#!/usr/bin/env node
/* Verifica o conteúdo do curso. Uso: node ferramentas/verificar.js [arquivo.js ...]
   Sem argumentos, verifica todos os arquivos em conteudo/. Sai com código 1 se houver ERRO. */
const fs = require("fs"), path = require("path");
const dir = path.join(__dirname, "..", "conteudo");
const files = process.argv.slice(2).length ? process.argv.slice(2) : fs.readdirSync(dir).filter(f => f.endsWith(".js")).sort().map(f => path.join(dir, f));
global.window = {};
let errors = 0, warns = 0;
const err = m => { errors++; console.log("ERRO  " + m); }, warn = m => { warns++; console.log("aviso " + m); };
for (const f of files){
  try { require(path.resolve(f)); } catch (e){ err(`${f}: não carrega: ${e.message}`); }
}
const nRule = () => {}; // a checagem da regra do n agora é feita com o LOD: python3 ferramentas/regra_n.py
const nRuleHeur = (text, where) => { // regra do n (Eifeler Regel): -n final cai antes de consoante que não seja n, d, t, z, h
  const re = /([A-Za-zÀ-ÿ']+n)\s+([A-Za-zÀ-ÿ])/g; let m;
  while ((m = re.exec(text))){
    const w = m[1], next = m[2].toLowerCase();
    re.lastIndex = m.index + m[1].length;
    if (/ng$/i.test(w) || w.length < 2) continue;
    if (!/[aeiouäëéöüâ]/i.test(next) && !/[ndtzh]/.test(next)) warn(`${where}: regra do n? "${w} ${m[2]}…" em "${text.slice(0, 70)}"`);
  }
};
const ids = new Set(), seen = new Map();
const isStr = x => typeof x === "string" && x.trim().length > 0;
let nUnits = 0, nVocab = 0, nLines = 0, nDrills = 0, nQs = 0;
for (const part of window.MOIEN_CURSO || []){
  if (!/^(A1|A2|B1|B2|C1)$/.test(part.level)) err(`nível inválido: ${part.level}`);
  for (const u of part.units || []){
    nUnits++;
    const where = `${part.level}/${u.id}`;
    if (!isStr(u.id) || ids.has(u.id)) err(`${where}: id vazio ou repetido`); ids.add(u.id);
    for (const k of ["icon","title","notes"]) if (!isStr(u[k])) err(`${where}: falta "${k}"`);
    if (!isStr(u.goal)) warn(`${where}: falta "goal" (o que o aluno consegue fazer)`);
    if (!Array.isArray(u.vocab) || u.vocab.length < 6) err(`${where}: vocab precisa de pelo menos 6 itens`);
    const local = new Set();
    for (const v of u.vocab || []){
      if (!Array.isArray(v) || v.length !== 2 || !isStr(v[0]) || !isStr(v[1])) { err(`${where}: item de vocab inválido ${JSON.stringify(v)}`); continue; }
      nVocab++; nRule(v[0], where);
      if (local.has(v[0])) err(`${where}: "${v[0]}" repetido na mesma unidade`); local.add(v[0]);
      if (seen.has(v[0])) warn(`"${v[0]}" aparece em ${seen.get(v[0])} e ${u.id} (o cartão de revisão é o mesmo)`); else seen.set(v[0], u.id);
      if (/\s{2,}|^\s|\s$/.test(v[0])) err(`${where}: espaços estranhos em "${v[0]}"`);
    }
    if (u.dialog){
      const d = u.dialog;
      if (!isStr(d.title) || !Array.isArray(d.lines) || d.lines.length < 4) err(`${where}: dialog precisa de title e pelo menos 4 lines`);
      for (const l of d.lines || []){
        if (!Array.isArray(l) || l.length !== 3 || typeof l[0] !== "string" || !isStr(l[1]) || !isStr(l[2])) err(`${where}: linha de diálogo inválida ${JSON.stringify(l)}`); else { nLines++; nRule(l[1], where); }
      }
      for (const q of d.questions || []){
        nQs++;
        if (!isStr(q.q) || !Array.isArray(q.options) || q.options.length < 2 || !q.options.includes(q.answer)) err(`${where}: pergunta inválida ${JSON.stringify(q)}`);
      }
    } else warn(`${where}: sem dialog`);
    for (const dr of u.drills || []){
      nDrills++;
      if (!isStr(dr.lb) || (dr.lb.match(/___/g) || []).length !== 1 || !isStr(dr.answer) || !isStr(dr.pt)) err(`${where}: drill inválido ${JSON.stringify(dr)} (lb com exatamente um ___, answer e pt)`);
      if (isStr(dr.lb) && isStr(dr.answer)) nRule(dr.lb.replace("___", dr.answer), where);
      if (isStr(dr.lb) && /\b(w\.e\.g|z\.B|asw)\./.test(dr.lb)) warn(`${where}: abreviação no texto (o áudio lê errado)`);
      if (dr.accept && !Array.isArray(dr.accept)) err(`${where}: drill.accept deve ser lista`);
    }
    if (!u.drills || u.drills.length < 4) warn(`${where}: menos de 4 drills`);
    const html = u.notes || "";
    if ((html.match(/<(\w+)/g) || []).length && /<script/i.test(html)) err(`${where}: notes não pode ter <script>`);
  }
}
console.log(`\n${nUnits} unidades · ${nVocab} itens de vocabulário · ${nLines} falas de diálogo · ${nQs} perguntas · ${nDrills} drills`);
console.log(`${errors} erro(s), ${warns} aviso(s)`);
process.exit(errors ? 1 : 0);
