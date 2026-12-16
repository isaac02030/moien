import json,sys,urllib.request,urllib.parse
def get(u):
    with urllib.request.urlopen(u,timeout=20) as r: return json.load(r)
for w in sys.argv[1:]:
    ids=[r['id'] for r in get("https://lod.lu/api/lb/search?"+urllib.parse.urlencode({"query":w,"lang":"lb"}))['results'] if r.get('word_lb','').lower()==w.lower()]
    for i in ids:
        e=get("https://lod.lu/api/lb/entry/"+i)['entry']
        t=(e.get('tables') or {}).get('adjDeclension')
        if not t: continue
        b=t.get('basicForms'); d=t['declension']
        s=[f"{i} {b}"]
        for deg,v in d.items():
            sg=v.get('singular',{}); pl=v.get('plural',{})
            def g(x,c): return x.get(c,'') if isinstance(x,dict) else x
            s.append(f"{deg}: M {g(sg.get('masculine',{}),'nominative')}/dat {g(sg.get('masculine',{}),'dative')} F {g(sg.get('feminine',{}),'nominative')}/dat {g(sg.get('feminine',{}),'dative')} N {g(sg.get('neutral',{}),'nominative')}/dat {g(sg.get('neutral',{}),'dative')} PL {json.dumps(pl,ensure_ascii=False)[:80]}")
        print(' | '.join(s)); break
