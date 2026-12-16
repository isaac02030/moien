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
      vocab:[["d'Mamm","a mãe (pl. d'Mammen)"],["de Papp","o pai (pl. d'Pappen)"],["d'Elteren","os pais"],["de Brudder","o irmão (pl. d'Bridder)"],["d'Schwëster","a irmã (pl. d'Schwësteren)"],["d'Geschwëster","os irmãos (irmãos e irmãs)"],["de Jong","o filho / o menino (pl. d'Jongen)"],["d'Duechter","a filha (pl. d'Diechter)"],["d'Kand","a criança / o filho (pl. d'Kanner)"],["d'Kanner","as crianças / os filhos"],["d'Bomi","a avó (pl. d'Bomien)"],["de Bopi","o avô (pl. d'Bopien)"],["d'Grousselteren","os avós"],["de Monni","o tio (pl. d'Monnien)"],["d'Tatta","a tia (pl. d'Tattaen)"],["de Koseng","o primo (pl. d'Kosengen)"],["d'Kusin","a prima (pl. d'Kusinnen)"],["den Enkel","o neto (pl. d'Enkelen)"],["de Mann","o homem / o marido (pl. d'Männer)"],["d'Fra","a mulher / a esposa (pl. d'Fraen)"],["d'Famill","a família (pl. d'Famillen)"],["bestuet","casado"],["Ech hunn zwee Kanner.","Eu tenho dois filhos."],["Dat ass mäi Brudder.","Este é o meu irmão."],["Hatt ass meng Schwëster.","Ela é a minha irmã."],["Ech hunn zwee Bridder an eng Schwëster.","Tenho dois irmãos e uma irmã."],["Hues du Geschwëster?","Você tem irmãos?"],["Ech hu keng Geschwëster.","Não tenho irmãos."],["Sidd Dir bestuet?","O(a) senhor(a) é casado(a)?"],["Jo, ech si bestuet.","Sim, sou casado."],["Dat ass meng Fra.","Esta é a minha esposa."],["Wéi heescht däi Papp?","Como se chama o seu pai?"],["Meng Eltere wunnen a Brasilien.","Meus pais moram no Brasil."],["Mäi Jong ass fënnef Joer al.","Meu filho tem cinco anos."],["Hutt Dir Kanner?","O(a) senhor(a) tem filhos?"],["Meng Duechter geet an d'Schoul.","Minha filha vai à escola."]],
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
//PARTE2
  ]}
);
