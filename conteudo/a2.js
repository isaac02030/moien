/* Conteúdo do nível A2 do Moien. Formato: ver conteudo/FORMATO.md */
(window.MOIEN_CURSO = window.MOIEN_CURSO || []).push(
{ level:"A2", name:"Básico", color:"#14b8a6", desc:"Rotina, cidade, casa, passado, compras, verbos modais e separáveis, corpo e transporte.", units:[
    { id:"a2-1", icon:"🗓️", title:"Dias e horas",
      notes:`<p>Os dias da semana são substantivos e começam com maiúscula. "Na segunda" = <b>e Méindeg</b>. Horas: <b>um</b> + hora: <button class="say" data-say="um dräi Auer">um dräi Auer</button> (às três horas).</p>
<p>A meia hora conta para a hora seguinte, como no alemão: <button class="say" data-say="hallwer véier">hallwer véier</button> = 3h30.</p>`,
      vocab:[["Méindeg","segunda-feira"],["Dënschdeg","terça-feira"],["Mëttwoch","quarta-feira"],["Donneschdeg","quinta-feira"],["Freideg","sexta-feira"],["Samschdeg","sábado"],["Sonndeg","domingo"],["haut","hoje"],["muer","amanhã"],["gëschter","ontem"],["Wéi vill Auer ass et?","Que horas são?"],["Et ass dräi Auer.","São três horas."]]},
    { id:"a2-2", icon:"🏙️", title:"Na cidade",
      notes:`<p>Direção (para onde?) usa acusativo: <b>an d'Stad</b>, <b>op d'Gare</b>. Lugar (onde?) usa dativo: <b>an der Stad</b>, <b>op der Gare</b>.</p>
<p>Fato útil: o transporte público em Luxemburgo é gratuito em todo o país desde 2020.</p>`,
      vocab:[["d'Gare","a estação de trem"],["de Bus","o ônibus"],["d'Strooss","a rua"],["lénks","à esquerda"],["riets","à direita"],["riichtaus","em frente"],["d'Apdikt","a farmácia"],["d'Spidol","o hospital"],["d'Geschäft","a loja"],["Wou ass d'Gare?","Onde fica a estação?"],["Den Tram fiert an d'Stad.","O bonde vai para o centro."]]},
    { id:"a2-3", icon:"🏠", title:"Casa",
      notes:`<p>Nos substantivos compostos, o gênero é sempre o da última palavra: <b>de Schlof</b> + <b>d'Zëmmer</b> = <b>d'Schlofzëmmer</b> (o quarto).</p>
<p>Aprenda cada substantivo junto com o artigo, porque o plural e o gênero variam muito.</p>`,
      vocab:[["d'Haus","a casa"],["d'Wunneng","o apartamento"],["d'Kichen","a cozinha"],["d'Schlofzëmmer","o quarto"],["d'Buedzëmmer","o banheiro"],["den Dësch","a mesa"],["de Stull","a cadeira"],["d'Fënster","a janela"],["d'Dier","a porta"],["Ech sichen eng Wunneng.","Procuro um apartamento."]]},
    { id:"a2-4", icon:"⏪", title:"Passado (Perfekt)",
      notes:`<p>No passado falado usa-se <b>hunn</b> ou <b>sinn</b> + particípio <b>no fim</b> da frase: <button class="say" data-say="Ech hunn eng Pizza giess.">Ech hunn eng Pizza giess.</button></p>
<p><b>sinn</b> acompanha verbos de movimento ou mudança de estado: goen → <b>gaang</b>, kommen → <b>komm</b>, bleiwen → <b>bliwwen</b>.</p>
<p>Regra do N: <b>Ech hu gutt geschlof</b> (o "n" cai antes de "g"), mas <b>Ech hunn eng Pizza</b> (vogal: o "n" fica).</p>`,
      vocab:[["Ech hunn eng Pizza giess.","Eu comi uma pizza."],["Ech hu gutt geschlof.","Eu dormi bem."],["Ech hu vill geschafft.","Eu trabalhei muito."],["Mir sinn an d'Stad gaang.","Nós fomos ao centro."],["Hien ass doheem bliwwen.","Ele ficou em casa."],["Hues du gutt geschlof?","Você dormiu bem?"],["Ech hunn d'Buch gelies.","Eu li o livro."]]},
    { id:"a2-5", icon:"🛒", title:"Compras",
      notes:`<p>O verbo modal <b>kënnen</b> (poder) manda o outro verbo para o fim no infinitivo: <button class="say" data-say="Kann ech mat Kaart bezuelen?">Kann ech mat Kaart bezuelen?</button></p>
<div class="table-wrap"><table><tr><th>ech</th><th>du</th><th>hien/hatt</th><th>mir</th><th>dir</th><th>si</th></tr><tr><td>kann</td><td>kanns</td><td>kann</td><td>kënnen</td><td>kënnt</td><td>kënnen</td></tr></table></div>`,
      vocab:[["Wéi vill kascht dat?","Quanto custa isso?"],["Dat ass ze deier.","Isso é caro demais."],["bëlleg","barato"],["deier","caro"],["d'Täsch","a bolsa"],["Kann ech mat Kaart bezuelen?","Posso pagar com cartão?"],["Ech kucken nëmmen.","Só estou olhando."]]},
    { id:"a2-6", icon:"📖", title:"Leitura: meu dia",
      notes:`<p>Leia o texto, ouça cada frase e tente contar a sua rotina do mesmo jeito.</p>
<ul><li><button class="say" data-say="Ech stinn all Moien um sechs Auer op.">Ech stinn all Moien um sechs Auer op.</button> (Eu me levanto toda manhã às seis horas.)</li>
<li><button class="say" data-say="Ech huelen de Bus an d'Stad.">Ech huelen de Bus an d'Stad.</button> (Pego o ônibus para o centro.)</li>
<li><button class="say" data-say="Moies drénken ech e Kaffi.">Moies drénken ech e Kaffi.</button> (De manhã eu tomo um café.)</li>
<li><button class="say" data-say="Owes kachen ech mat menger Famill.">Owes kachen ech mat menger Famill.</button> (À noite cozinho com a minha família.)</li>
<li><button class="say" data-say="Gëschter sinn ech an de Supermarché gaangen.">Gëschter sinn ech an de Supermarché gaangen.</button> (Ontem fui ao supermercado.)</li></ul>
<p>Note a inversão: quando <b>Moies</b> ou <b>Owes</b> abre a frase, o verbo vem logo depois e o sujeito vai para a 3ª posição.</p>`,
      vocab:[["Ech stinn all Moien um sechs Auer op.","Eu me levanto toda manhã às seis horas."],["Ech huelen de Bus an d'Stad.","Pego o ônibus para o centro."],["Moies drénken ech e Kaffi.","De manhã eu tomo um café."],["Owes kachen ech mat menger Famill.","À noite cozinho com a minha família."],["Gëschter sinn ech an de Supermarché gaangen.","Ontem fui ao supermercado."]]},
    { id:"a2-7", icon:"💪", title:"Verbos modais",
      notes:`<p>Os verbos modais ficam na 2ª posição e mandam o outro verbo, no infinitivo, para o fim da frase: <button class="say" data-say="Ech kann haut net kommen.">Ech kann haut net kommen.</button></p>
<ul><li><b>kënnen</b> (poder, saber): ech kann, du kanns, hie kann</li>
<li><b>wëllen</b> (querer): ech wëll, du wëlls, hie wëll</li>
<li><b>mussen</b> (ter de): ech muss, du muss, hie muss</li>
<li><b>dierfen</b> (ter permissão): ech däerf, du däerfs, hien däerf</li>
<li><b>sollen</b> (dever): ech soll, du solls, hie soll</li></ul>`,
      vocab:[["Ech kann haut net kommen.","Não posso vir hoje."],["Ech muss muer schaffen.","Tenho que trabalhar amanhã."],["Wëlls du mat an de Kino goen?","Você quer ir ao cinema comigo?"],["Hei däerf een net fëmmen.","Aqui não se pode fumar."],["Du solls méi Waasser drénken.","Você deve beber mais água."],["Kanns du Lëtzebuergesch schwätzen?","Você sabe falar luxemburguês?"]]},
    { id:"a2-8", icon:"✂️", title:"Verbos separáveis",
      notes:`<p>Muitos verbos têm um prefixo que se separa e vai para o fim da frase: <b>opstoen</b> → <i>ech stinn ... op</i>, <b>ufänken</b> → <i>et fänkt ... un</i>, <b>uruffen</b> → <i>ech ruffen dech ... un</i>.</p>
<p>No Perfekt o prefixo volta a se juntar ao particípio: <button class="say" data-say="Ech sinn um sechs Auer opgestan.">Ech sinn um sechs Auer opgestan.</button></p>`,
      vocab:[["De Cours fänkt um néng Auer un.","A aula começa às nove horas."],["Ech ruffen dech muer un.","Eu te ligo amanhã."],["Maach d'Fënster op, wann ech gelift.","Abra a janela, por favor."],["Maach d'Dier zou!","Feche a porta!"],["Ech sinn um sechs Auer opgestan.","Levantei-me às seis horas."],["Wéini kënns du heem?","Quando você volta para casa?"]]},
    { id:"a2-9", icon:"🫀", title:"O corpo",
      notes:`<p>Para dizer que algo dói: <b>... deet wéi</b>. <button class="say" data-say="Mäi Kapp deet wéi.">Mäi Kapp deet wéi.</button> Repare na regra do n: <i>mäin</i> vira <b>mäi</b> antes de K.</p>
<p>Também se usa a palavra composta com <b>-wéi</b>: <i>Kappwéi</i> (dor de cabeça), <i>Bauchwéi</i> (dor de barriga).</p>`,
      vocab:[["de Kapp","a cabeça"],["d'Hand","a mão"],["de Fouss","o pé"],["d'Aen","os olhos"],["d'Nues","o nariz"],["de Mond","a boca"],["de Bauch","a barriga"],["de Réck","as costas"],["Mäi Kapp deet wéi.","Minha cabeça dói."],["Ech hu Bauchwéi.","Estou com dor de barriga."]]},
    { id:"a2-10", icon:"🚆", title:"Transporte",
      notes:`<p>Desde 2020 o transporte público em ônibus, trem e bonde é gratuito em todo o Luxemburgo, exceto a primeira classe do trem.</p>
<p>Para dizer como você vai, use <b>mam</b> (mat dem): <button class="say" data-say="Ech fuere mam Zuch op Esch.">Ech fuere mam Zuch op Esch.</button></p>`,
      vocab:[["den Zuch","o trem"],["de Bus","o ônibus"],["den Tram","o bonde"],["d'Gare","a estação de trem"],["de Vëlo","a bicicleta"],["Ech fuere mam Zuch op Esch.","Vou de trem para Esch."],["Wéini fiert den nächsten Zuch?","Quando sai o próximo trem?"],["Wou hält de Bus?","Onde o ônibus para?"],["Den ëffentlechen Transport ass gratis.","O transporte público é gratuito."]]}
  ]}
);
