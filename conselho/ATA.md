# Ata do Conselho Moien

**Data:** 16/12/2026
**Assunto:** o que melhorar no Moien para o Isaac aprender luxemburguês de verdade e o mais rápido possível.
**Conselheiros:** Pedagogo (ciência do aprendizado de línguas) · Linguista nativo (luxemburguês correto) · Designer (UX/UI) · Engenheiro (bugs e qualidade) · Coach (motivação e advogado do diabo).

Os relatórios completos, com fontes e detalhes, estão nesta pasta: `1-pedagogo.md`, `2-linguista.md`, `3-designer.md`, `4-engenheiro.md`, `5-coach.md`.

---

## 1. Diagnóstico em uma frase

> **O Moien é um app de A1 bonito, com áudio nativo de verdade e uma base técnica limpa. Hoje ele treina reconhecer, mas não usar a língua, e o rótulo "A1 ao C1" promete muito mais do que o conteúdo entrega.**

### O que está bom (todos concordam)
- **Áudio em tudo:** 113 palavras com voz humana do LOD.lu, 285 frases em voz sintética luxemburguesa (Piper) e 277 exemplos nativos. Nenhum arquivo faltando.
- **Explicações em português de boa qualidade:** regra do n, Dir/du, hatt, empréstimos do francês.
- **Base técnica:** sem erros no console, rápido (abre em ~0,4 s num celular lento), seguro e instalável como app (PWA).
- **Identidade visual com bom gosto:** bandeira, aurora, uma cor por nível, botões 3D, acessibilidade básica.

### O que está fraco
- **Volume de conteúdo:** 383 itens e cerca de 474 palavras distintas, ou 4 a 6 horas de prática. Em volume, isso é um A1. Os níveis B1–C1 são listas de tópicos.
- **Só reconhecimento:** 3 dos 5 tipos de exercício são múltipla escolha. A revisão vai só do luxemburguês para o português, com autoavaliação. A gramática fica em texto para ler e nunca vira exercício.
- **Fala e escuta quase ausentes:** o gravador fica escondido no Guia, não há áudio longo (diálogo, notícia) e todas as frases são voz sintética.
- **Métricas erradas:** a meta diária de 30 XP equivale a 3 acertos. A sequência 🔥 sobe com um cartão. Repetir uma lição dá XP cheio de novo.
- **Progresso frágil:** fica só no navegador, e o Safari pode apagá-lo.

---

## 2. A voz de cada conselheiro

### 🎓 Pedagogo: "Primeiro treinar o uso, depois o volume, só depois o enfeite"
> "O Moien hoje é um bom livro de frases com áudio e um jogo de múltipla escolha bonito, mas ainda não é um sistema de aquisição. [...] Com ~474 palavras, o Isaac terminaria o 'C1' do app sem conseguir passar no Sproochentest, que pede só A2 na fala. Prefiro uma tela feia de shadowing a uma trilha linda de múltipla escolha."

**O que ele quer:**
- revisão que obriga a **produzir** (do português para o luxemburguês, falando ou digitando), com o algoritmo FSRS;
- critério de domínio para concluir uma unidade;
- shadowing e ditado dentro da lição;
- exercícios de gramática gerados das notas (V2, verbo no fim, regra do n);
- núcleo das ~1.000 palavras mais frequentes;
- o Sproochentest como meta já no A2/B1.

### 🇱🇺 Linguista: "Conteúdo errado é pior que conteúdo ausente"
> "O que me preocupa é que o aluno vai aprender a ler um luxemburguês de dicionário e não vai entender o luxemburguês falado. O *du* nunca vira *de*, *'t* e *se* não aparecem, e a fala padrão roda a 0,85×. O Isaac pode completar o C1 do app e travar na primeira conversa num café de Esch."

**O que ele quer:**
- corrigir os erros antes de qualquer função nova (feito, ver seção 4);
- gravar com um nativo ~80 frases-chave;
- marcar na tela o que é **voz nativa 🎙️** e o que é **sintética 🤖**;
- ensinar a língua falada ("Hues de Zäit?", "'t", "se", "mee", "Gären", "wann Dir gelift");
- explicar a gramática de forma explícita para brasileiros.

### 🎨 Designer: "O momento mais importante do app são os 2 segundos depois de errar"
> "O Moien já tem bom gosto, mas ainda não tem 'jeito de produto'. [...] Quando eu testo do jeito que o Isaac vai usar, num iPhone, os problemas não são de estética, são de ergonomia. Hoje o app poderia ser de qualquer idioma: troque a bandeira e vira um app de holandês."

**O que ele quer:**
- modo foco na lição, feedback completo de erro e contraste correto (feito);
- uma tela "Hoje" no lugar da tela de marketing;
- a trilha como mapa de Luxemburgo, com marcos (Gëlle Fra, Ponte Adolphe, Bock, Vianden, Kirchberg);
- fonte Fraunces para as palavras em luxemburguês;
- o leão **Léiw** como mascote;
- o "Moien-Moment", um ritual de 60 segundos com uma frase nativa e gravação da sua voz.

Ele defende **mais celebração do que punição**.

### 🛠️ Engenheiro: "Para aprender rápido, o app precisa primeiro merecer confiança"
> "Se o Isaac perde a sequência porque o Safari apagou os dados, se ouve uma voz alemã robótica porque o iPhone bloqueou o som, ou se lê 'EGS…' como exemplo de nativo, ele aprende errado ou desiste. Nada disso aparece num print bonito."

**O que ele quer:**
- corrigir os 17 bugs (feito);
- converter as vozes sintéticas para m4a (de 16 MB para ~1,8 MB);
- separar o conteúdo em arquivos JSON com IDs e o código em módulos, com um verificador automático do conteúdo;
- **só então** crescer até o C1.

Ele é contra a aurora pesada no celular e contra XP que se infla repetindo lições.

### 🔥 Coach (advogado do diabo): "A decisão mais eficaz desta semana não está no código"
> "O app mede cliques, e a prova que importa, o Sproochentest, mede falar 5 minutos e entender áudio real, sem uma linha de escrita. [...] Hoje, Anki + LLO.lu (gratuito e oficial) + um tutor no italki ganham do Moien. O app só se justifica como orquestrador em português, com áudio nativo, plano, simulados e gravações. Cuidado: construir o app pode virar procrastinação produtiva."

**O que ele quer:**
- cortar o rótulo "C1" e assumir que o app vai até A2/B1;
- trocar o XP por **minutos falando e ouvindo**;
- um simulado semanal do Sproochentest com gravação;
- comparar a gravação de 4 semanas atrás com a de hoje;
- tutor 2× por semana e uma data marcada para a prova.

---

## 3. Onde eles concordam (consenso)
1. **Corrigir erros de conteúdo e bugs antes de qualquer novidade.** Feito nesta sessão.
2. **O progresso não pode se perder.** Exportar e importar já foi adicionado; sincronizar fica como próximo passo.
3. **Falar e ouvir precisam virar o centro do app**, e não um extra escondido no Guia.
4. **A revisão tem que pedir produção** (português → luxemburguês), e não só reconhecimento.
5. **Os áudios nativos do LOD são o tesouro do app** e hoje estão subaproveitados.
6. **O Sproochentest é a meta concreta certa** (fala A2, compreensão B1).

## 4. Onde eles discordam (para você refletir)

| Tensão | Um lado | O outro lado | Pergunta para você |
|---|---|---|---|
| **Até onde vai o app?** | **Pedagogo:** crescer até o C1 com conteúdo do LOD | **Coach:** cortar o C1, ir até A2/B1 e usar tutor + mídia real para o resto | Seu objetivo é a prova e a vida em Luxemburgo, ou dominar a língua num app? |
| **Beleza vs. conteúdo** | **Designer:** identidade (mapa, leão, fontes) é combustível de motivação | **Pedagogo:** "prefiro uma tela feia de shadowing"; **Engenheiro:** beleza barata, sem efeitos pesados | O que te faz voltar ao app todo dia? |
| **Errou o acento: certo ou errado?** | **Coach:** não frustrar, quem vai falar não precisa de ortografia perfeita | **Linguista:** *hatt* ≠ *hätt*; aceitar cria vício | Adotado o meio-termo **"Quase!"**: conta como acerto, sem o bônus de primeira tentativa. Concorda? |
| **Gamificação** | **Designer:** mais celebração, sem punição; vidas mais gentis | **Coach e Pedagogo:** recompensar comportamento útil (minutos falados), não cliques | Você quer sequência e XP, ou métricas de fala e escuta? |
| **Conversa com IA** | **Pedagogo:** "Café mam Marc", um parceiro de conversa com IA e reconhecimento de voz | **Coach e Linguista:** a IA erra muito em luxemburguês; melhor perguntas gravadas por um nativo | Você confia numa IA para corrigir seu luxemburguês? |
| **Gramática explícita** | **Linguista:** brasileiro precisa de explicação da regra do n e do V2 | **Pedagogo:** explicar, sim, mas cada nota tem que virar 20 exercícios | Você aprende melhor lendo a regra ou praticando até sair? |

---

## 5. O que já foi corrigido nesta sessão

### Erros de luxemburguês (Linguista)
- **Kéins du** → **Kéints du** (o app ensinava as duas formas, e o exercício de escrita recusava a certa).
- **mussen → ech misst** → **ech musst** (misst é condicional, não pretérito).
- "Wann ech dat gewosst hätt…" = "Se eu ~~soubesse~~ **tivesse sabido** disso…".
- **zu** é para cidades e para o próprio Luxemburgo; para outros países é **a** (*Ech wunnen a Brasilien*).
- *sech Suerge**n** maachen* → *sech **Suerge** maachen* (regra do n).
- **37 exemplos nativos** que vinham colados com a explicação do dicionário, às vezes com "EGS", foram separados e limpos.
- Termos de Portugal que soam mal no Brasil: "rapariga" → "menina, moça" e "cão" → "cachorro". A pronúncia do **ë** agora é explicada para brasileiros.
- "all Moien" = toda **manhã** (não "todo dia"); *ginn* = dar (*et gëtt* = há); "Dat ass am beschten" = "Assim é melhor".

### Bugs (Engenheiro)
- A dica "Instalar no iPhone" cobria o botão "Começar lição" e as respostas. Agora aparece só na tela inicial.
- A revisão guardava cada cartão pela posição na lista, o que embaralha tudo quando entra conteúdo novo e gerava 24 cartões duplicados. Agora a chave é a própria expressão, e **o progresso antigo é convertido automaticamente, sem perda** (testado).
- Unidades já concluídas podiam aparecer bloqueadas.
- Respostas digitadas: aceita apóstrofo ’/', hífen e **1 erro de digitação** ("Quase!"). Acento errado vira "Quase!".
- Quando o iPhone bloqueava o som, o app usava a voz robótica **alemã**. Agora mostra "Toque em 🔊". O áudio também não toca mais depois de sair da tela.
- Clicar duas vezes em "Verificar" pulava a correção.
- Com internet ruim, o app ficava em tela branca. Agora espera 3 s e usa a cópia guardada.
- **Novo em Ajustes:** ⬇️ Exportar progresso · ⬆️ Importar progresso · 📥 Baixar áudios para usar offline.
- Acessibilidade: o foco vai para o título da tela nova, o leitor de tela anuncia as vidas e o verso do cartão fica escondido até ser virado.
- O tema claro não pisca escuro ao abrir, e a barra do celular acompanha o tema.

### Design (Designer)
- **Modo foco na lição:** o cabeçalho some e o rodapé de feedback ocupa a largura toda e não cobre mais a 4ª opção.
- **Feedback de erro:** botão verde ou vermelho, campo digitado marcado de verde ou vermelho, "Você escreveu: …" ao lado da resposta certa, e a frase montada continua legível.
- **Contraste no tema claro** dentro do padrão WCAG (verde, vermelho, dourado, botão principal, badges).
- **Revisão:** os botões "Bom" e "Fácil" não ficam mais atrás do menu. "Difícil" (1 dia), "Bom" (2 dias) e "Fácil" (4 dias) agora são diferentes. Cartões novos entram no dia seguinte, e não logo após a lição.
- **"Monte a frase":** as fichas não entregam mais o ponto final, e só dá para verificar com a frase completa.
- Ponto do logo colado, alvos de toque de pelo menos 44px, nada de hover "grudado" no celular, aurora mais leve no celular.

---

## 6. Plano recomendado (prioridade do conselho)

### Fase 1: virar um treinador de uso (próximas semanas)
1. **Revisão produtiva:** cartão do português para o luxemburguês, com resposta falada ou digitada, e algoritmo FSRS.
2. **Shadowing e ditado na lição:** ouvir a frase nativa, repetir gravando e comparar; ouvir e escrever.
3. **Marcar 🎙️ nativo ou 🤖 sintético** em cada áudio.
4. **Tela "Hoje":** próxima lição, revisões pendentes, minutos falados e ouvidos e meta real (≥10 min ou 1 bloco de fala).
5. **Converter as vozes sintéticas para m4a** e separar o conteúdo em JSON (antes de crescer).

### Fase 2: foco no Sproochentest (1 a 3 meses)
6. **Modo Sproochentest:** 5 minutos de fala sobre um tema, descrição de imagem e 3 áudios de compreensão, com cronômetro e gravação. Inclui uma contagem regressiva até a data da prova.
7. **Língua falada real:** *de*, *'t*, *se*, *mee*, *Gären*, *wann Dir gelift*, troca francês/alemão.
8. **Exercícios de gramática** gerados das notas e **núcleo das 1.000 palavras** mais frequentes, usando os dados abertos do LOD.
9. **Diário de voz:** a gravação de hoje ao lado da de 4 semanas atrás.

### Fase 3: identidade e longo prazo
10. A trilha como mapa ilustrado de Luxemburgo, o leão Léiw, as fontes Nunito e Fraunces, e a "Rádio Moien" para o trajeto, no estilo Pimsleur.
11. Decidir o rótulo: **"A1 → B1 + preparação Sproochentest"** é honesto; o C1 vem de tutor e mídia real.

### Fora do app (o conselho é unânime nisso)
- **Esta semana:** marcar a 1ª aula com um tutor de luxemburguês (italki ou Preply) e definir uma data-alvo para o Sproochentest.
- **Recursos gratuitos e oficiais:** [LLO.lu](https://llo.lu) (curso do governo até o B2), [LOD.lu](https://lod.lu) (dicionário com áudio) e os podcasts *Easy Luxembourgish* e *Luxembourgish with Anne*. Para escuta real, RTL.lu.
- **Estimativa honesta** para um brasileiro sem alemão: A2 ≈ 200–300 h, B1 ≈ 400–550 h. A 30 min/dia, o A2 leva cerca de 1,5 ano; a 90 min/dia, uns 6 meses.
