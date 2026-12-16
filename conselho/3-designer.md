# Conselho Moien: parecer do Designer de produto (UX/UI)

> Método: servi o site localmente (`python3 -m http.server 8765`) e naveguei com Playwright/Chromium em **iPhone 13 (390×664)** e **desktop 1440×900**, nos temas **escuro e claro**, com deviceScaleFactor 1. Fiz de verdade: tela inicial e trilha, clique numa unidade bloqueada, página da unidade, uma lição completa (12 exercícios dos 5 tipos, com 2 erros de propósito), tela de resultado, uma lição em que perdi todas as vidas, revisão espaçada (cartão, virar, avaliar), Guia e Ajustes. Também medi programaticamente os alvos de toque menores que 44px e calculei o contraste WCAG das principais combinações de cor.
>
> Screenshots (176 no total) em `/tmp/claude-0/s/412121032580/scratchpad/conselho/design/shots/`. Prefixos: `m-dark`, `m-light`, `d-dark`, `d-light`. Script: `/tmp/claude-0/s/412121032580/scratchpad/conselho/design/shoot.js`.
>
> **Console do navegador: zero erros, zero avisos e zero requisições com falha** nas 4 execuções. A base técnica está limpa.

---

## 1. Diagnóstico geral

**O que está bom (e deve ser mantido):**
- A identidade já existe: bandeira em CSS no logo, fundo "aurora" vermelho/azul, gradiente no título e uma cor por nível (A1 verde, A2 turquesa, B1 azul, B2 violeta, C1 vermelho). Tem cara de produto, não de trabalho escolar.
- A linguagem de componentes "3D" ao estilo Duolingo (botões com `box-shadow: 0 5px 0`, opções com borda inferior grossa, nós da trilha que "afundam" ao toque) é coerente e tátil.
- Os fundamentos de acessibilidade são melhores do que a média: `:focus-visible` visível, `aria-label` nos botões de áudio, `role=status` no feedback, `prefers-reduced-motion` respeitado (inclusive o confete), atalhos de teclado 1–4 e Enter na lição.
- Texto principal com contraste excelente: **17,7:1** no escuro; o texto secundário (`--muted`) passa nos dois temas (8,0:1 no escuro, 5,8:1 no claro).
- O cartão de revisão vira em 3D, o confete aparece e o feedback mostra sempre "palavra = tradução". O ciclo básico de aprender, errar e rever funciona.
- A página da unidade com "Frases de falantes nativos" (áudio do LOD.lu) é o ativo mais valioso do app.

**O que mais pesa contra:**
1. **A lição não cabe na tela do celular.** O cabeçalho global continua visível dentro da lição, o rodapé fixo cobre a 4ª opção e a página passa a rolar. Em alguns passos a barra de progresso some embaixo do cabeçalho.
2. **O feedback de erro é fraco.** O app não mostra onde você errou: a frase montada fica com 25% de opacidade, o campo digitado não fica vermelho e o botão "Continuar" é sempre azul.
3. **No tema claro, o feedback falha no WCAG.** O texto verde de acerto tem 1,8:1 e o vermelho de erro tem 2,7:1.
4. **Na tela inicial do celular, a trilha fica fora da tela.** O hero ocupa a primeira dobra inteira e a trilha são 48 círculos cinzas iguais.
5. **A casca não acompanha a tela:** o rodapé "flutua" no desktop, a dica de instalação do iOS cobre o conteúdo e os botões de nota da revisão ficam escondidos atrás do dock.

---

## 2. Problemas visuais concretos (com screenshot e seletor)

| # | Problema | Onde ver | Seletor / causa |
|---|---|---|---|
| V1 | **Cabeçalho global dentro da lição.** Rouba cerca de 60px, a barra da lição rola para baixo dele e fica cortada. | `m-light-10-ex02-listen-WRONG.png`, `d-dark-10-ex06-order-selected.png`, `m-light-60-fail.png` | `.top` continua `position:sticky` quando `body.in-lesson`; `.lesson{min-height:calc(100vh - 70px)}` mais o padding do `main` passa da altura da tela |
| V2 | **Rodapé de feedback cobre a 4ª opção no celular.** Quando você erra, a resposta certa pode estar justamente embaixo do rodapé. | `m-dark-10-ex02-lb2pt-WRONG.png`, `m-dark-10-ex01-lb2pt-right.png` | `.foot{position:sticky}` sem reservar espaço; `.opt{padding:16px}` alto demais para 4 itens em 664px |
| V3 | **No desktop, o rodapé é um bloco de 784px solto**, sem ocupar a largura e sem encostar embaixo (sobra uma faixa). | `d-light-10-ex02-pt2lb-WRONG.png`, `d-dark-20-result.png` | `.foot{margin:24px calc(-1*var(--pad)) 0}` dentro de `.lesson{max-width:720px}` |
| V4 | **Ponto do logo descolado:** aparece "Moien  ." | todas, por exemplo `m-dark-01-home.png` | `.brand{gap:10px}` também se aplica ao `<span class="dot">` |
| V5 | **Hover "grudado" no toque:** a opção 1 já aparece com borda azul antes de qualquer toque (sobra do toque anterior). | `m-dark-06-lesson-with-ios-tip.png` | `.opt:hover`, `.node:hover`, `.dock button:hover` sem `@media (hover:hover)` |
| V6 | **Depois de verificar a frase montada, todos os chips ficam com 25% de opacidade**, inclusive a resposta do aluno. Não dá para ler o que você montou nem comparar. | `m-dark-10-ex04-order-WRONG.png` | `.chip:disabled{opacity:.25}`, aplicado em `check()` a todos os `.chip` |
| V7 | **Resposta digitada errada não recebe estado de erro:** o campo fica neutro e não aparece diferença letra a letra. | `m-light-10-ex04-type-WRONG.png` | `.tinput` não tem classes `.right/.wrong` |
| V8 | **"Continuar" é sempre azul**, no acerto e no erro, e briga com o rodapé verde/vermelho. | `*-right.png`, `*-WRONG.png` | `.foot.ok .btn` e `.foot.bad .btn` não existem |
| V9 | **Contraste no tema claro:** feedback verde **1,80:1** e vermelho **2,69:1** (o mínimo é 4,5:1). Texto branco sobre o botão primário (#00a3e0) tem **2,87:1**, branco sobre o badge A1 (#22c55e) tem **2,28:1**, o eyebrow azul sobre branco tem **2,87:1** e o dourado "🔁 Você errou esta antes" tem **1,55:1**. | `m-light-10-ex03-type-right.png`, `d-light-01-home.png` | `.foot.ok .fb strong{color:var(--ok)}`, `.btn.primary`, `.badge`, `.eyebrow`, `.retry` |
| V10 | **Tela inicial no celular:** o hero ocupa a dobra inteira, a meta diária fica abaixo e o primeiro nó da trilha só aparece depois de rolar. Os dois CTAs ficam empilhados com larguras diferentes. | `m-dark-01-home.png`, `m-dark-21-home-after.png` | `.hero` em 1 coluna abaixo de 640px; `.hero-cta` com `flex-wrap` |
| V11 | **Trilha monótona:** 48 círculos cinzas com cadeado (cerca de 8.600px de rolagem no celular), sem marcos, sem "você está aqui" e sem prévia do que vem. | `m-dark-02-home-full.png` | `.node.locked .node-icon{filter:grayscale(1);opacity:.65}` |
| V12 | **"Disco preto" dentro dos anéis:** o miolo do anel usa `--bg` sobre um card de vidro e vira um buraco escuro. | `m-dark-21-home-after.png` (meta 80/30) | `.goal::after`, `.ring::after{background:var(--bg)}` |
| V13 | **A dica de instalação do iOS cobre o conteúdo**, inclusive as opções da lição e o botão "Começar lição". No meu teste ela bloqueou o clique. | `m-dark-06-lesson-with-ios-tip.png`, `m-dark-01-home.png` | `.pwa-dica{position:fixed;z-index:30}` aparece em qualquer tela, inclusive na lição |
| V14 | **Revisão no celular:** os botões "Bom" e "Fácil" ficam atrás do dock. | `m-dark-31-review-flipped.png` | `.grades` termina sob a `.dock` fixa |
| V15 | **Resultado no celular:** o 3º card (🔥 Sequência) é cortado pelo rodapé. | `m-dark-20-result.png` | `.result-stats` mais o `.foot` sticky |
| V16 | **Tela de vidas esgotadas com dois CTAs que competem** ("Tentar de novo" no meio e "Voltar à unidade" no rodapé), e o rodapé fica no meio da tela. | `m-light-60-fail.png` | `failLesson()` |
| V17 | **Alvos de toque menores que 44px:** `.brand` (114×30), botão de tema `#st-theme` (44×36), `✕` da lição `.icon-btn` (40×40), `.back` (123×37), `.native` "Nativo ↗" (75×33), `.say` (cerca de 25px de altura), links do Guia (20px de altura), checkbox de Ajustes (20×20). | auditoria `audit-m-dark.json` | ver os seletores citados |
| V18 | **Emojis como ícones** (dock 🗺️🧠📖⚙️, 🔊, 🐢, ❤️, 🔥, ⚡). Mudam de aparência entre iOS, Android e Windows e não têm peso visual consistente com o texto. | todas | `.dock button span`, `.spk` |
| V19 | **Tipografia `system-ui`:** a marca muda conforme o sistema e o peso 900 em tudo achata a hierarquia (título, opção e botão têm o mesmo "grito"). | todas | `body{font-family:system-ui…}` |
| V20 | **Custo visual no celular:** três blobs com `filter:blur(100px)` de 55vmax animados para sempre, mais `backdrop-filter` em cada card. Isso pesa em bateria e GPU no celular. | `.aurora i`, `.glass` | animação `float 24s infinite` |
| V21 | **Ao trocar de tema, a barra do sistema continua escura** (o `meta theme-color` fica fixo em `#070a14`). | tema claro no celular | `applyTheme()` não atualiza `<meta name="theme-color">` |

---

## 3. Bugs funcionais encontrados navegando

| # | O que fiz | O que esperava | O que aconteceu |
|---|---|---|---|
| B1 | Terminei a lição 1 | Os cartões novos aparecem na revisão depois de um intervalo | **"Revisar (12)" imediatamente**: os cartões nascem com `due: Date.now()`, então o aluno revisa logo em seguida o que acabou de ver (`finishLesson`) |
| B2 | Virei um cartão novo na revisão | Intervalos diferentes por nota | **"Difícil" e "Bom" mostram ambos "1 dia"** (`schedule()`: com reps=0, `g1 → max(1, round(1·1.2)) = 1` e `g2 → 1`). O botão "Difícil" não tem efeito real |
| B3 | Exercício "Monte a frase": toquei 1 palavra | "Verificar" só fica ativo com a frase completa | **Ativou com 1 palavra**, e verificar custa uma vida (`L.els.btn.disabled = chosen.length === 0`) |
| B4 | "Monte a frase" | Fichas neutras | As fichas trazem **maiúscula e pontuação** ("Et", "gutt,", "merci."), o que entrega a ordem. Vale normalizar e mostrar a pontuação só na resposta |
| B5 | Errei a frase montada | Ver a minha resposta e a correta lado a lado | Minha resposta fica com 25% de opacidade (V6) e não há diff |
| B6 | Celular iPhone, primeira visita | Dica discreta | A dica do iOS **bloqueou o clique** em "Começar lição" até eu tocar em "Entendi" (V13) |
| B7 | Cliquei num nó bloqueado e fui para a unidade | O toast some ao trocar de tela | O toast "Complete a unidade anterior" continua por cima da tela seguinte (`m-dark-05-unit.png`) |
| B8 | Página da unidade, "Frases de falantes nativos" | Tradução da frase | Aparece só a glosa da palavra-chave ("Exemplo com 'Moien' (manhã)"); **a frase em si não é traduzida**. Em "Moien" o exemplo usa o sentido de "manhã", o que contradiz "Olá" sem explicar |
| B9 | Ajustes, tema claro | Barra do navegador clara | Continua escura (V21) |
| B10 | Saída da lição pelo ✕ ou pelo dock | Diálogo do app | `confirm()` nativo, feio e bloqueante, sobretudo no PWA instalado |
| B11 | Lição com vidas esgotadas | Recomeçar de onde parei ou praticar só o que errei | Recomeça do zero com novo sorteio. Para iniciante isso pune e desmotiva |
| B12 | `aria-label="Vidas"` num `<span>` sem `role` | Leitor de tela diz "Vidas: 5" | O rótulo é ignorado e o leitor diz "coração vermelho 5" |

Sem erros de JavaScript no console, sem falhas de rede e com o service worker registrando normalmente.

---

## 4. Proposta de redesign

### 4.1 Direção visual: "Lëtzebuerg à noite": acolhedor, editorial e tátil
Hoje o app é um "SaaS genérico com aurora". Eu proponho que ele seja **inconfundivelmente luxemburguês**: o vermelho-branco-azul-celeste da bandeira, o **Roude Léiw** (leão vermelho listrado do brasão) como mascote e a geometria da Cidade Velha (pontes, casamatas, telhados de ardósia) como motivo gráfico.

**Paleta (tokens semânticos, AA garantido):**
```css
:root{ /* escuro, padrão */
  --bg:#0b1020; --surface:#131a2e; --surface-2:#1b2440; --line:#2a3555;
  --text:#f4f6fb; --text-2:#aab3cf;
  --lux-red:#ef3340; --lux-sky:#00a3e0; --lion:#ff5a5f;
  --brand:#2f7df6;           /* ação primária: azul mais profundo que o #00a3e0 */
  --on-brand:#fff;           /* 4,6:1 sobre #2f7df6 */
  --success:#2fd27a; --success-ink:#0b3d22; --success-bg:#0f2a1c;
  --danger:#ff5d6c;  --danger-ink:#4a0d14;  --danger-bg:#2e1216;
  --xp:#ffc94d; --streak:#ff8a3d;
  --r-sm:12px; --r-md:18px; --r-lg:28px;
  --font-ui:"Nunito", system-ui, sans-serif;
  --font-display:"Fraunces", Georgia, serif;
}
[data-theme=light]{
  --bg:#f7f5f0;  /* papel quente, não azul-gelo */
  --surface:#ffffff; --surface-2:#f0ede6; --line:#e2ddd2;
  --text:#14182a; --text-2:#545b73;
  --brand:#1d5fd6;           /* 5,9:1 com branco */
  --success:#147a43; --success-bg:#e3f6ea;   /* 5,3:1 */
  --danger:#c8283a;  --danger-bg:#fde8ea;    /* 5,2:1 */
}
```
- No tema claro, troco o "azul-gelo + aurora" por **papel quente**, como um caderno de estudo. É mais calmo para sessões longas e diferencia os temas de verdade.
- O azul da bandeira (#00a3e0) fica só para decoração, nunca como fundo de texto branco.

**Tipografia:**
- **Nunito** (700/800/900), arredondada e amigável, com ótimo suporte a ä ë é. É a escolha óbvia para um app de idioma gamificado.
- **Fraunces** (serifada variável) só nos títulos e na palavra luxemburguesa em destaque (`.big`). Isso dá ao app um toque "editorial europeu" e separa visualmente **o que é luxemburguês (serifa)** do **que é português/interface (sans)**. É um ganho pedagógico além de estético.
- Escala sugerida: 13 / 15 / 17 / 20 / 26 / 34 / 44. O peso 900 fica só no título; as opções ficam em 700.
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,800&family=Nunito:wght@600;700;800;900&display=swap" rel="stylesheet">
```
(Para o PWA offline: auto-hospedar os .woff2 e incluí-los no `NUCLEO` do `sw.js`.)

**Ícones:** trocar os emojis estruturais (dock, 🔊, 🐢, ❤️, ✕) por um set SVG único, como **Phosphor** (variante "fill/duotone") ou **Lucide**, embutido como `<symbol>`. Emojis ficam só no conteúdo (ícones de unidade, celebrações).

### 4.2 Melhorias priorizadas

**P0, corrigir já (alto impacto, baixo esforço)**

1. **Modo foco na lição:** esconder o cabeçalho e travar o layout em `100dvh`.
```css
body.in-lesson .top{display:none}
body.in-lesson main{padding-top:max(12px,env(safe-area-inset-top))}
.lesson{min-height:100dvh;display:grid;grid-template-rows:auto 1fr auto}
.ex-box{overflow:auto;padding-bottom:16px}
.foot{position:sticky;bottom:0;margin:0 calc(50% - 50vw);padding:16px max(var(--pad),calc(50vw - 360px)) calc(16px + env(safe-area-inset-bottom))}
@media (max-height:700px){.opt{padding:12px 14px}.prompt{padding:14px 16px;margin-bottom:16px}}
```
Isso corrige V1, V2, V3 e V15 de uma vez (o rodapé passa a ocupar a largura toda, como no Duolingo).

2. **Feedback de acerto e erro completo:** cor no botão, estado no campo, diff e chips legíveis.
```css
.foot.ok{background:var(--success-bg);border-top:2px solid var(--success)}
.foot.bad{background:var(--danger-bg);border-top:2px solid var(--danger)}
.foot.ok .fb strong{color:var(--success)} .foot.bad .fb strong{color:var(--danger)}
.foot.ok .btn.primary{background:var(--success);color:var(--success-ink);box-shadow:0 5px 0 color-mix(in srgb,var(--success) 55%,#000)}
.foot.bad .btn.primary{background:var(--danger);color:#fff;box-shadow:0 5px 0 color-mix(in srgb,var(--danger) 55%,#000)}
.tinput.right{border-color:var(--success)} .tinput.wrong{border-color:var(--danger);animation:shake .4s}
.line .chip:disabled{opacity:1}           /* a resposta do aluno continua legível */
.bank .chip:disabled{opacity:.35}
```
E no texto do rodapé, um **diff** palavra a palavra: o que estava certo em verde, o que faltou sublinhado, mais um botão 🔊 para ouvir a resposta correta.

3. **Contraste AA no tema claro:** usar os tokens `--success`/`--danger`/`--brand` escuros acima e trocar `.btn.primary` para fundo `--brand` (o gradiente fica no hover). Corrige V9.

4. **Hover só em dispositivos com hover real:**
```css
@media (hover:hover){ .opt:hover:not(:disabled){…} .node:hover .node-icon{…} .dock button:hover{…} }
```

5. **Alvos de toque de no mínimo 44px:** `.icon-btn, #st-theme, .back, .native{min-height:44px;min-width:44px}`, `.say{padding:8px 2px}` e links do Guia em lista com `padding:10px 0`. A dica do iOS deve aparecer **só na tela inicial e uma única vez**, nunca na lição; em vez de caixa fixa, pode virar um card dentro do fluxo.

6. **Corrigir a revisão espaçada visível (B1, B2):** cartão novo com `due = agora + 10 min` (ou só no dia seguinte), "Difícil" com reps=0 em 10 min ou 1 dia e "Bom" em 1 dia (ou 3 dias). Considerar **FSRS** no lugar de SM-2. Os botões `.grades` precisam de `padding-bottom` que libere o dock (V14).

**P1, redesign estrutural**

7. **Tela inicial "Hoje" em vez de hero de marketing.** O aluno já está convencido e não precisa de "Vamos falar luxemburguês?" todo dia. A primeira dobra deve ter:
   - um card compacto com a **próxima lição** ("A1 · 3 de 10 · Números", com botão grande "Continuar");
   - uma linha com 🔥 sequência, a meta diária em anel pequeno e o número de cartões para revisar;
   - a trilha começando logo abaixo, **com rolagem automática até o nó atual** (`scrollIntoView({block:'center'})`).

8. **Trilha com ritmo e marcos.** Usar `inset-inline` sinuoso com uma linha SVG ligando os nós (o "caminho"), **baú/checkpoint a cada 5 unidades** e **um marco ilustrado por nível** (A1 = Gëlle Fra, A2 = Ponte Adolphe, B1 = Casamatas do Bock, B2 = Vianden, C1 = Kirchberg). Unidades bloqueadas aparecem em contorno com o ícone visível, sem cadeado e sem cinza chapado: assim o aluno sente vontade de chegar lá. Opcional: colapsar os níveis futuros ("B1 · 10 unidades ▸").

9. **Componente "palavra luxemburguesa":** toda palavra em lb aparece em Fraunces, com sublinhado pontilhado tocável (🔊), tooltip com artigo, gênero e plural e uma cor por gênero (de = azul, d' feminino = vermelho, d' neutro = verde). Isso faz a gramática "entrar pelos olhos".

10. **Tela "Eu" / Perfil, que hoje não existe.** Calendário de sequência (heatmap de 12 semanas), palavras dominadas e em aprendizado, tempo de escuta, XP por semana, nível CEFR estimado, além de **exportar e importar progresso** (hoje o progresso "fica salvo apenas neste navegador": um telefone perdido apaga meses). O dock vira Hoje · Trilha · Revisar · Eu, com o Guia dentro de Trilha/Unidade e os Ajustes dentro de "Eu".

11. **Resultado da lição útil:** além de XP e precisão, mostrar a **lista das palavras que você errou**, com 🔊 e botão "Praticar estas 3". O botão principal deve ser "Próxima lição ▸", e "Voltar" vira secundário.

12. **Vidas mais gentis:** com 0 vidas, oferecer "Revisar os erros e continuar", sem recomeçar do zero (B11). Os corações viram ícones SVG que "quebram" com animação.

13. **Diálogos próprios** no lugar de `confirm()`: um bottom-sheet "Sair? Você perde o progresso desta lição", com "Continuar estudando" em destaque.

14. **Desempenho e conforto:** a aurora passa a ser estática (gradiente sem `blur` animado) quando `navigator.hardwareConcurrency <= 4` ou na lição. `backdrop-filter` só no cabeçalho e no dock. Atualizar `meta[name=theme-color]` em `applyTheme()`. Opção "seguir o sistema" usando `prefers-color-scheme`.

15. **Microinterações com som e háptica:** um "plim" curto no acerto e um "tum" grave no erro (opcional, desligável), `navigator.vibrate(15)` no Android ao errar, e a barra de progresso com "combo" (brilha mais forte a cada 3 acertos seguidos).

### 4.3 Ideias ousadas (o que torna o Moien memorável)

1. **"Léiw", o leão do brasão, como mascote vivo.** Um leão vermelho listrado de azul e branco (como no brasão), desenhado em SVG simples e animado com CSS. Ele reage aos acertos, boceja quando a sequência está em risco e **fala sempre em luxemburguês com legenda em português**. Assim ele ensina frases de reação ("Gutt gemaach!", "Net schlëmm!", "Allez, nach eng Kéier!") que viram vocabulário real. Ninguém mais tem um leão luxemburguês, e isso vira a identidade.

2. **"Mäi Dag zu Lëtzebuerg": a trilha como mapa do país.** Em vez de uma coluna abstrata, a trilha é um **mapa ilustrado de Luxemburgo** que você percorre: começa no aeroporto de Findel (A1 Saudações), passa pela Gare, pelo café na Grand-Rue, pelo Kirchberg (trabalho, B1), por Vianden e pelo Mullerthal (B2), e chega à Chambre des Députés (C1, política). Cada lugar desbloqueado ganha cor e uma foto/ilustração, mais um "cartão-postal" colecionável com uma frase nativa gravada. O progresso vira uma viagem, e o conteúdo cultural entra sem esforço.

3. **"Moien-Moment": o ritual diário de 60 segundos.** Ao abrir o app pela primeira vez no dia, uma tela cheia, linda, com **uma frase do dia falada por um nativo (LOD)**, a tradução escondida (tocar para revelar) e um botão "Repita comigo 🎙️" que grava e toca as duas vozes lado a lado (o app já tem gravador no Guia, mas escondido). É curto, sensorial e repetível, o "café da manhã" do hábito. Pode virar widget e notificação do PWA ("Moien, Isaac! Är Phrase vum Dag wart").

---

## 5. Meu ponto de vista (em primeira pessoa)

Minha tese é que **o Moien já tem bom gosto, mas ainda não tem "jeito de produto"**. Quem fez sabia o que é bonito (vidro, aurora, botões 3D, gradiente), mas tratou cada tela como uma página bonita, e não como um **ritual repetido todos os dias com o polegar, num celular, cansado, no ônibus**. Quando eu testo do jeito que o Isaac vai usar, num iPhone, os problemas que aparecem não são de "estética" e sim de **ergonomia**: o rodapé cobre a resposta, o cabeçalho rouba espaço, a dica de instalação bloqueia o botão, a nota da revisão fica atrás do dock, o erro não mostra onde você errou. Para aprender rápido, o momento mais importante do app é **os 2 segundos depois de errar**, e hoje esse é o momento mais fraco do design. Se eu tivesse um único dia de trabalho, eu gastaria nos P0 1–6, e não em fonte nova nem mascote.

Ao mesmo tempo, acho que "bonito" para o Isaac não deve significar "mais efeitos", e sim **identidade**. Hoje o app poderia ser de qualquer idioma: troque a bandeira e vira um app de holandês. O leão, o mapa do país, a serifa para o luxemburguês e o papel quente no tema claro são escolhas que fazem ele sentir que está **entrando em Luxemburgo** toda vez que abre o app. Esse afeto é combustível de motivação, e por isso considero essas escolhas investimentos pedagógicos, não firulas.

Onde espero discordância:
- **O pedagogo** vai dizer que eu exagero na gamificação (mapa, cartões-postais, mascote) e que o tempo de desenvolvimento deveria ir para conteúdo, produção oral e input compreensível. Concordo que conteúdo vem antes, mas defendo que o feedback rico (diff, áudio da resposta correta, lista de erros) é ao mesmo tempo design e pedagogia.
- **O linguista nativo** provavelmente vai criticar minha ideia de colorir os gêneros (o luxemburguês tem artigos que mudam com o caso e com a regra do N, e cores simplificam demais) e pode achar o mascote "infantil". Também vai apontar que as frases de exemplo precisam de tradução fiel, e nisso concordamos (B8).
- **O engenheiro de QA** vai querer que eu não troque a fonte do sistema por web fonts (peso, offline, layout shift) nem adicione um mapa ilustrado pesado. Aceito: auto-hospedar 2 arquivos woff2 com subset e um SVG leve, com orçamento de menos de 150KB.
- **O coach de motivação** deve amar a sequência, o Moien-Moment e o leão, mas pode querer **mais pressão** (vidas, rankings, notificações). Aí eu discordo: para um adulto aprendendo sozinho, punição (recomeçar do zero ao perder vidas) gera abandono. Prefiro **mais celebração do que punição**.

---

### Screenshots mais importantes
- `/tmp/claude-0/s/412121032580/scratchpad/conselho/design/shots/m-dark-01-home.png`: hero ocupa a dobra, dica do iOS por cima, ponto do logo descolado
- `/tmp/claude-0/s/412121032580/scratchpad/conselho/design/shots/m-dark-02-home-full.png`: trilha de 48 nós cinzas
- `/tmp/claude-0/s/412121032580/scratchpad/conselho/design/shots/m-dark-06-lesson-with-ios-tip.png`: dica e toast cobrindo a lição, hover grudado na opção 1
- `/tmp/claude-0/s/412121032580/scratchpad/conselho/design/shots/m-dark-10-ex02-lb2pt-WRONG.png`: rodapé cobre a 4ª opção (a resposta correta)
- `/tmp/claude-0/s/412121032580/scratchpad/conselho/design/shots/m-dark-10-ex04-order-WRONG.png`: resposta montada ilegível (25% de opacidade)
- `/tmp/claude-0/s/412121032580/scratchpad/conselho/design/shots/m-light-10-ex04-type-WRONG.png`: erro digitado sem estado visual
- `/tmp/claude-0/s/412121032580/scratchpad/conselho/design/shots/m-light-10-ex03-type-right.png`: verde de acerto com 1,8:1 no tema claro
- `/tmp/claude-0/s/412121032580/scratchpad/conselho/design/shots/m-light-60-fail.png`: lbar escondida, CTAs duplicados
- `/tmp/claude-0/s/412121032580/scratchpad/conselho/design/shots/m-dark-31-review-flipped.png`: notas atrás do dock, "Difícil" igual a "Bom"
- `/tmp/claude-0/s/412121032580/scratchpad/conselho/design/shots/m-dark-20-result.png`: card de sequência cortado
- `/tmp/claude-0/s/412121032580/scratchpad/conselho/design/shots/d-light-10-ex02-pt2lb-WRONG.png` e `d-dark-20-result.png`: rodapé "flutuante" de 784px no desktop
- `/tmp/claude-0/s/412121032580/scratchpad/conselho/design/shots/d-dark-05-unit-full.png`: página da unidade (bom conteúdo; frases nativas sem tradução)
- Auditoria de toque: `/tmp/claude-0/s/412121032580/scratchpad/conselho/design/audit-m-dark.json`
