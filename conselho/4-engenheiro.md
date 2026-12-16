# Conselho Moien — Parecer do Engenheiro Front-end Sênior / QA

> Escopo: todo o JS de `index.html` (linhas 299–1354), `pwa.js`, `sw.js`, `manifest.webmanifest`, `audio/*.js` e os 660 arquivos de áudio. Testei de verdade: servidor local, Playwright/Chromium (desktop, iPhone 13 emulado, CPU 6× mais lenta, rede 3G lenta, modo offline), lições inteiras acertando e errando, recarregamento, tema, teclado, revisão espaçada, service worker e relógio simulado (virada de dia e horário de verão).
> Nada foi alterado no repositório. Tudo o que gerei está em `/tmp/claude-0/s/412121032580/scratchpad/conselho/qa/`.

## 0. Resumo executivo

- **A base é boa.** Nenhum erro no console, nenhum 404, nenhum XSS explorável. **Todos os 660 áudios citados existem e não há arquivo órfão.** Toda frase que o app fala tem áudio gravado: 113 de falantes nativos (LOD) e 285 da voz sintética Piper. A sequência de dias (streak) sobrevive à meia-noite e ao horário de verão. O site em produção é idêntico ao repositório.
- **Bugs reais encontrados: 17.** 2 altos visíveis hoje, 2 altos "latentes" (estouram assim que o curso crescer), 7 médios e 6 baixos.
- **Os dois mais graves que o Isaac vê hoje:**
  1. No iPhone, a dica "Instalar o Moien" cobre o botão **"Começar lição"** e as alternativas 3 e 4 da lição.
  2. **13% das "frases de falantes nativos" (37 de 277) estão com o texto corrompido**: a frase do LOD veio colada com a paráfrase do dicionário, às vezes com o marcador "EGS".
- **Os dois latentes:**
  1. O progresso da revisão espaçada é guardado pela *posição* da palavra na lista (`"a1-1|3"`). Basta inserir uma palavra numa unidade para os cartões passarem a mostrar outras palavras.
  2. Inserir uma unidade nova faz unidades já concluídas aparecerem **bloqueadas**.
- **Todas as correções estão prontas e testadas.** Rodei o script `qa/aplicar_correcoes.py` numa cópia, executei de novo a bateria E2E e tudo passou. O diff está em `qa/correcoes.diff` (245 linhas alteradas).

---

## 1. Como testei (reprodutível)

| Script (em `qa/`) | O que faz |
|---|---|
| `analise.js` | Integridade de dados: confere se cada `data-say`, vocabulário, PRON e exemplo tem áudio, se o arquivo existe no disco, órfãos, duplicatas e frases suspeitas |
| `e2e.js` | Fluxo completo: lição 100% certa (metade por teclado: teclas 1–4 e Enter), lição reprovada (5 erros), recarregar, tema, revisão, SW, offline, desempenho |
| `e2e2.js` | Relógio simulado (23:50 → 00:10, horário de verão de 29/03), iPhone 13, áudio offline nunca tocado, duplo clique, FPS com CPU 6× |
| `e2e_patched.js` | Valida cada correção na cópia corrigida (migração, desbloqueio, duplo clique, normalização, revisão, exportar/importar, baixar áudios e tocar offline, iPhone) |
| `aplicar_correcoes.py` | **Aplica todas as correções** com substituições exatas e verificadas (`python3 aplicar_correcoes.py /caminho/do/repo`) |
| `correcoes.diff` | O mesmo conteúdo em diff unificado |

**Números medidos**

- **Transferência na primeira visita:** ~158 KB sem compressão. Em produção, com gzip, o `index.html` cai para 33,8 KB.
- **Carregamento local:** DOMContentLoaded em 176 ms.
- **Celular simulado (3G lento + CPU 6×):** load em 1,4 s, LCP em 380 ms. Ótimo.
- **FPS ocioso na tela inicial (CPU 6×):** 45 com a "aurora" e 55 sem ela.
- **Áudio:**
  - `audio/piper` tem 16 MB em WAV PCM sem compressão (~54 KB por frase).
  - Em AAC 32 kbps, o mesmo arquivo de teste foi de 72.748 para **8.064 bytes (−89%)**.
  - `audio/lod` tem 9,5 MB.
- **Cache HTTP:** o GitHub Pages serve tudo com `cache-control: max-age=600`.

---

## 2. Bugs, por gravidade

As linhas citadas se referem ao arquivo **original**.

### 🔴 ALTO

#### B1. A dica de instalação do iPhone cobre o botão "Começar lição" e as respostas
- **Onde:** `pwa.js:58-75` cria `.pwa-dica`, fixa a 96 px do rodapé (`index.html:43`). `body{padding-bottom:110px}` (linha 31) não compensa os ~124 px de altura da dica.
- **Como reproduzir:**
  1. Abra no Safari do iPhone (ou no Playwright com `devices['iPhone 13']`).
  2. Abra uma unidade e role até o fim: o centro do botão "Começar lição" fica **embaixo da dica** (`elementFromPoint` devolve a dica).
  3. Na lição, a dica cobre as alternativas 3 e 4. Captura: `qa/iphone-licao.png`.
- **Causa:** a caixa é `position:fixed` e fica visível em todas as telas até o usuário tocar "Entendi"; o espaço do rodapé não leva a altura dela em conta.
- **Correção (CSS, `index.html` após a linha 45):**
  ```css
  body.in-lesson .pwa-dica,body.in-lesson .pwa-instalar{display:none}
  body:has(.pwa-dica){padding-bottom:250px}
  ```
  Validado: com a correção, o centro do CTA é o próprio botão e a dica fica `display:none` durante a lição (`qa/iphone-licao-corrigido.png`).

#### B2. 37 frases "de falantes nativos" com texto corrompido (`audio/exemplos.js`)
- **Exemplos:**
  - `"EGS du bass net hei, fir brong ze ginn! seet een zu engem, deen net effikass schafft."`
  - `"Mir gesinn eis en Donneschdeg mir gesinn eis nächsten Donneschdeg."`
- **Causa:** a coleta do LOD juntou a frase-exemplo com a paráfrase explicativa do dicionário. "EGS" é o rótulo de expressão idiomática do LOD.
- **Efeitos:** o texto não bate com o áudio, que lê só a frase. O aluno vê uma frase agramatical apresentada como "exemplo real". Há ainda expressões idiomáticas avançadas (por exemplo "dat Blot vum Himmel léien") num A1 de cores.
- **Correção:** `aplicar_correcoes.py` traz o mapeamento manual das 37 frases para a forma limpa, por exemplo `"Du bass net hei, fir brong ze ginn!"`. Os ids de áudio não mudam.
- **Sugestão extra:** guardar a paráfrase num campo `expl` e mostrá-la como explicação em vez de descartá-la. Pedir ao linguista que revise os idiomatismos em unidades A1/A2.

### 🟠 ALTO (latente: estoura quando o conteúdo crescer até o C1)

#### B3. Cartões de revisão guardados pela posição da palavra na lista
- **Onde:** `index.html:1052` (`k = u.id + "|" + i`) e `getItem` (613-618).
- **Como reproduzir:** conclua a unidade a1-1 e depois insira uma palavra no início de `a1-1.vocab`. Todos os cartões da unidade passam a mostrar a palavra seguinte, com o histórico de outra.
- **Efeito colateral hoje:** 24 expressões aparecem em duas unidades (`d'Brout`, `d'Gare`, `de Bus`, `Mäi Kapp deet wéi.`…) e viram **dois cartões independentes** da mesma palavra.
- **Correção:**
  - Usar a própria expressão como chave (`state.srs["d'Brout"]`).
  - Criar um esquema versionado (`state.v = 2`) com migração automática: converte `"a1-1|3"` para a expressão e, se houver duplicata, mantém o cartão com o maior intervalo.
  - `getItem` passa a ser um índice `Map`.
  - **Aplicar ANTES de qualquer edição de conteúdo**, porque a migração depende de os índices atuais ainda valerem. Validado: `{"a1-4|4","a1-7|2"}` → `"d'Kand"` (mesclado).
  ```js
  const SCHEMA = 2;
  function migrate(s){
    if (!s.v || s.v < 2){
      const srs = {};
      for (const [k, card] of Object.entries(s.srs || {})){
        if (!card || typeof card !== "object") continue;
        const [uid, idx] = k.split("|");
        const u = ALL.find(x => x.id === uid);
        const v = u && /^\d+$/.test(idx || "") ? u.vocab[Number(idx)] : null;
        const nk = v ? v[0] : k;
        if (!srs[nk] || (card.interval || 0) > (srs[nk].interval || 0)) srs[nk] = card;
      }
      s.srs = srs; s.v = 2;
    }
    return s;
  }
  // load(): const st = { ...defaults(), ...migrate(s) };   // migrar ANTES de mesclar com defaults (que já tem v:2)
  ```

#### B4. Unidade já concluída aparece bloqueada quando se insere uma unidade nova antes dela
- **Onde:** `index.html:611`.
- **Como reproduzir (simulado):** com `done` = a1-1..a1-8, exceto a1-5. Resultado: `a1-6:done+LOCKED`. O nó aparece com ✓ e cadeado, e o clique responde "Complete a unidade anterior".
- **Correção:**
  ```js
  const isUnlocked = gi => state.unlockAll || gi === 0 || !!state.done[ALL[gi].id] || !!state.done[ALL[gi - 1].id];
  ```

### 🟡 MÉDIO

#### B5. Normalização da resposta digitada
- **Onde:** `index.html:585`.
- **Problemas:**
  1. **Sem NFC.** Teclados do macOS/iOS e textos colados podem gerar `ë` decomposto (e + ¨). Resultado: uma resposta **certa** recebe "Atenção aos acentos" (teste `nfd → OK+aviso`).
  2. `‘` (U+2018) e `ʼ` (U+02BC) não viram `'`, então `d‘Gare` é **recusado**.
  3. `Rendez vous` é recusado para `Rendez-vous`.
  4. Nenhuma tolerância a um único erro de digitação: `Moien wei geet et` sai como "errado" com perda de vida.
- **Correção:**
  ```js
  const norm = s => s.normalize("NFC").toLowerCase().replace(/[’‘ʼ`´]/g, "'").replace(/[.,!?;:"«»“”„()…]/g, " ").replace(/-/g, " ").replace(/\s+/g, " ").trim();
  ```
  Somar a isso uma função `lev()` (distância de edição) que aceita 1 erro em respostas com 6 caracteres ou mais, como "quase". Ver B6.

#### B6. Acento errado conta como acerto total
- **Onde:** `index.html:1017`. `strip()` remove todos os diacríticos, então `Ech hatt gar` vale como `Ech hätt gär`. Mas *hatt* (ela) ≠ *hätt* (teria): **o ä muda o sentido** em luxemburguês.
- **Correção aplicada:** continua contando como acerto, para não frustrar, mas como "Quase!". Não soma o XP de primeira tentativa e mostra a forma correta (`almost` em `check()`).

#### B7. Autoplay bloqueado faz cair na voz robótica alemã
- **Onde:** `index.html:702-705` e as falas automáticas por `setTimeout(…,300)` nas linhas 936, 951 e 1151.
- **Causa:**
  - Qualquer erro de `play()` diferente de `AbortError` cai em `speechSynthesis`. Isso inclui `NotAllowedError`, que o Safari do iPhone dá com frequência quando o áudio não nasce direto do toque.
  - Sem voz `lb`, `speechSynthesis` usa voz alemã ou a padrão (português!), o que ensina a pronúncia errada.
  - Offline, áudio ainda não baixado → mesma coisa.
  - Ao sair da tela, o `setTimeout` agendado continua e o áudio da tela anterior toca.
  - `go()` não chama `stopAudio()`.
- **Correção:**
  - Em `NotAllowedError`, mostrar o toast "Toque em 🔊 para ouvir".
  - Offline, mostrar "ainda não baixado".
  - `speakLater()` com `clearTimeout`.
  - `go()` passa a chamar `clearTimeout(speakTimer); stopAudio();`.

#### B8. Duplo clique em "Verificar" pula a correção
- **Onde:** `index.html:1002`.
- **Como reproduzir:** marque uma resposta errada e dê duplo clique em Verificar. O feedback vermelho nem aparece e o exercício seguinte já carrega (teste: `idx 1, state answer`). No celular, um toque duplo nervoso faz o mesmo.
- **Correção:**
  ```js
  if (L.state === "answered"){ if (performance.now() - (L.answeredAt || 0) > 400) advance(); return; }
  // … e ao responder: L.state = "answered"; L.answeredAt = performance.now();
  ```

#### B9. Service worker: rede primeiro, sem limite de tempo
- **Onde:** `sw.js:72-88`.
- **Causa:** com Wi-Fi ruim (metrô, trem para Esch…), o app fica com **tela branca** até a rede desistir (30–60 s), mesmo tendo cópia em cache.
- **Correção:**
  - A rede corre em paralelo e, se não responder em 3 s, entra a cópia do cache.
  - A resposta da rede atualiza o cache em segundo plano (`evento.waitUntil`).
  - `VERSAO` vira `moien-v2`.
  - Trecho completo no diff.

#### B10. Áudio offline não existe de verdade
- **Onde:** `sw.js:3-16` (pré-cache).
- **Causa:** só o núcleo do app vai para o cache. Teste: offline, `honnert` (nunca tocado antes) dá "Failed to fetch". O app promete funcionar offline, mas a parte mais importante, ouvir, falha.
- **Correção aplicada:** botão **"📥 Baixar áudios (offline)"** em Ajustes.
  - Busca os 655 arquivos de 6 em 6, através do próprio SW, que já guarda tudo em `moien-audio-v1`.
  - Validado: 655 arquivos no cache e `honnert` toca offline com status 200.
  - Converta antes o Piper para AAC (B17) para baixar ~11 MB em vez de ~25 MB.

#### B11. O progresso só existe no localStorage deste navegador
- **Onde:** `index.html:1278`.
- **Riscos:**
  - O Safari apaga dados de sites **não instalados** após 7 dias sem uso (ITP).
  - Trocar de celular ou limpar dados = perder tudo.
  - Não há backup.
- **Correção aplicada:**
  - `navigator.storage.persist()` ao concluir lições.
  - Botões **"⬇️ Exportar progresso"** (JSON) e **"⬆️ Importar progresso"** (valida o formato, pede confirmação e passa pela migração).
  - Ambos testados.
  - Em `load()`, também é validado o que vem do armazenamento (`goal`, `rate`, `done`). Antes, `goal:0` gerava NaN no anel da meta.

### 🔵 BAIXO

#### B12. Foco se perde ao navegar
`render()` (741-756) troca o conteúdo e o foco fica num botão que não existe mais. Teclado e leitor de tela recomeçam do topo. **Correção aplicada:** depois de qualquer navegação, o foco vai para o `h1` / `.q-title` (`tabindex=-1`).

#### B13. Verso do cartão de revisão é lido antes de virar
Linha 1132: o leitor de tela lê a tradução **antes** de "Mostrar resposta", o que estraga a recordação ativa. **Correção:** `aria-hidden` + `inert` no verso até virar, e `inert` na frente depois de virar.

#### B14. Vidas sem número para o leitor de tela
Linha 877: `aria-label="Vidas"` num `<span>` esconde o número de vidas. **Correção:** `role="img"` + `aria-label="4 vidas"`, atualizado em `updateBar()`.

#### B15. Tema claro pisca escuro e a barra do celular fica escura
Linhas 2 e 621: `data-theme="dark"` vem fixo no HTML e o JS só roda no fim do `body`, então o tema claro pisca escuro. `meta theme-color` também não acompanha o tema. **Correção:** script de 1 linha no `<head>` que lê o tema salvo, e `applyTheme()` atualiza `theme-color`.

#### B16. Problemas menores de interação, revisão e desempenho
- **Hover "grudado" no toque:** no celular, `.opt:hover` (179) deixa a alternativa da posição tocada com borda azul no exercício seguinte, parecendo selecionada. **Correção:** `@media (hover:hover)`.
- **"De novo" não volta na mesma sessão** (linhas 1137-1142): o cartão só volta em 10 min, depois do fim da fila. **Correção aplicada:** o cartão volta ao fim da fila (no máximo 3×).
- **Aurora pesada:** 3 círculos de 55 vmax com `blur(100px)` animados sem parar custam ~10 FPS em celular fraco e gastam bateria. **Correção:** em telas ≤ 640 px ou com movimento reduzido, a animação para e o blur cai para 70 px.

#### B17. Itens sem patch (recomendações)
- **Converter `audio/piper/*.wav` para AAC/m4a:** −89%, de 16 MB para ~1,8 MB. Comando:
  ```bash
  cd audio/piper && for f in *.wav; do ffmpeg -loglevel error -y -i "$f" -c:a aac -b:a 32k -ac 1 "${f%.wav}.m4a" && rm "$f"; done
  # depois: em audio/tts.js troque  "ext": "wav"  por  "ext": "m4a"
  ```
  O SW já trata `.m4a` (`EXT_AUDIO`).
- **Conteúdo inconsistente:** `Kéins du mer hëllefen?` (b1-3, linha 427) e `Kéints du mer hëllefen?` (outra unidade) têm a mesma tradução. A forma padrão é *kéints*. Confirmar com o linguista.
- **Texto luxemburguês sem `lang="lb"`:** o leitor de tela pronuncia em português. Adicionar `lang:"lb"` em `promptBox`, `.vt b`, `.flash .big` e `.say`.
- **XP de revisão repetida:** "Praticar de novo" dá XP cheio de novo (dá para inflar XP). Reprovar uma lição dá 0 XP e não conta para a sequência. Decisão para o coach de motivação.
- **Mensagens e restos de código:** `voiceStatus()` diz "113 palavras e frases" e "o resto usa a voz do navegador", mas na verdade há outras 285 frases com voz Piper. `defaults().speaker:"doreen"` é resto de versão antiga.
- **Exercício "Monte a frase":** aceita só uma ordem e entrega pistas (maiúscula inicial, vírgula grudada). Não é bug, mas limita o treino de V2. Ver arquitetura.
- **`manifest.webmanifest`:**
  - `"orientation":"portrait"` trava tablets.
  - Faltam `screenshots`, que dão uma instalação mais bonita no Android.
  - Faltam `shortcuts` ("Revisar", "Continuar").
- **Links do Forvo:** `forvoWord()` põe a palavra em minúsculas (`/word/mamm/`). Substantivos luxemburgueses são maiúsculos no Forvo. Vale testar se os links abrem a palavra certa (não verifiquei, porque o site bloqueia robôs).

### Itens que verifiquei e estão OK
- **XSS:** `innerHTML` só recebe as notas estáticas do curso e o texto fixo do `pwa.js`; o que vem do usuário vai por `textContent`/`setAttribute`. Ao implementar a importação, valide o JSON (já feito no patch).
- **Áudio:** os 660 arquivos citados existem, nenhum órfão, nenhum arquivo vazio; cobertura de 100% das falas.
- **Sequência e meta diária:** usam a data local. Testado em 23:50 → 00:10 (sequência 1 → 2), na virada do horário de verão (29/03) e com 2 dias sem estudar (volta a 0).
- **Pontuação da lição:**
  - Uma lição 100% certa dá 10×10 + 20 = 120 XP, e esse valor persiste após recarregar.
  - Corações: 5 erros → "Quase lá!" com "Tentar de novo".
  - A barra de progresso considera as repetições.
- **Service worker:** escopo `/moien/` correto. Na faixa de bytes (`Range`/206) para o Safari, as faixas do formato `bytes=N-` e `bytes=-N` estão tratadas corretamente. `clients.claim` + `skipWaiting` OK.
- **Ícones:** existem e têm os tamanhos declarados (192, 512, maskable 512, apple 180, favicon 64).
- **Memória:** sem vazamento relevante. Os ouvintes globais são registrados uma vez e o `Audio` anterior é pausado e descartado. Só o `objectURL` da gravação não é revogado ao sair do Guia (desprezível).

---

## 3. Arquitetura: um `index.html` de 108 KB aguenta até o C1?

**Não por muito tempo.** Hoje são 48 unidades e 383 itens em ~250 linhas de conteúdo dentro de template strings. Para um C1 de verdade, com 2–4 mil itens, textos, diálogos e áudios por frase, o arquivo passaria de 1 MB. Haveria conflitos de edição, nenhuma validação de conteúdo e uma lógica de 1 000+ linhas sem testes. O problema principal nem é o peso (o gzip resolve), e sim **conteúdo e código misturados, sem IDs estáveis e sem testes**.

### Proposta sem build (continua estático no GitHub Pages)

```
moien/
  index.html            ← só a casca (~3 KB) + <script type="module" src="js/app.js">
  css/app.css
  js/
    app.js              ← rotas/telas
    state.js            ← load/save/migrate (schema versionado), export/import
    srs.js              ← agendador (trocar o SM-2 caseiro por FSRS: ts-fsrs é ESM, dá para "vendorizar")
    audio.js            ← speak, fila, desbloqueio iOS, offline
    exercises/*.js      ← um módulo por tipo de exercício (fácil acrescentar ditado, cloze, fala…)
    text.js             ← norm, lev, comparação tolerante
  content/
    index.json          ← níveis e ordem das unidades
    a1/a1-01-saudacoes.json … c1/…   ← carregados sob demanda (fetch) por nível
  audio/…
  tests/                ← node --test (funções puras) + playwright (fumaça)
  tools/check-content.mjs  ← o meu analise.js: áudio faltando/órfão, IDs duplicados, frases suspeitas
```

- **IDs estáveis por item.** Cada item ganha `id: "a1-01.moien"`, e o progresso nunca mais depende da posição na lista (B3/B4 resolvidos na raiz).
- **ES Modules nativos.** Todos os navegadores atuais suportam e não exigem bundler. Com `<link rel="modulepreload">`, o carregamento fica igual ao de hoje.
- **Conteúdo em JSON validado.** Um GitHub Action roda `tools/check-content.mjs` + `node --test` + uma fumaça Playwright a cada push. Assim o próximo agente que acrescentar conteúdo não quebra nada sem perceber.
- **Service worker:**
  - Lista de pré-cache gerada por `tools/gen-sw-list.mjs` (opcional) ou mantida à mão com `VERSAO` que muda a cada deploy.
  - Áudio sob demanda, mais "Baixar nível para offline", nível a nível.
  - Aviso "Nova versão disponível, toque para atualizar".
- **Progresso:**
  1. Já no patch: export/import em JSON e `storage.persist()`.
  2. Próximo passo: "código de transferência" (JSON comprimido em base64 num QR code ou link) para levar o progresso do PC para o celular.
  3. Sincronização na nuvem opcional, sem servidor próprio: Gist privado via token pessoal, ou Supabase/Firebase grátis. Só faz sentido se o Isaac usar mais de um aparelho.
- **Registro de eventos local.** Guardar cada resposta (item, tipo, acerto, tempo) num IndexedDB permite:
  - uma tela "minhas palavras difíceis";
  - estatísticas reais;
  - alimentar a revisão espaçada por habilidade: ouvir ≠ ler ≠ escrever.
- **Exercícios novos que a arquitetura modular facilita:**
  - ditado (ouvir → escrever);
  - cloze em frases do LOD;
  - "Monte a frase" que aceita as ordens válidas;
  - fala com gravação comparada lado a lado. Já existe no Guia; leve isso para dentro da lição.

---

## 4. Meu ponto de vista (em primeira pessoa)

Minha tese é simples: **para aprender rápido, o app precisa primeiro merecer confiança.** Aprender língua é repetir milhares de vezes, e cada repetição depende de três coisas que o código hoje trata como secundárias:

- o áudio certo tocar na hora certa;
- a correção ser justa;
- o progresso nunca se perder.

Se o Isaac perde a sequência porque o Safari apagou o localStorage, se ouve uma voz alemã robótica porque o iPhone bloqueou o autoplay, ou se lê "EGS … mir gesinn eis nächsten Donneschdeg" como "exemplo de nativo", ele aprende errado ou desiste. Nenhuma das duas coisas aparece num print bonito. Por isso pus no topo os bugs de dados (B2, B3, B4) e os de iPhone (B1, B7), acima de qualquer melhoria visual.

A boa notícia é que a base é limpa:

- **Áudio:** todo áudio citado existe e nada sobra no disco.
- **Segurança:** nenhum XSS.
- **Desempenho:** ótimo.
- **Código:** a função `h()` deixa o código legível.

Eu **não** reescreveria tudo agora. A ordem que defendo:

1. Aplicar o patch, com a migração do esquema **antes** de mexer em qualquer conteúdo.
2. Converter o Piper para m4a.
3. Separar conteúdo (JSON com IDs) de código (módulos) e colocar o verificador de conteúdo no CI.
4. Só então crescer até o C1.

Crescer o conteúdo antes do passo 3 é empilhar dívida em cima do B3.

**Onde espero discordância:**

- **Designer.** Vai querer mais animação, vidro e brilho. Eu medi que a aurora sozinha custa ~20% dos quadros num celular fraco. Proponho beleza "barata": tipografia, cor, micro-interações em CSS e nada de blur gigante animado o tempo todo.
- **Coach de motivação.** Vai pedir mais gamificação: ligas, notificações, baús. Concordo com notificações e com a sequência; elas exigem um SW mais robusto, e o patch adianta isso. Mas sou contra XP que se infla repetindo a mesma lição. Ele também pode defender que errar acento conte como acerto, para não frustrar; minha solução de meio-termo é o "Quase!".
- **Pedagogo.** Vai priorizar exercícios de produção: fala, ditado, escrita livre. Concordo totalmente. Só lembro que isso fica muito mais barato depois da modularização, porque cada tipo de exercício vira um arquivo.
- **Linguista nativo.** Vai, com razão, implicar com a voz sintética Piper em 285 frases e com idiomatismos fora de nível. Meu ponto técnico: dá para marcar na interface o que é "voz nativa" e o que é "voz sintética", e priorizar regravar ou trazer do LOD as frases das unidades A1–A2 primeiro. É lá que a pronúncia se fixa.
