/* Conteúdo do nível A2 do Moien. Formato: ver conteudo/FORMATO.md */
(window.MOIEN_CURSO = window.MOIEN_CURSO || []).push(
{ level:"A2", name:"Básico", color:"#14b8a6", desc:"Rotina, cidade, casa, passado, compras, verbos modais e separáveis, corpo e transporte.", units:[
    { id:"a2-1", icon:"🗓️", title:"Dias e horas",
      goal:"Consigo dizer os dias, os meses e as datas, perguntar e dizer as horas (com Véierel e hallwer) e combinar um horário.",
      notes:`<p>Os dias da semana são substantivos e começam com maiúscula. Para um dia específico (esta segunda, a próxima segunda) usa-se <b>e</b> / <b>en</b> + dia: <button class="say" data-say="Mir gesinn eis e Méindeg.">Mir gesinn eis e Méindeg.</button> (A gente se vê na segunda.) Repare na regra do n: <b>e Méindeg</b>, mas <b>en Dënschdeg</b> e <b>en Donneschdeg</b> (o n fica antes de D).</p>
<p>Para um hábito ("toda segunda") o dia vira advérbio, com minúscula e <b>-s</b>: <b>méindes</b>, <b>dënschdes</b>, <b>samschdes</b>, <b>sonndes</b>: <button class="say" data-say="Sonndes schlofen ech laang.">Sonndes schlofen ech laang.</button></p>
<p><b>Meses</b> (todos masculinos): Januar, Februar, Mäerz, Abrëll, Mee, Juni, Juli, August, September, Oktober, November, Dezember. "Em março" = <b>am Mäerz</b>.</p>
<p><b>Datas</b> usam o número ordinal com <b>den</b>: <b>den éischten</b> (1º), <b>den zweeten</b> (2º), <b>den drëtten</b> (3º), <b>de véierten</b> (4º), depois <b>-ten</b> até 19 (<i>zéngten</i>) e <b>-sten</b> a partir de 20 (<i>zwanzegsten</i>). A regra do n age no artigo e no ordinal: <button class="say" data-say="Haut ass den éischten Oktober.">Haut ass den éischten Oktober.</button> mas <button class="say" data-say="Den Nationalfeierdag ass den dräianzwanzegste Juni.">Den Nationalfeierdag ass den dräianzwanzegste Juni.</button></p>
<p><b>Horas.</b> "A que horas?" = <b>Um wéi vill Auer?</b> (você também vai ver escrito <i>ëm</i>). A meia hora conta para a hora seguinte, como no alemão: <b>hallwer véier</b> = 3h30.</p>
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
        ["Wéi vill Auer ass et?","Que horas são?"],["Et ass dräi Auer.","São três horas."],["Et ass hallwer véier.","São três e meia."],["Et ass Véierel op aacht.","São oito e quinze."],["Et ass Véierel vir néng.","São quinze para as nove."],["Et ass fënnef vir hallwer zwielef.","São onze e vinte e cinco."],
        ["Um wéi vill Auer treffe mir eis?","A que horas a gente se encontra?"],["Wat fir en Dag ass haut?","Que dia (da semana) é hoje?"],["Haut ass Freideg.","Hoje é sexta-feira."],["Wéini ass däi Gebuertsdag?","Quando é o seu aniversário?"],["Mäi Gebuertsdag ass den éischten Oktober.","Meu aniversário é no dia 1º de outubro."],["Den Nationalfeierdag ass den dräianzwanzegste Juni.","O feriado nacional é no dia 23 de junho."],["Ech schaffe vu Méindeg bis Freideg.","Trabalho de segunda a sexta."],["Bis Méindeg!","Até segunda!"]],
      dialog:{ title:"Combinando um café",
        lines:[["Claire","Moien Isaac! Hues de dës Woch Zäit fir e Kaffi?","Oi, Isaac! Você tem tempo esta semana para um café?"],
          ["Isaac","Moien Claire! Jo, gären. Wéini?","Oi, Claire! Sim, com prazer. Quando?"],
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
          ["Isaac","Dann bezuelen ech en Donneschdeg de Kaffi!","Então na quinta eu pago o café!"],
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
<p>Dica cultural: quem se muda para Luxemburgo precisa se registrar na <b>Gemeng</b> logo após chegar (<i>sech op der Gemeng umellen</i>). A <b>Post</b> cuida de cartas, pacotes e também de telefone e internet. Farmácia de plantão = <i>Garde-Apdikt</i>.</p>`,
      vocab:[["d'Gare","a estação de trem (pl. d'Garen)"],["d'Strooss","a rua (pl. d'Stroossen)"],["lénks","à esquerda"],["riets","à direita"],["riichtaus","em frente, reto"],["d'Apdikt","a farmácia (pl. d'Apdikten)"],["d'Spidol","o hospital (pl. d'Spideeler)"],["d'Geschäft","a loja (pl. d'Geschäfter)"],
        ["d'Gemeng","a prefeitura, o município (pl. d'Gemengen)"],["d'Post","o correio"],["d'Bank","o banco (pl. d'Banken)"],["d'Kierch","a igreja (pl. d'Kierchen)"],["de Parking","o estacionamento (pl. d'Parkingen)"],["d'Bibliothéik","a biblioteca (pl. d'Bibliothéiken)"],["de Maart","o mercado, a feira (pl. d'Mäert)"],["d'Plaz","a praça (pl. d'Plazen)"],["d'Kräizung","o cruzamento (pl. d'Kräizungen)"],["d'Bréck","a ponte (pl. d'Brécken)"],["de Rond-point","a rotatória (pl. d'Rond-pointen)"],["d'Rout Luucht","o sinal vermelho, o semáforo"],["niewent","ao lado de"],["hannert","atrás de"],["wäit","longe"],
        ["Wou ass d'Gare?","Onde fica a estação?"],["Den Tram fiert an d'Stad.","O bonde vai para o centro."],["Entschëllegt, wéi kommen ech op d'Gemeng?","Com licença, como chego à prefeitura?"],["Gitt riichtaus bis op d'Kräizung.","Siga em frente até o cruzamento."],["Huelt déi éischt Strooss lénks.","Pegue a primeira rua à esquerda."],["Gitt iwwer d'Bréck.","Atravesse a ponte."],["D'Post ass niewent der Bank.","O correio fica ao lado do banco."],["D'Apdikt ass vis-à-vis vun der Kierch.","A farmácia fica em frente à igreja."],["De Parking ass hannert dem Spidol.","O estacionamento fica atrás do hospital."],["Ass et wäit vun hei?","É longe daqui?"],["Nee, et ass ganz no, fënnef Minutten zu Fouss.","Não, é bem perto, cinco minutos a pé."],["Ech sinn net vun hei.","Não sou daqui."],["Mir treffen eis virun der Gare.","A gente se encontra na frente da estação."]],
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
        ["d'Stuff","a sala de estar (pl. d'Stuffen)"],["d'Toilette","o banheiro, o vaso (pl. d'Toiletten)"],["de Keller","o porão (pl. d'Kelleren)"],["de Späicher","o sótão (pl. d'Späicheren)"],["de Gaart","o jardim (pl. d'Gäert)"],["de Balcon","a sacada (pl. d'Balconen)"],["de Stack","o andar (pl. d'Stäck)"],["de Lift","o elevador (pl. d'Lifter)"],["d'Trap","a escada (pl. d'Trapen)"],["d'Bett","a cama (pl. d'Better)"],["de Schaf","o armário (pl. d'Schief)"],["de Kannapee","o sofá (pl. d'Kannapeeën)"],["de Frigo","a geladeira (pl. d'Frigoen)"],["d'Wäschmaschinn","a máquina de lavar roupa (pl. d'Wäschmaschinnen)"],["de Loyer","o aluguel (pl. d'Loyeren)"],
        ["Ech sichen eng Wunneng.","Procuro um apartamento."],["Wéi grouss ass d'Wunneng?","Qual é o tamanho do apartamento?"],["D'Wunneng huet zwee Schlofzëmmeren.","O apartamento tem dois quartos."],["Mir wunnen um drëtte Stack.","Moramos no terceiro andar."],["Gëtt et e Lift?","Tem elevador?"],["Et gëtt e Keller an e Gaart.","Tem um porão e um jardim."],["Wéi héich ass de Loyer?","Qual é o valor do aluguel?"],["D'Charge sinn net abegraff.","As despesas (condomínio etc.) não estão incluídas."],["D'Bett steet am Schlofzëmmer.","A cama fica no quarto."],["De Frigo steet an der Kichen.","A geladeira fica na cozinha."],["D'Schlëssele leien um Dësch.","As chaves estão na mesa."],["Kommt eran!","Entre! / Entrem!"],["Ech wunne mat zwee Kolleegen zesummen.","Moro junto com dois colegas."]],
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
        { lb:"D'Schlësselen ___ um Dësch.", answer:"leien", pt:"As chaves estão (deitadas) na mesa.", hint:"stoen, leien ou hänken?" }] },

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
        ["maachen","fazer (gemaach)"],["kachen","cozinhar (gekacht)"],["kafen","comprar (kaaft)"],["drénken","beber (gedronk)"],["gesinn","ver (gesinn)"],["schreiwen","escrever (geschriwwen)"],["huelen","pegar, tomar (geholl)"],["kréien","receber, ganhar (kritt)"],["soen","dizer (gesot)"],["fannen","achar, encontrar (fonnt)"],["treffen","encontrar (alguém) (getraff)"],["waarden","esperar (gewaart)"],["besichen","visitar (besicht)"],["fléien","voar, ir de avião (geflunn, com sinn)"],
        ["Wat hues du gëschter gemaach?","O que você fez ontem?"],["Ech hu gëschter Owend e Film gekuckt.","Ontem à noite eu vi um filme."],["Mir hunn zesumme gekacht.","Nós cozinhamos juntos."],["Ech hunn e Kolleeg an der Stad getraff.","Encontrei um colega no centro."],["Ech hunn dat net verstanen.","Eu não entendi isso."],["Ech hunn de Schlëssel fonnt.","Achei a chave."],["Mir hunn eng Stonn op de Bus gewaart.","Esperamos o ônibus por uma hora."],["Ech sinn d'lescht Joer op Lëtzebuerg komm.","Vim para Luxemburgo no ano passado."],["Mir sinn de Weekend an d'Belsch gefuer.","No fim de semana fomos para a Bélgica."],["Wéi laang bass du bliwwen?","Quanto tempo você ficou?"],["Ech hunn haut nach näischt giess.","Ainda não comi nada hoje."],["Ech war gëschter krank.","Ontem eu estava doente."]],
      dialog:{ title:"Segunda-feira no trabalho",
        lines:[["Jeff","Moien Isaac! Wéi war däi Weekend?","Oi, Isaac! Como foi seu fim de semana?"],
          ["Isaac","Moien Jeff! Super! E Samschdeg si mer op Veiane gefuer.","Oi, Jeff! Ótimo! No sábado fomos para Vianden."],
          ["Jeff","Op Veianen? Wat hutt dir do gemaach?","Para Vianden? O que vocês fizeram lá?"],
          ["Isaac","Mir hunn d'Buerg besicht an eng Glace giess.","Visitamos o castelo e tomamos um sorvete."],
          ["Jeff","Flott! An de Sonndeg?","Legal! E no domingo?"],
          ["Isaac","De Sonndeg sinn ech doheem bliwwen. Ech hu gelies a gekacht.","No domingo fiquei em casa. Li e cozinhei."],
          ["Jeff","Wat hues de da gekacht?","E o que você cozinhou?"],
          ["Isaac","Feijoada, e brasilianescht Iessen. Hues du dat schonn eng Kéier giess?","Feijoada, uma comida brasileira. Você já comeu isso alguma vez?"],
          ["Jeff","Nee, nach ni. Mee ech hunn dovun héieren.","Não, nunca. Mas já ouvi falar."],
          ["Isaac","Dann bréngen ech dir muer e bësse mat!","Então amanhã eu trago um pouco para você!"],
          ["Jeff","Merci! Ech hu meng Mamm besicht. Si ass siwwenzeg ginn.","Valeu! Eu visitei minha mãe. Ela fez setenta anos."],
          ["Isaac","Oh, schéin! Hutt dir gefeiert?","Que legal! Vocês comemoraram?"],
          ["Jeff","Jo, mir hunn am Restaurant giess an d'ganz Famill ass komm.","Sim, comemos num restaurante e a família toda veio."],
          ["Isaac","Dat kléngt gutt!","Parece ótimo!"]],
        questions:[{ q:"Para onde o Isaac foi no sábado?", options:["Para Vianden","Para a Bélgica","Para Esch"], answer:"Para Vianden" },
          { q:"O que o Isaac fez no domingo?", options:["Trabalhou","Ficou em casa, leu e cozinhou","Visitou a mãe"], answer:"Ficou em casa, leu e cozinhou" },
          { q:"Por que a família do Jeff se reuniu?", options:["A mãe dele fez 70 anos","Foi o Natal","Foi o aniversário do Jeff"], answer:"A mãe dele fez 70 anos" },
          { q:"O que o Isaac promete trazer?", options:["Um sorvete","Um pouco de feijoada","Um livro"], answer:"Um pouco de feijoada" }] },
      drills:[{ lb:"Mir ___ gëschter zesumme gekacht.", answer:"hunn", pt:"Ontem nós cozinhamos juntos.", hint:"hunn ou sinn?" },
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
      goal:"Consigo fazer compras no supermercado, no mercado e em lojas de roupa: perguntar o preço e o tamanho, pedir quantidades e pagar.",
      notes:`<p>O verbo modal <b>kënnen</b> (poder) manda o outro verbo para o fim no infinitivo: <button class="say" data-say="Kann ech mat Kaart bezuelen?">Kann ech mat Kaart bezuelen?</button></p>
<div class="table-wrap"><table><tr><th>ech</th><th>du</th><th>hien/hatt</th><th>mir</th><th>dir</th><th>si</th></tr><tr><td>kann</td><td>kanns</td><td>kann</td><td>kënnen</td><td>kënnt</td><td>kënnen</td></tr></table></div>
<p><b>Quantidades</b> sem "de": <button class="say" data-say="Ech hätt gär e Kilo Äppel.">Ech hätt gär e Kilo Äppel.</button> (um quilo de maçãs), <b>eng Fläsch Mëllech</b> (uma garrafa de leite), <b>e Pak Kaffi</b>, <b>honnert Gramm Ham</b>, <b>eng hallef Dosen Eeër</b> (meia dúzia de ovos).</p>
<p><b>Na loja de roupas:</b> d'Box (a calça), d'Hiem (a camisa), d'Kleed (o vestido), de Pullover, d'Jackett (o casaco), d'Schong (os sapatos). Para dizer que serve ou não, usa-se o dativo: <button class="say" data-say="Dat passt mir net.">Dat passt mir net.</button> <button class="say" data-say="D'Box ass mir ze kleng.">D'Box ass mir ze kleng.</button> (mir = para mim, dir = para você, him = para ele, hir = para ela, Iech = para o senhor).</p>
<p><b>No caixa (d'Keess)</b> você ouve: <i>Soss nach eppes?</i> (Mais alguma coisa?), <i>Braucht Dir eng Tut?</i> (Precisa de sacola?), <i>Dat mécht …</i> (Dá …). Responda: <i>Dat wier alles.</i> (É só isso.)</p>
<p>Dica cultural: as lojas costumam abrir de segunda a sábado; aos domingos só algumas abrem de manhã. As liquidações (<b>Solden</b>) acontecem em janeiro e em julho. Quase todo lugar aceita cartão e pagamento sem contato pelo celular. Muita gente faz compras do outro lado da fronteira, onde alguns produtos são mais baratos.</p>`,
      vocab:[["Wéi vill kascht dat?","Quanto custa isso?"],["Dat ass ze deier.","Isso é caro demais."],["bëlleg","barato"],["deier","caro"],["d'Täsch","a bolsa (pl. d'Täschen)"],["Kann ech mat Kaart bezuelen?","Posso pagar com cartão?"],["Ech kucken nëmmen.","Só estou olhando."],
        ["d'Keess","o caixa (pl. d'Keessen)"],["d'Tut","a sacola (pl. d'Tuten)"],["de Präis","o preço (pl. d'Präisser)"],["d'Gréisst","o tamanho (pl. d'Gréissten)"],["d'Kabinn","o provador (pl. d'Kabinnen)"],["d'Solden","a liquidação"],["d'Quittung","o recibo, o cupom (pl. d'Quittungen)"],["d'Boergeld","o dinheiro vivo"],["d'Box","a calça (pl. d'Boxen)"],["d'Hiem","a camisa (pl. d'Hiemer)"],["d'Kleed","o vestido; a roupa (pl. d'Kleeder)"],["de Schong","o sapato (pl. d'Schong)"],["de Pullover","o suéter (pl. d'Pulloveren)"],["d'Jackett","o casaco (pl. d'Jacketten)"],["d'Fläsch","a garrafa (pl. d'Fläschen)"],["uprobéieren","experimentar (uprobéiert)"],
        ["Hutt Dir dat an enger anerer Gréisst?","O senhor tem isso em outro tamanho?"],["Kann ech dat uprobéieren?","Posso experimentar isso?"],["Wou sinn d'Kabinnen?","Onde ficam os provadores?"],["D'Box ass mir ze kleng.","A calça está pequena para mim."],["Dat passt Iech gutt!","Isso fica bem no senhor!"],["Ech huelen et.","Vou levar."],["Soss nach eppes?","Mais alguma coisa?"],["Dat wier alles, merci.","É só isso, obrigado."],["Ech hätt gär e Kilo Äppel.","Eu queria um quilo de maçãs."],["Eng Fläsch Mëllech, wann ech gelift.","Uma garrafa de leite, por favor."],["Dat mécht véierzéng Euro fofzeg.","Dá catorze euros e cinquenta."],["Braucht Dir eng Tut?","O senhor precisa de uma sacola?"],["Kann ech d'Quittung kréien?","Pode me dar o recibo?"],["Wéini maacht Dir zou?","A que horas vocês fecham?"]],
      dialog:{ title:"Comprando um suéter",
        lines:[["Verkeeferin","Moien! Kann ech Iech hëllefen?","Bom dia! Posso ajudar?"],
          ["Isaac","Moien! Ech sichen e Pullover fir de Wanter.","Bom dia! Estou procurando um suéter para o inverno."],
          ["Verkeeferin","D'Pullovere sinn hei riets. Wéi eng Gréisst hutt Dir?","Os suéteres ficam aqui à direita. Qual é o seu tamanho?"],
          ["Isaac","M, mengen ech. Kann ech dee bloen hei uprobéieren?","M, acho. Posso experimentar este azul aqui?"],
          ["Verkeeferin","Majo, d'Kabinne sinn do hannen.","Claro, os provadores ficam ali no fundo."],
          ["Isaac","Hmm, en ass mir e bësse ze kleng. Hutt Dir en an L?","Hmm, ficou um pouco pequeno. Tem em L?"],
          ["Verkeeferin","Jo, hei. An en ass am Moment reduzéiert: nëmmen drësseg Euro!","Sim, aqui. E ele está em promoção agora: só trinta euros!"],
          ["Isaac","Super, dee passt! Ech huelen en.","Ótimo, este serve! Vou levar."],
          ["Keessiererin","Soss nach eppes?","Mais alguma coisa?"],
          ["Isaac","Nee, dat wier alles. Kann ech mat Kaart bezuelen?","Não, é só isso. Posso pagar com cartão?"],
          ["Keessiererin","Natierlech. Braucht Dir eng Tut?","Claro. Precisa de uma sacola?"],
          ["Isaac","Nee merci, ech hunn eng Täsch derbäi.","Não, obrigado, estou com uma bolsa."],
          ["Keessiererin","Dat mécht drësseg Euro. Hei ass Är Quittung. Schéinen Dag nach!","Dá trinta euros. Aqui está o seu recibo. Tenha um bom dia!"],
          ["Isaac","Merci, Iech och!","Obrigado, para a senhora também!"]],
        questions:[{ q:"O que o Isaac compra?", options:["Uma calça","Um suéter","Um casaco"], answer:"Um suéter" },
          { q:"Que tamanho ele leva no fim?", options:["S","M","L"], answer:"L" },
          { q:"Quanto ele paga?", options:["14,50 euros","30 euros","50 euros"], answer:"30 euros" },
          { q:"Por que ele não quer sacola?", options:["Ele trouxe uma bolsa","A sacola é cara","Ele vai vestir o suéter"], answer:"Ele trouxe uma bolsa" }] },
      drills:[{ lb:"___ du mir hëllefen?", answer:"Kanns", pt:"Você pode me ajudar?", hint:"kënnen, du" },
        { lb:"Mir ___ dat net bezuelen, et ass ze deier.", answer:"kënnen", pt:"Não podemos pagar isso, é caro demais.", hint:"kënnen, mir" },
        { lb:"___ Dir dat an L?", answer:"Hutt", pt:"O senhor tem isso em L?", hint:"hunn, Dir" },
        { lb:"Ech hätt gär e ___ Äppel.", answer:"Kilo", pt:"Eu queria um quilo de maçãs." },
        { lb:"Dee Pullover ass ___ ze kleng.", answer:"mir", pt:"Esse suéter está pequeno para mim.", hint:"para mim" },
        { lb:"Hutt Dir dat an enger anerer ___?", answer:"Gréisst", pt:"O senhor tem isso em outro tamanho?" },
        { lb:"Wéi vill ___ dat?", answer:"kascht", pt:"Quanto custa isso?", hint:"kaschten" },
        { lb:"Soss nach ___?", answer:"eppes", pt:"Mais alguma coisa?" },
        { lb:"Kann ech dat ___?", answer:"uprobéieren", pt:"Posso experimentar isso?", hint:"experimentar" },
        { lb:"Dat ___ véierzéng Euro fofzeg.", answer:"mécht", pt:"Dá catorze euros e cinquenta.", hint:"maachen" },
        { lb:"Dat ___ alles, merci.", answer:"wier", pt:"É só isso, obrigado." }] },
//MAIS
  ]}
);
