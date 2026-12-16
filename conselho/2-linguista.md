# Conselho Moien: relatório do Linguista (revisor nativo de luxemburguês)

**Escopo lido:** todo o conteúdo em luxemburguês de `index.html` (`COURSE`, l. 303–557; `PRON`, l. 549–561; Guia, l. 1140–1240; frases de teste de voz), os 277 exemplos de `audio/exemplos.js`, as 113 entradas de `audio/manifest.js` e as 285 de `audio/tts.js`. Fiz um script que cruza cada texto falável do app com a cadeia de áudio (manifest LOD → exemplos LOD → Piper).
**Fontes de checagem:** LOD.lu (via os próprios exemplos/glosas que o app baixou), Wiktionary (paradigmas de *kënnen*, *mussen*, *goen*, *opstoen*) e regras da ortografia de 2019 (ZLS).

> Visão geral: o luxemburguês do app é **surpreendentemente bom**. A regra do n está aplicada certo em quase 100% das frases (*Ech heesche Marc* / *Ech heeschen Ana*, *Ech hu keng Zäit* / *Ech hunn Honger*, *Mir haten e schéine Weekend*, *Ech plënneren nächste Mount*). Os artigos, os gêneros, as formas de dativo e a ortografia (ë/é/ä) estão corretos. Os erros que achei são poucos, mas alguns ensinam a forma errada numa unidade de gramática. Isso é o que mais pesa.

---

## 1. Tabela de erros

Gravidade: **alta** = ensina forma ou significado errado · **média** = engana, confunde ou o exercício avalia errado · **baixa** = imprecisão, nuance ou estilo.

| # | Onde | Texto atual | Correção | Explicação | Grav. |
|---|---|---|---|---|---|
| 1 | index.html:425 (nota b1-3) e :427 (vocab) | "Na 2ª pessoa: **Kéins du ...?**" / `["Kéins du mer hëllefen?", ...]` | **Kéints du mer hëllefen?** | O condicional de *kënnen* é *kéint, kéints, kéint, kéinten, kéint, kéinten*. A b2-5 (l. 484) já usa *Kéints*, então o app ensina as duas formas. Como o exercício "Escreva" exige a frase exata, ele **recusa a forma certa** na b1-3. Também há 2 áudios Piper, um para cada forma. | **alta** |
| 2 | index.html:461 (b1-10, Imperfekt) | "**mussen** → ech **misst**" | **ech musst** (Imperfekt). *misst* é o conjuntivo II/condicional ("eu teria de") | A lista se apresenta como pretérito, mas mistura o modo. Na fala, o passado de *mussen* costuma ser o Perfekt com duplo infinitivo: *Ech hu missen schaffen*. Vale ensinar isso também. | **alta** |
| 3 | index.html:484 (vocab b2-5) | "Wann ech dat gewosst hätt, wier ech komm." = "Se eu **soubesse** disso, teria vindo." | "Se eu **tivesse sabido** disso, teria vindo." | A unidade ensina justamente a hipótese no passado (hätt + particípio). A tradução usa o tempo do presente hipotético. | **alta** |
| 4 | index.html:316 (a1-2) | "Para cidades **e para o país** usa-se **zu**" | "Para cidades **e para Luxemburgo** usa-se *zu* (*zu Lëtzebuerg, zu Esch*). Para outros países usa-se *an/a* (*a Brasilien, a Portugal, an Däitschland*); com países femininos, *an der* (*an der Belsch, an der Schwäiz*)." | Do jeito que está, o aluno vai produzir \*"Ech wunnen zu Brasilien". | média |
| 5 | index.html:454 (b1-9) | *sech **Suergen** maachen* | *sech **Suerge** maachen* | Regra do n: o -n cai antes de *m*. O próprio vocabulário da unidade escreve certo: *Ech maache mer Suergen* (o n fica no fim da frase). | média |
| 6 | audio/exemplos.js: l. 21, 38, 62, 67, 113, 118, 130, 135, 164, 198, 222, 244, 353, 358, 375, 387, 392, 449, 454, 473, 643, 660, 740, 752, 774, 810, 853, 911, 1054, 1143, 1148, 1165, 1177, 1182, 1211, 1223, 1252, 1269, 1274, 1344 (~40 itens) | ex.: "Mir gesinn eis en Donneschdeg mir gesinn eis nächsten Donneschdeg." / "**EGS** mäi Papp huet sech gréng a giel geiergert mäi Papp huet sech ganz vill geiergert." | Separar exemplo e paráfrase: "Mir gesinn eis en Donneschdeg (= nächsten Donneschdeg)." Tirar o marcador "EGS" e marcar como *expressão idiomática*. | O scraping do LOD juntou o exemplo com a glosa explicativa, sem pontuação, e deixou vazar o marcador interno "EGS" (expressão fixa). O aluno lê duas frases emendadas que parecem uma só frase agramatical. **O áudio cobre só a primeira parte**: a l. 21 tem 1,6 s para um texto de 11 palavras. | média |
| 7 | audio/exemplos.js:789, 794 | glosa PT de *d'Meedchen* = "**rapariga**" | "menina, moça" | As glosas do LOD são em português europeu. No Brasil, "rapariga" é pejorativo (= prostituta em várias regiões). Outras glosas PT-PT, só estranhas: "casa de banho" (l. 462), "cinzento", "castanho", "bolso, algibeira", "a direito", "andar". | média |
| 8 | Lógica do exercício "Monte a frase" (index.html:973–995, 1020) | Só aceita a ordem exata da frase-modelo. As peças mantêm maiúscula e pontuação ("Muer", "net.") | Aceitar ordens V2 alternativas válidas (*Muer schaffen ech net* = *Ech schaffen muer net*). Tirar a maiúscula e o ponto das peças. | Hoje a maiúscula e o ponto final entregam a 1ª e a última peça. O aluno acerta sem pensar na V2, justamente o ponto gramatical que o exercício deveria treinar. | média |
| 9 | index.html:319 (a1-3) | "Antes de substantivo usa-se o artigo: **en** (masc./neutro) e **eng** (fem.)" | Distinguir: artigo *en/eng* ("um" sem ênfase) e numeral **een/eng** ("um, e não dois": *een Hond, eng Kaz*) | Hoje o texto dá a entender que o número 1 antes de substantivo é *en*. | baixa |
| 10 | index.html:324 (a1-4) | formas tônicas "**dee**, déi e dat" | **deen** (masc.), *déi* (fem./pl.), *dat* (neutro). *dee* é só a forma reduzida pela regra do n | Como está, a forma de base fica errada. | baixa |
| 11 | index.html:385/391 (a2-6) | "Ech stinn **all Moien** ..." = "Eu me levanto **todo dia** ..." | "... **toda manhã** ..." | *all Moien* = toda manhã; *all Dag* = todo dia. | baixa |
| 12 | index.html:376 (a2-4) | "sinn acompanha verbos de movimento ou mudança de estado: ... bleiwen" | "... movimento, mudança de estado **e também *sinn* e *bleiwen***" | *bleiwen* não é movimento nem mudança de estado. A regra fica incoerente com o exemplo. | baixa |
| 13 | index.html:376 vs :389 | *gaang* (a2-4) e *gaangen* (a2-6) | Avisar que as duas formas existem e escolher uma como padrão no curso | As duas são corretas (Wiktionary/LOD), mas sem aviso parece erro de digitação. | baixa |
| 14 | index.html:460 (b1-10) | "**ginn** (haver) → et gouf" | "*ginn* (dar / tornar-se); a expressão *et gëtt* = 'há' → *et gouf* = 'havia'" | *ginn* não significa "haver". | baixa |
| 15 | index.html:430 (b1-4) | "**awer** (mas) e oder não mudam a ordem" | Ensinar primeiro **mee** (o "mas" coordenativo mais frequente). *awer* também aparece no meio da frase (*Ech hunn awer keng Zäit*) | *mee* nem aparece no curso, e o próprio LOD usa *mee* nos exemplos. **verificar** com nativo a nuance de *awer* no início da oração. | baixa |
| 16 | index.html:445 (b1-7) | dativo "depois de mat, vun, bei, **an, op**" | "*an, op* pedem dativo só para lugar (onde?); para direção, acusativo" | Já explicado na a2-2, mas aqui está generalizado. | baixa |
| 17 | index.html:451 (vocab b1-8) | "Dat ass am beschten." = "Isso é o melhor." | "Assim é melhor / É o melhor a fazer" | *am beschten* é adverbial. "É o melhor (produto)" seria *Dat ass dat Bescht*. | baixa |
| 18 | index.html:534 (c1-7) | "**Op dem** Bild gesinn ech ..." | "**Um** Bild gesinn ech ..." | A contração *op dem → um* é a norma falada, e o Sproochentest é oral. | baixa |
| 19 | index.html:307 (a1-1) | "ë ... como o 'e' final de 'leite' **no português de Portugal**" | Para brasileiro: "como o 'e' átono de *de* em 'gente de casa', um 'â' curto e neutro (schwa)" | A referência ao PT-PT não ajuda um brasileiro. Além disso, o *ë* também é tônico (*Lëtzebuerg*, *Mëtteg*), não só "fraco". | baixa |
| 20 | exemplos.js:431, 849–863, 264–274/953–963, Moien | glosas *d'Bomi* = "velha, velhota"; *d'Rechnung* = "cálculo"; *d'Täsch* = "bolso"; *Moien* = "manhã" | Filtrar exemplos para o **mesmo sentido** ensinado na lição (avó, conta/fatura, bolsa, cumprimento) | Os exemplos usam outra acepção da palavra e isso confunde o A1. | baixa |
| 21 | exemplos.js (d'Kand, l. ~770; datt; Prisong) | "Dee Knaschtert huet senger Sekretärin e Kand gemaach!" etc. | Curar os exemplos e escolher frases do cotidiano | Registro vulgar ou temas pesados num A1. | baixa |
| 22 | index.html:1015 (verificação do "Escreva") | Sem acentos conta como **acerto** ("Atenção aos acentos") | Contar como "quase", sem XP cheio, e destacar a letra | *e/é/ë* e *a/ä* são fonemas diferentes (*Mëtteg*, *méi*, *Täsch*). Aceitar *Metteg* reforça o erro. | baixa |
| 23 | Ausência | *Wann ech gelift* é o único "por favor" | Acrescentar *wann Dir gelift* (formal) e a abreviação escrita *w.e.g.* | O curso insiste no *Dir*, mas nunca mostra o "por favor" formal. | baixa |
| V1 | index.html:402 | *Ech **sinn** ... opgestan* | provavelmente correto | O Wiktionary lista *hunn* como auxiliar de *opstoen*, mas o uso padrão que conheço é *sinn* (como no alemão *ist aufgestanden*). **verificar no LOD.** | verificar |
| V2 | index.html:470 | *de Buergbrennen* | provavelmente correto | Gênero masculino plausível (*um Buergbrennen*), mas não confirmei no LOD. **verificar.** | verificar |
| V3 | audio/piper (285 frases) | Pronúncia de empréstimos e números (*Rendez-vous, Supermarché, Infirmière, d'accord, Chargen, Loyer, Formulaire, Coiffeur, Trottoir; 200.000, 1984, 2018, 170*) | Ouvir uma por uma | Vozes Piper costumam errar empréstimos franceses e números. Não consegui ouvir os arquivos. **verificar de ouvido.** | verificar |

**O que conferi e está correto** (para ninguém "corrigir" à toa): conjugação de *sinn/hunn/kënnen/géif/wunnen/heeschen*; artigos de dativo *dem/der/den*; *mam*; adjetivos *e klengen Hond / eng kleng Kaz / e klengt Kand*; *hallwer véier* = 3h30; *e Méindeg* = na segunda; *Wou kommt Dir hier?*; *Schlofzëmmer* (neutro) e *Schlofkummer* (feminino), ambos válidos; dados culturais (23/6, Schueberfouer 1340, lei de 1984, comissário 2018, transporte gratuito desde 2020, Sproochentest A2 fala / B1 compreensão).

---

## 2. Áudio

**Como funciona** (`index.html:646–690`): a função `speak(texto)` procura **a string exata** primeiro em `MOIEN_AUDIO.files` (LOD, humano), depois na frase exata dos exemplos LOD, depois em `MOIEN_TTS.files` (Piper). Se nada bater, cai na voz do navegador (lb, senão **alemã**).

**Cobertura medida:** 398 textos falados, com 0 sem áudio.
- **113 com voz humana (LOD):** só palavras soltas (números, cores, dias, substantivos).
- **285 com voz sintética (Piper, 22 kHz, voz única, provavelmente *lb_LU-marylux*):** todas as frases, diálogos, leituras e a tabela de regra do n.
- Os 277 exemplos do LOD são humanos, mas só aparecem na tela da unidade.

**Problemas:**
1. **Nenhuma frase do curso é falada por humano.** A prosódia de pergunta, a regra do n "audível" e a ligação entre palavras só existem na voz sintética. Para chegar a B1/B2 de compreensão (exigência do Sproochentest), isso é o maior buraco.
2. **Associação frágil por string exata:** qualquer vírgula alterada no texto desliga o áudio em silêncio. A frase cai então na voz **alemã** do navegador, que lê *ech/wéi/ë* com fonética alemã e ensina pronúncia errada. Prefiro silêncio com aviso a uma voz alemã.
3. **Texto e áudio não batem** nos ~40 exemplos emendados (item 6 da tabela).
4. **Palavras com artigo** (*d'Mamm*, *de Kaffi*): o LOD grava só o lema. Logo, *d'Mamm* toca "Mamm", enquanto *de Papp* (Piper) toca com artigo. É inconsistente, mas aceitável. O ideal é o aluno ouvir sempre o artigo junto.
5. **Velocidade padrão 0,85×** aplicada também às gravações humanas: o aluno se acostuma com uma fala mais lenta que a real. Sugiro 1,0× por padrão e a tartaruga (0,55×) como opção.
6. A homonímia *Moien* (oi / manhã) e *rosen* (zangado / enfurecer-se) usa o mesmo áudio. A pronúncia é igual, então não é problema de som, só de glosa.

**Quando usar cada voz:**
- **LOD (humano)** para toda palavra isolada e para os exemplos, com tradução própria por frase. Hoje a glosa mostrada é só da palavra.
- **Piper** apenas como reserva, com selo visível "voz sintética".
- **Gravações humanas novas** (um nativo, 1–2 h de estúdio caseiro) para os 6 diálogos, as 3 leituras e as frases do Sproochentest. São ~80 frases que trazem o maior ganho.
- Marcar na interface 🎙️ nativo vs 🤖 sintético.

---

## 3. Cobertura linguística: o que falta para A1→C1 de verdade

**Pronúncia (Guia, `PRON`):** faltam *g* (fricativo entre vogais e no fim: *Dag*, *Wagen*; o *-eg* já está), *r* uvular / vocalizado (*Wieder*, *Bréif*), os ditongos **ei** [ɑɪ] (*Freideg*) e **au** [ɑʊ] (*Auer*, *Haus*), vogais longas por letra dobrada (*aa, ee, ii, oo, uu*: *Waasser*, *Strooss*), *ü/ö/u* em empréstimos e o acento tônico francês (*Büro*, *Garage*). Falta também algum exercício de **discriminação auditiva** (pares mínimos: *Mann/Mond*, *wéi/wei*, *Bréif/Brief*).

**Gramática ausente ou superficial:**
- **Pronomes pessoais no acusativo** (*mech, dech, hien, se/si, et/'t, eis, iech/Iech, se*) e as **formas átonas da fala** (*'t*, *en*, *se*), além do *du → de* depois do verbo: *Wéi heescht **de**?*, *Hues **de** Zäit?*, *Kanns **de**?* O app só ensina *du*, e os próprios exemplos do LOD usam *Kënns de*, *Wëlls de*, *Gees de*. **Sem isso o aluno não entende nativos.** É o item mais importante desta lista.
- **Negação *keen/keng/kee*** (só aparece de passagem).
- **Formação do particípio** (*ge-...-t/-en*; verbos em *-éieren* sem *ge-*: *studéiert*); **duplo infinitivo** (*Ech hu missen schaffen*); modal em subordinada.
- **Imperativo** (*Komm!*, *Kommt!*, *Maach!*).
- **Futuro** com *wäerten* e com o presente.
- **Possessivos declinados** (*menger Mamm, mengem Papp*) e o possessivo com dativo (*dem Marc säin Auto*, *der Ana hiren Hond*), muito luxemburguês.
- **Plural** (padrões *-en, -er, umlaut*) e **diminutivos** (*-chen / -elchen*: *Meedchen, Kichelcher, Bréidercher*).
- **Contrações** *am, um, vum, bei de(m), an d'*.
- **ze / fir ... ze + infinitivo**; ***wann* × *wéi* × *wéini***; **números** 11–19, dezenas, preços (*Euro, Cent*), datas e horas com *Véierel* (*Véierel op/vir*).
- A regra do n merece uma unidade cedo (A1), com exercício próprio. Hoje ela só vira unidade no C1.

**Expressões do dia a dia que faltam:** *Gären* / *Gären geschitt* (de nada, a mais usada!), *Entschëllegt*, *Bis herno*, *Bis geschwënn*, *E schéinen Dag nach!*, *Schéine Weekend!*, *Merci, gläichfalls*, *Ass gutt*, *Wéi gesot*, *Jo, gär*, *Kee Stress*, *Et ass mer egal*, ao telefone *Jo, Moien, hei ass ...*, e os cumprimentos de festas (*Schéi Chrëschtdeeg*, *E gudde Rutsch*).

**Multilinguismo real:** falta uma unidade que mostre a **troca de código FR/DE no cotidiano**:
- *Merci*, *Pardon*, *Äddi*, *Bonjour* na loja;
- formulários em francês na Gemeng;
- *Rendez-vous*, *Facture*;
- *Ech schwätzen och Franséisch*;
- como pedir *"Kënne mir op Lëtzebuergesch schwätzen?"* quando o interlocutor muda para o francês. Isso acontece muito com lusófonos e é decisivo para praticar.

---

## 4. Meu ponto de vista (em primeira pessoa)

O que mais me preocupa não é a quantidade de erros, porque é baixa e o autor claramente entende a regra do n melhor que muito livro. O que me preocupa é que **o aluno vai aprender a ler um luxemburguês de dicionário e não vai entender o luxemburguês falado.** Todas as frases são sintéticas, o *du* nunca vira *de*, *'t* e *se* não aparecem, e a fala padrão roda a 0,85×. O Isaac pode completar o C1 do app e travar na primeira conversa num café de Esch. Para "aprender rápido de verdade", eu trocaria metade do esforço em telas bonitas por **áudio humano de frases inteiras e exercícios de escuta com fala natural** (RTL, podcasts, diálogos gravados por nativo).

Também insisto que **conteúdo errado numa unidade de gramática é pior que conteúdo ausente.** *Kéins* e *ech misst* como Imperfekt precisam ser corrigidos antes de qualquer feature nova, porque o exercício de escrita **pune a forma certa**. O mesmo vale para os exemplos do LOD emendados: alguém achou ótimo puxar 277 frases nativas, e a ideia é ótima, mas sem curadoria elas viram ruído ("EGS ...", "rapariga", frases de C1 numa lição de cores).

Prevejo atritos com os colegas:
- O **pedagogo** provavelmente vai querer *mais* exercícios gamificados e *menos* explicação. Eu vou defender que a regra do n e o V2 precisam de explicação explícita em português, porque um brasileiro não tem intuição germânica para isso.
- O **coach de motivação** vai querer aceitar respostas "quase certas" para não frustrar. Eu discordo em parte: aceitar *Metteg* por *Mëtteg* ou uma ordem errada de palavras cria fossilização. Prefiro "quase certo, olha aqui", sem perda de vida, mas sem dar como acerto.
- O **designer** pode querer esconder a distinção 🎙️ nativo / 🤖 sintético para a interface ficar "limpa". Para mim essa etiqueta é informação pedagógica, não poluição.
- O **engenheiro de QA** vai, com razão, pedir que o vínculo texto→áudio deixe de ser por string exata (IDs estáveis). Concordo totalmente, e peço que o fallback para voz **alemã** seja removido.

Por fim, um conselho ao próprio Isaac: o app cobre bem o **esqueleto** do A1–B1, mas o salto para B2/C1 em luxemburguês só vem de **input real** (RTL Radio, *Mam Lëtzebuergesch op Rees*, conversa com nativos) e de **produção oral corrigida** por gente. Trate o app como o treino diário de vocabulário e gramática, não como o curso inteiro.

---

### Contagem
- **Alta:** 3 (itens 1, 2, 3)
- **Média:** 5 (itens 4, 5, 6, 7, 8)
- **Baixa:** 15 (itens 9–23)
- **Verificar:** 3 (V1–V3)

Fontes: [Wiktionary – kënnen](https://en.wiktionary.org/wiki/k%C3%ABnnen), [Wiktionary – mussen](https://en.wiktionary.org/wiki/mussen), [Wiktionary – goen](https://en.wiktionary.org/wiki/goen), [Wiktionary – opstoen](https://en.wiktionary.org/wiki/opstoen), [LOD.lu](https://lod.lu).
