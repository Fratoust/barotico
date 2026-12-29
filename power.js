// Who holds power: seats in the lower house and the make-up of the government. France = pilot (14 Nov 2026).
// Neutral: colours show only the status (in government / outside), never party colours. Groups ordered left to right by the card's position.
var POWER = {};
POWER.france={
 asOf:"2026-11-14",
 chamber:{
  name:L3("National Assembly","Assemblée nationale","Asamblea Nacional"),total:577,majority:289,
  src:"https://www2.assemblee-nationale.fr/instances/liste/groupes_politiques/effectif",
  // [label, seats, party card id or null, "gov"|"out"|"vac"]
  groups:[
   [L3("LFI-NFP","LFI-NFP","LFI-NFP"),70,"lfi","out"],
   [L3("GDR (incl. PCF)","GDR (dont PCF)","GDR (incl. PCF)"),17,"pcf","out"],
   [L3("Ecologists (EcoS)","Écologistes (EcoS)","Ecologistas (EcoS)"),38,"ecologistes","out"],
   [L3("Socialists (SOC)","Socialistes (SOC)","Socialistas (SOC)"),68,"ps","out"],
   [L3("LIOT","LIOT","LIOT"),24,null,"out"],
   [L3("Les Démocrates (MoDem)","Les Démocrates (MoDem)","Les Démocrates (MoDem)"),37,"ensemble","gov"],
   [L3("EPR (Renaissance)","EPR (Renaissance)","EPR (Renaissance)"),90,"ensemble","gov"],
   [L3("Horizons","Horizons","Horizons"),35,"ensemble","gov"],
   [L3("Droite républicaine (LR)","Droite républicaine (LR)","Droite républicaine (LR)"),46,"lr","out"],
   [L3("RN","RN","RN"),121,"rn","out"],
   [L3("UDR (Ciotti, allied with RN)","UDR (Ciotti, allié du RN)","UDR (Ciotti, aliado del RN)"),17,null,"out"],
   [L3("Non-attached","Non-inscrits","No adscritos"),11,null,"out"],
   [L3("Vacant","Vacants","Vacantes"),3,null,"vac"]
  ]
 },
 cabinet:{
  name:L3("Lecornu II government (since October 2025)","Gouvernement Lecornu II (depuis octobre 2025)","Gobierno Lecornu II (desde octubre de 2025)"),total:34,
  src:"https://www.publicsenat.fr/actualites/politique/lecornu-ii-decouvrez-la-composition-du-nouveau-gouvernement",
  // [label, members, party card id or null, "gov"|"out"]
  parts:[
   [L3("Renaissance","Renaissance","Renaissance"),11,"ensemble","gov"],
   [L3("MoDem","MoDem","MoDem"),3,"ensemble","gov"],
   [L3("Horizons","Horizons","Horizons"),3,"ensemble","gov"],
   [L3("LR members, without their party's approval","Membres LR, sans l'accord de leur parti","Miembros de LR, sin el acuerdo de su partido"),6,"lr","out"],
   [L3("UDI","UDI","UDI"),1,null,"out"],
   [L3("Former PS, now LIOT group","Ex-PS, groupe LIOT","Ex-PS, grupo LIOT"),1,null,"out"],
   [L3("Civil society","Société civile","Sociedad civil"),8,null,"out"],
   [L3("No party label given","Sans étiquette indiquée","Sin etiqueta indicada"),1,null,"out"]
  ]
 },
 head:L3("President: Emmanuel Macron (Renaissance). Prime Minister: Sébastien Lecornu (Renaissance).","Président : Emmanuel Macron (Renaissance). Premier ministre : Sébastien Lecornu (Renaissance).","Presidente: Emmanuel Macron (Renaissance). Primer ministro: Sébastien Lecornu (Renaissance)."),
 notes:[
  L3("Les Républicains did not officially take part: the party's president had barred members from joining, and the party said the six who did would be excluded.","Les Républicains n'ont pas participé officiellement : le président du parti avait interdit à ses membres d'entrer au gouvernement, et le parti a annoncé l'exclusion des six qui l'ont fait.","Los Republicanos no participaron oficialmente: el presidente del partido había prohibido a sus miembros entrar en el gobierno, y el partido anunció la expulsión de los seis que lo hicieron."),
  L3("The Assembly page gives no date for its figures; it was consulted on 14 November 2026.","La page de l'Assemblée ne date pas ses chiffres ; elle a été consultée le 14 novembre 2026.","La página de la Asamblea no fecha sus cifras; se consultó el 14 de noviembre de 2026.")
 ]
};
POWER.belgique={
 asOf:"2026-11-14",
 chamber:{
  name:L3("Chamber of Representatives","Chambre des représentants","Cámara de Representantes"),total:150,majority:76,
  src:"https://www.lachambre.be/FLWB/Pdf/56/0001/56K0001009.pdf",
  groups:[
   [L3("PVDA-PTB","PVDA-PTB","PVDA-PTB"),15,"ptb","out"],
   [L3("PS","PS","PS"),16,"ps","out"],
   [L3("Ecolo-Groen","Ecolo-Groen","Ecolo-Groen"),9,["ecolo","groen"],"out"],
   [L3("Vooruit","Vooruit","Vooruit"),13,"vooruit","gov"],
   [L3("Les Engagés","Les Engagés","Les Engagés"),14,"engages","gov"],
   [L3("cd&v","cd&v","cd&v"),11,"cdv","gov"],
   [L3("DéFI","DéFI","DéFI"),1,null,"out"],
   [L3("Anders (ex-Open Vld)","Anders (ex-Open Vld)","Anders (ex-Open Vld)"),8,"anders","out"],
   [L3("N-VA","N-VA","N-VA"),24,"nva","gov"],
   [L3("MR","MR","MR"),19,"mr","gov"],
   [L3("Vlaams Belang","Vlaams Belang","Vlaams Belang"),20,"vb","out"]
  ]
 },
 cabinet:{
  name:L3("De Wever government (since 3 February 2025)","Gouvernement De Wever (depuis le 3 février 2025)","Gobierno De Wever (desde el 3 de febrero de 2025)"),total:15,
  src:"https://www.belgium.be/en/about_belgium/government/federal_authorities/federal_government/composition_government",
  parts:[
   [L3("N-VA (incl. the Prime Minister)","N-VA (dont le Premier ministre)","N-VA (incl. el primer ministro)"),4,"nva","gov"],
   [L3("MR","MR","MR"),4,"mr","gov"],
   [L3("Les Engagés","Les Engagés","Les Engagés"),3,"engages","gov"],
   [L3("Vooruit","Vooruit","Vooruit"),2,"vooruit","gov"],
   [L3("cd&v","cd&v","cd&v"),2,"cdv","gov"]
  ]
 },
 head:L3("Head of State: King Philippe. Prime Minister: Bart De Wever (N-VA), at the head of the “Arizona” coalition of five parties, Flemish and French-speaking.","Chef de l'État : le roi Philippe. Premier ministre : Bart De Wever (N-VA), à la tête de la coalition « Arizona » de cinq partis, flamands et francophones.","Jefe del Estado: el rey Felipe. Primer ministro: Bart De Wever (N-VA), al frente de la coalición «Arizona» de cinco partidos, flamencos y francófonos."),
 notes:[
  L3("Seats: official list of members of the Chamber of 29 May 2026. Ecolo and Groen sit in one group. The single DéFI member is not in a recognised group (at least five members are needed); its place in the chart is indicative.","Sièges : liste officielle des membres de la Chambre du 29 mai 2026. Ecolo et Groen forment un seul groupe. L'unique élu DéFI n'appartient à aucun groupe reconnu (il faut au moins cinq membres) ; sa place dans le schéma est indicative.","Escaños: lista oficial de miembros de la Cámara del 29 de mayo de 2026. Ecolo y Groen forman un solo grupo. El único electo de DéFI no pertenece a ningún grupo reconocido (hacen falta al menos cinco miembros); su lugar en el gráfico es indicativo."),
  L3("Government: composition at its swearing-in on 3 February 2025, Prime Minister and 14 ministers.","Gouvernement : composition à sa prestation de serment le 3 février 2025, Premier ministre et 14 ministres.","Gobierno: composición en su juramento el 3 de febrero de 2025, primer ministro y 14 ministros.")
 ]
};
POWER.espagne={
 asOf:"2026-12-29",
 chamber:{
  name:L3("Congress of Deputies (elected 29 November 2026, constituted on 23 December)","Congreso des députés (élu le 29 novembre 2026, constitué le 23 décembre)","Congreso de los Diputados (elegido el 29 de noviembre de 2026, constituido el 23 de diciembre)"),total:350,majority:176,
  src:"https://www.democrata.es/elecciones-generales-espana/nuevo-resultado-elecciones-29n-voto-cera/",
  groups:[
   [L3("EH Bildu","EH Bildu","EH Bildu"),7,"bildu","out"],
   [L3("Frente Amplio (incl. Sumar)","Frente Amplio (dont Sumar)","Frente Amplio (incl. Sumar)"),13,"sumar","gov"],
   [L3("ERC","ERC","ERC"),11,"erc","out"],
   [L3("PSOE","PSOE","PSOE"),117,"psoe","gov"],
   [L3("PNV","PNV","PNV"),3,"pnv","out"],
   [L3("Junts","Junts","Junts"),5,"junts","out"],
   [L3("PP (incl. 2 UPN-PP)","PP (dont 2 UPN-PP)","PP (incl. 2 de UPN-PP)"),134,"pp","out"],
   [L3("Vox","Vox","Vox"),52,"vox","out"],
   [L3("Other parties (Adelante Andalucía 4, BNG 2, Coalición Canaria 2)","Autres partis (Adelante Andalucía 4, BNG 2, Coalición Canaria 2)","Otros partidos (Adelante Andalucía 4, BNG 2, Coalición Canaria 2)"),8,null,"out"]
  ]
 },
 cabinet:{
  name:L3("Sánchez government, caretaker since the election of 29 November 2026","Gouvernement Sánchez, en fonctions depuis les élections du 29 novembre 2026","Gobierno de Sánchez, en funciones desde las elecciones del 29 de noviembre de 2026"),total:22,
  src:"https://www.lamoncloa.gob.es/gobierno/gobiernosporlegislaturas/paginas/xv_legislatura.aspx",
  parts:[
   [L3("PSOE share (incl. the head of government)","Part du PSOE (dont le président du gouvernement)","Cuota del PSOE (incl. el presidente del Gobierno)"),17,"psoe","gov"],
   [L3("Sumar share","Part de Sumar","Cuota de Sumar"),5,"sumar","gov"]
  ]
 },
 head:L3("Head of State: King Felipe VI. Caretaker head of government: Pedro Sánchez (PSOE), until his successor is invested.","Chef de l'État : le roi Felipe VI. Président du gouvernement en fonctions : Pedro Sánchez (PSOE), jusqu'à l'investiture de son successeur.","Jefe del Estado: el rey Felipe VI. Presidente del Gobierno en funciones: Pedro Sánchez (PSOE), hasta la investidura de su sucesor."),
 govNote:L3("The parties of the caretaker government, the PSOE and Sumar (now within Frente Amplio), hold 130 of the 350 seats in the Congreso elected on 29 November 2026. The PP (with UPN) and Vox hold 186 together, ten more than the absolute majority of 176. The government stays in office until the Congreso invests a new head of government.","Les partis du gouvernement en fonctions, le PSOE et Sumar (désormais au sein du Frente Amplio), ont 130 des 350 sièges du Congreso élu le 29 novembre 2026. Le PP (avec l'UPN) et Vox en ont 186 à eux deux, dix de plus que la majorité absolue de 176. Le gouvernement reste en fonctions jusqu'à ce que le Congreso investisse un nouveau président du gouvernement.","Los partidos del Gobierno en funciones, el PSOE y Sumar (ahora dentro del Frente Amplio), tienen 130 de los 350 escaños del Congreso elegido el 29 de noviembre de 2026. El PP (con UPN) y Vox suman 186, diez más que la mayoría absoluta de 176. El Gobierno sigue en funciones hasta que el Congreso invista a un nuevo presidente del Gobierno."),
 notes:[
  L3("Seats: result after the general count of 4 December, which added the votes of Spaniards abroad and moved one seat in A Coruña from the BNG to the PSOE (El Español, Catalan News); it remains subject to the official proclamation. Parliamentary groups are formed only after the Congreso meets on 23 December. The parties grouped under “Other parties” have no card; their place in the chart is indicative.","Sièges : résultat après le dépouillement général du 4 décembre, qui a ajouté le vote des Espagnols de l'étranger et fait passer un siège de la province d'A Coruña du BNG au PSOE (El Español, Catalan News) ; il reste soumis à la proclamation officielle. Les groupes parlementaires ne se forment qu'après la réunion du Congreso, le 23 décembre. Les partis regroupés sous « Autres partis » n'ont pas de fiche ; leur place dans le schéma est indicative.","Escaños: resultado tras el escrutinio general del 4 de diciembre, que añadió el voto de los españoles en el extranjero e hizo pasar un escaño de A Coruña del BNG al PSOE (El Español, Catalan News); sigue pendiente de la proclamación oficial. Los grupos parlamentarios solo se forman después de la reunión del Congreso, el 23 de diciembre. Los partidos agrupados en «Otros partidos» no tienen ficha; su lugar en el gráfico es indicativo."),
  L3("Government: La Moncloa list consulted on 8 December 2026, head of government, three deputy prime ministers and 18 ministers. The Transport ministry has had no minister since a resignation on 4 November 2026; Carlos Cuerpo handles its day-to-day business. La Moncloa gives no party labels: the split follows the 2023 coalition agreement, 17 ministries for the PSOE and 5 for Sumar (Maldita).","Gouvernement : liste de La Moncloa consultée le 8 décembre 2026, soit le président du gouvernement, trois vice-présidents et 18 ministres. Le ministère des Transports n'a plus de ministre depuis une démission le 4 novembre 2026 ; Carlos Cuerpo en expédie les affaires courantes. La Moncloa n'indique pas les partis : la répartition suit l'accord de coalition de 2023, 17 ministères pour le PSOE et 5 pour Sumar (Maldita).","Gobierno: lista de La Moncloa consultada el 8 de diciembre de 2026, con el presidente del Gobierno, tres vicepresidentes y 18 ministros. El Ministerio de Transportes no tiene ministro desde una dimisión el 4 de noviembre de 2026; Carlos Cuerpo despacha sus asuntos ordinarios. La Moncloa no indica partidos: el reparto sigue el acuerdo de coalición de 2023, 17 ministerios para el PSOE y 5 para Sumar (Maldita).")
 ]
};
// ---- batch (14 Nov 2026): Argentina, Brazil, South Africa, Morocco, Senegal. Seats from the country cards (sourced), remainder grouped as "other". "sup" = party card role "support".
POWER.argentina={asOf:"2026-11-14",presidential:1,
 chamber:{name:L3("Chamber of Deputies","Chambre des députés","Cámara de Diputados"),total:257,majority:129,
  src:"https://www.letrap.com.ar/politica/la-camara-diputados-que-viene-dos-interbloques-y-19-bancadas-pujaran-las-leyes-javier-milei-n5420609",
  groups:[[L3("FIT-U","FIT-U","FIT-U"),4,"fitu","out"],[L3("Unión por la Patria","Unión por la Patria","Unión por la Patria"),93,"uxp","out"],[L3("Provincias Unidas","Provincias Unidas","Provincias Unidas"),18,"pu","out"],[L3("UCR","UCR","UCR"),6,"ucr","out"],[L3("PRO","PRO","PRO"),12,"pro","sup"],[L3("La Libertad Avanza","La Libertad Avanza","La Libertad Avanza"),95,"lla","gov"],[L3("Other blocs","Autres blocs","Otros bloques"),29,null,"out"]]},
 notes:[L3("Seats as of December 2025, when the deputies elected in October 2025 took office. “Other blocs” groups the provincial and smaller blocs not on a card.","Sièges en décembre 2025, à l'entrée en fonction des députés élus en octobre 2025. « Autres blocs » regroupe les blocs provinciaux et plus petits sans fiche.","Escaños en diciembre de 2025, al asumir los diputados electos en octubre de 2025. «Otros bloques» agrupa los bloques provinciales y menores sin ficha.")]
};
POWER.brazil={asOf:"2026-11-14",presidential:1,
 chamber:{name:L3("Chamber of Deputies (elected October 2026, sits from February 2027)","Chambre des députés (élue en octobre 2026, siège à partir de février 2027)","Cámara de Diputados (elegida en octubre de 2026, en funciones desde febrero de 2027)"),total:513,majority:257,
  src:"https://www.congressoemfoco.com.br/noticia/122897/pl-elege-121-deputados-e-faz-a-maior-bancada-eleita-em-40-anos",
  groups:[[L3("PT","PT","PT"),70,"pt","gov"],[L3("PSB","PSB","PSB"),15,"psb","gov"],[L3("MDB","MDB","MDB"),36,"mdb","sup"],[L3("PSD","PSD","PSD"),43,"psd","sup"],[L3("Podemos","Podemos","Podemos"),27,"podemos","out"],[L3("União Brasil","União Brasil","União Brasil"),46,"uniao","out"],[L3("PP","PP","PP"),41,"pp","out"],[L3("Republicanos","Republicanos","Republicanos"),41,"republicanos","out"],[L3("PL","PL","PL"),121,"pl","out"],[L3("Other parties","Autres partis","Otros partidos"),73,null,"out"]]},
 notes:[L3("The chamber shown is the one elected on 4 October 2026, which takes office in February 2027; the outgoing chamber sits until then. “Other parties” groups the parties without a card, including the PT's federation partners PCdoB and PV.","La chambre affichée est celle élue le 4 octobre 2026, qui entre en fonction en février 2027 ; la chambre sortante siège jusque-là. « Autres partis » regroupe les partis sans fiche, dont les partenaires de fédération du PT, PCdoB et PV.","La cámara mostrada es la elegida el 4 de octubre de 2026, que asume en febrero de 2027; la saliente sesiona hasta entonces. «Otros partidos» agrupa los partidos sin ficha, entre ellos los socios de federación del PT, PCdoB y PV.")]
};
POWER.southafrica={asOf:"2026-11-14",
 chamber:{name:L3("National Assembly","Assemblée nationale","Asamblea Nacional"),total:400,majority:201,
  src:"https://pmg.org.za/blog/Election%20Results%20and%20Allocation%20of%20Seats%20in%20Parliament%20National%20Assembly%20and%20Provincial%20Legislatures%202024",
  groups:[[L3("EFF","EFF","EFF"),39,"eff","out"],[L3("MK","MK","MK"),58,"mk","out"],[L3("ANC","ANC","ANC"),159,"anc","gov"],[L3("IFP","IFP","IFP"),17,"ifp","gov"],[L3("Other GNU members","Autres membres du GNU","Otros miembros del GNU"),9,null,"gov"],[L3("ActionSA","ActionSA","ActionSA"),6,"actionsa","out"],[L3("PA","PA","PA"),9,"pa","gov"],[L3("DA","DA","DA"),87,"da","gov"],[L3("FF Plus","FF Plus","FF Plus"),6,"ffplus","gov"],[L3("Other parties","Autres partis","Otros partidos"),10,null,"out"]]},
 notes:[L3("Seats from the 2024 election. The Government of National Unity brings together ten parties with 287 seats; “Other GNU members” are the smaller partners without a card, and their place in the chart is indicative.","Sièges issus des élections de 2024. Le gouvernement d'unité nationale (GNU) réunit dix partis totalisant 287 sièges ; « Autres membres du GNU » désigne les petits partenaires sans fiche, dont la place dans le schéma est indicative.","Escaños de las elecciones de 2024. El Gobierno de Unidad Nacional (GNU) reúne a diez partidos con 287 escaños; «Otros miembros del GNU» son los socios pequeños sin ficha, y su lugar en el gráfico es indicativo.")]
};
POWER.morocco={asOf:"2026-11-14",
 chamber:{name:L3("House of Representatives","Chambre des représentants","Cámara de Representantes"),total:395,majority:198,
  src:"https://ecoactu.ma/elections-legislatives-2026-resultats-definitifs/",
  groups:[[L3("PPS","PPS","PPS"),19,"pps","gov"],[L3("USFP","USFP","USFP"),26,"usfp","gov"],[L3("PAM","PAM","PAM"),97,"pam","gov"],[L3("MP","MP","MP"),29,"mp","out"],[L3("Istiqlal","Istiqlal","Istiqlal"),65,"istiqlal","gov"],[L3("UC","UC","UC"),17,"uc","sup"],[L3("RNI","RNI","RNI"),66,"rni","out"],[L3("PJD","PJD","PJD"),54,"pjd","out"],[L3("Other parties","Autres partis","Otros partidos"),22,null,"out"]]},
 notes:[L3("Seats from the 23 September 2026 election. The four-party alliance (PAM, Istiqlal, USFP, PPS) was announced on 12 October; on 22 October the House approved its programme by 204 votes to 127.","Sièges issus des élections du 23 septembre 2026. L'alliance à quatre (PAM, Istiqlal, USFP, PPS) a été annoncée le 12 octobre ; le 22 octobre, la Chambre a approuvé son programme par 204 voix contre 127.","Escaños de las elecciones del 23 de septiembre de 2026. La alianza de cuatro (PAM, Istiqlal, USFP, PPS) se anunció el 12 de octubre; el 22 de octubre la Cámara aprobó su programa por 204 votos contra 127.")]
};
POWER.senegal={asOf:"2026-11-14",
 chamber:{name:L3("National Assembly","Assemblée nationale","Asamblea Nacional"),total:165,majority:83,
  src:"https://seneweb.com/fr/news/Politique/-lections-legislatives-le-point-sur-les-resultats-complets_n_456482.html",
  groups:[[L3("Pastef","Pastef","Pastef"),130,"pastef","out"],[L3("Sàmm Sa Kaddu","Sàmm Sa Kaddu","Sàmm Sa Kaddu"),3,"samm","out"],[L3("Jamm ak Njariñ","Jamm ak Njariñ","Jamm ak Njariñ"),7,"jamm","out"],[L3("Takku Wallu","Takku Wallu","Takku Wallu"),16,"takkuwallu","out"],[L3("Other lists","Autres listes","Otras listas"),9,null,"out"]]},
 govNote:L3("No party on our cards sits in the government of Prime Minister Lô: Pastef, which holds 130 of 165 seats, refused to take part after President Faye dismissed Ousmane Sonko in May 2026. The government therefore has no party majority of its own in the Assembly.","Aucun parti présent sur nos fiches ne siège au gouvernement du Premier ministre Lô : le Pastef, qui détient 130 sièges sur 165, a refusé d'y participer après le limogeage d'Ousmane Sonko par le président Faye en mai 2026. Le gouvernement n'a donc pas de majorité partisane propre à l'Assemblée.","Ningún partido de nuestras fichas forma parte del gobierno del primer ministro Lô: el Pastef, que tiene 130 de 165 escaños, se negó a participar tras la destitución de Ousmane Sonko por el presidente Faye en mayo de 2026. El gobierno no tiene, por tanto, una mayoría partidista propia en la Asamblea."),
 notes:[L3("Seats from the early legislative election of 17 November 2024.","Sièges issus des législatives anticipées du 17 novembre 2024.","Escaños de las legislativas anticipadas del 17 de noviembre de 2024.")]
};
POWER.singapore={asOf:"2026-11-15",
 chamber:{name:L3("Parliament (15th Parliament)","Parlement (15e législature)","Parlamento (15.ª legislatura)"),total:108,majority:55,
  src:"https://www.parliament.gov.sg/about-us/structure/members-of-parliament",
  groups:[
   [L3("Workers’ Party (elected MPs)","Workers’ Party (députés élus)","Workers’ Party (diputados electos)"),10,"wp","out"],
   [L3("Workers’ Party (Non-Constituency MPs)","Workers’ Party (députés hors circonscription, NCMP)","Workers’ Party (diputados sin circunscripción, NCMP)"),2,"wp","out"],
   [L3("Nominated MPs (non-partisan)","Députés nommés (sans étiquette)","Diputados nombrados (sin partido)"),9,null,"out"],
   [L3("PAP","PAP","PAP"),86,"pap","gov"],
   [L3("Vacant elected seat (Marine Parade-Braddell Heights GRC)","Siège élu vacant (GRC de Marine Parade-Braddell Heights)","Escaño electo vacante (GRC de Marine Parade-Braddell Heights)"),1,null,"vac"]
  ]},
 head:L3("Prime Minister: Lawrence Wong (PAP), also Minister for Finance.","Premier ministre : Lawrence Wong (PAP), également ministre des Finances.","Primer ministro: Lawrence Wong (PAP), también ministro de Finanzas."),
 notes:[
  L3("Parliament’s page, consulted on 15 November 2026, lists 107 MPs: 96 elected, 2 Non-Constituency MPs and 9 Nominated MPs. The PAP won 87 of the 97 elected seats on 3 May 2025; one seat of Marine Parade-Braddell Heights GRC has been vacant since 20 July 2026, and the remaining MPs of the GRC serve the ward (PMO).","La page du Parlement, consultée le 15 novembre 2026, compte 107 députés : 96 élus, 2 députés hors circonscription et 9 députés nommés. Le PAP a remporté 87 des 97 sièges élus le 3 mai 2025 ; un siège du GRC de Marine Parade-Braddell Heights est vacant depuis le 20 juillet 2026, et les autres députés du GRC s’occupent du quartier (services du Premier ministre).","La página del Parlamento, consultada el 15 de noviembre de 2026, recoge 107 diputados: 96 electos, 2 diputados sin circunscripción y 9 diputados nombrados. El PAP ganó 87 de los 97 escaños electos el 3 de mayo de 2025; un escaño del GRC de Marine Parade-Braddell Heights está vacante desde el 20 de julio de 2026, y los demás diputados del GRC atienden el barrio (Oficina del Primer Ministro)."),
  L3("The majority line is drawn on all 108 seats for illustration. Nominated MPs are non-partisan, so their place in the middle of the chart is indicative. The Progress Singapore Party (4.88% in 2025), Red Dot United (3.96%) and the Singapore Democratic Party (3.72%) won no seat.","La barre de majorité est tracée sur les 108 sièges, à titre indicatif. Les députés nommés n’ont pas d’étiquette : leur place au centre du schéma est indicative. Le Progress Singapore Party (4,88 % en 2025), Red Dot United (3,96 %) et le Singapore Democratic Party (3,72 %) n’ont obtenu aucun siège.","La línea de mayoría se traza sobre los 108 escaños, a título indicativo. Los diputados nombrados no tienen partido: su lugar en el centro del gráfico es indicativo. El Progress Singapore Party (4,88 % en 2025), Red Dot United (3,96 %) y el Singapore Democratic Party (3,72 %) no obtuvieron ningún escaño.")
 ]
};
POWER.indonesia={asOf:"2026-11-15",presidential:1,
 chamber:{name:L3("House of Representatives (DPR)","Chambre des représentants (DPR)","Cámara de Representantes (DPR)"),total:580,majority:291,
  src:"https://infopublik.id/kategori/nasional-politik-hukum/864012/kpu-tetapkan-delapan-parpol-yang-peroleh-kursi-dpr-ri",
  groups:[[L3("PKS","PKS","PKS"),53,"pks","gov"],[L3("PKB","PKB","PKB"),68,"pkb","gov"],[L3("PAN","PAN","PAN"),48,"pan","gov"],[L3("PDI-P","PDI-P","PDI-P"),110,"pdip","out"],[L3("Gerindra","Gerindra","Gerindra"),86,"gerindra","gov"],[L3("Golkar","Golkar","Golkar"),102,"golkar","gov"],[L3("Demokrat","Demokrat","Demokrat"),44,"demokrat","gov"],[L3("NasDem","NasDem","NasDem"),69,"nasdem","out"]]},
 head:L3("President: Prabowo Subianto (Gerindra). Vice-President: Gibran Rakabuming Raka.","Président : Prabowo Subianto (Gerindra). Vice-président : Gibran Rakabuming Raka.","Presidente: Prabowo Subianto (Gerindra). Vicepresidente: Gibran Rakabuming Raka."),
 notes:[
  L3("Seats as set by the KPU on 25 August 2024 for 2024-2029 (official government portal Infopublik), consulted on 15 November 2026. Groups are ordered by the cards' left-right position (V-Party economic scale), which places most Indonesian parties close together.","Sièges fixés par la KPU le 25 août 2024 pour 2024-2029 (portail officiel Infopublik), consultés le 15 novembre 2026. Les groupes sont classés selon la position gauche-droite des fiches (échelle économique V-Party), qui place la plupart des partis indonésiens près les uns des autres.","Escaños fijados por la KPU el 25 de agosto de 2024 para 2024-2029 (portal oficial Infopublik), consultados el 15 de noviembre de 2026. Los grupos se ordenan según la posición izquierda-derecha de las fichas (escala económica V-Party), que sitúa a la mayoría de los partidos indonesios muy cerca unos de otros."),
  L3("NasDem has no ministers but declared its support for the government; PDI-P has no ministers and calls itself a balancing force. Both are shown as outside the government.","NasDem n'a pas de ministre mais a déclaré soutenir le gouvernement ; le PDI-P n'a pas de ministre et se dit force d'équilibre. Tous deux figurent hors du gouvernement.","NasDem no tiene ministros pero declaró su apoyo al gobierno; el PDI-P no tiene ministros y se define como fuerza de equilibrio. Ambos figuran fuera del gobierno."),
  L3("The cabinet started with 48 ministers and 56 deputy ministers (October 2024); no official breakdown by party was found, so the cabinet block is not shown.","Le gouvernement a démarré avec 48 ministres et 56 vice-ministres (octobre 2024) ; aucune répartition officielle par parti n'a été trouvée, le bloc gouvernement n'est donc pas affiché.","El gabinete empezó con 48 ministros y 56 viceministros (octubre de 2024); no se encontró un reparto oficial por partido, así que no se muestra el bloque del gabinete.")
 ]
};
POWER.vietnam={asOf:"2026-11-15",
 chamber:{name:L3("National Assembly (16th legislature, elected 15 March 2026)","Assemblée nationale (16e législature, élue le 15 mars 2026)","Asamblea Nacional (XVI legislatura, elegida el 15 de marzo de 2026)"),total:500,majority:251,
  src:"https://daibieunhandan.vn/infographic-286-500-dai-bieu-do-dia-phuong-gioi-thieu-trung-cu-quoc-hoi-khoa-xvi-10411107.html",
  // [label, seats, party card id or null, "gov"|"out"|"vac"]
  groups:[
   [L3("Communist Party members","Membres du Parti communiste","Militantes del Partido Comunista"),482,"cpv","gov"],
   [L3("Non-Party deputies","Députés non membres du Parti","Diputados no afiliados al Partido"),18,null,"out"]
  ]},
 cabinet:{
  name:L3("Lê Minh Hưng government (2026-2031 term, approved on 8 April 2026)","Gouvernement Lê Minh Hưng (mandat 2026-2031, approuvé le 8 avril 2026)","Gobierno de Lê Minh Hưng (mandato 2026-2031, aprobado el 8 de abril de 2026)"),total:23,
  src:"https://tapchitoaan.vn/infographics-danh-sach-thanh-vien-chinh-phu-nhiem-ky-2026-203115324.html",
  // [label, members, party card id or null, "gov"|"out"]
  parts:[
   [L3("Prime Minister","Premier ministre","Primer ministro"),1,null,"gov"],
   [L3("Deputy Prime Ministers (one is also Minister of Defence)","Vice-Premiers ministres (l'un est aussi ministre de la Défense)","Vice primeros ministros (uno es también ministro de Defensa)"),6,null,"gov"],
   [L3("Other ministers and heads of ministerial-level agencies","Autres ministres et chefs d'organismes de rang ministériel","Otros ministros y jefes de organismos de rango ministerial"),16,null,"gov"]
  ]
 },
 head:L3("General Secretary of the Communist Party and President of the State: Tô Lâm. Prime Minister: Lê Minh Hưng. Chair of the National Assembly: Trần Thanh Mẫn.","Secrétaire général du Parti communiste et président de l'État : Tô Lâm. Premier ministre : Lê Minh Hưng. Président de l'Assemblée nationale : Trần Thanh Mẫn.","Secretario general del Partido Comunista y presidente del Estado: Tô Lâm. Primer ministro: Lê Minh Hưng. Presidente de la Asamblea Nacional: Trần Thanh Mẫn."),
 notes:[
  L3("The National Election Council announced on 21 March 2026 that 18 of the 500 deputies elected (3.6%) are not Party members; the 482 Party members are derived from that figure. Deputies are not organised in party groups and the 18 non-Party deputies are not an opposition: all candidates went through Fatherland Front consultations.","Le Conseil électoral national a annoncé le 21 mars 2026 que 18 des 500 députés élus (3,6 %) ne sont pas membres du Parti ; les 482 membres du Parti en sont déduits. Les députés ne forment pas de groupes de partis et les 18 non-membres ne sont pas une opposition : tous les candidats sont passés par les consultations du Front de la patrie.","El Consejo Electoral Nacional anunció el 21 de marzo de 2026 que 18 de los 500 diputados elegidos (3,6 %) no son militantes del Partido; los 482 militantes se deducen de esa cifra. Los diputados no se organizan en grupos de partido y los 18 no afiliados no son una oposición: todos los candidatos pasaron por las consultas del Frente de la Patria."),
  L3("The official list of the Government (14 ministers and 3 heads of ministerial-level agencies, plus the Prime Minister and 6 Deputy Prime Ministers) does not give party membership, so no member is linked to a party card; 23 people hold the 24 posts.","La liste officielle du gouvernement (14 ministres et 3 chefs d'organismes de rang ministériel, plus le Premier ministre et 6 vice-Premiers ministres) n'indique pas l'appartenance au Parti : aucun membre n'est donc relié à une fiche de parti ; 23 personnes occupent les 24 postes.","La lista oficial del gobierno (14 ministros y 3 jefes de organismos de rango ministerial, más el primer ministro y 6 vice primeros ministros) no indica la afiliación al Partido, por lo que ningún miembro se vincula a una ficha de partido; 23 personas ocupan los 24 puestos."),
  L3("The source pages were consulted on 15 November 2026.","Les pages sources ont été consultées le 15 novembre 2026.","Las páginas de origen se consultaron el 15 de noviembre de 2026.")
 ]
};
// South Korea (15 Nov 2026). Seats: SBS after the 3 June 2026 by-elections, adjusted for Kweon Seong-dong's loss of seat (YTN, 16 July 2026). Presidential system.
POWER.southkorea={asOf:"2026-11-15",presidential:1,
 chamber:{
  name:L3("National Assembly","Assemblée nationale","Asamblea Nacional"),total:300,majority:151,
  src:"https://news.sbs.co.kr/news/endPage.do?news_id=N1008593957",
  groups:[
   [L3("Progressive Party","Parti progressiste","Partido Progresista"),4,null,"out"],
   [L3("Basic Income Party","Parti du revenu de base","Partido de la Renta Básica"),1,null,"out"],
   [L3("Social Democratic Party","Parti social-démocrate","Partido Socialdemócrata"),1,null,"out"],
   [L3("Rebuilding Korea Party","Parti de la reconstruction de la Corée","Partido de la Reconstrucción de Corea"),12,"rkp","out"],
   [L3("Democratic Party","Parti démocrate","Partido Democrático"),161,"dp","gov"],
   [L3("Independents (incl. the Speaker)","Indépendants (dont le président de l'Assemblée)","Independientes (incl. el presidente de la Asamblea)"),8,null,"out"],
   [L3("Reform Party","Parti de la réforme","Partido Reformista"),3,"reform","out"],
   [L3("People Power Party","Parti du pouvoir du peuple","Partido del Poder Popular"),109,"ppp","out"],
   [L3("Vacant","Vacant","Vacante"),1,null,"vac"]
  ]
 },
 head:L3("President: Lee Jae-myung (Democratic Party). Prime Minister: Han Seong-sook, confirmed by the National Assembly on 30 June 2026.","Président : Lee Jae-myung (Parti démocrate). Première ministre : Han Seong-sook, confirmée par l'Assemblée nationale le 30 juin 2026.","Presidente: Lee Jae-myung (Partido Democrático). Primera ministra: Han Seong-sook, confirmada por la Asamblea Nacional el 30 de junio de 2026."),
 notes:[
  L3("SBS gives the seats after the 3 June 2026 by-elections: Democratic Party 161, People Power Party 110, Rebuilding Korea Party 12, Progressive Party 4, Basic Income Party 1, Social Democratic Party 1. People Power Party MP Kweon Seong-dong lost his seat on 16 July 2026 (final conviction); it stays vacant until a by-election.","SBS donne les sièges après les partielles du 3 juin 2026 : Parti démocrate 161, Parti du pouvoir du peuple 110, Parti de la reconstruction de la Corée 12, Parti progressiste 4, Parti du revenu de base 1, Parti social-démocrate 1. Le député du Parti du pouvoir du peuple Kweon Seong-dong a perdu son siège le 16 juillet 2026 (condamnation définitive) ; il reste vacant jusqu'à une élection partielle.","SBS da los escaños tras las parciales del 3 de junio de 2026: Partido Democrático 161, Partido del Poder Popular 110, Partido de la Reconstrucción de Corea 12, Partido Progresista 4, Partido de la Renta Básica 1, Partido Socialdemócrata 1. El diputado del Partido del Poder Popular Kweon Seong-dong perdió su escaño el 16 de julio de 2026 (condena firme); sigue vacante hasta una elección parcial."),
  L3("The Reform Party's 3 seats come from the April 2024 result (1 constituency, 2 list seats, YTN); the 8 independents, including Speaker Cho Jeong-sik, are worked out from the 300 total: the National Assembly site could not be opened on 15 November 2026. Small parties without a card are placed by their usual position; their place in the chart is indicative.","Les 3 sièges du Parti de la réforme viennent du résultat d'avril 2024 (1 circonscription, 2 sièges de liste, YTN) ; les 8 indépendants, dont le président de l'Assemblée Cho Jeong-sik, sont déduits du total de 300 : le site de l'Assemblée nationale était inaccessible le 15 novembre 2026. Les petits partis sans fiche sont placés selon leur position habituelle ; leur place dans le schéma est indicative.","Los 3 escaños del Partido Reformista proceden del resultado de abril de 2024 (1 distrito, 2 escaños de lista, YTN); los 8 independientes, incluido el presidente de la Asamblea Cho Jeong-sik, se deducen del total de 300: el sitio de la Asamblea Nacional no pudo abrirse el 15 de noviembre de 2026. Los partidos pequeños sin ficha se sitúan según su posición habitual; su lugar en el gráfico es indicativo.")
 ]
};
POWER.thailand={asOf:"2026-11-15",
 chamber:{name:L3("House of Representatives","Chambre des représentants","Cámara de Representantes"),total:500,majority:251,
  src:"https://www.thaipbs.or.th/election69",
  groups:[
   [L3("People's Party","Parti du peuple","Partido del Pueblo"),120,"pp","out"],
   [L3("Pheu Thai","Pheu Thai","Pheu Thai"),74,"pt","gov"],
   [L3("Democrat Party","Parti démocrate","Partido Demócrata"),21,"dem","out"],
   [L3("Bhumjaithai","Bhumjaithai","Bhumjaithai"),191,"bjt","gov"],
   [L3("Kla Tham","Kla Tham","Kla Tham"),58,"klatham","out"],
   [L3("Setthakij","Setthakij","Setthakij"),3,"setthakij","gov"],
   [L3("Other coalition parties (incl. Palang Pracharath, Prachachat, United Thai Nation)","Autres partis de la coalition (dont Palang Pracharath, Prachachat, Ruam Thai Sang Chart)","Otros partidos de la coalición (incl. Palang Pracharath, Prachachat, Ruam Thai Sang Chart)"),24,null,"gov"],
   [L3("Other parties outside the coalition (incl. Thai Ruam Phalang)","Autres partis hors coalition (dont Thai Ruam Phalang)","Otros partidos fuera de la coalición (incl. Thai Ruam Phalang)"),8,null,"out"],
   [L3("Not certified (March 2026)","Non certifié (mars 2026)","No certificado (marzo de 2026)"),1,null,"vac"]
  ]},
 head:L3("Head of state: the King. Prime Minister: Anutin Charnvirakul (Bhumjaithai), also Minister of the Interior.","Chef de l'État : le roi. Premier ministre : Anutin Charnvirakul (Bhumjaithai), également ministre de l'Intérieur.","Jefe del Estado: el rey. Primer ministro: Anutin Charnvirakul (Bhumjaithai), también ministro del Interior."),
 notes:[
  L3("Seats from the 8 February 2026 election as published by Thai PBS after the Election Commission's certification (499 seats; one Suphan Buri seat was still under investigation in March 2026). Changes since then (by-elections, disqualifications) were not checked.","Sièges issus de l'élection du 8 février 2026 tels que publiés par Thai PBS après la certification de la Commission électorale (499 sièges ; un siège de Suphan Buri faisait encore l'objet d'une enquête en mars 2026). Les changements intervenus depuis (élections partielles, invalidations) n'ont pas été vérifiés.","Escaños de las elecciones del 8 de febrero de 2026 publicados por Thai PBS tras la certificación de la Comisión Electoral (499 escaños; un escaño de Suphan Buri seguía investigado en marzo de 2026). No se han comprobado los cambios posteriores (elecciones parciales, inhabilitaciones)."),
  L3("The coalition line-up was put at 292 votes in March 2026 (PPTV); the House elected Anutin by 293 votes on 19 March (Thairath). The 24 seats of the smaller coalition parties are an estimate from that total (Thairath lists 15 partner parties), and the cabinet of 35 named on 23 March 2026 (Thai PBS) was not broken down by party in the sources consulted.","La coalition était évaluée à 292 voix en mars 2026 (PPTV) ; la Chambre a élu Anutin par 293 voix le 19 mars (Thairath). Les 24 sièges des petits partis de la coalition sont une estimation tirée de ce total (Thairath cite 15 partis partenaires), et le gouvernement de 35 membres publié le 23 mars 2026 (Thai PBS) n'était pas ventilé par parti dans les sources consultées.","La coalición se cifraba en 292 votos en marzo de 2026 (PPTV); la Cámara eligió a Anutin por 293 votos el 19 de marzo (Thairath). Los 24 escaños de los partidos pequeños de la coalición son una estimación a partir de ese total (Thairath cita 15 partidos socios), y el gabinete de 35 miembros publicado el 23 de marzo de 2026 (Thai PBS) no aparecía desglosado por partido en las fuentes consultadas."),
  L3("Page consulted on 15 November 2026.","Page consultée le 15 novembre 2026.","Página consultada el 15 de noviembre de 2026.")
 ]
};
POWER.northkorea={asOf:"2026-11-15",
 chamber:{name:L3("Supreme People's Assembly (15th, elected 15 March 2026)","Assemblée populaire suprême (15e, élue le 15 mars 2026)","Asamblea Popular Suprema (XV, elegida el 15 de marzo de 2026)"),total:687,majority:344,
  src:"https://data.ipu.org/parliament/KP",
  groups:[[L3("All 687 deputies: Workers' Party and the two satellite parties (no breakdown by party published)","Les 687 députés : Parti du travail et les deux partis satellites (aucune répartition par parti publiée)","Los 687 diputados: Partido del Trabajo y los dos partidos satélite (no se publicó el reparto por partido)"),687,null,"gov"]]},
 govNote:L3("No count by party is published: each of the 687 deputies was elected as the single pre-approved candidate of a constituency (International IDEA), so the chart shows one block. Workers' Party General Secretary Kim Jong Un is President of State Affairs; Pak Thae Song is Premier.","Aucun décompte par parti n'est publié : chacun des 687 députés a été élu comme candidat unique préapprouvé d'une circonscription (International IDEA), d'où un seul bloc dans le schéma. Le secrétaire général du Parti du travail, Kim Jong-un, est président des Affaires d'État ; Pak Thae-song est Premier ministre.","No se publica ningún recuento por partido: cada uno de los 687 diputados fue elegido como candidato único preaprobado de una circunscripción (International IDEA), por eso el gráfico muestra un solo bloque. El secretario general del Partido del Trabajo, Kim Jong-un, es presidente de Asuntos de Estado; Pak Thae-song es primer ministro."),
 notes:[
  L3("Seat total from the Inter-Parliamentary Union (consulted 15 November 2026); 108 of the 687 deputies are women (International IDEA, March 2026). The Korean Social Democratic Party and the Chondoist Chongu Party both elect deputies (38 North), but their seat numbers are not published.","Nombre de sièges selon l'Union interparlementaire (consultée le 15 novembre 2026) ; 108 des 687 députés sont des femmes (International IDEA, mars 2026). Le Parti social-démocrate de Corée et le parti Chongu chondoïste élisent tous deux des députés (38 North), mais leur nombre de sièges n'est pas publié.","Total de escaños según la Unión Interparlamentaria (consultada el 15 de noviembre de 2026); 108 de los 687 diputados son mujeres (International IDEA, marzo de 2026). El Partido Socialdemócrata de Corea y el Partido Chongu Chondoísta eligen diputados (38 North), pero no se publica su número de escaños."),
  L3("No cabinet breakdown by party is published, so no government block is shown.","Aucune répartition du gouvernement par parti n'est publiée : aucun bloc gouvernement n'est affiché.","No se publica el reparto del gobierno por partido, así que no se muestra ningún bloque de gobierno.")
 ]
};
// Ireland (15 Nov 2026). Seats: official 2024 results (Oireachtas results volume) adjusted for the 22 May 2026 bye-elections. Parliamentary system.
POWER.ireland={asOf:"2026-11-15",
 chamber:{
  name:L3("Dáil Éireann (34th Dáil)","Dáil Éireann (34e Dáil)","Dáil Éireann (34.º Dáil)"),total:174,majority:88,
  src:"https://www.oireachtas.ie/en/members",
  // [label, seats, party card id or null, "gov"|"out"|"vac"|"sup"]
  groups:[
   [L3("People Before Profit–Solidarity","People Before Profit–Solidarity","People Before Profit–Solidarity"),3,null,"out"],
   [L3("Sinn Féin","Sinn Féin","Sinn Féin"),39,"sf","out"],
   [L3("Social Democrats","Social Democrats","Social Democrats"),12,"sd","out"],
   [L3("Green Party","Green Party","Green Party"),1,"greens","out"],
   [L3("Labour","Labour","Labour"),11,"lab","out"],
   [L3("Other independents (incl. Ceann Comhairle Verona Murphy and the two Healy-Raes)","Autres indépendants (dont la présidente du Dáil Verona Murphy et les deux Healy-Rae)","Otros independientes (incl. la presidenta del Dáil Verona Murphy y los dos Healy-Rae)"),8,null,"out"],
   [L3("100% Redress","100% Redress","100% Redress"),1,null,"out"],
   [L3("Fianna Fáil","Fianna Fáil","Fianna Fáil"),48,"ff","gov"],
   [L3("Fine Gael","Fine Gael","Fine Gael"),38,"fg","gov"],
   [L3("Independents backing the Government (Regional Independent Group)","Indépendants soutenant le gouvernement (Regional Independent Group)","Independientes que apoyan al Gobierno (Regional Independent Group)"),7,null,"sup"],
   [L3("Aontú","Aontú","Aontú"),2,"aontu","out"],
   [L3("Independent Ireland","Independent Ireland","Independent Ireland"),4,"ii","out"]
  ]
 },
 head:L3("President: Catherine Connolly (elected as an independent). Taoiseach: Micheál Martin (Fianna Fáil). Tánaiste and Minister for Finance: Simon Harris (Fine Gael), due to become Taoiseach in November 2027 under the coalition deal.","Présidente : Catherine Connolly (élue comme indépendante). Taoiseach : Micheál Martin (Fianna Fáil). Tánaiste et ministre des Finances : Simon Harris (Fine Gael), qui doit devenir Taoiseach en novembre 2027 selon l'accord de coalition.","Presidenta: Catherine Connolly (elegida como independiente). Taoiseach: Micheál Martin (Fianna Fáil). Tánaiste y ministro de Finanzas: Simon Harris (Fine Gael), que debe convertirse en Taoiseach en noviembre de 2027 según el pacto de coalición."),
 govNote:L3("The cabinet is made up of Fianna Fáil and Fine Gael ministers. Nine independent TDs backed the coalition in January 2025 and five of them became ministers of state, a junior rank outside the cabinet; Michael Healy-Rae resigned that post in April 2026, and he and Danny Healy-Rae voted against the Government in the confidence vote it won 92–78.","Le gouvernement est composé de ministres du Fianna Fáil et du Fine Gael. Neuf TD indépendants ont soutenu la coalition en janvier 2025 et cinq d'entre eux sont devenus ministres d'État, un rang subalterne hors du conseil des ministres ; Michael Healy-Rae a quitté ce poste en avril 2026, et lui et Danny Healy-Rae ont voté contre le gouvernement lors du vote de confiance que celui-ci a gagné par 92 voix contre 78.","El gabinete está formado por ministros de Fianna Fáil y Fine Gael. Nueve TD independientes apoyaron la coalición en enero de 2025 y cinco de ellos pasaron a ser ministros de Estado, un rango subalterno fuera del gabinete; Michael Healy-Rae dejó ese cargo en abril de 2026, y él y Danny Healy-Rae votaron contra el Gobierno en la votación de confianza que este ganó por 92 a 78."),
 notes:[
  L3("The Oireachtas members page (consulted on 15 November 2026) gives 174 TDs in 43 constituencies but no count by party. Party seats are the official November 2024 results (Oireachtas results volume: Sinn Féin 39, Labour 11, Social Democrats 11, Independent Ireland 4, People Before Profit–Solidarity 3, Aontú 2, Greens 1, 100% Redress 1, 16 non-party; Fianna Fáil and Fine Gael 86 between them, 48 and 38), adjusted for the 22 May 2026 bye-elections: Fine Gael's Seán Kyne took the Galway West seat left by independent Catherine Connolly on becoming President, and the Social Democrats' Daniel Ennis the Dublin Central seat left by Fine Gael's Paschal Donohoe (Electoral Commission, RTÉ). Changes of party whip since then were not checked one by one.","La page des membres de l'Oireachtas (consultée le 15 novembre 2026) indique 174 TD dans 43 circonscriptions, sans décompte par parti. Les sièges sont les résultats officiels de novembre 2024 (volume des résultats de l'Oireachtas : Sinn Féin 39, Labour 11, Social Democrats 11, Independent Ireland 4, People Before Profit–Solidarity 3, Aontú 2, Verts 1, 100% Redress 1, 16 sans parti ; Fianna Fáil et Fine Gael 86 à eux deux, 48 et 38), corrigés des partielles du 22 mai 2026 : Seán Kyne (Fine Gael) a pris le siège de Galway West laissé par l'indépendante Catherine Connolly devenue présidente, et Daniel Ennis (Social Democrats) celui de Dublin Central laissé par Paschal Donohoe (Fine Gael) (Commission électorale, RTÉ). Les changements d'affiliation depuis n'ont pas été vérifiés un par un.","La página de miembros del Oireachtas (consultada el 15 de noviembre de 2026) da 174 TD en 43 circunscripciones, sin recuento por partido. Los escaños son los resultados oficiales de noviembre de 2024 (volumen de resultados del Oireachtas: Sinn Féin 39, Labour 11, Social Democrats 11, Independent Ireland 4, People Before Profit–Solidarity 3, Aontú 2, Verdes 1, 100% Redress 1, 16 sin partido; Fianna Fáil y Fine Gael 86 entre ambos, 48 y 38), ajustados por las parciales del 22 de mayo de 2026: Seán Kyne (Fine Gael) ganó el escaño de Galway West que dejó la independiente Catherine Connolly al ser elegida presidenta, y Daniel Ennis (Social Democrats) el de Dublin Central que dejó Paschal Donohoe (Fine Gael) (Comisión Electoral, RTÉ). No se comprobaron uno a uno los cambios de afiliación posteriores."),
  L3("The split of the 15 independents is derived: the 7 backing the Government are the nine who backed it in January 2025 (The Irish Times) minus the two Healy-Raes (April 2026). The Ceann Comhairle chairs the Dáil and votes only to break a tie. Groups without a card are placed by our judgement; independents sit in the middle of the chart for display only.","La répartition des 15 indépendants est déduite : les 7 qui soutiennent le gouvernement sont les neuf soutiens de janvier 2025 (The Irish Times) moins les deux Healy-Rae (avril 2026). La présidente du Dáil (Ceann Comhairle) dirige les débats et ne vote qu'en cas d'égalité. Les groupes sans fiche sont placés selon notre jugement ; les indépendants figurent au centre du schéma pour l'affichage seulement.","El reparto de los 15 independientes es deducido: los 7 que apoyan al Gobierno son los nueve apoyos de enero de 2025 (The Irish Times) menos los dos Healy-Rae (abril de 2026). La presidenta del Dáil (Ceann Comhairle) dirige los debates y solo vota para deshacer un empate. Los grupos sin ficha se sitúan según nuestro criterio; los independientes figuran en el centro del gráfico solo a efectos de presentación.")
 ]
};
// Greece (15 Nov 2026). Seats: Parliament figures reported by ERT on 3 Nov 2026, updated for the 9 Nov resignation (ERT) and the 13 Nov swearing-in (thebest.gr). Parliamentary system.
POWER.greece={asOf:"2026-11-15",
 chamber:{
  name:L3("Hellenic Parliament","Parlement hellénique","Parlamento helénico"),total:300,majority:151,
  src:"https://www.hellenicparliament.gr/Vouleftes/Ana-Koinovouleftiki-Omada/",
  // [label, seats, party card id or null, "gov"|"out"|"vac"], ordered left to right by the cards' pos
  groups:[
   [L3("KKE","KKE","KKE"),21,"kke","out"],
   [L3("SYRIZA","SYRIZA","SYRIZA"),13,"syriza","out"],
   [L3("Plefsi Eleftherias","Plefsi Eleftherias","Plefsi Eleftherias"),5,"plefsi","out"],
   [L3("PASOK","PASOK","PASOK"),36,"pasok","out"],
   [L3("Independents","Indépendants","Independientes"),47,null,"out"],
   [L3("New Democracy","Nouvelle Démocratie","Nueva Democracia"),156,"nd","gov"],
   [L3("Niki","Niki","Niki"),8,"niki","out"],
   [L3("Elliniki Lysi","Elliniki Lysi","Elliniki Lysi"),11,"el","out"],
   [L3("Vacant (seats annulled in June 2025)","Vacants (sièges annulés en juin 2025)","Vacantes (escaños anulados en junio de 2025)"),3,null,"vac"]
  ]
 },
 head:L3("President of the Republic: Konstantinos Tasoulas, sworn in on 13 March 2025. Prime Minister: Kyriakos Mitsotakis (New Democracy), since July 2019, re-elected in June 2023.","Président de la République : Konstantinos Tasoulas, investi le 13 mars 2025. Premier ministre : Kyriakos Mitsotakis (Nouvelle Démocratie), depuis juillet 2019, réélu en juin 2023.","Presidente de la República: Konstantinos Tasoulas, investido el 13 de marzo de 2025. Primer ministro: Kyriakos Mitsotakis (Nueva Democracia), desde julio de 2019, reelegido en junio de 2023."),
 govNote:L3("Single-party government: New Democracy holds 156 seats, above the 151 needed for a majority of the 300-seat chamber.","Gouvernement d'un seul parti : Nouvelle Démocratie détient 156 sièges, au-dessus des 151 nécessaires pour la majorité d'une chambre de 300 sièges.","Gobierno de un solo partido: Nueva Democracia tiene 156 escaños, por encima de los 151 necesarios para la mayoría de una cámara de 300."),
 notes:[
  L3("The Parliament's list by group could not be opened on 15 November 2026. ERT reported on 3 November 2026: New Democracy 156, PASOK 36, KKE 21, SYRIZA 12, Elliniki Lysi 11, Niki 8, Plefsi Eleftherias 5, independents 48. On 9 November independent MP Andreas Panagiotopoulos (elected for SYRIZA) resigned his seat; on 13 November his successor was sworn in as a SYRIZA MP, bringing SYRIZA to 13 and the independents to 47.","La liste du Parlement par groupe n'a pas pu être ouverte le 15 novembre 2026. ERT donnait le 3 novembre 2026 : Nouvelle Démocratie 156, PASOK 36, KKE 21, SYRIZA 12, Elliniki Lysi 11, Niki 8, Plefsi Eleftherias 5, indépendants 48. Le 9 novembre, le député indépendant Andreas Panagiotopoulos (élu sous l'étiquette SYRIZA) a démissionné ; le 13 novembre, son successeur a prêté serment comme député SYRIZA, ce qui porte SYRIZA à 13 et les indépendants à 47.","La lista del Parlamento por grupos no pudo abrirse el 15 de noviembre de 2026. ERT daba el 3 de noviembre de 2026: Nueva Democracia 156, PASOK 36, KKE 21, SYRIZA 12, Elliniki Lysi 11, Niki 8, Plefsi Eleftherias 5, independientes 48. El 9 de noviembre el diputado independiente Andreas Panagiotopoulos (elegido por SYRIZA) renunció a su escaño; el 13 de noviembre su sucesor juró como diputado de SYRIZA, con lo que SYRIZA pasa a 13 y los independientes a 47."),
  L3("Three Spartiates seats annulled by the Supreme Special Court in June 2025 have not been refilled, so 297 MPs sit. Independents are placed in the middle of the chart for display only; they have no common position.","Trois sièges des Spartiates annulés par la Cour suprême spéciale en juin 2025 n'ont pas été repourvus : 297 députés siègent. Les indépendants sont placés au centre du graphique pour l'affichage seulement ; ils n'ont pas de position commune.","Tres escaños de Espartanos anulados por el Tribunal Especial Supremo en junio de 2025 no se han cubierto: se sientan 297 diputados. Los independientes se sitúan en el centro del gráfico solo a efectos de presentación; no tienen una posición común.")
 ]
};
POWER.sweden={asOf:"2026-12-29",
 chamber:{name:L3("Riksdag","Riksdag","Riksdag"),total:349,majority:175,
  src:"https://www.riksdagen.se/sv/aktuellt/valet-2026/",
  groups:[
   [L3("Left Party (V)","Parti de gauche (V)","Partido de la Izquierda (V)"),30,"v","out"],
   [L3("Green Party (MP)","Parti de l'environnement - Les Verts (MP)","Partido Verde (MP)"),22,"mp","out"],
   [L3("Social Democrats (S)","Sociaux-démocrates (S)","Socialdemócratas (S)"),99,"s","out"],
   [L3("Centre Party (C)","Parti du centre (C)","Partido del Centro (C)"),25,"c","gov"],
   [L3("Liberals (L)","Libéraux (L)","Liberales (L)"),19,"l","gov"],
   [L3("Moderates (M)","Modérés (M)","Moderados (M)"),70,"m","gov"],
   [L3("Christian Democrats (KD)","Chrétiens-démocrates (KD)","Cristianodemócratas (KD)"),22,"kd","gov"],
   [L3("Sweden Democrats (SD)","Démocrates de Suède (SD)","Demócratas de Suecia (SD)"),62,"sd","sup"]
  ]},
 head:L3("Head of state: the King, with no political power. Prime Minister: Ulf Kristersson (M), approved by the Riksdag on 30 November 2026.","Chef de l'État : le roi, sans pouvoir politique. Premier ministre : Ulf Kristersson (M), approuvé par le Riksdag le 30 novembre 2026.","Jefe del Estado: el rey, sin poder político. Primer ministro: Ulf Kristersson (M), aprobado por el Riksdag el 30 de noviembre de 2026."),
 govNote:L3("Coalition government of M, C, KD and L, presented on 4 December 2026 (25 ministers), with 136 of 349 seats: a minority government. The Riksdag approved Ulf Kristersson on 30 November at the third vote (127 yes, 158 no, 63 abstentions). SD is shown as support: it backed M, KD and L under the Tidö agreement from October 2022 to the election, and voted for the 2027 budget on 9 December after negotiating additions, with no written agreement.","Gouvernement de coalition M, C, KD et L, présenté le 4 décembre 2026 (25 ministres), avec 136 sièges sur 349 : un gouvernement minoritaire. Le Riksdag a approuvé Ulf Kristersson le 30 novembre au troisième vote (127 oui, 158 non, 63 abstentions). Le SD figure comme soutien : il a soutenu M, KD et L dans le cadre de l'accord de Tidö d'octobre 2022 jusqu'aux élections, et a voté le budget 2027 le 9 décembre après avoir négocié des ajouts, sans accord écrit.","Gobierno de coalición de M, C, KD y L, presentado el 4 de diciembre de 2026 (25 ministros), con 136 de 349 escaños: un gobierno en minoría. El Riksdag aprobó a Ulf Kristersson el 30 de noviembre en la tercera votación (127 a favor, 158 en contra, 63 abstenciones). SD figura como apoyo: respaldó a M, KD y L con el acuerdo de Tidö desde octubre de 2022 hasta las elecciones, y votó el presupuesto de 2027 el 9 de diciembre tras negociar añadidos, sin acuerdo escrito."),
 cabinet:{
  name:L3("Kristersson II government (since 4 December 2026)","Gouvernement Kristersson II (depuis le 4 décembre 2026)","Gobierno Kristersson II (desde el 4 de diciembre de 2026)"),total:25,
  src:"https://www.svt.se/special/regeringens-ministrar-2026/",
  parts:[
   [L3("Moderates (M)","Modérés (M)","Moderados (M)"),11,"m","gov"],
   [L3("Centre Party (C)","Parti du centre (C)","Partido del Centro (C)"),5,"c","gov"],
   [L3("Christian Democrats (KD)","Chrétiens-démocrates (KD)","Cristianodemócratas (KD)"),5,"kd","gov"],
   [L3("Liberals (L)","Libéraux (L)","Liberales (L)"),4,"l","gov"]
  ]
 },
 notes:[
  L3("Seats from the Riksdag's page on the 2026 election (final result confirmed on 19 September 2026), consulted on 15 November 2026. Groups are ordered by the left-right positions used on the party cards.","Sièges tirés de la page du Riksdag sur les élections de 2026 (résultat définitif confirmé le 19 septembre 2026), consultée le 15 novembre 2026. Les groupes sont classés selon les positions gauche-droite des fiches partis.","Escaños tomados de la página del Riksdag sobre las elecciones de 2026 (resultado definitivo confirmado el 19 de septiembre de 2026), consultada el 15 de noviembre de 2026. Los grupos se ordenan según las posiciones izquierda-derecha de las fichas de partidos."),
  L3("Ministers by party from SVT's list of the government presented on 4 December 2026 (11 M, 5 C, 5 KD, 4 L).","Ministres par parti d'après la liste de SVT du gouvernement présenté le 4 décembre 2026 (11 M, 5 C, 5 KD, 4 L).","Ministros por partido según la lista de SVT del gobierno presentado el 4 de diciembre de 2026 (11 M, 5 C, 5 KD, 4 L).")
 ]
};
POWER.switzerland={asOf:"2026-11-15",
 chamber:{name:L3("National Council (52nd legislature)","Conseil national (52e législature)","Consejo Nacional (52.ª legislatura)"),total:200,majority:101,
  src:"https://www.parlament.ch/de/organe/fraktionen",
  groups:[
   [L3("Green group","Groupe des Verts","Grupo de los Verdes"),23,"gruene","out"],
   [L3("SP group","Groupe socialiste","Grupo socialista"),41,"sp","gov"],
   [L3("Green Liberal group","Groupe vert'libéral","Grupo verde liberal"),11,"glp","out"],
   [L3("Die Mitte group (Mitte and EVP)","Groupe du Centre (Centre et PEV)","Grupo de Die Mitte (Mitte y EVP)"),31,"mitte","gov"],
   [L3("FDP-Liberal group","Groupe libéral-radical","Grupo liberal-radical"),27,"fdp","gov"],
   [L3("SVP group (incl. MCG, EDU and Lega)","Groupe UDC (dont MCG, UDF et Lega)","Grupo de la SVP (incl. MCG, EDU y Lega)"),67,"svp","gov"]
  ]},
 cabinet:{name:L3("Federal Council (seven members, elected by parliament)","Conseil fédéral (sept membres élus par le Parlement)","Consejo Federal (siete miembros elegidos por el Parlamento)"),total:7,
  src:"https://www.admin.ch/de/bundesrat-mitglieder",
  parts:[
   [L3("SP: Elisabeth Baume-Schneider, Beat Jans","PS : Elisabeth Baume-Schneider, Beat Jans","SP: Elisabeth Baume-Schneider, Beat Jans"),2,"sp","gov"],
   [L3("Die Mitte: Martin Pfister","Le Centre : Martin Pfister","Die Mitte: Martin Pfister"),1,"mitte","gov"],
   [L3("FDP: Karin Keller-Sutter, Ignazio Cassis","PLR : Karin Keller-Sutter, Ignazio Cassis","FDP: Karin Keller-Sutter, Ignazio Cassis"),2,"fdp","gov"],
   [L3("SVP: Guy Parmelin (leaves at the end of 2026), Albert Rösti","UDC : Guy Parmelin (part fin 2026), Albert Rösti","SVP: Guy Parmelin (se va a finales de 2026), Albert Rösti"),2,"svp","gov"]
  ]},
 head:L3("No head of government: the seven Federal Councillors decide together as equals. Guy Parmelin (SVP) is President of the Confederation for 2026, a one-year role elected by parliament.","Pas de chef de gouvernement : les sept conseillers fédéraux décident ensemble, à égalité. Guy Parmelin (UDC) est président de la Confédération pour 2026, une fonction d'un an attribuée par le Parlement.","Sin jefe de Gobierno: los siete consejeros federales deciden juntos, en pie de igualdad. Guy Parmelin (SVP) es presidente de la Confederación en 2026, un cargo de un año que otorga el Parlamento."),
 govNote:L3("Concordance: since 1959 the largest parties have shared the seven seats in line with their electoral strength (the 'magic formula', 2 SVP, 2 SP, 2 FDP and 1 Mitte since 2003). There is no coalition agreement and no vote of no confidence, and parties in the Federal Council can campaign against its proposals, as the FDP and SVP do against the VAT rise for the 13th pension voted on 29 November 2026. 'In government' here means only that a party holds a Federal Council seat; the Greens and Green Liberals hold none, and no party is officially designated as the opposition.","Concordance : depuis 1959, les plus grands partis se partagent les sept sièges selon leur force électorale (la « formule magique », 2 UDC, 2 PS, 2 PLR et 1 Centre depuis 2003). Il n'y a ni accord de coalition ni motion de censure, et les partis représentés au Conseil fédéral peuvent faire campagne contre ses projets, comme le PLR et l'UDC contre la hausse de la TVA pour la 13e rente soumise au vote le 29 novembre 2026. « Au gouvernement » signifie ici seulement qu'un parti occupe un siège au Conseil fédéral ; les Verts et les Vert'libéraux n'en ont aucun, et aucun parti n'est officiellement désigné comme opposition.","Concordancia: desde 1959 los mayores partidos se reparten los siete puestos según su fuerza electoral (la «fórmula mágica», 2 SVP, 2 SP, 2 FDP y 1 Mitte desde 2003). No hay pacto de coalición ni moción de censura, y los partidos del Consejo Federal pueden hacer campaña contra sus propuestas, como el FDP y la SVP contra la subida del IVA para la 13.ª pensión que se vota el 29 de noviembre de 2026. «En el Gobierno» significa aquí solo que un partido tiene un puesto en el Consejo Federal; los Verdes y los Verdes Liberales no tienen ninguno, y ningún partido está designado oficialmente como oposición."),
 notes:[
  L3("Group sizes are derived, not read from one table: parliament's group pages give no current count. They combine the official 2023 seats (Federal Statistical Office: SVP 62, SP 41, Mitte 29, FDP 28, Greens 23, GLP 10, EVP 2, EDU 2, MCG 2, Lega 1) with the group changes parliament lists: the SVP group includes the MCG, EDU and Lega members, the Mitte group includes the EVP, and National Councillor Matthias Samuel Jauslin moved from the FDP to the Green Liberals in January 2025. Parliament's page was consulted on 15 November 2026.","Les effectifs des groupes sont déduits, pas lus dans un tableau : les pages des groupes du Parlement ne donnent pas d'effectif actuel. Ils combinent les sièges officiels de 2023 (Office fédéral de la statistique : UDC 62, PS 41, Centre 29, PLR 28, Verts 23, PVL 10, PEV 2, UDF 2, MCG 2, Lega 1) et les changements de groupe recensés par le Parlement : le groupe UDC comprend les élus MCG, UDF et Lega, le groupe du Centre comprend le PEV, et le conseiller national Matthias Samuel Jauslin est passé du PLR aux Vert'libéraux en janvier 2025. Page du Parlement consultée le 15 novembre 2026.","Los tamaños de los grupos se deducen, no se leen en una tabla: las páginas de los grupos del Parlamento no dan el número actual. Combinan los escaños oficiales de 2023 (Oficina Federal de Estadística: SVP 62, SP 41, Mitte 29, FDP 28, Verdes 23, GLP 10, EVP 2, EDU 2, MCG 2, Lega 1) con los cambios de grupo que registra el Parlamento: el grupo de la SVP incluye a los diputados del MCG, la EDU y la Lega, el grupo del Mitte incluye a la EVP, y el consejero nacional Matthias Samuel Jauslin pasó del FDP a los Verdes Liberales en enero de 2025. Página del Parlamento consultada el 15 de noviembre de 2026."),
  L3("Only the National Council is shown. The Council of States (46 seats) has only informal groups; there, Daniel Jositsch left the SP and its group in June 2026. On 9 December 2026 the Federal Assembly elected Marco Chiesa (SVP) to succeed Guy Parmelin from 1 January 2027.","Seul le Conseil national est représenté. Le Conseil des États (46 sièges) ne connaît que des groupes informels ; Daniel Jositsch y a quitté le PS et son groupe en juin 2026. Le 9 décembre 2026, l'Assemblée fédérale a élu Marco Chiesa (UDC) pour succéder à Guy Parmelin dès le 1er janvier 2027.","Solo se muestra el Consejo Nacional. El Consejo de los Estados (46 escaños) solo tiene grupos informales; allí Daniel Jositsch dejó el SP y su grupo en junio de 2026. El 9 de diciembre de 2026, la Asamblea Federal eligió a Marco Chiesa (UDC) para suceder a Guy Parmelin desde el 1 de enero de 2027.")
 ]
};
// Poland: who holds power (15 Nov 2026). Parliamentary system: no presidential flag.
POWER.poland={asOf:"2026-11-15",
 chamber:{name:L3("Sejm","Diète (Sejm)","Sejm"),total:460,majority:231,
  src:"https://www.polsatnews.pl/wiadomosc/2026-07-29/nowy-uklad-sil-w-sejmie-znaczne-przetasowania-po-decyzji-morawieckiego/",
  groups:[
   [L3("Razem (circle)","Razem (cercle)","Razem (círculo)"),4,"razem","out"],
   [L3("Lewica","Lewica","Lewica"),21,"lewica","gov"],
   [L3("KO","KO","KO"),156,"ko","gov"],
   [L3("Centrum","Centrum","Centrum"),15,"centrum","gov"],
   [L3("Polska 2050","Polska 2050","Polska 2050"),15,"pl2050","gov"],
   [L3("PSL","PSL","PSL"),32,"psl","gov"],
   [L3("Rozwój Plus","Rozwój Plus","Rozwój Plus"),40,"rozwoj","out"],
   [L3("PiS","PiS","PiS"),146,"pis","out"],
   [L3("Konfederacja","Konfederacja","Konfederacja"),16,"konf","out"],
   [L3("Konfederacja Korony Polskiej (circle)","Konfederacja Korony Polskiej (cercle)","Konfederacja Korony Polskiej (círculo)"),3,null,"out"],
   [L3("Unaffiliated MPs","Députés non inscrits","Diputados no adscritos"),8,null,"out"],
   [L3("Not assigned in the source count","Non attribués dans le décompte source","No asignados en el recuento de origen"),4,null,"vac"]
  ]},
 head:L3("President: Karol Nawrocki (backed by PiS, in office since 6 August 2025). Prime Minister: Donald Tusk (KO, since December 2023).",
  "Président : Karol Nawrocki (soutenu par le PiS, en fonction depuis le 6 août 2025). Premier ministre : Donald Tusk (KO, depuis décembre 2023).",
  "Presidente: Karol Nawrocki (apoyado por el PiS, en el cargo desde el 6 de agosto de 2025). Primer ministro: Donald Tusk (KO, desde diciembre de 2023)."),
 govNote:L3("The Council of Ministers led by Donald Tusk rests on KO, PSL, Lewica and Polska 2050; the Centrum club, formed in February 2026 by MPs who left Polska 2050, kept the climate ministry (PAP). The official composition page could not be read for this update, so no count of ministers by party is shown.",
  "Le Conseil des ministres dirigé par Donald Tusk repose sur la KO, le PSL, Lewica et Polska 2050 ; le groupe Centrum, formé en février 2026 par des députés partis de Polska 2050, a gardé le ministère du Climat (PAP). La page officielle de composition n'a pas pu être lue pour cette mise à jour : aucun décompte des ministres par parti n'est donc affiché.",
  "El Consejo de Ministros encabezado por Donald Tusk se apoya en la KO, el PSL, Lewica y Polska 2050; el grupo Centrum, formado en febrero de 2026 por diputados que dejaron Polska 2050, conservó el Ministerio del Clima (PAP). La página oficial de composición no pudo leerse para esta actualización, así que no se muestra un recuento de ministros por partido."),
 notes:[
  L3("Seats: Polsat News count of 29 July 2026, after Rozwój Plus left PiS; the Sejm's own club page (sejm.gov.pl) could not be read for this update, so later moves of single MPs are not shown. The groups listed add up to 456; the 4 remaining seats (460 minus the groups) are not assigned in that count and are shown separately.",
   "Sièges : décompte de Polsat News du 29 juillet 2026, après le départ de Rozwój Plus du PiS ; la page des groupes de la Diète (sejm.gov.pl) n'a pas pu être lue pour cette mise à jour, les changements ultérieurs de députés isolés n'apparaissent donc pas. Les groupes listés totalisent 456 sièges ; les 4 restants (460 moins les groupes) ne sont pas attribués dans ce décompte et figurent à part.",
   "Escaños: recuento de Polsat News del 29 de julio de 2026, tras la salida de Rozwój Plus del PiS; la página de grupos del Sejm (sejm.gov.pl) no pudo leerse para esta actualización, así que no se muestran cambios posteriores de diputados sueltos. Los grupos listados suman 456; los 4 restantes (460 menos los grupos) no están asignados en ese recuento y se muestran aparte."),
  L3("Centrum is counted with the government because it kept the climate ministry, although it has not signed the 2023 coalition agreement. Konfederacja Korony Polskiej and the unaffiliated MPs have no card; their place in the chart is indicative. A veto override needs three-fifths of the votes cast: 276 if all 460 MPs vote.",
   "Centrum est compté avec le gouvernement parce qu'il a gardé le ministère du Climat, bien qu'il n'ait pas signé l'accord de coalition de 2023. La Konfederacja Korony Polskiej et les non-inscrits n'ont pas de fiche ; leur place dans le graphique est indicative. Lever un veto exige les trois cinquièmes des suffrages exprimés : 276 si les 460 députés votent.",
   "Centrum se cuenta con el Gobierno porque conservó el Ministerio del Clima, aunque no ha firmado el acuerdo de coalición de 2023. La Konfederacja Korony Polskiej y los no adscritos no tienen ficha; su lugar en el gráfico es indicativo. Superar un veto exige tres quintos de los votos emitidos: 276 si votan los 460 diputados.")
 ]
};
// Germany: who holds power (15 Nov 2026). Parliamentary system: no presidential flag.
POWER.germany={asOf:"2026-11-15",
 chamber:{name:L3("Bundestag (21st term)","Bundestag (21e législature)","Bundestag (21.ª legislatura)"),total:630,majority:316,
  src:"https://www.bundestag.de/parlament/plenum/sitzverteilung",
  groups:[
   [L3("Die Linke","Die Linke","Die Linke"),64,"linke","out"],
   [L3("Bündnis 90/Die Grünen","Bündnis 90/Die Grünen","Bündnis 90/Die Grünen"),85,"gruene","out"],
   [L3("SPD","SPD","SPD"),120,"spd","gov"],
   [L3("CDU/CSU","CDU/CSU","CDU/CSU"),208,"cducsu","gov"],
   [L3("AfD","AfD","AfD"),150,"afd","out"],
   [L3("Non-attached (1 SSW, 2 former AfD)","Non-inscrits (1 SSW, 2 ex-AfD)","No adscritos (1 SSW, 2 ex-AfD)"),3,null,"out"]
  ]},
 cabinet:{name:L3("Merz government (CDU/CSU-SPD, since May 2025)","Gouvernement Merz (CDU/CSU-SPD, depuis mai 2025)","Gobierno Merz (CDU/CSU-SPD, desde mayo de 2025)"),total:18,
  src:"https://www.bundesregierung.de/breg-de/leichte-sprache/bundesregierung-2344462",
  parts:[
   [L3("SPD (incl. Vice-Chancellor Lars Klingbeil)","SPD (dont le vice-chancelier Lars Klingbeil)","SPD (incl. el vicecanciller Lars Klingbeil)"),7,"spd","gov"],
   [L3("CDU (incl. Chancellor Friedrich Merz)","CDU (dont le chancelier Friedrich Merz)","CDU (incl. el canciller Friedrich Merz)"),7,"cducsu","gov"],
   [L3("CSU","CSU","CSU"),3,"cducsu","gov"],
   [L3("No party (digital affairs, nominated by the CDU)","Sans parti (numérique, proposé par la CDU)","Sin partido (asuntos digitales, propuesto por la CDU)"),1,null,"gov"]
  ]},
 head:L3("Federal President: Frank-Walter Steinmeier, with a mainly representative role. Chancellor: Friedrich Merz (CDU), elected by the Bundestag on 6 May 2025.",
  "Président fédéral : Frank-Walter Steinmeier, au rôle surtout représentatif. Chancelier : Friedrich Merz (CDU), élu par le Bundestag le 6 mai 2025.",
  "Presidente federal: Frank-Walter Steinmeier, con un papel sobre todo representativo. Canciller: Friedrich Merz (CDU), elegido por el Bundestag el 6 de mayo de 2025."),
 govNote:L3("Coalition of CDU, CSU and SPD with 328 of 630 seats, 12 more than the absolute majority of 316 needed to elect a chancellor. Changes since May 2025: on 29 July 2026 Nina Warken (CDU) moved from health to head the Chancellery, Carsten Linnemann (CDU) became health minister and Steffen Bilger (CDU) transport minister; Alexander Schweitzer (SPD) succeeded Bärbel Bas (SPD) as labour minister on 13 October 2026. The party balance of the cabinet did not change.",
  "Coalition de la CDU, de la CSU et du SPD avec 328 sièges sur 630, 12 de plus que la majorité absolue de 316 nécessaire pour élire un chancelier. Changements depuis mai 2025 : le 29 juillet 2026, Nina Warken (CDU) est passée de la Santé à la direction de la Chancellerie, Carsten Linnemann (CDU) est devenu ministre de la Santé et Steffen Bilger (CDU) ministre des Transports ; Alexander Schweitzer (SPD) a succédé à Bärbel Bas (SPD) au Travail le 13 octobre 2026. L'équilibre entre partis au gouvernement n'a pas changé.",
  "Coalición de CDU, CSU y SPD con 328 de 630 escaños, 12 más que la mayoría absoluta de 316 necesaria para elegir canciller. Cambios desde mayo de 2025: el 29 de julio de 2026 Nina Warken (CDU) pasó de Sanidad a dirigir la Cancillería, Carsten Linnemann (CDU) se convirtió en ministro de Sanidad y Steffen Bilger (CDU) en ministro de Transportes; Alexander Schweitzer (SPD) sucedió a Bärbel Bas (SPD) en Trabajo el 13 de octubre de 2026. El equilibrio entre partidos en el gabinete no cambió."),
 notes:[
  L3("Seats are derived, not read from one table: the Bundestag's seat page could not be opened for this update. They start from the official 2025 result (CDU/CSU 208, AfD 152, SPD 120, Greens 85, Left 64, SSW 1) and take out the two MPs whom the Bundestag's own biographies list as non-attached: Sieghard Knodel, who left the AfD party and group on 5 May 2025, and Jan Wenzel Schmidt, expelled from the AfD group on 3 March 2026. The SSW member sits as non-attached. The total of 630 matches the legal size of the chamber; consulted on 15 November 2026.",
   "Les sièges sont déduits, pas lus dans un tableau : la page des sièges du Bundestag n'a pas pu être ouverte pour cette mise à jour. Ils partent du résultat officiel de 2025 (CDU/CSU 208, AfD 152, SPD 120, Verts 85, Gauche 64, SSW 1) et retirent les deux députés que les biographies du Bundestag indiquent comme non inscrits : Sieghard Knodel, qui a quitté le parti et le groupe AfD le 5 mai 2025, et Jan Wenzel Schmidt, exclu du groupe AfD le 3 mars 2026. L'élu du SSW siège comme non-inscrit. Le total de 630 correspond à la taille légale de la chambre ; consulté le 15 novembre 2026.",
   "Los escaños se deducen, no se leen en una tabla: no pudo abrirse la página de escaños del Bundestag para esta actualización. Parten del resultado oficial de 2025 (CDU/CSU 208, AfD 152, SPD 120, Verdes 85, La Izquierda 64, SSW 1) y restan los dos diputados que las biografías del propio Bundestag registran como no adscritos: Sieghard Knodel, que dejó el partido y el grupo de la AfD el 5 de mayo de 2025, y Jan Wenzel Schmidt, expulsado del grupo de la AfD el 3 de marzo de 2026. El diputado del SSW se sienta como no adscrito. El total de 630 coincide con el tamaño legal de la cámara; consultado el 15 de noviembre de 2026."),
  L3("Cabinet: 18 members listed by the federal government (page dated 13 October 2026), party labels from the Bundestag's May 2025 cabinet page and the government's July 2026 announcements. Karsten Wildberger (digital affairs) has no party. CDU and CSU sit as one group and share one card. The non-attached members have no card; their place in the chart is indicative.",
   "Gouvernement : 18 membres listés par le gouvernement fédéral (page datée du 13 octobre 2026), étiquettes de parti tirées de la page du Bundestag sur le cabinet de mai 2025 et des annonces gouvernementales de juillet 2026. Karsten Wildberger (numérique) n'a pas de parti. CDU et CSU forment un seul groupe et partagent une fiche. Les non-inscrits n'ont pas de fiche ; leur place dans le graphique est indicative.",
   "Gabinete: 18 miembros listados por el Gobierno federal (página fechada el 13 de octubre de 2026), etiquetas de partido tomadas de la página del Bundestag sobre el gabinete de mayo de 2025 y de los anuncios del Gobierno de julio de 2026. Karsten Wildberger (asuntos digitales) no tiene partido. CDU y CSU forman un solo grupo y comparten ficha. Los no adscritos no tienen ficha; su lugar en el gráfico es indicativo.")
 ]
};
// Italy: who holds power (15 Nov 2026). Parliamentary system: no presidential flag.
POWER.italy={asOf:"2026-11-15",
 chamber:{name:L3("Chamber of Deputies","Chambre des députés","Cámara de Diputados"),total:400,majority:201,
  src:"https://www.camera.it/leg19/46",
  groups:[
   [L3("Alleanza Verdi e Sinistra (AVS)","Alleanza Verdi e Sinistra (AVS)","Alleanza Verdi e Sinistra (AVS)"),9,"avs","out"],
   [L3("Partito Democratico (PD)","Partito Democratico (PD)","Partito Democratico (PD)"),68,"pd","out"],
   [L3("Movimento 5 Stelle (M5S)","Movimento 5 Stelle (M5S)","Movimento 5 Stelle (M5S)"),48,"m5s","out"],
   [L3("Mixed group: +Europa","Groupe mixte : +Europa","Grupo mixto: +Europa"),3,null,"out"],
   [L3("Italia Viva-Casa Riformista","Italia Viva-Casa Riformista","Italia Viva-Casa Riformista"),7,"iv","out"],
   [L3("Azione-Popolari europeisti riformatori-Renew Europe","Azione-Popolari europeisti riformatori-Renew Europe","Azione-Popolari europeisti riformatori-Renew Europe"),10,"azione","out"],
   [L3("Mixed group: linguistic minorities","Groupe mixte : minorités linguistiques","Grupo mixto: minorías lingüísticas"),4,null,"out"],
   [L3("Mixed group: Sud chiama Nord","Groupe mixte : Sud chiama Nord","Grupo mixto: Sud chiama Nord"),3,null,"out"],
   [L3("Noi Moderati-MAIE-Centro Popolare","Noi Moderati-MAIE-Centro Popolare","Noi Moderati-MAIE-Centro Popolare"),8,"nm","gov"],
   [L3("Forza Italia - Berlusconi Presidente - PPE","Forza Italia - Berlusconi Presidente - PPE","Forza Italia - Berlusconi Presidente - PPE"),52,"fi","gov"],
   [L3("Fratelli d'Italia (FdI)","Fratelli d'Italia (FdI)","Fratelli d'Italia (FdI)"),117,"fdi","gov"],
   [L3("Lega - Salvini Premier","Lega - Salvini Premier","Lega - Salvini Premier"),54,"lega","gov"],
   [L3("Mixed group: Futuro Nazionale Vannacci","Groupe mixte : Futuro Nazionale Vannacci","Grupo mixto: Futuro Nazionale Vannacci"),9,null,"out"],
   [L3("Mixed group: deputies in no component","Groupe mixte : députés sans composante","Grupo mixto: diputados sin componente"),6,null,"out"],
   [L3("Vacant (derived)","Vacants (déduit)","Vacantes (deducido)"),2,null,"vac"]
  ]},
 head:L3("President of the Republic: Sergio Mattarella. Prime Minister (President of the Council of Ministers): Giorgia Meloni (FdI), since 22 October 2022.",
  "Président de la République : Sergio Mattarella. Présidente du Conseil des ministres : Giorgia Meloni (FdI), depuis le 22 octobre 2022.",
  "Presidente de la República: Sergio Mattarella. Presidenta del Consejo de Ministros: Giorgia Meloni (FdI), desde el 22 de octubre de 2022."),
 govNote:L3("The Meloni government rests on a coalition of Fratelli d'Italia, Lega, Forza Italia and Noi Moderati, formed after the September 2022 election; with 231 of the 400 deputies listed, the four coalition groups hold a majority in the Chamber. Futuro Nazionale, the party Roberto Vannacci launched in 2026, sits as a component of the Mixed group and is shown here as not in government. No count of ministers by party was checked, so no cabinet chart is shown.",
  "Le gouvernement Meloni repose sur une coalition de Fratelli d'Italia, de la Lega, de Forza Italia et de Noi Moderati, formée après les élections de septembre 2022 ; avec 231 des 400 députés recensés, les quatre groupes de la coalition détiennent la majorité à la Chambre. Futuro Nazionale, le parti lancé en 2026 par Roberto Vannacci, siège comme composante du groupe mixte et figure ici comme hors du gouvernement. La répartition des ministres par parti n'a pas été vérifiée : aucun schéma du gouvernement n'est donc affiché.",
  "El gobierno Meloni se apoya en una coalición de Fratelli d'Italia, Lega, Forza Italia y Noi Moderati, formada tras las elecciones de septiembre de 2022; con 231 de los 400 diputados registrados, los cuatro grupos de la coalición tienen mayoría en la Cámara. Futuro Nazionale, el partido que Roberto Vannacci lanzó en 2026, figura como componente del grupo mixto y se muestra aquí como fuera del gobierno. No se comprobó el reparto de ministros por partido, por lo que no se muestra el gráfico del gabinete."),
 notes:[
  L3("Seats by group from the Chamber's official group composition page (XIX legislature), consulted on 15 November 2026; the page gives no update date. The groups and Mixed-group components listed add up to 398 deputies; the 2 remaining seats (400 minus 398) are shown as vacant, a figure derived by us, not read on the page.",
   "Sièges par groupe tirés de la page officielle de la Chambre sur la composition des groupes (XIXe législature), consultée le 15 novembre 2026 ; la page ne donne pas de date de mise à jour. Les groupes et composantes du groupe mixte totalisent 398 députés ; les 2 sièges restants (400 moins 398) figurent comme vacants, un chiffre que nous avons déduit et non lu sur la page.",
   "Escaños por grupo tomados de la página oficial de la Cámara sobre la composición de los grupos (XIX legislatura), consultada el 15 de noviembre de 2026; la página no indica fecha de actualización. Los grupos y componentes del grupo mixto suman 398 diputados; los 2 escaños restantes (400 menos 398) se muestran como vacantes, una cifra deducida por nosotros, no leída en la página."),
  L3("Groups are ordered by the left-right positions used on the party cards. Italia Viva and Azione share the same position; the Mixed-group components (25 deputies in all) have no card, and their place in the chart is indicative. Only the Chamber is shown; the Senate (200 elected senators plus senators for life) is not.",
   "Les groupes sont classés selon les positions gauche-droite des fiches partis. Italia Viva et Azione ont la même position ; les composantes du groupe mixte (25 députés au total) n'ont pas de fiche et leur place dans le graphique est indicative. Seule la Chambre est représentée ; le Sénat (200 sénateurs élus plus les sénateurs à vie) ne l'est pas.",
   "Los grupos se ordenan según las posiciones izquierda-derecha de las fichas de partidos. Italia Viva y Azione comparten posición; los componentes del grupo mixto (25 diputados en total) no tienen ficha y su lugar en el gráfico es indicativo. Solo se muestra la Cámara; el Senado (200 senadores electos más los senadores vitalicios) no.")
 ]
};
POWER.netherlands={asOf:"2026-11-15",
 chamber:{name:L3("Tweede Kamer (House of Representatives)","Tweede Kamer (Chambre des représentants)","Tweede Kamer (Cámara de Representantes)"),total:150,majority:76,
  src:"https://www.tweedekamer.nl/kamerleden/fracties",
  // [label, seats, party card id or null, "gov"|"out"|"vac"|"sup"], left to right by the cards' pos; groups without a card placed by editorial estimate
  groups:[
   [L3("SP","SP","SP"),3,null,"out"],
   [L3("Partij voor de Dieren","Partij voor de Dieren","Partij voor de Dieren"),3,null,"out"],
   [L3("Progressief Nederland (PRO, former GroenLinks-PvdA)","Progressief Nederland (PRO, ex-GroenLinks-PvdA)","Progressief Nederland (PRO, antiguo GroenLinks-PvdA)"),20,"pro","out"],
   [L3("DENK","DENK","DENK"),3,null,"out"],
   [L3("Volt","Volt","Volt"),1,null,"out"],
   [L3("D66","D66","D66"),26,"d66","gov"],
   [L3("50PLUS","50PLUS","50PLUS"),2,null,"out"],
   [L3("ChristenUnie","ChristenUnie","ChristenUnie"),3,null,"out"],
   [L3("CDA","CDA","CDA"),18,"cda","gov"],
   [L3("BBB","BBB","BBB"),3,"bbb","out"],
   [L3("Lid Keijzer (one MP, left BBB in February 2026)","Lid Keijzer (une élue, partie du BBB en février 2026)","Lid Keijzer (una diputada, salió del BBB en febrero de 2026)"),1,null,"out"],
   [L3("VVD","VVD","VVD"),22,"vvd","gov"],
   [L3("SGP","SGP","SGP"),3,null,"out"],
   [L3("JA21","JA21","JA21"),9,"ja21","out"],
   [L3("PVV","PVV","PVV"),19,"pvv","out"],
   [L3("Groep Markuszower (DNA)","Groupe Markuszower (DNA)","Grupo Markuszower (DNA)"),7,"dna","out"],
   [L3("Forum voor Democratie (FVD)","Forum voor Democratie (FVD)","Forum voor Democratie (FVD)"),7,"fvd","out"]
  ]},
 cabinet:{name:L3("Jetten cabinet (sworn in 23 February 2026)","Gouvernement Jetten (assermenté le 23 février 2026)","Gobierno Jetten (juramento el 23 de febrero de 2026)"),total:28,
  src:"https://www.rijksoverheid.nl/regering/over-de-regering/kabinetten-sinds-1945/kabinet-jetten",
  // [label, members, party card id or null, "gov"|"out"]
  parts:[
   [L3("D66: 7 ministers, 3 state secretaries","D66 : 7 ministres, 3 secrétaires d'État","D66: 7 ministros, 3 secretarios de Estado"),10,"d66","gov"],
   [L3("VVD: 6 ministers, 3 state secretaries","VVD : 6 ministres, 3 secrétaires d'État","VVD: 6 ministros, 3 secretarios de Estado"),9,"vvd","gov"],
   [L3("CDA: 5 ministers, 3 state secretaries","CDA : 5 ministres, 3 secrétaires d'État","CDA: 5 ministros, 3 secretarios de Estado"),8,"cda","gov"],
   [L3("No party: 1 state secretary (Herstel Toeslagen, benefits redress)","Sans parti : 1 secrétaire d'État (Herstel Toeslagen, réparation du scandale des allocations)","Sin partido: 1 secretaria de Estado (Herstel Toeslagen, reparación del escándalo de las ayudas)"),1,null,"out"]
  ]},
 head:L3("Head of state: the King, with no political power. Prime Minister: Rob Jetten (D66), since 23 February 2026.","Chef de l'État : le roi, sans pouvoir politique. Premier ministre : Rob Jetten (D66), depuis le 23 février 2026.","Jefe del Estado: el rey, sin poder político. Primer ministro: Rob Jetten (D66), desde el 23 de febrero de 2026."),
 govNote:L3("Minority cabinet of D66, VVD and CDA: 66 of 150 seats in the Tweede Kamer and 22 of 75 in the Eerste Kamer, so every law needs opposition votes in both chambers. The coalition looks for majorities bill by bill: for the 2027 Tax Plan, talks with PRO, Volt, JA21, SGP and BBB had produced no agreement by 10 November 2026, while ChristenUnie, 50PLUS and Groep Markuszower could give a majority in the Tweede Kamer but not yet in the Eerste Kamer (Tweede Kamer).","Gouvernement minoritaire de D66, du VVD et du CDA : 66 sièges sur 150 à la Tweede Kamer et 22 sur 75 à l'Eerste Kamer, si bien que chaque loi exige des voix de l'opposition dans les deux chambres. La coalition cherche des majorités texte par texte : pour le plan fiscal 2027, les discussions avec PRO, Volt, JA21, le SGP et le BBB n'avaient abouti à aucun accord au 10 novembre 2026, tandis que ChristenUnie, 50PLUS et le groupe Markuszower pourraient donner une majorité à la Tweede Kamer, mais pas encore à l'Eerste Kamer (Tweede Kamer).","Gobierno en minoría de D66, VVD y CDA: 66 de 150 escaños en la Tweede Kamer y 22 de 75 en la Eerste Kamer, de modo que cada ley necesita votos de la oposición en ambas cámaras. La coalición busca mayorías ley por ley: para el plan fiscal de 2027, las conversaciones con PRO, Volt, JA21, SGP y BBB no habían dado acuerdo a 10 de noviembre de 2026, mientras que ChristenUnie, 50PLUS y el grupo Markuszower podrían dar una mayoría en la Tweede Kamer, pero aún no en la Eerste Kamer (Tweede Kamer)."),
 notes:[
  L3("Seats from the Tweede Kamer's group page, which gives no date; consulted on 15 November 2026. The 17 groups add up to 150. Groups with a party card are ordered by the left-right positions on the cards; the eight groups without a card are placed by our own estimate.","Sièges tirés de la page des groupes de la Tweede Kamer, qui n'indique pas de date ; consultée le 15 novembre 2026. Les 17 groupes totalisent 150 sièges. Les groupes dotés d'une fiche sont classés selon les positions gauche-droite des fiches ; les huit groupes sans fiche sont placés selon notre propre estimation.","Escaños tomados de la página de grupos de la Tweede Kamer, que no indica fecha; consultada el 15 de noviembre de 2026. Los 17 grupos suman 150. Los grupos con ficha se ordenan según las posiciones izquierda-derecha de las fichas; los ocho grupos sin ficha se sitúan según nuestra propia estimación."),
  L3("Groep Markuszower is the seven MPs who left the PVV group in January 2026 (party card DNA); Lid Keijzer is Mona Keijzer, elected for BBB. Cabinet members by party from the government's page on the Jetten cabinet (last modified 23 March 2026); no later change was found.","Le groupe Markuszower réunit les sept députés partis du groupe PVV en janvier 2026 (fiche DNA) ; Lid Keijzer est Mona Keijzer, élue sur la liste du BBB. Membres du gouvernement par parti d'après la page officielle du gouvernement Jetten (modifiée le 23 mars 2026) ; aucun changement ultérieur n'a été trouvé.","El grupo Markuszower son los siete diputados que dejaron el grupo del PVV en enero de 2026 (ficha DNA); Lid Keijzer es Mona Keijzer, elegida en la lista del BBB. Miembros del gobierno por partido según la página oficial del gobierno Jetten (modificada el 23 de marzo de 2026); no se encontró ningún cambio posterior.")
 ]
};
POWER.portugal={asOf:"2026-11-15",
 chamber:{name:L3("Assembly of the Republic (XVII legislature)","Assemblée de la République (XVIIe législature)","Asamblea de la República (XVII legislatura)"),total:230,majority:116,
  src:"https://www.noticiasaominuto.com/politica/2799019/cds-regressa-ao-andar-nobre-da-ar-e-fica-com-espaco-entre-ps-e-livre",
  groups:[
   [L3("PCP","PCP","PCP"),3,"pcp","out"],
   [L3("Left Bloc (BE), one seat","Bloc de gauche (BE), un siège","Bloco de Esquerda (BE), un escaño"),1,null,"out"],
   [L3("Livre","Livre","Livre"),6,"livre","out"],
   [L3("PAN, one seat","PAN, un siège","PAN, un escaño"),1,null,"out"],
   [L3("PS","PS","PS"),58,"ps","out"],
   [L3("JPP (Madeira), one seat","JPP (Madère), un siège","JPP (Madeira), un escaño"),1,null,"out"],
   [L3("PSD","PSD","PSD"),89,"psd","gov"],
   [L3("CDS-PP","CDS-PP","CDS-PP"),2,"cds","gov"],
   [L3("Iniciativa Liberal (IL)","Iniciativa Liberal (IL)","Iniciativa Liberal (IL)"),9,"il","out"],
   [L3("Chega","Chega","Chega"),60,"chega","out"]
  ]},
 head:L3("President: António José Seguro, elected on 8 February 2026 with 66.8% and in office since 9 March 2026. Prime Minister: Luís Montenegro (PSD), heading the XXV Constitutional Government sworn in on 5 June 2025.","Président : António José Seguro, élu le 8 février 2026 avec 66,8 % et en fonctions depuis le 9 mars 2026. Premier ministre : Luís Montenegro (PSD), à la tête du XXVe gouvernement constitutionnel investi le 5 juin 2025.","Presidente: António José Seguro, elegido el 8 de febrero de 2026 con el 66,8 % y en el cargo desde el 9 de marzo de 2026. Primer ministro: Luís Montenegro (PSD), al frente del XXV Gobierno Constitucional, investido el 5 de junio de 2025."),
 govNote:L3("Minority government of PSD and CDS-PP, which ran together as the Aliança Democrática (AD): 91 of 230 seats, 25 short of a majority. There is no written support agreement with any other party; bills pass with votes found case by case. The PS abstained on the 2026 budget and on the 2027 budget at first reading (28 October 2026), with PAN and JPP also abstaining on the latter; the final vote on the 2027 budget is scheduled for 24 November 2026.","Gouvernement minoritaire du PSD et du CDS-PP, qui se sont présentés ensemble sous le nom d'Aliança Democrática (AD) : 91 sièges sur 230, à 25 sièges de la majorité. Il n'existe aucun accord écrit de soutien avec un autre parti ; les textes passent avec des voix trouvées au cas par cas. Le PS s'est abstenu sur le budget 2026 et sur le budget 2027 en première lecture (28 octobre 2026), le PAN et JPP s'abstenant aussi sur ce dernier ; le vote final du budget 2027 est prévu le 24 novembre 2026.","Gobierno en minoría de PSD y CDS-PP, que concurrieron juntos como Aliança Democrática (AD): 91 de 230 escaños, a 25 de la mayoría. No hay acuerdo escrito de apoyo con ningún otro partido; las leyes salen con votos buscados caso por caso. El PS se abstuvo en el presupuesto de 2026 y en el de 2027 en la generalidad (28 de octubre de 2026), con la abstención también de PAN y JPP en este último; la votación final del presupuesto de 2027 está prevista el 24 de noviembre de 2026."),
 notes:[
  L3("Seats by group are the Lusa count published at the start of the legislature (June 2025), which matches the final 2025 results; the parliament's own composition page could not be opened for this update. No change of group was found up to 15 November 2026: a Chega MP who asked on 8 July 2026 to sit as non-attached withdrew the request three hours later and stayed in the group.","Les sièges par groupe sont le décompte de Lusa publié au début de la législature (juin 2025), conforme aux résultats définitifs de 2025 ; la page de composition du parlement lui-même n'a pas pu être consultée pour cette mise à jour. Aucun changement de groupe n'a été relevé jusqu'au 15 novembre 2026 : un député Chega qui avait demandé le 8 juillet 2026 à siéger comme non-inscrit a retiré sa demande trois heures plus tard et est resté dans le groupe.","Los escaños por grupo son el recuento de Lusa publicado al inicio de la legislatura (junio de 2025), que coincide con los resultados definitivos de 2025; no se pudo consultar la página de composición del propio parlamento para esta actualización. No se halló ningún cambio de grupo hasta el 15 de noviembre de 2026: un diputado de Chega que pidió el 8 de julio de 2026 pasar a no adscrito retiró la petición tres horas después y siguió en el grupo."),
  L3("Groups are ordered by the left-right positions used on the party cards. BE, PAN and JPP have no card; their place in the chart is a judgement. No breakdown of ministers by party was checked, so no cabinet chart is shown.","Les groupes sont classés selon les positions gauche-droite des fiches partis. Le BE, le PAN et JPP n'ont pas de fiche ; leur place dans le graphique relève du jugement. La répartition des ministres par parti n'a pas été vérifiée : aucun schéma du gouvernement n'est donc affiché.","Los grupos se ordenan según las posiciones izquierda-derecha de las fichas de partidos. BE, PAN y JPP no tienen ficha; su lugar en el gráfico es una estimación propia. No se comprobó el reparto de ministros por partido, por lo que no se muestra el gráfico del gabinete.")
 ]
};
// United Kingdom: who holds power (15 Nov 2026). Parliamentary system: no presidential flag.
POWER.uk={asOf:"2026-11-15",
 chamber:{name:L3("House of Commons","Chambre des communes","Cámara de los Comunes"),total:650,majority:326,
  src:"https://members.parliament.uk/parties/Commons",
  groups:[
   [L3("Your Party","Your Party","Your Party"),1,null,"out"],
   [L3("Green Party","Parti vert","Partido Verde"),5,"green","out"],
   [L3("Sinn Féin (does not take its seats)","Sinn Féin (ne siège pas)","Sinn Féin (no ocupa sus escaños)"),7,"sf","out"],
   [L3("Plaid Cymru","Plaid Cymru","Plaid Cymru"),4,"plaid","out"],
   [L3("SNP","SNP","SNP"),7,"snp","out"],
   [L3("SDLP","SDLP","SDLP"),2,null,"out"],
   [L3("Labour","Labour","Laboristas"),402,"lab","gov"],
   [L3("Liberal Democrats","Libéraux-démocrates","Liberal Demócratas"),72,"ld","out"],
   [L3("Alliance","Alliance","Alliance"),1,null,"out"],
   [L3("Ulster Unionist Party","Parti unioniste d'Ulster","Partido Unionista del Úlster"),1,null,"out"],
   [L3("Conservatives","Conservateurs","Conservadores"),116,"con","out"],
   [L3("DUP","DUP","DUP"),5,"dup","out"],
   [L3("Reform UK","Reform UK","Reform UK"),8,"reform","out"],
   [L3("Traditional Unionist Voice","Traditional Unionist Voice","Traditional Unionist Voice"),1,null,"out"],
   [L3("Restore Britain","Restore Britain","Restore Britain"),1,null,"out"],
   [L3("Independents","Indépendants","Independientes"),13,null,"out"],
   [L3("Speaker (does not vote, except to break a tie)","Président de la Chambre (ne vote pas, sauf en cas d'égalité)","Presidente de la Cámara (no vota, salvo en caso de empate)"),1,null,"out"],
   [L3("Vacant","Vacants","Vacantes"),3,null,"vac"]
  ]},
 head:L3("Head of state: King Charles III, with no political power. Prime Minister: Andy Burnham (Labour), since 20 July 2026.",
  "Chef de l'État : le roi Charles III, sans pouvoir politique. Premier ministre : Andy Burnham (Labour), depuis le 20 juillet 2026.",
  "Jefe del Estado: el rey Carlos III, sin poder político. Primer ministro: Andy Burnham (laborista), desde el 20 de julio de 2026."),
 govNote:L3("Single-party Labour government: Andy Burnham succeeded Keir Starmer as party leader and Prime Minister in July 2026 without a general election. No other party holds a ministerial post, so no cabinet chart is shown.",
  "Gouvernement travailliste homogène : Andy Burnham a succédé à Keir Starmer à la tête du parti et du gouvernement en juillet 2026, sans élections générales. Aucun autre parti n'occupe de poste ministériel : aucun schéma du gouvernement n'est donc affiché.",
  "Gobierno laborista en solitario: Andy Burnham sucedió a Keir Starmer al frente del partido y del Gobierno en julio de 2026, sin elecciones generales. Ningún otro partido ocupa cargos ministeriales, así que no se muestra el gráfico del gabinete."),
 notes:[
  L3("Seats from the official House of Commons 'state of the parties' page, consulted on 15 November 2026; the page carries no date. It does not name the 13 independents or the 3 vacant seats, and this update could not identify the vacancies. The independents include MPs who lost or gave up their party whip.",
   "Sièges tirés de la page officielle « state of the parties » de la Chambre des communes, consultée le 15 novembre 2026 ; la page n'est pas datée. Elle ne nomme ni les 13 indépendants ni les 3 sièges vacants, et cette mise à jour n'a pas pu identifier les sièges vacants. Les indépendants comprennent des députés privés de l'investiture de leur parti ou qui y ont renoncé.",
   "Escaños tomados de la página oficial «state of the parties» de la Cámara de los Comunes, consultada el 15 de noviembre de 2026; la página no lleva fecha. No nombra a los 13 independientes ni los 3 escaños vacantes, y esta actualización no pudo identificar las vacantes. Entre los independientes hay diputados que perdieron o dejaron la disciplina de su partido."),
  L3("Groups are ordered by the left-right positions used on the party cards; Your Party, the SDLP, Alliance, the UUP, the TUV, Restore Britain and the independents have no card, so their place in the chart is indicative. The majority shown is half of 650 plus one; in practice fewer votes suffice, because Sinn Féin's seven MPs do not sit and the Speaker and three deputy speakers do not normally vote.",
   "Les groupes sont classés selon les positions gauche-droite des fiches partis ; Your Party, le SDLP, Alliance, l'UUP, la TUV, Restore Britain et les indépendants n'ont pas de fiche, leur place dans le graphique est donc indicative. La majorité indiquée est la moitié de 650 plus un ; en pratique, il faut moins de voix, car les sept députés du Sinn Féin ne siègent pas et le président de la Chambre et ses trois vice-présidents ne votent normalement pas.",
   "Los grupos se ordenan según las posiciones izquierda-derecha de las fichas de partido; Your Party, el SDLP, Alliance, el UUP, la TUV, Restore Britain y los independientes no tienen ficha, así que su lugar en el gráfico es indicativo. La mayoría indicada es la mitad de 650 más uno; en la práctica bastan menos votos, porque los siete diputados del Sinn Féin no ocupan sus escaños y el presidente de la Cámara y sus tres vicepresidentes no suelen votar.")
 ]
};
POWER.israel={asOf:"2026-12-29",
 chamber:{
  name:L3("Knesset (26th)","Knesset (26e)","Knéset (26.ª)"),total:120,majority:61,
  src:"https://en.idi.org.il/israeli-elections-and-parties/elections/2026/",
  groups:[
   [L3("Joint List","Liste commune","Lista Conjunta"),11,"jointlist","out"],
   [L3("The Democrats","Les Démocrates","Los Demócratas"),8,"democrats","gov"],
   [L3("Ra'am","Ra'am","Ra'am"),8,"raam","sup"],
   [L3("Yashar!","Yashar!","Yashar!"),21,"yashar","gov"],
   [L3("Together","Ensemble","Juntos"),12,"together","gov"],
   [L3("Yisrael Beitenu","Israël Beitenou","Israel Beitenu"),7,"yisraelbeitenu","gov"],
   [L3("Likud","Likoud","Likud"),27,"likud","out"],
   [L3("UTJ (United Torah Judaism)","UTJ (Judaïsme unifié de la Torah)","UTJ (Judaísmo Unido de la Torá)"),7,"utj","gov"],
   [L3("Shas","Shas","Shas"),6,"shas","out"],
   [L3("RZP (Religious Zionist Party)","RZP (Parti sioniste religieux)","RZP (Partido Sionista Religioso)"),6,"rzp","out"],
   [L3("Otzma Yehudit","Otzma Yehudit","Otzma Yehudit"),7,"otzma","out"]
  ]
 },
 head:L3("President: Isaac Herzog, since July 2021. Prime Minister: Gadi Eisenkot (Yashar!), sworn in on 10 December 2026 after the Knesset approved his government by 58 votes to 50.","Président : Isaac Herzog, depuis juillet 2021. Premier ministre : Gadi Eisenkot (Yashar!), qui a prêté serment le 10 décembre 2026 après l'approbation de son gouvernement par la Knesset par 58 voix contre 50.","Presidente: Isaac Herzog, desde julio de 2021. Primer ministro: Gadi Eisenkot (Yashar!), que juró el cargo el 10 de diciembre de 2026 tras la aprobación de su gobierno por la Knéset por 58 votos contra 50."),
 govNote:L3("Minority government: the coalition comprises Yashar!, Beyachad, Yisrael Beytenu, Yesh Atid, the Democrats and United Torah Judaism; Ra'am backs it from outside. Six Beyachad MKs elected on the 'Together' list joined Yashar! in December, and Naftali Bennett voted against the government, so the seat counts shown (certified October results) no longer match the factions exactly.","Gouvernement minoritaire : la coalition réunit Yashar!, Beyachad, Israël Beytenou, Yesh Atid, les Démocrates et le Judaïsme unifié de la Torah ; Ra'am la soutient de l'extérieur. Six députés de Beyachad élus sur la liste « Ensemble » ont rejoint Yashar! en décembre, et Naftali Bennett a voté contre le gouvernement : les sièges affichés (résultats certifiés d'octobre) ne correspondent donc plus exactement aux groupes.","Gobierno en minoría: la coalición reúne a Yashar!, Beyachad, Israel Beitenu, Yesh Atid, los Demócratas y Judaísmo Unido de la Torá; Ra'am la apoya desde fuera. Seis diputados de Beyachad elegidos en la lista «Juntos» se unieron a Yashar! en diciembre, y Naftali Bennett votó en contra del gobierno, por lo que los escaños mostrados (resultados certificados de octubre) ya no coinciden exactamente con los grupos."),
 notes:[
  L3("Seats from the certified results of the 27 October 2026 election, as published by the Israel Democracy Institute (consulted on 22 November 2026). Groups are ordered by the left-right positions used on the party cards.","Sièges tirés des résultats certifiés du scrutin du 27 octobre 2026, publiés par l'Israel Democracy Institute (consultés le 22 novembre 2026). Les groupes sont classés selon les positions gauche-droite des fiches.","Escaños según los resultados certificados de las elecciones del 27 de octubre de 2026, publicados por el Israel Democracy Institute (consultados el 22 de noviembre de 2026). Los grupos se ordenan según las posiciones izquierda-derecha de las fichas."),
  L3("'In government' means the parties of the coalition sworn in on 10 December 2026, according to Kan; 'support' means Ra'am, which voted for the government without joining it.","« Au gouvernement » désigne les partis de la coalition investie le 10 décembre 2026, selon Kan ; « soutien » désigne Ra'am, qui a voté pour le gouvernement sans y entrer.","«En el Gobierno» designa a los partidos de la coalición investida el 10 de diciembre de 2026, según Kan; «apoyo» designa a Ra'am, que votó a favor del gobierno sin entrar en él.")
 ]
};
// United States: who holds power (8 Dec 2026). Presidential system. Outgoing House (119th Congress) until 3 Jan 2027; House Radio-TV Gallery party breakdown, last updated 30 Nov 2026.
POWER.usa={asOf:"2026-12-08",presidential:1,
 chamber:{name:L3("House of Representatives (119th Congress, until 3 January 2027)","Chambre des représentants (119e Congrès, jusqu'au 3 janvier 2027)","Cámara de Representantes (119.º Congreso, hasta el 3 de enero de 2027)"),total:435,majority:218,
  src:"https://radiotv.house.gov/house-data/party-breakdown",
  groups:[
   [L3("Democrats","Démocrates","Demócratas"),214,"dem","out"],
   [L3("Independent","Indépendant","Independiente"),1,null,"out"],
   [L3("Republicans","Républicains","Republicanos"),218,"gop","gov"],
   [L3("Vacant","Vacants","Vacantes"),2,null,"vac"]
  ]},
 head:L3("President: Donald Trump (Republican), since 20 January 2025. Vice President: JD Vance.","Président : Donald Trump (républicain), depuis le 20 janvier 2025. Vice-président : JD Vance.","Presidente: Donald Trump (republicano), desde el 20 de enero de 2025. Vicepresidente: JD Vance."),
 govNote:L3("The President's party, the Republicans, holds 218 of the 435 House seats, exactly the absolute majority. In a presidential system the government does not need the chamber's confidence to stay in office, but it needs Congress to pass laws and the budget. In the Senate, Republicans hold 53 of 100 seats, against 45 Democrats and 2 independents.","Le parti du président, les républicains, détient 218 des 435 sièges de la Chambre, soit exactement la majorité absolue. En régime présidentiel, le gouvernement n'a pas besoin de la confiance de la chambre pour rester en place, mais il a besoin du Congrès pour faire voter les lois et le budget. Au Sénat, les républicains ont 53 sièges sur 100, contre 45 démocrates et 2 indépendants.","El partido del presidente, el republicano, tiene 218 de los 435 escaños de la Cámara, exactamente la mayoría absoluta. En un régimen presidencial el gobierno no necesita la confianza de la cámara para seguir en funciones, pero necesita al Congreso para aprobar las leyes y el presupuesto. En el Senado, los republicanos tienen 53 de 100 escaños, frente a 45 demócratas y 2 independientes."),
 notes:[
  L3("House: party breakdown of the House Radio-TV Correspondents' Gallery, last updated on 30 November 2026. The two vacant seats are Texas's 23rd district (resignation on 14 April 2026) and Florida's 20th (resignation on 21 April 2026), according to the Clerk of the House. The independent member has no card; his place in the chart is indicative. Senate: Senate party division table for the 119th Congress.","Chambre : décompte par parti de la galerie de presse radio-télévision de la Chambre, mis à jour le 30 novembre 2026. Les deux sièges vacants sont ceux du 23e district du Texas (démission le 14 avril 2026) et du 20e district de Floride (démission le 21 avril 2026), selon le greffe de la Chambre. Le député indépendant n'a pas de fiche ; sa place dans le schéma est indicative. Sénat : tableau de la répartition par parti du Sénat pour le 119e Congrès.","Cámara: recuento por partido de la galería de prensa de radio y televisión de la Cámara, actualizado el 30 de noviembre de 2026. Los dos escaños vacantes son los del distrito 23 de Texas (dimisión el 14 de abril de 2026) y el distrito 20 de Florida (dimisión el 21 de abril de 2026), según la secretaría de la Cámara. El representante independiente no tiene ficha; su lugar en el gráfico es indicativo. Senado: tabla de la distribución por partidos del Senado para el 119.º Congreso."),
  L3("The Congress elected on 3 November 2026 takes office on 3 January 2027; according to AP race calls, Democrats won both chambers (see the party cards). No Cabinet split is shown: members of Congress cannot hold executive office, and the President appoints the Cabinet with the Senate's consent.","Le Congrès élu le 3 novembre 2026 entre en fonctions le 3 janvier 2027 ; selon les résultats attribués par l'AP, les démocrates ont remporté les deux chambres (voir les fiches des partis). La composition du cabinet n'est pas détaillée : les membres du Congrès ne peuvent pas exercer de fonction exécutive, et le président nomme son cabinet avec l'accord du Sénat.","El Congreso elegido el 3 de noviembre de 2026 asume el 3 de enero de 2027; según los resultados declarados por AP, los demócratas ganaron las dos cámaras (véanse las fichas de los partidos). No se desglosa el gabinete: los miembros del Congreso no pueden ejercer cargos ejecutivos, y el presidente nombra su gabinete con el acuerdo del Senado.")
 ]
};
// Austria: who holds power (8 Dec 2026). Parliamentary system: no presidential flag.
POWER.austria={asOf:"2026-12-08",
 chamber:{name:L3("Nationalrat (28th legislative period, elected 29 September 2024)","Nationalrat (28e législature, élu le 29 septembre 2024)","Nationalrat (XXVIII legislatura, elegido el 29 de septiembre de 2024)"),total:183,majority:92,
  src:"https://www.parlament.gv.at/dokument/swbrett/zusd/AmtlichesVerzges.pdf",
  groups:[
   [L3("Greens (Grüne)","Verts (Grüne)","Verdes (Grüne)"),16,"gruene","out"],
   [L3("SPÖ","SPÖ","SPÖ"),41,"spoe","gov"],
   [L3("NEOS","NEOS","NEOS"),17,"neos","gov"],
   [L3("Non-attached (Veit Dengler, ex-NEOS)","Non-inscrit (Veit Dengler, ex-NEOS)","No adscrito (Veit Dengler, ex-NEOS)"),1,null,"out"],
   [L3("ÖVP","ÖVP","ÖVP"),51,"oevp","gov"],
   [L3("FPÖ","FPÖ","FPÖ"),57,"fpoe","out"]
  ]},
 cabinet:{name:L3("Stocker government (ÖVP-SPÖ-NEOS, since 3 March 2025)","Gouvernement Stocker (ÖVP-SPÖ-NEOS, depuis le 3 mars 2025)","Gobierno Stocker (ÖVP-SPÖ-NEOS, desde el 3 de marzo de 2025)"),total:14,
  src:"https://orf.at/stories/3386514/",
  parts:[
   [L3("SPÖ (incl. Vice-Chancellor Andreas Babler)","SPÖ (dont le vice-chancelier Andreas Babler)","SPÖ (incl. el vicecanciller Andreas Babler)"),6,"spoe","gov"],
   [L3("NEOS (incl. Foreign Minister Beate Meinl-Reisinger)","NEOS (dont la ministre des Affaires étrangères Beate Meinl-Reisinger)","NEOS (incl. la ministra de Exteriores Beate Meinl-Reisinger)"),2,"neos","gov"],
   [L3("ÖVP (incl. Chancellor Christian Stocker)","ÖVP (dont le chancelier Christian Stocker)","ÖVP (incl. el canciller Christian Stocker)"),6,"oevp","gov"]
  ]},
 head:L3("Federal President: Alexander Van der Bellen, directly elected; he appoints the Chancellor and, on the Chancellor's proposal, the ministers. Chancellor: Christian Stocker (ÖVP), since 3 March 2025.",
  "Président fédéral : Alexander Van der Bellen, élu au suffrage direct ; il nomme le chancelier et, sur sa proposition, les ministres. Chancelier : Christian Stocker (ÖVP), depuis le 3 mars 2025.",
  "Presidente federal: Alexander Van der Bellen, elegido por sufragio directo; nombra al canciller y, a propuesta de este, a los ministros. Canciller: Christian Stocker (ÖVP), desde el 3 de marzo de 2025."),
 notes:[
  L3("Seats: official directory of the Nationalrat's members as of 25 November 2026 (FPÖ 57, ÖVP 51, SPÖ 41, NEOS 17, Greens 16, one without a club). NEOS expelled Veit Dengler from its club and party on 9 July 2026; he kept his seat as an independent member, so the coalition holds 109 seats instead of the 110 won in 2024. He has no card; his place in the chart is indicative.",
   "Sièges : répertoire officiel des membres du Nationalrat au 25 novembre 2026 (FPÖ 57, ÖVP 51, SPÖ 41, NEOS 17, Verts 16, un sans groupe). Les NEOS ont exclu Veit Dengler de leur groupe et de leur parti le 9 juillet 2026 ; il a gardé son siège comme député indépendant, si bien que la coalition détient 109 sièges au lieu des 110 obtenus en 2024. Il n'a pas de fiche ; sa place dans le graphique est indicative.",
   "Escaños: directorio oficial de los miembros del Nationalrat a 25 de noviembre de 2026 (FPÖ 57, ÖVP 51, SPÖ 41, NEOS 17, Verdes 16, uno sin grupo). NEOS expulsó a Veit Dengler de su grupo y de su partido el 9 de julio de 2026; conservó su escaño como diputado independiente, por lo que la coalición tiene 109 escaños en lugar de los 110 obtenidos en 2024. No tiene ficha; su lugar en el gráfico es indicativo."),
  L3("Government: the 14 ministers, counted by the party team that put them forward at the swearing-in on 3 March 2025 (ORF). Parliament's list of the federal government, last changed on 3 October 2026, names the same people; Claudia Plakolm (ÖVP) now goes by Claudia Bauer. The seven state secretaries (ÖVP 3, SPÖ 3, NEOS 1) are not counted.",
   "Gouvernement : les 14 ministres, comptés selon l'équipe de parti qui les a proposés lors de l'assermentation du 3 mars 2025 (ORF). La liste du gouvernement fédéral publiée par le Parlement, modifiée pour la dernière fois le 3 octobre 2026, nomme les mêmes personnes ; Claudia Plakolm (ÖVP) porte désormais le nom de Claudia Bauer. Les sept secrétaires d'État (ÖVP 3, SPÖ 3, NEOS 1) ne sont pas comptés.",
   "Gobierno: los 14 ministros, contados según el equipo de partido que los propuso en la jura del 3 de marzo de 2025 (ORF). La lista del Gobierno federal publicada por el Parlamento, modificada por última vez el 3 de octubre de 2026, nombra a las mismas personas; Claudia Plakolm (ÖVP) se llama ahora Claudia Bauer. No se cuentan los siete secretarios de Estado (ÖVP 3, SPÖ 3, NEOS 1).")
 ]
};
// Czechia: who holds power (8 Dec 2026). Parliamentary system: no presidential flag.
POWER.czechia={asOf:"2026-12-08",
 chamber:{name:L3("Chamber of Deputies (elected 3-4 October 2025)","Chambre des députés (élue les 3 et 4 octobre 2025)","Cámara de Diputados (elegida el 3 y 4 de octubre de 2025)"),total:200,majority:101,
  src:"https://www.psp.cz/sqw/text/snem.sqw?id=165",
  groups:[
   [L3("Pirates (incl. 2 Greens)","Pirates (dont 2 Verts)","Piratas (incl. 2 Verdes)"),18,"pirati","out"],
   [L3("STAN","STAN","STAN"),22,"stan","out"],
   [L3("KDU-ČSL","KDU-ČSL","KDU-ČSL"),16,"kdu","out"],
   [L3("ANO","ANO","ANO"),79,"ano","gov"],
   [L3("Non-attached (David Pražák, ex-ANO)","Non-inscrit (David Pražák, ex-ANO)","No adscrito (David Pražák, ex-ANO)"),1,null,"out"],
   [L3("TOP 09","TOP 09","TOP 09"),9,"top09","out"],
   [L3("ODS","ODS","ODS"),27,"ods","out"],
   [L3("Motoristé sobě","Motoristé sobě","Motoristé sobě"),13,"motoriste","gov"],
   [L3("SPD","SPD","SPD"),15,"spd","gov"]
  ]},
 cabinet:{name:L3("Babiš government (ANO-SPD-Motoristé, since December 2025)","Gouvernement Babiš (ANO-SPD-Motoristé, depuis décembre 2025)","Gobierno Babiš (ANO-SPD-Motoristé, desde diciembre de 2025)"),total:16,
  src:"https://vlada.gov.cz/en/clenove-vlady/ministri/",
  parts:[
   [L3("ANO (incl. Prime Minister Andrej Babiš)","ANO (dont le Premier ministre Andrej Babiš)","ANO (incl. el primer ministro Andrej Babiš)"),9,"ano","gov"],
   [L3("Motoristé sobě (incl. Foreign Minister Petr Macinka)","Motoristé sobě (dont le ministre des Affaires étrangères Petr Macinka)","Motoristé sobě (incl. el ministro de Exteriores Petr Macinka)"),4,"motoriste","gov"],
   [L3("Nominated by SPD (incl. Defence Minister Jaromír Zůna)","Proposés par le SPD (dont le ministre de la Défense Jaromír Zůna)","Propuestos por el SPD (incl. el ministro de Defensa Jaromír Zůna)"),3,"spd","gov"]
  ]},
 head:L3("President: Petr Pavel, directly elected for five years; he appoints the Prime Minister and, on the Prime Minister's proposal, the ministers. Prime Minister: Andrej Babiš (ANO), since December 2025; the government won the Chamber's confidence on 15 January 2026 with the 108 coalition votes.",
  "Président : Petr Pavel, élu au suffrage direct pour cinq ans ; il nomme le Premier ministre et, sur sa proposition, les ministres. Premier ministre : Andrej Babiš (ANO), depuis décembre 2025 ; le gouvernement a obtenu la confiance de la Chambre le 15 janvier 2026 avec les 108 voix de la coalition.",
  "Presidente: Petr Pavel, elegido por sufragio directo para cinco años; nombra al primer ministro y, a propuesta de este, a los ministros. Primer ministro: Andrej Babiš (ANO), desde diciembre de 2025; el Gobierno obtuvo la confianza de la Cámara el 15 de enero de 2026 con los 108 votos de la coalición."),
 notes:[
  L3("Seats: the Chamber's official list of members on 24 October 2026 (ANO 80, ODS 27, STAN 22, Pirates 18, KDU-ČSL 16, SPD 15, Motoristé 13, TOP 09 9), then one change: David Pražák left ANO at the end of October 2026 and stayed in the Chamber as a non-attached deputy (ČTK via CNN Prima News, 27 October; Seznam Zprávy, 6 December: he is the only one). The coalition clubs now hold 107 seats instead of the 108 won in 2025. He has no card; his place in the chart is indicative.",
   "Sièges : liste officielle des députés au 24 octobre 2026 (ANO 80, ODS 27, STAN 22, Pirates 18, KDU-ČSL 16, SPD 15, Motoristé 13, TOP 09 9), puis un changement : David Pražák a quitté l'ANO fin octobre 2026 et reste à la Chambre comme député non inscrit (ČTK via CNN Prima News, 27 octobre ; Seznam Zprávy, 6 décembre : il est le seul). Les groupes de la coalition comptent désormais 107 sièges au lieu des 108 obtenus en 2025. Il n'a pas de fiche ; sa place dans le graphique est indicative.",
   "Escaños: lista oficial de diputados a 24 de octubre de 2026 (ANO 80, ODS 27, STAN 22, Piratas 18, KDU-ČSL 16, SPD 15, Motoristé 13, TOP 09 9), y después un cambio: David Pražák dejó ANO a finales de octubre de 2026 y sigue en la Cámara como diputado no adscrito (ČTK vía CNN Prima News, 27 de octubre; Seznam Zprávy, 6 de diciembre: es el único). Los grupos de la coalición suman ahora 107 escaños en lugar de los 108 obtenidos en 2025. No tiene ficha; su lugar en el gráfico es indicativo."),
  L3("Government: the Prime Minister and the 15 ministers listed by the Government Office (December 2026), counted by the party that nominated them (CNN Prima News, 15 December 2025): ANO 9, including Health Minister Adam Vojtěch, put forward by ANO; SPD 3; Motoristé 4, including Environment Minister Igor Červený, appointed on 23 February 2026 after the President refused to appoint Filip Turek.",
   "Gouvernement : le Premier ministre et les 15 ministres listés par l'Office du gouvernement (décembre 2026), comptés selon le parti qui les a proposés (CNN Prima News, 15 décembre 2025) : ANO 9, dont le ministre de la Santé Adam Vojtěch, proposé par l'ANO ; SPD 3 ; Motoristé 4, dont le ministre de l'Environnement Igor Červený, nommé le 23 février 2026 après le refus du président de nommer Filip Turek.",
   "Gobierno: el primer ministro y los 15 ministros que enumera la Oficina del Gobierno (diciembre de 2026), contados según el partido que los propuso (CNN Prima News, 15 de diciembre de 2025): ANO 9, incluido el ministro de Sanidad Adam Vojtěch, propuesto por ANO; SPD 3; Motoristé 4, incluido el ministro de Medio Ambiente Igor Červený, nombrado el 23 de febrero de 2026 después de que el presidente se negara a nombrar a Filip Turek.")
 ]
};
POWER.hungary={asOf:"2026-12-08",
 chamber:{name:L3("National Assembly (Országgyűlés, elected 12 April 2026)","Assemblée nationale (Országgyűlés, élue le 12 avril 2026)","Asamblea Nacional (Országgyűlés, elegida el 12 de abril de 2026)"),total:199,majority:100,
  src:"https://telex.hu/belfold/2026/04/27/parlamenti-kepviselok-keret-tiszteletdij-frakcio-tamogatas-tisza-part-fidesz",
  groups:[
   [L3("Tisza","Tisza","Tisza"),141,"tisza","gov"],
   [L3("Fidesz","Fidesz","Fidesz"),44,"fidesz","out"],
   [L3("KDNP (joint list with Fidesz)","KDNP (liste commune avec le Fidesz)","KDNP (lista conjunta con el Fidesz)"),8,"fidesz","out"],
   [L3("Mi Hazánk","Mi Hazánk","Mi Hazánk"),6,"mihazank","out"]
  ]},
 cabinet:{name:L3("Magyar government (Tisza, since May 2026)","Gouvernement Magyar (Tisza, depuis mai 2026)","Gobierno de Magyar (Tisza, desde mayo de 2026)"),total:17,
  src:"https://telex.hu/belfold/2026/05/12/felallt-magyar-peter-vezetesevel-az-uj-kormany",
  parts:[
   [L3("Tisza: Prime Minister Péter Magyar and 16 ministers","Tisza : le Premier ministre Péter Magyar et 16 ministres","Tisza: el primer ministro Péter Magyar y 16 ministros"),17,"tisza","gov"]
  ]},
 head:L3("President: András Baka, elected by Parliament on 11 August 2026 by 140 votes to 6, in office since 19 August; he can return a law to Parliament once or refer it to the Constitutional Court. Prime Minister: Péter Magyar (Tisza), elected by Parliament on 9 May 2026 by 140 votes to 54.",
  "Président : András Baka, élu par le Parlement le 11 août 2026 par 140 voix contre 6, en fonction depuis le 19 août ; il peut renvoyer une loi une fois au Parlement ou la soumettre à la Cour constitutionnelle. Premier ministre : Péter Magyar (Tisza), élu par le Parlement le 9 mai 2026 par 140 voix contre 54.",
  "Presidente: András Baka, elegido por el Parlamento el 11 de agosto de 2026 por 140 votos a 6, en el cargo desde el 19 de agosto; puede devolver una ley una vez al Parlamento o enviarla al Tribunal Constitucional. Primer ministro: Péter Magyar (Tisza), elegido por el Parlamento el 9 de mayo de 2026 por 140 votos a 54."),
 notes:[
  L3("Seats: group sizes announced when the new parliament was formed (Telex, 27 April 2026): Tisza 141, Fidesz 44, KDNP 8, Mi Hazánk 6. Fidesz and KDNP ran on a joint list and share one card, but sit as two groups; Bence Rétvári leads the KDNP group (Telex, 16 November 2026). The parliament's website could not be read automatically, so any later change of group is not shown.",
   "Sièges : effectifs des groupes annoncés à la formation du nouveau Parlement (Telex, 27 avril 2026) : Tisza 141, Fidesz 44, KDNP 8, Mi Hazánk 6. Le Fidesz et le KDNP se sont présentés sur une liste commune et partagent une fiche, mais siègent en deux groupes ; Bence Rétvári dirige le groupe KDNP (Telex, 16 novembre 2026). Le site du Parlement n'a pas pu être lu automatiquement : un éventuel changement de groupe ultérieur n'apparaît pas.",
   "Escaños: tamaño de los grupos anunciado al constituirse el nuevo Parlamento (Telex, 27 de abril de 2026): Tisza 141, Fidesz 44, KDNP 8, Mi Hazánk 6. Fidesz y KDNP concurrieron en una lista conjunta y comparten ficha, pero forman dos grupos; Bence Rétvári dirige el grupo del KDNP (Telex, 16 de noviembre de 2026). La web del Parlamento no pudo leerse de forma automática, así que no aparece ningún cambio de grupo posterior."),
  L3("Government: the Prime Minister and the 16 ministers sworn in on 12 May 2026 (Telex). Tisza governs alone; Telex does not give each minister's party membership, so all are counted under Tisza.",
   "Gouvernement : le Premier ministre et les 16 ministres assermentés le 12 mai 2026 (Telex). Tisza gouverne seul ; Telex n'indique pas l'appartenance partisane de chaque ministre, tous sont donc comptés sous Tisza.",
   "Gobierno: el primer ministro y los 16 ministros que juraron el 12 de mayo de 2026 (Telex). Tisza gobierna en solitario; Telex no indica la afiliación de cada ministro, así que todos se cuentan bajo Tisza.")
 ]
};
// Romania: who holds power (8 Dec 2026). Semi-presidential system like France: no presidential flag.
// The Chamber of Deputies' group page could not be read; the chart shows the Senate (official list of groups).
POWER.romania={asOf:"2026-12-08",
 chamber:{name:L3("Senate (elected 1 December 2024)","Sénat (élu le 1er décembre 2024)","Senado (elegido el 1 de diciembre de 2024)"),total:134,majority:68,
  src:"https://www.senat.ro/EnumGrupuri.aspx",
  groups:[
   [L3("PSD","PSD","PSD"),44,"psd","gov"],
   [L3("USR","USR","USR"),18,"usr","out"],
   [L3("UDMR","UDMR","UDMR"),10,"udmr","out"],
   [L3("PNL","PNL","PNL"),25,"pnl","out"],
   [L3("Non-affiliated senators","Sénateurs non affiliés","Senadores no adscritos"),7,null,"out"],
   [L3("AUR","AUR","AUR"),30,"aur","out"]
  ]},
 cabinet:{name:L3("Niculescu government (PSD and independents, since 20 October 2026)","Gouvernement Niculescu (PSD et indépendants, depuis le 20 octobre 2026)","Gobierno Niculescu (PSD e independientes, desde el 20 de octubre de 2026)"),total:18,
  src:"https://www.digi24.ro/stiri/actualitate/politica/nicusor-dan-a-semnat-decretul-de-numire-a-guvernului-niculescu-costreie-si-neculaescu-eliberati-din-functiile-anterioare-4001119",
  parts:[
   [L3("PSD (incl. Deputy Prime Minister and Interior Minister Marian Neacșu)","PSD (dont le vice-Premier ministre et ministre de l'Intérieur Marian Neacșu)","PSD (incl. el vice primer ministro y ministro del Interior Marian Neacșu)"),12,"psd","gov"],
   [L3("Independents (incl. Prime Minister Luca Niculescu and Finance Minister Alexandru Nazare)","Indépendants (dont le Premier ministre Luca Niculescu et le ministre des Finances Alexandru Nazare)","Independientes (incl. el primer ministro Luca Niculescu y el ministro de Hacienda Alexandru Nazare)"),6,null,"gov"]
  ]},
 head:L3("President: Nicușor Dan, directly elected in May 2025 for five years; he designates the Prime Minister. Prime Minister: Luca Niculescu (independent), since 20 October 2026. The government needs the confidence of the Chamber of Deputies and the Senate sitting together: it won 280 votes, with 233 needed.",
  "Président : Nicușor Dan, élu au suffrage direct en mai 2025 pour cinq ans ; il désigne le Premier ministre. Premier ministre : Luca Niculescu (indépendant), depuis le 20 octobre 2026. Le gouvernement doit obtenir la confiance de la Chambre des députés et du Sénat réunis : il a obtenu 280 voix, pour 233 nécessaires.",
  "Presidente: Nicușor Dan, elegido por sufragio directo en mayo de 2025 para cinco años; designa al primer ministro. Primer ministro: Luca Niculescu (independiente), desde el 20 de octubre de 2026. El Gobierno necesita la confianza de la Cámara de Diputados y el Senado reunidos: obtuvo 280 votos, cuando hacían falta 233."),
 notes:[
  L3("Why the Senate: the government is invested by both chambers together (331 deputies and 134 senators), and the Chamber of Deputies' official page of groups could not be read by our tools. Seats: the Senate's official list of groups, which gives no date (consulted on 8 December 2026). PSD now has 44 senators, against 37 elected in 2024; the 7 non-affiliated senators have no card and their place in the chart is indicative.",
   "Pourquoi le Sénat : le gouvernement est investi par les deux chambres réunies (331 députés et 134 sénateurs), et la page officielle des groupes de la Chambre des députés n'a pas pu être lue par nos outils. Sièges : liste officielle des groupes du Sénat, non datée (consultée le 8 décembre 2026). Le PSD compte désormais 44 sénateurs, contre 37 élus en 2024 ; les 7 sénateurs non affiliés n'ont pas de fiche et leur place dans le graphique est indicative.",
   "Por qué el Senado: el Gobierno lo invisten las dos cámaras reunidas (331 diputados y 134 senadores), y nuestras herramientas no pudieron leer la página oficial de grupos de la Cámara de Diputados. Escaños: lista oficial de grupos del Senado, sin fecha (consultada el 8 de diciembre de 2026). El PSD tiene ahora 44 senadores, frente a los 37 elegidos en 2024; los 7 senadores no adscritos no tienen ficha y su lugar en el gráfico es indicativo."),
  L3("Outside the government: PNL, UDMR and the national minorities voted for the cabinet and stay outside it (Radio Romania International, 21 October 2026); PNL signed an agreement not to file or vote for a censure motion before 1 March 2027, unless the agreement is breached (Digi24). AUR and USR voted against. The chart shows only who is in the government.",
   "Hors du gouvernement : le PNL, l'UDMR et les minorités nationales ont voté pour le cabinet sans y entrer (Radio Roumanie Internationale, 21 octobre 2026) ; le PNL a signé un accord par lequel il s'engage à ne déposer ni voter de motion de censure avant le 1er mars 2027, sauf manquement à l'accord (Digi24). L'AUR et l'USR ont voté contre. Le graphique indique seulement qui est au gouvernement.",
   "Fuera del Gobierno: el PNL, la UDMR y las minorías nacionales votaron a favor del gabinete sin entrar en él (Radio Rumanía Internacional, 21 de octubre de 2026); el PNL firmó un acuerdo por el que se compromete a no presentar ni votar una moción de censura antes del 1 de marzo de 2027, salvo incumplimiento del acuerdo (Digi24). AUR y USR votaron en contra. El gráfico solo indica quién está en el Gobierno."),
  L3("Government: the Prime Minister and the ministers named in the appointment decree of 20 October 2026 (Digi24): 12 PSD, including one delegate minister, and 7 independents. Energy Minister Dumitru Chisăliță (independent) resigned on 6 December 2026 and the Prime Minister holds the post in the interim, so 18 members are counted.",
   "Gouvernement : le Premier ministre et les ministres nommés par le décret du 20 octobre 2026 (Digi24) : 12 PSD, dont un ministre délégué, et 7 indépendants. Le ministre de l'Énergie Dumitru Chisăliță (indépendant) a démissionné le 6 décembre 2026 et le Premier ministre assure l'intérim : 18 membres sont donc comptés.",
   "Gobierno: el primer ministro y los ministros nombrados por el decreto del 20 de octubre de 2026 (Digi24): 12 del PSD, incluido un ministro delegado, y 7 independientes. El ministro de Energía Dumitru Chisăliță (independiente) dimitió el 6 de diciembre de 2026 y el primer ministro ocupa el cargo de forma interina, por lo que se cuentan 18 miembros.")
 ]
};
// Colombia: who holds power (9 Dec 2026). Presidential system.
POWER.colombia={asOf:"2026-12-09",presidential:1,
 chamber:{name:L3("Senate (2026-2030, installed 20 July 2026)","Sénat (2026-2030, installé le 20 juillet 2026)","Senado (2026-2030, instalado el 20 de julio de 2026)"),total:103,majority:52,
  src:"https://www.eluniversal.com.co/politica/2026/07/14/cne-confirma-la-lista-oficial-de-los-senadores-para-el-periodo-2026-2030/",
  groups:[
   [L3("Pacto Histórico (incl. Iván Cepeda's opposition-statute seat)","Pacto Histórico (dont le siège d'Iván Cepeda au titre du statut de l'opposition)","Pacto Histórico (incl. la curul de Iván Cepeda por el Estatuto de la Oposición)"),26,"pacto","out"],
   [L3("Alianza por Colombia (Alianza Verde list)","Alianza por Colombia (liste de l'Alianza Verde)","Alianza por Colombia (lista de Alianza Verde)"),11,"verde","out"],
   [L3("Indigenous seats (MAIS, AICO)","Sièges autochtones (MAIS, AICO)","Curules indígenas (MAIS, AICO)"),2,null,"out"],
   [L3("Ahora Colombia","Ahora Colombia","Ahora Colombia"),5,"ahora","out"],
   [L3("Liberal Party","Parti libéral","Partido Liberal"),13,"liberal","gov"],
   [L3("La U","La U","La U"),8,"lau","gov"],
   [L3("Cambio Radical–ALMA","Cambio Radical–ALMA","Cambio Radical–ALMA"),7,"cambio","gov"],
   [L3("Conservative Party","Parti conservateur","Partido Conservador"),10,"conservador","gov"],
   [L3("Centro Democrático","Centro Democrático","Centro Democrático"),17,"cd","gov"],
   [L3("Salvación Nacional","Salvación Nacional","Salvación Nacional"),4,"salvacion","gov"]
  ]},
 head:L3("President: Abelardo de la Espriella, head of state and government since 7 August 2026; he has no party of his own in Congress. Vice-President: José Manuel Restrepo.","Président : Abelardo de la Espriella, chef de l'État et du gouvernement depuis le 7 août 2026 ; il n'a pas de parti au Congrès. Vice-président : José Manuel Restrepo.","Presidente: Abelardo de la Espriella, jefe de Estado y de Gobierno desde el 7 de agosto de 2026; no tiene partido propio en el Congreso. Vicepresidente: José Manuel Restrepo."),
 notes:[
  L3("Seats: Senate list confirmed by the National Electoral Council on 14 July 2026 (El Universal), 103 seats: 100 from the national constituency, 2 indigenous seats (MAIS and AICO, no card, place in the chart indicative) and the seat given to Iván Cepeda, runner-up in the presidential election, under the opposition statute. The Senate's own page of 27 June 2026 gave Alianza por Colombia 10 seats and La U 9; the confirmed list gives 11 and 8.","Sièges : liste du Sénat confirmée par le Conseil national électoral le 14 juillet 2026 (El Universal), 103 sièges : 100 de la circonscription nationale, 2 sièges autochtones (MAIS et AICO, sans fiche, place indicative dans le graphique) et le siège attribué à Iván Cepeda, finaliste de la présidentielle, au titre du statut de l'opposition. La page du Sénat du 27 juin 2026 donnait 10 sièges à Alianza por Colombia et 9 à La U ; la liste confirmée en donne 11 et 8.","Escaños: lista del Senado confirmada por el Consejo Nacional Electoral el 14 de julio de 2026 (El Universal), 103 curules: 100 de la circunscripción nacional, 2 indígenas (MAIS y AICO, sin ficha, lugar indicativo en el gráfico) y la curul de Iván Cepeda, segundo en la elección presidencial, por el Estatuto de la Oposición. La página del Senado del 27 de junio de 2026 daba 10 curules a Alianza por Colombia y 9 a La U; la lista confirmada da 11 y 8."),
  L3("“In government”: the six parties that declared themselves government parties under the opposition statute (El Universal, 8 September 2026). Within the Alianza por Colombia list, Alianza Verde chose to be independent (34 votes to 8) and En Marcha joined the opposition, while ASI, Partido Demócrata and Colombia Renaciente declared for the government; their senators are not counted separately here. The declaration does not bind each senator: in July 2026 the candidate backed by the president-elect lost the Senate presidency, 45 votes to 56.","« Au gouvernement » : les six partis qui se sont déclarés partis de gouvernement selon le statut de l'opposition (El Universal, 8 septembre 2026). Dans la liste Alianza por Colombia, l'Alianza Verde a choisi l'indépendance (34 voix contre 8) et En Marcha l'opposition, tandis que l'ASI, le Partido Demócrata et Colombia Renaciente se sont déclarés pour le gouvernement ; leurs sénateurs ne sont pas comptés à part ici. Cette déclaration n'engage pas chaque sénateur : en juillet 2026, le candidat soutenu par le président élu a perdu la présidence du Sénat, par 45 voix contre 56.","«En el gobierno»: los seis partidos que se declararon de gobierno según el Estatuto de la Oposición (El Universal, 8 de septiembre de 2026). Dentro de la lista Alianza por Colombia, Alianza Verde optó por la independencia (34 votos contra 8) y En Marcha por la oposición, mientras que ASI, el Partido Demócrata y Colombia Renaciente se declararon de gobierno; sus senadores no se cuentan aparte aquí. La declaración no obliga a cada senador: en julio de 2026 el candidato respaldado por el presidente electo perdió la presidencia del Senado por 45 votos contra 56."),
  L3("The Chamber of Representatives (183 seats) is not shown: many of its seats were won on departmental coalition lists, and the party counts published for it differ from one source to another. No breakdown of the 18 ministers by party is shown, as no source found lists them by party.","La Chambre des représentants (183 sièges) n'est pas représentée : beaucoup de ses sièges ont été gagnés sur des listes de coalition départementales, et les décomptes par parti publiés diffèrent d'une source à l'autre. Aucune répartition des 18 ministres par parti n'est affichée, faute de source qui les classe par parti.","La Cámara de Representantes (183 curules) no se muestra: muchas de sus curules se ganaron en listas de coalición departamentales, y los recuentos por partido publicados difieren de una fuente a otra. No se muestra un desglose de los 18 ministros por partido, porque ninguna fuente encontrada los clasifica por partido.")
 ]
};
// Australia: who holds power (9 Dec 2026). Parliamentary system; the Labor Party governs alone.
POWER.australia={asOf:"2026-12-09",
 chamber:{name:L3("House of Representatives (48th Parliament, elected 3 May 2025)","Chambre des représentants (48e législature, élue le 3 mai 2025)","Cámara de Representantes (48.ª legislatura, elegida el 3 de mayo de 2025)"),total:150,majority:76,
  src:"https://peo.gov.au/understand-our-parliament/parliament-and-its-people/house-of-representatives/house-of-representatives-current-numbers",
  groups:[
   [L3("Greens","Verts","Verdes"),1,"greens","out"],
   [L3("Labor","Labor","Laborismo"),94,"alp","gov"],
   [L3("Independents","Indépendants","Independientes"),10,null,"out"],
   [L3("Centre Alliance","Centre Alliance","Centre Alliance"),1,null,"out"],
   [L3("Katter's Australian Party","Katter's Australian Party","Katter's Australian Party"),1,null,"out"],
   [L3("Coalition (Liberal, Liberal National Party of Queensland, Nationals)","Coalition (libéraux, Parti libéral-national du Queensland, nationaux)","Coalición (liberales, Partido Liberal Nacional de Queensland, nacionales)"),41,"coalition","out"],
   [L3("One Nation","One Nation","One Nation"),2,"onenation","out"]
  ]},
 head:L3("Prime Minister: Anthony Albanese (Labor). Deputy Prime Minister: Richard Marles. Head of state: King Charles III, represented by the Governor-General.","Premier ministre : Anthony Albanese (Labor). Vice-Premier ministre : Richard Marles. Chef de l'État : le roi Charles III, représenté par le gouverneur général.","Primer ministro: Anthony Albanese (laborista). Viceprimer ministro: Richard Marles. Jefe del Estado: el rey Carlos III, representado por el gobernador general."),
 notes:[
  L3("Seats: Parliamentary Education Office, House numbers as at 28 May 2026 (150 seats). It gives the opposition's 41 seats together, without a split between the Liberal Party, the Liberal National Party of Queensland and the Nationals. Independents and one-seat parties have no card; their place in the chart is indicative.","Sièges : Bureau d'éducation parlementaire, composition de la Chambre au 28 mai 2026 (150 sièges). Il donne les 41 sièges de l'opposition ensemble, sans les répartir entre le Parti libéral, le Parti libéral-national du Queensland et les nationaux. Les indépendants et les partis à un seul élu n'ont pas de fiche ; leur place dans le graphique est indicative.","Escaños: Oficina de Educación Parlamentaria, composición de la Cámara a 28 de mayo de 2026 (150 escaños). Da los 41 escaños de la oposición juntos, sin desglosarlos entre el Partido Liberal, el Partido Liberal Nacional de Queensland y los nacionales. Los independientes y los partidos con un solo escaño no tienen ficha; su lugar en el gráfico es indicativo."),
  L3("“In government”: the Australian Labor Party, which the Parliamentary Education Office lists alone as the government. No breakdown of ministers by party is shown: the official ministry page does not give party affiliations.","« Au gouvernement » : le Parti travailliste australien, que le Bureau d'éducation parlementaire indique seul comme gouvernement. Aucune répartition des ministres par parti n'est affichée : la page officielle du gouvernement n'indique pas leur parti.","«En el gobierno»: el Partido Laborista Australiano, que la Oficina de Educación Parlamentaria señala como único partido de gobierno. No se muestra un desglose de los ministros por partido: la página oficial del Gobierno no indica su afiliación."),
  L3("Senate (76 seats, not shown): Labor 30, Coalition 27, Greens 10, One Nation 4, Jacqui Lambie Network 1, United Australia Party 1, Australia's Voice 1 and 2 independents, as at 15 May 2026 (Parliamentary Education Office). A later statistics page of the same office gives the Coalition 26 and One Nation 5, without a clear date. Labor is 9 seats short of a Senate majority (39 of 76).","Sénat (76 sièges, non représenté) : Labor 30, Coalition 27, Verts 10, One Nation 4, Jacqui Lambie Network 1, United Australia Party 1, Australia's Voice 1 et 2 indépendants, au 15 mai 2026 (Bureau d'éducation parlementaire). Une page de statistiques plus récente du même bureau donne 26 sièges à la Coalition et 5 à One Nation, sans date claire. Il manque 9 sièges au Labor pour avoir la majorité au Sénat (39 sur 76).","Senado (76 escaños, no representado): laborismo 30, Coalición 27, Verdes 10, One Nation 4, Jacqui Lambie Network 1, United Australia Party 1, Australia's Voice 1 y 2 independientes, a 15 de mayo de 2026 (Oficina de Educación Parlamentaria). Una página de estadísticas posterior de la misma oficina da 26 escaños a la Coalición y 5 a One Nation, sin fecha clara. Al laborismo le faltan 9 escaños para la mayoría en el Senado (39 de 76).")
 ]
};
POWER.newzealand={asOf:"2026-12-09",
 chamber:{name:L3("House of Representatives (elected 7 November 2026, official result of 27 November)","Chambre des représentants (élue le 7 novembre 2026, résultat officiel du 27 novembre)","Cámara de Representantes (elegida el 7 de noviembre de 2026, resultado oficial del 27 de noviembre)"),total:130,majority:66,
  src:"https://elections.nz/media-and-news/2026/2026-general-election-official-results",
  groups:[
   [L3("Te Pāti Māori","Te Pāti Māori","Te Pāti Māori"),5,"tpm","out"],
   [L3("Greens","Verts","Verdes"),17,"greens","out"],
   [L3("Labour","Labour","Laboristas"),36,"labour","out"],
   [L3("Opportunity","Opportunity","Opportunity"),7,"top","out"],
   [L3("National","National","National"),40,"national","gov"],
   [L3("NZ First","NZ First","NZ First"),12,"nzfirst","gov"],
   [L3("ACT","ACT","ACT"),13,"act","gov"]
  ]},
 head:L3("Prime Minister (caretaker): Christopher Luxon (National), also acting Finance Minister since 9 December 2026. Deputy Prime Minister: David Seymour (ACT). Head of state: King Charles III, represented by the Governor-General, Dame Cindy Kiro.","Premier ministre (affaires courantes) : Christopher Luxon (National), également ministre des Finances par intérim depuis le 9 décembre 2026. Vice-Premier ministre : David Seymour (ACT). Chef de l'État : le roi Charles III, représenté par la gouverneure générale, Dame Cindy Kiro.","Primer ministro (en funciones): Christopher Luxon (National), también ministro de Hacienda en funciones desde el 9 de diciembre de 2026. Viceprimer ministro: David Seymour (ACT). Jefe del Estado: el rey Carlos III, representado por la gobernadora general, Dame Cindy Kiro."),
 notes:[
  L3("Seats: Electoral Commission, official result declared on 27 November 2026 (130 seats: 71 electorate and 59 list, including an overhang of 10, as National won 6 and Te Pāti Māori 4 more electorates than their party vote gave them). Recounts in Wairarapa and Hamilton East confirmed the result, and the writ was returned on 7 December. A majority is 66 seats.","Sièges : Commission électorale, résultat officiel proclamé le 27 novembre 2026 (130 sièges : 71 de circonscription et 59 de liste, dont 10 en surplus, National ayant gagné 6 circonscriptions et Te Pāti Māori 4 de plus que ce que leur donnait leur vote de parti). Les recomptages de Wairarapa et de Hamilton East ont confirmé le résultat, et le bref a été retourné le 7 décembre. La majorité est de 66 sièges.","Escaños: Comisión Electoral, resultado oficial proclamado el 27 de noviembre de 2026 (130 escaños: 71 de circunscripción y 59 de lista, 10 de ellos excedentes, porque National ganó 6 circunscripciones y Te Pāti Māori 4 más de las que les daba su voto de partido). Los recuentos de Wairarapa y Hamilton East confirmaron el resultado, y el decreto electoral se devolvió el 7 de diciembre. La mayoría es de 66 escaños."),
  L3("“In government”: National, ACT and NZ First, the outgoing coalition that governs in a caretaker capacity until a new government is appointed. Together they hold 65 seats, one short of a majority; on 9 December talks with Opportunity were still under way. No breakdown of ministers by party is shown: the official ministerial list does not give party affiliations.","« Au gouvernement » : National, ACT et NZ First, la coalition sortante qui expédie les affaires courantes jusqu'à la nomination d'un nouveau gouvernement. Ensemble, ils détiennent 65 sièges, un de moins que la majorité ; le 9 décembre, les discussions avec Opportunity se poursuivaient. Aucune répartition des ministres par parti n'est affichée : la liste officielle des ministres n'indique pas leur parti.","«En el gobierno»: National, ACT y NZ First, la coalición saliente que sigue en funciones hasta que se nombre un nuevo Gobierno. Juntos tienen 65 escaños, uno menos de la mayoría; el 9 de diciembre seguían las conversaciones con Opportunity. No se muestra un desglose de los ministros por partido: la lista oficial de ministros no indica su afiliación.")
 ]
};
// Türkiye: who holds power (9 Dec 2026). Presidential system since 2018: presidential flag.
// Seats: official TBMM seat table (consulted 8 Dec 2026). Groups ordered left to right by the cards' positions; parties without a card at the end (place indicative).
POWER.turkey={asOf:"2026-12-08",presidential:1,
 chamber:{name:L3("Grand National Assembly of Türkiye (TBMM, 28th term, elected 14 May 2023)","Grande Assemblée nationale de Turquie (TBMM, 28e législature, élue le 14 mai 2023)","Gran Asamblea Nacional de Turquía (TBMM, 28.ª legislatura, elegida el 14 de mayo de 2023)"),total:600,majority:301,
  src:"https://www.tbmm.gov.tr/sandalyedagilimi",
  groups:[
   [L3("DEM Parti","DEM Parti","DEM Parti"),56,"dem","out"],
   [L3("YENİ Parti","YENİ Parti","YENİ Parti"),90,"yeni","out"],
   [L3("CHP","CHP","CHP"),43,"chp","out"],
   [L3("Yeni Yol","Yeni Yol","Yeni Yol"),20,"yeniyol","out"],
   [L3("AKP","AKP","AKP"),280,"akp","gov"],
   [L3("İYİ Parti","İYİ Parti","İYİ Parti"),26,"iyi","out"],
   [L3("MHP","MHP","MHP"),46,"mhp","out"],
   [L3("Smaller parties without a card (HÜDA PAR 4, Yeniden Refah 3, TİP 3, DBP 2, EMEP 2, Saadet 1, DSP 1, DP 1)","Petits partis sans fiche (HÜDA PAR 4, Yeniden Refah 3, TİP 3, DBP 2, EMEP 2, Saadet 1, DSP 1, DP 1)","Partidos pequeños sin ficha (HÜDA PAR 4, Yeniden Refah 3, TİP 3, DBP 2, EMEP 2, Saadet 1, DSP 1, DP 1)"),17,null,"out"],
   [L3("Independents","Indépendants","Independientes"),13,null,"out"],
   [L3("Vacant","Vacants","Vacantes"),9,null,"vac"]
  ]},
 head:L3("President: Recep Tayyip Erdoğan (AKP), re-elected in the run-off of 28 May 2023 with 52.18% of valid votes. Since 2018 he is both head of state and head of government: he appoints and dismisses the vice-presidents and ministers, who answer to him, not to parliament.","Président : Recep Tayyip Erdoğan (AKP), réélu au second tour du 28 mai 2023 avec 52,18 % des votes valables. Depuis 2018, il est à la fois chef de l'État et chef du gouvernement : il nomme et révoque les vice-présidents et les ministres, qui répondent devant lui et non devant le parlement.","Presidente: Recep Tayyip Erdoğan (AKP), reelegido en la segunda vuelta del 28 de mayo de 2023 con el 52,18 % de los votos válidos. Desde 2018 es a la vez jefe del Estado y del Gobierno: nombra y destituye a los vicepresidentes y a los ministros, que responden ante él y no ante el parlamento."),
 govNote:L3("The President's party, the AKP, holds 280 of the 600 seats, short of the absolute majority of 301. With its ally the MHP (46 seats, no ministers), the 'People's Alliance' has 326. In a presidential system the government does not need a confidence vote to stay in office, but it needs parliament to pass laws and the budget.","Le parti du président, l'AKP, détient 280 des 600 sièges, sous la majorité absolue de 301. Avec son allié le MHP (46 sièges, sans ministre), l'« Alliance du peuple » en compte 326. En régime présidentiel, le gouvernement n'a pas besoin d'un vote de confiance pour rester en place, mais il a besoin du parlement pour faire voter les lois et le budget.","El partido del presidente, el AKP, tiene 280 de los 600 escaños, por debajo de la mayoría absoluta de 301. Con su aliado el MHP (46 escaños, sin ministros), la «Alianza del Pueblo» suma 326. En un régimen presidencial el gobierno no necesita un voto de confianza para seguir en funciones, pero necesita al parlamento para aprobar las leyes y el presupuesto."),
 notes:[
  L3("Seats: official seat table of the Grand National Assembly, which gives no date; it was consulted on 8 December 2026 and lists 591 filled seats, so 9 of the 600 seats are vacant. The party cards give the October 2026 figures (AKP 281, YENİ Parti 91, CHP 44, İYİ 27, independents 10), which have changed since. Parties without a card and independents are shown at the end; their place in the chart is indicative.","Sièges : tableau officiel de la Grande Assemblée nationale, qui n'est pas daté ; il a été consulté le 8 décembre 2026 et compte 591 sièges pourvus, soit 9 sièges vacants sur 600. Les fiches des partis donnent les chiffres d'octobre 2026 (AKP 281, YENİ Parti 91, CHP 44, İYİ 27, indépendants 10), qui ont changé depuis. Les partis sans fiche et les indépendants sont placés à la fin ; leur place dans le graphique est indicative.","Escaños: tabla oficial de la Gran Asamblea Nacional, que no tiene fecha; se consultó el 8 de diciembre de 2026 y recoge 591 escaños ocupados, es decir, 9 vacantes de 600. Las fichas de los partidos dan las cifras de octubre de 2026 (AKP 281, YENİ Parti 91, CHP 44, İYİ 27, independientes 10), que han cambiado desde entonces. Los partidos sin ficha y los independientes se muestran al final; su lugar en el gráfico es indicativo."),
  L3("“In government”: only the AKP, the President's party. The MHP backs the President in parliament but has no ministers, so it is shown as outside the government. No breakdown of ministers by party is shown: under the Constitution (Article 106) the President appoints ministers, who need not be deputies, and no official list of their party membership was found.","« Au gouvernement » : seulement l'AKP, le parti du président. Le MHP soutient le président au parlement mais n'a pas de ministre ; il figure donc hors du gouvernement. Aucune répartition des ministres par parti n'est affichée : selon la Constitution (article 106), le président nomme les ministres, qui ne sont pas forcément députés, et aucune liste officielle de leur appartenance partisane n'a été trouvée.","«En el gobierno»: solo el AKP, el partido del presidente. El MHP apoya al presidente en el parlamento pero no tiene ministros, por lo que figura fuera del gobierno. No se muestra un desglose de los ministros por partido: según la Constitución (artículo 106), el presidente nombra a los ministros, que no tienen por qué ser diputados, y no se encontró ninguna lista oficial de su afiliación partidaria.")
 ]
};
// Ukraine: who holds power (9 Dec 2026). Semi-presidential system like France: no presidential flag.
// Seats: official list of Rada factions and groups (consulted 9 Dec 2026). Groups ordered left to right by the cards' positions; non-affiliated MPs at the end (place indicative).
POWER.ukraine={asOf:"2026-12-09",
 chamber:{name:L3("Verkhovna Rada (9th convocation, elected 21 July 2019)","Verkhovna Rada (9e législature, élue le 21 juillet 2019)","Rada Suprema (IX legislatura, elegida el 21 de julio de 2019)"),total:450,majority:226,
  src:"https://itd.rada.gov.ua/struct/Structure/DeputyFactions",
  groups:[
   [L3("Platform for Life and Peace (group)","Plateforme pour la vie et la paix (groupe)","Plataforma por la Vida y la Paz (grupo)"),21,"pzzm","out"],
   [L3("Batkivshchyna","Batkivchtchyna","Batkivshchyna"),24,"batk","out"],
   [L3("Restoration of Ukraine (group)","Restauration de l'Ukraine (groupe)","Restauración de Ucrania (grupo)"),17,"vu","out"],
   [L3("Dovira (group)","Dovira (groupe)","Dovira (grupo)"),19,"dovira","out"],
   [L3("For the Future (group)","Pour l'avenir (groupe)","Por el Futuro (grupo)"),18,"zm","out"],
   [L3("Servant of the People","Serviteur du peuple","Servidor del Pueblo"),228,"sn","gov"],
   [L3("Holos","Holos","Holos"),19,"holos","out"],
   [L3("European Solidarity","Solidarité européenne","Solidaridad Europea"),25,"es","out"],
   [L3("Non-affiliated MPs","Députés non inscrits","Diputados no adscritos"),20,null,"out"],
   [L3("Vacant","Vacants","Vacantes"),59,null,"vac"]
  ]},
 head:L3("President: Volodymyr Zelensky, elected in the April 2019 run-off for five years. Elections cannot be held under martial law, and under Article 108 of the Constitution the President exercises his powers until a newly elected President takes office. Prime Minister: Serhiy Koretsky, appointed by the Rada on 16 July 2026 with 289 votes, on the President's submission and the proposal of the Servant of the People faction.",
  "Président : Volodymyr Zelensky, élu au second tour d'avril 2019 pour cinq ans. Aucune élection ne peut avoir lieu sous la loi martiale, et selon l'article 108 de la Constitution, le président exerce ses pouvoirs jusqu'à l'entrée en fonctions d'un nouveau président élu. Premier ministre : Serhiy Koretsky, nommé par la Rada le 16 juillet 2026 avec 289 voix, sur proposition du président et de la faction Serviteur du peuple.",
  "Presidente: Volodímir Zelenski, elegido en la segunda vuelta de abril de 2019 para cinco años. No pueden celebrarse elecciones bajo la ley marcial y, según el artículo 108 de la Constitución, el presidente ejerce sus poderes hasta que asuma el cargo un nuevo presidente electo. Primer ministro: Serhiy Koretsky, nombrado por la Rada el 16 de julio de 2026 con 289 votos, a propuesta del presidente y de la facción Servidor del Pueblo."),
 govNote:L3("The Servant of the People faction has 228 of the 391 sitting MPs, above the absolute majority of 226, which is counted on the 450 seats set by the Constitution. The Rada treats it as holding the rights of a coalition (Article 83 of the Constitution).",
  "La faction Serviteur du peuple compte 228 des 391 députés en fonctions, au-dessus de la majorité absolue de 226, calculée sur les 450 sièges fixés par la Constitution. La Rada lui reconnaît les droits d'une coalition (article 83 de la Constitution).",
  "La facción Servidor del Pueblo tiene 228 de los 391 diputados en ejercicio, por encima de la mayoría absoluta de 226, que se calcula sobre los 450 escaños fijados por la Constitución. La Rada le reconoce los derechos de una coalición (artículo 83 de la Constitución)."),
 notes:[
  L3("Seats: the Rada's official list of factions and groups, which gives no date; it was consulted on 9 December 2026 and counts 391 sitting MPs, so 59 of the 450 seats are empty. In 2019 only 424 seats could be filled, because no vote was held in 26 districts in occupied areas (OSCE/ODIHR), and no election can be held under martial law. The party cards give the October 2026 count (Servant of the People 229, European Solidarity 26, 392 sitting MPs). Non-affiliated MPs have no card; their place in the chart is indicative.",
   "Sièges : liste officielle des factions et groupes de la Rada, non datée ; elle a été consultée le 9 décembre 2026 et compte 391 députés en fonctions, soit 59 des 450 sièges vides. En 2019, seuls 424 sièges ont pu être pourvus, faute de vote dans 26 circonscriptions des zones occupées (OSCE/BIDDH), et aucune élection ne peut avoir lieu sous la loi martiale. Les fiches des partis donnent le décompte d'octobre 2026 (Serviteur du peuple 229, Solidarité européenne 26, 392 députés en fonctions). Les députés non inscrits n'ont pas de fiche ; leur place dans le graphique est indicative.",
   "Escaños: lista oficial de facciones y grupos de la Rada, sin fecha; se consultó el 9 de diciembre de 2026 y cuenta 391 diputados en ejercicio, así que 59 de los 450 escaños están vacíos. En 2019 solo pudieron cubrirse 424 escaños, porque no se votó en 26 distritos de zonas ocupadas (OSCE/OIDDH), y no puede celebrarse ninguna elección bajo la ley marcial. Las fichas de los partidos dan el recuento de octubre de 2026 (Servidor del Pueblo 229, Solidaridad Europea 26, 392 diputados en ejercicio). Los diputados no adscritos no tienen ficha; su lugar en el gráfico es indicativo."),
  L3("“In government”: only Servant of the People, the faction that proposed the Prime Minister. Of the 15 ministers appointed on 16 July 2026, Suspilne names two as Servant of the People MPs who gave up their seats; it does not give the party membership of the others, so no breakdown of ministers by party is shown. The other factions and groups are shown outside the government; the chart says nothing about how they vote.",
   "« Au gouvernement » : seulement Serviteur du peuple, la faction qui a proposé le Premier ministre. Sur les 15 ministres nommés le 16 juillet 2026, Suspilne en cite deux comme députés de Serviteur du peuple ayant quitté leur siège ; il ne donne pas l'appartenance partisane des autres, et aucune répartition des ministres par parti n'est donc affichée. Les autres factions et groupes figurent hors du gouvernement ; le graphique ne dit rien de leurs votes.",
   "«En el gobierno»: solo Servidor del Pueblo, la facción que propuso al primer ministro. De los 15 ministros nombrados el 16 de julio de 2026, Suspilne cita a dos como diputados de Servidor del Pueblo que dejaron su escaño; no indica la afiliación de los demás, por lo que no se muestra un desglose de los ministros por partido. Las demás facciones y grupos figuran fuera del gobierno; el gráfico no dice nada de cómo votan.")
 ]
};
// Serbia: who holds power (9 Dec 2026). Parliamentary system: no presidential flag.
// Seats: the National Assembly's table of parliamentary groups (consulted 9 Dec 2026). Groups ordered left to right by the cards' positions; MPs outside any group at the end (place indicative).
POWER.serbia={asOf:"2026-12-09",
 chamber:{name:L3("National Assembly (Narodna skupština, elected 25 October 2026)","Assemblée nationale (Narodna skupština, élue le 25 octobre 2026)","Asamblea Nacional (Narodna skupština, elegida el 25 de octubre de 2026)"),total:250,majority:126,
  src:"https://www.parlament.gov.rs/narodna-skupstina-/sastav/poslanicke-grupe/poslanicke-grupe.5006.html",
  groups:[
   [L3("Student List","Liste étudiante","Lista Estudiantil"),140,"studenti","out"],
   [L3("Aleksandar Vučić – Srbija pobeđuje (SNS-led list)","Aleksandar Vučić – Srbija pobeđuje (liste menée par le SNS)","Aleksandar Vučić – Srbija pobeđuje (lista encabezada por el SNS)"),102,"sns","gov"],
   [L3("MPs outside any group (incl. the 7 elected on minority lists)","Députés hors groupe (dont les 7 élus sur des listes de minorités)","Diputados sin grupo (incl. los 7 elegidos en listas de minorías)"),8,null,"out"]
  ]},
 head:L3("Acting President: Aleksandar Čupić, elected Speaker of the National Assembly on 19 November 2026 with 140 votes as the Student List's candidate. Under Article 120 of the Constitution the Speaker stands in for the President for at most three months; on 26 November he called the presidential election for 27 December 2026. Prime Minister: Đuro Macut, whose government the previous Assembly elected on 16 April 2025 by 153 votes to 46.",
  "Président par intérim : Aleksandar Čupić, élu président de l'Assemblée nationale le 19 novembre 2026 avec 140 voix comme candidat de la Liste étudiante. Selon l'article 120 de la Constitution, le président de l'Assemblée remplace le président de la République pendant trois mois au plus ; le 26 novembre, il a convoqué l'élection présidentielle pour le 27 décembre 2026. Premier ministre : Đuro Macut, dont le gouvernement a été élu par l'Assemblée précédente le 16 avril 2025 par 153 voix contre 46.",
  "Presidente en funciones: Aleksandar Čupić, elegido presidente de la Asamblea Nacional el 19 de noviembre de 2026 con 140 votos como candidato de la Lista Estudiantil. Según el artículo 120 de la Constitución, el presidente de la Asamblea sustituye al presidente de la República durante tres meses como máximo; el 26 de noviembre convocó la elección presidencial para el 27 de diciembre de 2026. Primer ministro: Đuro Macut, cuyo gobierno fue elegido por la Asamblea anterior el 16 de abril de 2025 por 153 votos a 46."),
 govNote:L3("The Student List holds 140 of the 250 seats, above the 126 votes (a majority of all MPs) needed to elect a government under Article 127 of the Constitution. Until a new government is elected, Macut's government stays in office with only the powers set by law (Article 128). If the Assembly elected in October 2026 does not elect a government within 90 days of being constituted, it is dissolved (Article 109).",
  "La Liste étudiante détient 140 des 250 sièges, au-dessus des 126 voix (la majorité de tous les députés) nécessaires pour élire un gouvernement selon l'article 127 de la Constitution. Jusqu'à l'élection d'un nouveau gouvernement, celui de Macut reste en fonctions avec les seuls pouvoirs fixés par la loi (article 128). Si l'Assemblée élue en octobre 2026 n'élit pas de gouvernement dans les 90 jours suivant sa constitution, elle est dissoute (article 109).",
  "La Lista Estudiantil tiene 140 de los 250 escaños, por encima de los 126 votos (la mayoría de todos los diputados) necesarios para elegir un gobierno según el artículo 127 de la Constitución. Hasta que se elija un nuevo gobierno, el de Macut sigue en funciones con solo los poderes que fija la ley (artículo 128). Si la Asamblea elegida en octubre de 2026 no elige un gobierno en los 90 días siguientes a su constitución, queda disuelta (artículo 109)."),
 notes:[
  L3("Seats: the Assembly's table of parliamentary groups, which gives no date; consulted on 9 December 2026, it lists the Student List group (140), the 'Aleksandar Vučić – Srbija pobeđuje' group (102) and 8 MPs outside any group. According to RIK's final results (N1, 5 November 2026), 103 MPs were elected on the Vučić list and 7 on five national-minority lists (Alliance of Vojvodina Hungarians 2, Albanian Coalition 2, 'Rasim Ljajić – Ljudski' 1, SDA – Čuvari Sandžaka 1, Usame Zukorlić's list 1), which have no card.",
   "Sièges : tableau des groupes parlementaires de l'Assemblée, non daté ; consulté le 9 décembre 2026, il compte le groupe de la Liste étudiante (140), le groupe « Aleksandar Vučić – Srbija pobeđuje » (102) et 8 députés hors groupe. D'après les résultats définitifs de la RIK (N1, 5 novembre 2026), 103 députés ont été élus sur la liste Vučić et 7 sur cinq listes de minorités nationales (Alliance des Hongrois de Voïvodine 2, Coalition albanaise 2, « Rasim Ljajić – Ljudski » 1, SDA – Čuvari Sandžaka 1, liste d'Usame Zukorlić 1), qui n'ont pas de fiche.",
   "Escaños: tabla de grupos parlamentarios de la Asamblea, sin fecha; consultada el 9 de diciembre de 2026, recoge el grupo de la Lista Estudiantil (140), el grupo «Aleksandar Vučić – Srbija pobeđuje» (102) y 8 diputados sin grupo. Según los resultados definitivos de la RIK (N1, 5 de noviembre de 2026), 103 diputados fueron elegidos en la lista de Vučić y 7 en cinco listas de minorías nacionales (Alianza de los Húngaros de Voivodina 2, Coalición Albanesa 2, «Rasim Ljajić – Ljudski» 1, SDA – Čuvari Sandžaka 1, lista de Usame Zukorlić 1), que no tienen ficha."),
  L3("“In government”: the SNS-led list, whose outgoing Prime Minister Đuro Macut remains in office until a new government is elected. No breakdown of the 30 ministers by party is shown: the government's official list of members does not give their party. The Student List and the MPs outside any group are shown outside the government; the chart says nothing about how they vote.",
   "« Au gouvernement » : la liste menée par le SNS, dont le Premier ministre sortant Đuro Macut reste en fonctions jusqu'à l'élection d'un nouveau gouvernement. Aucune répartition des 30 ministres par parti n'est affichée : la liste officielle des membres du gouvernement n'indique pas leur parti. La Liste étudiante et les députés hors groupe figurent hors du gouvernement ; le graphique ne dit rien de leurs votes.",
   "«En el gobierno»: la lista encabezada por el SNS, cuyo primer ministro saliente, Đuro Macut, sigue en funciones hasta que se elija un nuevo gobierno. No se muestra un desglose de los 30 ministros por partido: la lista oficial de miembros del gobierno no indica su partido. La Lista Estudiantil y los diputados sin grupo figuran fuera del gobierno; el gráfico no dice nada de cómo votan.")
 ]
};
// Tunisia (10 Dec 2026). Seats: Inter-Parliamentary Union (Parline), 161 statutory seats, 153 members in office (undated). Deputies elected as individuals; no party groups. Presidential system.
POWER.tunisia={asOf:"2026-12-10",presidential:1,
 chamber:{name:L3("Assembly of the Representatives of the People (elected in 2022-2023)","Assemblée des représentants du peuple (élue en 2022-2023)","Asamblea de Representantes del Pueblo (elegida en 2022-2023)"),total:161,majority:81,
  src:"https://data.ipu.org/parliament/TN",
  // [label, seats, party card id or null, "gov"|"out"|"vac"]
  groups:[
   [L3("Deputies in office, elected as individuals (their blocs are not parties)","Députés en fonctions, élus à titre individuel (leurs blocs ne sont pas des partis)","Diputados en ejercicio, elegidos a título individual (sus bloques no son partidos)"),153,null,"out"],
   [L3("Seats not filled","Sièges non pourvus","Escaños no ocupados"),8,null,"vac"]
  ]},
 govNote:L3("No party sits in the government: the President appoints the head of government and can end the government's functions, and the government answers to him, not to parliament (Articles 101, 102 and 112 of the 2022 Constitution). The two chambers together can bring it down only by a two-thirds majority (Article 115).",
  "Aucun parti ne siège au gouvernement : le président nomme le chef du gouvernement et peut mettre fin à ses fonctions, et le gouvernement est responsable devant lui, pas devant le Parlement (articles 101, 102 et 112 de la Constitution de 2022). Les deux chambres réunies ne peuvent le renverser qu'à la majorité des deux tiers (article 115).",
  "Ningún partido forma parte del gobierno: el presidente nombra al jefe de gobierno y puede poner fin a sus funciones, y el gobierno responde ante él, no ante el Parlamento (artículos 101, 102 y 112 de la Constitución de 2022). Las dos cámaras reunidas solo pueden derribarlo por mayoría de dos tercios (artículo 115)."),
 notes:[
  L3("The Inter-Parliamentary Union gives 161 statutory seats (10 for Tunisians abroad) and 153 members in office, without dating that count. The ISIE results show 23 deputies elected in the first round of December 2022 and 131 in the second round of 2023, 154 in all; partial elections have been held since, such as El Kabaria in June 2026.",
   "L'Union interparlementaire indique 161 sièges prévus (dont 10 pour les Tunisiens de l'étranger) et 153 membres en fonctions, sans dater ce décompte. Les résultats de l'ISIE donnent 23 députés élus au premier tour de décembre 2022 et 131 au second tour de 2023, soit 154 ; des élections partielles ont eu lieu depuis, comme à El Kabaria en juin 2026.",
   "La Unión Interparlamentaria indica 161 escaños previstos (10 para los tunecinos en el exterior) y 153 miembros en ejercicio, sin fechar ese recuento. Los resultados de la ISIE dan 23 diputados elegidos en la primera vuelta de diciembre de 2022 y 131 en la segunda vuelta de 2023, 154 en total; desde entonces ha habido elecciones parciales, como en El Kabaria en junio de 2026."),
  L3("Deputies form blocs that do not match parties; no current official list of these blocs was found, so the chart shows one block. The official list of government members (Presidency of the Government) gives no party label and runs over three pages, of which only the first could be read, so the government's make-up is not shown. Pages consulted on 10 December 2026.",
   "Les députés forment des blocs qui ne correspondent pas à des partis ; aucune liste officielle à jour de ces blocs n'a été trouvée, d'où un seul bloc sur le graphique. La liste officielle des membres du gouvernement (Présidence du gouvernement) n'indique aucune étiquette de parti et tient sur trois pages, dont seule la première a pu être lue : la composition du gouvernement n'est donc pas représentée. Pages consultées le 10 décembre 2026.",
   "Los diputados forman bloques que no corresponden a partidos; no se encontró ninguna lista oficial actualizada de esos bloques, de ahí un solo bloque en el gráfico. La lista oficial de miembros del gobierno (Presidencia del Gobierno) no indica ninguna etiqueta de partido y ocupa tres páginas, de las que solo pudo leerse la primera: la composición del gobierno no se muestra. Páginas consultadas el 10 de diciembre de 2026.")
 ]
};
// Egypt (10 Dec 2026). Seats: Al-Ahram daily count of 12 Jan 2026 (the National Election Authority did not publish winners' parties); 28 appointed members: IPU Parline and Al-Ahram Gate. Government needs the House's confidence (Art. 146): no presidential flag.
// Groups ordered left to right by the cards' positions; parties without a card, independents, the unattributed seat and appointed members at the end (place indicative).
POWER.egypt={asOf:"2026-12-10",
 chamber:{name:L3("House of Representatives (elected in 2025, term 2026-2031)","Chambre des représentants (élue en 2025, mandat 2026-2031)","Cámara de Representantes (elegida en 2025, mandato 2026-2031)"),total:596,majority:299,
  src:"https://gate.ahram.org.eg/daily/News/205465/12/1005188/%D9%85%D9%84%D9%81%D8%A7%D8%AA-%D8%A7%D9%84%D8%A7%D9%87%D8%B1%D8%A7%D9%85/%D8%A8%D8%B9%D8%AF--%D9%8A%D9%88%D9%85%D8%A7-%D8%A7%D9%86%D8%AA%D8%AE%D8%A7%D8%A8%D8%A7%D8%AA-%D9%82%D8%B1%D8%A7%D8%A1%D8%A9-%D9%81%D9%89-%D8%A7%D9%84%D8%AE%D8%B1%D9%8A%D8%B7%D8%A9-%D8%A7%D9%84%D9%86%D9%8A%D8%A7%D8%A8%D9%8A%D8%A9-%D9%84%D9%84%D9%85%D8%AC%D9%84.aspx",
  // [label, seats, party card id or null, "gov"|"out"|"vac"]
  groups:[
   [L3("Tagammu","Tagammu","Tagammu"),5,"tagammu","out"],
   [L3("Egyptian Social Democratic Party","Parti social-démocrate égyptien","Partido Socialdemócrata Egipcio"),11,"esdp","out"],
   [L3("Adl","Adl","Adl"),11,"adl","out"],
   [L3("Reform and Development","Réforme et développement","Reforma y Desarrollo"),9,"rd","out"],
   [L3("National Front","Front national","Frente Nacional"),65,"nf","out"],
   [L3("Mostaqbal Watan","Mostaqbal Watan","Mostaqbal Watan"),227,"mw","out"],
   [L3("Republican People's Party","Parti républicain du peuple","Partido Republicano del Pueblo"),24,"rpp","out"],
   [L3("Wafd","Wafd","Wafd"),9,"wafd","out"],
   [L3("Homat Watan","Homat Watan","Homat Watan"),86,"hw","out"],
   [L3("Parties without a card (Al-Nour 6, Conference 4, Egyptian Freedom 2, Conservatives 1, Irada Geel 1, Al-Wa'y 1)","Partis sans fiche (Al-Nour 6, Conférence 4, Liberté égyptienne 2, Conservateurs 1, Irada Geel 1, Al-Waï 1)","Partidos sin ficha (Al-Nour 6, Conferencia 4, Libertad Egipcia 2, Conservadores 1, Irada Geel 1, Al-Wa'y 1)"),15,null,"out"],
   [L3("Independents","Indépendants","Independientes"),105,null,"out"],
   [L3("Elected seat not accounted for in the published count","Siège élu non attribué dans le décompte publié","Escaño electo no atribuido en el recuento publicado"),1,null,"out"],
   [L3("Members appointed by the President","Membres nommés par le président","Miembros designados por el presidente"),28,null,"out"]
  ]},
 govNote:L3("No party is shown as in government. The President asks a Prime Minister to form the government, which must then win the confidence of a majority of the House (Article 146 of the Constitution) (currently Mostafa Madbouly). Mostaqbal Watan alone has 227 of the 596 seats; with Homat Watan and the National Front, the three leading parties have 378. No source read for this page gives the party of each minister, and the chart says nothing about how deputies vote.",
  "Aucun parti n'est présenté comme au gouvernement. Le président charge un Premier ministre de former le gouvernement, qui doit ensuite obtenir la confiance de la majorité de la Chambre (article 146 de la Constitution) (aujourd'hui Mostafa Madbouly). Mostaqbal Watan détient à lui seul 227 des 596 sièges ; avec Homat Watan et le Front national, les trois premiers partis en ont 378. Aucune source lue pour cette page ne donne le parti de chaque ministre, et le graphique ne dit rien de la façon dont votent les députés.",
  "Ningún partido figura en el gobierno. El presidente encarga a un primer ministro formar gobierno, que después debe obtener la confianza de la mayoría de la Cámara (artículo 146 de la Constitución) (hoy Mostafa Madbouly). Mostaqbal Watan tiene por sí solo 227 de los 596 escaños; con Homat Watan y el Frente Nacional, los tres primeros partidos suman 378. Ninguna fuente leída para esta página da el partido de cada ministro, y el gráfico no dice nada de cómo votan los diputados."),
 notes:[
  L3("The National Election Authority did not publish the party of each winner. Seats by party come from Al-Ahram's count of 12 January 2026, after 99 days of elections: its figures add up to 567 of the 568 elected seats (it gives 24 seats to the Republican People's Party but 16 list and 7 individual seats), so one seat is shown as not accounted for. The party cards keep their own counts (25 for the Republican People's Party).",
   "L'Autorité nationale des élections n'a pas publié le parti de chaque élu. Les sièges par parti viennent du décompte d'Al-Ahram du 12 janvier 2026, après 99 jours d'élections : ses chiffres font 567 des 568 sièges élus (il donne 24 sièges au Parti républicain du peuple, mais 16 de liste et 7 individuels), d'où un siège présenté comme non attribué. Les fiches des partis gardent leur propre décompte (25 pour le Parti républicain du peuple).",
   "La Autoridad Nacional Electoral no publicó el partido de cada electo. Los escaños por partido proceden del recuento de Al-Ahram del 12 de enero de 2026, tras 99 días de elecciones: sus cifras suman 567 de los 568 escaños electos (da 24 escaños al Partido Republicano del Pueblo, pero 16 de lista y 7 individuales), por lo que un escaño figura como no atribuido. Las fichas de los partidos conservan su propio recuento (25 para el Partido Republicano del Pueblo)."),
  L3("The President appoints up to 5% of the House (Article 102): 28 members, for 596 in all (Inter-Parliamentary Union, figures updated November 2025; Al-Ahram Gate, 12 January 2026). Al-Ahram Gate counts 23 of them as party members and 5 as independents, without a breakdown by party, so they are shown as one block. Pages consulted on 10 December 2026.",
   "Le président nomme jusqu'à 5 % de la Chambre (article 102) : 28 membres, pour 596 au total (Union interparlementaire, chiffres mis à jour en novembre 2025 ; Al-Ahram Gate, 12 janvier 2026). Al-Ahram Gate en compte 23 membres de partis et 5 indépendants, sans répartition par parti : ils forment donc un seul bloc. Pages consultées le 10 décembre 2026.",
   "El presidente designa hasta el 5 % de la Cámara (artículo 102): 28 miembros, 596 en total (Unión Interparlamentaria, cifras actualizadas en noviembre de 2025; Al-Ahram Gate, 12 de enero de 2026). Al-Ahram Gate cuenta 23 de ellos como miembros de partidos y 5 como independientes, sin desglose por partido, así que forman un solo bloque. Páginas consultadas el 10 de diciembre de 2026.")
 ]
};
POWER.benin={asOf:"2026-12-10",presidential:1,
 chamber:{name:L3("National Assembly (10th legislature, elected 11 January 2026)","Assemblée nationale (10e législature, élue le 11 janvier 2026)","Asamblea Nacional (X legislatura, elegida el 11 de enero de 2026)"),total:109,majority:55,
  src:"https://lanouvelletribune.info/2026/02/benin-joseph-djogbenou-elu-president-du-parlement-avec-109-voix-sur-109/",
  // [label, seats, party card id or null, "gov"|"out"|"vac"|"sup"]
  groups:[
   [L3("UPR (Union progressiste le Renouveau)","UPR (Union progressiste le Renouveau)","UPR (Union progressiste le Renouveau)"),60,"upr","sup"],
   [L3("Bloc républicain","Bloc républicain","Bloc républicain"),49,"br","sup"]
  ]},
 govNote:L3("President Romuald Wadagni heads the government himself: there is no prime minister, and ministers answer to him, not to the Assembly (Article 54 of the Constitution). All 109 deputies come from the presidential majority: the UPR (60) and the Bloc républicain (49). The published list of ministers (decree 2026-314 of 24 May 2026) gives no party for each minister, so both parties are shown as supporting the government. The opposition has no seat: Les Démocrates (16.20%) and the FCBE (4.78%) did not reach the 20% required in each constituency.","Le président Romuald Wadagni dirige lui-même le gouvernement : il n'y a pas de Premier ministre, et les ministres sont responsables devant lui, pas devant l'Assemblée (article 54 de la Constitution). Les 109 députés sont tous issus de la mouvance présidentielle : l'UPR (60) et le Bloc républicain (49). La liste publiée des ministres (décret 2026-314 du 24 mai 2026) n'indique pas le parti de chacun : les deux partis figurent donc comme soutiens du gouvernement. L'opposition n'a aucun siège : Les Démocrates (16,20 %) et les FCBE (4,78 %) n'ont pas atteint les 20 % exigés dans chaque circonscription.","El presidente Romuald Wadagni dirige él mismo el gobierno: no hay primer ministro y los ministros responden ante él, no ante la Asamblea (artículo 54 de la Constitución). Los 109 diputados proceden todos de la mayoría presidencial: la UPR (60) y el Bloc républicain (49). La lista publicada de ministros (decreto 2026-314 del 24 de mayo de 2026) no indica el partido de cada uno, así que ambos partidos figuran como apoyos del gobierno. La oposición no tiene ningún escaño: Les Démocrates (16,20 %) y el FCBE (4,78 %) no alcanzaron el 20 % exigido en cada circunscripción."),
 notes:[
  L3("Seats as allocated by the CENA on 17 January 2026 (UPR 60, of which 16 reserved for women; BR 49, of which 8) and confirmed at the installation of the Assembly on 8 February 2026 (La Nouvelle Tribune). Each of the 24 constituencies also elects one seat reserved for women, which goes to the eligible list with the most votes there (Article 146 of the electoral code). The two parties have the same position on our cards, so their order on the chart is arbitrary. Pages consulted on 10 December 2026.","Sièges attribués par la CENA le 17 janvier 2026 (UPR 60, dont 16 réservés aux femmes ; BR 49, dont 8) et confirmés à l'installation de l'Assemblée le 8 février 2026 (La Nouvelle Tribune). Chacune des 24 circonscriptions élit aussi un siège réservé aux femmes, attribué à la liste éligible arrivée en tête (article 146 du code électoral). Les deux partis ont la même position sur nos fiches : leur ordre sur le schéma est arbitraire. Pages consultées le 10 décembre 2026.","Escaños atribuidos por la CENA el 17 de enero de 2026 (UPR 60, de ellos 16 reservados a mujeres; BR 49, de ellos 8) y confirmados en la instalación de la Asamblea el 8 de febrero de 2026 (La Nouvelle Tribune). Cada una de las 24 circunscripciones elige además un escaño reservado a mujeres, que va a la lista elegible más votada (artículo 146 del código electoral). Los dos partidos tienen la misma posición en nuestras fichas, así que su orden en el gráfico es arbitrario. Páginas consultadas el 10 de diciembre de 2026.")
 ]
};
POWER.drcongo={asOf:"2026-12-10",
 chamber:{name:L3("National Assembly (elected 20 December 2023)","Assemblée nationale (élue le 20 décembre 2023)","Asamblea Nacional (elegida el 20 de diciembre de 2023)"),total:500,majority:251,
  src:"https://congointer.info/wp-content/uploads/2024/01/CENI-RDC-Repartition-des-Sieges-par-Liste-Deputation-Nationale-Resultats-Provisoires-Election.pdf",
  // [label, seats, party card id or null, "gov"|"out"|"vac"|"sup"]
  groups:[
   [L3("UDPS/Tshisekedi","UDPS/Tshisekedi","UDPS/Tshisekedi"),69,"udps","sup"],
   [L3("A/A-UNC","A/A-UNC","A/A-UNC"),35,"unc","sup"],
   [L3("AB (Agissons et Bâtissons)","AB (Agissons et Bâtissons)","AB (Agissons et Bâtissons)"),26,"ab","sup"],
   [L3("AFDC-A","AFDC-A","AFDC-A"),35,"afdca","sup"],
   [L3("Ensemble pour la République","Ensemble pour la République","Ensemble pour la République"),18,"ensemble","out"],
   [L3("MLC","MLC","MLC"),19,"mlc","sup"],
   [L3("37 other lists elected in 2023, without a card (camp not published list by list)","37 autres listes élues en 2023, sans fiche (camp non publié liste par liste)","37 otras listas elegidas en 2023, sin ficha (campo no publicado lista por lista)"),275,null,"vac"],
   [L3("Seats outside the January 2024 count (16 deputies of 2018 kept on, 7 seats put to the vote in December 2024)","Sièges hors du décompte de janvier 2024 (16 députés de 2018 maintenus, 7 sièges mis au vote en décembre 2024)","Escaños fuera del recuento de enero de 2024 (16 diputados de 2018 mantenidos, 7 escaños sometidos a votación en diciembre de 2024)"),23,null,"vac"]
  ]},
 head:L3("President: Félix Tshisekedi (UDPS). Prime Minister: Judith Suminwa Tuluka.","Président : Félix Tshisekedi (UDPS). Première ministre : Judith Suminwa Tuluka.","Presidente: Félix Tshisekedi (UDPS). Primera ministra: Judith Suminwa Tuluka."),
 govNote:L3("The President appoints the prime minister from the parliamentary majority (Article 78 of the Constitution), and the government answers to the National Assembly, which can force it out with a motion of censure (Articles 146 and 147). Prime Minister Judith Suminwa Tuluka leads a 54-member government formed on 8 August 2025. The published list gives no party for each minister, so the five majority blocs with a card are shown as supporting the government; Ensemble pour la République, whose camp declined to join, is shown outside it. The other seats are left uncoloured: no official source read gives the camp of each list. The Catholic bishops (CENCO) put the Union sacrée at more than 400 deputies in January 2024, and Aimé Boji was elected Speaker with 413 votes in November 2025.",
  "Le président nomme le Premier ministre au sein de la majorité parlementaire (article 78 de la Constitution), et le gouvernement est responsable devant l'Assemblée nationale, qui peut le renverser par une motion de censure (articles 146 et 147). La Première ministre Judith Suminwa Tuluka dirige un gouvernement de 54 membres formé le 8 août 2025. La liste publiée n'indique pas le parti de chaque ministre : les cinq blocs de la majorité qui ont une fiche figurent donc comme soutiens du gouvernement ; Ensemble pour la République, dont le camp a décliné l'offre, figure hors gouvernement. Les autres sièges restent sans couleur : aucune source officielle lue ne donne le camp de chaque liste. Les évêques catholiques (CENCO) attribuaient à l'Union sacrée plus de 400 députés en janvier 2024, et Aimé Boji a été élu président de l'Assemblée avec 413 voix en novembre 2025.",
  "El presidente nombra al primer ministro dentro de la mayoría parlamentaria (artículo 78 de la Constitución) y el gobierno responde ante la Asamblea Nacional, que puede derribarlo con una moción de censura (artículos 146 y 147). La primera ministra Judith Suminwa Tuluka dirige un gobierno de 54 miembros formado el 8 de agosto de 2025. La lista publicada no indica el partido de cada ministro, así que los cinco bloques de la mayoría con ficha figuran como apoyos del gobierno; Ensemble pour la République, cuyo campo declinó la oferta, figura fuera del gobierno. Los demás escaños quedan sin color: ninguna fuente oficial leída da el campo de cada lista. Los obispos católicos (CENCO) atribuían a la Unión Sagrada más de 400 diputados en enero de 2024, y Aimé Boji fue elegido presidente de la Asamblea con 413 votos en noviembre de 2025."),
 notes:[
  L3("Seats by list are the CENI's provisional results of January 2024 for 477 seats (copy of the CENI table published by Congointer); they give 35 seats to A/A-UNC, where the party card, based on the press, gives 36. The CENI later revised some constituencies (February 2024) and the Constitutional Court ruled on disputes; no updated breakdown by list was found. Of the 23 other seats, the Constitutional Court let the 16 deputies elected in 2018 in Masisi, Rutshuru and Kwamouth sit on because of insecurity, and 7 seats in Masi-Manimba and Yakoma were put to the vote in December 2024 (Actualite.cd). Groups are ordered by the position on our cards. Pages consulted on 10 December 2026.",
   "Les sièges par liste sont ceux des résultats provisoires de la CENI de janvier 2024 pour 477 sièges (copie du tableau de la CENI publiée par Congointer) ; ils donnent 35 sièges à A/A-UNC, là où la fiche du parti, d'après la presse, en donne 36. La CENI a ensuite révisé certaines circonscriptions (février 2024) et la Cour constitutionnelle a tranché des recours ; aucune répartition par liste mise à jour n'a été trouvée. Sur les 23 autres sièges, la Cour constitutionnelle a maintenu, pour cause d'insécurité, les 16 députés élus en 2018 à Masisi, Rutshuru et Kwamouth, et 7 sièges de Masi-Manimba et Yakoma ont été mis au vote en décembre 2024 (Actualite.cd). Les groupes sont rangés selon la position de nos fiches. Pages consultées le 10 décembre 2026.",
   "Los escaños por lista son los de los resultados provisionales de la CENI de enero de 2024 para 477 escaños (copia de la tabla de la CENI publicada por Congointer); dan 35 escaños a A/A-UNC, donde la ficha del partido, según la prensa, da 36. La CENI revisó después algunas circunscripciones (febrero de 2024) y el Tribunal Constitucional resolvió recursos; no se encontró un reparto por lista actualizado. De los otros 23 escaños, el Tribunal Constitucional mantuvo, por la inseguridad, a los 16 diputados elegidos en 2018 en Masisi, Rutshuru y Kwamouth, y 7 escaños de Masi-Manimba y Yakoma se sometieron a votación en diciembre de 2024 (Actualite.cd). Los grupos se ordenan según la posición de nuestras fichas. Páginas consultadas el 10 de diciembre de 2026.")
 ]
};
// Venezuela (10 Dec 2026). Seats: CNE proclamation of 27 May 2025 (282 seats, Bloomberg Línea) + 3 indigenous seats elected 1 June 2025 (camp not given by any source read). Presidential system (Arts. 226 and 236): presidential flag.
POWER.venezuela={asOf:"2026-12-10",presidential:1,
 chamber:{name:L3("National Assembly (2026-2031, elected 25 May 2025)","Assemblée nationale (2026-2031, élue le 25 mai 2025)","Asamblea Nacional (2026-2031, electa el 25 de mayo de 2025)"),total:285,majority:143,
  src:"https://www.bloomberglinea.com/latinoamerica/venezuela/uno-a-uno-los-diputados-electos-2025-en-venezuela-y-proclamados-por-el-cne/",
  // [label, seats, party card id or null, "gov"|"out"|"vac"|"sup"]
  groups:[
   [L3("Gran Polo Patriótico Simón Bolívar (PSUV and allies)","Gran Polo Patriótico Simón Bolívar (PSUV et alliés)","Gran Polo Patriótico Simón Bolívar (PSUV y aliados)"),253,"gpp","gov"],
   [L3("UNT and Unión y Cambio (Única alliance)","UNT et Unión y Cambio (alliance Única)","UNT y Unión y Cambio (alianza Única)"),11,"unt","out"],
   [L3("Alianza Democrática","Alianza Democrática","Alianza Democrática"),13,"ad","out"],
   [L3("Fuerza Vecinal","Fuerza Vecinal","Fuerza Vecinal"),4,null,"out"],
   [L3("Alianza del Lápiz","Alianza del Lápiz","Alianza del Lápiz"),1,null,"out"],
   [L3("Indigenous seats elected on 1 June 2025 (camp not given by the sources read)","Sièges autochtones élus le 1er juin 2025 (camp non indiqué par les sources lues)","Escaños indígenas elegidos el 1 de junio de 2025 (campo no indicado por las fuentes leídas)"),3,null,"vac"]
  ]},
 head:L3("Acting President: Delcy Rodríguez (PSUV), sworn in before the National Assembly on 5 January 2026. President of the National Assembly: Jorge Rodríguez.","Présidente par intérim : Delcy Rodríguez (PSUV), assermentée devant l'Assemblée nationale le 5 janvier 2026. Président de l'Assemblée nationale : Jorge Rodríguez.","Presidenta encargada: Delcy Rodríguez (PSUV), juramentada ante la Asamblea Nacional el 5 de enero de 2026. Presidente de la Asamblea Nacional: Jorge Rodríguez."),
 govNote:L3("The President is head of state and of the executive and appoints and removes ministers (Articles 226 and 236 of the Constitution); the government does not need a confidence vote to stay in office. Delcy Rodríguez exercises the presidency under a Supreme Court ruling of 3 January 2026 that did not decide whether the President's absence is temporary or absolute. The ruling Gran Polo Patriótico holds 253 of the 282 seats proclaimed by the CNE, far above the absolute majority of 143; the main opposition parties boycotted the vote.",
  "Le président est chef de l'État et de l'exécutif, et nomme et révoque les ministres (articles 226 et 236 de la Constitution) ; le gouvernement n'a pas besoin d'un vote de confiance pour rester en place. Delcy Rodríguez exerce la présidence en vertu d'un arrêt du Tribunal suprême du 3 janvier 2026 qui n'a pas tranché entre absence temporaire et absolue du président. Le Gran Polo Patriótico au pouvoir détient 253 des 282 sièges proclamés par le CNE, bien au-delà de la majorité absolue de 143 ; les principaux partis d'opposition ont boycotté le scrutin.",
  "El presidente es jefe del Estado y del Ejecutivo, y nombra y remueve a los ministros (artículos 226 y 236 de la Constitución); el gobierno no necesita un voto de confianza para seguir en funciones. Delcy Rodríguez ejerce la presidencia en virtud de una sentencia del TSJ del 3 de enero de 2026 que no calificó la falta del presidente como temporal o absoluta. El oficialista Gran Polo Patriótico tiene 253 de los 282 escaños proclamados por el CNE, muy por encima de la mayoría absoluta de 143; los principales partidos opositores boicotearon la votación."),
 notes:[
  L3("Seats: the CNE proclaimed 282 deputies on 27 May 2025 (Gran Polo Patriótico 253, Alianza Democrática 13, UNT-Única 11, Fuerza Vecinal 4, Alianza del Lápiz 1, as listed by Bloomberg Línea); the 3 indigenous deputies were elected separately on 1 June 2025. The Assembly's President said on 26 May 2025 that his camp had won 256 of the 285 seats, which the party card repeats; no official breakdown of the indigenous seats was read. No source read gives each minister's party, so the government's make-up is not shown. Pages consulted on 10 December 2026.",
   "Sièges : le CNE a proclamé 282 députés le 27 mai 2025 (Gran Polo Patriótico 253, Alianza Democrática 13, UNT-Única 11, Fuerza Vecinal 4, Alianza del Lápiz 1, selon la liste de Bloomberg Línea) ; les 3 députés autochtones ont été élus à part le 1er juin 2025. Le président de l'Assemblée a déclaré le 26 mai 2025 que son camp avait obtenu 256 des 285 sièges, chiffre repris par la fiche du parti ; aucune répartition officielle des sièges autochtones n'a été lue. Aucune source lue ne donne le parti de chaque ministre : la composition du gouvernement n'est donc pas représentée. Pages consultées le 10 décembre 2026.",
   "Escaños: el CNE proclamó 282 diputados el 27 de mayo de 2025 (Gran Polo Patriótico 253, Alianza Democrática 13, UNT-Única 11, Fuerza Vecinal 4, Alianza del Lápiz 1, según la lista de Bloomberg Línea); los 3 diputados indígenas se eligieron aparte el 1 de junio de 2025. El presidente de la Asamblea afirmó el 26 de mayo de 2025 que su campo había obtenido 256 de los 285 escaños, cifra que recoge la ficha del partido; no se leyó ningún reparto oficial de los escaños indígenas. Ninguna fuente leída da el partido de cada ministro, así que la composición del gobierno no se muestra. Páginas consultadas el 10 de diciembre de 2026.")
 ]
};
// Russia (10 Dec 2026). Seats: CEC final results of 25 Sep 2026 (Asafov.ru, Parlamentskaya Gazeta). Semi-presidential (Arts. 111-112, 117): no presidential flag.
POWER.russia={asOf:"2026-12-10",
 chamber:{name:L3("State Duma (9th convocation, elected 18-20 September 2026)","Douma d'État (9e législature, élue du 18 au 20 septembre 2026)","Duma Estatal (IX legislatura, elegida del 18 al 20 de septiembre de 2026)"),total:450,majority:226,
  src:"https://asafov.ru/news/cik-rossii-podvel-itogi-vyborov-v-gosudarstvennuiu-dumu-ix-sozyva",
  groups:[
   [L3("CPRF","KPRF","PCFR"),37,"kprf","out"],
   [L3("A Just Russia – For Truth","Russie juste – Pour la vérité","Rusia Justa – Por la Verdad"),17,"sr","out"],
   [L3("New People","Nouvelles Personnes","Gente Nueva"),19,"np","out"],
   [L3("United Russia","Russie unie","Rusia Unida"),349,"er","gov"],
   [L3("LDPR","LDPR","LDPR"),23,"ldpr","out"],
   [L3("Rodina (one district seat)","Rodina (un siège de circonscription)","Ródina (un escaño de distrito)"),1,null,"out"],
   [L3("Independents elected in districts","Indépendants élus en circonscription","Independientes elegidos en distritos"),4,null,"out"]
  ]},
 head:L3("President: Vladimir Putin, officially credited with 87.3% in March 2024 (Freedom House). The President appoints the Prime Minister after the State Duma approves the nomination (Article 111 of the Constitution). Speaker of the State Duma: Vyacheslav Volodin (United Russia), re-elected on 30 September 2026 with 406 votes out of 442.",
  "Président : Vladimir Poutine, officiellement crédité de 87,3 % en mars 2024 (Freedom House). Le président nomme le Premier ministre après approbation de la candidature par la Douma (article 111 de la Constitution). Président de la Douma : Viatcheslav Volodine (Russie unie), réélu le 30 septembre 2026 avec 406 voix sur 442.",
  "Presidente: Vladímir Putin, a quien se atribuyó oficialmente el 87,3 % en marzo de 2024 (Freedom House). El presidente nombra al primer ministro tras la aprobación de la candidatura por la Duma (artículo 111 de la Constitución). Presidente de la Duma: Viacheslav Volodin (Rusia Unida), reelegido el 30 de septiembre de 2026 con 406 votos de 442."),
 govNote:L3("United Russia holds 349 of the 450 seats, 123 more than the absolute majority of 226 and above the two thirds (300) that Article 107 requires to override a presidential veto. If the Duma rejects three nominations for Prime Minister, the President appoints one and may dissolve it (Article 111). Freedom House describes a parliament that is 'not freely elected'.",
  "Russie unie détient 349 des 450 sièges, 123 de plus que la majorité absolue de 226 et au-delà des deux tiers (300) que l'article 107 exige pour passer outre un veto présidentiel. Si la Douma rejette trois candidats au poste de Premier ministre, le président en nomme un et peut la dissoudre (article 111). Freedom House décrit un parlement « pas librement élu ».",
  "Rusia Unida tiene 349 de los 450 escaños, 123 más que la mayoría absoluta de 226 y por encima de los dos tercios (300) que el artículo 107 exige para superar un veto presidencial. Si la Duma rechaza tres candidatos a primer ministro, el presidente nombra uno y puede disolverla (artículo 111). Freedom House describe un parlamento «no elegido libremente»."),
 notes:[
  L3("Seats: final results announced by the Central Election Commission on 25 September 2026 (United Russia 140 list seats and 209 districts, CPRF 32 and 5, LDPR 21 and 2, New People 19 list seats, A Just Russia – For Truth 13 and 4, Rodina 1 district, 4 self-nominated), as listed by Asafov.ru; Parlamentskaya Gazeta gives the same totals. These are official figures that independent observers could not check. 'In government': only United Russia, presented on its party card as the ruling party; no source read gives each minister's party, so the government's make-up is not shown. The other groups are shown outside the government. Groups are ordered by the position on our party cards. Pages consulted on 10 December 2026.",
   "Sièges : résultats définitifs annoncés par la Commission électorale centrale le 25 septembre 2026 (Russie unie 140 sièges de liste et 209 circonscriptions, KPRF 32 et 5, LDPR 21 et 2, Nouvelles Personnes 19 sièges de liste, Russie juste – Pour la vérité 13 et 4, Rodina 1 circonscription, 4 candidats autoproposés), selon la liste d'Asafov.ru ; Parlamentskaïa Gazeta donne les mêmes totaux. Ce sont des chiffres officiels que des observateurs indépendants n'ont pas pu vérifier. « Au gouvernement » : seulement Russie unie, présentée dans sa fiche comme le parti au pouvoir ; aucune source lue ne donne le parti de chaque ministre, la composition du gouvernement n'est donc pas représentée. Les autres groupes figurent hors du gouvernement. Les groupes sont classés selon la position de nos fiches. Pages consultées le 10 décembre 2026.",
   "Escaños: resultados definitivos anunciados por la Comisión Electoral Central el 25 de septiembre de 2026 (Rusia Unida 140 escaños de lista y 209 distritos, PCFR 32 y 5, LDPR 21 y 2, Gente Nueva 19 escaños de lista, Rusia Justa – Por la Verdad 13 y 4, Ródina 1 distrito, 4 autopropuestos), según la lista de Asafov.ru; Parlamentskaya Gazeta da los mismos totales. Son cifras oficiales que observadores independientes no pudieron verificar. «En el gobierno»: solo Rusia Unida, presentada en su ficha como partido en el poder; ninguna fuente leída da el partido de cada ministro, así que la composición del gobierno no se muestra. Los demás grupos figuran fuera del gobierno. Los grupos se ordenan según la posición de nuestras fichas. Páginas consultadas el 10 de diciembre de 2026.")
 ]
};
// Belarus (10 Dec 2026). Seats: Zerkalo, results of the 25 February 2024 House election (26 Feb 2024). Government accountable to the President and responsible to Parliament (Art. 106): no presidential flag; govNote explains.
// Groups ordered left to right by the cards' positions; non-partisan deputies at the end.
POWER.belarus={asOf:"2026-12-10",
 chamber:{name:L3("House of Representatives (elected 25 February 2024)","Chambre des représentants (élue le 25 février 2024)","Cámara de Representantes (elegida el 25 de febrero de 2024)"),total:110,majority:56,
  src:"https://news.zerkalo.io/economics/62030.html",
  groups:[
   [L3("Communist Party of Belarus","Parti communiste de Biélorussie","Partido Comunista de Bielorrusia"),7,"kpb","out"],
   [L3("Party of Labour and Justice","Parti du travail et de la justice","Partido del Trabajo y la Justicia"),8,"rpts","out"],
   [L3("Belaya Rus","Belaïa Rous","Belaya Rus"),51,"belayarus","gov"],
   [L3("Liberal Democratic Party","Parti libéral-démocrate","Partido Liberal Demócrata"),4,"ldpb","out"],
   [L3("Non-partisan deputies","Députés sans parti","Diputados sin partido"),40,null,"out"]
  ]},
 head:L3("President: Alexander Lukashenko, credited with 5,136,293 votes (86.82%) in the presidential election of 26 January 2025, according to the final results of the Central Election Commission. He appoints the Prime Minister with the prior consent of the House of Representatives (Article 106 of the Constitution).",
  "Président : Alexandre Loukachenko, crédité de 5 136 293 voix (86,82 %) à la présidentielle du 26 janvier 2025, selon les résultats définitifs de la Commission électorale centrale. Il nomme le Premier ministre avec l'accord préalable de la Chambre des représentants (article 106 de la Constitution).",
  "Presidente: Alexandr Lukashenko, con 5 136 293 votos (86,82 %) en la presidencial del 26 de enero de 2025, según los resultados definitivos de la Comisión Electoral Central. Nombra al primer ministro con el consentimiento previo de la Cámara de Representantes (artículo 106 de la Constitución)."),
 govNote:L3("The Government is accountable to the President and responsible to Parliament (Article 106). Belaya Rus holds 51 of the 110 seats, five short of the absolute majority of 56; the three other registered parties hold 19 seats and non-partisan deputies 40. Human Rights Watch describes the four registered parties as loyal to the authorities, and Freedom House writes that the judiciary and other institutions provide no check on the President's power.",
  "Le gouvernement rend compte au président et est responsable devant le parlement (article 106). Belaïa Rous détient 51 des 110 sièges, cinq de moins que la majorité absolue de 56 ; les trois autres partis enregistrés ont 19 sièges et les députés sans parti 40. Human Rights Watch décrit les quatre partis enregistrés comme fidèles au pouvoir, et Freedom House écrit que la justice et les autres institutions n'exercent aucun contrôle sur le pouvoir du président.",
  "El Gobierno rinde cuentas al presidente y es responsable ante el Parlamento (artículo 106). Belaya Rus tiene 51 de los 110 escaños, cinco menos que la mayoría absoluta de 56; los otros tres partidos inscritos suman 19 escaños y los diputados sin partido 40. Human Rights Watch describe a los cuatro partidos inscritos como leales al poder, y Freedom House escribe que la justicia y las demás instituciones no ejercen ningún control sobre el poder del presidente."),
 notes:[
  L3("Seats: results of the 25 February 2024 election as reported by Zerkalo on 26 February 2024 (Belaya Rus 51, Party of Labour and Justice 8, Communist Party 7, Liberal Democratic Party 4, non-partisans 40), from the election commission's figures, which cannot be checked independently. 'In government': only Belaya Rus, presented on its party card as the governing party; no source read gives each minister's party, so the government's make-up is not shown. The other groups are shown outside the government, which does not mean they oppose it. Groups are ordered by the position on our party cards. Pages consulted on 10 December 2026.",
   "Sièges : résultats du scrutin du 25 février 2024 tels que rapportés par Zerkalo le 26 février 2024 (Belaïa Rous 51, Parti du travail et de la justice 8, Parti communiste 7, Parti libéral-démocrate 4, sans parti 40), d'après les chiffres de la commission électorale, qui ne peuvent pas être vérifiés de façon indépendante. « Au gouvernement » : seulement Belaïa Rous, présenté dans sa fiche comme le parti au pouvoir ; aucune source lue ne donne le parti de chaque ministre, la composition du gouvernement n'est donc pas représentée. Les autres groupes figurent hors du gouvernement, ce qui ne veut pas dire qu'ils s'y opposent. Les groupes sont rangés selon la position indiquée dans nos fiches. Pages consultées le 10 décembre 2026.",
   "Escaños: resultados de la votación del 25 de febrero de 2024 según Zerkalo el 26 de febrero de 2024 (Belaya Rus 51, Partido del Trabajo y la Justicia 8, Partido Comunista 7, Partido Liberal Demócrata 4, sin partido 40), a partir de las cifras de la comisión electoral, que no pueden verificarse de forma independiente. «En el gobierno»: solo Belaya Rus, presentado en su ficha como partido en el poder; ninguna fuente leída da el partido de cada ministro, así que la composición del gobierno no se muestra. Los demás grupos figuran fuera del gobierno, lo que no significa que se opongan a él. Los grupos se ordenan según la posición de nuestras fichas. Páginas consultadas el 10 de diciembre de 2026.")
 ]
};
// Azerbaijan (10 Dec 2026). Seats: JAMnews, preliminary results of the 1 September 2024 Milli Majlis election (2 Sep 2024); APA, list of the 125 deputies approved by the Constitutional Court (21 Sep 2024), 68 from the New Azerbaijan Party. Cabinet subordinate and accountable to the President (Art. 114): presidential flag.
// Groups ordered left to right by the cards' positions; groups without a card at the end.
POWER.azerbaijan={asOf:"2026-12-10",presidential:1,
 chamber:{name:L3("Milli Majlis (elected 1 September 2024)","Milli Majlis (élu le 1er septembre 2024)","Milli Majlis (elegido el 1 de septiembre de 2024)"),total:125,majority:63,
  src:"https://jam-news.net/results-of-azerbaijans-parliamentary-elections/",
  groups:[
   [L3("REAL (Republican Alternative)","REAL (Alternative républicaine)","REAL (Alternativa Republicana)"),1,"real","out"],
   [L3("New Azerbaijan Party","Parti du nouvel Azerbaïdjan","Partido Nuevo Azerbaiyán"),68,"yap","gov"],
   [L3("Nine other small parties","Neuf autres petits partis","Otros nueve partidos pequeños"),12,null,"out"],
   [L3("Independents","Indépendants","Independientes"),44,null,"out"]
  ]},
 head:L3("President: Ilham Aliyev, chairman of the New Azerbaijan Party, credited with 4,567,458 votes (92.12% of valid votes) in the presidential election of 7 February 2024, according to the protocol of the Central Election Commission. He appoints the Prime Minister with the consent of the Milli Majlis and appoints and dismisses the ministers (Article 109 of the Constitution).",
  "Président : Ilham Aliyev, président du Parti du nouvel Azerbaïdjan, crédité de 4 567 458 voix (92,12 % des voix valables) à la présidentielle du 7 février 2024, selon le protocole de la Commission électorale centrale. Il nomme le Premier ministre avec l'accord du Milli Majlis, et nomme et révoque les ministres (article 109 de la Constitution).",
  "Presidente: Ilham Aliyev, líder del Partido Nuevo Azerbaiyán, con 4 567 458 votos (92,12 % de los votos válidos) en la presidencial del 7 de febrero de 2024, según el acta de la Comisión Electoral Central. Nombra al primer ministro con el consentimiento del Milli Majlis y nombra y destituye a los ministros (artículo 109 de la Constitución)."),
 govNote:L3("The Cabinet of Ministers is subordinate and accountable to the President (Article 114 of the Constitution). The New Azerbaijan Party holds 68 of the 125 seats, five more than the absolute majority of 63; independents hold 44 seats and ten small parties 13, one of them REAL. Freedom House writes that power remains heavily concentrated in the hands of Ilham Aliyev and his extended family.",
  "Le Cabinet des ministres est subordonné au président et lui rend compte (article 114 de la Constitution). Le Parti du nouvel Azerbaïdjan détient 68 des 125 sièges, cinq de plus que la majorité absolue de 63 ; les indépendants ont 44 sièges et dix petits partis 13, dont un pour REAL. Freedom House écrit que le pouvoir reste fortement concentré entre les mains d'Ilham Aliyev et de sa famille élargie.",
  "El Gabinete de Ministros está subordinado al presidente y le rinde cuentas (artículo 114 de la Constitución). El Partido Nuevo Azerbaiyán tiene 68 de los 125 escaños, cinco más que la mayoría absoluta de 63; los independientes suman 44 escaños y diez partidos pequeños 13, uno de ellos REAL. Freedom House escribe que el poder sigue muy concentrado en manos de Ilham Aliyev y de su familia extensa."),
 notes:[
  L3("Seats: preliminary results of the Central Election Commission reported by JAMnews on 2 September 2024 (New Azerbaijan Party 68, independents 44, Civic Solidarity 3, Justice, Law and Democracy 2, one seat each for REAL and seven other parties); the list of 125 deputies approved by the Constitutional Court on 21 September 2024 (APA) gives the same 68 for the ruling party. Official figures that cannot be checked independently. 'In government': only the New Azerbaijan Party, the President's party; no source read gives each minister's party, so the government's make-up is not shown. The other groups are shown outside the government, which does not mean they oppose it; Freedom House scores the opposition's chance to gain power through elections 0 out of 4.",
   "Sièges : résultats préliminaires de la Commission électorale centrale rapportés par JAMnews le 2 septembre 2024 (Parti du nouvel Azerbaïdjan 68, indépendants 44, Solidarité civique 3, Justice, Droit et Démocratie 2, un siège chacun pour REAL et sept autres partis) ; la liste des 125 députés validée par la Cour constitutionnelle le 21 septembre 2024 (APA) donne les mêmes 68 sièges au parti au pouvoir. Chiffres officiels qui ne peuvent pas être vérifiés de façon indépendante. « Au gouvernement » : seulement le Parti du nouvel Azerbaïdjan, le parti du président ; aucune source lue ne donne le parti de chaque ministre, la composition du gouvernement n'est donc pas représentée. Les autres groupes figurent hors du gouvernement, ce qui ne veut pas dire qu'ils s'y opposent ; Freedom House note 0 sur 4 les chances de l'opposition d'accéder au pouvoir par les élections.",
   "Escaños: resultados preliminares de la Comisión Electoral Central según JAMnews el 2 de septiembre de 2024 (Partido Nuevo Azerbaiyán 68, independientes 44, Solidaridad Cívica 3, Justicia, Derecho y Democracia 2, un escaño cada uno para REAL y otros siete partidos); la lista de los 125 diputados aprobada por el Tribunal Constitucional el 21 de septiembre de 2024 (APA) da los mismos 68 al partido gobernante. Cifras oficiales que no pueden verificarse de forma independiente. «En el gobierno»: solo el Partido Nuevo Azerbaiyán, el partido del presidente; ninguna fuente leída da el partido de cada ministro, así que la composición del gobierno no se muestra. Los demás grupos figuran fuera del gobierno, lo que no significa que se opongan a él; Freedom House puntúa con 0 de 4 las posibilidades de la oposición de llegar al poder por las urnas.")
 ]
};
POWER.china={asOf:"2026-12-11",
 chamber:{name:L3("National People's Congress (14th, elected in 2023)","Assemblée populaire nationale (14e, élue en 2023)","Asamblea Popular Nacional (XIV, elegida en 2023)"),total:2839,majority:1420,
  src:"https://cj.sina.com.cn/articles/view/5044281310/12ca99fde02002lrgi",
  // [label, seats, party card id or null, "gov"|"out"|"vac"]
  groups:[[L3("All 2,839 deputies: Communist Party members, members of the eight democratic parties and non-party figures (no breakdown by party published)","Les 2 839 députés : membres du Parti communiste, membres des huit partis démocratiques et personnalités sans parti (aucune répartition par parti publiée)","Los 2.839 diputados: miembros del Partido Comunista, miembros de los ocho partidos democráticos y personalidades sin partido (no se publica el reparto por partido)"),2839,null,"gov"]]},
 govNote:L3("No count of deputies by party is published, so the chart shows one block. Deputies are elected for five years by provincial congresses and the armed forces, and the Communist Party vets all candidates (Freedom House). On 10 March 2023 the NPC elected Communist Party General Secretary Xi Jinping President with all 2,952 votes cast (People's Daily).","Aucun décompte des députés par parti n'est publié : l'hémicycle montre donc un seul bloc. Les députés sont élus pour cinq ans par les congrès des provinces et par les forces armées, et le Parti communiste filtre tous les candidats (Freedom House). Le 10 mars 2023, l'APN a élu président le secrétaire général du Parti communiste, Xi Jinping, avec la totalité des 2 952 voix exprimées (Quotidien du peuple).","No se publica ningún recuento de diputados por partido, así que el hemiciclo muestra un solo bloque. Los diputados son elegidos por cinco años por los congresos provinciales y las fuerzas armadas, y el Partido Comunista filtra a todos los candidatos (Freedom House). El 10 de marzo de 2023 la ANP eligió presidente al secretario general del Partido Comunista, Xi Jinping, con la totalidad de los 2.952 votos emitidos (Diario del Pueblo)."),
 notes:[
  L3("2,977 deputies were elected in early 2023 (Xinhua). After removals and resignations, the NPC Standing Committee gave 2,847 deputies on 28 August 2026 (announcement no. 19, Xinhua) and 2,839 on 6 November 2026 (announcement no. 20, text carried by Sina). The majority shown is more than half of 2,839 (calculation); constitutional amendments need two thirds of the deputies (Constitution, Art. 64).","2 977 députés ont été élus début 2023 (Xinhua). Après révocations et démissions, le Comité permanent de l'APN en comptait 2 847 le 28 août 2026 (annonce n° 19, Xinhua) et 2 839 le 6 novembre 2026 (annonce n° 20, texte repris par Sina). La majorité affichée correspond à plus de la moitié de 2 839 (calcul) ; un amendement constitutionnel exige les deux tiers des députés (Constitution, art. 64).","En 2023 se eligieron 2.977 diputados (Xinhua). Tras destituciones y dimisiones, el Comité Permanente de la ANP contaba 2.847 el 28 de agosto de 2026 (anuncio n.º 19, Xinhua) y 2.839 el 6 de noviembre de 2026 (anuncio n.º 20, texto reproducido por Sina). La mayoría indicada corresponde a más de la mitad de 2.839 (cálculo); una enmienda constitucional exige dos tercios de los diputados (Constitución, art. 64)."),
  L3("Since 2018, more than 152,000 members of the democratic parties and non-party figures have served as deputies at all levels, including six vice-chairs and 44 members of the NPC Standing Committee (State Council white paper, 2021); no figure is published for the full NPC.","Depuis 2018, plus de 152 000 membres des partis démocratiques et personnalités sans parti ont été députés à tous les niveaux, dont six vice-présidents et 44 membres du Comité permanent de l'APN (livre blanc du Conseil des affaires d'État, 2021) ; aucun chiffre n'est publié pour l'APN entière.","Desde 2018, más de 152.000 miembros de los partidos democráticos y personalidades sin partido han sido diputados en todos los niveles, entre ellos seis vicepresidentes y 44 miembros del Comité Permanente de la ANP (libro blanco del Consejo de Estado, 2021); no se publica ninguna cifra para el conjunto de la ANP."),
  L3("No breakdown of the State Council by party is published, so no government block is shown. The source pages were consulted on 11 December 2026.","Aucune répartition du Conseil des affaires d'État par parti n'est publiée : aucun bloc gouvernement n'est affiché. Les pages sources ont été consultées le 11 décembre 2026.","No se publica el reparto del Consejo de Estado por partido, así que no se muestra ningún bloque de gobierno. Las páginas de origen se consultaron el 11 de diciembre de 2026.")
 ]
};

// Canada (15 Dec 2026). Seats: House of Commons party standings after the 7 December 2026 by-elections. Parliamentary system.
POWER.canada={
  asOf: "2026-12-15",
  chamber: {
    name: L3("House of Commons (45th Parliament, elected 28 April 2025)",
       "Chambre des communes (45e législature, élue le 28 avril 2025)",
       "Cámara de los Comunes (45.ª legislatura, elegida el 28 de abril de 2025)"),
    total: 343,
    majority: 172,
    src: "https://www.ourcommons.ca/members/en/party-standings",
    groups: [
      [
        L3("NDP",
           "NPD",
           "NDP"),
        7,
        "ndp",
        "out"
      ],
      [
        L3("Greens",
           "Verts",
           "Verdes"),
        1,
        null,
        "out"
      ],
      [
        L3("Bloc Québécois",
           "Bloc Québécois",
           "Bloc Québécois"),
        21,
        "bq",
        "out"
      ],
      [
        L3("Liberals",
           "Libéraux",
           "Liberales"),
        176,
        "lpc",
        "gov"
      ],
      [
        L3("Conservatives",
           "Conservateurs",
           "Conservadores"),
        137,
        "cpc",
        "out"
      ],
      [
        L3("Vacant",
           "Vacant",
           "Vacante"),
        1,
        null,
        "vac"
      ]
    ]
  },
  head: L3("Prime Minister: Mark Carney (Liberal). No Deputy Prime Minister appears on the official Cabinet list. Leader of the Opposition: Pierre Poilievre (Conservative). Head of state: King Charles III, represented by Governor General Louise Arbour since 8 June 2026.",
     "Premier ministre : Mark Carney (Parti libéral). Aucun vice-Premier ministre ne figure sur la liste officielle du Cabinet. Chef de l’opposition : Pierre Poilievre (Parti conservateur). Chef de l’État : le roi Charles III, représenté par la gouverneure générale Louise Arbour depuis le 8 juin 2026.",
     "Primer ministro: Mark Carney (Partido Liberal). En la lista oficial del Gabinete no figura ningún viceprimer ministro. Líder de la oposición: Pierre Poilievre (Partido Conservador). Jefe del Estado: el rey Carlos III, representado por la gobernadora general Louise Arbour desde el 8 de junio de 2026."),
  notes: [
    L3("Seats: House of Commons website, read on 15 December 2026, after the by-elections of 7 December. At the general election of 28 April 2025 the result was: Liberals 169, Conservatives 144, Bloc Québécois 22, NDP 7, Greens 1. MPs who changed party, resignations and by-elections explain the difference. The vacant seat is Parry Sound—Muskoka (Ontario).",
       "Sièges : site de la Chambre des communes, consulté le 15 décembre 2026, après les élections partielles du 7 décembre. À l’élection générale du 28 avril 2025, le résultat était : libéraux 169, conservateurs 144, Bloc Québécois 22, NPD 7, Verts 1. Des députés qui ont changé de parti, des démissions et des élections partielles expliquent l’écart. Le siège vacant est Parry Sound—Muskoka (Ontario).",
       "Escaños: web de la Cámara de los Comunes, consultada el 15 de diciembre de 2026, tras las elecciones parciales del 7 de diciembre. En las elecciones generales del 28 de abril de 2025 el resultado fue: liberales 169, conservadores 144, Bloc Québécois 22, NDP 7, Verdes 1. Los diputados que cambiaron de partido, las dimisiones y las elecciones parciales explican la diferencia. El escaño vacante es Parry Sound—Muskoka (Ontario)."),
    L3("“In government”: the Liberal Party governs alone, with 4 seats more than the majority of 172. A party needs at least 12 MPs to be recognised in House proceedings: the NDP (7) and the Greens (1) are below that number.",
       "« Au gouvernement » : le Parti libéral gouverne seul, avec 4 sièges de plus que la majorité de 172. Il faut au moins 12 députés pour être un parti reconnu dans les travaux de la Chambre : le NPD (7) et les Verts (1) sont en dessous.",
       "«En el gobierno»: el Partido Liberal gobierna solo, con 4 escaños más que la mayoría de 172. Hacen falta al menos 12 diputados para ser un partido reconocido en los trabajos de la Cámara: el NDP (7) y los Verdes (1) están por debajo."),
    L3("Senate (105 seats, not shown): senators are appointed, not elected, on the Prime Minister’s advice. A bill must be passed in the same form by both chambers. No breakdown by group is given, because the official table could not be read.",
       "Sénat (105 sièges, non représenté) : les sénateurs sont nommés, et non élus, sur l’avis du Premier ministre. Un projet de loi doit être adopté dans les mêmes termes par les deux chambres. La répartition par groupe n’est pas donnée, car le tableau officiel n’a pas pu être lu.",
       "Senado (105 escaños, no representado): los senadores son nombrados, no elegidos, a propuesta del primer ministro. Un proyecto de ley debe aprobarse con el mismo texto en ambas cámaras. No se da el reparto por grupos porque no se pudo leer la tabla oficial.")
  ]
};
