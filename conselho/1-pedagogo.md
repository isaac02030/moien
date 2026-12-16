# Conselho Moien: parecer do Pedagogo (aquisição de segunda língua)

> Papel: cientista da aquisição de segunda língua (SLA). Minha visão: **método é tudo**. Um app bonito com método fraco treina o usuário a usar o app, não a língua.
> Base: leitura completa de `index.html` (1.355 linhas), `audio/exemplos.js`, `audio/manifest.js`, `audio/tts.js`, `sw.js`, `pwa.js`, mais contagem automática do conteúdo (script Node sobre o array `COURSE`).

---

## 1. Raio-X do currículo: o que existe de verdade

### 1.1 Estrutura

| Nível | Unidades | Itens de vocabulário/frase | Comentário |
|---|---|---|---|
| A1 | 10 | 101 | O nível mais completo. Saudações, números, família, café, artigos, sinn/hunn, cores, comida + 1 diálogo. |
| A2 | 10 | 83 | Dias/horas, cidade, casa, Perfekt, compras, modais, separáveis, corpo, transporte + 1 leitura. |
| B1 | 10 | 73 | Trabalho, saúde, condicional, conectores, clima, dativo, adjetivos, sentimentos, Imperfekt + 1 diálogo. |
| B2 | 9 | 63 | Opinião, cultura, passiva, relativas, conjuntivo II, moradia, cartas formais, política + 1 leitura. |
| C1 | 9 | 63 | Discurso indireto, expressões, cidadania, regra do n, registro formal, empréstimos, Sproochentest, partículas + 1 leitura. |
| **Total** | **48** | **383** (≈359 únicos; 24 itens duplicados entre unidades) | ≈ **474 formas de palavra distintas** no curso inteiro. |

- 188 itens são frases (3+ palavras) e 195 são palavras/expressões curtas.
- Áudio: 113 itens com gravação nativa do LOD.lu, 285 com voz sintética Piper, e 277 frases-exemplo do LOD (375 arquivos `.m4a`). **Todos os 383 itens têm algum áudio**, o que é um ponto forte raro em apps de luxemburguês.
- Cada unidade tem uma "nota" de gramática/pronúncia em português (2–4 parágrafos) e uma lista de vocabulário.

### 1.2 Tipos de exercício (função `buildLesson`)

Só existem **5 tipos**, todos aplicados sobre a lista de vocabulário da unidade:

1. `lb2pt`: ler luxemburguês e escolher a tradução (múltipla escolha).
2. `pt2lb`: ler português e escolher o luxemburguês (múltipla escolha).
3. `listen`: ouvir e escolher o que ouviu (múltipla escolha, com botão "devagar").
4. `type`: escrever em luxemburguês a partir do português (só para itens de até 5 palavras).
5. `order`: montar a frase com blocos de palavras.

Uma lição = **no máximo 10 itens** sorteados da unidade, 5 vidas, e a unidade é marcada como **concluída depois de uma única lição**. Se a unidade tem 12 itens, 2 podem nunca ser praticados antes de o app dizer "concluída".

### 1.3 Revisão espaçada (SRS)

- Existe, o que é bom: um SM-2 simplificado (`schedule()`), com 4 botões (De novo / Difícil / Bom / Fácil), até 20 cartões por sessão.
- Mas o cartão é **só reconhecimento**: frente em luxemburguês (com áudio), verso em português, autoavaliação. **Não há recuperação produtiva** (português para luxemburguês), nem escrita, nem escuta sem texto.
- Todos os itens da unidade entram de uma vez no SRS ao fim da lição, sem limite de cartões novos por dia.
- Itens duplicados entre unidades viram cartões duplicados.

### 1.4 O que existe fora da trilha

- Guia: tabela de pronúncia (16 grafemas), resumo da regra do n, gravador "ouça, grave e compare" (grava e toca de volta, **sem nenhuma avaliação**), links para LOD, Forvo, RTL, INL, ZLS e Spellchecker.
- Gamificação: XP, sequência de dias, meta diária, confete.

### 1.5 Quanto isso vale em horas e em nível real

- Estimativa honesta: 48 lições × ~5 min ≈ **4 a 6 horas de conteúdo praticável**, mais as revisões.
- Referência: o FSI estima cerca de 900 horas de aula para um falante de inglês chegar a nível profissional em alemão, e o luxemburguês tem dificuldade parecida. Mesmo com o atalho do português e do francês, A2 exige em torno de 180–200 horas e B1 algo como 350–400 horas de estudo guiado (estimativas de carga horária usadas por cursos CEFR).
- Vocabulário: estudos que ligam tamanho de vocabulário ao CEFR (Milton e Alexiou, 2009) apontam algo como **~1.000 palavras para A2, ~2.000 para B1, ~4.000 para B2 e 6.000+ para C1**. Nation (2006) mostra que entender fala corrente com conforto exige 6.000–7.000 famílias de palavras.
- **Conclusão:** o Moien cobre, em quantidade, **mais ou menos um A1 bem-feito**. Os rótulos B1, B2 e C1 são mapas de tópicos gramaticais, não níveis. Chamar a unidade "Expressões naturais" (8 itens) de C1 cria uma falsa sensação de progresso, e isso é pedagogicamente perigoso.

---

## 2. O que a ciência diz sobre aprender rápido (e o que isso implica aqui)

| Princípio | O que a pesquisa mostra | Como o Moien está |
|---|---|---|
| **Prática de recuperação (testing effect)** | Recuperar da memória fixa mais do que reler (Roediger e Karpicke, 2006). A recuperação **produtiva** (L1→L2) gera mais conhecimento produtivo do que a receptiva. | Lições têm alguma recuperação; **o SRS é só receptivo** (LB→PT com autoavaliação). |
| **Repetição espaçada moderna** | O FSRS tem log loss menor que o SM-2 em ~99% das coleções do benchmark aberto, com ~350 milhões de revisões. Existe implementação JS pronta (`ts-fsrs`). | SM-2 caseiro, sem limite de cartões novos e com duplicatas. |
| **Input compreensível (Krashen) / i+1** | Aquisição vem de muito input entendido (~95–98% das palavras conhecidas). | Há pouquíssimo input contínuo: 2 diálogos e 3 leituras de 4–6 frases cada. As 277 frases do LOD aparecem **sem tradução da frase** (257 de 277 mostram só a tradução da palavra-chave), então não são compreensíveis para um iniciante. |
| **Output forçado (Swain)** | Produzir faz o aprendiz notar lacunas. | Produção mínima: digitar frases de até 5 palavras e montar blocos. Não há fala avaliada nem escrita livre. |
| **Shadowing** | Revisões indicam ganho em fluência, prosódia, inteligibilidade e escuta "bottom-up". | Existe "ouvir, gravar, comparar" no Guia, escondido e com frase aleatória do curso. Não é um exercício da trilha. |
| **Interleaving** | Misturar tópicos (ex.: tempos verbais) melhora a gramática em L2 (Pan et al., 2019 e 2024). | Lições 100% em bloco por unidade. A gramática nunca volta misturada. |
| **Listas de frequência** | As ~1.000 palavras mais frequentes cobrem a maior parte da fala do dia a dia. | O vocabulário é temático (cores, festas, política), não por frequência. Faltam palavras-função essenciais (*dat, hei, do, elo, nach, schonn, ëmmer, eppes, näischt, well, wann, mee, och, ganz, vill, wéineg*...). |
| **Sentence mining** | Aprender palavras em frases reais (i+1) acelera vocabulário e gramática juntos. | O LOD tem dezenas de milhares de frases-exemplo com áudio nativo, em **dados abertos**. O app usa 277. |

---

## 3. Avaliação honesta

### 3.1 O que está BOM

1. **Áudio em 100% dos itens, e boa parte nativo (LOD).** Para luxemburguês, isso é ouro: a maioria dos apps não tem nem TTS decente.
2. **Explicações em português, com a ponte certa**: regra do n desde o A1, `Dir`/`du`, `hatt` para mulheres, empréstimos franceses, comunidade portuguesa. O conteúdo das notas é, em geral, correto e bem escolhido.
3. **Itens em frase, não só palavras soltas** (49% são frases). Isso é muito melhor do que listas de palavras.
4. **Já existe um SRS e um gravador.** A arquitetura certa está esboçada; falta aprofundar.
5. **Foco temático relevante para a vida em Luxemburgo**: médico, Gemeng, aluguel, Sproochentest, transporte gratuito.
6. **Chunks prontos** (*Ech hätt gär..., Wann ech gelift, Kënnt Dir dat widderhuelen?*): é o caminho certo para falar cedo.

### 3.2 O que está FRACO

1. **O app ensina "sobre" a língua mais do que faz usar.** A gramática fica nas notas e **nunca é exercitada**: não há exercício de conjugação, de V2, de verbo no fim com `well`/`datt`, de artigo ou dativo, de regra do n. O aluno lê a tabela de `wunnen` e depois só faz múltipla escolha de vocabulário.
2. **Múltipla escolha demais.** Três dos cinco tipos são de reconhecimento. Os distratores muitas vezes são triviais (uma frase longa entre palavras soltas pode ser adivinhada pelo formato).
3. **"Concluída" com uma lição de 10 itens.** Não há critério de domínio. O cadeado abre cedo demais e a revisão não alimenta o avanço.
4. **SRS só de reconhecimento e autoavaliado.** O aluno aperta "Bom" sem ter de produzir nada.
5. **Pouquíssima escuta contínua.** A prova real (Sproochentest) exige **B1 de compreensão oral**: diálogos e falas naturais, não palavras isoladas.
6. **Exemplos do LOD com problemas**: sem tradução da frase, e **18 entradas com prefixo "EGS"** que são expressões idiomáticas coladas à explicação sem separador (ex.: *"EGS hei kritt ee gutt Qualitéit fir bëllegt Geld hei kritt ee gutt Qualitéit fir wéineg Suen."*), apresentadas como "frases de falantes nativos". Há também frases duplicadas coladas (*"Mir gesinn eis en Donneschdeg mir gesinn eis nächsten Donneschdeg."*). Isso confunde o aprendiz.
7. **Sequência estranha**: o Sproochentest (A2 fala / B1 escuta) está no fim do C1; a regra do n é "estudada a fundo no C1" mas aparece desde a 5ª unidade do A1. O objetivo realista do Isaac (cidadania ou integração) deveria estar **no meio** do caminho, não no fim.
8. **Pequenas inconsistências de conteúdo** (para o linguista confirmar): `Kéins du ...?` (b1-3) versus `Kéints du ...?` (b2-5); a unidade c1-4 "Regra do n" inclui itens que não ilustram a regra (*Ech ginn an d'Stad*).

### 3.3 O que está FALTANDO para comunicação real

1. **Produção oral avaliada** (pelo menos autoavaliação guiada com rubrica; idealmente ASR, com o LuxASR da Universidade do Luxemburgo).
2. **Escuta extensa**: diálogos de 1–3 minutos com perguntas, ditado, velocidade natural.
3. **Exercícios de gramática** gerados a partir das notas (conjugação, ordem V2/V-final, artigos, dativo, regra do n).
4. **Vocabulário de frequência**: um núcleo de ~1.000 palavras até o A2/B1.
5. **Leitura graduada** (textos de 150–400 palavras por nível, com glossário por toque).
6. **Teste de nivelamento** e marcos de "posso fazer" (can-do do CEFR) com mini-provas.
7. **Simulador do Sproochentest**: conversa sobre si, descrição de imagem, escuta com múltipla escolha.
8. **Ponte com o mundo real**: LLO.lu, podcasts, RTL, tandem, cursos do INL.
9. **Backup/sincronização do progresso** (hoje só fica no `localStorage`; se o navegador limpar, o Isaac perde tudo, inclusive o SRS).

---

## 4. Recursos reais que o app deveria integrar ou linkar

| Recurso | O que é | Como usar no Moien |
|---|---|---|
| **LOD.lu + dados abertos** | Dicionário oficial. Dataset completo em data.public.lu, com áudio de verbetes em `lod.lu/uploads/AAC/` e de exemplos em `lod.lu/uploads/examples/AAC/`. | Gerar milhares de cartões frase+áudio nativo; botão "ver no LOD" em cada palavra; tabelas de flexão. |
| **LLO.lu** (Léier Lëtzebuergesch Online, INL/MENJE) | Curso oficial gratuito A1–B2 com vídeos, exercícios e testes. | Mapear cada unidade do Moien para o capítulo correspondente do LLO ("assista isto depois"). |
| **INL / Sproochentest** | Exame da nacionalidade: fala A2 + escuta B1; a fala abaixo de 50% pode ser compensada pela escuta. | Trilha "Meta Sproochentest" com simulados; link para inscrição (as vagas lotam meses antes). |
| **Schwätzt Dir Lëtzebuergesch?** (INL) | Série de livros oficial usada nos cursos. Existe o projeto aberto `lod-anki`, que já gera decks a partir dela e do LOD. | Alinhar o vocabulário ao livro que o Isaac usaria num curso do INL. |
| **LuxASR** (Uni.lu) | Reconhecimento de fala em luxemburguês (WER de ~10–12% nos artigos), com interface web, WebSocket e API limitada (exige permissão). | Avaliar a fala do Isaac: ele fala, o app transcreve e compara. |
| **Spellchecker.lu** (ZLS) | Corretor ortográfico oficial. | Checar textos escritos livres. |
| **ZLS** (Zenter fir d'Lëtzebuerger Sprooch) | Ortografia oficial. | Referência para regras. |
| **RTL.lu / RTL Today / Radio 100,7** | Notícias, rádio e vídeo nativos. | "Notícia do dia" a partir do B1, com glossário. |
| **Podcasts** | *Easy Luxembourgish* (Anne Beffort), *Luxembourgish with Anne* (A1–B1, cobre o Sproochentest), *News in Slow Luxembourgish*, *One Minute Luxembourgish*. | Aba "Ouvir" com episódios recomendados por nível. |
| **Forvo** | Pronúncias de nativos. | Já está linkado; manter como reserva. |

Observação: não encontrei um site **schwätzt.lu** ativo; o nome remete ao livro do INL *Schwätzt Dir Lëtzebuergesch?*. Também não existe uma lista de frequência pública de luxemburguês pronta: ela teria de ser derivada (ex.: frequência das palavras nos exemplos do LOD ou em textos da RTL).

---

## 5. Melhorias priorizadas (impacto × esforço)

### Prioridade 1: alto impacto, esforço baixo ou médio (fazer já)

1. **SRS produtivo e com áudio**: três tipos de cartão por item (PT→LB falado ou escrito; áudio→significado sem texto; LB→PT). Recuperação produtiva primeiro. *Impacto alto, esforço baixo.*
2. **Trocar o SM-2 caseiro pelo FSRS** (`ts-fsrs`), com limite de cartões novos por dia (ex.: 15) e deduplicação dos itens repetidos. *Impacto alto, esforço baixo.*
3. **Critério de domínio**: a unidade só fica "concluída" quando **todos** os itens foram acertados pelo menos uma vez em produção, e a próxima abre após ~80% de acerto. *Impacto alto, esforço baixo.*
4. **Corrigir os exemplos do LOD**: remover ou separar as entradas "EGS", deduplicar frases coladas e **traduzir cada frase inteira** (sem tradução, não é input compreensível). *Impacto alto, esforço baixo.*
5. **Shadowing dentro da lição**: novo tipo de exercício "ouça → repita em voz alta → ouça você e o nativo em sequência → autoavalie (0–3)". *Impacto alto, esforço baixo.*
6. **Ditado (Diktat)**: ouvir e escrever o que ouviu, com correção palavra a palavra. Treina escuta e ortografia ao mesmo tempo. *Impacto alto, esforço baixo.*
7. **Mover a preparação do Sproochentest para o fim do A2/B1** e criar uma "Trilha Sproochentest" visível desde o início. *Impacto alto, esforço baixo.*

### Prioridade 2: alto impacto, esforço médio

8. **Exercícios de gramática gerados a partir das notas**: conjugar (`du ___ (wunnen)`), "coloque o verbo no lugar certo" (V2 e verbo no fim com `well`/`datt`), artigo certo (`de/den/d'`), regra do n (*Gudde_ Moien*: n ou não?), dativo depois de `mat`. *Impacto alto, esforço médio.*
9. **Núcleo de frequência de ~1.000 palavras** até o fim do B1, com palavras-função e verbos de alta frequência, cada uma com 1–2 frases do LOD. *Impacto alto, esforço médio.*
10. **Diálogos de escuta reais por unidade** (1–2 min, com 3–5 perguntas de compreensão, primeiro sem texto, depois com transcrição). *Impacto alto, esforço médio* (Piper já gera voz; o ideal são duas vozes).
11. **Interleaving**: uma "Revisão mista" que mistura gramática e vocabulário de todas as unidades já vistas. *Impacto médio, esforço baixo.*
12. **Teste de nivelamento + marcos can-do** ("Consigo pedir no café", "Consigo explicar um sintoma ao médico") com mini-prova a cada 5 unidades. *Impacto médio, esforço médio.*
13. **Exportar/importar o progresso** (JSON) para não perder o SRS. *Impacto médio, esforço baixo.*

### Prioridade 3: expansões grandes

14. **Leituras graduadas** por nível (150–400 palavras) com glossário por toque e áudio.
15. **Aba "Mundo real"**: LLO.lu por unidade, podcasts por nível, notícia da RTL do dia a partir do B1, link de inscrição do Sproochentest.
16. **Renomear os níveis com honestidade** enquanto o volume não chega lá ("Trilha A1–A2 · tópicos de B1–C1"), até o conteúdo crescer.

### Ideias ousadas e criativas (pelo menos 3)

1. **"Mineração de frases" automática a partir do LOD aberto.** Baixar o dataset do LOD (dezenas de milhares de frases-exemplo com áudio nativo), calcular a frequência das palavras e servir ao Isaac, a cada dia, frases **i+1**: exatamente uma palavra nova, o resto ele já conhece (segundo o próprio SRS). É o método de sentence mining dos poliglotas, automatizado e com voz nativa. Transforma 383 itens em um curso infinito.
2. **"Café mam Marc": parceiro de conversa com IA.** Um LLM faz papel de personagem (garçom, médico, funcionário da Gemeng, examinador do Sproochentest) e conversa em luxemburguês simples no nível do Isaac. Ele responde falando; o LuxASR transcreve; o LLM corrige com reformulação (*recast*) e explica o erro em português; o Piper lê a resposta. Isso é output forçado + feedback, que é exatamente o que falta.
3. **Simulador do Sproochentest com cronômetro.** Parte oral: 10 perguntas pessoais clássicas e uma imagem para descrever, gravando a resposta, com rubrica de autoavaliação e, depois, transcrição LuxASR. Parte de escuta: clipes em velocidade natural com múltipla escolha. No fim, uma estimativa "você passaria hoje?". Dá ao Isaac uma meta concreta e mensurável.
4. **"Ponte românica": usar o português e o francês como alavanca.** Um mapa de padrões de cognatos e empréstimos (*-tioun* ↔ *-ção*: Integratioun, Nationalitéit ↔ nacionalidade; *Trottoir, Camion, Coiffeur*) para destravar centenas de palavras "de graça" nas primeiras semanas. Nenhum curso para anglófonos pode fazer isso; para um brasileiro é uma vantagem enorme.
5. **"Diário de 3 frases" com correção.** Todo dia o Isaac escreve 3 frases sobre o seu dia usando a gramática da unidade; o Spellchecker.lu checa a ortografia e um LLM corrige gramática e regra do n. As frases corrigidas viram cartões de SRS pessoais (as frases mais memoráveis são as que falam da própria vida).
6. **Modo "mãos livres" para o trajeto.** Uma sessão de áudio puro (PT → pausa → LB → pausa → LB) estilo Pimsleur, gerada a partir dos cartões pendentes, para ouvir no ônibus, que, aliás, é gratuito em Luxemburgo.

---

## 6. Meu ponto de vista (em primeira pessoa)

Minha tese é simples: **o Moien hoje é um bom livro de frases com áudio e um jogo de múltipla escolha bonito, mas ainda não é um sistema de aquisição.** Aprender uma língua rápido não depende de quanto você lê sobre ela, e sim de quantas vezes você **recupera da memória, produz e entende input real**, espaçado no tempo. O app tem quase todas as peças técnicas certas (áudio nativo, SRS, gravador, PWA offline), mas elas estão ligadas ao contrário: a gramática fica em texto para ler, o SRS só pede reconhecimento, o gravador está escondido no Guia, e a unidade "termina" depois de 10 cliques. Com ~474 palavras distintas e 4 a 6 horas de prática, o Isaac terminaria o "C1" do app sem conseguir passar no Sproochentest, que pede só A2 na fala. Esse descompasso entre rótulo e realidade é o maior risco pedagógico, porque gera confiança falsa e frustração no primeiro contato com um nativo.

Espero discordância do **designer**: ele vai querer polir a trilha, as animações e o visual de vidro. Eu concordo que estética mantém o aluno, mas cada hora de design gasta antes de existir exercício de fala, ditado e gramática é uma hora que não move o Isaac nenhum centímetro na língua. Prefiro uma tela feia de shadowing a uma trilha linda de múltipla escolha. O **coach de motivação** provavelmente vai defender XP, sequência, confete e cadeados abrindo rápido. Mantenho a minha posição: a gamificação deve recompensar **comportamentos que geram aquisição** (minutos de escuta, frases faladas, cartões produtivos acertados), não cliques. Uma sequência de 100 dias de múltipla escolha é motivadora e inútil ao mesmo tempo.

O **linguista nativo** pode achar que eu desprezo a explicação gramatical, e o argumento dele é forte: o luxemburguês tem a regra do n, V2 e muita variação, e um brasileiro precisa de explicação. Não discordo de explicar; discordo de **só** explicar. Cada nota de gramática precisa virar 20 exercícios de produção, senão vira conhecimento declarativo que não aparece na fala. Também conto com ele para validar a qualidade dos dados do LOD e do Piper, porque input errado é pior que nenhum. Já o **engenheiro de QA** vai, com razão, priorizar bugs e robustez (o progresso só no `localStorage`, os exemplos "EGS" quebrados, as duplicatas no SRS). Aqui estamos do mesmo lado: perder o histórico do SRS destrói a ciência da repetição espaçada, então backup do progresso é também uma questão pedagógica.

Resumo da minha posição para o Isaac refletir: **primeiro torne o app um treinador de uso (produzir, ouvir, repetir, espaçar), depois aumente o volume com o LOD, e só depois enfeite.** E coloque o Sproochentest como meta intermediária concreta: é o marco que transforma "estudar luxemburguês" em "conseguir viver em luxemburguês".

---

## Fontes

- Requisitos do Sproochentest (fala A2, escuta B1, regra dos 50%): [Guichet.lu, Prerequisites for voluntary acquisition of nationality](https://guichet.public.lu/en/citoyens/citoyennete/nationalite-luxembourgeoise/acquisition-recouvrement/conditions-prealables.html); [MENJE, Courses and exams to obtain Luxembourg citizenship](https://men.public.lu/en/systeme-educatif/formation-adultes/integration-nationalite/cours-examen.html); [Luxtoday, Sproochentest and vivre ensemble](https://luxtoday.lu/en/guide/sproochentest-and-vivre-ensemble); [Paperjam/Delano, how to be prepared for the Sproochentest](https://en.paperjam.lu/article/delano_how-be-prepared-sproochentest); [INL no MENJE](https://men.public.lu/en/systeme-educatif/formation-adultes/Institut-national-des-langues.html)
- LLO.lu: [MENJE, LLO.LU a new tool to learn Luxembourgish](https://men.public.lu/en/actualites/communiques-conference-presse/2022/09/09-llo-en.html); [Introduction to Luxembourgish (luxembourg.public.lu)](https://luxembourg.public.lu/en/society-and-culture/languages/introduction-luxembourgish.html)
- Dados abertos do LOD e áudio: [data.public.lu, LOD Linguistesch Daten](https://data.public.lu/en/datasets/letzebuerger-online-dictionnaire-lod-linguistesch-daten/); [lod-anki (npm)](https://www.npmjs.com/package/lod-anki)
- Livro do INL: [EPALE, Schwätzt Dir Lëtzebuergesch?](https://epale.ec.europa.eu/en/content/schwatzt-dir-letzebuergesch-do-you-speak-luxembourgish)
- Reconhecimento de fala: [LuxASR (Uni.lu)](https://luxasr.uni.lu/); [Lux-ASR, ICPhS 2023](https://orbilu.uni.lu/bitstream/10993/55819/1/Lux-ASR%20-%20ICPhS_2023_PROCEEDINGS.pdf); [Projeto Lux-ASR](https://www.uni.lu/fhse-en/?p=16792)
- Podcasts: [Easy Luxembourgish (Anne Beffort)](https://podcasts.apple.com/podcast/id1312849574); [Luxembourgish with Anne](https://podcasts.apple.com/us/podcast/id1713509185); [One Minute Luxembourgish](https://itunes.apple.com/au/podcast/one-minute-luxembourgish/id278556752?mt=2)
- FSRS × SM-2: [Benchmark of Spaced Repetition Algorithms (Expertium)](https://expertium.github.io/Benchmark.html); [Anki FAQ, what spaced repetition algorithm](https://docs.ankiweb.net/faqs/what-spaced-repetition-algorithm)
- Recuperação receptiva × produtiva: [IRAL, recognition vs recall](https://www.degruyterbrill.com/document/doi/10.1515/iral-2015-0022/html?lang=en); [J-Stage, receptive vs productive retrieval](https://www.jstage.jst.go.jp/article/katejournal/30/0/30_11/_article); [Nakata, SSLA 2016](https://www.cambridge.org/core/journals/studies-in-second-language-acquisition/article/does-repeated-practice-make-perfect-the-effects-of-withinsession-repeated-retrieval-on-second-language-vocabulary-learning/F14BA8A576CD2563D14CEA46E35D842E)
- Output (Swain) e noticing: [eScholarship, output and noticing](https://escholarship.org/content/qt8ht3f1ff/qt8ht3f1ff.pdf)
- Shadowing: [Oxford, systematic review on shadowing](https://ora.ox.ac.uk/objects/uuid:3104cae1-3a6b-400a-b173-de44384238d2); [Hamada, RELC 2018, Shadowing: what is it?](https://journals.sagepub.com/doi/10.1177/0033688218771380)
- Interleaving em gramática L2: [Pan et al. 2019](https://sc-pan.github.io/pdf/PLPR_2019.pdf); [Pan et al. 2024](https://sc-pan.github.io/pdf/PRKL_2024.pdf); [SSLA, practice type and schedule](https://www.cambridge.org/core/journals/studies-in-second-language-acquisition/article/dynamic-interplay-between-practice-type-and-practice-schedule-in-a-second-language/C01D682D82EDBD00AF29965FCA57BAF3)
- Testing effect: [Memory & Cognition 2016 (cita Roediger e Karpicke 2006)](https://www.doi.org/10.3758/S13421-016-0641-8)
- Referências clássicas citadas de memória, sem consulta nesta sessão: Krashen (1982), *Principles and Practice in SLA*; Nation (2006), "How large a vocabulary is needed for reading and listening?", *Canadian Modern Language Review* 63(1); Milton e Alexiou (2009), tamanho de vocabulário e níveis do CEFR; estimativas de horas do FSI.
