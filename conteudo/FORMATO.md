# Formato do conteúdo do Moien

Cada arquivo `conteudo/*.js` acrescenta unidades a um nível. O app junta os arquivos do mesmo nível na ordem em que são carregados (`a1.js` e depois `a1-mais.js`).

```js
(window.MOIEN_CURSO = window.MOIEN_CURSO || []).push(
{ level:"A1", name:"Iniciante", color:"#22c55e", desc:"…", units:[
  { id:"a1-1", icon:"👋", title:"Saudações",
    goal:"Cumprimentar, despedir-se e perguntar como a pessoa está, com du e com Dir.",
    notes:`<p>HTML com a explicação em português do Brasil…</p>`,
    vocab:[["Moien","Olá (a qualquer hora)"], ["den Auto","o carro (pl. d'Autoen)"]],
    dialog:{ title:"Na padaria",
      lines:[["Vendedora","Moien! Wat dierf et sinn?","Olá! O que vai ser?"], ["Isaac","…","…"]],
      questions:[{ q:"O que o Isaac compra?", options:["Pão","Café","Leite"], answer:"Pão" }] },
    drills:[{ lb:"Ech ___ aus Brasilien.", answer:"kommen", pt:"Eu venho do Brasil.", hint:"kommen, 1ª pessoa" }] }
]});
```

Nos arquivos `-mais.js`, o objeto do nível repete só `level` e `units`; nome, cor e descrição vêm do arquivo principal.

## Campos da unidade

| Campo | Obrigatório | O que é |
|---|---|---|
| `id` | sim | Fixo e único. **Nunca mude o id de uma unidade que já existe**, porque o progresso salvo do aluno depende dele. |
| `icon`, `title` | sim | Um emoji e o título em português. |
| `goal` | sim | Uma frase "consigo…" em português: o que o aluno faz ao terminar a unidade. |
| `notes` | sim | Explicação em HTML (`<p>`, `<ul>`, `<li>`, `<b>`, `<i>`, `<table>`). Para áudio inline use `<button class="say" data-say="Frase exata.">Frase exata.</button>`. Sem `<script>`. |
| `vocab` | sim | De **25 a 40** pares `[luxemburguês, português]`. Misture palavras e frases inteiras (pelo menos 40% frases úteis). Substantivo sempre com artigo (`de`/`den`/`d'`/`dat`) e plural na tradução: `["d'Gemeng","a prefeitura (pl. d'Gemengen)"]`. Verbo no infinitivo com o particípio quando útil: `["schaffen","trabalhar (geschafft)"]`. |
| `dialog` | sim | Diálogo (ou texto narrado, com falante `""`) de **8 a 16 falas** `[falante, luxemburguês, português]`, natural para o nível, sobre a vida real em Luxemburgo, mais **3 a 4 perguntas** de compreensão em português (`answer` precisa estar em `options`). |
| `drills` | sim | De **8 a 12** frases com uma lacuna `___` que treinam a gramática da unidade. `answer` completa a lacuna; `pt` traduz a frase inteira; `accept` (opcional) lista outras respostas corretas; `hint` (opcional) dá a pista curta mostrada ao aluno, por exemplo o infinitivo. |

## Regras de qualidade

1. **Luxemburguês correto, na ortografia oficial de 2019.** Confira cada palavra de que não tiver certeza com `python3 ferramentas/lod.py PALAVRA` (dicionário oficial LOD.lu: gênero, plural, regra do n, tradução e nível do livro do INL). Respeite a **regra do n** (Eifeler Regel) em todas as frases.
2. **Português do Brasil**, natural ("ônibus", "celular", "cachorro", "a gente"), nunca de Portugal.
3. **Utilidade em primeiro lugar:** frases que a pessoa realmente diz e ouve morando em Luxemburgo (Gemeng, CNS, Bus, Boulangerie, Crèche, trabalho, médico, vizinhos). Use as palavras marcadas no LOD com o nível do INL ("Schwätzt Dir Lëtzebuergesch? – Niveau A1/A2/B1") como base do vocabulário de cada nível.
4. **Língua falada real, de acordo com o nível:** do A2 em diante os diálogos usam as formas reduzidas naturais (`Hues de Zäit?`, `'t ass`, `Ech hunn et gesinn`), e as notes explicam isso.
5. **Nada de repetir** o mesmo item de vocabulário em duas unidades, a não ser de propósito (o cartão de revisão é o mesmo).
6. O áudio é gerado depois, automaticamente, para todo texto em luxemburguês (vocab, falas, drills completos e `data-say`). Escreva frases completas e bem pontuadas.
7. Rode `node ferramentas/verificar.js` até dar **0 erro(s)** no seu arquivo.
