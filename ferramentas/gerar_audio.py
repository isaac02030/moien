#!/usr/bin/env python3
"""Gera o áudio que falta com a voz luxemburguesa do Piper e reescreve audio/tts.js.
Uso: python3 ferramentas/gerar_audio.py --modelo CAMINHO/lb_LU-marylux-medium.onnx [--podar]
Precisa de: piper-tts (pip), ffmpeg, node. Áudio em m4a (AAC mono 48 kbps)."""
import argparse, hashlib, json, os, re, subprocess, sys, tempfile, wave
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from numeros import falar  # números por extenso só para a voz
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ap = argparse.ArgumentParser(); ap.add_argument("--modelo", required=True); ap.add_argument("--podar", action="store_true")
args = ap.parse_args()

def chave(t): return re.sub(r"\s+", " ", re.sub(r"\.\.\.|…", " ", t).strip())
def carregar_js(arq, var):
    txt = open(os.path.join(RAIZ, arq), encoding="utf-8").read()
    return json.loads(txt[txt.index("{"):txt.rindex("}") + 1])

textos = json.loads(subprocess.check_output(["node", os.path.join(RAIZ, "ferramentas", "textos.js")]))
lod = carregar_js("audio/manifest.js", "MOIEN_AUDIO")["files"]
exemplos = carregar_js("audio/exemplos.js", "MOIEN_EXAMPLES")
ex_txt = {chave(e["lb"]) for lst in exemplos.values() for e in lst if e.get("lb")}
tts = carregar_js("audio/tts.js", "MOIEN_TTS")
arquivos = dict(tts["files"])
pasta = os.path.join(RAIZ, "audio", "piper")

def para_m4a(wav, destino):
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", wav, "-ac", "1", "-c:a", "aac", "-b:a", "48k", "-movflags", "+faststart", destino], check=True)

# 1) converte WAV antigos para m4a
for k, i in arquivos.items():
    w, m = os.path.join(pasta, i + ".wav"), os.path.join(pasta, i + ".m4a")
    if os.path.exists(w) and not os.path.exists(m): para_m4a(w, m)
    if os.path.exists(m) and os.path.exists(w): os.remove(w)

# 2) sintetiza o que falta
def ident(t): return hashlib.sha1(falar(t).encode()).hexdigest()[:12]
faltam = [t for t in dict.fromkeys(chave(t) for t in textos) if t and t not in lod and t not in ex_txt
          and (t not in arquivos or (falar(t) != t and arquivos[t] != ident(t)))]
print(f"{len(textos)} textos, {len(faltam)} sem áudio", flush=True)
if faltam:
    from piper import PiperVoice
    voz = PiperVoice.load(args.modelo)
    with tempfile.TemporaryDirectory() as tmp:
        for n, t in enumerate(faltam, 1):
            i = ident(t)
            w = os.path.join(tmp, i + ".wav")
            with wave.open(w, "wb") as f: voz.synthesize_wav(falar(t), f)
            para_m4a(w, os.path.join(pasta, i + ".m4a"))
            arquivos[t] = i
            if n % 100 == 0: print(f"  {n}/{len(faltam)}", flush=True)

# 3) poda o que ninguém usa mais
if args.podar:
    usados = {chave(t) for t in textos}
    for k in [k for k in arquivos if k not in usados]:
        p = os.path.join(pasta, arquivos.pop(k) + ".m4a")
        if os.path.exists(p) and arquivos and p not in {os.path.join(pasta, v + ".m4a") for v in arquivos.values()}: os.remove(p)

tts["files"] = dict(sorted(arquivos.items())); tts["ext"] = "m4a"
with open(os.path.join(RAIZ, "audio", "tts.js"), "w", encoding="utf-8") as f:
    f.write("window.MOIEN_TTS = " + json.dumps(tts, ensure_ascii=False, indent=1) + ";\n")
print(f"tts.js: {len(arquivos)} áudios", flush=True)
