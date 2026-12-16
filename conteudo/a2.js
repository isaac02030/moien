/* Conteúdo do nível A2 do Moien. Formato: ver conteudo/FORMATO.md */
(window.MOIEN_CURSO = window.MOIEN_CURSO || []).push(
{ level:"A2", name:"Básico", color:"#14b8a6", desc:"Rotina, cidade, casa, passado, compras, verbos modais e separáveis, corpo e transporte.", units:[
    { id:"a2-1", icon:"🗓️", title:"Dias e horas",
      goal:"Consigo dizer os dias, os meses e as datas, perguntar e dizer as horas (com Véierel e hallwer) e combinar um horário.",
      notes:`<p>Os dias da semana são substantivos e começam com maiúscula. Para um dia específico (esta segunda, a próxima segunda) usa-se <b>e</b> / <b>en</b> + dia: <button class="say" data-say="Mir gesinn eis e Méindeg.">Mir gesinn eis e Méindeg.</button> (A gente se vê na segunda.) Repare na regra do n: <b>e Méindeg</b>, mas <b>en Dënschdeg</b> e <b>en Donneschdeg</b> (o n fica antes de D).</p>
<p>Para um hábito ("toda segunda") o dia vira advérbio, com minúscula e <b>-s</b>: <b>méindes</b>, <b>dënschdes</b>, <b>samschdes</b>, <b>sonndes</b>: <button class="say" data-say="Sonndes schlofen ech laang.">Sonndes schlofen ech laang.</button></p>
<p><b>Meses</b> (todos masculinos): Januar, Februar, Mäerz, Abrëll, Mee, Juni, Juli, August, September, Oktober, November, Dezember. "Em março" = <b>am Mäerz</b>.</p>
<p><b>Datas</b> usam o número ordinal com <b>den</b>: <b>den éischten</b> (1º), <b>den zweeten</b> (2º), <b>den drëtten</b> (3º), <b>de véierten</b> (4º), depois <b>-ten</b> até 19 (<i>zéngten</i>) e <b>-sten</b> a partir de 20 (<i>zwanzegsten</i>). A regra do n age no artigo e no ordinal: <button class="say" data-say="Haut ass den éischten Oktober.">Haut ass den éischten Oktober.</button> mas <button class="say" data-say="Den Nationalfeierdag ass den dräianzwanzegste Juni.">Den Nationalfeierdag ass den dräianzwanzegste Juni.</button></p>
<p><b>Horas.</b> "Que horas são?" = <b>Wéi vill Auer ass et?</b> ou <b>Wéi spéit ass et?</b> "A que horas?" = <b>Um wéi vill Auer?</b> (você também vai ver escrito <i>ëm</i>). A meia hora conta para a hora seguinte, como no alemão: <b>hallwer véier</b> = 3h30.</p>
<div class="table-wrap"><table><tr><th>Hora</th><th>Luxemburguês</th></tr>
<tr><td>8h00</td><td>aacht Auer</td></tr><tr><td>8h10</td><td>zéng op aacht</td></tr>
<tr><td>8h15</td><td>Véierel op aacht</td></tr><tr><td>8h25</td><td>fënnef vir hallwer néng</td></tr>
<tr><td>8h30</td><td>hallwer néng</td></tr><tr><td>8h45</td><td>Véierel vir néng</td></tr>
<tr><td>8h50</td><td>zéng vir néng</td></tr></table></div>
<p><b>op</b> = depois de, <b>vir</b> = antes de. Em horários oficiais (trem, cinema, Gemeng) usa-se o relógio de 24 horas: <i>siwenzéng Auer drësseg</i> (17h30).</p>
<p>Partes do dia: <b>moies</b> (de manhã), <b>mëttes</b> (ao meio-dia), <b>nomëttes</b> (à tarde), <b>owes</b> (à noite), <b>nuets</b> (de madrugada).</p>
<p><b>Língua falada:</b> a partir do A2 os diálogos usam as formas curtas que todo mundo usa: <b>Hues de Zäit?</b> (= Hues du Zäit?), <b>'t ass</b> (= et ass), <b>mer</b> (= mir), <b>se</b> (= si). Ao escrever com cuidado, use as formas completas.</p>
<p>Dica cultural: o feriado nacional (<i>Nationalfeierdag</i>) é no dia 23 de junho, com fogos na véspera na cidade de Luxemburgo. No fim de agosto começa a <i>Schueberfouer</i>, a grande feira da capital.</p>`,
      vocab:[["Méindeg","segunda-feira"],["Dënschdeg","terça-feira"],["Mëttwoch","quarta-feira"],["Donneschdeg","quinta-feira"],["Freideg","sexta-feira"],["Samschdeg","sábado"],["Sonndeg","domingo"],["haut","hoje"],["muer","amanhã"],["gëschter","ontem"],
        ["de Januar","janeiro"],["de Februar","fevereiro"],["de Mäerz","março"],["den Abrëll","abril"],["de Mee","maio"],["de Juni","junho"],["de Juli","julho"],["den August","agosto"],["de September","setembro"],["den Oktober","outubro"],["de November","novembro"],["den Dezember","dezembro"],
        ["méindes","às segundas-feiras (sempre)"],
        ["Wéi spéit ass et?","Que horas são? (outra forma)"],["Et ass dräi Auer.","São três horas."],["Et ass hallwer véier.","São três e meia."],["Et ass Véierel op aacht.","São oito e quinze."],["Et ass Véierel vir néng.","São quinze para as nove."],["Et ass fënnef vir hallwer zwielef.","São onze e vinte e cinco."],
        ["Um wéi vill Auer treffe mir eis?","A que horas a gente se encontra?"],["Wat fir en Dag ass haut?","Que dia (da semana) é hoje?"],["Haut ass Freideg.","Hoje é sexta-feira."],["Wéini ass däi Gebuertsdag?","Quando é o seu aniversário?"],["Mäi Gebuertsdag ass den éischten Oktober.","Meu aniversário é no dia 1º de outubro."],["Den Nationalfeierdag ass den dräianzwanzegste Juni.","O feriado nacional é no dia 23 de junho."],["Ech schaffe vu Méindeg bis Freideg.","Trabalho de segunda a sexta."],["Bis Méindeg!","Até segunda!"],["Ech hunn am Juli Vakanz.","Estou de férias em julho."],["Bis muer um néng Auer!","Até amanhã às nove!"]],
      dialog:{ title:"Combinando um café",
        lines:[["Claire","Moien, Isaac! Hues de dës Woch Zäit fir e Kaffi?","Oi, Isaac! Você tem tempo esta semana para um café?"],
          ["Isaac","Moien, Claire! Jo, gären. Wéini?","Oi, Claire! Sim, com prazer. Quando?"],
          ["Claire","Hues de e Mëttwoch Zäit?","Você tem tempo na quarta?"],
          ["Isaac","E Mëttwoch schaffen ech bis sechs Auer. Mee en Donneschdeg hunn ech fräi.","Na quarta eu trabalho até as seis. Mas na quinta estou de folga."],
          ["Claire","Super! Um wéi vill Auer?","Ótimo! A que horas?"],
          ["Isaac","Um hallwer fënnef? Geet dat?","Às quatro e meia? Dá certo?"],
          ["Claire","Hmm, do sinn ech nach op der Aarbecht. Um sechs Auer?","Hmm, nessa hora ainda estou no trabalho. Às seis?"],
          ["Isaac","Gutt, um sechs Auer. Wou?","Certo, às seis. Onde?"],
          ["Claire","Am Café niewent der Gare.","No café ao lado da estação."],
          ["Isaac","Perfekt.","Perfeito."],
          ["Claire","Iwwregens, e Freideg hunn ech Gebuertsdag!","Aliás, na sexta é meu aniversário!"],
          ["Isaac","Wierklech? Wéi al gëss de?","Sério? Quantos anos você vai fazer?"],
          ["Claire","Drësseg. Mee dat ass e Geheimnis!","Trinta. Mas isso é segredo!"],
          ["Isaac","Da bezuelen ech en Donneschdeg de Kaffi!","Então na quinta eu pago o café!"],
          ["Claire","Merci! Bis Donneschdeg, um sechs Auer!","Obrigada! Até quinta, às seis!"]],
        questions:[{ q:"Em que dia eles vão tomar café?", options:["Quarta-feira","Quinta-feira","Sexta-feira"], answer:"Quinta-feira" },
          { q:"A que horas eles se encontram?", options:["Às 16h30","Às 18h00","Às 18h30"], answer:"Às 18h00" },
          { q:"Onde fica o café?", options:["Ao lado da estação","Perto da prefeitura","No trabalho"], answer:"Ao lado da estação" },
          { q:"Por que o Isaac vai pagar o café?", options:["Ele perdeu uma aposta","A Claire faz aniversário na sexta","A Claire está sem dinheiro"], answer:"A Claire faz aniversário na sexta" }] },
      drills:[{ lb:"Et ass ___ op aacht.", answer:"Véierel", pt:"São oito e quinze.", hint:"um quarto" },
        { lb:"Et ass ___ véier.", answer:"hallwer", pt:"São três e meia.", hint:"meia (para as quatro)" },
        { lb:"Et ass fënnef ___ hallwer zwielef.", answer:"vir", pt:"São onze e vinte e cinco.", hint:"antes de" },
        { lb:"Wéi vill ___ ass et?", answer:"Auer", pt:"Que horas são?" },
        { lb:"Haut ass Méindeg, muer ass ___.", answer:"Dënschdeg", pt:"Hoje é segunda, amanhã é terça." },
        { lb:"Mir gesinn eis ___ Donneschdeg.", answer:"en", pt:"A gente se vê na quinta.", hint:"en ou e? (regra do n antes de D)" },
        { lb:"___ schlofen ech laang.", answer:"Sonndes", pt:"Aos domingos eu durmo até tarde.", hint:"aos domingos" },
        { lb:"Mäi Gebuertsdag ass den ___ Oktober.", answer:"éischten", pt:"Meu aniversário é no dia 1º de outubro.", hint:"1º (antes de vogal)" },
        { lb:"Den Nationalfeierdag ass den dräianzwanzegste ___.", answer:"Juni", pt:"O feriado nacional é no dia 23 de junho." },
        { lb:"Ech schaffe ___ Méindeg bis Freideg.", answer:"vu", accept:["vun"], pt:"Trabalho de segunda a sexta.", hint:"vun + regra do n" },
        { lb:"Um wéi vill Auer ___ mir eis?", answer:"treffe", accept:["treffen"], pt:"A que horas a gente se encontra?", hint:"treffen + regra do n" }] },

    { id:"a2-2", icon:"🏙️", title:"Na cidade",
      goal:"Consigo perguntar e explicar o caminho e dizer onde ficam a Gemeng, a Post, a Apdikt e a Gare, usando an/op com acusativo e dativo.",
      notes:`<p><b>Para onde?</b> (direção) usa acusativo: <b>an d'Stad</b>, <b>op d'Gare</b>, <b>an de Supermarché</b>. <b>Onde?</b> (lugar) usa dativo: <b>an der Stad</b>, <b>op der Gare</b>, <b>am Supermarché</b>.</p>
<div class="table-wrap"><table><tr><th>Lugar</th><th>Para onde? (acus.)</th><th>Onde? (dat.)</th></tr>
<tr><td>d'Gemeng (prefeitura)</td><td>op d'Gemeng</td><td>op der Gemeng</td></tr>
<tr><td>d'Post (correio)</td><td>op d'Post</td><td>op der Post</td></tr>
<tr><td>d'Bank</td><td>op d'Bank</td><td>op der Bank</td></tr>
<tr><td>d'Apdikt (farmácia)</td><td>an d'Apdikt</td><td>an der Apdikt</td></tr>
<tr><td>de Supermarché</td><td>an de Supermarché</td><td>am Supermarché</td></tr>
<tr><td>d'Spidol (hospital)</td><td>an d'Spidol</td><td>am Spidol</td></tr>
<tr><td>den Dokter</td><td>bei den Dokter</td><td>beim Dokter</td></tr></table></div>
<p>Repare: com Gare, Post, Gemeng, Bank e Aarbecht usa-se <b>op</b>; com lojas, prédios e a cidade, <b>an</b>. <b>am</b> = an dem, <b>um</b> = op dem, <b>beim</b> = bei dem. E <b>d'Stad</b> sozinha quer dizer a cidade de Luxemburgo (o centro).</p>
<p>Posição (com dativo): <b>niewent</b> (ao lado de), <b>vis-à-vis vun</b> (em frente a), <b>hannert</b> (atrás de), <b>virun</b> (na frente de), <b>tëscht</b> (entre), <b>um Eck</b> (na esquina): <button class="say" data-say="D'Post ass niewent der Bank.">D'Post ass niewent der Bank.</button></p>
<p>Para explicar o caminho a um desconhecido usa-se o imperativo com <b>Dir</b>: <button class="say" data-say="Gitt riichtaus bis op d'Kräizung.">Gitt riichtaus bis op d'Kräizung.</button> <button class="say" data-say="Huelt déi éischt Strooss lénks.">Huelt déi éischt Strooss lénks.</button></p>
<p>Dica cultural: quem se muda para Luxemburgo precisa se registrar na <b>Gemeng</b> logo após chegar (<i>sech op der Gemeng umellen</i>). A <b>Post</b> cuida de cartas, pacotes e também de telefone e internet. Farmácia de plantão: <i>d'Apdikt, déi Gard huet</i>.</p>`,
      vocab:[["d'Gare","a estação de trem (pl. d'Garen)"],["d'Strooss","a rua (pl. d'Stroossen)"],["lénks","à esquerda"],["riets","à direita"],["riichtaus","em frente, reto"],["d'Apdikt","a farmácia (pl. d'Apdikten)"],["d'Spidol","o hospital (pl. d'Spideeler)"],["d'Geschäft","a loja (pl. d'Geschäfter)"],
        ["d'Gemeng","a prefeitura, o município (pl. d'Gemengen)"],["d'Post","o correio"],["d'Bank","o banco (pl. d'Banken)"],["d'Kierch","a igreja (pl. d'Kierchen)"],["de Parking","o estacionamento (pl. d'Parkingen)"],["de Maart","o mercado, a feira (pl. d'Mäert)"],["d'Plaz","a praça (pl. d'Plazen)"],["d'Kräizung","o cruzamento (pl. d'Kräizungen)"],["d'Bréck","a ponte (pl. d'Brécken)"],["d'Rout Luucht","o sinal vermelho, o semáforo"],["niewent","ao lado de"],["hannert","atrás de"],["wäit","longe"],
        ["Wou ass d'Gare?","Onde fica a estação?"],["Den Tram fiert an d'Stad.","O bonde vai para o centro."],["Entschëllegt, wéi kommen ech op d'Gemeng?","Com licença, como chego à prefeitura?"],["Gitt riichtaus bis op d'Kräizung.","Siga em frente até o cruzamento."],["Huelt déi éischt Strooss lénks.","Pegue a primeira rua à esquerda."],["Gitt iwwer d'Bréck.","Atravesse a ponte."],["D'Post ass niewent der Bank.","O correio fica ao lado do banco."],["D'Apdikt ass vis-à-vis vun der Kierch.","A farmácia fica em frente à igreja."],["De Parking ass hannert dem Spidol.","O estacionamento fica atrás do hospital."],["Ass et wäit vun hei?","É longe daqui?"],["Nee, et ass ganz no, fënnef Minutten zu Fouss.","Não, é bem perto, cinco minutos a pé."],["Ech sinn net vun hei.","Não sou daqui."],["Wou ass déi nächst Apdikt?","Onde fica a farmácia mais próxima?"],["Mir treffen eis virun der Gare.","A gente se encontra na frente da estação."]],
      dialog:{ title:"Onde fica a Gemeng?",
        lines:[["Isaac","Entschëllegt, Madamm! Wéi kommen ech op d'Gemeng?","Com licença, senhora! Como chego à prefeitura?"],
          ["Madamm","Op d'Gemeng? Dat ass net wäit. Gitt hei riichtaus bis op d'Kräizung.","À prefeitura? Não é longe. Siga reto aqui até o cruzamento."],
          ["Isaac","Bis op d'Kräizung, ok. An dann?","Até o cruzamento, ok. E depois?"],
          ["Madamm","Bei der Rouder Luucht huelt Dir déi zweet Strooss lénks.","No semáforo o senhor pega a segunda rua à esquerda."],
          ["Isaac","Déi zweet lénks. Ass d'Gemeng an där Strooss?","A segunda à esquerda. A prefeitura fica nessa rua?"],
          ["Madamm","Jo, op der rietser Säit, vis-à-vis vun der Kierch. Et ass e grousst, wäisst Gebai.","Sim, do lado direito, em frente à igreja. É um prédio grande e branco."],
          ["Isaac","Ass et wäit zu Fouss?","É longe a pé?"],
          ["Madamm","Nee, ongeféier zéng Minutten.","Não, uns dez minutos."],
          ["Isaac","An ass do och eng Apdikt an der Géigend?","E tem também uma farmácia por perto?"],
          ["Madamm","Jo, d'Apdikt ass direkt niewent der Gemeng, an d'Post ass um Eck.","Sim, a farmácia fica bem ao lado da prefeitura, e o correio fica na esquina."],
          ["Isaac","Merci villmools! Ech sinn nei hei zu Esch.","Muito obrigado! Sou novo aqui em Esch."],
          ["Madamm","Wëllkomm zu Esch! A vill Gléck!","Bem-vindo a Esch! E boa sorte!"]],
        questions:[{ q:"Para onde o Isaac quer ir?", options:["Para a prefeitura","Para a estação","Para o hospital"], answer:"Para a prefeitura" },
          { q:"O que fica em frente à prefeitura?", options:["O correio","A igreja","Um estacionamento"], answer:"A igreja" },
          { q:"Onde fica a farmácia?", options:["Ao lado da prefeitura","Na esquina","Atrás da igreja"], answer:"Ao lado da prefeitura" },
          { q:"Quanto tempo leva a pé?", options:["Cinco minutos","Uns dez minutos","Meia hora"], answer:"Uns dez minutos" }] },
      drills:[{ lb:"Ech ginn ___ d'Post.", answer:"op", pt:"Vou ao correio.", hint:"an ou op?" },
        { lb:"Ech sinn op ___ Post.", answer:"der", pt:"Estou no correio.", hint:"dativo feminino" },
        { lb:"Mir fueren ___ d'Stad.", answer:"an", pt:"Vamos ao centro.", hint:"an ou op?" },
        { lb:"Hatt wunnt an ___ Stad.", answer:"der", pt:"Ela mora no centro.", hint:"dativo feminino" },
        { lb:"Ech ginn an ___ Supermarché.", answer:"de", pt:"Vou ao supermercado.", hint:"acusativo masc. + regra do n" },
        { lb:"D'Apdikt ass niewent ___ Bank.", answer:"der", pt:"A farmácia fica ao lado do banco." },
        { lb:"De Parking ass hannert ___ Spidol.", answer:"dem", pt:"O estacionamento fica atrás do hospital.", hint:"dativo neutro" },
        { lb:"Huelt déi éischt Strooss ___.", answer:"lénks", pt:"Pegue a primeira rua à esquerda." },
        { lb:"Gitt ___ bis op d'Kräizung.", answer:"riichtaus", pt:"Siga em frente até o cruzamento." },
        { lb:"Entschëllegt, wéi ___ ech op d'Gare?", answer:"kommen", pt:"Com licença, como chego à estação?" },
        { lb:"Et ass ganz no, fënnef Minutten zu ___.", answer:"Fouss", pt:"É bem perto, cinco minutos a pé." }] },

    { id:"a2-3", icon:"🏠", title:"Casa",
      goal:"Consigo descrever minha casa ou apartamento, dizer onde estão os móveis e conversar sobre um aluguel em Luxemburgo.",
      notes:`<p>Nos substantivos compostos, o gênero é sempre o da última palavra: <b>de Schlof</b> + <b>d'Zëmmer</b> = <b>d'Schlofzëmmer</b> (o quarto). Aprenda cada substantivo junto com o artigo, porque o plural e o gênero variam muito.</p>
<p><b>Et gëtt</b> + acusativo = "tem / há": <button class="say" data-say="Et gëtt e Keller an e Gaart.">Et gëtt e Keller an e Gaart.</button> <button class="say" data-say="Gëtt et e Lift?">Gëtt et e Lift?</button></p>
<p><b>Onde estão as coisas?</b> O luxemburguês diz <i>como</i> a coisa está: <b>stoen</b> (em pé: móveis, garrafas), <b>leien</b> (deitada: livros, chaves), <b>hänken</b> (pendurada: quadros, roupas). Depois vem o lugar no dativo:</p>
<ul><li><button class="say" data-say="D'Bett steet am Schlofzëmmer.">D'Bett steet am Schlofzëmmer.</button> (A cama fica no quarto.)</li>
<li><button class="say" data-say="De Frigo steet an der Kichen.">De Frigo steet an der Kichen.</button> (A geladeira fica na cozinha.)</li>
<li><button class="say" data-say="D'Schlëssele leien um Dësch.">D'Schlëssele leien um Dësch.</button> (As chaves estão na mesa.)</li></ul>
<p>Andares: <b>um éischte Stack</b> (1º andar), <b>um drëtte Stack</b> (3º andar). O térreo é o <i>Rez-de-chaussée</i>.</p>
<p>Dica cultural: morar em Luxemburgo é caro. Num anúncio você vê o <b>Loyer</b> (aluguel) e as <b>Chargen</b> (condomínio, água, aquecimento), que às vezes estão <i>abegraff</i> (incluídas). O proprietário pede uma <b>Garantie</b> (caução) de alguns meses de aluguel. Os anúncios estão em sites como athome.lu e immotop.lu.</p>`,
      vocab:[["d'Haus","a casa (pl. d'Haiser)"],["d'Wunneng","o apartamento (pl. d'Wunnengen)"],["d'Kichen","a cozinha"],["d'Schlofzëmmer","o quarto (pl. d'Schlofzëmmeren)"],["d'Buedzëmmer","o banheiro (pl. d'Buedzëmmeren)"],["den Dësch","a mesa (pl. d'Dëscher)"],["de Stull","a cadeira (pl. d'Still)"],["d'Fënster","a janela (pl. d'Fënsteren)"],["d'Dier","a porta (pl. d'Dieren)"],
        ["d'Stuff","a sala de estar (pl. d'Stuffen)"],["de Gaart","o jardim (pl. d'Gäert)"],["de Balcon","a sacada (pl. d'Balconen)"],["d'Spullmaschinn","a lava-louças (pl. d'Spullmaschinnen)"],["d'Garantie","a caução, a garantia (pl. d'Garantien)"],["de Proprietär","o proprietário (pl. d'Proprietären)"],["d'Bett","a cama (pl. d'Better)"],["de Schaf","o armário (pl. d'Schief)"],["de Kannapee","o sofá (pl. d'Kannapeeën)"],["de Frigo","a geladeira (pl. d'Frigoen)"],["d'Wäschmaschinn","a máquina de lavar roupa (pl. d'Wäschmaschinnen)"],["de Loyer","o aluguel (pl. d'Loyeren)"],
        ["Ech sichen eng Wunneng.","Procuro um apartamento."],["Wéi grouss ass d'Wunneng?","Qual é o tamanho do apartamento?"],["D'Wunneng huet zwee Schlofzëmmeren.","O apartamento tem dois quartos."],["Mir wunnen um drëtte Stack.","Moramos no terceiro andar."],["Gëtt et e Lift?","Tem elevador?"],["Et gëtt e Keller an e Gaart.","Tem um porão e um jardim."],["Wéi héich ass de Loyer?","Qual é o valor do aluguel?"],["D'Charge sinn net abegraff.","As despesas (condomínio etc.) não estão incluídas."],["D'Bett steet am Schlofzëmmer.","A cama fica no quarto."],["De Frigo steet an der Kichen.","A geladeira fica na cozinha."],["D'Schlëssele leien um Dësch.","As chaves estão na mesa."],["Kommt eran!","Entre! / Entrem!"],["D'Wunneng ass schéin hell.","O apartamento é bem claro."],["Ech wunne mat zwee Kolleegen zesummen.","Moro junto com dois colegas."]],
      dialog:{ title:"Visitando um apartamento",
        lines:[["Här Weber","Moien! Kommt eran, wann ech gelift.","Bom dia! Entre, por favor."],
          ["Isaac","Moien! Merci. Oh, d'Wunneng ass schéin hell!","Bom dia! Obrigado. Nossa, o apartamento é bem claro!"],
          ["Här Weber","Jo, si huet grouss Fënsteren. Hei lénks ass d'Stuff mat engem Balcon.","Sim, tem janelas grandes. Aqui à esquerda fica a sala, com uma sacada."],
          ["Isaac","A wou ass d'Kichen?","E onde fica a cozinha?"],
          ["Här Weber","D'Kichen ass niewent der Stuff. De Frigo an d'Spullmaschinn sinn nei.","A cozinha fica ao lado da sala. A geladeira e a lava-louças são novas."],
          ["Isaac","Wéi vill Schlofzëmmeren huet d'Wunneng?","Quantos quartos o apartamento tem?"],
          ["Här Weber","Zwee Schlofzëmmeren an e Buedzëmmer mat Dusch. D'Toilette ass separat.","Dois quartos e um banheiro com chuveiro. O vaso sanitário é separado."],
          ["Isaac","Gëtt et och e Keller?","Tem também um porão?"],
          ["Här Weber","Jo. D'Wäschmaschinn steet am Keller.","Sim. A máquina de lavar fica no porão."],
          ["Isaac","A wéi héich ass de Loyer?","E qual é o valor do aluguel?"],
          ["Här Weber","Zweedausend Euro de Mount, Chargen abegraff.","Dois mil euros por mês, com as despesas incluídas."],
          ["Isaac","Dat ass deier, mee d'Wunneng ass flott.","É caro, mas o apartamento é legal."],
          ["Här Weber","Zu Lëtzebuerg ass dat leider normal.","Em Luxemburgo isso infelizmente é normal."],
          ["Isaac","Ok, merci! Ech schreiwen Iech muer eng Mail.","Ok, obrigado! Amanhã eu lhe escrevo um e-mail."]],
        questions:[{ q:"Quantos quartos tem o apartamento?", options:["Um","Dois","Três"], answer:"Dois" },
          { q:"Onde fica a máquina de lavar roupa?", options:["Na cozinha","No banheiro","No porão"], answer:"No porão" },
          { q:"Quanto custa o aluguel?", options:["1.500 euros mais despesas","2.000 euros com despesas incluídas","2.000 euros mais despesas"], answer:"2.000 euros com despesas incluídas" },
          { q:"O que o Isaac acha do apartamento?", options:["Caro, mas legal","Barato e escuro","Pequeno demais"], answer:"Caro, mas legal" }] },
      drills:[{ lb:"D'Bett steet ___ Schlofzëmmer.", answer:"am", pt:"A cama fica no quarto.", hint:"an + dem" },
        { lb:"De Frigo steet an ___ Kichen.", answer:"der", pt:"A geladeira fica na cozinha." },
        { lb:"D'Buch läit ___ Dësch.", answer:"um", pt:"O livro está na mesa.", hint:"op + dem" },
        { lb:"Am Haus gëtt et ___ Keller.", answer:"e", pt:"Na casa tem um porão.", hint:"en + regra do n" },
        { lb:"___ et e Lift?", answer:"Gëtt", pt:"Tem elevador?", hint:"et gëtt = tem, há" },
        { lb:"Mir wunnen um ___ Stack.", answer:"drëtte", pt:"Moramos no terceiro andar.", hint:"3º + regra do n" },
        { lb:"D'Wunneng huet zwee ___.", answer:"Schlofzëmmeren", pt:"O apartamento tem dois quartos.", hint:"plural de Schlofzëmmer" },
        { lb:"Wéi héich ass de ___?", answer:"Loyer", pt:"Qual é o valor do aluguel?" },
        { lb:"Ech sichen ___ Wunneng.", answer:"eng", pt:"Procuro um apartamento." },
        { lb:"De Kannapee steet an der ___.", answer:"Stuff", pt:"O sofá fica na sala." },
        { lb:"D'Schlëssele ___ um Dësch.", answer:"leien", pt:"As chaves estão (deitadas) na mesa.", hint:"stoen, leien ou hänken?" }] },

    { id:"a2-4", icon:"⏪", title:"Passado (Perfekt)",
      goal:"Consigo contar o que fiz ontem e no fim de semana com o Perfekt (hunn ou sinn + particípio), com particípios regulares e irregulares.",
      notes:`<p>No passado falado usa-se <b>hunn</b> ou <b>sinn</b> + particípio <b>no fim</b> da frase: <button class="say" data-say="Ech hunn eng Pizza giess.">Ech hunn eng Pizza giess.</button> Com outra palavra no início, o verbo auxiliar continua na 2ª posição: <button class="say" data-say="Gëschter hunn ech vill geschafft.">Gëschter hunn ech vill geschafft.</button></p>
<div class="table-wrap"><table><tr><th>Pessoa</th><th>hunn</th><th>sinn</th></tr>
<tr><td>ech</td><td>hunn</td><td>sinn</td></tr><tr><td>du</td><td>hues</td><td>bass</td></tr><tr><td>hien / hatt</td><td>huet</td><td>ass</td></tr>
<tr><td>mir</td><td>hunn</td><td>sinn</td></tr><tr><td>dir / Dir</td><td>hutt</td><td>sidd</td></tr><tr><td>si</td><td>hunn</td><td>sinn</td></tr></table></div>
<p><b>Particípios regulares:</b> <b>ge-</b> + radical + <b>-t</b>: spillen → <b>gespillt</b>, schaffen → <b>geschafft</b>, kachen → <b>gekacht</b>, kucken → <b>gekuckt</b>, waarden → <b>gewaart</b>. Verbos em <b>-éieren</b> não levam ge-: studéieren → <b>studéiert</b>, telefonéieren → <b>telefonéiert</b>. Verbos com <b>be-</b>, <b>ver-</b>, <b>er-</b> também não: bezuelen → <b>bezuelt</b>, verstoen → <b>verstanen</b>.</p>
<p><b>Particípios irregulares mais usados</b> (decore com o verbo):</p>
<div class="table-wrap"><table><tr><th>Infinitivo</th><th>Particípio</th><th>Infinitivo</th><th>Particípio</th></tr>
<tr><td>maachen (fazer)</td><td>gemaach</td><td>iessen (comer)</td><td>giess</td></tr>
<tr><td>drénken (beber)</td><td>gedronk</td><td>gesinn (ver)</td><td>gesinn</td></tr>
<tr><td>liesen (ler)</td><td>gelies</td><td>schreiwen (escrever)</td><td>geschriwwen</td></tr>
<tr><td>schlofen (dormir)</td><td>geschlof</td><td>huelen (pegar)</td><td>geholl</td></tr>
<tr><td>kafen (comprar)</td><td>kaaft</td><td>kréien (receber)</td><td>kritt</td></tr>
<tr><td>soen (dizer)</td><td>gesot</td><td>fannen (achar)</td><td>fonnt</td></tr>
<tr><td>schwätzen (falar)</td><td>geschwat</td><td>treffen (encontrar)</td><td>getraff</td></tr></table></div>
<p><b>sinn</b> acompanha verbos de movimento ou mudança de estado: goen → <b>gaang</b> (ou gaangen), kommen → <b>komm</b>, fueren → <b>gefuer</b>, fléien → <b>geflunn</b>, bleiwen → <b>bliwwen</b>, ginn (tornar-se) → <b>ginn</b>: <button class="say" data-say="Mir sinn op Paräis gefuer.">Mir sinn op Paräis gefuer.</button></p>
<p><b>Atalho importante:</b> para <i>sinn</i> e <i>hunn</i> os luxemburgueses quase sempre usam o pretérito simples: <b>ech war</b> (eu estava/fui), <b>ech hat</b> (eu tinha): <button class="say" data-say="Ech war gëschter krank.">Ech war gëschter krank.</button></p>
<p>Regra do N: <b>Ech hu gutt geschlof</b> (o "n" cai antes de "g"), mas <b>Ech hunn eng Pizza</b> (vogal: o "n" fica).</p>`,
      vocab:[["Ech hunn eng Pizza giess.","Eu comi uma pizza."],["Ech hu gutt geschlof.","Eu dormi bem."],["Ech hu vill geschafft.","Eu trabalhei muito."],["Mir sinn an d'Stad gaang.","Nós fomos ao centro."],["Hien ass doheem bliwwen.","Ele ficou em casa."],["Hues du gutt geschlof?","Você dormiu bem?"],["Ech hunn d'Buch gelies.","Eu li o livro."],
        ["kachen","cozinhar (gekacht)"],["bréngen","trazer (bruecht)"],["vergiessen","esquecer (vergiess)"],["verléieren","perder (verluer)"],["héieren","ouvir (héieren)"],["spadséieren","passear a pé (spadséiert)"],["telefonéieren","falar ao telefone (telefonéiert)"],["feieren","comemorar (gefeiert)"],["bleiwen","ficar (bliwwen, com sinn)"],["treffen","encontrar (alguém) (getraff)"],["waarden","esperar (gewaart)"],["besichen","visitar (besicht)"],["fléien","voar, ir de avião (geflunn, com sinn)"],
        ["Wat hues du gëschter gemaach?","O que você fez ontem?"],["Ech hu gëschter Owend e Film gekuckt.","Ontem à noite eu vi um filme."],["Mir hunn zesumme gekacht.","Nós cozinhamos juntos."],["Ech hunn e Kolleeg an der Stad getraff.","Encontrei um colega no centro."],["Hues du meng Mail kritt?","Você recebeu meu e-mail?"],["Ech hu mäi Portmonni verluer.","Perdi minha carteira."],["Ech hunn de Schlëssel fonnt.","Achei a chave."],["Mir hunn eng Stonn op de Bus gewaart.","Esperamos o ônibus por uma hora."],["Ech sinn d'lescht Joer op Lëtzebuerg komm.","Vim para Luxemburgo no ano passado."],["Mir sinn de Weekend an d'Belsch gefuer.","No fim de semana fomos para a Bélgica."],["Wéi laang bass du bliwwen?","Quanto tempo você ficou?"],["Ech hunn haut nach näischt giess.","Ainda não comi nada hoje."],["Ech war gëschter krank.","Ontem eu estava doente."]],
      dialog:{ title:"Segunda-feira no trabalho",
        lines:[["Jeff","Moien, Isaac! Wéi war däi Weekend?","Oi, Isaac! Como foi seu fim de semana?"],
          ["Isaac","Moien, Jeff! Super! E Samschdeg si mer op Veiane gefuer.","Oi, Jeff! Ótimo! No sábado fomos para Vianden."],
          ["Jeff","Op Veianen? Wat hutt dir do gemaach?","Para Vianden? O que vocês fizeram lá?"],
          ["Isaac","Mir hunn d'Buerg besicht an eng Glace giess.","Visitamos o castelo e tomamos um sorvete."],
          ["Jeff","Flott! An de Sonndeg?","Legal! E no domingo?"],
          ["Isaac","De Sonndeg sinn ech doheem bliwwen. Ech hu gelies a gekacht.","No domingo fiquei em casa. Li e cozinhei."],
          ["Jeff","Wat hues de da gekacht?","E o que você cozinhou?"],
          ["Isaac","Feijoada, e brasilianescht Iessen. Hues du dat schonn eng Kéier giess?","Feijoada, uma comida brasileira. Você já comeu isso alguma vez?"],
          ["Jeff","Nee, nach ni. Mee ech hunn dovun héieren.","Não, nunca. Mas já ouvi falar."],
          ["Isaac","Da bréngen ech dir muer e bësse mat!","Então amanhã eu trago um pouco para você!"],
          ["Jeff","Merci! Ech hu meng Mamm besicht. Si ass siwwenzeg ginn.","Valeu! Eu visitei minha mãe. Ela fez setenta anos."],
          ["Isaac","Oh, schéin! Hutt dir gefeiert?","Que legal! Vocês comemoraram?"],
          ["Jeff","Jo, mir hunn am Restaurant giess an d'ganz Famill ass komm.","Sim, comemos num restaurante e a família toda veio."],
          ["Isaac","Dat kléngt gutt!","Parece ótimo!"]],
        questions:[{ q:"Para onde o Isaac foi no sábado?", options:["Para Vianden","Para a Bélgica","Para Esch"], answer:"Para Vianden" },
          { q:"O que o Isaac fez no domingo?", options:["Trabalhou","Ficou em casa, leu e cozinhou","Visitou a mãe"], answer:"Ficou em casa, leu e cozinhou" },
          { q:"Por que a família do Jeff se reuniu?", options:["A mãe dele fez 70 anos","Foi o Natal","Foi o aniversário do Jeff"], answer:"A mãe dele fez 70 anos" },
          { q:"O que o Isaac promete trazer?", options:["Um sorvete","Um pouco de feijoada","Um livro"], answer:"Um pouco de feijoada" }] },
      drills:[{ lb:"Mir ___ gëschter zesumme gekacht.", answer:"hu", accept:["hunn"], pt:"Ontem nós cozinhamos juntos.", hint:"hunn ou sinn? (regra do n antes de g)" },
        { lb:"Hatt ___ an d'Stad gaang.", answer:"ass", pt:"Ela foi ao centro.", hint:"hunn ou sinn?" },
        { lb:"Ech hunn de Film ___.", answer:"gesinn", pt:"Eu vi o filme.", hint:"gesinn" },
        { lb:"___ dir de Bréif geschriwwen?", answer:"Hutt", pt:"Vocês escreveram a carta?", hint:"hunn, dir" },
        { lb:"Ech hunn haut nach näischt ___.", answer:"giess", pt:"Ainda não comi nada hoje.", hint:"iessen" },
        { lb:"Mir si mam Zuch op Paräis ___.", answer:"gefuer", pt:"Fomos de trem para Paris.", hint:"fueren" },
        { lb:"Wéi laang bass du zu Rio ___?", answer:"bliwwen", pt:"Quanto tempo você ficou no Rio?", hint:"bleiwen" },
        { lb:"Hien huet en neien Auto ___.", answer:"kaaft", pt:"Ele comprou um carro novo.", hint:"kafen" },
        { lb:"Ech hunn de Schlëssel net ___.", answer:"fonnt", pt:"Não achei a chave.", hint:"fannen" },
        { lb:"Ech hu mam Chef ___.", answer:"telefonéiert", pt:"Falei ao telefone com o chefe.", hint:"telefonéieren" },
        { lb:"Ech ___ gëschter krank.", answer:"war", pt:"Ontem eu estava doente.", hint:"sinn no passado simples" },
        { lb:"Ech ___ gutt geschlof.", answer:"hu", accept:["hunn"], pt:"Eu dormi bem.", hint:"hunn + regra do n" }] },

    { id:"a2-5", icon:"🛒", title:"Compras",
      goal:"Consigo comparar preços e produtos, pedir quantidades, trocar ou devolver uma compra e resolver um problema na loja.",
      notes:`<p>No A1 você aprendeu a comprar o básico. Agora vamos <b>comparar</b>, <b>trocar</b> e <b>reclamar</b>, coisas que acontecem toda semana.</p>
<p>O verbo modal <b>kënnen</b> (poder) manda o outro verbo para o fim no infinitivo: <button class="say" data-say="Kann ech dat ëmtauschen?">Kann ech dat ëmtauschen?</button> (Posso trocar isso?)</p>
<div class="table-wrap"><table><tr><th>ech</th><th>du</th><th>hien/hatt</th><th>mir</th><th>dir</th><th>si</th></tr><tr><td>kann</td><td>kanns</td><td>kann</td><td>kënnen</td><td>kënnt</td><td>kënnen</td></tr></table></div>
<p><b>Comparar:</b> <b>méi</b> + adjetivo + <b>wéi</b> (mais … que) e <b>am</b> + adjetivo + <b>-sten</b> (o mais …):</p>
<div class="table-wrap"><table><tr><th>Adjetivo</th><th>Comparativo</th><th>Superlativo</th></tr>
<tr><td>bëlleg (barato)</td><td>méi bëlleg</td><td>am bëllegsten</td></tr>
<tr><td>deier (caro)</td><td>méi deier</td><td>am deiersten</td></tr>
<tr><td>grouss (grande)</td><td>méi grouss</td><td>am gréissten</td></tr>
<tr><td>gutt (bom)</td><td>besser</td><td>am beschten</td></tr>
<tr><td>vill (muito)</td><td>méi</td><td>am meeschten</td></tr>
<tr><td>gär (gostar)</td><td>léiwer</td><td>am léifsten</td></tr></table></div>
<p><button class="say" data-say="Dëse Pullover ass méi bëlleg wéi deen do.">Dëse Pullover ass méi bëlleg wéi deen do.</button> (Este suéter é mais barato que aquele.)</p>
<p><b>Quantidades</b> sem "de": <b>e Kilo Äppel</b>, <b>eng Fläsch Mëllech</b>, <b>e Pak Kaffi</b>, <b>eng hallef Dosen Eeër</b> (meia dúzia de ovos).</p>
<p>Para dizer que serve ou não, usa-se o dativo: <button class="say" data-say="D'Box ass mir ze kleng.">D'Box ass mir ze kleng.</button> (mir = para mim, dir = para você, him = para ele, hir = para ela, Iech = para o senhor).</p>
<p><b>Trocar e devolver:</b> leve sempre a <b>Quittung</b> (o recibo). A loja pode trocar (<i>ëmtauschen</i>), devolver o dinheiro (<i>d'Suen zeréckginn</i>) ou dar um <b>Bong</b> (vale-compras). Repare: no dia a dia o dinheiro se chama <b>d'Suen</b> (plural).</p>
<p>Dica cultural: as lojas costumam abrir de segunda a sábado; aos domingos só algumas abrem de manhã. As liquidações (<b>Solden</b>) acontecem em janeiro e em julho. Quase todo lugar aceita cartão e pagamento sem contato pelo celular. Muita gente faz compras do outro lado da fronteira, onde alguns produtos são mais baratos.</p>`,
      vocab:[["Wéi vill kascht dat?","Quanto custa isso?"],["d'Täsch","a bolsa (pl. d'Täschen)"],["Ech kucken nëmmen.","Só estou olhando."],
        ["d'Solden","a liquidação"],["d'Quittung","o recibo, o cupom (pl. d'Quittungen)"],["d'Boergeld","o dinheiro vivo"],["d'Suen","o dinheiro (sempre plural)"],["de Bong","o vale-compras (pl. d'Bongen)"],["de Rabatt","o desconto (pl. d'Rabatter)"],["d'Promotioun","a promoção (pl. d'Promotiounen)"],["d'Lach","o buraco (pl. d'Lächer)"],["d'Metzlerei","o açougue (pl. d'Metzlereien)"],["ëmtauschen","trocar (ëmgetosch)"],["zeréckkréien","receber de volta (zeréckkritt)"],["gënschteg","em conta, vantajoso"],["méi bëlleg wéi","mais barato que"],["am bëllegsten","o mais barato"],["besser","melhor"],["am beschten","o melhor"],["d'Qualitéit","a qualidade (pl. d'Qualitéiten)"],
        ["Hutt Dir dat an enger anerer Gréisst?","O senhor tem isso em outro tamanho?"],["D'Box ass mir ze kleng.","A calça está pequena para mim."],["Dat passt Iech gutt!","Isso fica bem no senhor!"],["Ech huelen et.","Vou levar."],["Dat wier alles, merci.","É só isso, obrigado."],["Ech hätt gär e Kilo Äppel.","Eu queria um quilo de maçãs."],["Eng Fläsch Mëllech, wann ech gelift.","Uma garrafa de leite, por favor."],["Dat mécht véierzéng Euro fofzeg.","Dá catorze euros e cinquenta."],["Kann ech d'Quittung kréien?","Pode me dar o recibo?"],["Wéini maacht Dir zou?","A que horas vocês fecham?"],["Dëse Pullover ass méi bëlleg wéi deen do.","Este suéter é mais barato que aquele."],["Wat ass am bëllegsten?","O que é mais barato?"],["Gëtt et e Rabatt?","Tem desconto?"],["Kann ech dat ëmtauschen?","Posso trocar isso?"],["Do ass e Lach am Pullover.","Tem um buraco no suéter."],["Kann ech meng Suen zeréckkréien?","Posso receber meu dinheiro de volta?"],["Ech hunn dat gëschter hei kaaft.","Comprei isso aqui ontem."],["Am Supermarché ass et méi gënschteg.","No supermercado sai mais em conta."]],
      dialog:{ title:"Trocando um suéter",
        lines:[["Verkeeferin","Moien! Kann ech Iech hëllefen?","Bom dia! Posso ajudar?"],
          ["Isaac","Moien! Ech hunn dëse Pullover gëschter hei kaaft. Kann ech en ëmtauschen?","Bom dia! Comprei este suéter aqui ontem. Posso trocá-lo?"],
          ["Verkeeferin","Wat ass de Problem?","Qual é o problema?"],
          ["Isaac","En ass mir ze kleng, an do ass e Lach um Aarm.","Ele está pequeno para mim, e tem um buraco na manga."],
          ["Verkeeferin","Oh, pardon! Hutt Dir d'Quittung derbäi?","Ah, desculpe! O senhor está com o recibo?"],
          ["Isaac","Jo, hei ass se.","Sim, aqui está."],
          ["Verkeeferin","Merci. Leider hu mer dee Pullover net méi an L.","Obrigada. Infelizmente não temos mais esse suéter em L."],
          ["Isaac","Schued. Kann ech da meng Suen zeréckkréien?","Que pena. Então posso receber meu dinheiro de volta?"],
          ["Verkeeferin","Jo, oder Dir kritt e Bong. Mir hunn och aner Pulloveren, an déi sinn am Moment an de Solden.","Sim, ou o senhor recebe um vale. Também temos outros suéteres, e eles estão em liquidação agora."],
          ["Isaac","Wéi vill kaschten déi?","Quanto custam?"],
          ["Verkeeferin","Dee grénge kascht zwanzeg Euro. En ass méi bëlleg wéi Ären, an d'Qualitéit ass besser.","O verde custa vinte euros. É mais barato que o seu, e a qualidade é melhor."],
          ["Isaac","Dann huelen ech de grénge Pullover an L. Ech hu léiwer en an der Hand wéi e Bong!","Então levo o suéter verde em L. Prefiro um na mão a um vale!"],
          ["Verkeeferin","Gär. Dir hat drësseg Euro bezuelt, also kritt Dir zéng Euro zeréck.","Claro. O senhor tinha pago trinta euros, então recebe dez euros de volta."],
          ["Isaac","Perfekt, merci villmools!","Perfeito, muito obrigado!"]],
        questions:[{ q:"Por que o Isaac quer trocar o suéter?", options:["A cor é feia","Está pequeno e tem um buraco","Ele achou mais barato em outro lugar"], answer:"Está pequeno e tem um buraco" },
          { q:"O que a vendedora pede primeiro?", options:["O recibo","O cartão","Um documento"], answer:"O recibo" },
          { q:"Quanto custa o suéter verde?", options:["10 euros","20 euros","30 euros"], answer:"20 euros" },
          { q:"Quanto dinheiro o Isaac recebe de volta?", options:["Nada, recebe um vale","10 euros","30 euros"], answer:"10 euros" }] },
      drills:[{ lb:"___ ech dat ëmtauschen?", answer:"Kann", pt:"Posso trocar isso?", hint:"kënnen, ech" },
        { lb:"Mir ___ dat net bezuelen, et ass ze deier.", answer:"kënnen", pt:"Não podemos pagar isso, é caro demais.", hint:"kënnen, mir" },
        { lb:"Dëse Pullover ass méi bëlleg ___ deen do.", answer:"wéi", pt:"Este suéter é mais barato que aquele.", hint:"que (comparação)" },
        { lb:"Am Supermarché ass et ___ bëlleg.", answer:"méi", pt:"No supermercado é mais barato.", hint:"mais" },
        { lb:"Wat ass am ___?", answer:"bëllegsten", pt:"O que é mais barato?", hint:"superlativo de bëlleg" },
        { lb:"D'Qualitéit hei ass ___.", answer:"besser", pt:"A qualidade aqui é melhor.", hint:"comparativo de gutt" },
        { lb:"Dee Pullover ass ___ ze kleng.", answer:"mir", pt:"Esse suéter está pequeno para mim.", hint:"para mim" },
        { lb:"Kann ech meng ___ zeréckkréien?", answer:"Suen", pt:"Posso receber meu dinheiro de volta?", hint:"dinheiro (plural)" },
        { lb:"Ech hunn dat gëschter hei ___.", answer:"kaaft", pt:"Comprei isso aqui ontem.", hint:"kafen no Perfekt" },
        { lb:"Gëtt et e ___?", answer:"Rabatt", pt:"Tem desconto?" },
        { lb:"Ech hätt gär e ___ Äppel.", answer:"Kilo", pt:"Eu queria um quilo de maçãs." },
        { lb:"Dat ___ véierzéng Euro fofzeg.", answer:"mécht", pt:"Dá catorze euros e cinquenta.", hint:"maachen" }] },
    { id:"a2-6", icon:"📖", title:"Leitura: meu dia",
      goal:"Consigo entender e contar uma rotina diária, com advérbios de frequência e a inversão do verbo, e contar um dia diferente no passado.",
      notes:`<p>Leia o texto do Isaac (no diálogo desta unidade), ouça cada frase e depois conte a sua rotina do mesmo jeito. Algumas frases-modelo:</p>
<ul><li><button class="say" data-say="Ech stinn all Moien um sechs Auer op.">Ech stinn all Moien um sechs Auer op.</button> (Eu me levanto toda manhã às seis horas.)</li>
<li><button class="say" data-say="Ech huelen de Bus an d'Stad.">Ech huelen de Bus an d'Stad.</button> (Pego o ônibus para o centro.)</li>
<li><button class="say" data-say="Moies drénken ech e Kaffi.">Moies drénken ech e Kaffi.</button> (De manhã eu tomo um café.)</li>
<li><button class="say" data-say="Owes kachen ech mat menger Famill.">Owes kachen ech mat menger Famill.</button> (À noite cozinho com a minha família.)</li>
<li><button class="say" data-say="Gëschter sinn ech an de Supermarché gaangen.">Gëschter sinn ech an de Supermarché gaangen.</button> (Ontem fui ao supermercado.)</li></ul>
<p><b>Inversão (V2):</b> quando <b>Moies</b>, <b>Owes</b>, <b>Duerno</b>, <b>Gëschter</b> ou qualquer outra coisa abre a frase, o verbo vem logo depois e o sujeito vai para a 3ª posição: <i>Ech drénke moies e Kaffi</i> → <i>Moies drénken ech e Kaffi</i>.</p>
<p><b>Com que frequência?</b></p>
<div class="table-wrap"><table><tr><th>Luxemburguês</th><th>Português</th></tr>
<tr><td>ëmmer</td><td>sempre</td></tr><tr><td>dacks</td><td>muitas vezes</td></tr><tr><td>heiansdo</td><td>às vezes</td></tr>
<tr><td>seelen</td><td>raramente</td></tr><tr><td>ni</td><td>nunca</td></tr></table></div>
<p><b>Para organizar a história:</b> <b>fir d'éischt</b> (primeiro), <b>dann</b> / <b>duerno</b> (depois), <b>zum Schluss</b> (por fim). E <b>well</b> (porque) manda o verbo para o fim: <i>… well ech fräi hat.</i></p>
<p>Verbos reflexivos da rotina: <b>sech undoen</b> (vestir-se): <i>ech doe mech un</i>; <b>sech d'Zänn botzen</b> (escovar os dentes): <i>ech botze mir d'Zänn</i>.</p>
<p>Dica cultural: em Luxemburgo muita gente almoça na <b>Kantin</b> da empresa, e o fim do expediente (<b>Feierowend</b>) costuma ser cedo. A hora do rush nas estradas vem por causa das mais de 200 mil pessoas que atravessam a fronteira todo dia para trabalhar.</p>`,
      vocab:[["Ech stinn all Moien um sechs Auer op.","Eu me levanto toda manhã às seis horas."],["Ech huelen de Bus an d'Stad.","Pego o ônibus para o centro."],["Moies drénken ech e Kaffi.","De manhã eu tomo um café."],["Owes kachen ech mat menger Famill.","À noite cozinho com a minha família."],["Gëschter sinn ech an de Supermarché gaangen.","Ontem fui ao supermercado."],
        ["de Wecker","o despertador (pl. d'Weckeren)"],["d'Dusch","o chuveiro, o banho (pl. d'Duschen)"],["d'Kantin","a cantina, o refeitório (pl. d'Kantinnen)"],["d'Mëttespaus","o intervalo de almoço (pl. d'Mëttespausen)"],["zum Schluss","por fim"],["de Feierowend","o fim do expediente"],["ënnerwee","no caminho"],["fir d'éischt","primeiro, antes de tudo"],["duerno","depois disso"],["ëmmer","sempre"],["dacks","muitas vezes"],["heiansdo","às vezes"],["seelen","raramente"],["ni","nunca"],
        ["Fir d'éischt huelen ech eng Dusch.","Primeiro eu tomo um banho."],["Ech doe mech un.","Eu me visto."],["Ech botze mir d'Zänn.","Escovo os dentes."],["Ënnerwee liesen ech d'Noriichten.","No caminho leio as notícias."],["Mëttes iessen ech an der Kantin.","Ao meio-dia como no refeitório."],["Um fënnef Auer hunn ech Feierowend.","Às cinco horas termino o expediente."],["Ech ginn heiansdo zu Fouss op d'Aarbecht.","Às vezes vou a pé para o trabalho."],["Ech kucke ni Fernseh.","Nunca vejo televisão."],["Um eelef Auer ginn ech schlofen.","Às onze vou dormir."],["Wéi gesäit däin Dag aus?","Como é o seu dia?"]],
      dialog:{ title:"Texto: o dia do Isaac",
        lines:[["","Ech heeschen Isaac an ech wunnen zënter engem Joer zu Lëtzebuerg.","Eu me chamo Isaac e moro há um ano em Luxemburgo."],
          ["","Ech stinn all Moien um sechs Auer op, wann de Wecker schellt.","Eu me levanto toda manhã às seis horas, quando o despertador toca."],
          ["","Fir d'éischt huelen ech eng Dusch, duerno drénken ech e Kaffi.","Primeiro tomo um banho, depois tomo um café."],
          ["","Um Véierel vir siwe ginn ech aus dem Haus.","Às quinze para as sete saio de casa."],
          ["","Ech huelen de Bus an d'Stad.","Pego o ônibus para o centro."],
          ["","Ënnerwee liesen ech d'Noriichten um Handy.","No caminho leio as notícias no celular."],
          ["","Ech schaffen an engem Büro um Kierchbierg.","Trabalho num escritório no Kirchberg."],
          ["","Mëttes iessen ech mat menge Kolleegen an der Kantin.","Ao meio-dia como com meus colegas no refeitório."],
          ["","Um fënnef Auer hunn ech Feierowend.","Às cinco horas termino o expediente."],
          ["","Owes kachen ech mat menger Famill.","À noite cozinho com a minha família."],
          ["","Duerno kucken ech e Film oder ech léiere Lëtzebuergesch.","Depois vejo um filme ou estudo luxemburguês."],
          ["","Um eelef Auer ginn ech schlofen.","Às onze vou dormir."],
          ["","Gëschter war mäin Dag anescht, well ech fräi hat.","Ontem meu dia foi diferente, porque eu estava de folga."],
          ["","Ech hu bis néng Auer geschlof.","Dormi até as nove."],
          ["","Gëschter sinn ech an de Supermarché gaangen.","Ontem fui ao supermercado."],
          ["","Nomëttes hunn ech e Frënd an der Stad getraff, a mir hunn zesummen e Kaffi gedronk.","À tarde encontrei um amigo no centro, e tomamos um café juntos."]],
        questions:[{ q:"A que horas o Isaac se levanta normalmente?", options:["Às 6h","Às 7h","Às 9h"], answer:"Às 6h" },
          { q:"O que ele faz no ônibus?", options:["Dorme","Lê as notícias no celular","Estuda luxemburguês"], answer:"Lê as notícias no celular" },
          { q:"Onde ele almoça?", options:["Em casa","No refeitório","Num restaurante no centro"], answer:"No refeitório" },
          { q:"Por que ontem foi diferente?", options:["Ele estava doente","Ele estava de folga","O ônibus não veio"], answer:"Ele estava de folga" }] },
      drills:[{ lb:"Moies ___ ech e Kaffi.", answer:"drénken", pt:"De manhã eu tomo um café.", hint:"drénken (verbo na 2ª posição)" },
        { lb:"Ënnerwee ___ ech d'Noriichten.", answer:"liesen", pt:"No caminho leio as notícias.", hint:"liesen" },
        { lb:"Ech stinn ___ um sechs Auer op.", answer:"ëmmer", pt:"Eu sempre me levanto às seis.", hint:"sempre" },
        { lb:"Ech kucke ___ Fernseh.", answer:"ni", pt:"Nunca vejo televisão.", hint:"nunca" },
        { lb:"Ech ginn ___ zu Fouss op d'Aarbecht.", answer:"heiansdo", pt:"Às vezes vou a pé para o trabalho.", hint:"às vezes" },
        { lb:"Fir d'éischt huelen ech eng Dusch, ___ drénken ech e Kaffi.", answer:"duerno", accept:["dann"], pt:"Primeiro tomo um banho, depois tomo um café.", hint:"depois" },
        { lb:"Um fënnef Auer hunn ech ___.", answer:"Feierowend", pt:"Às cinco termino o expediente." },
        { lb:"Ech botze ___ d'Zänn.", answer:"mir", pt:"Escovo os dentes.", hint:"reflexivo (dativo)" },
        { lb:"Ech doe ___ un.", answer:"mech", pt:"Eu me visto.", hint:"reflexivo (acusativo)" },
        { lb:"Gëschter ___ ech bis néng Auer geschlof.", answer:"hunn", pt:"Ontem dormi até as nove.", hint:"hunn ou sinn?" },
        { lb:"___ ech fräi hat, sinn ech an d'Stad gaangen.", answer:"Well", pt:"Como eu estava de folga, fui ao centro.", hint:"porque" }] },

    { id:"a2-7", icon:"💪", title:"Verbos modais",
      goal:"Consigo dizer o que posso, quero, preciso, tenho permissão e devo fazer, e combinar um programa com amigos.",
      notes:`<p>Os verbos modais ficam na 2ª posição e mandam o outro verbo, no infinitivo, para o fim da frase: <button class="say" data-say="Ech kann haut net kommen.">Ech kann haut net kommen.</button></p>
<div class="table-wrap"><table><tr><th></th><th>kënnen<br>(poder, saber)</th><th>wëllen<br>(querer)</th><th>mussen<br>(ter de)</th><th>dierfen<br>(ter permissão)</th><th>sollen<br>(dever)</th></tr>
<tr><td>ech</td><td>kann</td><td>wëll</td><td>muss</td><td>däerf</td><td>soll</td></tr>
<tr><td>du</td><td>kanns</td><td>wëlls</td><td>muss</td><td>däerfs</td><td>solls</td></tr>
<tr><td>hien / hatt</td><td>kann</td><td>wëll</td><td>muss</td><td>däerf</td><td>soll</td></tr>
<tr><td>mir</td><td>kënnen</td><td>wëllen</td><td>mussen</td><td>dierfen</td><td>sollen</td></tr>
<tr><td>dir / Dir</td><td>kënnt</td><td>wëllt</td><td>musst</td><td>dierft</td><td>sollt</td></tr>
<tr><td>si</td><td>kënnen</td><td>wëllen</td><td>mussen</td><td>dierfen</td><td>sollen</td></tr></table></div>
<p>Repare: <b>ech</b>, <b>hien</b> e <b>hatt</b> têm a mesma forma, sem terminação.</p>
<ul><li><b>kënnen</b> também é "saber fazer": <button class="say" data-say="Ech kann net schwammen.">Ech kann net schwammen.</button> (Não sei nadar.)</li>
<li><b>net dierfen</b> é proibição: <button class="say" data-say="Hei dierft Dir net parken.">Hei dierft Dir net parken.</button></li>
<li>Para dizer "não precisa", use <b>net brauchen … ze</b>: <button class="say" data-say="Du brauchs net ze kommen.">Du brauchs net ze kommen.</button></li>
<li><b>sollen</b> serve para conselho e para oferecer ajuda: <button class="say" data-say="Soll ech dir hëllefen?">Soll ech dir hëllefen?</button></li></ul>
<p>Na fala, <b>du</b> vira <b>de</b> depois do verbo: <i>Wëlls de mat?</i>, <i>Kanns de muer?</i> E <b>een</b> (a gente, se) vira <b>ee</b> pela regra do n: <i>Do muss ee Gromperekichelcher iessen.</i></p>
<p>Dica cultural: a <b>Schueberfouer</b> é a grande feira de Luxemburgo, no Glacis, do fim de agosto ao começo de setembro, desde 1340. Ali se comem os <i>Gromperekichelcher</i> (bolinhos de batata) e o peixe frito.</p>`,
      vocab:[["Ech kann haut net kommen.","Não posso vir hoje."],["Ech muss muer schaffen.","Tenho que trabalhar amanhã."],["Wëlls du mat an de Kino goen?","Você quer ir ao cinema comigo?"],["Hei däerf een net fëmmen.","Aqui não se pode fumar."],["Du solls méi Waasser drénken.","Você deve beber mais água."],["Kanns du Lëtzebuergesch schwätzen?","Você sabe falar luxemburguês?"],
        ["kënnen","poder, saber (ech kann)"],["wëllen","querer (ech wëll)"],["mussen","ter de, precisar (ech muss)"],["dierfen","ter permissão, poder (ech däerf)"],["sollen","dever (ech soll)"],["net brauchen ze","não precisar"],["pünktlech","pontual"],["parken","estacionar (geparkt)"],["schwammen","nadar (geschwommen)"],
        ["Ech wëll Lëtzebuergesch léieren.","Quero aprender luxemburguês."],["Ech muss elo goen.","Tenho que ir agora."],["Däerf ech hei sëtzen?","Posso me sentar aqui?"],["Hei dierft Dir net parken.","Aqui o senhor não pode estacionar."],["Wat soll ech maachen?","O que devo fazer?"],["Soll ech dir hëllefen?","Quer que eu te ajude?"],["Du brauchs net ze kommen.","Você não precisa vir."],["Mir wëllen e Samschdeg an d'Stad goen.","Queremos ir ao centro no sábado."],["Ech kann net schwammen.","Não sei nadar."],["Musst du muer schaffen?","Você tem que trabalhar amanhã?"],["Dir musst Iech op der Gemeng umellen.","O senhor precisa se registrar na prefeitura."]],
      dialog:{ title:"Programa para sábado",
        lines:[["Lis","Moien, Isaac! Wëlls de e Samschdeg mat op d'Schueberfouer goen?","Oi, Isaac! Quer ir comigo à Schueberfouer no sábado?"],
          ["Isaac","Gären! Mee ech muss e Samschdeg bis zwou Auer schaffen.","Com prazer! Mas no sábado tenho que trabalhar até as duas."],
          ["Lis","Kee Problem. Mir kënnen owes goen, um siwen Auer.","Sem problema. Podemos ir à noite, às sete."],
          ["Isaac","Dat geet. Däerf mäi Kolleeg Paulo och matkommen?","Pode ser. Meu colega Paulo pode vir também?"],
          ["Lis","Natierlech! Mee hie soll pünktlech sinn. Ech wëll net laang waarden.","Claro! Mas ele tem que ser pontual. Não quero esperar muito."],
          ["Isaac","Dat ass kee Problem, hien ass ëmmer pünktlech.","Isso não é problema, ele é sempre pontual."],
          ["Lis","Op der Fouer muss ee Gromperekichelcher iessen!","Na feira a gente tem que comer Gromperekichelcher!"],
          ["Isaac","Gromperekichelcher? Wat ass dat?","Gromperekichelcher? O que é isso?"],
          ["Lis","Dat ass eng Spezialitéit aus Gromperen. Du muss se probéieren!","É uma especialidade feita de batata. Você tem que provar!"],
          ["Isaac","Ok! Soll ech Boergeld matbréngen?","Ok! Devo levar dinheiro vivo?"],
          ["Lis","Jo, dat ass besser. Net all Stänn huele Kaart.","Sim, é melhor. Nem todas as barracas aceitam cartão."],
          ["Isaac","Gutt. Wou treffe mir eis?","Certo. Onde a gente se encontra?"],
          ["Lis","Um Glacis, beim Busarrêt. Bis e Samschdeg!","No Glacis, no ponto de ônibus. Até sábado!"],
          ["Isaac","Bis e Samschdeg!","Até sábado!"]],
        questions:[{ q:"Até que horas o Isaac trabalha no sábado?", options:["Até as 12h","Até as 14h","Até as 19h"], answer:"Até as 14h" },
          { q:"Quem também quer ir?", options:["O colega Paulo","A irmã da Lis","Ninguém"], answer:"O colega Paulo" },
          { q:"O que o Isaac deve levar?", options:["Cartão","Dinheiro vivo","Comida"], answer:"Dinheiro vivo" },
          { q:"Onde eles se encontram?", options:["Na estação","No Glacis, no ponto de ônibus","Na casa da Lis"], answer:"No Glacis, no ponto de ônibus" }] },
      drills:[{ lb:"Ech ___ haut net kommen, ech si krank.", answer:"kann", pt:"Não posso vir hoje, estou doente.", hint:"kënnen, ech" },
        { lb:"___ dir e Kaffi drénken?", answer:"Wëllt", pt:"Vocês querem tomar um café?", hint:"wëllen, dir" },
        { lb:"Mir ___ haut fréi opstoen.", answer:"mussen", pt:"Hoje temos que levantar cedo.", hint:"mussen, mir" },
        { lb:"Hei ___ een net fëmmen.", answer:"däerf", pt:"Aqui não se pode fumar.", hint:"dierfen" },
        { lb:"Du ___ méi Waasser drénken.", answer:"solls", pt:"Você deve beber mais água.", hint:"sollen, du" },
        { lb:"Ech wëll Lëtzebuergesch ___.", answer:"léieren", pt:"Quero aprender luxemburguês.", hint:"infinitivo no fim" },
        { lb:"Du brauchs net ___ kommen.", answer:"ze", pt:"Você não precisa vir." },
        { lb:"Hie ___ net schwammen.", answer:"kann", pt:"Ele não sabe nadar.", hint:"kënnen, hien" },
        { lb:"___ ech hei sëtzen?", answer:"Däerf", pt:"Posso me sentar aqui?", hint:"dierfen (permissão)" },
        { lb:"Si ___ eng Wunneng kafen.", answer:"wëllen", pt:"Eles querem comprar um apartamento.", hint:"wëllen, si" },
        { lb:"Dir ___ Iech op der Gemeng umellen.", answer:"musst", pt:"O senhor precisa se registrar na prefeitura.", hint:"mussen, Dir" },
        { lb:"Op der Fouer muss ___ Gromperekichelcher iessen.", answer:"ee", accept:["een"], pt:"Na feira a gente tem que comer Gromperekichelcher.", hint:"een + regra do n" }] },

    { id:"a2-8", icon:"✂️", title:"Verbos separáveis",
      goal:"Consigo usar verbos separáveis (opstoen, ufänken, umellen…) no presente, com verbos modais, no imperativo e no Perfekt.",
      notes:`<p>Muitos verbos têm um prefixo que se separa e vai para o fim da frase: <b>opstoen</b> → <i>ech stinn … op</i>, <b>ufänken</b> → <i>et fänkt … un</i>, <b>uruffen</b> → <i>ech ruffen dech … un</i>.</p>
<p>Prefixos separáveis comuns: <b>op</b> (abrir, levantar), <b>zou</b> (fechar), <b>u</b> (ligar, começar), <b>aus</b> (desligar, sair), <b>a</b> (para dentro), <b>of</b> (tirar, buscar), <b>mat</b> (junto), <b>heem</b> (para casa), <b>zeréck</b> (de volta), <b>fort</b> (embora).</p>
<div class="table-wrap"><table><tr><th>Situação</th><th>Exemplo</th></tr>
<tr><td>Presente</td><td>Ech <b>maachen</b> d'Fënster <b>op</b>.</td></tr>
<tr><td>Com modal</td><td>Ech wëll d'Fënster <b>opmaachen</b>.</td></tr>
<tr><td>Imperativo</td><td><b>Maach</b> d'Fënster <b>op</b>!</td></tr>
<tr><td>Perfekt</td><td>Ech hunn d'Fënster <b>opgemaach</b>.</td></tr>
<tr><td>Depois de "wann", "well"</td><td>… wann den Zuch <b>ukënnt</b>.</td></tr></table></div>
<p>No Perfekt o <b>ge-</b> fica entre o prefixo e o verbo: <b>op-ge-maach</b>, <b>u-ge-faang</b>, <b>u-ge-mellt</b>. Os verbos que se separam usam o mesmo auxiliar do verbo simples: <button class="say" data-say="Ech sinn um sechs Auer opgestan.">Ech sinn um sechs Auer opgestan.</button> (stoen → sinn), <button class="say" data-say="Ech hunn d'Dier zougemaach.">Ech hunn d'Dier zougemaach.</button> (maachen → hunn).</p>
<p>Atenção: <b>be-</b>, <b>ver-</b>, <b>er-</b>, <b>ent-</b> nunca se separam e não levam ge-: <i>Ech bezuelen.</i> → <i>Ech hu bezuelt.</i></p>
<p>Dica prática: logo que chegar a Luxemburgo você precisa <b>sech op der Gemeng umellen</b> (registrar-se na prefeitura), e ao sair do país, <b>sech ofmellen</b>.</p>`,
      vocab:[["De Cours fänkt um néng Auer un.","A aula começa às nove horas."],["Ech ruffen dech muer un.","Eu te ligo amanhã."],["Maach d'Fënster op, wann ech gelift.","Abra a janela, por favor."],["Maach d'Dier zou!","Feche a porta!"],["Ech sinn um sechs Auer opgestan.","Eu me levantei às seis horas."],
        ["opstoen","levantar-se (opgestan, com sinn)"],["ufänken","começar (ugefaang)"],["opmaachen","abrir (opgemaach)"],["zoumaachen","fechar (zougemaach)"],["heemkommen","chegar em casa (heemkomm, com sinn)"],["akafen","fazer compras (akaaft)"],["ukommen","chegar (ukomm, com sinn)"],["fortgoen","ir embora, sair (fortgaang, com sinn)"],["sech umellen","registrar-se, inscrever-se (ugemellt)"],["ausmaachen","desligar, apagar (ausgemaach)"],["umaachen","ligar, acender (ugemaach)"],["ofhuelen","buscar alguém; emagrecer (ofgeholl)"],["aschlofen","adormecer (ageschlof, com sinn)"],["opraumen","arrumar (opgeraumt)"],["zeréckkommen","voltar (zeréckkomm, com sinn)"],["matbréngen","trazer junto (matbruecht)"],
        ["Wéini bass du heemkomm?","Quando você chegou em casa?"],["Den Zuch kënnt um hallwer aacht un.","O trem chega às sete e meia."],["Ech muss mech op der Gemeng umellen.","Preciso me registrar na prefeitura."],["Hues du d'Luucht ausgemaach?","Você apagou a luz?"],["Maach d'Luucht un, wann ech gelift.","Acenda a luz, por favor."],["Ech ginn haut akafen.","Hoje vou fazer compras."],["Ech huelen d'Kanner um véier Auer of.","Busco as crianças às quatro."],["Mir raumen d'Kichen op.","A gente arruma a cozinha."],["Ech si virum Fernseh ageschlof.","Peguei no sono na frente da TV."],["Wéini kënns du zeréck?","Quando você volta?"],["De Supermarché mécht um aacht Auer op.","O supermercado abre às oito."]],
      dialog:{ title:"Atrasado para o cinema",
        lines:[["Marie","Hallo Isaac! Wou bass du? De Film fänkt um aacht Auer un!","Alô, Isaac! Onde você está? O filme começa às oito!"],
          ["Isaac","Pardon, ech sinn nach am Zuch. Den Zuch huet Verspéidung.","Desculpa, ainda estou no trem. O trem está atrasado."],
          ["Marie","Wéini kënns du dann un?","Então quando você chega?"],
          ["Isaac","Ech mengen, ech kommen um Véierel vir aacht op der Gare un.","Acho que chego à estação às quinze para as oito."],
          ["Marie","Ok. Hues du de Moien d'Fënster an der Kichen zougemaach?","Ok. Você fechou a janela da cozinha hoje de manhã?"],
          ["Isaac","Jo, ech hunn alles zougemaach an d'Luucht ausgemaach.","Sim, fechei tudo e apaguei a luz."],
          ["Marie","Gutt. Kanns du nach séier akafe goen? Mir hu keng Mëllech méi.","Ótimo. Você ainda pode fazer umas compras rápidas? Não temos mais leite."],
          ["Isaac","Dat geet net, soss komme mer ze spéit. Ech ginn nom Film akafen.","Não dá, senão a gente chega tarde. Faço as compras depois do filme."],
          ["Marie","Ok. A kënnt de Paulo och mat?","Ok. E o Paulo vem também?"],
          ["Isaac","Nee, hien huet mech ugeruff. Hien ass krank.","Não, ele me ligou. Está doente."],
          ["Marie","Schued! Ruff mech vun der Gare un!","Que pena! Me liga da estação!"],
          ["Isaac","Maachen ech! Bis geschwënn!","Pode deixar! Até já!"]],
        questions:[{ q:"A que horas começa o filme?", options:["Às 19h45","Às 20h","Às 20h15"], answer:"Às 20h" },
          { q:"Por que o Isaac está atrasado?", options:["Ele acordou tarde","O trem está atrasado","Ele foi fazer compras"], answer:"O trem está atrasado" },
          { q:"O que falta em casa?", options:["Pão","Leite","Café"], answer:"Leite" },
          { q:"Por que o Paulo não vem?", options:["Está doente","Está trabalhando","Perdeu o trem"], answer:"Está doente" }] },
      drills:[{ lb:"Ech stinn um sechs Auer ___.", answer:"op", pt:"Eu me levanto às seis horas.", hint:"opstoen" },
        { lb:"De Film fänkt um aacht Auer ___.", answer:"un", pt:"O filme começa às oito.", hint:"ufänken" },
        { lb:"Mir sinn um siwen Auer ___.", answer:"opgestan", pt:"Levantamos às sete.", hint:"opstoen no Perfekt" },
        { lb:"Hues du d'Luucht ___?", answer:"ausgemaach", pt:"Você apagou a luz?", hint:"ausmaachen no Perfekt" },
        { lb:"Ech muss mech op der Gemeng ___.", answer:"umellen", pt:"Preciso me registrar na prefeitura.", hint:"com modal: infinitivo junto" },
        { lb:"Wéini kënnt den Zuch ___?", answer:"un", pt:"Quando o trem chega?", hint:"ukommen" },
        { lb:"Hien huet mech gëschter ___.", answer:"ugeruff", pt:"Ele me ligou ontem.", hint:"uruffen no Perfekt" },
        { lb:"___ d'Fënster op, wann ech gelift.", answer:"Maach", pt:"Abra a janela, por favor.", hint:"imperativo de maachen (du)" },
        { lb:"Ech huelen d'Kanner um véier Auer ___.", answer:"of", pt:"Busco as crianças às quatro.", hint:"ofhuelen" },
        { lb:"Wéini bass du ___?", answer:"heemkomm", pt:"Quando você chegou em casa?", hint:"heemkommen no Perfekt" },
        { lb:"De Supermarché mécht um aacht Auer ___.", answer:"op", pt:"O supermercado abre às oito.", hint:"opmaachen" },
        { lb:"Ech hunn d'Dier ___.", answer:"zougemaach", pt:"Fechei a porta.", hint:"zoumaachen no Perfekt" }] },

    { id:"a2-9", icon:"🫀", title:"O corpo",
      goal:"Consigo nomear as partes do corpo, dizer onde dói e como estou me sentindo, avisar o trabalho que estou doente e desejar melhoras.",
      notes:`<p>Para dizer que algo dói: <b>… deet wéi</b>. <button class="say" data-say="Mäi Kapp deet wéi.">Mäi Kapp deet wéi.</button> Repare na regra do n: <i>mäin</i> vira <b>mäi</b> antes de K. No plural o verbo é <b>dinn</b>, que pela regra do n vira <b>di</b> antes de "wéi": <button class="say" data-say="Meng Féiss di wéi.">Meng Féiss di wéi.</button></p>
<p>Também se usa a palavra composta com <b>-wéi</b>: <i>Kappwéi</i> (dor de cabeça), <i>Bauchwéi</i> (dor de barriga), <i>Halswéi</i> (dor de garganta), <i>Zännwéi</i> (dor de dente): <button class="say" data-say="Ech hunn Halswéi.">Ech hunn Halswéi.</button> Ou <b>Péng</b> (dor) + lugar: <i>Ech hu Péng am Réck.</i></p>
<div class="table-wrap"><table><tr><th>Possessivo</th><th>Exemplo</th></tr>
<tr><td>mäin (masc./neutro, antes de vogal, d, t, z, h, n)</td><td>mäin Aarm, mäin Hals</td></tr>
<tr><td>mäi (masc./neutro, antes de outras consoantes)</td><td>mäi Kapp, mäi Fouss, mäi Bauch</td></tr>
<tr><td>meng (feminino e plural)</td><td>meng Hand, meng Aen, meng Féiss</td></tr></table></div>
<p>Plurais irregulares importantes: <b>de Fouss → d'Féiss</b>, <b>d'Hand → d'Hänn</b>, <b>den Aarm → d'Äerm</b>, <b>den Zant → d'Zänn</b>, <b>d'A → d'Aen</b>.</p>
<p>Machucados usam o dativo reflexivo: <button class="say" data-say="Ech hu mir den Aarm gebrach.">Ech hu mir den Aarm gebrach.</button> (Quebrei o braço.)</p>
<p>Dica cultural: se ficar doente, em Luxemburgo você avisa o empregador <b>no primeiro dia</b> e envia o atestado médico (<b>de Certificat</b>) até o terceiro dia de falta. E para desejar melhoras: <b>Gutt Besserung!</b></p>`,
      vocab:[["de Kapp","a cabeça (pl. d'Käpp)"],["d'Hand","a mão (pl. d'Hänn)"],["de Fouss","o pé (pl. d'Féiss)"],["d'Aen","os olhos (sing. d'A)"],["d'Nues","o nariz"],["de Mond","a boca"],["de Bauch","a barriga"],["de Réck","as costas"],["Mäi Kapp deet wéi.","Minha cabeça dói."],["Ech hu Bauchwéi.","Estou com dor de barriga."],
        ["den Hals","o pescoço, a garganta (pl. d'Häls)"],["d'Schëller","o ombro (pl. d'Schëlleren)"],["den Aarm","o braço (pl. d'Äerm)"],["de Fanger","o dedo (pl. d'Fangeren)"],["d'Been","a perna (pl. d'Been)"],["de Knéi","o joelho (pl. d'Knéien)"],["den Zant","o dente (pl. d'Zänn)"],["d'Ouer","a orelha, o ouvido (pl. d'Oueren)"],["d'Gesiicht","o rosto (pl. d'Gesiichter)"],["de Mo","o estômago"],["de Certificat","o atestado (pl. d'Certificaten)"],
        ["Meng Féiss di wéi.","Meus pés doem."],["Ech hunn Halswéi.","Estou com dor de garganta."],["Ech hunn Zännwéi.","Estou com dor de dente."],["Ech hu Péng am Réck.","Estou com dor nas costas."],["Ech hu Féiwer.","Estou com febre."],["Ech sinn erkaalt.","Estou resfriado."],["Ech hunn de Schnapp.","Peguei um resfriado."],["Wou deet et wéi?","Onde dói?"],["Ech fille mech net gutt.","Não estou me sentindo bem."],["Ech sinn haut krank.","Estou doente hoje."],["Ech hu mir den Aarm gebrach.","Quebrei o braço."],["Gutt Besserung!","Melhoras!"]],
      dialog:{ title:"Avisando que está doente",
        lines:[["Isaac","Moien, Madamm Schmit, hei ass den Isaac.","Bom dia, dona Schmit, aqui é o Isaac."],
          ["Madamm Schmit","Moien, Isaac! Wat ass lass?","Bom dia, Isaac! O que houve?"],
          ["Isaac","Ech fille mech guer net gutt. Ech hu Féiwer an de Kapp deet mer wéi.","Não estou nada bem. Estou com febre e minha cabeça dói."],
          ["Madamm Schmit","Oh nee! Hutt Dir och Halswéi?","Ah, não! O senhor também está com dor de garganta?"],
          ["Isaac","Jo, an ech hu Péng am ganze Kierper.","Sim, e estou com dor no corpo todo."],
          ["Madamm Schmit","Dat ass bestëmmt d'Gripp.","Com certeza é gripe."],
          ["Isaac","Ech mengen och. Ech kann haut net schaffe kommen.","Também acho. Hoje não posso ir trabalhar."],
          ["Madamm Schmit","Kloer. Bleift doheem a gitt bei den Dokter.","Claro. Fique em casa e vá ao médico."],
          ["Isaac","Jo, ech hunn um zéng Auer e Rendez-vous beim Dokter.","Sim, tenho consulta no médico às dez."],
          ["Madamm Schmit","Gutt. Vergiesst net, mir de Certificat ze schécken.","Ótimo. Não esqueça de me mandar o atestado."],
          ["Isaac","Natierlech, ech schécken en Iech haut nach per Mail.","Claro, mando ainda hoje por e-mail."],
          ["Madamm Schmit","Gutt Besserung, Isaac!","Melhoras, Isaac!"],
          ["Isaac","Merci, Madamm Schmit. Äddi!","Obrigado, dona Schmit. Tchau!"]],
        questions:[{ q:"Quais sintomas o Isaac tem?", options:["Febre, dor de cabeça e de garganta","Dor de barriga e de dente","Dor no pé"], answer:"Febre, dor de cabeça e de garganta" },
          { q:"O que a chefe acha que ele tem?", options:["Resfriado","Gripe","Alergia"], answer:"Gripe" },
          { q:"A que horas é a consulta?", options:["Às 9h","Às 10h","Às 11h"], answer:"Às 10h" },
          { q:"O que ele precisa mandar para a chefe?", options:["Uma foto","O atestado","A receita"], answer:"O atestado" }] },
      drills:[{ lb:"Mäi Kapp ___ wéi.", answer:"deet", pt:"Minha cabeça dói.", hint:"doen, 3ª pessoa singular" },
        { lb:"Meng Féiss ___ wéi.", answer:"di", accept:["dinn"], pt:"Meus pés doem.", hint:"doen, plural + regra do n" },
        { lb:"Ech hunn ___.", answer:"Halswéi", pt:"Estou com dor de garganta.", hint:"dor de garganta" },
        { lb:"Ech hu Péng ___ Réck.", answer:"am", pt:"Estou com dor nas costas.", hint:"an + dem" },
        { lb:"___ Aarm deet wéi.", answer:"Mäin", pt:"Meu braço dói.", hint:"meu (masc., antes de vogal)" },
        { lb:"___ Hand deet wéi.", answer:"Meng", pt:"Minha mão dói.", hint:"minha (fem.)" },
        { lb:"Ech fille ___ net gutt.", answer:"mech", pt:"Não estou me sentindo bem.", hint:"reflexivo" },
        { lb:"Ech hu ___ den Aarm gebrach.", answer:"mir", pt:"Quebrei o braço.", hint:"reflexivo (dativo)" },
        { lb:"Gutt ___!", answer:"Besserung", pt:"Melhoras!" },
        { lb:"Ech kann haut net schaffe ___.", answer:"kommen", pt:"Hoje não posso ir trabalhar." },
        { lb:"Mäin Zant deet wéi. Ech hunn ___.", answer:"Zännwéi", pt:"Estou com dor de dente.", hint:"dor de dente" }] },

    { id:"a2-10", icon:"🚆", title:"Transporte",
      goal:"Consigo usar ônibus, trem e bonde em Luxemburgo: perguntar horários, plataformas e baldeações e entender avisos de atraso.",
      notes:`<p>Desde 29 de fevereiro de 2020 o transporte público (ônibus, trem e bonde) é <b>gratuito</b> em todo o Luxemburgo, para todo mundo. Só a primeira classe do trem é paga, e os trechos que passam a fronteira também.</p>
<ul><li><b>CFL</b>: os trens (e alguns ônibus) do país.</li>
<li><b>RGTR</b>: os ônibus regionais; <b>AVL</b>: os ônibus da cidade de Luxemburgo.</li>
<li><b>Luxtram</b>: o bonde da capital, que passa pelo Kirchberg, Hamilius e Gare.</li>
<li><b>mobiliteit.lu</b>: site e aplicativo com todos os horários e trajetos. Use antes de sair!</li>
<li><b>Vel'oh!</b>: bicicletas compartilhadas na cidade de Luxemburgo.</li></ul>
<p>Para dizer como você vai, use <b>mam</b> (= mat dem) para masculino e neutro: <button class="say" data-say="Ech fuere mam Zuch op Esch.">Ech fuere mam Zuch op Esch.</button> <i>mam Bus, mam Tram, mam Vëlo, mam Auto</i>. A pé: <b>zu Fouss</b>.</p>
<p>Destino: <b>op</b> para a maioria das cidades (<i>op Esch, op Klierf, op Paräis</i>) e lugares como <i>op de Kierchbierg</i>, <i>op de Findel</i> (o aeroporto); <b>an d'Stad</b> para o centro da capital.</p>
<p>No Perfekt, <b>fueren</b> usa <b>sinn</b>: <button class="say" data-say="Ech si mam Bus op d'Aarbecht gefuer.">Ech si mam Bus op d'Aarbecht gefuer.</button></p>
<p>Avisos que você vai ouvir: <i>Den Zuch huet zéng Minutte Verspéidung</i> (atraso), <i>De Bus fällt aus</i> (cancelado), <i>Nächsten Arrêt: …</i> (próxima parada). Palavras-chave: <b>de Quai</b> (plataforma), <b>ëmklammen</b> (fazer baldeação), <b>de Busarrêt</b> (ponto de ônibus).</p>
<p>Dica cultural: mesmo com transporte grátis, o trânsito (<b>Stau</b>) é pesado na hora do rush, porque mais de 200 mil trabalhadores vêm todo dia da França, da Bélgica e da Alemanha.</p>`,
      vocab:[["den Zuch","o trem (pl. d'Zich)"],["de Bus","o ônibus (pl. d'Bussen)"],["den Tram","o bonde (pl. d'Trammen)"],["de Vëlo","a bicicleta (pl. d'Vëloen)"],["Ech fuere mam Zuch op Esch.","Vou de trem para Esch."],["Wéini fiert den nächsten Zuch?","Quando sai o próximo trem?"],["Wou hält de Bus?","Onde o ônibus para?"],["Den ëffentlechen Transport ass gratis.","O transporte público é gratuito."],
        ["de Busarrêt","o ponto de ônibus (pl. d'Busarrêten)"],["d'Linn","a linha (pl. d'Linnen)"],["de Quai","a plataforma"],["de Billjee","a passagem, o bilhete (pl. d'Billjeeën)"],["d'Verspéidung","o atraso (pl. d'Verspéidungen)"],["de Stau","o engarrafamento (pl. d'Stauen)"],["de Fliger","o avião (pl. d'Fligeren)"],["d'Rees","a viagem (pl. d'Reesen)"],["ëmklammen","fazer baldeação (ëmgeklommen)"],["ausfalen","ser cancelado (ausgefall)"],["verpassen","perder (o ônibus, o trem) (verpasst)"],["daueren","durar (gedauert)"],
        ["Wéini fiert den nächste Bus op Esch?","Quando sai o próximo ônibus para Esch?"],["Wou muss ech ëmklammen?","Onde tenho que fazer baldeação?"],["Vu wéi engem Quai fiert den Zuch?","De qual plataforma sai o trem?"],["Den Zuch huet zéng Minutte Verspéidung.","O trem está dez minutos atrasado."],["De Bus ass ausgefall.","O ônibus foi cancelado."],["Hält dëse Bus op der Gare?","Este ônibus para na estação?"],["Ech fuere mam Vëlo op d'Aarbecht.","Vou de bicicleta para o trabalho."],["Ech stinn am Stau.","Estou preso no trânsito."],["Ech hunn de Bus verpasst.","Perdi o ônibus."],["Wéi laang dauert d'Rees?","Quanto tempo dura a viagem?"],["Ech hätt gär e Billjee fir déi éischt Klass.","Eu queria uma passagem de primeira classe."],["Den nächsten Arrêt ass Hamilius.","A próxima parada é Hamilius."],["Mir hunn den Tram op de Kierchbierg geholl.","Pegamos o bonde para o Kirchberg."]],
      dialog:{ title:"Na estação: um passeio a Clervaux",
        lines:[["Isaac","Moien! Ech wëll op Klierf fueren. Wéini fiert den nächsten Zuch?","Bom dia! Quero ir para Clervaux. Quando sai o próximo trem?"],
          ["Employé","Moien! Den nächsten Zuch op Klierf fiert um zéng Auer zwielef.","Bom dia! O próximo trem para Clervaux sai às dez e doze."],
          ["Isaac","Vu wéi engem Quai?","De qual plataforma?"],
          ["Employé","Vum Quai fënnef. Mee opgepasst: haut huet en ongeféier zéng Minutte Verspéidung.","Da plataforma cinco. Mas atenção: hoje ele está uns dez minutos atrasado."],
          ["Isaac","Muss ech ëmklammen?","Tenho que fazer baldeação?"],
          ["Employé","Nee, den Zuch fiert direkt op Klierf. D'Rees dauert ongeféier eng Stonn.","Não, o trem vai direto para Clervaux. A viagem dura mais ou menos uma hora."],
          ["Isaac","Brauch ech e Billjee?","Preciso de passagem?"],
          ["Employé","Nee, an der zweeter Klass ass den Transport gratis. Nëmmen déi éischt Klass muss ee bezuelen.","Não, na segunda classe o transporte é gratuito. Só a primeira classe é paga."],
          ["Isaac","Super! A wéi kommen ech vun der Gare op d'Buerg?","Ótimo! E como chego da estação ao castelo?"],
          ["Employé","Zu Fouss sinn et just fënnef Minutten.","A pé são só cinco minutos."],
          ["Isaac","A wéini fiert de leschten Zuch zeréck?","E quando sai o último trem de volta?"],
          ["Employé","Um hallwer eelef owes. Kuckt och op mobiliteit.lu, do fannt Dir all d'Informatiounen.","Às dez e meia da noite. Veja também no mobiliteit.lu, lá o senhor encontra todas as informações."],
          ["Isaac","Merci villmools fir d'Hëllef!","Muito obrigado pela ajuda!"],
          ["Employé","Gär geschitt. Schéi Rees!","Por nada. Boa viagem!"]],
        questions:[{ q:"De qual plataforma sai o trem?", options:["Plataforma 2","Plataforma 5","Plataforma 10"], answer:"Plataforma 5" },
          { q:"Qual é o problema com o trem hoje?", options:["Foi cancelado","Está uns dez minutos atrasado","Precisa fazer baldeação"], answer:"Está uns dez minutos atrasado" },
          { q:"O Isaac precisa comprar passagem?", options:["Sim, para a segunda classe","Não, a segunda classe é gratuita","Sim, porque é fim de semana"], answer:"Não, a segunda classe é gratuita" },
          { q:"A que horas sai o último trem de volta?", options:["Às 20h30","Às 22h30","Às 23h"], answer:"Às 22h30" }] },
      drills:[{ lb:"Ech fuere ___ Zuch op Esch.", answer:"mam", pt:"Vou de trem para Esch.", hint:"mat + dem" },
        { lb:"Ech ginn zu ___ op d'Aarbecht.", answer:"Fouss", pt:"Vou a pé para o trabalho." },
        { lb:"Den Zuch huet zéng Minutte ___.", answer:"Verspéidung", pt:"O trem está dez minutos atrasado." },
        { lb:"Wou muss ech ___?", answer:"ëmklammen", pt:"Onde tenho que fazer baldeação?", hint:"fazer baldeação" },
        { lb:"Ech si mam Bus op d'Aarbecht ___.", answer:"gefuer", pt:"Fui de ônibus para o trabalho.", hint:"fueren no Perfekt" },
        { lb:"Ech hunn de Bus ___.", answer:"verpasst", pt:"Perdi o ônibus.", hint:"verpassen no Perfekt" },
        { lb:"Vu wéi engem ___ fiert den Zuch?", answer:"Quai", pt:"De qual plataforma sai o trem?" },
        { lb:"Den ëffentlechen Transport ass ___.", answer:"gratis", pt:"O transporte público é gratuito." },
        { lb:"Hält ___ Bus op der Gare?", answer:"dëse", pt:"Este ônibus para na estação?", hint:"dësen + regra do n" },
        { lb:"Mir hunn den Tram op de Kierchbierg ___.", answer:"geholl", pt:"Pegamos o bonde para o Kirchberg.", hint:"huelen no Perfekt" },
        { lb:"D'Rees ___ eng Stonn.", answer:"dauert", pt:"A viagem dura uma hora.", hint:"daueren" },
        { lb:"De Bus ass ___.", answer:"ausgefall", pt:"O ônibus foi cancelado.", hint:"ausfalen no Perfekt" }] },
  ]}
);
