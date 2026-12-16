# Conselho Moien — Conselheiro 5: Coach de aprendizado acelerado e motivação (e advogado do diabo)

> Escopo: li `index.html` (1355 linhas), `audio/*`, `pwa.js` e `sw.js` em `/home/user/isaac02030/moien`. Não alterei nada. Números do app abaixo vêm direto do código (linhas citadas).

---

## 1. Como é o dia do Isaac hoje dentro do Moien

**O que existe**
- **Trilha** com 48 unidades (A1 10, A2 10, B1 10, B2 9, C1 9), cada uma com notas em português, ~8–12 frases/palavras, e ~380 itens no total.
- **Lição** (`buildLesson`, l. 847): no máximo 10 exercícios sorteados entre 4–5 tipos: LB→PT múltipla escolha, PT→LB múltipla escolha, ouvir e escolher, digitar, montar frase. 5 vidas.
- **Revisão espaçada** (`schedule`, l. 1085): flashcards estilo SM‑2, **só no sentido LB→PT**, autoavaliados ("De novo/Difícil/Bom/Fácil").
- **Áudio**: 375 gravações reais de nativos do LOD.lu + 286 arquivos de TTS (Piper). Isso é um diferencial excelente.
- **Guia**: tabela de pronúncia, regra do n, gravador "ouça, grave e compare" e links (LOD, Forvo, RTL, INL, ZLS, Spellchecker).
- **Gamificação**: 🔥 sequência, ⚡ XP, meta diária de XP (10/30/50/100), confete.

**Quanto dura uma sessão?** Uma lição tem 10 itens de clique: **3–5 minutos**. Uma revisão tem até 20 cartões: **3–6 minutos**. Uma "sessão típica" fica em **5–10 minutos**. O próprio Guia recomenda 15–20 min/dia, mas o app não tem nada que preencha esse tempo.

**O que puxa ele de volta amanhã?** Só o número 🔥. Não há notificação, lembrete, plano do dia nem "missão de hoje". A PWA instala, mas não avisa nada.

**Como ele sabe que progride?** Pelo XP, pelo anel "x/10 unidades" e pelo contador de cartões. **Nenhuma** dessas métricas mede capacidade real (falar, entender áudio na velocidade natural, quantas palavras você *produz*).

**Existe meta/plano?** Não. "Meta diária" = XP. A meta padrão de **30 XP equivale a 3 respostas certas de primeira** (`xp = firstTry*10 + bônus`, l. 1048), ou a **15 cartões** de revisão (2 XP cada). É uma meta de fazer login, não de aprender.

**Pratica FALAR?** Quase nada. O único lugar é o gravador escondido no Guia, com uma frase aleatória, sem feedback nem registro. Nas lições ele **nunca precisa produzir som**.

**Pratica OUVIR coisas reais?** Parcialmente. As palavras e frases soltas do LOD são reais, o que é ótimo. Porém não há **nenhum áudio longo** (diálogo, notícia, entrevista), que é exatamente o formato da prova de compreensão do Sproochentest.

---

## 2. O que a pesquisa diz (com fontes)

### 2.1 Quantas horas, de verdade?
- Cambridge estima horas guiadas por nível do QECR: **A1 ≈ 90–100 h, A2 ≈ 180–200 h, B1 ≈ 350–400 h, B2 ≈ 500–600 h, C1 ≈ 700–800 h** (cumulativas, com professor e tarefas) — https://support.cambridgeenglish.org/hc/en-gb/articles/202838506-Guided-learning-hours
- O FSI coloca o **alemão** (parente mais próximo do luxemburguês com dados) na Categoria II, **~36 semanas / ~900 horas de aula** para chegar a nível profissional (≈ B2/C1), *para falantes de inglês*, que já têm base germânica — https://en.wikibooks.org/wiki/Wikibooks:Language_Learning_Difficulty_for_English_Speakers
- Minha estimativa realista para um **brasileiro sem alemão**, contando estudo focado (não tempo de "app aberto"):

| Meta | Sem alemão | Com alemão B1+ | Só com francês |
|---|---|---|---|
| A2 (fala do Sproochentest) | 200–300 h | 80–150 h | 180–260 h |
| B1 (compreensão do Sproochentest) | 400–550 h | 180–300 h | 380–500 h |
| B2 | 650–800 h | 350–500 h | 600–750 h |
| C1 | 1000–1300 h | 600–800 h | 950–1200 h |

  *Por quê:* o português ajuda pouco no núcleo germânico (gênero, casos, verbo no fim da frase, fonologia com ditongos e "ch"). O **alemão** dá a maior parte da gramática e muito do vocabulário. O **francês** ajuda nos empréstimos do dia a dia (Merci, Pardon, Camion, Coiffeur), que o app já usa na unidade C1‑6, mas não na estrutura.
- **Tradução para tempo de calendário**: a 30 min/dia (como o app sugere), A2 leva **~1,5 ano**; com **1h30/dia**, A2 fica em **~5–6 meses** e B1 em **~10–12 meses**. "O mais rápido possível" significa **mais horas por dia de produção e escuta**, e não mais XP.

### 2.2 A meta concreta: Sproochentest
- Exige **A2 em expressão oral e B1 em compreensão oral; não tem parte escrita** — https://men.public.lu/en/systeme-educatif/formation-adultes/integration-nationalite/cours-examen.html
- Formato relatado: escolher **1 de 2 temas** (casa, família, trabalho, saúde, cozinha…) e falar **~5 min** com perguntas do examinador; **descrever 1 de 3 imagens**; na compreensão, **3 áudios (notícia, diálogo, entrevista)** com 3–7 perguntas de 2–3 opções, ouvidos duas vezes. Dica: estudar dativo e preposições de lugar para descrever imagens; não ficar em silêncio, parafrasear — https://luxtoday.lu/en/interview/learning-a-language/what-is-the-sproochentest-and-how-to-pass-it
- Custa ~75 €, com reembolso estatal de ~75 € da prova e até ~750 € de cursos (não confirmei na fonte oficial) — https://luxtoday.lu/en/guide/sproochentest-and-vivre-ensemble
- **Consequência para o Moien:** a prova não cobra escrita. Hoje o app treina principalmente **leitura com reconhecimento** (múltipla escolha), que é o que a prova não avalia.

### 2.3 Recursos externos que o app deveria orquestrar (não copiar)
- **LLO.lu** (INL + Ministério): plataforma **gratuita** com teste de nivelamento, exercícios A1–B2 e app móvel; 72 mil usuários em 2024 — https://men.public.lu/en/actualites/communiques-conference-presse/2022/09/09-llo-en.html · https://gouvernement.lu/en/actualites/toutes_actualites/communiques/2024/02-fevrier/23-rentree-inl.html
- **Podcasts**: *Easy Luxembourgish* (Anne Beffort), *Luxembourgish with Anne*, *News in Slow Luxembourgish*, *Poterkëscht vum INLL* — https://podcasts.apple.com/podcast/id1312849574 · https://podcasts.apple.com/us/podcast/id1713509185 · https://podcastai.com/charts/apple/lu/language-learning
- **Tutores online**: italki com aulas experimentais de ~US$ 5–15 e aulas de US$ 15–31 — https://www.italki.com/en/teachers/luxembourgish ; Preply, média de ~US$ 32/h — https://preply.com/en/online/luxembourgish-tutors
- **Cursos presenciais** baratos na cidade de Luxemburgo (ex.: 55 h por 100 €/semestre) — https://www.vdl.lu/en/node/11773
- **Mídia nativa**: RTL.lu (rádio, TV, notícias), que o app já cita.

### 2.4 Métodos que aceleram (e o que a evidência sustenta)
- **Recuperação ativa > reler**: testar-se repetidamente fixa muito mais do que estudar de novo (Karpicke & Roediger, 2008) — https://pubmed.ncbi.nlm.nih.gov/18276894/ . A recuperação no sentido L2→L1 **massificada** rende pouco, e o benefício depende de esforço com sucesso — https://d.lib.msu.edu/etd/48649/OBJ/download . *Para o Moien:* cartões PT→LB falados ou digitados valem mais que LB→PT clicado.
- **Shadowing** (ouvir e repetir junto): a melhor evidência é para **compreensão auditiva (processamento "bottom-up")**, também ajuda prosódia e fluência; a evidência para pronúncia segmental é inconclusiva — https://journals.sagepub.com/doi/10.1177/0033688218771380 · https://ora.ox.ac.uk/objects/uuid:3104cae1-3a6b-400a-b173-de44384238d2
- **Gamificação**: o único estudo muito favorável ao Duolingo foi **encomendado** (Vesselinov & Grego 2012); revisões independentes concluem que ele funciona **como complemento**, e que sozinho é questionável para chegar à conversação — https://cambridge.org/core/services/aop-cambridge-core/content/view/A4D7C8F71782A37D258C19F357DDBCBE/S0958344019000065a.pdf/mobileassisted_language_learning_a_duolingo_case_study.pdf . Um estudo qualitativo documenta o "mau uso" da gamificação (fazer lição fácil só para manter a sequência) — https://arxiv.org/pdf/2203.16175 . Uma tese de 2026 achou que a sequência **não** é movida pelo valor de aprendizado percebido — https://lup.lub.lu.se/student-papers/record/9238652/file/9238707.pdf
- **Aviso de nativa sobre IA**: a professora Anne Beffort tem um episódio sobre *por que não recomenda IA para aprender/traduzir luxemburguês*: os modelos erram muito numa língua com pouco texto — https://zeno.fm/podcast/luxembourgish-with-anne-podcast/episodes/new-episode-why-i-dont-recommend-using-ai-to-learn-or-translate-luxembourgish . Isso vale para qualquer "chat com IA" que o conselho propuser: precisa ser validado e restrito.

---

## 3. Advogado do diabo: o que dá sensação de progresso sem progresso real

1. **"C1" é um rótulo, não um nível.** São ~380 itens no curso todo. Um A1 sólido já pede ~500–800 palavras, B1 ~2000+ e C1 ~4000+. A unidade "C1 – Expressões naturais" com ~10 frases não é C1. **Concluir a trilha vai fazer o Isaac *achar* que é C1, e na primeira conversa real ele vai se frustrar.** Proposta: renomear os níveis para "trilha A1→A2 (base)" ou mostrar honestamente "conteúdo de referência de B1/B2/C1".
2. **A meta diária é trivial.** 30 XP = 3 acertos. A sequência 🔥 sobe com **um único cartão** avaliado (`grade` chama `bumpStreak`, l. 1131), inclusive no botão "Praticar mesmo assim" sem cartões pendentes. Dá para manter 365 dias de sequência estudando 10 segundos por dia.
3. **XP premia repetir o fácil.** "Praticar de novo" numa unidade já dominada rende o mesmo XP que uma unidade nova. O sistema incentiva farmar.
4. **Múltipla escolha com distratores da mesma unidade.** Muitas vezes dá para acertar por eliminação ou pelo tamanho da frase. A primeira questão de toda lição é sempre LB→PT (a mais fácil). **Reconhecer ≠ produzir.**
5. **A revisão é só reconhecimento e autoavaliada.** Ver "Gudde Moien" e pensar "bom dia" não treina dizer "bom dia" em luxemburguês sob pressão, que é o que a prova cobra.
6. **Desbloquear não é dominar.** Passar a lição com até 4 erros desbloqueia a próxima. Não há teste de checkpoint por nível.
7. **Nenhuma medida de saída.** Não há tempo de estudo, minutos de áudio ouvidos, minutos falados nem simulado. O Isaac não tem como responder "estou pronto para o Sproochentest?".
8. **Progresso só no `localStorage`.** Limpar o navegador ou trocar de celular apaga a sequência e o SRS. Para um projeto de 1–2 anos, isso é um risco motivacional enorme (perder 200 dias de 🔥 é o tipo de evento que faz a pessoa desistir). No mínimo: exportar/importar JSON.

### Perguntas que o projeto precisa encarar
- **"A1 ao C1 num app só é realista?"** Não. Um app próprio consegue levar bem até **A2/B1 de base** (vocabulário, pronúncia, estruturas). Do B1 para cima o motor é **input nativo em volume + conversa com humanos + correção**. O app deve virar o **painel de controle** desse processo, não o curso inteiro.
- **"Faz sentido construir app próprio em vez de Anki + tutor + LLO.lu?"** Sendo franco: **para aprender rápido, Anki + LLO.lu + 2 aulas/semana no italki ganharia do Moien atual.** O app só se justifica se fizer o que esses não fazem juntos: (a) explicar **em português** para brasileiro, (b) usar áudio nativo do LOD, (c) **orquestrar o dia** (plano, cronômetro, registro de fala/escuta, simulado do Sproochentest). Se for só "mais um Duolingo caseiro", é tempo de desenvolvimento roubado do estudo.
- **"O objetivo é o Sproochentest, morar, trabalhar ou falar com alguém?"** O app não pergunta. A meta muda tudo: Sproochentest = fala A2 + escuta B1, zero escrita.
- **"Construir o app vira procrastinação produtiva?"** Cada hora pedindo features a um agente é uma hora sem falar luxemburguês. Isso vale ser dito.

---

## 4. Plano de estudo que o app deveria guiar

### 4.1 Onboarding (2 minutos, uma vez)
1. Objetivo: Sproochentest / mudar para Luxemburgo / trabalho / curiosidade.
2. Sabe alemão? francês? (ajusta explicações e estimativa).
3. Minutos por dia realistas: 20 / 45 / 90.
4. Data-alvo (ex.: "Sproochentest em out/2027").
5. O app mostra uma **estimativa honesta**: "Com 45 min/dia e sem alemão, fala A2 em ~12 meses. Com 90 min, em ~6".

### 4.2 Sessão diária "Haut" (hoje), em blocos com cronômetro
Versão 25 min (mínimo viável):
| Bloco | Min | O quê |
|---|---|---|
| 1. Revisão ativa | 6 | Cartões **PT→LB falados** (você diz em voz alta e só depois vê/ouve a resposta) + LB→PT com áudio só |
| 2. Lição nova | 7 | Unidade da trilha, com exercício final de **produção livre** ("diga 3 frases sobre sua família") |
| 3. Shadowing | 5 | 3–5 frases reais do LOD: ouvir → repetir junto → gravar → comparar lado a lado |
| 4. Escuta real | 5 | 1 trecho de podcast/RTL (link + pergunta de compreensão), "o que você entendeu?" |
| 5. Fala livre | 2 | Gravar 60–90 s sobre um tema do Sproochentest; salvar no "diário de voz" |

Versão 60–90 min: mesmos blocos, mais **30 min de escuta extensiva** (podcast andando, RTL Radio) e **leitura em voz alta**.

### 4.3 Ritmo semanal
- **Seg–Sex**: sessão diária.
- **2×/semana**: aula/conversa de 30–60 min com tutor (italki/Preply) ou tandem. O app gera a **pauta da aula** (temas da semana, palavras que você mais errou, 3 perguntas para o tutor).
- **Sábado**: "Simulado de 15 min": 1 tema sorteado do Sproochentest (5 min falando, gravado) + 1 imagem para descrever + 1 áudio de compreensão com perguntas.
- **Domingo**: revisão leve + **ouvir a gravação de sábado e a de 4 semanas atrás**. Esse "antes e depois" é o motivador mais honesto que existe.

### 4.4 Metas mensuráveis (no lugar de XP)
- **Horas de estudo efetivo** (cronômetro dos blocos) rumo a "200 h para A2".
- **Minutos falados** por semana (gravações + aulas registradas).
- **Minutos de escuta nativa** por semana.
- **Palavras ativas**: cartões que você **produz** corretamente com intervalo ≥ 21 dias.
- **Simulados**: nota do bloco de compreensão (dá para corrigir automaticamente) e autoavaliação da fala com rubrica (fluência, vocabulário, gramática, pronúncia) ou avaliação do tutor.
- **Marcos externos**: 1ª aula com tutor, 1ª conversa de 10 min, 1º episódio de podcast entendido em >50%, inscrição no Sproochentest.

---

## 5. Motivação saudável (o que manter, mudar e criar)

- **Sequência com mínimo real**: o dia só conta com **≥ 10 min de cronômetro** ou **≥ 1 bloco de fala**. Inclua "congelar sequência" 1–2×/mês para doença/viagem. Sequência como hábito, não como refém.
- **Trocar XP por "minutos com o luxemburguês"**. XP pode existir, mas a barra principal da tela inicial deve ser tempo e habilidades (🗣️ falar, 👂 ouvir, 🧠 memória).
- **Radar de habilidades** (falar, ouvir, vocabulário ativo, gramática), atualizado pelos simulados.
- **Diário de voz** com linha do tempo: "Você em janeiro vs. você hoje". É a métrica mais motivadora e mais honesta.
- **Celebrar ações fora do app**: botão "Falei luxemburguês hoje" (padaria, colega, tutor) com XP grande. Recompensar o mundo real, não o clique.
- **Lembrete local** (Notification API da PWA) na hora que o Isaac escolher, com a pergunta do dia: "Wéi war däin Dag?" (Como foi seu dia?).
- **Nada de punição**: sem vidas que bloqueiam o estudo. Errar deve gerar mais prática, não interromper a sessão.
- **Exportar/importar progresso** (ou sync), para a sequência não morrer com o navegador.

---

## 6. Ideias ousadas

1. **"Modo Sproochentest" como espinha dorsal do app.** Os temas oficiais (casa, família, trabalho, saúde, cozinha, lazer, transporte…) viram "missões". Cada missão termina em: falar 5 min com cronômetro e perguntas surpresa em áudio, descrever uma imagem e fazer compreensão com áudio no formato da prova (notícia, diálogo e entrevista, ouvidos 2×, perguntas de 2–3 opções). Uma contagem regressiva até a data da prova fica na tela inicial.
2. **"Examinador fantasma" com perguntas gravadas.** Um nativo (tutor do italki, ~US$ 15–30 numa sessão única) grava 100–200 perguntas típicas de examinador ("Wat schaffs du?", "Beschreif mir däin Appartement", "Wat hues du de Weekend gemaach?"). O app toca uma pergunta aleatória e o Isaac responde em voz alta, com tempo. É uma conversa simulada **sem depender de IA**, que erra muito em luxemburguês. Opcional: transcrição/feedback por IA **só como rascunho**, com aviso.
3. **Ponte para humanos como feature central**: o app gera a **pauta da aula do tutor** (palavras mais erradas, gravações da semana para ouvir junto, 3 dúvidas) e depois da aula o Isaac importa as 10 frases novas da aula como cartões. O tutor vira parte do SRS.
4. **"Rádio Moien" / imersão de bolso**: playlist diária gerada pelo app, com áudios do LOD da semana, frases para shadowing com pausas para repetir (estilo Pimsleur: "como se diz…?" → pausa → resposta nativa) e um link do podcast do dia. Isso é para ouvir no ônibus ou na academia, multiplicando horas sem tela.
5. **"Modo alemão-ponte"**: se o Isaac souber (ou quiser aprender) alemão básico, mostrar o equivalente em alemão de cada frase. Isso destrava material de alemão (muito mais abundante) como input adicional. Polêmico, mas pode cortar centenas de horas.
6. **Contrato de compromisso**: o Isaac paga a inscrição do Sproochentest ou reserva 10 aulas no italki **agora**, e o app trabalha de trás para frente a partir da data. Ter um prazo real e algo em jogo vale mais que qualquer confete.

---

## 7. Integração com a prática fora do app (checklist que o app deveria mostrar)
- [ ] Criar conta no **LLO.lu** e fazer o teste de nivelamento (gratuito, oficial).
- [ ] Assinar 1 podcast para aprendizes (Easy Luxembourgish / Luxembourgish with Anne) e 1 nativo (RTL).
- [ ] Marcar uma aula experimental no italki (US$ 5–15).
- [ ] Se estiver em Luxemburgo: curso da cidade/INL, Sproochecafé/meetups de conversa, pedir para colegas falarem em luxemburguês e **não trocarem para francês/inglês**.
- [ ] Mudar o idioma do celular/Netflix para alemão (não há muita coisa em luxemburguês, mas o alemão ajuda a estrutura).
- [ ] Gravar 1 minuto falando por dia.

---

## 8. Meu ponto de vista pessoal

Minha tese é simples: **o Moien hoje é um bom app de A1 bonito, mas está otimizado para a coisa errada.** Ele mede cliques (XP, sequência, unidades concluídas) e a prova que provavelmente importa para o Isaac, o Sproochentest, mede **falar por 5 minutos e entender áudio real**, sem uma linha de escrita. Se eu pudesse mudar uma coisa só, eu trocaria a métrica central de "XP hoje" para "minutos falando e ouvindo hoje" e colocaria um simulado semanal com gravação. Aprender rápido não é aprender com mais diversão; é passar mais minutos em recuperação ativa e produção oral, com feedback humano. O app tem um tesouro, os áudios nativos do LOD, e o usa como enfeite, quando deveria ser o motor de shadowing e escuta.

Provavelmente vou discordar do **pedagogo** se ele quiser fechar a trilha "do A1 ao C1" com mais unidades de gramática e escrita: eu cortaria o rótulo C1, assumiria que o app vai até A2/B1 e investiria o resto em ponte para humanos e mídia real. Do **linguista** eu espero (com razão) rigor de ortografia, regra do n e variantes; concordo, mas vou dizer que perfeição gramatical na escrita é baixa prioridade para quem precisa *falar* A2. Uma pronúncia inteligível e fluência com erros passam na prova; ortografia perfeita sem fala não passa.

Com o **designer** a tensão é a gamificação: confete, aurora e glassmorphism são bonitos, e a beleza ajuda a voltar ao app, mas eu não quero que a tela inicial celebre 3 respostas certas. Quero que ela mostre a gravação de 4 semanas atrás ao lado da de hoje. E com o **engenheiro**: a prioridade técnica nº 1 para mim não é performance nem refatoração, é **não perder o progresso** (exportar/sync) e ter um **gravador e cronômetro de primeira classe**. Também sou cético com "conversa por IA" em luxemburguês. Com a qualidade atual dos modelos nessa língua, prefiro perguntas gravadas por um nativo a um chatbot que ensina erros com confiança.

Por fim, a franqueza que o Isaac pediu: **se o objetivo é aprender o mais rápido possível, a decisão mais eficaz desta semana não está no código.** É marcar a primeira aula com um tutor e definir uma data para o Sproochentest. O app vale a pena se virar o treinador que organiza esse caminho, e não um substituto dele.

---

### Fontes
- Cambridge English, Guided learning hours: https://support.cambridgeenglish.org/hc/en-gb/articles/202838506-Guided-learning-hours
- FSI (via Wikibooks): https://en.wikibooks.org/wiki/Wikibooks:Language_Learning_Difficulty_for_English_Speakers
- MENJE, cursos e prova da nacionalidade: https://men.public.lu/en/systeme-educatif/formation-adultes/integration-nationalite/cours-examen.html
- Luxtoday, formato do Sproochentest: https://luxtoday.lu/en/interview/learning-a-language/what-is-the-sproochentest-and-how-to-pass-it
- Luxtoday, Sproochentest e Vivre ensemble: https://luxtoday.lu/en/guide/sproochentest-and-vivre-ensemble
- Ville de Luxembourg, cursos: https://www.vdl.lu/en/node/11773
- LLO.lu (lançamento): https://men.public.lu/en/actualites/communiques-conference-presse/2022/09/09-llo-en.html
- LLO.lu (72 mil usuários, B2): https://gouvernement.lu/en/actualites/toutes_actualites/communiques/2024/02-fevrier/23-rentree-inl.html
- Podcasts: https://podcasts.apple.com/podcast/id1312849574 · https://podcasts.apple.com/us/podcast/id1713509185 · https://podcastai.com/charts/apple/lu/language-learning
- Aviso sobre IA (Luxembourgish with Anne): https://zeno.fm/podcast/luxembourgish-with-anne-podcast/episodes/new-episode-why-i-dont-recommend-using-ai-to-learn-or-translate-luxembourgish
- italki: https://www.italki.com/en/teachers/luxembourgish · Preply: https://preply.com/en/online/luxembourgish-tutors
- Karpicke & Roediger (2008): https://pubmed.ncbi.nlm.nih.gov/18276894/
- Recuperação L2→L1: https://d.lib.msu.edu/etd/48649/OBJ/download
- Shadowing (Hamada 2018 / revisão Oxford): https://journals.sagepub.com/doi/10.1177/0033688218771380 · https://ora.ox.ac.uk/objects/uuid:3104cae1-3a6b-400a-b173-de44384238d2
- Duolingo, estudo de caso (ReCALL): https://cambridge.org/core/services/aop-cambridge-core/content/view/A4D7C8F71782A37D258C19F357DDBCBE/S0958344019000065a.pdf/mobileassisted_language_learning_a_duolingo_case_study.pdf
- Mau uso da gamificação: https://arxiv.org/pdf/2203.16175
- Sequência vs. hábito (tese Lund 2026): https://lup.lub.lu.se/student-papers/record/9238652/file/9238707.pdf
