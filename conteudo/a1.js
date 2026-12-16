/* Conteúdo do nível A1 do Moien. Formato: ver conteudo/FORMATO.md */
(window.MOIEN_CURSO = window.MOIEN_CURSO || []).push(
{ level:"A1", name:"Iniciante", color:"#22c55e", desc:"Saudações, apresentações, números, família, café, vizinhos, artigos, sinn e hunn, cores e comida.", units:[
    { id:"a1-1", icon:"👋", title:"Saudações",
      goal:"Consigo cumprimentar e me despedir a qualquer hora do dia, perguntar como a pessoa está e responder, usando du ou Dir conforme a situação.",
      notes:`<p><b>Moien</b> é o cumprimento mais comum e vale a qualquer hora do dia. Com desconhecidos, chefes e pessoas mais velhas use <b>Dir</b> (o senhor / a senhora). Com amigos, colegas próximos e crianças use <b>du</b> (você).</p>
<div class="table-wrap"><table><tr><th>Quando</th><th>Cumprimento</th></tr>
<tr><td>a qualquer hora</td><td><button class="say" data-say="Moien!">Moien!</button></td></tr>
<tr><td>de manhã</td><td><button class="say" data-say="Gudde Moien!">Gudde Moien!</button></td></tr>
<tr><td>à tarde</td><td><button class="say" data-say="Gudde Mëtteg!">Gudde Mëtteg!</button></td></tr>
<tr><td>à noite (chegando)</td><td><button class="say" data-say="Gudden Owend!">Gudden Owend!</button></td></tr>
<tr><td>antes de dormir</td><td><button class="say" data-say="Gutt Nuecht!">Gutt Nuecht!</button></td></tr></table></div>
<p><b>Como vai?</b> A pergunta muda com a pessoa:</p>
<ul><li>com <b>du</b>: <button class="say" data-say="Wéi geet et dir?">Wéi geet et dir?</button> → resposta: <i>Merci, gutt. An dir?</i></li>
<li>com <b>Dir</b>: <button class="say" data-say="Wéi geet et Iech?">Wéi geet et Iech?</button> → resposta: <i>Gutt, merci. An Iech?</i></li></ul>
<p>Respostas do melhor para o pior: <b>Super!</b> → <b>Et geet gutt.</b> → <b>Et geet.</b> (mais ou menos) → <b>Net esou gutt.</b></p>
<p>Repare: <b>Gudde</b> Moien, mas <b>Gudden</b> Owend. É a <b>regra do n</b>: o n final cai antes da maioria das consoantes e fica antes de vogal (e antes de n, d, t, z, h). Você vai ver essa regra em todas as unidades.</p>
<p>Pronúncia: <b>ë</b> é um "e" fraco (um "e" curto e neutro, como o "e" de "de" falado rápido em "gente de casa"). <b>é</b> é um "ê" fechado. <b>ue</b> soa como "u-a": <button class="say" data-say="Gutt Nuecht">Gutt Nuecht</button>. <b>ä</b> é um "é" aberto: <button class="say" data-say="Äddi">Äddi</button>.</p>
<p>Dica para lusófonos: palavras francesas como <b>Merci</b>, <b>Pardon</b> e <b>Salut</b> são usadas no dia a dia.</p>
<p><b>Cultura:</b> em Luxemburgo é normal dizer <i>Moien</i> ao entrar numa sala de espera, num elevador ou numa loja pequena, e <i>Äddi</i> ao sair. Entre amigos, o cumprimento costuma ser três beijinhos no rosto; no trabalho, um aperto de mão. Senhores e senhoras são chamados de <b>Här</b> e <b>Madame</b> + sobrenome.</p>`,
      vocab:[["Moien","Olá (a qualquer hora)"],["Gudde Moien","Bom dia"],["Gudde Mëtteg","Boa tarde"],["Gudden Owend","Boa noite (ao chegar)"],["Gutt Nuecht","Boa noite (ao dormir)"],["Äddi","Tchau"],["Awar","Tchau / Adeus"],["Salut","Oi / Tchau (informal)"],["Wéi geet et?","Como vai?"],["Et geet gutt, merci.","Vou bem, obrigado."],["Wéi geet et dir?","Como vai você? (du)"],["Wéi geet et Iech?","Como vai o(a) senhor(a)? (Dir)"],["Merci, gutt. An dir?","Bem, obrigado. E você?"],["Gutt, merci. An Iech?","Bem, obrigado. E o(a) senhor(a)?"],["Mir geet et gutt.","Eu estou bem."],["Et geet.","Mais ou menos."],["Net esou gutt.","Não muito bem."],["Wann ech gelift","Por favor"],["Merci villmools","Muito obrigado"],["Gär geschitt.","De nada."],["Bis muer!","Até amanhã!"],["Bis herno!","Até mais tarde!"],["Bis geschwënn!","Até breve!"],["Pardon","Desculpe / Com licença"],["Entschëllegt!","Com licença! / Desculpe! (Dir)"],["Et deet mer leed.","Sinto muito. / Desculpe."],["Schéinen Dag nach!","Tenha um bom dia!"],["Schéine Weekend!","Bom fim de semana!"],["Merci, gläichfalls!","Obrigado, igualmente!"],["Moien, Madame Weber!","Olá, senhora Weber!"],["Gudde Moien, Här Schmit!","Bom dia, senhor Schmit!"],["jo","sim"],["nee","não"]],
      dialog:{ title:"De manhã, na frente do prédio",
        lines:[["Isaac","Gudde Moien, Madame Weber!","Bom dia, senhora Weber!"],
          ["Madame Weber","Moien! Wéi geet et Iech?","Olá! Como vai o senhor?"],
          ["Isaac","Merci, gutt. An Iech?","Bem, obrigado. E a senhora?"],
          ["Madame Weber","Et geet. Ech sinn e bësse midd.","Mais ou menos. Estou um pouco cansada."],
          ["Isaac","Schéinen Dag nach!","Tenha um bom dia!"],
          ["Madame Weber","Merci, gläichfalls! Äddi!","Obrigada, igualmente! Tchau!"],
          ["Tom","Salut, Isaac! Wéi geet et dir?","Oi, Isaac! Como vai?"],
          ["Isaac","Super! An dir?","Ótimo! E você?"],
          ["Tom","Net esou gutt. Ech hu vill Aarbecht.","Não muito bem. Tenho muito trabalho."],
          ["Isaac","Oh, et deet mer leed.","Ah, sinto muito."],
          ["Tom","Et ass net schlëmm. Bis herno!","Não é grave. Até mais tarde!"],
          ["Isaac","Bis herno, Tom!","Até mais, Tom!"]],
        questions:[{ q:"Como Isaac trata a Madame Weber?", options:["Com Dir (formal)","Com du (informal)","Pelo primeiro nome"], answer:"Com Dir (formal)" },
          { q:"Como está a Madame Weber?", options:["Mais ou menos, um pouco cansada","Muito bem","Doente"], answer:"Mais ou menos, um pouco cansada" },
          { q:"Por que o Tom não está muito bem?", options:["Tem muito trabalho","Está doente","Perdeu o ônibus"], answer:"Tem muito trabalho" },
          { q:"Quando Isaac vai ver o Tom de novo?", options:["Mais tarde, no mesmo dia","Amanhã","No fim de semana"], answer:"Mais tarde, no mesmo dia" }] },
      drills:[{ lb:"___ Moien, Madame Weber!", answer:"Gudde", pt:"Bom dia, senhora Weber!", hint:"bom (regra do n antes de M)" },
        { lb:"Gudden ___!", answer:"Owend", pt:"Boa noite! (ao chegar)" },
        { lb:"Gutt ___!", answer:"Nuecht", pt:"Boa noite! (ao dormir)" },
        { lb:"Wéi geet et ___, Här Schmit?", answer:"Iech", pt:"Como vai o senhor, senhor Schmit?", hint:"forma Dir" },
        { lb:"Wéi geet et ___, Tom?", answer:"dir", pt:"Como vai você, Tom?", hint:"forma du" },
        { lb:"Merci, gutt. ___ dir?", answer:"An", pt:"Bem, obrigado. E você?" },
        { lb:"Merci ___!", answer:"villmools", pt:"Muito obrigado!" },
        { lb:"Gär ___.", answer:"geschitt", pt:"De nada." },
        { lb:"Bis ___!", answer:"muer", pt:"Até amanhã!" },
        { lb:"Et deet mer ___.", answer:"leed", pt:"Sinto muito." },
        { lb:"Schéinen ___ nach!", answer:"Dag", pt:"Tenha um bom dia!" },
        { lb:"Merci, ___!", answer:"gläichfalls", pt:"Obrigado, igualmente!" }] },

    { id:"a1-2", icon:"🙋", title:"Apresentar-se",
      goal:"Consigo dizer meu nome, de onde venho, onde moro e que estou aprendendo luxemburguês, e perguntar o mesmo a outra pessoa.",
      notes:`<p>Verbos regulares no presente, exemplo <b>wunnen</b> (morar) e <b>heeschen</b> (chamar-se). O verbo <b>kommen</b> (vir) é irregular com du e hien/hatt:</p>
<div class="table-wrap"><table><tr><th>Pessoa</th><th>wunnen</th><th>heeschen</th><th>kommen</th></tr>
<tr><td>ech (eu)</td><td>wunnen</td><td>heeschen</td><td>kommen</td></tr><tr><td>du (você)</td><td>wunns</td><td>heeschs</td><td><b>kënns</b></td></tr>
<tr><td>hien / hatt (ele / ela)</td><td>wunnt</td><td>heescht</td><td><b>kënnt</b></td></tr><tr><td>mir (nós)</td><td>wunnen</td><td>heeschen</td><td>kommen</td></tr>
<tr><td>dir / Dir (vocês / o senhor)</td><td>wunnt</td><td>heescht</td><td>kommt</td></tr><tr><td>si (eles)</td><td>wunnen</td><td>heeschen</td><td>kommen</td></tr></table></div>
<p>Três jeitos de dizer o nome: <button class="say" data-say="Ech heeschen Isaac.">Ech heeschen Isaac.</button> · <button class="say" data-say="Mäin Numm ass Isaac.">Mäin Numm ass Isaac.</button> · <button class="say" data-say="Ech sinn den Isaac.">Ech sinn den Isaac.</button></p>
<p><b>Atenção:</b> em luxemburguês os nomes de pessoas levam artigo, como no português falado: <b>den</b> Isaac, <b>de</b> Marc (homens), <b>d'</b>Ana, <b>d'</b>Sofia (mulheres).</p>
<p>Para cidades e para o próprio Luxemburgo usa-se <b>zu</b> (para outros países, <b>a</b>: <i>Meng Famill wunnt a Brasilien</i>): <button class="say" data-say="Ech wunnen zu Lëtzebuerg.">Ech wunnen zu Lëtzebuerg.</button> A capital é chamada simplesmente de <b>d'Stad</b> ("a cidade"): <button class="say" data-say="Ech wunnen an der Stad.">Ech wunnen an der Stad.</button></p>
<p>Para perguntar a origem: <b>Wou ... hier?</b> <button class="say" data-say="Wou kënns du hier?">Wou kënns du hier?</button> (de onde você é?)</p>
<p><b>Cultura:</b> muitos luxemburgueses mudam logo para o francês ou o inglês quando percebem que você é estrangeiro. Diga com um sorriso: <button class="say" data-say="Ech léieren Lëtzebuergesch. Kënne mir Lëtzebuergesch schwätzen?">Ech léieren Lëtzebuergesch. Kënne mir Lëtzebuergesch schwätzen?</button> As pessoas costumam ficar muito contentes.</p>`,
      vocab:[["Ech heeschen Ana.","Eu me chamo Ana."],["Wéi heeschs du?","Como você se chama?"],["Wéi heescht Dir?","Como o(a) senhor(a) se chama?"],["Mäin Numm ass Isaac.","Meu nome é Isaac."],["Wéi ass Ären Numm?","Qual é o seu nome? (Dir)"],["Ech sinn den Isaac.","Eu sou o Isaac."],["Dat ass d'Ana.","Esta é a Ana."],["de Numm","o nome (pl. d'Nimm)"],["de Virnumm","o primeiro nome (pl. d'Virnimm)"],["de Familljennumm","o sobrenome (pl. d'Familljennimm)"],["Ech kommen aus Brasilien.","Eu venho do Brasil."],["Ech kommen aus Portugal.","Eu venho de Portugal."],["Wou kënns du hier?","De onde você é?"],["Wou wunns du?","Onde você mora?"],["Ech wunnen zu Lëtzebuerg.","Eu moro em Luxemburgo."],["Ech wunnen an der Stad.","Eu moro na Cidade de Luxemburgo."],["Ech wunnen zu Esch.","Eu moro em Esch."],["Meng Famill wunnt a Brasilien.","Minha família mora no Brasil."],["Ech sinn nei hei.","Sou novo aqui."],["Ech schaffen zu Lëtzebuerg.","Eu trabalho em Luxemburgo."],["Ech schwätzen e bësse Lëtzebuergesch.","Eu falo um pouco de luxemburguês."],["Ech léieren Lëtzebuergesch.","Estou aprendendo luxemburguês."],["Schwätzt Dir Portugisesch?","O(a) senhor(a) fala português?"],["Kënne mir Lëtzebuergesch schwätzen?","Podemos falar luxemburguês?"],["Freet mech!","Prazer!"],["Mech och!","O prazer é meu! / Eu também!"],["heeschen","chamar-se (geheescht)"],["wunnen","morar (gewunnt)"],["kommen","vir (komm)"],["schwätzen","falar (geschwat)"],["léieren","aprender (geléiert)"],["elo","agora"],["hei","aqui"]],
      dialog:{ title:"Primeiro dia no curso de luxemburguês",
        lines:[["Madame Hoffmann","Moien alleguer! Ech sinn d'Madame Hoffmann.","Olá a todos! Eu sou a professora Hoffmann."],
          ["Madame Hoffmann","Wéi heescht Dir?","Como o senhor se chama?"],
          ["Isaac","Ech heeschen Isaac. Mäi Familljennumm ass Silva.","Eu me chamo Isaac. Meu sobrenome é Silva."],
          ["Madame Hoffmann","Wou kommt Dir hier, Här Silva?","De onde o senhor é, senhor Silva?"],
          ["Isaac","Ech kommen aus Brasilien, aus São Paulo.","Eu venho do Brasil, de São Paulo."],
          ["Madame Hoffmann","A wou wunnt Dir elo?","E onde o senhor mora agora?"],
          ["Isaac","Ech wunnen zu Esch. Ech sinn nei hei.","Eu moro em Esch. Sou novo aqui."],
          ["Madame Hoffmann","Wëllkomm! An Dir?","Bem-vindo! E a senhora?"],
          ["Sofia","Ech sinn d'Sofia. Ech kommen aus Portugal an ech wunnen an der Stad.","Eu sou a Sofia. Eu venho de Portugal e moro na Cidade de Luxemburgo."],
          ["Isaac","Freet mech, Sofia!","Prazer, Sofia!"],
          ["Sofia","Mech och! Mir sinn hei, fir Lëtzebuergesch ze léieren.","O prazer é meu! Estamos aqui para aprender luxemburguês."],
          ["Madame Hoffmann","Genee! Also, mir schwätzen nëmme Lëtzebuergesch.","Exatamente! Então, a gente só fala luxemburguês."]],
        questions:[{ q:"Onde o Isaac mora?", options:["Em Esch","Na Cidade de Luxemburgo","Em São Paulo"], answer:"Em Esch" },
          { q:"De onde vem a Sofia?", options:["De Portugal","Do Brasil","De Luxemburgo"], answer:"De Portugal" },
          { q:"Qual é o sobrenome do Isaac?", options:["Silva","Hoffmann","Santos"], answer:"Silva" },
          { q:"Que língua eles falam na aula?", options:["Só luxemburguês","Português","Francês"], answer:"Só luxemburguês" }] },
      drills:[{ lb:"Ech ___ Isaac.", answer:"heeschen", pt:"Eu me chamo Isaac.", hint:"heeschen" },
        { lb:"Wéi ___ du?", answer:"heeschs", pt:"Como você se chama?", hint:"heeschen (du)" },
        { lb:"Wou ___ Dir?", answer:"wunnt", pt:"Onde o senhor mora?", hint:"wunnen (Dir)" },
        { lb:"Hatt ___ zu Esch.", answer:"wunnt", pt:"Ela mora em Esch.", hint:"wunnen (hatt)" },
        { lb:"Ech ___ aus Brasilien.", answer:"kommen", pt:"Eu venho do Brasil.", hint:"kommen" },
        { lb:"Wou ___ du hier?", answer:"kënns", pt:"De onde você é?", hint:"kommen (du), irregular" },
        { lb:"Mir ___ an der Stad.", answer:"wunnen", pt:"Nós moramos na Cidade de Luxemburgo.", hint:"wunnen (mir)" },
        { lb:"Ech wunnen ___ Lëtzebuerg.", answer:"zu", pt:"Eu moro em Luxemburgo.", hint:"preposição para cidades e Luxemburgo" },
        { lb:"Meng Famill wunnt ___ Brasilien.", answer:"a", pt:"Minha família mora no Brasil.", hint:"preposição para países" },
        { lb:"Mäin ___ ass Isaac.", answer:"Numm", pt:"Meu nome é Isaac." },
        { lb:"Wéi ass ___ Numm?", answer:"Ären", pt:"Qual é o seu nome?", hint:"seu (forma Dir)" },
        { lb:"Ech sinn ___ Isaac.", answer:"den", pt:"Eu sou o Isaac.", hint:"artigo antes de nome masculino (vogal)" }] },

    { id:"a1-3", icon:"🔢", title:"Números",
      goal:"Consigo contar até 1000, dizer minha idade, ditar meu número de telefone e entender preços em euros.",
      notes:`<p>Para contar diz-se <b>eent</b>. Antes de substantivo usa-se o artigo: <b>en</b> (masc./neutro) e <b>eng</b> (fem.): <button class="say" data-say="Dat kascht en Euro.">Dat kascht en Euro.</button></p>
<p><b>Dois</b> tem duas formas: <b>zwee</b> (masc./neutro) e <b>zwou</b> (feminino): <i>zwee Bridder</i>, mas <i>zwou Kazen</i>. Na contagem simples, diga sempre <i>zwee</i>.</p>
<div class="table-wrap"><table><tr><th></th><th></th><th></th><th></th></tr>
<tr><td>0 null</td><td>6 sechs</td><td>12 zwielef</td><td>18 uechtzéng</td></tr>
<tr><td>1 eent</td><td>7 siwen</td><td>13 dräizéng</td><td>19 nonzéng</td></tr>
<tr><td>2 zwee</td><td>8 aacht</td><td>14 véierzéng</td><td>20 zwanzeg</td></tr>
<tr><td>3 dräi</td><td>9 néng</td><td>15 fofzéng</td><td>30 drësseg</td></tr>
<tr><td>4 véier</td><td>10 zéng</td><td>16 siechzéng</td><td>40 véierzeg</td></tr>
<tr><td>5 fënnef</td><td>11 eelef</td><td>17 siwwenzéng</td><td>50 fofzeg</td></tr></table></div>
<p>60 sechzeg · 70 siwwenzeg · 80 achtzeg · 90 nonzeg · 100 honnert · 200 zweehonnert · 1000 dausend. Atenção às formas irregulares: <b>fofzéng</b>, <b>siechzéng</b>, <b>uechtzéng</b>, <b>drësseg</b>.</p>
<p>Como no alemão, a unidade vem antes da dezena, ligada por <b>an</b>: 21 = <button class="say" data-say="eenanzwanzeg">eenanzwanzeg</button> ("um-e-vinte"). O <b>an</b> segue a regra do n: fica antes de vogal, d, z e n, e vira <b>a</b> antes das outras consoantes:</p>
<ul><li><button class="say" data-say="fënnefanzwanzeg">fënnefanzwanzeg</button> (25) · <button class="say" data-say="dräiandrësseg">dräiandrësseg</button> (33) · <button class="say" data-say="eenanachtzeg">eenanachtzeg</button> (81)</li>
<li><button class="say" data-say="eenavéierzeg">eenavéierzeg</button> (41) · <button class="say" data-say="fënnefafofzeg">fënnefafofzeg</button> (55) · <button class="say" data-say="siwenasechzeg">siwenasechzeg</button> (67)</li></ul>
<p>Centenas: <button class="say" data-say="dräihonnertfënnefasechzeg">dräihonnertfënnefasechzeg</button> (365). Tudo numa palavra só, como em alemão.</p>
<p><b>Idade:</b> <button class="say" data-say="Ech sinn drësseg Joer al.">Ech sinn drësseg Joer al.</button> (literalmente "sou trinta anos velho"; use <b>sinn</b>, não <i>hunn</i>!).</p>
<p><b>Preços:</b> os centavos vêm depois do euro, sem a palavra "cent": 12,50 € = <button class="say" data-say="zwielef Euro fofzeg">zwielef Euro fofzeg</button>. Para dizer o total, o caixa diz <b>Dat mécht ...</b> (dá ...).</p>
<p><b>Telefone:</b> celulares luxemburgueses começam com 621, 661 ou 691. Dite algarismo por algarismo, em grupos de três: <i>sechs néng eent, zwee véier aacht ...</i></p>
<p>Pronúncia: <b>v</b> soa como "f" (<button class="say" data-say="véier">véier</button>) e <b>z</b> soa como "ts" (<button class="say" data-say="zéng">zéng</button>).</p>`,
      vocab:[["null","0"],["eent","1"],["zwee","2"],["dräi","3"],["véier","4"],["fënnef","5"],["sechs","6"],["siwen","7"],["aacht","8"],["néng","9"],["zéng","10"],["eelef","11"],["zwielef","12"],["siechzéng","16"],["zwanzeg","20"],["drësseg","30"],["fofzeg","50"],["honnert","100"],["dausend","1000"],["den Euro","o euro (pl. d'Euroen)"],["d'Nummer","o número (pl. d'Nummeren)"],["Wéi vill?","Quanto? / Quantos?"],["Wéi al bass du?","Quantos anos você tem?"],["Wéi al sidd Dir?","Quantos anos o(a) senhor(a) tem?"],["Ech sinn drësseg Joer al.","Tenho trinta anos."],["Hien ass honnert Joer al!","Ele tem cem anos!"],["Ech hunn haut Gebuertsdag.","Hoje é meu aniversário."],["Wéi ass Är Telefonsnummer?","Qual é o seu número de telefone? (Dir)"],["Wéi ass deng Handysnummer?","Qual é o número do seu celular? (du)"],["Wat kascht dat?","Quanto custa isso?"],["Dat kascht en Euro.","Custa um euro."],["Dat mécht zwielef Euro fofzeg.","Dá doze euros e cinquenta."],["Dat sinn zwanzeg Euro.","São vinte euros."],["Ech ziele bis zéng.","Eu conto até dez."],["Ech hunn zwou Kazen.","Tenho duas gatas."]],
      dialog:{ title:"Na hora do almoço com a colega",
        lines:[["Laura","Isaac, wéi al bass du eigentlech?","Isaac, quantos anos você tem, afinal?"],
          ["Isaac","Ech sinn drësseg. An du?","Tenho trinta. E você?"],
          ["Laura","Ech sinn véierandrësseg.","Tenho trinta e quatro."],
          ["Laura","Wéi ass deng Handysnummer?","Qual é o número do seu celular?"],
          ["Isaac","Sechs néng eent, zwee véier aacht, fënnef null dräi.","Seis nove um, dois quatro oito, cinco zero três."],
          ["Laura","Pardon, nach eng Kéier, wann ech gelift.","Desculpe, mais uma vez, por favor."],
          ["Isaac","Sechs néng eent, zwee véier aacht, fënnef null dräi.","Seis nove um, dois quatro oito, cinco zero três."],
          ["Laura","Merci! Ech schreiwen dir herno.","Obrigada! Eu te escrevo mais tarde."],
          ["Isaac","Wat kascht e Kaffi an der Kantin?","Quanto custa um café na cantina?"],
          ["Laura","Zwee Euro zwanzeg. An e Croissant kascht en Euro achtzeg.","Dois euros e vinte. E um croissant custa um euro e oitenta."],
          ["Isaac","Dat ass net deier!","Não é caro!"],
          ["Laura","Nee. A fir zwee mécht dat aacht Euro.","Não. E para dois, dá oito euros."]],
        questions:[{ q:"Quantos anos tem a Laura?", options:["34","30","43"], answer:"34" },
          { q:"O que a Laura pede ao Isaac?", options:["Que repita o número","Que fale mais alto","Que escreva o e-mail"], answer:"Que repita o número" },
          { q:"Quanto custa um café na cantina?", options:["2,20 €","1,80 €","8,00 €"], answer:"2,20 €" },
          { q:"Quanto custam café e croissant para duas pessoas?", options:["8 euros","4 euros","10 euros"], answer:"8 euros" }] },
      drills:[{ lb:"Ech sinn drësseg Joer ___.", answer:"al", pt:"Tenho trinta anos." },
        { lb:"Wéi al ___ du?", answer:"bass", pt:"Quantos anos você tem?", hint:"sinn (du)" },
        { lb:"Wéi al ___ Dir?", answer:"sidd", pt:"Quantos anos o senhor tem?", hint:"sinn (Dir)" },
        { lb:"Wat ___ dat?", answer:"kascht", pt:"Quanto custa isso?", hint:"kaschten" },
        { lb:"Dat ___ zwielef Euro fofzeg.", answer:"mécht", pt:"Dá doze euros e cinquenta.", hint:"maachen" },
        { lb:"Dat kascht ___ Euro.", answer:"en", pt:"Custa um euro.", hint:"um (antes de vogal)" },
        { lb:"25 = fënnef___zwanzeg", answer:"an", pt:"vinte e cinco", hint:"ligação antes de z" },
        { lb:"41 = een___véierzeg", answer:"a", pt:"quarenta e um", hint:"ligação antes de v (regra do n)" },
        { lb:"Ech hunn ___ Kazen.", answer:"zwou", pt:"Tenho duas gatas.", hint:"2, feminino" },
        { lb:"Ech hunn ___ Bridder.", answer:"zwee", pt:"Tenho dois irmãos.", hint:"2, masculino" },
        { lb:"Wéi ass Är ___?", answer:"Telefonsnummer", pt:"Qual é o seu número de telefone?" },
        { lb:"Ech hunn haut ___.", answer:"Gebuertsdag", pt:"Hoje é meu aniversário." }] },

    { id:"a1-4", icon:"👪", title:"Família",
      goal:"Consigo apresentar minha família, dizer quantos irmãos e filhos tenho e perguntar sobre a família de outra pessoa.",
      notes:`<p>Artigos definidos: <b>de / den</b> (masculino), <b>d'</b> (feminino, neutro e plural). As formas tônicas <b>deen (dee)</b>, <b>déi</b> e <b>dat</b> servem para dar ênfase ("este", "esta").</p>
<p><b>Possessivos</b> (seguem a regra do n, como os artigos):</p>
<div class="table-wrap"><table><tr><th></th><th>masc. / neutro</th><th>fem. / plural</th></tr>
<tr><td>meu</td><td>mäin (mäi)</td><td>meng</td></tr>
<tr><td>teu / seu (du)</td><td>däin (däi)</td><td>deng</td></tr>
<tr><td>dele</td><td>säin (säi)</td><td>seng</td></tr>
<tr><td>dela</td><td>hiren (hire)</td><td>hir</td></tr>
<tr><td>seu (Dir)</td><td>Ären (Äre)</td><td>Är</td></tr></table></div>
<p>Exemplos: <button class="say" data-say="Dat ass mäi Brudder.">Dat ass mäi Brudder.</button> · <button class="say" data-say="Dat ass meng Schwëster.">Dat ass meng Schwëster.</button> · <button class="say" data-say="Wéi heescht däi Papp?">Wéi heescht däi Papp?</button></p>
<p>Plurais irregulares importantes: <b>Brudder → Bridder</b>, <b>Duechter → Diechter</b>, <b>Kand → Kanner</b>. E <b>d'Geschwëster</b> quer dizer "irmãos e irmãs".</p>
<p><b>Mann</b> é "homem" e também "marido"; <b>Fra</b> é "mulher" e também "esposa": <button class="say" data-say="Dat ass meng Fra.">Dat ass meng Fra.</button></p>
<p>Detalhe cultural: para mulheres e meninas tratadas pelo primeiro nome, os luxemburgueses costumam usar o pronome neutro <b>hatt</b> em vez de <b>si</b>: <button class="say" data-say="Meng Schwëster heescht Bia. Hatt wunnt zu Rio.">Meng Schwëster heescht Bia. Hatt wunnt zu Rio.</button> Não é falta de respeito, é carinhoso e muito comum.</p>
<p>As crianças chamam os avós de <b>Bomi</b> e <b>Bopi</b>.</p>`,
      vocab:[["d'Mamm","a mãe (pl. d'Mammen)"],["de Papp","o pai (pl. d'Pappen)"],["d'Elteren","os pais"],["de Brudder","o irmão (pl. d'Bridder)"],["d'Schwëster","a irmã (pl. d'Schwësteren)"],["d'Geschwëster","os irmãos (irmãos e irmãs)"],["de Jong","o filho / o menino (pl. d'Jongen)"],["d'Duechter","a filha (pl. d'Diechter)"],["d'Kand","a criança / o filho (pl. d'Kanner)"],["d'Kanner","as crianças / os filhos"],["d'Bomi","a avó (pl. d'Bomien)"],["de Bopi","o avô (pl. d'Bopien)"],["d'Grousselteren","os avós"],["de Monni","o tio (pl. d'Monnien)"],["d'Tatta","a tia (pl. d'Tattaen)"],["de Koseng","o primo (pl. d'Kosengen)"],["d'Kusin","a prima (pl. d'Kusinnen)"],["den Enkel","o neto (pl. d'Enkelen)"],["de Mann","o homem / o marido (pl. d'Männer)"],["d'Fra","a mulher / a esposa (pl. d'Fraen)"],["d'Famill","a família (pl. d'Famillen)"],["bestuet","casado"],["Ech hunn zwee Kanner.","Eu tenho dois filhos."],["Dat ass mäi Brudder.","Este é o meu irmão."],["Hatt ass meng Schwëster.","Ela é a minha irmã."],["Ech hunn zwee Bridder an eng Schwëster.","Tenho dois irmãos e uma irmã."],["Hues du Geschwëster?","Você tem irmãos?"],["Ech hu keng Geschwëster.","Não tenho irmãos."],["Sidd Dir bestuet?","O(a) senhor(a) é casado(a)?"],["Jo, ech si bestuet.","Sim, sou casado."],["Dat ass meng Fra.","Esta é a minha esposa."],["Wéi heescht däi Papp?","Como se chama o seu pai?"],["Meng Eltere wunnen a Brasilien.","Meus pais moram no Brasil."],["Mäi Jong ass fënnef Joer al.","Meu filho tem cinco anos."],["Hutt Dir Kanner?","O(a) senhor(a) tem filhos?"],["Wéi vill Kanner hues du?","Quantos filhos você tem?"],["Meng Duechter geet an d'Schoul.","Minha filha vai à escola."]],
      dialog:{ title:"Fotos da família",
        lines:[["Laura","Ass dat deng Famill?","Esta é a sua família?"],
          ["Isaac","Jo! Dat hei ass meng Mamm, an dat ass mäi Papp.","Sim! Esta aqui é a minha mãe, e este é o meu pai."],
          ["Laura","A wien ass dat?","E quem é este?"],
          ["Isaac","Dat ass mäi Brudder Lucas. Hien ass siwenanzwanzeg.","Este é o meu irmão Lucas. Ele tem vinte e sete anos."],
          ["Laura","Hues du nach Geschwëster?","Você tem mais irmãos?"],
          ["Isaac","Jo, eng Schwëster. Hatt heescht Bia an hatt wunnt zu Rio.","Sim, uma irmã. Ela se chama Bia e mora no Rio."],
          ["Laura","An deng Grousselteren?","E os seus avós?"],
          ["Isaac","Meng Bomi wunnt bei mengen Elteren. A mäi Bopi ass nonzeg Joer al!","Minha avó mora com os meus pais. E meu avô tem noventa anos!"],
          ["Laura","Nonzeg! Dat ass flott.","Noventa! Que bacana."],
          ["Isaac","An du? Hues du Kanner?","E você? Tem filhos?"],
          ["Laura","Jo, eng Duechter an e Jong. D'Lea ass sechs an de Max ass véier.","Sim, uma filha e um filho. A Lea tem seis e o Max tem quatro."],
          ["Isaac","Wéi léif!","Que fofos!"]],
        questions:[{ q:"Quantos anos tem o irmão do Isaac?", options:["27","17","72"], answer:"27" },
          { q:"Onde mora a irmã do Isaac?", options:["No Rio","Em Esch","Em São Paulo"], answer:"No Rio" },
          { q:"Quem mora com os pais do Isaac?", options:["A avó","O avô","A irmã"], answer:"A avó" },
          { q:"Quantos filhos a Laura tem?", options:["Dois","Um","Nenhum"], answer:"Dois" }] },
      drills:[{ lb:"Dat ass ___ Brudder.", answer:"mäi", pt:"Este é o meu irmão.", hint:"meu (masc., regra do n antes de B)" },
        { lb:"Dat ass ___ Schwëster.", answer:"meng", pt:"Esta é a minha irmã.", hint:"minha (fem.)" },
        { lb:"Wéi heescht ___ Papp?", answer:"däi", pt:"Como se chama o seu pai?", hint:"teu/seu (du), masc." },
        { lb:"Wéi heescht ___ Mamm?", answer:"deng", pt:"Como se chama a sua mãe?", hint:"teu/sua (du), fem." },
        { lb:"___ Dir Kanner?", answer:"Hutt", pt:"O senhor tem filhos?", hint:"hunn (Dir)" },
        { lb:"Ech hunn zwee ___.", answer:"Bridder", pt:"Tenho dois irmãos.", hint:"plural de Brudder" },
        { lb:"Ech hunn zwou ___.", answer:"Diechter", pt:"Tenho duas filhas.", hint:"plural de Duechter" },
        { lb:"Meng ___ wunnen a Brasilien.", answer:"Eltere", pt:"Meus pais moram no Brasil.", hint:"Elteren + regra do n antes de w" },
        { lb:"D'Ana ass meng Kusin. ___ wunnt zu Esch.", answer:"Hatt", accept:["Si"], pt:"A Ana é minha prima. Ela mora em Esch.", hint:"pronome usado para mulheres pelo primeiro nome" },
        { lb:"Ech hu ___ Geschwëster.", answer:"keng", pt:"Não tenho irmãos." },
        { lb:"Jo, ech si ___.", answer:"bestuet", pt:"Sim, sou casado." }] },

    { id:"a1-5", icon:"🥐", title:"No café",
      goal:"Consigo pedir bebidas e algo para comer num café, responder às perguntas do garçom e pedir e pagar a conta com educação.",
      notes:`<p><b>Ech hätt gär ...</b> ("eu queria ...") é a forma educada de pedir. Mais informal, entre amigos ou no balcão: <b>Ech kréien ...</b> ("eu vou querer ..."). O garçom pergunta: <button class="say" data-say="Wat kritt Dir?">Wat kritt Dir?</button> ou <button class="say" data-say="Wat hätt Dir gär?">Wat hätt Dir gär?</button></p>
<p><b>Primeiro contato com a regra do N</b> (<i>Eifeler Regel</i>): o <b>n</b> final cai quando a palavra seguinte começa por consoante, exceto <b>n, d, t, z, h</b>. Por isso fica <button class="say" data-say="en Apel">en Apel</button> (uma maçã), <button class="say" data-say="en Téi">en Téi</button> (um chá, T mantém o n), mas <button class="say" data-say="e Kaffi">e Kaffi</button> (um café).</p>
<p>Quantidades sem preposição, como no alemão: <b>eng Taass Kaffi</b> (uma xícara de café), <b>e Glas Waasser</b> (um copo de água), <b>eng Fläsch Wäin</b> (uma garrafa de vinho), <b>e Stéck Kuch</b> (um pedaço de bolo).</p>
<p>Atenção: <b>Merci</b> sozinho, como resposta a uma oferta, muitas vezes quer dizer "não, obrigado". Se quiser aceitar, diga <b>Jo, gär!</b></p>
<p><b>Cultura:</b> nos cafés de Luxemburgo o garçom vem até a mesa; para pagar, você pede a conta (<i>D'Rechnung, wann ech gelift</i>) e paga na mesa. A gorjeta (<b>Drénkgeld</b>) não é obrigatória: arredonda-se o valor dizendo <button class="say" data-say="Et ass gutt esou.">Et ass gutt esou.</button> ("está bom assim", fique com o troco). Sair para tomar <b>e Patt</b> (um drinque) é um programa social importante.</p>`,
      vocab:[["de Kaffi","o café"],["d'Waasser","a água"],["de Téi","o chá (pl. d'Téien)"],["de Jus","o suco"],["d'Mëllech","o leite"],["de Zocker","o açúcar"],["de Croissant","o croissant (pl. d'Croissanten)"],["de Kuch","o bolo (pl. d'Kuchen)"],["d'Taart","a torta (pl. d'Taarten)"],["d'Taass","a xícara (pl. d'Tasen)"],["d'Glas","o copo (pl. d'Glieser)"],["d'Fläsch","a garrafa (pl. d'Fläschen)"],["d'Kaart","o cardápio / o cartão (pl. d'Kaarten)"],["d'Rechnung","a conta (pl. d'Rechnungen)"],["d'Drénkgeld","a gorjeta"],["de Patt","o drinque, o copo (pl. d'Pätt)"],["Ech hätt gär e Kaffi.","Eu queria um café."],["Ech hätt gär e Glas Waasser.","Eu queria um copo de água."],["Wat kritt Dir?","O que o(a) senhor(a) vai querer?"],["Fir mech en Téi, wann ech gelift.","Para mim um chá, por favor."],["E Kaffi mat Mëllech, wann ech gelift.","Um café com leite, por favor."],["Mat oder ouni Zocker?","Com ou sem açúcar?"],["Ouni Zocker, merci.","Sem açúcar, obrigado."],["Nach eppes?","Mais alguma coisa?"],["Dat ass alles, merci.","É só isso, obrigado."],["Ass dës Plaz fräi?","Este lugar está livre?"],["Hei ass d'Kaart.","Aqui está o cardápio."],["D'Rechnung, wann ech gelift.","A conta, por favor."],["Zesummen oder getrennt?","Junto ou separado?"],["Ech invitéieren dech.","Eu te convido. / É por minha conta."],["Et ass gutt esou.","Está bom assim. (pode ficar com o troco)"],["Gudden Appetit!","Bom apetite!"],["Prost!","Saúde! (brinde)"],["Dat ass lecker!","Isso está gostoso!"]],
      dialog:{ title:"Num café da Cidade de Luxemburgo",
        lines:[["Serveuse","Moien! Wat kritt Dir?","Olá! O que vão querer?"],
          ["Isaac","Moien! Fir mech e Kaffi mat Mëllech, wann ech gelift.","Olá! Para mim um café com leite, por favor."],
          ["Serveuse","Mat oder ouni Zocker?","Com ou sem açúcar?"],
          ["Isaac","Ouni Zocker, merci.","Sem açúcar, obrigado."],
          ["Sofia","An ech hätt gär en Téi an e Stéck Kuch.","E eu queria um chá e um pedaço de bolo."],
          ["Serveuse","Mir hunn Äppeltaart oder Quetschentaart.","Temos torta de maçã ou torta de ameixa."],
          ["Sofia","Eng Äppeltaart, wann ech gelift.","Uma torta de maçã, por favor."],
          ["Serveuse","Nach eppes?","Mais alguma coisa?"],
          ["Isaac","Nee, dat ass alles, merci.","Não, é só isso, obrigado."],
          ["Isaac","D'Rechnung, wann ech gelift.","A conta, por favor."],
          ["Serveuse","Zesummen oder getrennt?","Junto ou separado?"],
          ["Isaac","Zesummen. Ech invitéieren dech, Sofia!","Junto. É por minha conta, Sofia!"],
          ["Serveuse","Dat mécht néng Euro véierzeg.","Dá nove euros e quarenta."],
          ["Isaac","Hei sinn zéng Euro. Et ass gutt esou.","Aqui estão dez euros. Está bom assim."],
          ["Serveuse","Merci villmools! Schéinen Dag nach!","Muito obrigada! Tenham um bom dia!"]],
        questions:[{ q:"Como o Isaac quer o café?", options:["Com leite e sem açúcar","Preto e com açúcar","Com leite e com açúcar"], answer:"Com leite e sem açúcar" },
          { q:"Que doce a Sofia escolhe?", options:["Torta de maçã","Torta de ameixa","Croissant"], answer:"Torta de maçã" },
          { q:"Quem paga a conta?", options:["O Isaac","A Sofia","Cada um paga o seu"], answer:"O Isaac" },
          { q:"Quanto o Isaac deixa de gorjeta?", options:["60 centavos","1 euro","Nada"], answer:"60 centavos" }] },
      drills:[{ lb:"Ech ___ gär e Kaffi.", answer:"hätt", pt:"Eu queria um café." },
        { lb:"Ech hätt gär ___ Kaffi.", answer:"e", pt:"Eu queria um café.", hint:"um (regra do n antes de K)" },
        { lb:"Ech hätt gär ___ Téi.", answer:"en", pt:"Eu queria um chá.", hint:"um (T mantém o n)" },
        { lb:"Ech hätt gär ___ Taass Téi.", answer:"eng", pt:"Eu queria uma xícara de chá.", hint:"uma (feminino)" },
        { lb:"Wat ___ Dir?", answer:"kritt", pt:"O que o senhor vai querer?", hint:"kréien (Dir)" },
        { lb:"Mat oder ___ Zocker?", answer:"ouni", pt:"Com ou sem açúcar?" },
        { lb:"Nach ___?", answer:"eppes", pt:"Mais alguma coisa?" },
        { lb:"Dat ass ___, merci.", answer:"alles", pt:"É só isso, obrigado." },
        { lb:"Zesummen oder ___?", answer:"getrennt", pt:"Junto ou separado?" },
        { lb:"___ dës Plaz fräi?", answer:"Ass", pt:"Este lugar está livre?", hint:"sinn (3ª pessoa)" },
        { lb:"D'___, wann ech gelift.", answer:"Rechnung", pt:"A conta, por favor." }] },
    { id:"a1-6", icon:"🏘️", title:"Diálogo: primeiro encontro com vizinhos",
      goal:"Consigo me apresentar aos vizinhos, dizer onde moro no prédio, entender uma oferta de ajuda e aceitar quando alguém propõe nos tratarmos por du.",
      notes:`<p>Ouça o diálogo inteiro, depois repita cada fala em voz alta. Isaac acabou de se mudar e encontra os vizinhos na escada. Ele junta tudo o que você aprendeu até aqui: saudações, apresentação, família e números.</p>
<p><b>Onde você mora no prédio:</b> <button class="say" data-say="Ech wunnen uewen.">Ech wunnen uewen.</button> (em cima) · <button class="say" data-say="Mir wunnen ënnen.">Mir wunnen ënnen.</button> (embaixo) · <button class="say" data-say="Ech wunnen niewendrun.">Ech wunnen niewendrun.</button> (ao lado) · <button class="say" data-say="Ech wunnen am drëtte Stack.">Ech wunnen am drëtte Stack.</button> (no terceiro andar). Os andares: <i>am éischte, am zweete, am drëtte Stack</i>; também se diz <i>Etage</i>, do francês.</p>
<p><b>Du ou Dir com os vizinhos?</b> Comece sempre com <b>Dir</b>. Normalmente a pessoa mais velha propõe a mudança: <button class="say" data-say="Mir kënnen eis duzen, oder?">Mir kënnen eis duzen, oder?</button> (a gente pode se tratar por du, não é?). Responda <b>Jo, gär!</b> A partir daí, use du.</p>
<p><b>Nome de mulher com artigo neutro:</b> <i>de Mann vum Monique</i> (o marido da Monique). Assim como o pronome <i>hatt</i>, mulheres chamadas pelo primeiro nome costumam levar artigo neutro.</p>
<p>Repare em <b>eisen neien Noper</b> (nosso novo vizinho): o adjetivo antes de substantivo masculino ganha <b>-en</b>; você vai ver isso a fundo na unidade de cores.</p>
<p><b>Cultura:</b> em Luxemburgo é educado se apresentar aos vizinhos quando você se muda, e as regras do prédio (lixo, barulho depois das 22h, limpeza da escada) são levadas a sério. Uma boa relação com os vizinhos ajuda muito no dia a dia: são eles que recebem suas encomendas e avisam sobre o dia da coleta de lixo.</p>`,
      vocab:[["de Noper","o vizinho (pl. d'Noperen)"],["d'Nopesch","a vizinha (pl. d'Nopeschen)"],["de Stack","o andar (pl. d'Stäck)"],["d'Etage","o andar (pl. d'Etagen)"],["de Lift","o elevador (pl. d'Lifter)"],["d'Trap","a escada (pl. d'Trapen)"],["de Keller","o porão (pl. d'Kelleren)"],["d'Bréifkëscht","a caixa de correio (pl. d'Bréifkëschten)"],["uewen","em cima"],["ënnen","embaixo"],["niewendrun","ao lado"],["nei","novo"],["roueg","tranquilo, silencioso"],["Ech sinn Ären neien Noper.","Sou o seu novo vizinho."],["Ech wunnen am drëtte Stack.","Moro no terceiro andar."],["Mir wunnen ënnen.","Nós moramos embaixo."],["Ech wunnen niewendrun.","Moro ao lado."],["Sidd Dir nei hei?","O(a) senhor(a) é novo(a) aqui?"],["Wëllkomm am Haus!","Bem-vindo ao prédio!"],["Wunnt Dir och hei?","O(a) senhor(a) também mora aqui?"],["Wou kommt Dir hier?","De onde o(a) senhor(a) é?"],["An Dir?","E o(a) senhor(a)?"],["Mir kënnen eis duzen.","A gente pode se tratar por du."],["Jo, gär!","Sim, com prazer!"],["Wann Dir eppes braucht, sot Bescheed.","Se precisar de alguma coisa, é só avisar."],["Du kanns ëmmer bei eis schellen.","Você pode tocar a nossa campainha quando quiser."],["D'Haus ass ganz roueg.","O prédio é bem tranquilo."],["Dat ass flott!","Que bacana!"],["Schéinen Owend nach!","Tenha uma boa noite!"],["Bis eng aner Kéier!","Até a próxima!"]],
      dialog:{ title:"Na escada do prédio",
        lines:[["Isaac","Gudde Moien! Ech sinn Ären neien Noper. Ech heeschen Isaac.","Bom dia! Sou o seu novo vizinho. Eu me chamo Isaac."],
          ["Monique","Moien, Isaac! Wëllkomm am Haus! Ech sinn d'Monique Reuter.","Olá, Isaac! Bem-vindo ao prédio! Eu sou a Monique Reuter."],
          ["Isaac","Freet mech! Wunnt Dir och hei?","Prazer! A senhora também mora aqui?"],
          ["Monique","Jo, mir wunnen ënnen, am éischte Stack. Sidd Dir eleng hei?","Sim, nós moramos embaixo, no primeiro andar. O senhor mora sozinho?"],
          ["Isaac","Jo, ech wunnen eleng, uewen am drëtte Stack.","Sim, moro sozinho, lá em cima, no terceiro andar."],
          ["Monique","Wou kommt Dir hier?","De onde o senhor é?"],
          ["Isaac","Ech kommen aus Brasilien. Ech léieren elo Lëtzebuergesch.","Eu venho do Brasil. Estou aprendendo luxemburguês agora."],
          ["Monique","Dat ass flott! Dir schwätzt scho gutt.","Que bacana! O senhor já fala bem."],
          ["Isaac","Merci, ech schwätzen e bëssen.","Obrigado, eu falo um pouquinho."],
          ["Jos","Moien! Ech sinn de Jos, de Mann vum Monique.","Olá! Eu sou o Jos, o marido da Monique."],
          ["Monique","Den Isaac ass eisen neien Noper.","O Isaac é o nosso novo vizinho."],
          ["Jos","Wëllkomm! Mir kënnen eis duzen, oder?","Bem-vindo! A gente pode se tratar por du, não é?"],
          ["Isaac","Jo, gär!","Sim, com prazer!"],
          ["Monique","Du kanns ëmmer bei eis schellen, Isaac.","Você pode tocar a nossa campainha quando quiser, Isaac."],
          ["Isaac","Villmools merci! Schéinen Owend nach!","Muito obrigado! Tenham uma boa noite!"],
          ["Jos","Merci, gläichfalls. Bis eng aner Kéier!","Obrigado, igualmente. Até a próxima!"]],
        questions:[{ q:"Em que andar o Isaac mora?", options:["No terceiro andar","No primeiro andar","No térreo"], answer:"No terceiro andar" },
          { q:"Quem é o Jos?", options:["O marido da Monique","O irmão da Monique","Outro vizinho novo"], answer:"O marido da Monique" },
          { q:"O que o Jos propõe?", options:["Que eles se tratem por du","Que tomem um café","Que falem francês"], answer:"Que eles se tratem por du" },
          { q:"Onde moram os Reuter?", options:["No primeiro andar","No terceiro andar","Na casa ao lado"], answer:"No primeiro andar" }] },
      drills:[{ lb:"Ech sinn Ären ___ Noper.", answer:"neien", pt:"Sou o seu novo vizinho.", hint:"nei (antes de substantivo masculino)" },
        { lb:"Mir wunnen ___, am éischte Stack.", answer:"ënnen", pt:"Nós moramos embaixo, no primeiro andar." },
        { lb:"Ech wunnen ___ am drëtte Stack.", answer:"uewen", pt:"Moro lá em cima, no terceiro andar." },
        { lb:"___ am Haus!", answer:"Wëllkomm", pt:"Bem-vindo ao prédio!" },
        { lb:"Mir kënnen eis ___.", answer:"duzen", pt:"A gente pode se tratar por du." },
        { lb:"Ech sinn ___ Isaac.", answer:"den", pt:"Eu sou o Isaac.", hint:"artigo + nome masculino com vogal" },
        { lb:"Ech sinn ___ Monique.", answer:"d'", pt:"Eu sou a Monique.", hint:"artigo + nome feminino" },
        { lb:"___ Dir och hei?", answer:"Wunnt", pt:"O senhor também mora aqui?", hint:"wunnen (Dir)" },
        { lb:"Wou ___ Dir hier?", answer:"kommt", pt:"De onde o senhor é?", hint:"kommen (Dir)" },
        { lb:"Ech léieren ___ Lëtzebuergesch.", answer:"elo", pt:"Estou aprendendo luxemburguês agora." },
        { lb:"Bis eng ___ Kéier!", answer:"aner", pt:"Até a próxima!" }] },

    { id:"a1-7", icon:"🏷️", title:"Artigos e gênero",
      goal:"Consigo usar o artigo certo (den/d', en/eng, keen/keng) e as formas de ênfase dee/déi/dat com os objetos e pessoas do dia a dia.",
      notes:`<p>O luxemburguês tem três gêneros. O artigo definido é <b>den</b> (masculino) e <b>d'</b> (feminino, neutro e plural). O indefinido é <b>en</b> (masculino e neutro) e <b>eng</b> (feminino). A negação de um substantivo usa <b>keen / keng</b> ("nenhum").</p>
<div class="table-wrap"><table><tr><th></th><th>masculino</th><th>feminino</th><th>neutro</th><th>plural</th></tr>
<tr><td>definido (o, a)</td><td>den / de</td><td>d'</td><td>d'</td><td>d'</td></tr>
<tr><td>indefinido (um, uma)</td><td>en / e</td><td>eng</td><td>en / e</td><td>–</td></tr>
<tr><td>negativo (nenhum)</td><td>keen / kee</td><td>keng</td><td>keen / kee</td><td>keng</td></tr>
<tr><td>ênfase (esse, essa)</td><td>deen / dee</td><td>déi</td><td>dat</td><td>déi</td></tr></table></div>
<p>Pela regra do n, <b>den</b>, <b>en</b>, <b>keen</b> e <b>deen</b> perdem o n antes da maioria das consoantes: <button class="say" data-say="de Mann">de Mann</button>, <button class="say" data-say="e Kand">e Kand</button>, <button class="say" data-say="Ech hu kee Bic.">Ech hu kee Bic.</button> Antes de vogal ou de n, d, t, z, h o n fica: <button class="say" data-say="den Hond">den Hond</button>, <button class="say" data-say="Ech hu keen Auto.">Ech hu keen Auto.</button></p>
<p><b>Boa notícia:</b> diferente do alemão, no luxemburguês o objeto direto (acusativo) usa os mesmos artigos do sujeito: <i>Den Hond ass hei</i> e <i>Ech gesinn den Hond</i>.</p>
<p>Para apontar algo, use a forma de ênfase com <b>do</b> (ali): <button class="say" data-say="Déi Fra do schwätzt Lëtzebuergesch.">Déi Fra do schwätzt Lëtzebuergesch.</button></p>
<p>Aprenda cada substantivo sempre junto com o artigo. O gênero nem sempre é igual ao do português: <i>d'Meedchen</i> (a menina) é neutro, <i>de Computer</i> é masculino. Algumas pistas: palavras em <b>-chen</b> são neutras; em <b>-ung</b> são femininas (<i>d'Zeitung</i>, <i>d'Rechnung</i>).</p>`,
      vocab:[["den Hond","o cachorro (pl. d'Hënn)"],["d'Kaz","o gato / a gata (pl. d'Kazen)"],["en Hond","um cachorro"],["eng Kaz","um gato / uma gata"],["e Kand","uma criança"],["d'Meedchen","a menina, neutro (pl. d'Meedercher)"],["de Bouf","o menino (pl. d'Bouwen)"],["den Auto","o carro (pl. d'Autoen)"],["d'Buch","o livro, neutro (pl. d'Bicher)"],["de Schlëssel","a chave (pl. d'Schlësselen)"],["d'Zeitung","o jornal (pl. d'Zeitungen)"],["de Portmonni","a carteira (pl. d'Portmonnien)"],["de Brëll","os óculos (pl. d'Brëller)"],["de Bic","a caneta (pl. d'Bicken)"],["d'Heft","o caderno, neutro (pl. d'Hefter)"],["de Computer","o computador (pl. d'Computeren)"],["d'Auer","o relógio / a hora (pl. d'Aueren)"],["do","ali, lá"],["Dat ass keen Hond, dat ass eng Kaz!","Isso não é um cachorro, é um gato!"],["Ech hu keen Auto.","Não tenho carro."],["Ech hu kee Bic.","Não tenho caneta."],["Hues du e Bic?","Você tem uma caneta?"],["Wou ass mäi Schlëssel?","Cadê a minha chave?"],["Wou ass den Handy?","Cadê o celular?"],["Dat Buch ass gutt.","Esse livro é bom."],["Dee Mann do ass mäin Noper.","Aquele homem ali é o meu vizinho."],["Déi Fra do schwätzt Lëtzebuergesch.","Aquela mulher ali fala luxemburguês."],["Ech liesen d'Zeitung.","Eu leio o jornal."],["Ech hunn e Buch an eng Zeitung.","Tenho um livro e um jornal."],["D'Meedchen ass ganz léif.","A menina é muito querida."],["Dat ass eng gutt Fro.","Essa é uma boa pergunta."]],
      dialog:{ title:"Cadê a chave?",
        lines:[["Isaac","Ana, wou ass mäi Schlëssel?","Ana, cadê a minha chave?"],
          ["Ana","Den Hausschlëssel? Um Dësch.","A chave de casa? Na mesa."],
          ["Isaac","Nee, um Dësch ass kee Schlëssel.","Não, na mesa não tem chave nenhuma."],
          ["Ana","Kuck an denger Täsch.","Olha na sua bolsa."],
          ["Isaac","An der Täsch sinn e Bic, en Heft an eng Zeitung. Mee kee Schlëssel!","Na bolsa tem uma caneta, um caderno e um jornal. Mas nenhuma chave!"],
          ["Ana","An dee Schlëssel do, beim Computer?","E aquela chave ali, perto do computador?"],
          ["Isaac","Dat ass den Autosschlëssel.","Essa é a chave do carro."],
          ["Ana","An den Handy? Hues du den Handy?","E o celular? Você está com o celular?"],
          ["Isaac","Jo, den Handy hunn ech.","Sim, o celular eu tenho."],
          ["Ana","Ah! Do ass e Schlëssel, ënnert der Zeitung!","Ah! Ali tem uma chave, embaixo do jornal!"],
          ["Isaac","Super! Merci, Ana!","Ótimo! Obrigado, Ana!"],
          ["Ana","Gär geschitt. An elo séier, de Bus kënnt!","De nada. E agora rápido, o ônibus está chegando!"]],
        questions:[{ q:"O que o Isaac está procurando?", options:["A chave de casa","O celular","Um livro"], answer:"A chave de casa" },
          { q:"O que tem na bolsa?", options:["Uma caneta, um caderno e um jornal","O celular e a chave","Um livro e um relógio"], answer:"Uma caneta, um caderno e um jornal" },
          { q:"Onde estava a chave?", options:["Embaixo do jornal","Na mesa","Perto do computador"], answer:"Embaixo do jornal" },
          { q:"Por que eles precisam se apressar?", options:["O ônibus está chegando","Estão atrasados para o trabalho","O café vai fechar"], answer:"O ônibus está chegando" }] },
      drills:[{ lb:"___ Hond ass grouss.", answer:"Den", pt:"O cachorro é grande.", hint:"o (masc., H mantém o n)" },
        { lb:"___Kaz ass hei.", answer:"D'", pt:"O gato está aqui.", hint:"a (fem.)" },
        { lb:"Ech hunn ___ Hond.", answer:"en", pt:"Eu tenho um cachorro.", hint:"um (masc.)" },
        { lb:"Ech hunn ___ Kaz.", answer:"eng", pt:"Eu tenho uma gata.", hint:"uma (fem.)" },
        { lb:"Ech hunn ___ Buch.", answer:"e", pt:"Eu tenho um livro.", hint:"um (neutro, regra do n antes de B)" },
        { lb:"Ech hu ___ Auto.", answer:"keen", pt:"Não tenho carro.", hint:"nenhum (masc., antes de vogal)" },
        { lb:"Ech hu ___ Bic.", answer:"kee", pt:"Não tenho caneta.", hint:"keen + regra do n" },
        { lb:"Ech hu ___ Zeitung.", answer:"keng", pt:"Não tenho jornal.", hint:"nenhum (fem.)" },
        { lb:"___ Fra do schwätzt Lëtzebuergesch.", answer:"Déi", pt:"Aquela mulher ali fala luxemburguês.", hint:"ênfase, fem." },
        { lb:"___ Buch ass gutt.", answer:"Dat", pt:"Esse livro é bom.", hint:"ênfase, neutro" },
        { lb:"___ Mann do ass mäin Noper.", answer:"Dee", pt:"Aquele homem ali é o meu vizinho.", hint:"ênfase, masc. (regra do n antes de M)" },
        { lb:"___Meedchen ass sechs Joer al.", answer:"D'", pt:"A menina tem seis anos.", hint:"a menina (neutro)" }] },

    { id:"a1-8", icon:"⚙️", title:"Verbos sinn e hunn",
      goal:"Consigo dizer como estou, o que tenho e o que não tenho, e fazer perguntas de sim ou não com sinn e hunn.",
      notes:`<div class="table-wrap"><table><tr><th>Pessoa</th><th>sinn (ser/estar)</th><th>hunn (ter)</th></tr>
<tr><td>ech</td><td>sinn</td><td>hunn</td></tr><tr><td>du</td><td>bass</td><td>hues</td></tr>
<tr><td>hien / hatt / si / et</td><td>ass</td><td>huet</td></tr><tr><td>mir</td><td>sinn</td><td>hunn</td></tr>
<tr><td>dir / Dir</td><td>sidd</td><td>hutt</td></tr><tr><td>si (eles)</td><td>sinn</td><td>hunn</td></tr></table></div>
<p>Particípios (para o passado, no A2): <b>gewiescht</b> (sinn) e <b>gehat</b> (hunn).</p>
<p>Pela regra do n, <i>sinn</i> e <i>hunn</i> viram <b>si</b> e <b>hu</b> antes da maioria das consoantes: <button class="say" data-say="Ech si midd.">Ech si midd.</button> · <button class="say" data-say="Ech hu keng Zäit.">Ech hu keng Zäit.</button> Antes de vogal e de n, d, t, z, h o n fica: <button class="say" data-say="Ech sinn net midd.">Ech sinn net midd.</button> · <button class="say" data-say="Ech hunn Honger.">Ech hunn Honger.</button></p>
<p><b>Perguntas de sim ou não:</b> o verbo vai para o começo. <button class="say" data-say="Bass du midd?">Bass du midd?</button> · <button class="say" data-say="Hutt Dir Zäit?">Hutt Dir Zäit?</button></p>
<p><b>Negação:</b> <b>net</b> nega o verbo ou o adjetivo (<i>Ech sinn net krank</i>); <b>keen / keng</b> nega um substantivo (<i>Ech hu keen Hond</i>).</p>
<p><b>Cuidado, brasileiro!</b> Onde dizemos "estou com fome/frio/medo", o luxemburguês usa <b>hunn</b>: <i>Ech hunn Honger</i>, <i>Ech hunn Angscht</i>, <i>Ech hunn et kal</i> (estou com frio), <i>Ech hunn et waarm</i> (estou com calor). Mas a idade é com <b>sinn</b>: <i>Ech sinn drësseg Joer al.</i></p>`,
      vocab:[["sinn","ser / estar (gewiescht)"],["hunn","ter (gehat)"],["midd","cansado"],["krank","doente"],["frou","contente, feliz"],["zefridden","satisfeito"],["doheem","em casa"],["d'Äntwert","a resposta (pl. d'Äntwerten)"],["de Problem","o problema (pl. d'Problemer)"],["Ech si midd.","Estou cansado."],["Ech sinn net midd.","Não estou cansado."],["Bass du midd?","Você está cansado?"],["Ech si krank.","Estou doente."],["Du bass ganz léif.","Você é muito gentil."],["Si ass Dokter.","Ela é médica."],["Mir sinn aus Portugal.","Somos de Portugal."],["Mir si frou.","Estamos contentes."],["Sidd Dir zefridden?","O(a) senhor(a) está satisfeito(a)?"],["Si sinn doheem.","Eles estão em casa."],["Ass hien doheem?","Ele está em casa?"],["Mir hunn en Hond.","Temos um cachorro."],["Hues du Zäit?","Você tem tempo?"],["Hien huet zwee Kanner.","Ele tem dois filhos."],["Ech hu keng Zäit.","Não tenho tempo."],["Hutt Dir eng Fro?","O(a) senhor(a) tem alguma pergunta?"],["Hues du en Auto?","Você tem carro?"],["Mir hunn e Problem.","Temos um problema."],["Ech hunn Angscht.","Estou com medo."],["Ech hunn et kal.","Estou com frio."],["Hues du et waarm?","Você está com calor?"],["Ech hu keen Hond.","Não tenho cachorro."]],
      dialog:{ title:"Convite para uma festa",
        lines:[["Tom","Moien Isaac! Hues du haut Zäit?","Oi, Isaac! Você tem tempo hoje?"],
          ["Isaac","Haut? Nee, ech hu keng Zäit. Ech sinn um Bureau.","Hoje? Não, não tenho tempo. Estou no escritório."],
          ["Tom","An de Weekend? Mir hunn e Fest doheem.","E no fim de semana? Vamos ter uma festa em casa."],
          ["Isaac","De Weekend hunn ech Zäit! Wien ass do?","No fim de semana eu tenho tempo! Quem vai estar lá?"],
          ["Tom","Meng Schwëster an hire Mann, an e puer Frënn.","Minha irmã e o marido dela, e alguns amigos."],
          ["Isaac","Super. Sinn och Kanner do?","Ótimo. Vai ter criança também?"],
          ["Tom","Jo, meng Schwëster huet zwee Kanner. Si sinn ganz léif.","Sim, minha irmã tem dois filhos. Eles são muito queridos."],
          ["Isaac","An hues du nach en Hond?","E você ainda tem um cachorro?"],
          ["Tom","Nee, mir hu keen Hond méi. Mee mir hunn elo eng Kaz.","Não, não temos mais cachorro. Mas agora temos uma gata."],
          ["Isaac","Eng Kaz? Kee Problem, ech hu Kaze gär.","Uma gata? Sem problema, eu gosto de gatos."],
          ["Tom","Perfekt! Bass du um siwen Auer do?","Perfeito! Você chega às sete?"],
          ["Isaac","Jo, ech sinn do. Bis Samschdeg!","Sim, eu estarei lá. Até sábado!"]],
        questions:[{ q:"Por que o Isaac não tem tempo hoje?", options:["Está no escritório","Está doente","Está cansado"], answer:"Está no escritório" },
          { q:"Quem vai à festa?", options:["A irmã do Tom, o marido dela e alguns amigos","Os pais do Tom","Os vizinhos do Isaac"], answer:"A irmã do Tom, o marido dela e alguns amigos" },
          { q:"Quantos filhos a irmã do Tom tem?", options:["Dois","Um","Três"], answer:"Dois" },
          { q:"Que animal o Tom tem agora?", options:["Uma gata","Um cachorro","Nenhum"], answer:"Uma gata" }] },
      drills:[{ lb:"Ech ___ midd.", answer:"si", pt:"Estou cansado.", hint:"sinn + regra do n antes de m" },
        { lb:"Du ___ ganz léif.", answer:"bass", pt:"Você é muito gentil.", hint:"sinn (du)" },
        { lb:"Hien ___ doheem.", answer:"ass", pt:"Ele está em casa.", hint:"sinn (hien)" },
        { lb:"Mir ___ aus Brasilien.", answer:"sinn", pt:"Somos do Brasil.", hint:"sinn (antes de vogal o n fica)" },
        { lb:"___ Dir zefridden?", answer:"Sidd", pt:"O senhor está satisfeito?", hint:"sinn (Dir)" },
        { lb:"Ech ___ eng Fro.", answer:"hunn", pt:"Tenho uma pergunta.", hint:"hunn (antes de vogal)" },
        { lb:"Du ___ e Problem.", answer:"hues", pt:"Você tem um problema.", hint:"hunn (du)" },
        { lb:"Hatt ___ zwou Kazen.", answer:"huet", pt:"Ela tem duas gatas.", hint:"hunn (hatt)" },
        { lb:"Mir ___ keen Hond.", answer:"hu", pt:"Não temos cachorro.", hint:"hunn + regra do n antes de k" },
        { lb:"___ Dir Zäit?", answer:"Hutt", pt:"O senhor tem tempo?", hint:"hunn (Dir)" },
        { lb:"Ech hunn et ___.", answer:"kal", pt:"Estou com frio." },
        { lb:"Ech sinn ___ krank.", answer:"net", pt:"Não estou doente." }] },

    { id:"a1-9", icon:"🎨", title:"Cores",
      goal:"Consigo dizer e perguntar a cor das coisas, dizer de que cor eu gosto e descrever objetos com cor e tamanho.",
      notes:`<p>Depois do verbo a cor não muda: <button class="say" data-say="Mäin Auto ass blo.">Mäin Auto ass blo.</button> Para perguntar a cor: <button class="say" data-say="Wat fir eng Faarf huet däin Auto?">Wat fir eng Faarf huet däin Auto?</button></p>
<p><b>Antes do substantivo</b> o adjetivo ganha terminação (depois de <i>en / eng</i>):</p>
<div class="table-wrap"><table><tr><th>gênero</th><th>terminação</th><th>exemplo</th></tr>
<tr><td>masculino</td><td>-en (regra do n: -e)</td><td>e schwaarzen Hond · e roude Bic</td></tr>
<tr><td>feminino</td><td>nenhuma</td><td>eng wäiss Kaz · eng blo Taass</td></tr>
<tr><td>neutro</td><td>-t</td><td>e grousst Haus · e klengt Kand</td></tr>
<tr><td>plural</td><td>nenhuma</td><td>grouss Beem</td></tr></table></div>
<p>Repare: <b>rout</b> vira <b>roud-</b> com terminação (<i>e roude Bic</i>), como no nome da bandeira civil: <b>de Roude Léiw</b> (o Leão Vermelho).</p>
<p>Tons claros e escuros: <b>hell</b> + cor e <b>donkel</b> + cor, numa palavra só: <i>hellblo</i> (azul-claro), <i>donkelgréng</i> (verde-escuro).</p>
<p>Para dizer de que cor você gosta, use <b>gär</b> com <b>hunn</b>: <button class="say" data-say="Ech hu gréng gär.">Ech hu gréng gär.</button> (eu gosto de verde).</p>
<p>As cores da bandeira luxemburguesa são <b>rout, wäiss a blo</b>, parecidas com as da Holanda, mas com um azul mais claro.</p>`,
      vocab:[["rout","vermelho"],["wäiss","branco"],["blo","azul"],["giel","amarelo"],["gréng","verde"],["schwaarz","preto"],["brong","marrom"],["gro","cinza"],["rosa","rosa"],["orange","laranja (cor)"],["beige","bege"],["hellblo","azul-claro"],["donkel","escuro"],["grouss","grande"],["kleng","pequeno"],["d'Faarf","a cor (pl. d'Faarwen)"],["de Fändel","a bandeira (pl. d'Fändelen)"],["den Himmel","o céu"],["de Bam","a árvore (pl. d'Beem)"],["d'Blumm","a flor (pl. d'Blummen)"],["d'Sonn","o sol"],["Mäin Auto ass blo.","Meu carro é azul."],["Wat fir eng Faarf huet däin Auto?","De que cor é o seu carro?"],["Den Himmel ass haut gro.","O céu está cinza hoje."],["De Fändel ass rout, wäiss a blo.","A bandeira é vermelha, branca e azul."],["De Roude Léiw","O Leão Vermelho (bandeira civil de Luxemburgo)"],["Ech hunn e schwaarzen Hond.","Tenho um cachorro preto."],["Hues du e roude Bic?","Você tem uma caneta vermelha?"],["Ech hätt gär eng blo Taass.","Eu queria uma xícara azul."],["D'Beem si gréng.","As árvores estão verdes."],["D'Blumme si rosa.","As flores são cor-de-rosa."],["D'Sonn ass giel.","O sol é amarelo."],["Meng Kaz ass ganz kleng.","Minha gata é bem pequena."],["Ass den Auto nei oder al?","O carro é novo ou velho?"],["Ech hu gréng gär.","Eu gosto de verde."],["Ech hunn e grousst Haus.","Tenho uma casa grande."]],
      dialog:{ title:"A gata sumiu!",
        lines:[["Monique","Isaac, mir sichen eis Kaz!","Isaac, estamos procurando a nossa gata!"],
          ["Isaac","Oh nee! Wéi gesäit se aus?","Ah, não! Como ela é?"],
          ["Monique","Si ass kleng a schwaarz. D'Patte si wäiss.","Ela é pequena e preta. As patas são brancas."],
          ["Isaac","A wéi heescht se?","E como ela se chama?"],
          ["Monique","Si heescht Mimi. D'Halsband ass rout.","Ela se chama Mimi. A coleira é vermelha."],
          ["Isaac","Kuck do, bei de Blummen! Ass dat d'Mimi?","Olha ali, perto das flores! É a Mimi?"],
          ["Monique","Nee, déi Kaz ass gro. D'Mimi ass schwaarz.","Não, aquela gata é cinza. A Mimi é preta."],
          ["Isaac","An do, bei deem grousse Bam?","E ali, perto daquela árvore grande?"],
          ["Monique","Jo! Dat ass d'Mimi! Schwaarz, mat wäisse Patten an engem rouden Halsband.","Sim! É a Mimi! Preta, com patas brancas e uma coleira vermelha."],
          ["Isaac","Wat fir eng schéi Kaz!","Que gata bonita!"],
          ["Monique","Merci, Isaac! Du bass e Schatz.","Obrigada, Isaac! Você é um amor."]],
        questions:[{ q:"Como é a gata da Monique?", options:["Pequena e preta, com patas brancas","Grande e cinza","Branca com patas pretas"], answer:"Pequena e preta, com patas brancas" },
          { q:"De que cor é a coleira?", options:["Vermelha","Azul","Verde"], answer:"Vermelha" },
          { q:"Que gato está perto das flores?", options:["Um gato cinza","A Mimi","Um gato branco"], answer:"Um gato cinza" },
          { q:"Onde eles encontram a Mimi?", options:["Perto da árvore grande","Embaixo do carro","Nas flores"], answer:"Perto da árvore grande" }] },
      drills:[{ lb:"D'Sonn ass ___.", answer:"giel", pt:"O sol é amarelo." },
        { lb:"Den Himmel ass ___.", answer:"blo", pt:"O céu é azul." },
        { lb:"De Fändel ass rout, ___ a blo.", answer:"wäiss", pt:"A bandeira é vermelha, branca e azul." },
        { lb:"Ech hunn e schwaarz___ Hond.", answer:"en", pt:"Tenho um cachorro preto.", hint:"terminação masc. (H mantém o n)" },
        { lb:"Hues du e roud___ Bic?", answer:"e", pt:"Você tem uma caneta vermelha?", hint:"terminação masc. + regra do n antes de B" },
        { lb:"Ech hunn eng ___ Kaz.", answer:"wäiss", pt:"Tenho uma gata branca.", hint:"branco (fem.: sem terminação)" },
        { lb:"Ech hunn e grouss___ Haus.", answer:"t", pt:"Tenho uma casa grande.", hint:"terminação neutra" },
        { lb:"Wat fir eng ___ huet däin Auto?", answer:"Faarf", pt:"De que cor é o seu carro?" },
        { lb:"D'Beem ___ gréng.", answer:"si", pt:"As árvores estão verdes.", hint:"sinn + regra do n antes de g" },
        { lb:"Mäin Auto ass ___.", answer:"hellblo", pt:"Meu carro é azul-claro." },
        { lb:"D'Kaz ass ___, net grouss.", answer:"kleng", pt:"A gata é pequena, não é grande." }] },

    { id:"a1-10", icon:"🍽️", title:"Comida e bebida",
      goal:"Consigo dizer do que gosto e do que não gosto de comer e beber, falar das refeições do dia e reconhecer pratos típicos luxemburgueses.",
      notes:`<p>Para dizer do que você gosta, use <b>gär</b> depois do verbo: <button class="say" data-say="Ech drénke gär Waasser.">Ech drénke gär Waasser.</button> Para dizer do que não gosta, use <b>net gär</b>: <button class="say" data-say="Ech iessen net gär Fleesch.">Ech iessen net gär Fleesch.</button> Para o que você prefere, <b>léiwer</b>: <button class="say" data-say="Ech iesse léiwer Fësch wéi Fleesch.">Ech iesse léiwer Fësch wéi Fleesch.</button></p>
<div class="table-wrap"><table><tr><th>Pessoa</th><th>iessen (comer)</th><th>drénken (beber)</th></tr>
<tr><td>ech</td><td>iessen</td><td>drénken</td></tr><tr><td>du</td><td><b>ëss</b></td><td>drénks</td></tr>
<tr><td>hien / hatt</td><td><b>ësst</b></td><td>drénkt</td></tr><tr><td>mir</td><td>iessen</td><td>drénken</td></tr>
<tr><td>dir / Dir</td><td>iesst</td><td>drénkt</td></tr><tr><td>si</td><td>iessen</td><td>drénken</td></tr></table></div>
<p>Repare na regra do n: <i>Ech iesse gär</i>, <i>Ech drénke gär</i> (o n cai antes de g), mas <i>Ech iessen net gär</i> (o n fica antes de n).</p>
<p><b>As refeições:</b> <b>d'Moiesiessen</b> (café da manhã), <b>d'Mëttegiessen</b> (almoço) e <b>d'Owesiessen</b> (jantar). Muitas empresas e escolas têm <b>Kantin</b> (cantina) com prato do dia.</p>
<p><b>Pratos típicos:</b> <b>Judd mat Gaardebounen</b> (carne de porco defumada com favas, o prato nacional), <b>Bouneschlupp</b> (sopa de vagem), <b>Kniddelen</b> (bolinhos de farinha), <b>Rieslingspaschtéit</b> (torta de carne com vinho Riesling) e as <b>Gromperekichelcher</b>, bolinhos de batata fritos vendidos nas feiras. A <b>Gromper</b> (batata) está em quase tudo!</p>`,
      vocab:[["d'Brout","o pão"],["de Botter","a manteiga"],["de Kéis","o queijo"],["d'Fleesch","a carne"],["de Fësch","o peixe"],["de Poulet","o frango"],["d'Bouneschlupp","a sopa de vagem (pl. d'Bouneschluppen)"],["d'Kniddelen","os bolinhos de farinha (prato típico)"],["d'Gromper","a batata (pl. d'Gromperen)"],["d'Nuddelen","o macarrão, a massa"],["d'Zopp","a sopa (pl. d'Zoppen)"],["d'Geméis","os legumes, as verduras"],["d'Uebst","a fruta"],["de Schockela","o chocolate"],["de Béier","a cerveja"],["de Wäin","o vinho"],["d'Moiesiessen","o café da manhã"],["d'Mëttegiessen","o almoço"],["d'Owesiessen","o jantar"],["Ech hunn Honger.","Estou com fome."],["Ech hunn Duuscht.","Estou com sede."],["Ech drénke gär Waasser.","Eu gosto de beber água."],["Ech iessen net gär Fleesch.","Não gosto de comer carne."],["Ech drénken net gär Béier.","Não gosto de beber cerveja."],["Wat ëss du gär?","O que você gosta de comer?"],["Ëss du gär Geméis?","Você gosta de comer legumes?"],["Ech iesse léiwer Fësch wéi Fleesch.","Prefiro comer peixe a carne."],["Ech iesse kee Fleesch.","Eu não como carne."],["Ech iessen all Dag en Apel.","Eu como uma maçã todo dia."],["Moies iessen ech Brout mat Botter.","De manhã eu como pão com manteiga."],["Mir iessen owes waarm.","À noite a gente come comida quente."],["Wat gëtt et haut z'iessen?","O que tem para comer hoje?"],["Dat schmaacht gutt!","Isso tem um gosto bom!"],["D'Gromperekichelcher si lecker.","Os bolinhos de batata são gostosos."]],
      dialog:{ title:"Almoço na cantina",
        lines:[["Laura","Ech hunn Honger! Wat gëtt et haut z'iessen?","Estou com fome! O que tem para comer hoje?"],
          ["Isaac","Haut gëtt et Bouneschlupp oder Fësch mat Gromperen.","Hoje tem sopa de vagem ou peixe com batatas."],
          ["Laura","Ech iesse gär Bouneschlupp. An du?","Eu gosto de sopa de vagem. E você?"],
          ["Isaac","Ech kennen dat net. Wat ass dat?","Eu não conheço. O que é isso?"],
          ["Laura","Dat ass eng Zopp mat Bounen, Gromperen a Speck.","É uma sopa com vagem, batatas e bacon."],
          ["Isaac","Hmm, ech iesse léiwer Fësch. Ech iessen net gär Speck.","Hmm, prefiro peixe. Não gosto de bacon."],
          ["Laura","Wat drénks du?","O que você vai beber?"],
          ["Isaac","E Glas Waasser. Ech hunn Duuscht.","Um copo de água. Estou com sede."],
          ["Laura","Ech och.","Eu também."],
          ["Laura","An? Schmaacht et?","E aí? Está gostoso?"],
          ["Isaac","Jo, de Fësch ass ganz lecker!","Sim, o peixe está muito gostoso!"],
          ["Laura","D'Zopp och. Samschdes iesse mir Judd mat Gaardebounen bei menger Bomi.","A sopa também. Aos sábados a gente come Judd com favas na casa da minha avó."],
          ["Isaac","Judd? Dat kennen ech net.","Judd? Isso eu não conheço."],
          ["Laura","Dat ass Schwéngefleesch mat décke Bounen. Dat ass typesch lëtzebuergesch!","É carne de porco com favas. É típico de Luxemburgo!"]],
        questions:[{ q:"Que pratos tem na cantina hoje?", options:["Sopa de vagem ou peixe com batatas","Frango com arroz","Macarrão"], answer:"Sopa de vagem ou peixe com batatas" },
          { q:"O que o Isaac escolhe?", options:["Peixe","Sopa","Carne de porco"], answer:"Peixe" },
          { q:"O que o Isaac bebe?", options:["Água","Cerveja","Vinho"], answer:"Água" },
          { q:"Onde a Laura come Judd mat Gaardebounen?", options:["Na casa da avó","Na cantina","Num restaurante"], answer:"Na casa da avó" }] },
      drills:[{ lb:"Ech ___ gär Fësch.", answer:"iesse", pt:"Eu gosto de comer peixe.", hint:"iessen + regra do n antes de g" },
        { lb:"Wat ___ du gär?", answer:"ëss", pt:"O que você gosta de comer?", hint:"iessen (du)" },
        { lb:"Hatt ___ gär Uebst.", answer:"ësst", pt:"Ela gosta de comer fruta.", hint:"iessen (hatt)" },
        { lb:"Du ___ gär Kaffi.", answer:"drénks", pt:"Você gosta de beber café.", hint:"drénken (du)" },
        { lb:"Mir ___ gär Wäin.", answer:"drénke", pt:"A gente gosta de beber vinho.", hint:"drénken + regra do n antes de g" },
        { lb:"Ech iessen ___ gär Fleesch.", answer:"net", pt:"Não gosto de comer carne." },
        { lb:"Ech iesse ___ Fësch wéi Fleesch.", answer:"léiwer", pt:"Prefiro comer peixe a carne." },
        { lb:"Ech iesse ___ Fleesch.", answer:"kee", pt:"Eu não como carne.", hint:"nenhum (keen + regra do n)" },
        { lb:"Ech ___ Honger.", answer:"hunn", pt:"Estou com fome." },
        { lb:"Dat ___ gutt!", answer:"schmaacht", pt:"Isso tem um gosto bom!", hint:"schmaachen" },
        { lb:"Wat gëtt et haut z'___?", answer:"iessen", pt:"O que tem para comer hoje?" },
        { lb:"Moies iessen ech Brout mat ___.", answer:"Botter", pt:"De manhã eu como pão com manteiga." }] }

  ]}
);
