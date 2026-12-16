#!/usr/bin/env python3
"""Consulta o LOD.lu (dicionário oficial do luxemburguês).
Uso: python3 ferramentas/lod.py PALAVRA [PALAVRA ...]
Mostra: lema, classe/gênero, plural/formas, regra do n, tradução PT, níveis do livro do INL e se há áudio nativo."""
import json, sys, urllib.request, urllib.parse

def get(url):
    with urllib.request.urlopen(url, timeout=20) as r:
        return json.load(r)

def pt_of(e):
    out = []
    for ms in e.get("microStructures", []):
        for gu in ms.get("grammaticalUnits", []):
            for m in gu.get("meanings", []):
                parts = m.get("targetLanguages", {}).get("pt", {}).get("parts", [])
                t = ", ".join(p["content"] for p in parts if p.get("type") == "translation")
                if t: out.append(t)
    return out

def forms(e):
    f = []
    for ms in e.get("microStructures", []):
        for gu in ms.get("grammaticalUnits", []):
            for m in gu.get("meanings", []):
                for x in (m.get("inflection") or {}).get("forms", []):
                    if x.get("content") and x["content"] not in f: f.append(x["content"])
    return f

for w in sys.argv[1:]:
    try:
        res = get("https://lod.lu/api/lb/search?" + urllib.parse.urlencode({"query": w, "lang": "lb"})).get("results", [])
    except Exception as ex:
        print(f"{w}: erro {ex}"); continue
    exact = [r for r in res if r.get("word_lb", "").lower() == w.lower()] or res[:2]
    if not exact:
        print(f"{w}: NÃO ENCONTRADO no LOD"); continue
    for r in exact[:3]:
        e = get("https://lod.lu/api/lb/entry/" + r["id"])["entry"]
        niveis = [c["label"].split("–")[-1].strip() for c in e.get("categories", []) if "Schwätzt" in c.get("label", "")]
        print(f"{e['lemma']} [{e.get('partOfSpeechLabel')}] id={e['lod_id']}"
              + (f" | regra do n: {e['nRuleForm']}" if e.get("nRuleForm") else "")
              + (f" | formas: {e.get('audioString') or ', '.join(forms(e))}")
              + f" | PT: {' / '.join(pt_of(e))[:200]}"
              + (f" | INL: {', '.join(niveis)}" if niveis else "")
              + (" | áudio nativo: sim" if e.get("audioFiles") else ""))
