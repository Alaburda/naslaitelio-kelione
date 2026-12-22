/* Bendrakeleiviai. nuo/iki – kada dienoraštis liudija juos buvus kartu. */
window.ZMONES = [
{ v:'Mikalojus Kristupas Radvila', k:'Lietuvos didysis maršalka, 33 metų', nuo:'1582-09-26', iki:'1584-07-02', pab:'namie', d:'Keliavo su piligrimo drabužiais ir savo vardą atskleisdavo tik prireikus.', r:1 },
{ v:'Andrius Skorulskis', k:'lietuvis', nuo:'1583-04-16', iki:'1584-04-03', pab:'Venecija', d:'Šventojo Kapo riteris. Per plėšikų užpuolimą batuose nuslėpė žiedą ir dvi auksines monetas.' },
{ v:'Jurgis Kosas', k:'prūsas, iždininkas', nuo:'1583-04-16', iki:'1584-04-03', pab:'Venecija', d:'Šventojo Kapo riteris. Saugojo kelionės pinigus, tad nuo plėšikų nukentėjo labiausiai.' },
{ v:'Jeremijas Giermekas', k:'lietuvis, virėjas', nuo:'1583-04-16', iki:'1584-04-03', pab:'Venecija', d:'Jeruzalėje kadžiui mėgino apsimesti vienuoliu, o paprašytas prisiekti tylėdamas pakėlė ranką į dangų.' },
{ v:'Petras Bylina', k:'lenkas', nuo:'1583-04-16', iki:'1584-03-02', pab:'Korfu', d:'Šventojo Kapo riteris. Iš Korfu išplaukė su daiktais ir žvėrimis; Veneciją pasiekė dešimčia dienų vėliau nei Radvila.' },
{ v:'Baronas Abraomas Dona', k:'silezietis', nuo:'1583-06-25', iki:'1584-03-27', pab:'Italija', d:'Šventojo Kapo riteris. Iš Kairo nukeliavo prie Sinajaus kalno ir vėl prisijungė Aleksandrijoje.' },
{ v:'Mykolas Konarskis', k:'prūsas', nuo:'1583-04-16', iki:'1583-07-30', pab:'Tripolis', d:'Šventojo Kapo riteris. Iš Tripolio parplukdė daiktus ir Venecijoje laukė likusių.' },
{ v:'Leonardas Pacifikas ir bendrabrolis', k:'jėzuitai', nuo:'1583-05-27', iki:'1583-07-30', pab:'Tripolis', d:'Kunigas ir jo bendrakeleivis iš Kipro lydėjo Radvilą Šventojoje Žemėje.' },
{ v:'Hanusas Scholtzas', k:'chirurgas iš Vroclavo', nuo:'1583-04-16', iki:'1583-09-01', pab:'mirė Kaire', d:'Vienintelis Radvilos palydos narys, miręs nuo ligos.', x:1 },
{ v:'Janyčaras Achmetas', k:'mokėjo slaviškai', nuo:'1583-07-30', iki:'1583-10-09', pab:'Aleksandrija', d:'Pasamdytas Tripolyje kelionei po Egiptą.' },
{ v:'Kunigas Simonas Albimontanas', k:'lenkas', nuo:'1583-10-09', iki:'1584-03-02', pab:'Korfu', d:'Per audrą regėjo du juodus vaiduoklius ir nežinojo, kad triume – dvi mumijos.' },
{ v:'Aleksandras Cesarini', k:'italas', nuo:'1584-03-02', iki:'1584-03-19', pab:'plėšikų užeiga', d:'Maldavo banditų pasigailėti, kol Radvila jo nesudraudė.' }
];
/* 645 dienos, suskirstytos be persidengimų. g: j – Jeruzalė ir Šv. Žemė, s – ilgi sustojimai, k – kelias */
window.DIENOS = [
{ n:'Per Europą į Veneciją', d:73, g:'k' },{ n:'Venecijoje laukiant laivo', d:129, g:'s' },{ n:'Jūra iki Tripolio', d:53, g:'k' },
{ n:'Per Libaną, Siriją ir Galilėją', d:17, g:'k' },{ n:'Jeruzalė ir apylinkės', d:14, g:'j' },{ n:'Jafa ir Tripolis', d:21, g:'k' },
{ n:'Jūra į Egiptą', d:9, g:'k' },{ n:'Egiptas', d:62, g:'k' },{ n:'Audros iki Kretos', d:14, g:'k' },{ n:'Kretoje laukiant pavasario', d:110, g:'s' },
{ n:'Jonijos salos ir Adrijos jūra', d:26, g:'k' },{ n:'Per Italiją', d:27, g:'k' },{ n:'Venecijoje gydantis', d:32, g:'s' },{ n:'Namo per Alpes ir Vieną', d:58, g:'k' }
];
/* Savi ir samdyta apsauga. zv – žvėrys ir mumijos [ženklas, kiek piešti, užrašas], sa – Radvila ir dienoraštyje minimi bendrakeleiviai (bent tiek), sg – sargai, zd – tik pažadėti, p – 1925 m. leidimo puslapiai, s – grupės išsiskyrimas, nz – kiti nežinomi, u – užrašas vietoj skaičių */
window.APSAUGA = [
{ k:'Iš Nesvyžiaus į Veneciją', d:'1582 m. rugsėjis–gruodis', sa:1, nz:1, u:'Radvila ir neįvardyti tarnai.', t:'Bendrakeleivių Radvila nevardija. Mini tik tarnus, kuriuos iš Veronos pasiuntė į Veneciją pirma savęs.', p:'5' },
{ k:'Per Libaną į Damaską', d:'1583 m. birželis', sa:9, sg:4, t:'Du raiti ir du pėsti janyčarai.', p:'15' },
{ k:'Iš Damasko į Jeruzalę', d:'1583 m. birželis', sa:9, sg:11, t:'Būrio vadas, penki raiti ir penki pėsti janyčarai.', p:'20' },
{ k:'Prie Negyvosios jūros', d:'1583 m. liepa', sa:10, sg:4, zd:15, t:'Trys janyčarai ir vedlys arabas. Jis žadėjo atsivesti dar penkiolika lankininkų.', p:'56' },
{ k:'Iš Jeruzalės į Jafą', d:'1583 m. liepa', sa:10, sg:2, t:'Vienas janyčaras iš Jeruzalės, antras prisidėjo Ramloje.', p:'71–75' },
{ k:'Laivu iš Jafos į Tripolį', d:'1583 m. liepa', sa:10, zv:[['antis',1,'gyva „antis“']], t:'Žalsvai mėlynas paukštis ilgomis kojomis – italo vyskupo dovana.', p:'76' },
{ k:'Jūra į Egiptą', d:'1583 m. rugpjūtis', sa:7, sg:2, t:'Achmetas ir dar vienas janyčaras. Laive iš viso buvo apie 40 žmonių.', p:'82' },
{ k:'Nilu prie Sakaros', d:'1583 m. rugsėjis', sa:6, sg:5, t:'Trys janyčarai ir du arabai nakties sargybai. Barkoje – devyni ilgi šautuvai.', p:'110' },
{ k:'Iš Aleksandrijos į Kretą', d:'1583 m. spalis', sa:7, zv:[['leopardas',2,'2 leopardai'],['ozys',3,'3 kalnų ožiai'],['civeta',1,'civeta'],['mangusta',2,'2 mangustos'],['bezdzione',13,'keliolika beždžionių'],['papuga',2,'papūgos'],['mumija',2,'2 mumijos']], t:'Mumijos gulėjo šešiose dėžėse, septintojoje – stabukai. Turkų muitininkams vertėjas pasakė, kad ten vėžlių kiautai ir kriauklės.', p:'124, 131' },
{ k:'Atskirai: iš Korfu į Veneciją', s:'atsaka', d:'1584 m. kovas', sa:2, zv:[['leopardas',2,'2 leopardai'],['ozys',1,'kalnų ožys'],['civeta',1,'civeta'],['mangusta',2,'2 mangustos'],['bezdzione',6,'išlikusios beždžionės'],['papuga',2,'papūgos']], t:'Bylina ir kunigas Simonas plaukė su žvėrimis ir daiktais, o Radvila pasuko į Italiją.', p:'124, 133, 147' },
{ k:'Per Italiją iki apiplėšimo', s:'salia', d:'1584 m. kovas', sa:7, sg:0, t:'Apsaugos nebuvo, tik penki ilgi šautuvai. Čia juos ir apiplėšė.', p:'151–152' },
{ k:'Po apiplėšimo: iš Peskaros', s:'salia', d:'1584 m. kovo 21 d.', sa:7, sg:2, t:'Pranciškus, aštuonerius metus buvęs banditu, ir kunigas, kurio du broliai buvo banditai.', p:'155' },
{ k:'Iš Džulianovos už Tronto upės', s:'salia', d:'1584 m. kovo 22 d.', sa:7, sg:5, t:'Išjojo su penkiais banditų pažįstamais. Palydovą davė ir vieno banditų vado motina.', p:'155–156' },
{ k:'Venecijoje vėl kartu', s:'susitinka', d:'1584 m. balandis', sa:6, u:'Radvila, Skorulskis, Kosas, Giermekas, Konarskis ir Bylina.', t:'Radvila atvyko balandžio 3 d. Konarskis jau laukė su daiktais iš Tripolio, o Bylina atplaukė po dešimties dienų. Paskutinis kalnų ožys nugaišo jau čia.', p:'39, 124, 159' },
{ k:'Iš Venecijos į Nesvyžių', d:'1584 m. gegužė–liepa', sa:1, nz:1, u:'Radvila. Kas keliavo kartu, nežinoma.', t:'Kelionei per Alpes, Vieną ir Gardiną, trukusiai 58 dienas, dienoraštis skiria vos kelis sakinius ir bendrakeleivių nemini.', p:'159–160' }
];
