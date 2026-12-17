#!/usr/bin/env python3
"""Procura violações da regra do n (Eifeler Regel) no conteúdo, confirmando no LOD.lu.
Uso: python3 ferramentas/regra_n.py [arquivo.js ...]   (sem argumentos: todo o conteudo/)
Para cada "palavra-terminada-em-n + palavra que começa com consoante (exceto n, d, t, z, h)",
consulta o LOD: se o LOD dá uma forma da regra do n (nRuleForm) para a palavra, é uma violação provável.
Cache em ferramentas/.cache_regra_n.json."""
import json, os, re, subprocess, sys, urllib.parse, urllib.request
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE = os.path.join(RAIZ, "ferramentas", ".cache_regra_n.json")
cache = json.load(open(CACHE)) if os.path.exists(CACHE) else {}
arqs = sys.argv[1:] or sorted(os.path.join(RAIZ, "conteudo", f) for f in os.listdir(os.path.join(RAIZ, "conteudo")) if f.endswith(".js"))
js = r"""
global.window={}; const out=[];
for (const f of process.argv.slice(1)){ window.MOIEN_CURSO=[]; require(require('path').resolve(f));
 for (const p of window.MOIEN_CURSO) for (const u of p.units){
  const add=t=>out.push([f.split('/').pop(),u.id,t]);
  for (const m of String(u.notes).matchAll(/data-say="([^"]+)"/g)) add(m[1]);
  (u.vocab||[]).forEach(v=>add(v[0])); ((u.dialog||{}).lines||[]).forEach(l=>add(l[1]));
  (u.drills||[]).forEach(d=>add(d.lb.replace('___',d.answer)));
 }}
process.stdout.write(JSON.stringify(out));"""
textos = json.loads(subprocess.check_output(["node", "-e", js, *arqs]))
def nform(w):
    k = w.lower()
    if k in cache: return cache[k]
    res = None
    try:
        r = json.load(urllib.request.urlopen("https://lod.lu/api/lb/search?" + urllib.parse.urlencode({"query": w, "lang": "lb"}), timeout=20))
        for x in r.get("results", [])[:4]:
            if x.get("word_lb", "").lower() == k:
                e = json.load(urllib.request.urlopen("https://lod.lu/api/lb/entry/" + x["id"], timeout=20))["entry"]
                if e.get("nRuleForm"): res = e["nRuleForm"]; break
                res = res or ""
    except Exception: res = None
    cache[k] = res; return res
achados = []
for arq, uid, t in textos:
    for m in re.finditer(r"([A-Za-zÀ-ÿ']+n)\s+([A-Za-zÀ-ÿ])", t):
        w, nx = m.group(1), m.group(2).lower()
        if w.lower().endswith("ng") or nx in "aeiouäëéöüândtzh": continue
        if re.match(r"s\s+d[eu]\b", t[m.start(2):]): continue  # "wann s de": grafia do LOD
        base = w.split("'")[-1]
        f = nform(base)
        if f: achados.append((arq, uid, w, f, t))
json.dump(cache, open(CACHE, "w"), ensure_ascii=False)
for arq, uid, w, f, t in achados: print(f"{arq} {uid}: \"{w}\" → \"{f}\" em: {t}")
print(f"\n{len(achados)} violação(ões) provável(is)")
