"""Escreve números por extenso em luxemburguês, só para a voz sintética (o texto na tela não muda).
Uso: from numeros import falar; falar("Zënter 1340 ...")  ->  "Zënter dräizénghonnertvéierzeg ..."
"""
import re

UN = ["null", "eent", "zwee", "dräi", "véier", "fënnef", "sechs", "siwen", "aacht", "néng",
      "zéng", "eelef", "zwielef", "dräizéng", "véierzéng", "fofzéng", "siechzéng", "siwwenzéng", "uechtzéng", "nonzéng"]
DEZ = {2: "zwanzeg", 3: "drësseg", 4: "véierzeg", 5: "fofzeg", 6: "sechzeg", 7: "siwwenzeg", 8: "achtzeg", 9: "nonzeg"}
PREF = {1: "een", 2: "zwee"}  # forma dentro de palavra composta


def _an(dezena):
    # regra do n: "an" fica antes de vogal e de d, t, z, h, n
    return "an" if dezena[0] in "aeiouäëédtzhn" else "a"


def _ate99(n, composto=False):
    if n < 20:
        return PREF.get(n, UN[n]) if composto and n in PREF else UN[n]
    d, u = divmod(n, 10)
    if not u:
        return DEZ[d]
    return PREF.get(u, UN[u]) + _an(DEZ[d]) + DEZ[d]


def _ate999(n, composto=False):
    c, r = divmod(n, 100)
    if not c:
        return _ate99(r, composto)
    s = ("" if c == 1 else PREF.get(c, UN[c])) + "honnert"
    return s + (_ate99(r) if r else "")


def extenso(n, ano=False):
    if n == 0:
        return "null"
    if ano and 1100 <= n <= 1999:  # 1340 -> dräizénghonnertvéierzeg
        c, r = divmod(n, 100)
        return UN[c] + "honnert" + (_ate99(r) if r else "")
    m, r = divmod(n, 1000)
    if m >= 1000:
        return str(n)
    s = ""
    if m:
        s = ("" if m == 1 else _ate999(m, True)) + "dausend"
    return s + (_ate999(r) if r else "")


def falar(t):
    m = re.match(r"^\s*\d+\s*=\s*(.+)$", t)  # "25 = fënnefanzwanzeg"
    if m:
        return m.group(1)

    def troca(mt):
        bruto = mt.group(0)
        if "," in bruto:
            a, b = bruto.split(",")
            return extenso(int(a.replace(".", ""))) + " Komma " + " ".join(UN[int(x)] for x in b)
        n = int(bruto.replace(".", ""))
        ano = "." not in bruto and len(bruto) == 4
        return extenso(n, ano)

    t = re.sub(r"\bA(\d+)\b", lambda mt: "A " + extenso(int(mt.group(1))), t)  # autoestrada A6
    return re.sub(r"\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+,\d+|\d+", troca, t)


if __name__ == "__main__":
    import sys
    for a in sys.argv[1:]:
        print(a, "->", falar(a))
