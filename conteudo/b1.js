/* Conteúdo do nível B1 do Moien. Formato: ver conteudo/FORMATO.md */
(window.MOIEN_CURSO = window.MOIEN_CURSO || []).push(
{ level:"B1", name:"Intermediário", color:"#00a3e0", desc:"Trabalho, saúde, condicional, conectores, clima, dativo, adjetivos, sentimentos e Imperfekt.", units:[
    { id:"b1-1", icon:"💼", title:"Trabalho",
      goal:"Consigo falar da minha profissão, do meu horário e dos colegas, e me virar numa conversa simples no escritório ou numa entrevista de emprego.",
      notes:`<p><b>Verbo na 2ª posição (V2):</b> numa frase principal, o verbo conjugado fica sempre em segundo lugar. Se a frase começa com outra coisa (tempo, lugar), o sujeito vem <i>depois</i> do verbo: <button class="say" data-say="Muer schaffen ech net.">Muer schaffen ech net.</button> (amanhã não trabalho). <button class="say" data-say="Am Büro schwätze mir meeschtens Franséisch.">Am Büro schwätze mir meeschtens Franséisch.</button></p>
<p><b>Profissão:</b> sem artigo, como em português: <button class="say" data-say="Ech sinn Informatiker.">Ech sinn Informatiker.</button> ou com <b>als</b> ("como"): <i>Ech schaffen als Infirmière.</i> Para perguntar a profissão o luxemburguês diz literalmente "o que você trabalha?": <button class="say" data-say="Wat schaffs du?">Wat schaffs du?</button></p>
<p><b>Onde você trabalha:</b> <b>bei</b> + dativo para a empresa (<i>bei enger Bank</i>, <i>beim Staat</i> = no serviço público) e <b>an</b> + dativo para o lugar (<i>an engem Restaurant</i>, <i>am Spidol</i>).</p>
<p><b>Há quanto tempo:</b> com <b>zënter</b> o luxemburguês usa o <b>presente</b>, igual ao "trabalho aqui há dois anos": <button class="say" data-say="Ech schaffen zënter zwee Joer bei enger Bank.">Ech schaffen zënter zwee Joer bei enger Bank.</button> (também se ouve <i>zanter</i>).</p>
<p><b>Verbos separáveis do trabalho:</b> <b>ufänken</b> (começar): <button class="say" data-say="D'Reunioun fänkt um zéng Auer un.">D'Reunioun fänkt um zéng Auer un.</button> O prefixo <i>un</i> vai para o fim. No Perfekt: <i>Ech hu gëschter ugefaangen.</i></p>
<div class="table-wrap"><table><tr><th>Luxemburguês</th><th>Português</th></tr>
<tr><td>vollzäit schaffen</td><td>trabalhar em tempo integral</td></tr>
<tr><td>Iwwerstonne maachen</td><td>fazer hora extra</td></tr>
<tr><td>Feierowend maachen</td><td>encerrar o expediente</td></tr>
<tr><td>am Congé sinn</td><td>estar de férias</td></tr>
<tr><td>um Chômage sinn</td><td>estar desempregado (recebendo seguro)</td></tr></table></div>
<p><b>Cultura:</b> quase metade das pessoas que trabalham em Luxemburgo mora na França, Bélgica ou Alemanha e atravessa a fronteira todo dia: são os <b>Frontalieren</b>. Por isso, num mesmo escritório se ouve luxemburguês, francês, alemão e inglês. Entre colegas o <b>du</b> chega rápido; com o chefe e com clientes comece com <b>Dir</b>. Quem procura emprego se inscreve na <b>ADEM</b> (a agência pública de emprego). Existe um salário mínimo nacional, o <b>Mindestloun</b>, e o mínimo legal de férias é de 26 dias úteis por ano.</p>`,
      vocab:[["d'Aarbecht","o trabalho / o emprego (pl. d'Aarbechten)"],["de Kolleeg","o colega (pl. d'Kolleegen)"],["d'Kolleegin","a colega (pl. d'Kolleeginnen)"],["de Chef","o chefe (pl. d'Chefen)"],["de Patron","o patrão, o dono da empresa (pl. d'Patronen)"],["d'Pai","o salário (pl. d'Paien)"],["de Büro","o escritório (pl. d'Büroen)"],["d'Firma","a empresa (pl. d'Firmen)"],["de Beruff","a profissão (pl. d'Beruffer)"],["de Kontrakt","o contrato (pl. d'Kontrakter)"],["d'Reunioun","a reunião (pl. d'Reuniounen)"],["de Congé","as férias do trabalho (pl. d'Congéen)"],["d'Iwwerstonn","a hora extra (pl. d'Iwwerstonnen)"],["den Teletravail","o teletrabalho, home office"],["de Chômage","o desemprego / o seguro-desemprego"],["d'Annonce","o anúncio (de emprego) (pl. d'Annoncen)"],["d'Kandidatur","a candidatura (pl. d'Kandidaturen)"],["den Entretien","a entrevista de emprego (pl. d'Entretienen)"],["Wat schaffs du?","O que você faz (de profissão)?"],["Ech sichen eng Aarbecht.","Procuro um emprego."],["Ech schaffen als Infirmière.","Trabalho como enfermeira."],["Ech sinn Informatiker.","Sou profissional de informática."],["Ech schaffen zënter zwee Joer bei enger Bank.","Trabalho há dois anos num banco."],["Ech schaffe beim Staat.","Trabalho no serviço público."],["Ech hunn e Rendez-vous um néng Auer.","Tenho um compromisso às nove."],["D'Reunioun fänkt um zéng Auer un.","A reunião começa às dez."],["Ech hu muer fräi.","Amanhã estou de folga."],["Nächst Woch sinn ech am Congé.","Semana que vem estou de férias."],["Ech hunn haut vill ze dinn.","Hoje tenho muita coisa para fazer."],["Ech maachen haut um sechs Auer Feierowend.","Hoje encerro o expediente às seis."],["Ech schaffe véierzeg Stonnen an der Woch.","Trabalho quarenta horas por semana."],["Ech hunn eng Kandidatur geschéckt.","Mandei uma candidatura."],["Ech hunn eng nei Aarbecht fonnt.","Encontrei um emprego novo."]],
      dialog:{ title:"Primeiro dia no escritório",
        lines:[["Claire","Moien! Bass du den neie Kolleeg?","Oi! Você é o colega novo?"],
          ["Isaac","Jo, ech sinn den Isaac. Ech hu gëschter ugefaangen.","Sim, sou o Isaac. Comecei ontem."],
          ["Claire","Ech sinn d'Claire, ech schaffen an der Comptabilitéit. Wéi gefält et dir bis elo?","Sou a Claire, trabalho na contabilidade. Está gostando até agora?"],
          ["Isaac","'t ass flott, mee ech hu vill ze léieren. Hei schwätzen d'Leit Lëtzebuergesch, Franséisch an Englesch!","É legal, mas tenho muito a aprender. Aqui as pessoas falam luxemburguês, francês e inglês!"],
          ["Claire","Dat ass normal hei. An de Reunioune schwätze mir meeschtens Franséisch.","Isso é normal aqui. Nas reuniões a gente fala quase sempre francês."],
          ["Isaac","Wéini fänkt d'Reunioun muer un?","Quando começa a reunião amanhã?"],
          ["Claire","Um néng Auer. Hues de dono Zäit fir e Kaffi?","Às nove. Você tem tempo para um café depois?"],
          ["Isaac","Jo, gär. Um wéivill Auer maacht dir hei Mëttespaus?","Sim, claro. A que horas vocês fazem a pausa do almoço aqui?"],
          ["Claire","Meeschtens um hallwer eent. Mir ginn dacks zesummen an d'Kantin.","Geralmente ao meio-dia e meia. A gente vai muitas vezes junto para a cantina."],
          ["Isaac","Super. A schaffs du och heiansdo vun doheem?","Ótimo. E você também trabalha de casa às vezes?"],
          ["Claire","Jo, zweemol an der Woch. Ech wunnen a Frankräich, dofir maachen ech dacks Teletravail.","Sim, duas vezes por semana. Moro na França, por isso faço muito home office."],
          ["Isaac","Ech verstinn. Ech kommen all Dag mam Bus, dat geet gutt.","Entendo. Eu venho todo dia de ônibus, dá certo."],
          ["Claire","Wann ech der hëllefe kann, so mer Bescheed.","Se eu puder te ajudar, me avisa."],
          ["Isaac","Merci, dat ass léif!","Obrigado, que gentil!"]],
        questions:[{ q:"Quando o Isaac começou a trabalhar ali?", options:["Ontem","Hoje","Na semana passada"], answer:"Ontem" },
          { q:"Que língua se fala mais nas reuniões?", options:["Francês","Luxemburguês","Inglês"], answer:"Francês" },
          { q:"Por que a Claire faz home office com frequência?", options:["Porque mora na França","Porque tem filhos pequenos","Porque o escritório é pequeno"], answer:"Porque mora na França" },
          { q:"A que horas é a pausa do almoço?", options:["12h30","12h00","13h30"], answer:"12h30" }] },
      drills:[{ lb:"Muer ___ ech net.", answer:"schaffen", pt:"Amanhã eu não trabalho.", hint:"schaffen (V2: verbo em 2º lugar)" },
        { lb:"D'Reunioun fänkt um zéng Auer ___.", answer:"un", pt:"A reunião começa às dez.", hint:"ufänken é separável" },
        { lb:"Ech schaffen ___ zwee Joer bei enger Bank.", answer:"zënter", accept:["zanter"], pt:"Trabalho há dois anos num banco.", hint:"há (desde)" },
        { lb:"Wat ___ du?", answer:"schaffs", pt:"O que você faz (de profissão)?", hint:"schaffen, 2ª pessoa" },
        { lb:"Ech schaffe ___ Staat.", answer:"beim", pt:"Trabalho no serviço público.", hint:"bei + dem" },
        { lb:"Ech schaffen ___ Infirmière.", answer:"als", pt:"Trabalho como enfermeira.", hint:"como" },
        { lb:"Ech hu muer ___.", answer:"fräi", pt:"Amanhã estou de folga.", hint:"livre" },
        { lb:"Nächst Woch sinn ech am ___.", answer:"Congé", pt:"Semana que vem estou de férias.", hint:"férias (palavra francesa)" },
        { lb:"Ech hunn eng nei Aarbecht ___.", answer:"fonnt", pt:"Encontrei um emprego novo.", hint:"fannen, particípio" },
        { lb:"Ech hu gëschter ___.", answer:"ugefaangen", pt:"Comecei ontem.", hint:"ufänken, particípio" },
        { lb:"Hien ___ zënter dräi Méint um Chômage.", answer:"ass", pt:"Ele está desempregado há três meses.", hint:"sinn, 3ª pessoa" }] },
    { id:"b1-2", icon:"🩺", title:"Saúde",
      goal:"Consigo dizer o que estou sentindo, avisar o trabalho que estou doente, comprar remédio na farmácia e entender o básico da CNS.",
      notes:`<p><b>Dizer onde dói:</b> <b>wéidoen</b> (doer) é separável: <button class="say" data-say="Mäi Réck deet wéi.">Mäi Réck deet wéi.</button> No plural: <button class="say" data-say="Meng Been di wéi.">Meng Been di wéi.</button> (minhas pernas doem).</p>
<p><b>Ter um sintoma:</b> como em português, usa-se <b>hunn</b>: <i>Ech hu Féiwer</i> (febre), <i>Ech hunn Houscht</i> (tosse), <i>Ech hunn e Schnapp</i> (resfriado). Olhe a <b>regra do n</b> em ação:</p>
<div class="table-wrap"><table><tr><th>hu (cai o n)</th><th>hunn (fica o n)</th></tr>
<tr><td>Ech hu Féiwer.</td><td>Ech hunn Halswéi. (antes de H)</td></tr>
<tr><td>Ech hu Péng am Réck.</td><td>Ech hunn Zännwéi. (antes de Z)</td></tr>
<tr><td>Ech hu Bauchwéi.</td><td>Ech hunn e Schnapp. (antes de vogal)</td></tr></table></div>
<p><b>Como você se sente:</b> <button class="say" data-say="Ech fille mech net gutt.">Ech fille mech net gutt.</button> (não estou me sentindo bem). Enjoo usa o dativo: <button class="say" data-say="Mir ass schlecht.">Mir ass schlecht.</button> (literalmente "para mim está ruim").</p>
<p><b>Avisar o trabalho:</b> <i>sech krankmellen</i> = avisar que está doente: <button class="say" data-say="Ech muss mech krankmellen.">Ech muss mech krankmellen.</button></p>
<p><b>Cultura e sistema de saúde:</b></p>
<ul><li>A <b>CNS</b> (Caisse nationale de santé) é o seguro de saúde público. Muitas vezes você paga a consulta e a CNS devolve a maior parte depois; cada vez mais consultórios já cobram direto da CNS.</li>
<li>Se ficar doente, avise o empregador <b>no primeiro dia</b> e mande o <b>Krankeschäin</b> (atestado) ao patrão e à CNS em até 3 dias.</li>
<li>Remédio se compra na <b>Apdikt</b>. À noite e no fim de semana sempre há uma farmácia de plantão, e para consultas fora de hora existem as <i>Maisons médicales</i>.</li>
<li>Emergência: <b>112</b>. Pronto-socorro do hospital: <b>d'Urgence</b>.</li></ul>`,
      vocab:[["Mäi Réck deet wéi.","Minhas costas doem."],["Meng Been di wéi.","Minhas pernas doem."],["Ech hunn Houscht an e Schnapp.","Estou com tosse e resfriado."],["Mir ass schlecht.","Estou enjoado."],["Ech hu mer de Fouss gebrach.","Quebrei o pé."],["Ech sinn allergesch op Nëss.","Sou alérgico a nozes."],["Ech muss mech krankmellen.","Preciso avisar que estou doente (no trabalho)."],["Ech brauch e Rendez-vous beim Dokter.","Preciso de uma consulta médica."],["Ech brauch e Krankeschäi fir meng Aarbecht.","Preciso de um atestado para o meu trabalho."],["Hutt Dir eppes géint Houscht?","O senhor tem alguma coisa para tosse?"],["Huelt dräimol am Dag eng Tablett.","Tome um comprimido três vezes ao dia."],["Et ass näischt Schlëmmes.","Não é nada grave."],["den Dokter","o médico (pl. d'Dokteren)"],["de Generalist","o clínico geral (pl. d'Generalisten)"],["d'Medikament","o remédio (pl. d'Medikamenter)"],["d'Tablett","o comprimido (pl. d'Tabletten)"],["de Sirop","o xarope (pl. d'Siropen)"],["den Houscht","a tosse"],["de Schnapp","o resfriado"],["den Halswéi","a dor de garganta"],["d'Zännwéi","a dor de dente"],["d'Péng","a dor"],["d'Allergie","a alergia (pl. d'Allergien)"],["d'Urgence","o pronto-socorro (pl. d'Urgencen)"],["de Krankeschäin","o atestado médico (pl. d'Krankeschäiner)"],["sech krankmellen","avisar que está doente (krankgemellt)"]],
      dialog:{ title:"Ligando para o chefe e indo à farmácia",
        lines:[["Isaac","Moien, Här Weber, hei ass den Isaac.","Bom dia, senhor Weber, aqui é o Isaac."],
          ["Här Weber","Moien Isaac. Wat ass lass?","Bom dia, Isaac. O que houve?"],
          ["Isaac","Ech fille mech guer net gutt. Ech hunn zënter gëschter Owend Féiwer an Halswéi.","Não estou nada bem. Estou com febre e dor de garganta desde ontem à noite."],
          ["Här Weber","Oh, dat ass net gutt. Gitt Dir haut bei den Dokter?","Ah, isso não é bom. O senhor vai ao médico hoje?"],
          ["Isaac","Jo, ech hunn um zwou Auer e Rendez-vous beim Generalist.","Sim, tenho consulta às duas horas com o clínico geral."],
          ["Här Weber","Gutt. Schéckt mer de Krankeschäin, soubal Dir en hutt.","Certo. Me mande o atestado assim que o senhor tiver."],
          ["Isaac","Natierlech. Ech mengen, datt ech e puer Deeg doheem bleiwe muss.","Claro. Acho que vou ter que ficar alguns dias em casa."],
          ["Här Weber","Kee Problem. Rout Iech gutt aus!","Sem problema. Descanse bem!"],
          ["Apdikterin","Moien! Hutt Dir e Rezept?","Bom dia! O senhor tem receita?"],
          ["Isaac","Jo, hei. Hutt Dir och eppes géint Houscht?","Sim, aqui. A senhora tem também alguma coisa para tosse?"],
          ["Apdikterin","Jo, dëse Sirop hei. Huelt dräimol am Dag e Läffel.","Sim, este xarope aqui. Tome uma colher três vezes ao dia."],
          ["Isaac","Wat kascht dat?","Quanto custa?"],
          ["Apdikterin","Dat mécht zwielef Euro véierzeg. Gutt Besserung!","Dá doze euros e quarenta. Melhoras!"],
          ["Isaac","Merci villmools. Äddi!","Muito obrigado. Tchau!"]],
        questions:[{ q:"O que o Isaac está sentindo?", options:["Febre e dor de garganta","Dor nas costas","Dor de dente"], answer:"Febre e dor de garganta" },
          { q:"A que horas é a consulta?", options:["Às duas","Às nove","Às cinco"], answer:"Às duas" },
          { q:"O que o chefe pede?", options:["Que mande o atestado","Que venha trabalhar à tarde","Que ligue amanhã"], answer:"Que mande o atestado" },
          { q:"Quantas vezes por dia ele deve tomar o xarope?", options:["Três","Duas","Uma"], answer:"Três" }] },
      drills:[{ lb:"Ech ___ mech net gutt.", answer:"fille", accept:["fillen"], pt:"Não estou me sentindo bem.", hint:"fillen (regra do n antes de m)" },
        { lb:"Mäi Réck ___ wéi.", answer:"deet", pt:"Minhas costas doem.", hint:"wéidoen, 3ª pessoa" },
        { lb:"Meng Been ___ wéi.", answer:"di", accept:["doen"], pt:"Minhas pernas doem.", hint:"wéidoen, plural" },
        { lb:"Ech ___ Halswéi.", answer:"hunn", pt:"Estou com dor de garganta.", hint:"hunn ou hu? (H mantém o n)" },
        { lb:"Ech ___ Féiwer.", answer:"hu", pt:"Estou com febre.", hint:"hunn ou hu? (antes de F)" },
        { lb:"___ ass schlecht.", answer:"Mir", pt:"Estou enjoado.", hint:"dativo de ech" },
        { lb:"Ech muss ___ krankmellen.", answer:"mech", pt:"Preciso avisar que estou doente.", hint:"pronome reflexivo" },
        { lb:"Ech ginn haut ___ den Dokter.", answer:"bei", pt:"Hoje vou ao médico.", hint:"ir ao médico = goen bei" },
        { lb:"Ech hunn e Rendez-vous ___ Dokter.", answer:"beim", pt:"Tenho consulta no médico.", hint:"bei + dem" },
        { lb:"Huelt dräimol ___ Dag eng Tablett.", answer:"am", pt:"Tome um comprimido três vezes ao dia.", hint:"an + dem" },
        { lb:"Ech sinn allergesch ___ Nëss.", answer:"op", pt:"Sou alérgico a nozes.", hint:"alérgico a = allergesch ..." }] },
    { id:"b1-3", icon:"💭", title:"Condicional",
      goal:"Consigo fazer pedidos educados, dar conselhos e falar de desejos e situações imaginárias (\"se eu tivesse..., eu faria...\").",
      notes:`<p>O condicional tem dois usos que você vai ouvir o tempo todo: <b>ser educado</b> (<i>Kéint Dir mer hëllefen?</i>) e <b>imaginar</b> (<i>Wann ech Zäit hätt, ...</i>).</p>
<p><b>1. géif + infinitivo no fim</b> serve para quase todos os verbos: <button class="say" data-say="Ech géif gär reesen.">Ech géif gär reesen.</button> (eu gostaria de viajar). Também existe a variante <i>géing</i>, igualmente correta.</p>
<div class="table-wrap"><table><tr><th>ech</th><th>du</th><th>hien/hatt</th><th>mir</th><th>dir</th><th>si</th></tr><tr><td>géif</td><td>géifs</td><td>géif</td><td>géifen</td><td>géift</td><td>géifen</td></tr></table></div>
<p><b>2. Verbos com forma própria</b> (usados sozinhos, sem géif):</p>
<div class="table-wrap"><table><tr><th></th><th>ech</th><th>du</th><th>hien/hatt</th><th>mir / si</th><th>dir</th></tr>
<tr><td>hunn → teria</td><td>hätt</td><td>häss</td><td>hätt</td><td>hätten</td><td>hätt</td></tr>
<tr><td>sinn → seria</td><td>wier</td><td>wiers</td><td>wier</td><td>wieren</td><td>wiert</td></tr>
<tr><td>kënnen → poderia</td><td>kéint</td><td>kéints</td><td>kéint</td><td>kéinten</td><td>kéint</td></tr>
<tr><td>mussen → teria que</td><td>misst</td><td>misst</td><td>misst</td><td>missten</td><td>misst</td></tr>
<tr><td>sollen → deveria</td><td>sollt</td><td>sollts</td><td>sollt</td><td>sollten</td><td>sollt</td></tr></table></div>
<p><b>Pedidos educados:</b> <button class="say" data-say="Kéint Dir wann ech gelift méi lues schwätzen?">Kéint Dir wann ech gelift méi lues schwätzen?</button> (o senhor poderia falar mais devagar?) é talvez a frase mais útil para quem está aprendendo. <i>Ech hätt gär ...</i>, que você conhece do café, também é condicional.</p>
<p><b>Conselho:</b> <button class="say" data-say="Du solls méi schlofen.">Du solls méi schlofen.</button> é "você deve"; <button class="say" data-say="Du sollts méi schlofen.">Du sollts méi schlofen.</button> é "você deveria", mais suave. Ou: <i>Wann ech an denger Plaz wier, ...</i> (se eu estivesse no seu lugar...).</p>
<p><b>Frase com "se":</b> <b>wann</b> manda o verbo para o fim. Quando a frase começa com a parte do <i>wann</i>, a principal começa pelo verbo (verbo, vírgula, verbo): <button class="say" data-say="Wann ech méi Suen hätt, géif ech en Haus kafen.">Wann ech méi Suen hätt, géif ech en Haus kafen.</button></p>`,
      vocab:[["Ech géif gär reesen.","Eu gostaria de viajar."],["Wann ech Zäit hätt, géif ech méi liesen.","Se eu tivesse tempo, leria mais."],["Wann ech méi Suen hätt, géif ech en Haus kafen.","Se eu tivesse mais dinheiro, compraria uma casa."],["Kéints du mer hëllefen?","Você poderia me ajudar?"],["Kéint Dir wann ech gelift méi lues schwätzen?","O senhor poderia falar mais devagar, por favor?"],["Kéint Dir dat widderhuelen?","O senhor poderia repetir isso?"],["Dat wier flott.","Isso seria legal."],["Dat wier mer egal.","Para mim tanto faz."],["Ech hätt léiwer Téi.","Eu preferiria chá."],["Hätt Dir eng Minutt Zäit?","O senhor teria um minutinho?"],["Wat géifs du maachen?","O que você faria?"],["Ech géif dat net maachen.","Eu não faria isso."],["Wann ech an denger Plaz wier, géif ech den Dokter uruffen.","Se eu estivesse no seu lugar, ligaria para o médico."],["Du sollts méi schlofen.","Você deveria dormir mais."],["Mir missten eigentlech fortgoen.","A gente teria que ir embora, na verdade."],["Et wier besser, wann Dir haut doheem bleift.","Seria melhor o senhor ficar em casa hoje."],["Wann et net reent, géife mir spadséiere goen.","Se não chover, a gente iria passear."],["Ech géif gär méi Lëtzebuergesch schwätzen.","Eu gostaria de falar mais luxemburguês."],["Géift Dir mer d'Fënster opmaachen?","O senhor abriria a janela para mim?"],["Dat wier eng gutt Iddi.","Seria uma boa ideia."],["géif","faria (auxiliar do condicional; variante géing)"],["hätt","teria"],["wier","seria / estaria"],["kéint","poderia"],["misst","teria que"],["sollt","deveria"],["gär","com gosto (gär maachen = gostar de fazer)"],["léiwer","de preferência (comparativo de gär)"],["den Dram","o sonho (pl. d'Dreem)"],["de Lotto","a loteria"],["eigentlech","na verdade"]],
      dialog:{ title:"E se a gente ganhasse na loteria?",
        lines:[["Sophie","Stell der vir, mir géifen am Lotto gewannen. Wat géifs du maachen?","Imagina que a gente ganhasse na loteria. O que você faria?"],
          ["Isaac","Ech? Ech géif fir d'éischt eng Wunneng zu Lëtzebuerg kafen. D'Loyere si sou deier!","Eu? Primeiro eu compraria um apartamento em Luxemburgo. Os aluguéis são tão caros!"],
          ["Sophie","Dat wier gescheit. An dann?","Seria inteligente. E depois?"],
          ["Isaac","Da géif ech mat menger Famill a Brasilie fléien. Si wiere sou frou!","Depois eu voaria para o Brasil com a minha família. Eles ficariam tão felizes!"],
          ["Sophie","Géifs du weider schaffen?","Você continuaria trabalhando?"],
          ["Isaac","Jo, mee net méi vollzäit. Ech hätt gär méi Zäit fir mech.","Sim, mas não mais em tempo integral. Eu queria ter mais tempo para mim."],
          ["Sophie","Ech géif op eng Insel reesen an do e Joer bleiwen.","Eu viajaria para uma ilha e ficaria lá um ano."],
          ["Isaac","E ganzt Joer? Wier dat net langweileg?","Um ano inteiro? Não seria chato?"],
          ["Sophie","Guer net! Ech kéint all Dag schwammen a liesen.","De jeito nenhum! Eu poderia nadar e ler todo dia."],
          ["Isaac","Dat kléngt gutt. Mee fir d'éischt misste mir emol Lotto spillen.","Parece bom. Mas primeiro a gente teria que jogar na loteria."],
          ["Sophie","Haha, du hues Recht! Kéints du muer fir eis zwee spillen?","Haha, você tem razão! Você poderia jogar amanhã por nós dois?"],
          ["Isaac","Gär. Mee wann ech gewannen, deele mir!","Claro. Mas se eu ganhar, a gente divide!"]],
        questions:[{ q:"O que o Isaac faria primeiro?", options:["Compraria um apartamento","Viajaria para uma ilha","Pararia de trabalhar"], answer:"Compraria um apartamento" },
          { q:"O Isaac pararia de trabalhar?", options:["Não, mas trabalharia menos","Sim, totalmente","Sim, por um ano"], answer:"Não, mas trabalharia menos" },
          { q:"O que a Sophie faria na ilha?", options:["Nadaria e leria","Trabalharia","Aprenderia línguas"], answer:"Nadaria e leria" },
          { q:"O que a Sophie pede para o Isaac?", options:["Jogar na loteria por eles dois","Emprestar dinheiro","Ir com ela para a ilha"], answer:"Jogar na loteria por eles dois" }] },
      drills:[{ lb:"Ech ___ gär reesen.", answer:"géif", accept:["géing"], pt:"Eu gostaria de viajar.", hint:"condicional, 1ª pessoa" },
        { lb:"Wat ___ du maachen?", answer:"géifs", accept:["géings"], pt:"O que você faria?", hint:"géif, 2ª pessoa" },
        { lb:"Wann ech Zäit ___, géif ech méi liesen.", answer:"hätt", pt:"Se eu tivesse tempo, leria mais.", hint:"hunn no condicional" },
        { lb:"Dat ___ flott.", answer:"wier", pt:"Isso seria legal.", hint:"sinn no condicional" },
        { lb:"___ Dir wann ech gelift méi lues schwätzen?", answer:"Kéint", pt:"O senhor poderia falar mais devagar, por favor?", hint:"kënnen no condicional" },
        { lb:"Kéints du mer ___?", answer:"hëllefen", pt:"Você poderia me ajudar?", hint:"infinitivo no fim" },
        { lb:"Du ___ méi schlofen.", answer:"sollts", pt:"Você deveria dormir mais.", hint:"sollen no condicional, 2ª pessoa" },
        { lb:"Mir ___ eigentlech fortgoen.", answer:"missten", pt:"A gente teria que ir embora, na verdade.", hint:"mussen no condicional, plural" },
        { lb:"Wann ech méi Suen hätt, ___ ech en Haus kafen.", answer:"géif", accept:["géing"], pt:"Se eu tivesse mais dinheiro, compraria uma casa.", hint:"verbo, vírgula, verbo" },
        { lb:"Wann ech an denger Plaz ___, géif ech den Dokter uruffen.", answer:"wier", pt:"Se eu estivesse no seu lugar, ligaria para o médico.", hint:"sinn no condicional" },
        { lb:"Ech hätt ___ Téi.", answer:"léiwer", pt:"Eu preferiria chá.", hint:"comparativo de gär" }] },
    { id:"b1-4", icon:"🔗", title:"Conectores",
      goal:"Consigo ligar ideias em frases mais longas: explicar motivos, contrastar, pôr condições e falar de tempo, com o verbo no lugar certo.",
      notes:`<p>No B1 você deixa de falar em frases soltas. O segredo é saber <b>o que cada conector faz com o verbo</b>. Há três grupos:</p>
<div class="table-wrap"><table><tr><th>Grupo</th><th>Conectores</th><th>O verbo...</th></tr>
<tr><td>1. Não contam</td><td><b>an</b> (e), <b>awer / mee</b> (mas), <b>oder</b> (ou)</td><td>fica onde estava: <i>Ech si midd, mee ech schaffe weider.</i></td></tr>
<tr><td>2. Ocupam o 1º lugar</td><td><b>dofir</b> (por isso), <b>trotzdeem</b> (mesmo assim), <b>dann</b> (então), <b>soss</b> (senão)</td><td>vem logo depois (V2): <i>Et reent, <b>dofir huelen</b> ech de Bus.</i></td></tr>
<tr><td>3. Subordinam</td><td><b>well, datt, wann, ob, obwuel, bis, ier, nodeems, soubal, wärend, wéi</b></td><td>vai para o <b>fim</b>: <i>..., well et ze kal <b>ass</b>.</i></td></tr></table></div>
<p><b>Verbo no fim com modal ou Perfekt:</b> o verbo conjugado fica por último de tudo: <button class="say" data-say="Ech kommen net, well ech schaffe muss.">Ech kommen net, well ech schaffe muss.</button> / <i>..., datt hien nach net komm ass.</i></p>
<p><b>Subordinada primeiro:</b> se a frase começa com a subordinada, ela conta como 1º lugar e a principal começa pelo verbo: verbo, vírgula, verbo. <button class="say" data-say="Wann ech Zäit hunn, ruffen ech dech un.">Wann ech Zäit hunn, ruffen ech dech un.</button></p>
<p><b>Três "se" e "quando" que confundem o brasileiro:</b></p>
<ul><li><b>wann</b> = "se" (condição) e "quando" (presente, futuro ou sempre que): <i>Wann et reent, bleiwen ech doheem.</i></li>
<li><b>ob</b> = "se" de pergunta indireta: <button class="say" data-say="Ech weess net, ob hien haut kënnt.">Ech weess net, ob hien haut kënnt.</button></li>
<li><b>wéi</b> = "quando" para uma vez só no passado: <i>Wéi ech zu Lëtzebuerg ukomm sinn, ...</i></li></ul>
<p><b>Para (finalidade):</b> <b>fir ... ze</b> + infinitivo no fim: <button class="say" data-say="Ech léiere Lëtzebuergesch, fir mat den Nopere schwätzen ze kënnen.">Ech léiere Lëtzebuergesch, fir mat den Nopere schwätzen ze kënnen.</button></p>
<p><b>Perguntas indiretas</b> (muito educadas) também mandam o verbo para o fim: <i>Wësst Dir, wéini de Bus kënnt?</i></p>
<p><b>Dica para o Sproochentest:</b> na parte oral, quem usa <i>well</i>, <i>wann</i> e <i>obwuel</i> com o verbo no fim mostra logo que passou do nível básico.</p>`,
      vocab:[["datt","que (verbo no fim)"],["awer","mas"],["mee","mas (também: mä)"],["oder","ou"],["dofir","por isso (verbo logo depois)"],["trotzdeem","mesmo assim (verbo logo depois)"],["soss","senão, do contrário"],["ob","se (pergunta indireta)"],["obwuel","embora, apesar de (verbo no fim)"],["bis","até que"],["ier","antes de / antes que"],["nodeems","depois que"],["soubal","assim que"],["wärend","enquanto"],["fir ... ze","para (+ infinitivo)"],["Ech léiere Lëtzebuergesch, well ech hei wunnen.","Aprendo luxemburguês porque moro aqui."],["Ech mengen, datt et reent.","Acho que está chovendo."],["Hie seet, datt hie krank ass.","Ele diz que está doente."],["Ech weess net, ob hien haut kënnt.","Não sei se ele vem hoje."],["Wann ech Zäit hunn, ruffen ech dech un.","Quando eu tiver tempo, eu te ligo."],["Obwuel et reent, gi mir spadséieren.","Embora esteja chovendo, a gente vai passear."],["Ech bleiwen doheem, well et ze kal ass.","Fico em casa porque está frio demais."],["Ech kommen net, well ech schaffe muss.","Não vou porque tenho que trabalhar."],["Et reent, dofir huelen ech de Bus.","Está chovendo, por isso vou de ônibus."],["Ech si midd, trotzdeem ginn ech nach spadséieren.","Estou cansado, mesmo assim ainda vou passear."],["Maach séier, soss komme mir ze spéit.","Anda logo, senão a gente chega atrasado."],["Ech waarden, bis du fäerdeg bass.","Espero até você terminar."],["Ier ech schlofe ginn, liesen ech e bëssen.","Antes de dormir, leio um pouco."],["Nodeems ech giess hunn, drénken ech e Kaffi.","Depois de comer, tomo um café."],["Soubal ech doheem sinn, schreiwen ech der.","Assim que eu chegar em casa, te escrevo."],["Wärend ech kachen, lauschteren ech Radio.","Enquanto cozinho, escuto rádio."],["Wéi ech zu Lëtzebuerg ukomm sinn, konnt ech kee Wuert Lëtzebuergesch.","Quando cheguei a Luxemburgo, não sabia nenhuma palavra de luxemburguês."],["Ech léiere Lëtzebuergesch, fir mat den Nopere schwätzen ze kënnen.","Aprendo luxemburguês para poder conversar com os vizinhos."],["Wësst Dir, wéini de Bus kënnt?","O senhor sabe quando o ônibus vem?"]],
      dialog:{ title:"Por que aprender luxemburguês?",
        lines:[["Tom","Sou, firwat léiers du eigentlech Lëtzebuergesch? Hei schwätzt jo jidderee Franséisch.","Então, por que você aprende luxemburguês, afinal? Aqui todo mundo fala francês."],
          ["Isaac","Well ech d'Leit hei verstoe wëll. An ech wëll eng Kéier d'Nationalitéit kréien.","Porque quero entender as pessoas daqui. E um dia quero tirar a nacionalidade."],
          ["Tom","Dofir muss du de Sproochentest maachen, oder?","Para isso você tem que fazer o Sproochentest, né?"],
          ["Isaac","Genee. Ech weess nach net, ob ech et dëst Joer packen.","Exatamente. Ainda não sei se consigo este ano."],
          ["Tom","Obwuel du eréischt zënter engem Joer léiers, schwätz du scho ganz gutt!","Embora você só esteja aprendendo há um ano, já fala muito bem!"],
          ["Isaac","Merci! Wann ech e Wuert net weess, froen ech einfach.","Obrigado! Quando não sei uma palavra, simplesmente pergunto."],
          ["Tom","Dat ass déi bescht Method. A wéi léiers du doheem?","Esse é o melhor método. E como você estuda em casa?"],
          ["Isaac","All Dag eng hallef Stonn mat enger App, an owes lauschteren ech RTL, ier ech schlofe ginn.","Todo dia meia hora com um aplicativo, e à noite escuto a RTL antes de dormir."],
          ["Tom","Super. Ech mengen, datt dat vill hëlleft.","Ótimo. Acho que isso ajuda muito."],
          ["Isaac","Jo, mee heiansdo schwätzen d'Leit ze séier, dofir verstinn ech net alles.","Sim, mas às vezes as pessoas falam rápido demais, por isso não entendo tudo."],
          ["Tom","Da so hinnen, datt se méi lues schwätze sollen. Soubal d'Leit mierken, datt du Lëtzebuergesch léiers, si se frou.","Então fala para elas falarem mais devagar. Assim que as pessoas percebem que você está aprendendo luxemburguês, elas ficam contentes."],
          ["Isaac","Dat stëmmt! Meng Nopesch huet sech gefreet, wéi ech hir op Lëtzebuergesch Moie gesot hunn.","É verdade! Minha vizinha ficou contente quando eu disse oi para ela em luxemburguês."]],
        questions:[{ q:"Por que o Isaac aprende luxemburguês?", options:["Para entender as pessoas e tirar a nacionalidade","Porque o chefe exige","Porque não fala francês"], answer:"Para entender as pessoas e tirar a nacionalidade" },
          { q:"O que o Isaac faz quando não sabe uma palavra?", options:["Pergunta","Fala em francês","Procura no celular"], answer:"Pergunta" },
          { q:"Quando ele escuta a RTL?", options:["À noite, antes de dormir","De manhã, no ônibus","No almoço"], answer:"À noite, antes de dormir" },
          { q:"Como a vizinha reagiu?", options:["Ficou contente","Não entendeu","Respondeu em francês"], answer:"Ficou contente" }] },
      drills:[{ lb:"Ech léiere Lëtzebuergesch, well ech hei ___.", answer:"wunnen", pt:"Aprendo luxemburguês porque moro aqui.", hint:"well: verbo no fim" },
        { lb:"Ech mengen, datt et haut ___.", answer:"reent", pt:"Acho que hoje vai chover.", hint:"reenen, verbo no fim" },
        { lb:"Ech weess net, ___ hien haut kënnt.", answer:"ob", pt:"Não sei se ele vem hoje.", hint:"se (pergunta indireta)" },
        { lb:"___ et reent, gi mir spadséieren.", answer:"Obwuel", pt:"Embora esteja chovendo, a gente vai passear.", hint:"embora" },
        { lb:"Et reent, dofir ___ ech de Bus.", answer:"huelen", pt:"Está chovendo, por isso vou de ônibus.", hint:"dofir + verbo logo depois" },
        { lb:"Wann ech Zäit hunn, ___ ech dech un.", answer:"ruffen", pt:"Quando eu tiver tempo, eu te ligo.", hint:"verbo, vírgula, verbo" },
        { lb:"Ech kommen net, well ech schaffe ___.", answer:"muss", pt:"Não vou porque tenho que trabalhar.", hint:"o modal vai para o fim" },
        { lb:"Ech léiere Lëtzebuergesch, fir mat den Nopere schwätzen ___ kënnen.", answer:"ze", pt:"Aprendo luxemburguês para poder conversar com os vizinhos.", hint:"fir ... ___ + infinitivo" },
        { lb:"___ ech zu Lëtzebuerg ukomm sinn, konnt ech kee Wuert Lëtzebuergesch.", answer:"Wéi", pt:"Quando cheguei a Luxemburgo, não sabia nenhuma palavra de luxemburguês.", hint:"quando (uma vez, no passado)" },
        { lb:"Wësst Dir, wéini de Bus ___?", answer:"kënnt", pt:"O senhor sabe quando o ônibus vem?", hint:"kommen, verbo no fim" },
        { lb:"Maach séier, ___ komme mir ze spéit.", answer:"soss", pt:"Anda logo, senão a gente chega atrasado.", hint:"senão" },
        { lb:"Ech waarden, ___ du fäerdeg bass.", answer:"bis", pt:"Espero até você terminar.", hint:"até que" }] },
    { id:"b1-5", icon:"☁️", title:"Clima",
      goal:"Consigo falar do tempo, entender uma previsão simples e combinar programas de acordo com o clima.",
      notes:`<p>Para falar do tempo usa-se o pronome impessoal <b>et</b>, como o "it" do inglês: <button class="say" data-say="Et reent.">Et reent.</button> / <button class="say" data-say="Et schneit.">Et schneit.</button> / <button class="say" data-say="Et ass kal.">Et ass kal.</button></p>
<div class="table-wrap"><table><tr><th>Verbo</th><th>Frase</th><th>Português</th></tr>
<tr><td>reenen</td><td>Et reent.</td><td>Está chovendo.</td></tr>
<tr><td>schneien</td><td>Et schneit.</td><td>Está nevando.</td></tr>
<tr><td>fréieren</td><td>Et freiert.</td><td>Está gelando (abaixo de zero).</td></tr>
<tr><td>blëtzen / donneren</td><td>Et blëtzt an et dennert.</td><td>Está relampejando e trovejando.</td></tr></table></div>
<p><b>Temperatura:</b> <button class="say" data-say="Et sinn zwanzeg Grad.">Et sinn zwanzeg Grad.</button> (com plural <i>sinn</i>). Abaixo de zero: <i>Et si minus zwee Grad.</i></p>
<p><b>Previsão:</b> o verbo <b>sollen</b> serve para "dizem que / está previsto": <button class="say" data-say="Muer soll et reenen.">Muer soll et reenen.</button> E <b>ginn</b> = "ficar, tornar-se": <i>Et gëtt kal.</i> (vai esfriar).</p>
<p><b>Estações com am:</b> am Fréijoer, am Summer, am Hierscht, am Wanter. E para comparar (prévia da unidade de adjetivos): <i>Haut ass et méi kal wéi gëschter.</i></p>
<p><b>Cultura:</b> o tempo em Luxemburgo é ameno, mas muda rápido e chove bastante o ano todo. Os luxemburgueses dizem que não existe tempo ruim, só roupa errada: tenha sempre um <b>Prabbeli</b> (guarda-chuva) e uma jaqueta. No inverno, cuidado com o <b>Glatäis</b> (gelo fino e escorregadio na rua). Falar do tempo é o assunto número 1 com vizinhos e colegas: ótimo para treinar!</p>`,
      vocab:[["Et reent.","Está chovendo."],["D'Sonn schéngt.","O sol está brilhando."],["Et ass kal.","Está frio."],["Et ass waarm.","Está quente."],["Et schneit.","Está nevando."],["Et freiert.","Está gelando."],["Et blëtzt an et dennert.","Está relampejando e trovejando."],["Wéi ass d'Wieder?","Como está o tempo?"],["Wat e Wieder!","Que tempo (horrível)!"],["Et sinn zwanzeg Grad.","Está fazendo vinte graus."],["Et si minus zwee Grad.","Está fazendo dois graus negativos."],["Muer soll et reenen.","Amanhã deve chover (segundo a previsão)."],["Et gëtt kal.","Vai esfriar."],["Haut ass et méi kal wéi gëschter.","Hoje está mais frio que ontem."],["Et gesäit no Reen aus.","Parece que vai chover."],["Et ass glat op der Strooss.","A rua está escorregadia."],["Huel däi Prabbeli mat!","Leva o teu guarda-chuva!"],["Am Summer ass et heiansdo ganz waarm.","No verão às vezes faz muito calor."],["de Wand","o vento"],["de Schnéi","a neve"],["de Reen","a chuva"],["d'Wollek","a nuvem (pl. d'Wolleken)"],["den Niwwel","a neblina"],["d'Donnerwieder","a tempestade com trovões (pl. d'Donnerwiederen)"],["de Blëtz","o relâmpago (pl. d'Blëtzer)"],["d'Hëtzt","o calor forte"],["d'Glatäis","o gelo escorregadio na rua"],["d'Temperatur","a temperatura (pl. d'Temperaturen)"],["de Grad","o grau (pl. d'Grad)"],["d'Wiederprevisioun","a previsão do tempo (pl. d'Wiederprevisiounen)"],["de Prabbeli","o guarda-chuva (pl. d'Prabbelien)"],["frësch","fresco (friozinho)"]],
      dialog:{ title:"Conversa com a vizinha na entrada do prédio",
        lines:[["Madame Hoffmann","Moien, Här Silva! Wat e Wieder, hä?","Bom dia, senhor Silva! Que tempo, hein?"],
          ["Isaac","Moien, Madame Hoffmann! Jo, et reent zënter dräi Deeg. A Brasilien ass elo Summer.","Bom dia, dona Hoffmann! Pois é, está chovendo há três dias. No Brasil agora é verão."],
          ["Madame Hoffmann","Dir vermësst sécher d'Sonn, oder?","O senhor deve estar com saudade do sol, né?"],
          ["Isaac","Jo, wierklech! Wësst Dir, wéi d'Wieder um Weekend gëtt?","Sim, muita! A senhora sabe como vai ficar o tempo no fim de semana?"],
          ["Madame Hoffmann","Ech hunn d'Wiederprevisioun gesinn. Samschdes soll et nach reenen, mee sonndes kënnt d'Sonn eraus.","Eu vi a previsão do tempo. No sábado ainda deve chover, mas no domingo o sol sai."],
          ["Isaac","Super! Da ginn ech sonndes mat de Kanner an de Park.","Ótimo! Então no domingo eu vou ao parque com as crianças."],
          ["Madame Hoffmann","Maacht dat. Mee huelt eng Jackett mat, moies ass et nach frësch.","Faça isso. Mas leve um casaco, de manhã ainda está friozinho."],
          ["Isaac","Wéi vill Grad soll et ginn?","Quantos graus vai fazer?"],
          ["Madame Hoffmann","Mëttes ronn véierzéng Grad. Fir November ass dat net schlecht.","À tarde uns catorze graus. Para novembro não é mau."],
          ["Isaac","Dat ass méi waarm wéi lescht Woch. Do huet et souguer gefruer!","Está mais quente que na semana passada. Naquela vez chegou a gelar!"],
          ["Madame Hoffmann","Jo, an den Trottoir war ganz glat. Ech wier bal gefall!","Sim, e a calçada estava muito escorregadia. Eu quase caí!"],
          ["Isaac","Passt gutt op Iech op! Schéine Sonndeg!","Cuide-se bem! Bom domingo!"],
          ["Madame Hoffmann","Merci, Iech och!","Obrigada, para o senhor também!"]],
        questions:[{ q:"Há quanto tempo está chovendo?", options:["Três dias","Uma semana","Desde ontem"], answer:"Três dias" },
          { q:"Quando o sol deve aparecer?", options:["No domingo","No sábado","Na segunda"], answer:"No domingo" },
          { q:"Quantos graus deve fazer à tarde?", options:["Uns catorze","Uns quatro","Uns vinte"], answer:"Uns catorze" },
          { q:"O que aconteceu com a Madame Hoffmann na semana passada?", options:["Quase caiu na calçada escorregadia","Ficou doente","Perdeu o guarda-chuva"], answer:"Quase caiu na calçada escorregadia" }] },
      drills:[{ lb:"Et ___ zënter dräi Deeg.", answer:"reent", pt:"Está chovendo há três dias.", hint:"reenen" },
        { lb:"Am Wanter ___ et heiansdo.", answer:"schneit", pt:"No inverno às vezes neva.", hint:"schneien" },
        { lb:"Muer ___ et reenen.", answer:"soll", pt:"Amanhã deve chover.", hint:"previsão: sollen" },
        { lb:"Haut ass et méi kal ___ gëschter.", answer:"wéi", pt:"Hoje está mais frio que ontem.", hint:"que (comparação)" },
        { lb:"Huel däi Prabbeli ___!", answer:"mat", pt:"Leva o teu guarda-chuva!", hint:"mathuelen é separável" },
        { lb:"Et ___ zwanzeg Grad.", answer:"sinn", pt:"Está fazendo vinte graus.", hint:"plural de ass" },
        { lb:"___ Summer ass et heiansdo ganz waarm.", answer:"Am", pt:"No verão às vezes faz muito calor.", hint:"an + dem" },
        { lb:"Et gesäit no Reen ___.", answer:"aus", pt:"Parece que vai chover.", hint:"ausgesinn é separável" },
        { lb:"Wësst Dir, wéi d'Wieder um Weekend ___?", answer:"gëtt", pt:"A senhora sabe como vai ficar o tempo no fim de semana?", hint:"ginn, verbo no fim" },
        { lb:"Lescht Woch huet et ___.", answer:"gefruer", pt:"Semana passada gelou.", hint:"fréieren, particípio" }] },
    { id:"b1-6", icon:"🎧", title:"Diálogo: no médico",
      goal:"Consigo passar por uma consulta médica do começo ao fim: explicar sintomas, responder às perguntas do médico e entender como tomar o remédio.",
      notes:`<p>Uma consulta médica comum. O médico usa <b>Dir</b> e <b>Iech</b>, a forma educada.</p>
<ul><li><button class="say" data-say="Wat feelt Iech?">Wat feelt Iech?</button> (O que o senhor está sentindo?)</li>
<li><button class="say" data-say="Ech hu Kappwéi an ech hu Féiwer.">Ech hu Kappwéi an ech hu Féiwer.</button> (Estou com dor de cabeça e febre.)</li>
<li><button class="say" data-say="Zënter wéini?">Zënter wéini?</button> (Desde quando?)</li>
<li><button class="say" data-say="Zënter zwee Deeg.">Zënter zwee Deeg.</button> (Há dois dias.)</li>
<li><button class="say" data-say="Ech schreiwen Iech e Rezept.">Ech schreiwen Iech e Rezept.</button> (Vou lhe passar uma receita.)</li>
<li><button class="say" data-say="Dir sollt e puer Deeg doheem bleiwen.">Dir sollt e puer Deeg doheem bleiwen.</button> (O senhor deveria ficar alguns dias em casa.)</li></ul>
<p><b>O imperativo educado</b> (forma Dir) é igual ao presente, com o verbo na frente: <button class="say" data-say="Maacht wann ech gelift de Mond op.">Maacht wann ech gelift de Mond op.</button> (abra a boca, por favor), <button class="say" data-say="Ootmt wann ech gelift déif.">Ootmt wann ech gelift déif.</button> (respire fundo), <i>Huelt dës Tabletten</i> (tome estes comprimidos). Por escrito, <i>wann ech gelift</i> costuma ser abreviado como <b>w.e.g.</b></p>
<p><b>Quando tomar o remédio:</b> <i>dräimol am Dag</i> (três vezes ao dia), <i>virum Iessen</i> (antes de comer), <i>nom Iessen</i> (depois de comer; <i>no dem</i> vira <b>nom</b>).</p>
<p><b>Atestado:</b> <button class="say" data-say="Ech schreiwen Iech bis Freideg krank.">Ech schreiwen Iech bis Freideg krank.</button> = "vou lhe dar atestado até sexta".</p>
<p><b>Dicas práticas:</b> leve sempre o cartão da CNS. Em Luxemburgo você escolhe livremente o seu clínico geral (<i>Generalist</i>) e pode marcar direto com um especialista. Muitos médicos falam francês e alemão; dizer as primeiras frases em luxemburguês costuma deixar o clima muito mais simpático.</p>`,
      vocab:[["Wat feelt Iech?","O que o senhor está sentindo?"],["Ech hu Kappwéi.","Estou com dor de cabeça."],["Zënter wéini?","Desde quando?"],["Zënter zwee Deeg.","Há dois dias."],["Huelt Dir aner Medikamenter?","O senhor toma outros remédios?"],["Maacht wann ech gelift de Mond op.","Abra a boca, por favor."],["Ootmt wann ech gelift déif.","Respire fundo, por favor."],["Et ass eng Gripp.","É uma gripe."],["Ech schreiwen Iech e Rezept.","Vou lhe passar uma receita."],["Huelt dës Tabletten nom Iessen.","Tome estes comprimidos depois de comer."],["Dir sollt e puer Deeg doheem bleiwen.","O senhor deveria ficar alguns dias em casa."],["Ech schreiwen Iech bis Freideg krank.","Vou lhe dar atestado até sexta."],["Wann et net besser gëtt, kommt nach eng Kéier zeréck.","Se não melhorar, volte aqui."],["Mäi Bluttdrock ass ze héich.","Minha pressão está alta demais."],["Ech hätt gär e Rendez-vous beim Zänndokter.","Eu queria marcar uma consulta no dentista."],["Huelt wann ech gelift am Wartesall Plaz.","Sente-se na sala de espera, por favor."],["d'Ënnersichung","o exame (pl. d'Ënnersichungen)"],["ënnersichen","examinar (ënnersicht)"],["ootmen","respirar (geotemt)"],["de Bluttdrock","a pressão arterial"],["d'Bluttanalys","o exame de sangue (pl. d'Bluttanalysen)"],["de Spezialist","o especialista (pl. d'Spezialisten)"],["den Zänndokter","o dentista (pl. d'Zänndokteren)"],["d'Rezept","a receita médica (pl. d'Rezepter)"],["d'Gripp","a gripe (pl. d'Grippen)"],["d'Sprëtz","a injeção (pl. d'Sprëtzen)"]],
      dialog:{ title:"No consultório",
        lines:[["Sekretärin","Moien! Hutt Dir e Rendez-vous?","Bom dia! O senhor tem horário marcado?"],
          ["Isaac","Jo, um hallwer zéng beim Dokter Kremer. Ech sinn den Isaac Silva.","Sim, às nove e meia com o doutor Kremer. Sou o Isaac Silva."],
          ["Sekretärin","Merci. Huelt wann ech gelift am Wartesall Plaz.","Obrigada. Sente-se na sala de espera, por favor."],
          ["Dokter","Moien, Här Silva. Wat feelt Iech?","Bom dia, senhor Silva. O que o senhor está sentindo?"],
          ["Isaac","Ech hu Kappwéi an ech hu Féiwer. Ech si ganz midd.","Estou com dor de cabeça e febre. Estou muito cansado."],
          ["Dokter","Zënter wéini?","Desde quando?"],
          ["Isaac","Zënter zwee Deeg. An ech hunn och Houscht.","Há dois dias. E também estou com tosse."],
          ["Dokter","Sidd Dir allergesch op eppes? Huelt Dir aner Medikamenter?","O senhor é alérgico a alguma coisa? Toma outros remédios?"],
          ["Isaac","Nee, ech huelen näischt.","Não, não tomo nada."],
          ["Dokter","Gutt. Maacht wann ech gelift de Mond op. An elo ootmt wann ech gelift déif.","Certo. Abra a boca, por favor. E agora respire fundo, por favor."],
          ["Dokter","Et ass eng Gripp. Ech schreiwen Iech e Rezept.","É uma gripe. Vou lhe passar uma receita."],
          ["Isaac","Wéi dacks muss ech d'Tabletten huelen?","Com que frequência tenho que tomar os comprimidos?"],
          ["Dokter","Dräimol am Dag, nom Iessen. Dir sollt e puer Deeg doheem bleiwen. Ech schreiwen Iech bis Freideg krank.","Três vezes ao dia, depois de comer. O senhor deveria ficar alguns dias em casa. Vou lhe dar atestado até sexta."],
          ["Isaac","Merci. A wann et net besser gëtt?","Obrigado. E se não melhorar?"],
          ["Dokter","Da kommt nach eng Kéier zeréck. Gutt Besserung!","Então volte aqui. Melhoras!"]],
        questions:[{ q:"Quais são os sintomas do Isaac?", options:["Dor de cabeça, febre e tosse","Dor de barriga","Dor nas costas e febre"], answer:"Dor de cabeça, febre e tosse" },
          { q:"Qual é o diagnóstico?", options:["Gripe","Alergia","Pressão alta"], answer:"Gripe" },
          { q:"Como ele deve tomar os comprimidos?", options:["Três vezes ao dia, depois de comer","Uma vez ao dia, antes de dormir","Duas vezes ao dia, antes de comer"], answer:"Três vezes ao dia, depois de comer" },
          { q:"Até quando vai o atestado?", options:["Até sexta","Até segunda","Até amanhã"], answer:"Até sexta" }] },
      drills:[{ lb:"Wat ___ Iech?", answer:"feelt", pt:"O que o senhor está sentindo?", hint:"feelen, 3ª pessoa" },
        { lb:"Zënter ___?", answer:"wéini", pt:"Desde quando?", hint:"quando" },
        { lb:"___ wann ech gelift de Mond op.", answer:"Maacht", pt:"Abra a boca, por favor.", hint:"imperativo com Dir: maachen" },
        { lb:"Huelt dës Tabletten ___ Iessen.", answer:"nom", pt:"Tome estes comprimidos depois de comer.", hint:"no + dem" },
        { lb:"Dir ___ e puer Deeg doheem bleiwen.", answer:"sollt", pt:"O senhor deveria ficar alguns dias em casa.", hint:"sollen, forma Dir" },
        { lb:"Ech schreiwen ___ e Rezept.", answer:"Iech", pt:"Vou lhe passar uma receita.", hint:"dativo de Dir" },
        { lb:"Sidd Dir allergesch ___ eppes?", answer:"op", pt:"O senhor é alérgico a alguma coisa?", hint:"allergesch ..." },
        { lb:"Wann et net besser ___, kommt nach eng Kéier zeréck.", answer:"gëtt", pt:"Se não melhorar, volte aqui.", hint:"ginn, verbo no fim" },
        { lb:"Huelt wann ech gelift am Wartesall ___.", answer:"Plaz", pt:"Sente-se na sala de espera, por favor.", hint:"lugar" },
        { lb:"Ech schreiwen Iech bis Freideg ___.", answer:"krank", pt:"Vou lhe dar atestado até sexta.", hint:"doente" }] },
    { id:"b1-7", icon:"🎁", title:"Dativo e pronomes",
      goal:"Consigo usar o dativo depois de preposições e com verbos como hëllefen, gefalen e ginn, e trocar nomes por pronomes (him, hir, hinnen).",
      notes:`<p>O luxemburguês falado não usa genitivo; o <b>dativo</b> faz esse papel. Ele responde a "a quem?" / "para quem?" e aparece depois de certas preposições.</p>
<div class="table-wrap"><table><tr><th></th><th>masculino</th><th>feminino</th><th>neutro</th><th>plural</th></tr>
<tr><td>nominativo</td><td>de / den</td><td>d'</td><td>d'</td><td>d'</td></tr>
<tr><td><b>dativo</b></td><td><b>dem</b></td><td><b>der</b></td><td><b>dem</b></td><td><b>den</b></td></tr>
<tr><td>indefinido (dativo)</td><td>engem</td><td>enger</td><td>engem</td><td>—</td></tr>
<tr><td>meu (dativo)</td><td>mengem</td><td>menger</td><td>mengem</td><td>mengen</td></tr></table></div>
<p><b>Contrações:</b> mat dem → <b>mam</b>, bei dem → <b>beim</b>, vun dem → <b>vum</b>, an dem → <b>am</b>, op dem → <b>um</b>, zu dem → <b>zum</b>: <button class="say" data-say="Ech fuere mam Vëlo op d'Aarbecht.">Ech fuere mam Vëlo op d'Aarbecht.</button></p>
<p><b>Sempre com dativo:</b> mat, bei, vun, no, zu, aus, zënter. <b>Com dativo só se for "onde"</b> (e acusativo se for "para onde"): an, op, ënner, iwwer, virun, hannert, niewent. <i>Ech sinn <b>am</b> Büro</i> (onde) × <i>Ech ginn <b>an de</b> Büro</i> (para onde).</p>
<p><b>Verbos com dativo:</b> hëllefen, gefalen, gehéieren, schmaachen, passen: <button class="say" data-say="Den Auto gehéiert mengem Brudder.">Den Auto gehéiert mengem Brudder.</button></p>
<p><b>Pronomes:</b></p>
<div class="table-wrap"><table><tr><th>nominativo</th><th>acusativo</th><th>dativo</th></tr>
<tr><td>ech</td><td>mech</td><td>mir (mer)</td></tr><tr><td>du</td><td>dech</td><td>dir (der)</td></tr>
<tr><td>hien</td><td>hien</td><td>him</td></tr><tr><td>si (ela)</td><td>si</td><td>hir</td></tr>
<tr><td>mir</td><td>eis</td><td>eis</td></tr><tr><td>dir / Dir</td><td>iech / Iech</td><td>iech / Iech</td></tr>
<tr><td>si (eles)</td><td>si</td><td>hinnen</td></tr></table></div>
<p>Sem ênfase, <b>mir</b> e <b>dir</b> viram <b>mer</b> e <b>der</b>. <b>Ordem:</b> substantivo: dativo antes (<i>Ech ginn dem Kand e Buch</i>); pronome <i>et</i>: vem antes (<i>Ech ginn et him</i>).</p>
<p><b>De quem é?</b> No lugar do genitivo: <i>den Auto vu mengem Papp</i> ou, bem luxemburguês, <button class="say" data-say="Dat ass dem Papp säin Auto.">Dat ass dem Papp säin Auto.</button> ("ao pai o carro dele").</p>`,
      vocab:[["Ech schwätze mam Chef.","Vou falar com o chefe."],["Ech wunne bei mengen Elteren.","Moro com os meus pais."],["Ech hëllefen der Fra.","Eu ajudo a mulher."],["Kanns du mer hëllefen?","Você pode me ajudar?"],["Dat gefält mer.","Gosto disso."],["Ech ginn him d'Buch.","Eu dou o livro a ele."],["Ech ginn et him muer.","Eu dou isso a ele amanhã."],["Mir schreiwen hinnen e Bréif.","Nós escrevemos uma carta para eles."],["Kanns du et mer erklären?","Você pode me explicar isso?"],["Den Auto gehéiert mengem Brudder.","O carro é do meu irmão."],["Wiem gehéiert dës Tut?","De quem é esta sacola?"],["D'Schong passe mer net.","Os sapatos não me servem."],["D'Zopp schmaacht mer.","Estou gostando da sopa."],["Ech schenke menger Mamm Blummen.","Dou flores de presente para a minha mãe."],["Wéi geet et denger Mamm?","Como vai a sua mãe?"],["Ech hunn him d'Wourecht gesot.","Eu disse a verdade para ele."],["D'Buch läit um Dësch.","O livro está em cima da mesa."],["Ech sinn am Büro.","Estou no escritório."],["Ech ginn an de Büro.","Vou para o escritório."],["Dat ass den Auto vu mengem Papp.","Este é o carro do meu pai."],["Dat ass dem Papp säin Auto.","Este é o carro do pai."],["Gréiss hir vu mir!","Mande um abraço para ela!"],["him","a ele / para ele (dativo)"],["hir","a ela / para ela (dativo)"],["hinnen","a eles / para eles (dativo)"],["eis","a nós / nos"],["mat, bei, vun, no, zu, aus","preposições sempre com dativo"],["mam, beim, vum, am, um, zum","contrações com dem"],["gehéieren","pertencer, ser de (gehéiert)"],["schenken","dar de presente (geschenkt)"],["erklären","explicar (erkläert)"]],
      dialog:{ title:"Presente para o colega",
        lines:[["Lena","De Marc huet Freideg Gebuertsdag. Wat schenke mir him?","O Marc faz aniversário na sexta. O que a gente dá para ele?"],
          ["Isaac","Gutt Fro. Wat gefält him dann?","Boa pergunta. Do que ele gosta?"],
          ["Lena","Hie fiert vill mam Vëlo, an hie kacht gär.","Ele anda muito de bicicleta e gosta de cozinhar."],
          ["Isaac","Da kéinte mir him e Kachbuch ginn.","Então a gente poderia dar um livro de receitas para ele."],
          ["Lena","Dat ass eng gutt Iddi! Ech hunn him lescht Joer eng Fläsch Wäi geschenkt, dat huet him net sou gefall.","Boa ideia! No ano passado dei uma garrafa de vinho para ele, ele não gostou muito."],
          ["Isaac","Wéi wier et mat engem Kachbuch mat brasilianesche Rezepter? Ech kann him och e puer Tipps ginn.","Que tal um livro de receitas brasileiras? Eu também posso dar umas dicas para ele."],
          ["Lena","Perfekt! Mir kafen et zesummen. Kanns du et him Freideg ginn? Ech sinn am Congé.","Perfeito! A gente compra junto. Você pode entregar para ele na sexta? Estou de férias."],
          ["Isaac","Kee Problem. Ech ginn et him Freideg moies.","Sem problema. Eu entrego para ele na sexta de manhã."],
          ["Lena","Merci! Ech schécken der d'Suen.","Obrigada! Eu te mando o dinheiro."],
          ["Isaac","Wéi geet et iwwregens denger Mamm? Si war jo am Spidol.","Aliás, como vai a sua mãe? Ela estava no hospital, né?"],
          ["Lena","Merci der Nofro, et geet hir scho vill besser. Si ass zënter gëschter erëm doheem.","Obrigada por perguntar, ela já está bem melhor. Desde ontem está de volta em casa."],
          ["Isaac","Dat freet mech. Gréiss hir vu mir!","Que bom. Mande um abraço meu para ela!"]],
        questions:[{ q:"Quando é o aniversário do Marc?", options:["Na sexta","No sábado","Hoje"], answer:"Na sexta" },
          { q:"O que vão dar de presente?", options:["Um livro de receitas","Uma garrafa de vinho","Uma bicicleta"], answer:"Um livro de receitas" },
          { q:"Por que não vinho?", options:["Ele não gostou no ano passado","Ele não bebe álcool","É caro demais"], answer:"Ele não gostou no ano passado" },
          { q:"Como está a mãe da Lena?", options:["Bem melhor, já em casa","Ainda no hospital","De férias"], answer:"Bem melhor, já em casa" }] },
      drills:[{ lb:"Ech fuere ___ Vëlo op d'Aarbecht.", answer:"mam", pt:"Vou de bicicleta para o trabalho.", hint:"mat + dem" },
        { lb:"Ech hëllefen ___ Fra.", answer:"der", pt:"Eu ajudo a mulher.", hint:"dativo feminino" },
        { lb:"Den Auto gehéiert ___ Brudder.", answer:"mengem", pt:"O carro é do meu irmão.", hint:"mäi no dativo masculino" },
        { lb:"Ech schenke ___ Mamm Blummen.", answer:"menger", pt:"Dou flores de presente para a minha mãe.", hint:"meng no dativo feminino" },
        { lb:"D'Zopp schmaacht ___.", answer:"mer", accept:["mir"], pt:"Estou gostando da sopa.", hint:"dativo de ech" },
        { lb:"Mir schreiwen ___ e Bréif.", answer:"hinnen", pt:"Nós escrevemos uma carta para eles.", hint:"dativo de si (eles)" },
        { lb:"Ech ginn et ___ muer.", answer:"him", pt:"Eu dou isso a ele amanhã.", hint:"dativo de hien" },
        { lb:"D'Buch läit ___ Dësch.", answer:"um", pt:"O livro está em cima da mesa.", hint:"op + dem" },
        { lb:"Wéi geet et ___ Mamm?", answer:"denger", pt:"Como vai a sua mãe?", hint:"deng no dativo feminino" },
        { lb:"Dat ass den Auto ___ mengem Papp.", answer:"vu", accept:["vun"], pt:"Este é o carro do meu pai.", hint:"vun (regra do n antes de m)" },
        { lb:"___ gehéiert dës Tut?", answer:"Wiem", pt:"De quem é esta sacola?", hint:"dativo de wien" },
        { lb:"Ech ginn an ___ Büro.", answer:"de", accept:["den"], pt:"Vou para o escritório.", hint:"para onde: acusativo" }] },
    { id:"b1-8", icon:"🎨", title:"Adjetivos e comparação",
      goal:"Consigo descrever pessoas, coisas e lugares com o adjetivo na forma certa e comparar (mais, menos, tão... quanto, o mais...).",
      notes:`<p><b>Depois do verbo</b> o adjetivo não muda: <button class="say" data-say="D'Haus ass grouss.">D'Haus ass grouss.</button></p>
<p><b>Antes do substantivo</b> ele concorda. Nominativo e acusativo:</p>
<div class="table-wrap"><table><tr><th></th><th>masculino</th><th>feminino</th><th>neutro</th><th>plural</th></tr>
<tr><td>um / uma</td><td>e klengen Hond</td><td>eng kleng Kaz</td><td>e klengt Kand</td><td>kleng Kanner</td></tr>
<tr><td>o / a</td><td>de klengen Hond</td><td>déi kleng Kaz</td><td>dat klengt Kand</td><td>déi kleng Kanner</td></tr></table></div>
<p>Repare: antes de adjetivo o artigo <i>d'</i> vira <b>déi</b> (feminino e plural) ou <b>dat</b> (neutro): <i>déi nei Wunneng</i>, <i>dat neit Haus</i>.</p>
<p><b>No dativo:</b> masculino e neutro <b>-en</b>, feminino <b>-er</b>: <i>mam klengen Hond</i>, <i>mat der neier Kolleegin</i>.</p>
<p><b>A regra do n vale também para o adjetivo:</b> <button class="say" data-say="Si huet e schéine Balcon.">Si huet e schéine Balcon.</button> (<i>schéinen</i> perde o n antes de B), mas <i>e groussen Hond</i>. E alguns mudam: <b>gutt</b> → <i>e gudde Wäin</i>; <b>al</b> → <i>en ale Mann</i>, <i>en aalt Haus</i>.</p>
<p><b>Comparar:</b></p>
<ul><li>mais ... que: <b>méi ... wéi</b>: <button class="say" data-say="Den Zuch ass méi séier wéi de Bus.">Den Zuch ass méi séier wéi de Bus.</button></li>
<li>tão ... quanto: <b>sou ... wéi</b>: <i>Meng Wunneng ass sou grouss wéi deng.</i></li>
<li>o mais: <b>am ...sten</b>: <i>am deiersten</i>, <i>am gréissten</i> (grouss muda a vogal).</li></ul>
<div class="table-wrap"><table><tr><th>Irregulares</th><th>comparativo</th><th>superlativo</th></tr>
<tr><td>gutt (bom)</td><td>besser</td><td>am beschten</td></tr>
<tr><td>vill (muito)</td><td>méi</td><td>am meeschten</td></tr>
<tr><td>gär (de bom grado)</td><td>léiwer</td><td>am léifsten</td></tr></table></div>
<p><b>Cultura:</b> Luxemburgo tem cerca de 2.600 km², menor que o estado de Sergipe, mas é um dos países mais ricos do mundo e também um dos mais caros para morar. Frases como <i>D'Wunnengen an der Stad sinn am deiersten</i> você vai ouvir muito!</p>`,
      vocab:[["D'Haus ass grouss.","A casa é grande."],["e klengen Hond","um cachorro pequeno"],["eng kleng Kaz","uma gata pequena"],["e klengt Kand","uma criança pequena"],["en neien Auto","um carro novo"],["déi nei Wunneng","o apartamento novo"],["dat neit Haus","a casa nova"],["e gudde Wäin","um vinho bom"],["en ale Mann","um homem idoso"],["en aalt Haus","uma casa velha"],["e schéine Balcon","uma varanda bonita"],["mat der neier Kolleegin","com a colega nova"],["Lëtzebuerg ass méi kleng wéi Portugal.","Luxemburgo é menor que Portugal."],["Hien ass méi al wéi ech.","Ele é mais velho que eu."],["Den Zuch ass méi séier wéi de Bus.","O trem é mais rápido que o ônibus."],["Meng Wunneng ass sou grouss wéi deng.","Meu apartamento é tão grande quanto o seu."],["D'Wunnengen an der Stad sinn am deiersten.","Os apartamentos na capital são os mais caros."],["Dat ass dat bescht Restaurant an der Stad.","Este é o melhor restaurante da cidade."],["Dat ass am beschten.","Assim é melhor."],["Am léifste liesen ech.","O que eu mais gosto é de ler."],["Ech sichen eng méi grouss Wunneng.","Procuro um apartamento maior."],["Dat ass e groussen Ënnerscheed.","Isso é uma grande diferença."],["Ech hunn e méi bëllegen Auto kaaft.","Comprei um carro mais barato."],["Wéi eng Wunneng ass méi no un der Gare?","Qual apartamento fica mais perto da estação?"],["Dës Strooss ass vill méi roueg.","Esta rua é bem mais tranquila."],["am meeschten","o máximo, o mais"],["sou ... wéi","tão ... quanto"],["liicht","fácil / leve"],["schwéier","difícil / pesado"],["jonk","jovem"],["kuerz","curto"],["hell","claro, iluminado"]],
      dialog:{ title:"Escolhendo um apartamento",
        lines:[["Ana","Kuck, hei sinn zwou Wunnengen. Wéi eng gefält dir besser?","Olha, aqui tem dois apartamentos. Qual você prefere?"],
          ["Isaac","Déi éischt ass méi grouss, mee och vill méi deier.","O primeiro é maior, mas também bem mais caro."],
          ["Ana","Jo, si kascht zweedausend Euro am Mount. Déi zweet ass dräihonnert Euro méi bëlleg.","Sim, custa dois mil euros por mês. O segundo é trezentos euros mais barato."],
          ["Isaac","Dat ass e groussen Ënnerscheed. Wéi eng ass méi no un der Gare?","Isso é uma grande diferença. Qual fica mais perto da estação?"],
          ["Ana","Déi zweet. Si ass och méi roueg, well se net op enger grousser Strooss läit.","O segundo. Ele também é mais tranquilo, porque não fica numa rua grande."],
          ["Isaac","Dat ass mer wichteg. Wéi gesäit d'Kichen aus?","Isso é importante para mim. Como é a cozinha?"],
          ["Ana","Si huet eng nei Kichen an e schéine Balcon.","Ele tem uma cozinha nova e uma varanda bonita."],
          ["Isaac","An d'Zëmmer? Ech brauch der dräi.","E os quartos? Eu preciso de três."],
          ["Ana","Déi éischt huet dräi Zëmmer, déi zweet huet der nëmmen zwee, mee si si méi hell.","O primeiro tem três quartos, o segundo só tem dois, mas são mais claros."],
          ["Isaac","Hmm. Zwee Zëmmer sinn e bësse kleng fir eis. Mee déi zweet Wunneng ass méi bëlleg a méi roueg.","Hum. Dois quartos é pouco para nós. Mas o segundo apartamento é mais barato e mais tranquilo."],
          ["Ana","Ech mengen, datt déi zweet am beschten ass. Ruff séier un, déi bescht Wunnenge gi séier fort!","Acho que o segundo é o melhor. Liga logo, os melhores apartamentos saem rápido!"],
          ["Isaac","Du hues Recht. Ech ruffen direkt un.","Você tem razão. Vou ligar agora mesmo."]],
        questions:[{ q:"Qual apartamento é mais caro?", options:["O primeiro","O segundo","Custam o mesmo"], answer:"O primeiro" },
          { q:"Qual é a diferença de preço?", options:["Trezentos euros","Duzentos euros","Mil euros"], answer:"Trezentos euros" },
          { q:"Por que o segundo é mais tranquilo?", options:["Não fica numa rua grande","Fica no último andar","Fica fora da cidade"], answer:"Não fica numa rua grande" },
          { q:"Quantos quartos tem o segundo apartamento?", options:["Dois","Três","Um"], answer:"Dois" }] },
      drills:[{ lb:"Ech hunn en ___ Auto.", answer:"neien", pt:"Tenho um carro novo.", hint:"nei, masculino" },
        { lb:"Si huet e ___ Balcon.", answer:"schéine", accept:["schéinen"], pt:"Ela tem uma varanda bonita.", hint:"schéin, masculino + regra do n" },
        { lb:"Dat ass en ___ Haus.", answer:"aalt", pt:"Essa é uma casa velha.", hint:"al, neutro" },
        { lb:"Mir sichen ___ nei Wunneng.", answer:"déi", accept:["eng"], pt:"Estamos procurando o apartamento novo.", hint:"artigo feminino antes de adjetivo" },
        { lb:"Den Zuch ass méi séier ___ de Bus.", answer:"wéi", pt:"O trem é mais rápido que o ônibus.", hint:"que" },
        { lb:"Meng Wunneng ass ___ grouss wéi deng.", answer:"sou", accept:["esou"], pt:"Meu apartamento é tão grande quanto o seu.", hint:"tão" },
        { lb:"Dëse Wäin ass gutt, mee deen do ass ___.", answer:"besser", pt:"Este vinho é bom, mas aquele é melhor.", hint:"comparativo de gutt" },
        { lb:"D'Wunnengen an der Stad sinn am ___.", answer:"deiersten", pt:"Os apartamentos na capital são os mais caros.", hint:"superlativo de deier" },
        { lb:"Am ___ liesen ech.", answer:"léifste", accept:["léifsten"], pt:"O que eu mais gosto é de ler.", hint:"superlativo de gär" },
        { lb:"Ech schwätze mat der ___ Kolleegin.", answer:"neier", pt:"Falo com a colega nova.", hint:"nei, dativo feminino" },
        { lb:"Dat ass dat ___ Restaurant an der Stad.", answer:"bescht", pt:"Este é o melhor restaurante da cidade.", hint:"superlativo de gutt, neutro" }] },
    { id:"b1-9", icon:"💛", title:"Sentimentos",
      goal:"Consigo dizer como me sinto e por quê, falar de saudade, estresse e alegria, e consolar ou animar alguém.",
      notes:`<p>A maioria dos sentimentos usa <b>sinn</b> + adjetivo: <button class="say" data-say="Ech si frou.">Ech si frou.</button> / <i>Ech sinn enttäuscht.</i> Outros usam <b>hunn</b> + substantivo: <i>Ech hunn Angscht</i> (medo), <i>Ech hu keng Loscht</i> (não estou a fim), <i>Ech hunn d'Flemm</i> (estou desanimado).</p>
<p><b>Verbos reflexivos</b> (com mech, dech, sech, eis, iech, sech):</p>
<div class="table-wrap"><table><tr><th>Verbo</th><th>Exemplo</th></tr>
<tr><td>sech freeën <b>op</b> (esperar ansioso)</td><td>Ech freeë mech op de Weekend.</td></tr>
<tr><td>sech freeën <b>iwwer</b> (ficar contente com)</td><td>Mir freeën eis iwwer de Kaddo.</td></tr>
<tr><td>sech iergeren iwwer (irritar-se com)</td><td>Hien iergert sech iwwer de Stau.</td></tr>
<tr><td>sech berouegen (acalmar-se)</td><td>Beroueg dech!</td></tr>
<tr><td>sech Suerge maachen (preocupar-se)</td><td>Ech maache mer Suergen. (com <b>mer</b>, dativo)</td></tr></table></div>
<p><b>Saudade</b> não tem tradução exata, mas o verbo <b>vermëssen</b> ("sentir falta de") resolve: <button class="say" data-say="Ech vermësse meng Famill.">Ech vermësse meng Famill.</button></p>
<p><b>Dativo nos sentimentos:</b> <i>Mir ass langweileg</i> (estou entediado), <i>Dat mécht mech traureg</i> (isso me deixa triste).</p>
<p><b>Para animar alguém:</b> <button class="say" data-say="Maach der keng Suergen!">Maach der keng Suergen!</button> (não se preocupe!), <i>Ech sinn esou stolz op dech!</i> (tenho muito orgulho de você).</p>
<p><b>Cultura:</b> os luxemburgueses costumam ser mais reservados que os brasileiros no começo, mas quando a amizade acontece ela é fiel. E o inverno longo e cinzento pesa para muitos imigrantes: falar disso com amigos, sair de casa e manter a rotina ajuda muito.</p>`,
      vocab:[["traureg","triste"],["rosen","zangado, bravo"],["nervös","nervoso"],["glécklech","feliz"],["gestresst","estressado"],["enttäuscht","decepcionado"],["iwwerrascht","surpreso"],["stolz","orgulhoso"],["jalous","com ciúme, invejoso"],["eleng","sozinho"],["erliichtert","aliviado"],["Ech si frou.","Estou feliz."],["Hien ass traureg.","Ele está triste."],["Ech hunn Angscht virum Examen.","Estou com medo da prova."],["Ech freeë mech.","Fico contente."],["Ech freeë mech op de Weekend.","Estou ansioso pelo fim de semana."],["Mir freeën eis iwwer de Kaddo.","A gente está contente com o presente."],["Ech maache mer Suergen.","Estou preocupado."],["Maach der keng Suergen!","Não se preocupe!"],["Hien iergert sech iwwer de Stau.","Ele fica irritado com o engarrafamento."],["Beroueg dech!","Calma!"],["Ech vermësse meng Famill.","Sinto saudade da minha família."],["Ech hu keng Loscht.","Não estou a fim."],["Ech hunn d'Flemm.","Estou desanimado."],["Mir ass langweileg.","Estou entediado."],["Dat mécht mech traureg.","Isso me deixa triste."],["Ech sinn esou stolz op dech!","Tenho muito orgulho de você!"],["Wat ass lass mat dir?","O que está acontecendo com você?"],["Ech si gutt gelaunt.","Estou de bom humor."],["d'Gefill","o sentimento (pl. d'Gefiller)"],["d'Freed","a alegria"],["d'Suerg","a preocupação (pl. d'Suergen)"],["vermëssen","sentir falta de (vermësst)"],["kräischen","chorar (gekrasch)"],["laachen","rir (gelaacht)"]],
      dialog:{ title:"Saudade de casa",
        lines:[["Jeff","Moien Isaac! Wat ass lass mat dir? Du gesäis traureg aus.","Oi, Isaac! O que houve com você? Você está com cara de triste."],
          ["Isaac","Ech weess net. Ech vermësse meng Famill, an d'Wieder ass ëmmer sou gro.","Não sei. Sinto falta da minha família, e o tempo está sempre tão cinzento."],
          ["Jeff","Dat verstinn ech. Wéini hues du se fir d'lescht gesinn?","Eu entendo. Quando você os viu pela última vez?"],
          ["Isaac","Viru siwe Méint. Dat ass laang.","Há sete meses. É muito tempo."],
          ["Jeff","Flitts du net am Dezember heem?","Você não vai voar para casa em dezembro?"],
          ["Isaac","Jo, an ech freeë mech scho ganz drop! Mee bis dohin dauert et nach fënnef Wochen.","Vou, e já estou muito ansioso! Mas até lá ainda faltam cinco semanas."],
          ["Jeff","Dat geet séier eriwwer. An du bass net eleng hei: du hues eis!","Isso passa rápido. E você não está sozinho aqui: você tem a gente!"],
          ["Isaac","Dat ass léif. Ech si wierklech frou, datt ech esou gutt Frënn hei hunn.","Que gentil. Estou muito feliz de ter amigos tão bons aqui."],
          ["Jeff","Wat häls du dovun: Samschdes kache mir zesummen eppes Brasilianesches?","O que você acha: no sábado a gente cozinha junto alguma coisa brasileira?"],
          ["Isaac","Super Iddi! Ech maache Feijoada, dat ass typesch brasilianesch.","Ótima ideia! Eu faço feijoada, é típica do Brasil."],
          ["Jeff","Ech freeë mech drop. An ierger dech net iwwer d'Wieder, mir kënnen et jo net änneren!","Mal posso esperar. E não fique irritado com o tempo, a gente não pode mudá-lo mesmo!"],
          ["Isaac","Du hues Recht. Ech si scho vill besser gelaunt!","Você tem razão. Já estou de humor bem melhor!"]],
        questions:[{ q:"Por que o Isaac está triste?", options:["Saudade da família e tempo cinzento","Problemas no trabalho","Está doente"], answer:"Saudade da família e tempo cinzento" },
          { q:"Quando ele viu a família pela última vez?", options:["Há sete meses","Há cinco semanas","Há um ano"], answer:"Há sete meses" },
          { q:"Quando ele vai ao Brasil?", options:["Em dezembro","No verão","Não sabe ainda"], answer:"Em dezembro" },
          { q:"O que eles vão fazer no sábado?", options:["Cozinhar juntos","Ir ao cinema","Viajar"], answer:"Cozinhar juntos" }] },
      drills:[{ lb:"Ech freeë ___ op de Weekend.", answer:"mech", pt:"Estou ansioso pelo fim de semana.", hint:"reflexivo de ech" },
        { lb:"Mir freeën ___ iwwer de Kaddo.", answer:"eis", pt:"A gente está contente com o presente.", hint:"reflexivo de mir" },
        { lb:"Ech maache ___ Suergen.", answer:"mer", accept:["mir"], pt:"Estou preocupado.", hint:"dativo de ech" },
        { lb:"Ech ___ meng Famill.", answer:"vermësse", accept:["vermëssen"], pt:"Sinto saudade da minha família.", hint:"vermëssen (regra do n antes de m)" },
        { lb:"Ech sinn esou stolz ___ dech!", answer:"op", pt:"Tenho muito orgulho de você!", hint:"stolz ..." },
        { lb:"Hien iergert ___ iwwer de Stau.", answer:"sech", pt:"Ele fica irritado com o engarrafamento.", hint:"reflexivo de hien" },
        { lb:"Ech hu keng ___.", answer:"Loscht", pt:"Não estou a fim.", hint:"vontade" },
        { lb:"Dat mécht ___ traureg.", answer:"mech", pt:"Isso me deixa triste.", hint:"acusativo de ech" },
        { lb:"Beroueg ___!", answer:"dech", pt:"Calma!", hint:"reflexivo de du" },
        { lb:"Ech hunn Angscht ___ Examen.", answer:"virum", pt:"Estou com medo da prova.", hint:"virun + dem" },
        { lb:"___ ass langweileg.", answer:"Mir", pt:"Estou entediado.", hint:"dativo de ech" }] },
    { id:"b1-10", icon:"⏳", title:"Pretérito (Imperfekt)",
      goal:"Consigo contar o que aconteceu e como era antigamente, usando war, hat, gouf e os modais no passado, junto com o Perfekt.",
      notes:`<p>Na fala o passado normal é o <b>Perfekt</b> (<i>Ech hunn ... gemaach</i>). Mas alguns verbos muito frequentes preferem o <b>Imperfekt</b>, uma forma só, como o pretérito do português:</p>
<div class="table-wrap"><table><tr><th></th><th>sinn</th><th>hunn</th><th>kënnen</th><th>wëllen</th></tr>
<tr><td>ech</td><td>war</td><td>hat</td><td>konnt</td><td>wollt</td></tr>
<tr><td>du</td><td>waars</td><td>has</td><td>konnts</td><td>wollts</td></tr>
<tr><td>hien / hatt / si</td><td>war</td><td>hat</td><td>konnt</td><td>wollt</td></tr>
<tr><td>mir / si (eles)</td><td>waren</td><td>haten</td><td>konnten</td><td>wollten</td></tr>
<tr><td>dir / Dir</td><td>waart</td><td>hat</td><td>konnt</td><td>wollt</td></tr></table></div>
<ul><li><b>ginn</b> (dar; <i>et gëtt</i> = há) → <b>et gouf</b> (havia)</li>
<li><b>mussen</b> → ech musst · <b>wëssen</b> → ech wousst · <b>sollen</b> → ech sollt · <b>dierfen</b> → ech duerft</li></ul>
<p><b>Os modais no passado</b> quase sempre vão no Imperfekt: <button class="say" data-say="Hie konnt net kommen.">Hie konnt net kommen.</button> / <button class="say" data-say="Ech musst laang waarden.">Ech musst laang waarden.</button></p>
<p><b>Mistura normal:</b> numa história, o luxemburguês mistura os dois: <i>Gëschter <b>war</b> ech midd, dofir <b>hunn</b> ech net gekacht.</i></p>
<p><b>Para reconhecer:</b> em histórias, notícias e livros aparecem outros Imperfekt: <b>koum</b> (kommen), <b>goung</b> (goen), <b>sot</b> (soen), <b>stoung</b> (stoen). Você não precisa usá-los, mas vai ouvi-los.</p>
<p><b>wéi + Imperfekt</b> = "quando" no passado: <button class="say" data-say="Wéi ech kleng war, hat ech en Hond.">Wéi ech kleng war, hat ech en Hond.</button></p>
<p><b>Cultura:</b> há 70 anos Luxemburgo era um país bem mais simples. A riqueza veio primeiro das minas de ferro e da siderurgia no sul (região da <i>Minette</i>), que atraíram imigrantes italianos e, depois, muitos portugueses. Hoje cerca de 1 em cada 7 moradores tem nacionalidade portuguesa: por isso você ouve português no supermercado!</p>`,
      vocab:[["Wou waars du gëschter?","Onde você estava ontem?"],["Ech war gëschter Owend am Kino.","Ontem à noite eu estava no cinema."],["Mir haten e schéine Weekend.","Tivemos um fim de semana bonito."],["Hat Dir eng gutt Rees?","O senhor fez uma boa viagem?"],["Ech hat keng Zäit.","Eu não tinha tempo."],["Hie konnt net kommen.","Ele não pôde vir."],["Mir konnten net schlofen.","A gente não conseguia dormir."],["Ech wousst dat net.","Eu não sabia disso."],["Et gouf vill Leit.","Havia muita gente."],["Ech wollt just Moie soen.","Eu só queria dizer olá."],["Ech wollt Iech nach eppes froen.","Eu queria lhe perguntar mais uma coisa."],["Ech musst laang waarden.","Tive que esperar muito."],["Ech sollt dech vum Marc gréissen.","O Marc pediu para te mandar um abraço."],["Als Kand duerft ech net vill Fernseh kucken.","Quando criança eu não podia ver muita televisão."],["Wéi ech kleng war, hat ech en Hond.","Quando eu era pequeno, tinha um cachorro."],["Fréier war alles anescht.","Antigamente tudo era diferente."],["Hie koum ze spéit.","Ele chegou atrasado."],["Si goung heem.","Ela foi para casa."],["Hie sot näischt.","Ele não disse nada."],["Do stoung e Mann virun der Dier.","Havia um homem parado na frente da porta."],["war","era / estava (sinn: ech war, du waars)"],["hat","tinha (hunn: ech hat, du has)"],["gouf","havia / dava (ginn)"],["konnt","podia, conseguia (kënnen)"],["musst","tinha que (mussen)"],["wousst","sabia (wëssen)"],["fréier","antigamente"],["deemools","naquela época"],["als Kand","quando criança"],["d'Geschicht","a história (pl. d'Geschichten)"]],
      dialog:{ title:"Como era antigamente",
        lines:[["Isaac","Här Schmit, Dir wunnt schonn ëmmer hei, oder?","Senhor Schmit, o senhor sempre morou aqui, não é?"],
          ["Här Schmit","Jo, ech sinn an dësem Haus gebuer.","Sim, nasci nesta casa."],
          ["Isaac","Wéi war d'Liewen deemools?","Como era a vida naquela época?"],
          ["Här Schmit","Et war ganz anescht. Mir haten net vill Suen, an et gouf nach keng Autobunn.","Era bem diferente. A gente não tinha muito dinheiro, e ainda não existia rodovia."],
          ["Här Schmit","Mäi Papp war Mineur am Süden. Hien huet ganz schwéier geschafft.","Meu pai era mineiro no sul. Ele trabalhou muito pesado."],
          ["Isaac","Konnt Dir als Kand an d'Schoul goen?","O senhor podia ir à escola quando criança?"],
          ["Här Schmit","Jo, mee nom Mëttegiesse musst ech meeschtens an der Bäckerei vu mengem Monni hëllefen.","Sim, mas depois do almoço eu geralmente tinha que ajudar na padaria do meu tio."],
          ["Isaac","Konnt Dir deemools scho Franséisch an Däitsch?","O senhor já sabia francês e alemão naquela época?"],
          ["Här Schmit","Däitsch hu mir an der Schoul geléiert. Spéider koume vill Portugisen op Lëtzebuerg, an ech hunn e bësse Portugisesch geléiert!","Alemão a gente aprendeu na escola. Mais tarde vieram muitos portugueses para Luxemburgo, e eu aprendi um pouco de português!"],
          ["Isaac","Wierklech? Wat kënnt Dir nach soen?","Sério? O que o senhor ainda sabe dizer?"],
          ["Här Schmit","„Bom dia“ an „obrigado“! Méi konnt ech ni.","\"Bom dia\" e \"obrigado\"! Mais do que isso eu nunca soube."],
          ["Isaac","Haha, dat ass scho vill! Ech wollt Iech nach eppes froen: Wéi war de Wanter fréier?","Haha, já é muito! Eu queria lhe perguntar mais uma coisa: como era o inverno antigamente?"],
          ["Här Schmit","Vill méi kal! Et gouf all Joer vill Schnéi, an d'Kanner konnten all Dag dobausse spillen.","Muito mais frio! Todo ano tinha muita neve, e as crianças podiam brincar lá fora todo dia."],
          ["Isaac","Dat kléngt schéin. Merci fir d'Geschicht, Här Schmit!","Parece bonito. Obrigado pela história, senhor Schmit!"]],
        questions:[{ q:"Qual era a profissão do pai do senhor Schmit?", options:["Mineiro","Padeiro","Professor"], answer:"Mineiro" },
          { q:"Onde ele ajudava depois do almoço?", options:["Na padaria do tio","Na mina","Na fazenda"], answer:"Na padaria do tio" },
          { q:"Que palavras em português ele sabe?", options:["Bom dia e obrigado","Olá e tchau","Sim e não"], answer:"Bom dia e obrigado" },
          { q:"Como era o inverno antigamente?", options:["Mais frio, com muita neve","Mais quente","Igual ao de hoje"], answer:"Mais frio, com muita neve" }] },
      drills:[{ lb:"Wou ___ du gëschter?", answer:"waars", pt:"Onde você estava ontem?", hint:"sinn, Imperfekt, du" },
        { lb:"Mir ___ e schéine Weekend.", answer:"haten", pt:"Tivemos um fim de semana bonito.", hint:"hunn, Imperfekt, mir" },
        { lb:"Hie ___ net kommen.", answer:"konnt", pt:"Ele não pôde vir.", hint:"kënnen, Imperfekt" },
        { lb:"Ech ___ dat net.", answer:"wousst", accept:["wosst"], pt:"Eu não sabia disso.", hint:"wëssen, Imperfekt" },
        { lb:"Et ___ vill Leit.", answer:"gouf", pt:"Havia muita gente.", hint:"et gëtt no passado" },
        { lb:"Ech ___ just Moie soen.", answer:"wollt", pt:"Eu só queria dizer olá.", hint:"wëllen, Imperfekt" },
        { lb:"Ech ___ laang waarden.", answer:"musst", pt:"Tive que esperar muito.", hint:"mussen, Imperfekt" },
        { lb:"Wéi ech kleng ___, hat ech en Hond.", answer:"war", pt:"Quando eu era pequeno, tinha um cachorro.", hint:"sinn, Imperfekt, verbo no fim" },
        { lb:"Mir ___ net schlofen.", answer:"konnten", pt:"A gente não conseguia dormir.", hint:"kënnen, Imperfekt, mir" },
        { lb:"___ Dir eng gutt Rees?", answer:"Hat", pt:"O senhor fez uma boa viagem?", hint:"hunn, Imperfekt, Dir" },
        { lb:"Hie ___ ze spéit.", answer:"koum", pt:"Ele chegou atrasado.", hint:"kommen, Imperfekt" },
        { lb:"Als Kand ___ ech net vill Fernseh kucken.", answer:"duerft", pt:"Quando criança eu não podia ver muita televisão.", hint:"dierfen, Imperfekt" }] }
  ]}
);
