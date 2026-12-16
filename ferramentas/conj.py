import json,sys,urllib.request,urllib.parse
def get(u):
    with urllib.request.urlopen(u,timeout=20) as r: return json.load(r)
for w in sys.argv[1:]:
    ids=[w] if w.isupper() else [r['id'] for r in get("https://lod.lu/api/lb/search?"+urllib.parse.urlencode({"query":w,"lang":"lb"}))['results'] if r.get('word_lb','').lower()==w.lower()][:2]
    for i in ids:
        e=get("https://lod.lu/api/lb/entry/"+i)['entry']
        t=(e.get('tables') or {}).get('verbConjugation')
        if not t: print(i,'sem tabela', list((e.get('tables') or {}).keys())); 
        if not t:
            tb=e.get('tables') or {}
            if tb: print(json.dumps(tb,ensure_ascii=False)[:600])
            continue
        ind=t.get('indicative',{})
        out=[f"{i} aux={t.get('auxiliaryVerb')} pp={t.get('pastParticiple')}"]
        for k in ('present','pastSimple'):
            if k in ind: out.append(k+': '+' '.join(ind[k].values()))
        for k,v in t.items():
            if k.startswith('cond') or k=='subjunctive' or k=='conditional':
                out.append(k+': '+json.dumps(v,ensure_ascii=False)[:300])
        print(' | '.join(out))
