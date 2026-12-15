/* Barotico: Canada (created 15 December 2026, preview). Party names are shown in the reading language: Canada is officially bilingual. */
(function(){
var N=function(o){return (typeof lang!=="undefined"&&o[lang])||o.en};
BAROTICO.add("canada", {
  iso: "CA",
  continent: "americas",
  region: "nam",
  updated: "2026-12-15",
  name: L3("Canada",
     "Canada",
     "Canadá"),
  sub: L3("Federal parliamentary constitutional monarchy · 41.8 million people (StatCan, July 2026)",
     "Monarchie constitutionnelle fédérale, régime parlementaire · 41,8 millions d’habitants (StatCan, juillet 2026)",
     "Monarquía constitucional federal, sistema parlamentario · 41,8 millones de habitantes (StatCan, julio de 2026)"),
  elec: {
    date: "2029-10-15",
    approx: false,
    none: false,
    label: L3("Next federal election: 15 October 2029",
       "Prochaine élection fédérale : le 15 octobre 2029",
       "Próximas elecciones federales: 15 de octubre de 2029"),
    detail: L3("The Canada Elections Act sets the vote on the third Monday of October in the fourth calendar year after the last one (28 April 2025). It leaves untouched the Governor General’s power to dissolve Parliament earlier. If the day clashes with, for example, a religious day or a provincial or municipal election, it can move to the next day or to the Monday of the following week.",
       "La Loi électorale du Canada fixe le scrutin au troisième lundi d’octobre de la quatrième année civile qui suit la dernière élection (28 avril 2025). Elle ne touche pas au pouvoir du gouverneur général de dissoudre le Parlement plus tôt. Si ce jour coïncide, par exemple, avec une fête religieuse ou une élection provinciale ou municipale, il peut être reporté au lendemain ou au lundi de la semaine suivante.",
       "La Ley Electoral de Canadá fija la votación el tercer lunes de octubre del cuarto año natural posterior a las últimas elecciones (28 de abril de 2025). No afecta al poder del gobernador general de disolver antes el Parlamento. Si ese día coincide, por ejemplo, con una fiesta religiosa o con unas elecciones provinciales o municipales, puede pasar al día siguiente o al lunes de la semana siguiente."),
    short: L3("15 Oct 2029",
       "15 oct. 2029",
       "15 oct. 2029"),
    src: {
      t: "Canada Elections Act, s. 56.1 and 56.2 (laws-lois.justice.gc.ca)",
      u: "https://laws-lois.justice.gc.ca/eng/acts/E-2.01/page-6.html"
    }
  },
  val: {
    life: 82.6,
    school: 15.9,
    hdi: [16, 0.939],
    hom: [1.6, 2025],
    rsf: [20, 78.76],
    fh: [97, "F"],
    cpi: [75, 16]
  },
  valSrc: {
    life: {
      t: "UNDP, Human Development Report 2025, Table 1",
      u: "https://hdr.undp.org/sites/default/files/2025_HDR/HDR25_Statistical_Annex_HDI_Table.pdf"
    },
    school: {
      t: "UNDP, Human Development Report 2025, Table 1 (expected years of schooling)",
      u: "https://hdr.undp.org/sites/default/files/2025_HDR/HDR25_Statistical_Annex_HDI_Table.pdf"
    },
    hdi: {
      t: "UNDP, Human Development Report 2025, Table 1",
      u: "https://hdr.undp.org/sites/default/files/2025_HDR/HDR25_Statistical_Annex_HDI_Table.pdf"
    },
    hom: {
      t: "Statistics Canada, Police-reported crime statistics, 2025 (672 homicides, 1.61 per 100,000)",
      u: "https://www150.statcan.gc.ca/n1/daily-quotidien/260722/dq260722a-eng.htm"
    },
    rsf: {
      t: "RSF, World Press Freedom Index 2026: Canada",
      u: "https://rsf.org/en/country/canada"
    },
    fh: {
      t: "Freedom House, Freedom in the World 2026: Canada",
      u: "https://freedomhouse.org/country/canada/freedom-world/2026"
    },
    cpi: {
      t: "Transparency International, CPI 2025: Canada",
      u: "https://www.transparency.org/en/countries/canada"
    }
  },
  sat: {
    v: "63 %",
    label: L3("Approval",
       "Approbation",
       "Aprobación"),
    u: L3("approve of Mark Carney’s performance as Prime Minister; 29% disapprove (Liaison Strategies, 1,000 people, 29 Nov. to 12 Dec. 2026)",
       "approuvent l’action de Mark Carney comme Premier ministre ; 29 % la désapprouvent (Liaison Strategies, 1 000 personnes, du 29 nov. au 12 déc. 2026)",
       "aprueba la gestión de Mark Carney como primer ministro; el 29 % la desaprueba (Liaison Strategies, 1.000 personas, del 29 nov. al 12 dic. 2026)"),
    src: {
      t: "Liaison Strategies, federal tracker, 14 December 2026",
      u: "https://press.liaisonstrategies.ca/federal-tracker-liberals-lead-by-nine-carney-63-december-14-2026/"
    }
  },
  fun: L3("<span class=\"mono\">1</span> vote decided the seat of Terrebonne, near Montreal, in April 2025.",
     "<span class=\"mono\">1</span> voix a décidé du siège de Terrebonne, près de Montréal, en avril 2025.",
     "<span class=\"mono\">1</span> voto decidió el escaño de Terrebonne, cerca de Montreal, en abril de 2025."),
  funNote: L3("The seat went to the Liberals on election night, to the Bloc Québécois when the results were checked, then back to the Liberals by one vote after a recount. One ballot sent by post had come back to the voter because of a wrong postal code on an Elections Canada label. The Supreme Court annulled the result in February 2026, and the rematch on 13 April had 48 names to choose from. So yes, one vote can count.",
     "Le siège est allé aux libéraux le soir de l’élection, au Bloc Québécois lors de la vérification des résultats, puis de nouveau aux libéraux, pour une voix, après un recomptage. Un bulletin envoyé par la poste était revenu chez l’électrice à cause d’un mauvais code postal sur une étiquette d’Élections Canada. La Cour suprême a annulé le résultat en février 2026, et le match retour du 13 avril proposait 48 noms. Oui, une voix peut compter.",
     "El escaño fue para los liberales la noche electoral, para el Bloc Québécois al verificarse los resultados y de nuevo para los liberales, por un voto, tras un recuento. Una papeleta enviada por correo había vuelto a casa de la votante por un código postal erróneo en una etiqueta de Elections Canada. El Tribunal Supremo anuló el resultado en febrero de 2026, y en la repetición del 13 de abril había 48 nombres para elegir. Así que sí: un voto puede contar."),
  levels: [
    [
      L3("King and Governor General",
         "Roi et gouverneure générale",
         "Rey y gobernadora general"),
      L3("King Charles III is head of state. The Governor General represents him: she signs bills into law, opens and dissolves Parliament and swears in the Prime Minister. Louise Arbour has held the post since 8 June 2026.",
         "Le roi Charles III est chef de l’État. La gouverneure générale le représente : elle sanctionne les lois, convoque et dissout le Parlement et fait prêter serment au Premier ministre. Louise Arbour occupe cette fonction depuis le 8 juin 2026.",
         "El rey Carlos III es el jefe del Estado. La gobernadora general lo representa: sanciona las leyes, convoca y disuelve el Parlamento y toma juramento al primer ministro. Louise Arbour ocupa el cargo desde el 8 de junio de 2026.")
    ],
    [
      L3("Federal Parliament and Government",
         "Parlement et gouvernement fédéraux",
         "Parlamento y Gobierno federales"),
      L3("The House of Commons (343 elected MPs) must support the Government; the Senate has 105 seats, filled by appointment on the Prime Minister’s advice. They decide on defence, foreign affairs, money, criminal law, employment insurance and citizenship.",
         "La Chambre des communes (343 députés élus) doit soutenir le gouvernement ; le Sénat compte 105 sièges, pourvus par nomination sur l’avis du Premier ministre. Ils décident de la défense, des affaires étrangères, de la monnaie, du droit criminel, de l’assurance-emploi et de la citoyenneté.",
         "La Cámara de los Comunes (343 diputados elegidos) debe apoyar al Gobierno; el Senado tiene 105 escaños, cubiertos por nombramiento a propuesta del primer ministro. Deciden sobre defensa, asuntos exteriores, moneda, derecho penal, seguro de desempleo y ciudadanía.")
    ],
    [
      L3("10 provinces and 3 territories",
         "10 provinces et 3 territoires",
         "10 provincias y 3 territorios"),
      L3("Each has its own elected assembly and government. They run schools, health care and roads. Immigration and farming are shared with the federal level.",
         "Chacun a son assemblée élue et son gouvernement. Ils gèrent les écoles, la santé et les routes. L’immigration et l’agriculture sont partagées avec le niveau fédéral.",
         "Cada uno tiene su asamblea elegida y su gobierno. Gestionan la educación, la sanidad y las carreteras. La inmigración y la agricultura se comparten con el nivel federal.")
    ],
    [
      L3("Municipalities and band councils",
         "Municipalités et conseils de bande",
         "Municipios y consejos de banda"),
      L3("City councils look after public transport, water, parks, libraries, local police and fire services. Band councils, elected by their members, make local decisions for First Nations communities.",
         "Les conseils municipaux s’occupent des transports en commun, de l’eau, des parcs, des bibliothèques, de la police locale et des pompiers. Les conseils de bande, élus par leurs membres, prennent les décisions locales des communautés des Premières Nations.",
         "Los ayuntamientos se ocupan del transporte público, el agua, los parques, las bibliotecas, la policía local y los bomberos. Los consejos de banda, elegidos por sus miembros, toman las decisiones locales de las comunidades de las Primeras Naciones.")
    ],
    [
      L3("Courts",
         "Tribunaux",
         "Tribunales"),
      L3("Federal, provincial and territorial courts are independent of the government. The Supreme Court of Canada is the last court of appeal.",
         "Les tribunaux fédéraux, provinciaux et territoriaux sont indépendants du gouvernement. La Cour suprême du Canada est la dernière cour d’appel.",
         "Los tribunales federales, provinciales y territoriales son independientes del Gobierno. El Tribunal Supremo de Canadá es la última instancia de apelación.")
    ]
  ],
  vote: [
    L3("First past the post, in one round: the country is divided into 343 ridings (electoral districts). You vote for one candidate; whoever gets the most votes wins the seat, even with less than half.",
       "Scrutin majoritaire à un tour : le pays est divisé en 343 circonscriptions. On vote pour un seul candidat ; celui qui a le plus de voix gagne le siège, même avec moins de la moitié des voix.",
       "Mayoría simple a una vuelta: el país se divide en 343 circunscripciones. Se vota a un solo candidato; quien obtiene más votos gana el escaño, aunque no llegue a la mitad."),
    L3("You do not vote directly for the Prime Minister. The Governor General normally asks the leader of the party with the most MPs to form a government, which must keep the confidence of the House.",
       "On ne vote pas directement pour le Premier ministre. La gouverneure générale demande en principe au chef du parti qui a le plus de députés de former un gouvernement, qui doit garder la confiance de la Chambre.",
       "No se vota directamente al primer ministro. La gobernadora general suele pedir al líder del partido con más diputados que forme un gobierno, que debe conservar la confianza de la Cámara."),
    L3("To vote you must be a Canadian citizen, be at least 18 on election day, be registered, and prove your identity and address. You can vote on election day, at advance polls, at an Elections Canada office or by mail.",
       "Pour voter, il faut être citoyen canadien, avoir au moins 18 ans le jour de l’élection, être inscrit et prouver son identité et son adresse. On peut voter le jour même, par anticipation, dans un bureau d’Élections Canada ou par la poste.",
       "Para votar hay que tener la ciudadanía canadiense y al menos 18 años el día de las elecciones, estar inscrito y acreditar la identidad y el domicilio. Se puede votar el mismo día, por anticipado, en una oficina de Elections Canada o por correo.")
  ],
  law: [
    L3("A bill starts in the House of Commons or the Senate. A bill that raises taxes or spends public money must start in the Commons.",
       "Un projet de loi commence à la Chambre des communes ou au Sénat. S’il lève un impôt ou dépense de l’argent public, il doit commencer aux Communes.",
       "Un proyecto de ley empieza en la Cámara de los Comunes o en el Senado. Si sube impuestos o gasta dinero público, debe empezar en los Comunes."),
    L3("First reading makes the text public; at second reading, members debate and vote on the main idea.",
       "La première lecture rend le texte public ; en deuxième lecture, on débat et on vote sur l’idée générale.",
       "La primera lectura hace público el texto; en la segunda se debate y se vota la idea general."),
    L3("A committee studies it clause by clause, hears witnesses and can propose changes. The chamber then examines the report and votes at third reading.",
       "Un comité l’étudie article par article, entend des témoins et peut proposer des changements. La chambre examine ensuite le rapport et vote en troisième lecture.",
       "Una comisión lo estudia artículo por artículo, escucha a testigos y puede proponer cambios. La cámara examina después el informe y vota en tercera lectura."),
    L3("The other chamber repeats every step. Both must pass exactly the same text, in English and in French.",
       "L’autre chambre refait toutes les étapes. Les deux doivent adopter exactement le même texte, en français et en anglais.",
       "La otra cámara repite todos los pasos. Ambas deben aprobar exactamente el mismo texto, en inglés y en francés."),
    L3("The Governor General gives Royal Assent and the bill becomes law. Parliament says it has never been refused to a federal bill.",
       "La gouverneure générale donne la sanction royale et le texte devient une loi. Selon le Parlement, elle n’a jamais été refusée à un projet de loi fédéral.",
       "La gobernadora general concede la sanción real y el texto se convierte en ley. Según el Parlamento, nunca se ha negado a un proyecto de ley federal.")
  ],
  hard: L3("Trade with the United States is the main unknown: talks broke off in August 2026 and resumed, and Washington threatens to raise tariffs on Canadian cars and parts from 25% to 50% on 1 January 2027. The economy still grew by 2.2% in the third quarter, but inflation was 3.1% in October, unemployment is around 6.5% and the Bank of Canada raised its key rate to 2.75% on 9 December. The federal deficit is forecast at C$62.3bn for 2026-27. Unity is also debated: in an October referendum in Alberta, 74.95% of valid votes were for staying in Canada rather than starting a legal process towards a vote on separation, and Quebec elected a minority Parti Québécois government that promises a vote on sovereignty.",
     "Le commerce avec les États-Unis est la grande inconnue : les discussions ont été rompues en août 2026 avant de reprendre, et Washington menace de faire passer de 25 % à 50 % les droits de douane sur les voitures et pièces canadiennes le 1er janvier 2027. L’économie a tout de même progressé de 2,2 % au troisième trimestre, mais l’inflation était de 3,1 % en octobre, le chômage tourne autour de 6,5 % et la Banque du Canada a relevé son taux directeur à 2,75 % le 9 décembre. Le déficit fédéral est prévu à 62,3 milliards de dollars canadiens pour 2026-2027. L’unité du pays fait aussi débat : en octobre, 74,95 % des voix valables en Alberta étaient pour rester dans le Canada plutôt que de lancer une procédure vers un vote sur la séparation, et le Québec a élu un gouvernement minoritaire du Parti Québécois, qui promet un vote sur la souveraineté.",
     "El comercio con Estados Unidos es la gran incógnita: las conversaciones se rompieron en agosto de 2026 y luego se reanudaron, y Washington amenaza con subir del 25 % al 50 % los aranceles a los coches y piezas canadienses el 1 de enero de 2027. Aun así, la economía creció un 2,2 % en el tercer trimestre, pero la inflación era del 3,1 % en octubre, el paro ronda el 6,5 % y el Banco de Canadá subió su tipo de referencia al 2,75 % el 9 de diciembre. El déficit federal previsto es de 62.300 millones de dólares canadienses en 2026-2027. La unidad del país también se debate: en octubre, el 74,95 % de los votos válidos en Alberta fue para seguir en Canadá en lugar de iniciar un proceso legal hacia una votación sobre la separación, y Quebec eligió un gobierno en minoría del Parti Québécois, que promete una votación sobre la soberanía."),
  why: L3("Since 1867 the Constitution has shared power between a federal level and the provinces, which explains why health care and schools differ from one province to the next. Quebec voters rejected sovereignty in referendums in 1980 and 1995, and the Constitution was changed in 1982 without Quebec’s agreement; its place in Canada is still discussed. The voting system rewards votes grouped in one area: in April 2025, the Bloc Québécois and the NDP each won 6.3% of the vote, but the Bloc, present only in Quebec, took 22 seats and the NDP 7.",
     "Depuis 1867, la Constitution partage le pouvoir entre un niveau fédéral et les provinces : c’est pourquoi la santé et l’école changent d’une province à l’autre. Les Québécois ont rejeté la souveraineté par référendum en 1980 et en 1995, et la Constitution a été modifiée en 1982 sans l’accord du Québec ; sa place dans le Canada fait toujours débat. Le mode de scrutin avantage les voix regroupées dans une même région : en avril 2025, le Bloc Québécois et le NPD ont eu chacun 6,3 % des voix, mais le Bloc, présent seulement au Québec, a obtenu 22 sièges et le NPD 7.",
     "Desde 1867, la Constitución reparte el poder entre un nivel federal y las provincias; por eso la sanidad y la escuela cambian de una provincia a otra. Los quebequeses rechazaron la soberanía en referéndum en 1980 y en 1995, y la Constitución se modificó en 1982 sin el acuerdo de Quebec; su lugar en Canadá sigue en debate. El sistema electoral favorece los votos concentrados en una misma zona: en abril de 2025, el Bloc Québécois y el NDP obtuvieron cada uno el 6,3 % de los votos, pero el Bloc, presente solo en Quebec, logró 22 escaños y el NDP 7."),
  method: L3("Four parties have a card: those that elected at least 12 MPs on 28 April 2025, the number needed for a recognised group in the House of Commons, or won at least 3% of the vote. They are the Liberals, the Conservatives, the Bloc Québécois and the NDP. The Green Party (1 seat, 1.2%) and the People’s Party (no seat, 0.7%) have no card; the Greens appear in the seat chart.\n\nVote shares are Elections Canada’s official results. Seats start from that election and include the MPs who changed party and the by-elections up to 7 December 2026, as shown on the House of Commons website on 15 December. One seat is vacant.\n\nThe public-spending chart and the party pluralism score shown for other countries are missing: we do not yet have comparable data for Canada. The wage is an average, not a median, calculated from Statistics Canada’s weekly figure. Promises are followed by the Polimeter of Université Laval; its last published count found dates from April 2026.\n\nPress links come from CBC/Radio-Canada, The Canadian Press and outlets that carry it, The Globe and Mail, CTV News (and its sister channel CP24), Global News and La Presse. Official sources come first. Cases still before the courts are left out, such as the use of the Emergencies Act in 2022, which the Supreme Court has yet to rule on.\n\nThe official-proceedings section lists findings by the Ethics Commissioner, the Commissioner of Canada Elections and the House of Commons over ten years. These registers were searched but not read line by line: a little-covered decision may be missing. Removals from a parliamentary group are not listed.\n\nLeft-right positions come from the expert survey CHES-Canada 2023.",
     "Quatre partis ont une fiche : ceux qui ont fait élire au moins 12 députés le 28 avril 2025, le nombre nécessaire pour former un groupe reconnu à la Chambre des communes, ou qui ont obtenu au moins 3 % des voix. Ce sont les libéraux, les conservateurs, le Bloc Québécois et le NPD. Le Parti vert (1 siège, 1,2 %) et le Parti populaire (aucun siège, 0,7 %) n’ont pas de fiche ; les Verts apparaissent dans le graphique des sièges.\n\nLes parts de voix sont les résultats officiels d’Élections Canada. Les sièges partent de cette élection et tiennent compte des députés qui ont changé de parti et des élections partielles jusqu’au 7 décembre 2026, d’après le site de la Chambre des communes le 15 décembre. Un siège est vacant.\n\nLe graphique des dépenses publiques et le score de pluralisme des partis affichés pour d’autres pays manquent : nous n’avons pas encore de données comparables pour le Canada. Le salaire est une moyenne, pas une médiane, calculée à partir du chiffre hebdomadaire de Statistique Canada. Les promesses sont suivies par le Polimètre de l’Université Laval ; son dernier décompte publié que nous avons trouvé date d’avril 2026.\n\nLes liens de presse viennent de CBC/Radio-Canada, de La Presse Canadienne et des médias qui la reprennent, du Globe and Mail, de CTV News (et de sa chaîne sœur CP24), de Global News et de La Presse. Les sources officielles passent d’abord. Les affaires encore en cours de jugement sont laissées de côté, comme le recours à la Loi sur les mesures d’urgence en 2022, sur lequel la Cour suprême doit encore trancher.\n\nLa rubrique des procédures reprend, sur dix ans, les décisions du commissaire aux conflits d’intérêts et à l’éthique, du commissaire aux élections fédérales et de la Chambre des communes. Ces registres ont été interrogés, mais pas lus ligne par ligne : une décision peu connue peut manquer. Les exclusions d’un groupe parlementaire ne sont pas reprises.\n\nLes positions gauche-droite viennent de l’enquête d’experts CHES-Canada 2023.",
     "Cuatro partidos tienen ficha: los que lograron al menos 12 diputados el 28 de abril de 2025, el número necesario para formar un grupo reconocido en la Cámara de los Comunes, o al menos el 3 % de los votos. Son los liberales, los conservadores, el Bloc Québécois y el NDP. El Partido Verde (1 escaño, 1,2 %) y el Partido Popular (ningún escaño, 0,7 %) no tienen ficha; los Verdes aparecen en el gráfico de escaños.\n\nLos porcentajes de voto son los resultados oficiales de Elections Canada. Los escaños parten de esas elecciones e incluyen a los diputados que cambiaron de partido y las elecciones parciales hasta el 7 de diciembre de 2026, según la web de la Cámara de los Comunes el 15 de diciembre. Hay un escaño vacante.\n\nFaltan el gráfico de gasto público y la puntuación de pluralismo de los partidos que se muestran en otros países: aún no tenemos datos comparables para Canadá. El salario es una media, no una mediana, calculada a partir de la cifra semanal de Statistics Canada. El Polimètre de la Université Laval sigue las promesas; el último recuento publicado que hemos encontrado es de abril de 2026.\n\nLos enlaces de prensa proceden de CBC/Radio-Canada, The Canadian Press y los medios que la reproducen, The Globe and Mail, CTV News (y su canal hermano CP24), Global News y La Presse. Las fuentes oficiales van primero. Los asuntos aún pendientes de sentencia quedan fuera, como el uso de la Ley de Emergencias en 2022, sobre el que el Tribunal Supremo aún no se ha pronunciado.\n\nEl apartado de procedimientos recoge, en diez años, las decisiones del comisionado de Ética, del comisionado de Elecciones de Canadá y de la Cámara de los Comunes. Se han consultado estos registros, pero no línea por línea: puede faltar alguna decisión poco conocida. No se incluyen las expulsiones de un grupo parlamentario.\n\nLas posiciones izquierda-derecha proceden de la encuesta a expertos CHES-Canada 2023."),
  srcs: {
    fun: [
      [
        L3("Global News: Supreme Court overturns the one-vote result in Terrebonne (February 2026)",
           "Global News : la Cour suprême annule le résultat à une voix près à Terrebonne (février 2026)",
           "Global News: el Tribunal Supremo anula el resultado por un voto en Terrebonne (febrero de 2026)"),
        "https://globalnews.ca/news/11666819/terrebonne-canada-election-ruling/"
      ],
      [
        L3("CP24: the three by-elections of 13 April 2026 (history of the seat, 48 names on the ballot)",
           "CP24 : les trois élections partielles du 13 avril 2026 (histoire du siège, 48 noms sur le bulletin)",
           "CP24: las tres elecciones parciales del 13 de abril de 2026 (historia del escaño, 48 nombres en la papeleta)"),
        "https://www.cp24.com/news/canada/2026/04/14/pm-mark-carneys-liberals-win-majority-government-after-byelection-victory/"
      ]
    ],
    levels: [
      [
        L3("Governor General of Canada: role and current holder",
           "Gouverneure générale du Canada : rôle et titulaire actuelle",
           "Gobernadora general de Canadá: función y titular actual"),
        "https://www.gg.ca/en/governor-general"
      ],
      [
        L3("Parliament of Canada: the branches of government",
           "Parlement du Canada : les branches de l’État",
           "Parlamento de Canadá: los poderes del Estado"),
        "https://learn.parl.ca/understanding-comprendre/en/canada-system-of-government/the-branches-of-government/"
      ],
      [
        L3("Parliament of Canada: the constitutional monarchy",
           "Parlement du Canada : la monarchie constitutionnelle",
           "Parlamento de Canadá: la monarquía constitucional"),
        "https://learn.parl.ca/understanding-comprendre/en/canada-system-of-government/canadas-constitutional-monarchy/"
      ],
      [
        L3("Senate of Canada: senators (105 seats)",
           "Sénat du Canada : les sénateurs (105 sièges)",
           "Senado de Canadá: los senadores (105 escaños)"),
        "https://sencanada.ca/en/senators/"
      ],
      [
        L3("Canada.ca: who does what (federal, provinces, municipalities, band councils)",
           "Canada.ca : qui fait quoi (fédéral, provinces, municipalités, conseils de bande)",
           "Canada.ca: quién hace qué (federal, provincias, municipios, consejos de banda)"),
        "https://www.canada.ca/en/immigration-refugees-citizenship/services/new-immigrants/learn-about-canada/governement.html"
      ],
      [
        L3("Discover Canada: how Canadians govern themselves",
           "Découvrir le Canada : comment les Canadiens se gouvernent",
           "Discover Canada: cómo se gobiernan los canadienses"),
        "https://www.canada.ca/en/immigration-refugees-citizenship/corporate/publications-manuals/discover-canada/read-online/how-canadians-govern-themselves.html"
      ]
    ],
    law: [
      [
        L3("Parliament of Canada: how a bill becomes a law",
           "Parlement du Canada : comment un projet de loi devient une loi",
           "Parlamento de Canadá: cómo un proyecto se convierte en ley"),
        "https://learn.parl.ca/understanding-comprendre/en/how-parliament-works/how-a-bill-becomes-a-law/"
      ]
    ],
    hard: [
      [
        L3("CP24: higher US auto tariffs threatened for 1 January 2027 (10 December 2026)",
           "CP24 : droits de douane américains plus élevés sur l’automobile, menace pour le 1er janvier 2027 (10 décembre 2026)",
           "CP24: amenaza de aranceles estadounidenses más altos al automóvil para el 1 de enero de 2027 (10 de diciembre de 2026)"),
        "https://www.cp24.com/news/canada/2026/12/10/high-probability-us-ambassador-says-increased-auto-tariffs-are-coming-in-january/"
      ],
      [
        L3("Bank of Canada: decision of 9 December 2026",
           "Banque du Canada : décision du 9 décembre 2026",
           "Banco de Canadá: decisión del 9 de diciembre de 2026"),
        "https://www.bankofcanada.ca/2026/12/fad-press-release-2026-12-09/"
      ],
      [
        L3("Parliamentary Budget Officer: assessment of Budget 2026",
           "Directeur parlementaire du budget : évaluation du budget de 2026",
           "Oficina Parlamentaria del Presupuesto: evaluación del presupuesto de 2026"),
        "https://distribution-a617274656661637473.pbo-dpb.ca/9c3593bb562f9f6c2104707d798decd86827c1056b3648f67dec5e3ae40f2a76"
      ],
      [
        L3("Elections Alberta: official referendum results (19 October 2026)",
           "Elections Alberta : résultats officiels du référendum (19 octobre 2026)",
           "Elections Alberta: resultados oficiales del referéndum (19 de octubre de 2026)"),
        "https://www.elections.ab.ca/resources/media/news-releases/2026-10-29-2/"
      ],
      [
        L3("The Canadian Press: five takeaways from the Quebec election (October 2026)",
           "La Presse Canadienne : cinq leçons de l’élection québécoise (octobre 2026)",
           "The Canadian Press: cinco claves de las elecciones de Quebec (octubre de 2026)"),
        "https://www.chroniclejournal.com/news/national/five-takeways-from-quebec-election-as-parti-qu-b-cois-forms-minority-government/article_f416f667-77ca-5cf9-a5a7-38f5c2db0e3b.html"
      ]
    ],
    why: [
      [
        L3("Discover Canada: the federal state since 1867",
           "Découvrir le Canada : l’État fédéral depuis 1867",
           "Discover Canada: el Estado federal desde 1867"),
        "https://www.canada.ca/en/immigration-refugees-citizenship/corporate/publications-manuals/discover-canada/read-online/how-canadians-govern-themselves.html"
      ],
      [
        L3("Discover Canada: modern Canada (referendums of 1980 and 1995, Constitution of 1982)",
           "Découvrir le Canada : le Canada moderne (référendums de 1980 et 1995, Constitution de 1982)",
           "Discover Canada: el Canadá moderno (referéndums de 1980 y 1995, Constitución de 1982)"),
        "https://www.canada.ca/en/immigration-refugees-citizenship/corporate/publications-manuals/discover-canada/read-online/modern-canada.html"
      ],
      [
        L3("Elections Canada: share of the vote by party, 2025",
           "Élections Canada : part des voix par parti, 2025",
           "Elections Canada: porcentaje de voto por partido, 2025"),
        "https://elections.ca/res/rep/off/ovrGE45/62/table9E.html"
      ],
      [
        L3("Elections Canada: seats by party, 2025",
           "Élections Canada : sièges par parti, 2025",
           "Elections Canada: escaños por partido, 2025"),
        "https://elections.ca/res/rep/off/ovrGE45/62/table7E.html"
      ]
    ],
    vote: [
      [
        L3("Elections Canada: the electoral system",
           "Élections Canada : le système électoral",
           "Elections Canada: el sistema electoral"),
        "https://www.elections.ca/content.aspx?section=res&dir=ces&document=part1&lang=e"
      ],
      [
        L3("Elections Canada: ways to vote",
           "Élections Canada : les façons de voter",
           "Elections Canada: formas de votar"),
        "https://www.elections.ca/content.aspx?section=vot&dir=vote&document=index&lang=e"
      ],
      [
        L3("Elections Canada: seats by party, 2025 (343 seats)",
           "Élections Canada : sièges par parti, 2025 (343 sièges)",
           "Elections Canada: escaños por partido, 2025 (343 escaños)"),
        "https://elections.ca/res/rep/off/ovrGE45/62/table7E.html"
      ]
    ],
    gov: [
      [
        L3("House of Commons: party standings",
           "Chambre des communes : répartition des sièges",
           "Cámara de los Comunes: reparto de escaños"),
        "https://www.ourcommons.ca/members/en/party-standings"
      ],
      [
        L3("CP24: the Liberals win a majority (April 2026)",
           "CP24 : les libéraux obtiennent la majorité (avril 2026)",
           "CP24: los liberales logran la mayoría (abril de 2026)"),
        "https://www.cp24.com/news/canada/2026/04/14/pm-mark-carneys-liberals-win-majority-government-after-byelection-victory/"
      ],
      [
        L3("The Canadian Press: the by-elections of 7 December 2026",
           "La Presse Canadienne : les élections partielles du 7 décembre 2026",
           "The Canadian Press: las elecciones parciales del 7 de diciembre de 2026"),
        "https://cfjctoday.com/2026/12/08/loss-for-tories-ndp-gain-mixed-bag-for-liberals-5-things-about-byelection-results/"
      ],
      [
        L3("Prime Minister of Canada: the Cabinet",
           "Premier ministre du Canada : le Cabinet",
           "Primer ministro de Canadá: el Gabinete"),
        "https://www.pm.gc.ca/en/cabinet"
      ],
      [
        L3("Angus Reid Institute: performance of the Carney government (November 2026)",
           "Institut Angus Reid : bilan du gouvernement Carney vu par l’opinion (novembre 2026)",
           "Angus Reid Institute: valoración del Gobierno de Carney (noviembre de 2026)"),
        "https://angusreid.org/the-carney-checkup-pms-government-is-assessed-well-on-international-affairs-but-less-so-on-canadians-core-concerns/"
      ]
    ]
  },
  gov: {
    who: L3("Liberal Party government led by Prime Minister Mark Carney, without coalition partners. François-Philippe Champagne is in charge of Finance and National Revenue; Dominic LeBlanc of trade with the United States and relations with the provinces.",
       "Gouvernement du Parti libéral du Canada dirigé par le Premier ministre Mark Carney, sans partenaire de coalition. François-Philippe Champagne est chargé des Finances et du Revenu national ; Dominic LeBlanc, du commerce avec les États-Unis et des relations avec les provinces.",
       "Gobierno del Partido Liberal de Canadá dirigido por el primer ministro Mark Carney, sin socios de coalición. François-Philippe Champagne se encarga de Finanzas e Ingresos Nacionales; Dominic LeBlanc, del comercio con Estados Unidos y de las relaciones con las provincias."),
    how: L3("The Liberals won 169 of 343 seats on 28 April 2025, three short of a majority. Five opposition MPs then joined them, and their wins in three by-elections on 13 April 2026 took them past the 172-seat threshold without a general election. After the by-elections of 7 December 2026 they hold 176 seats.",
       "Les libéraux ont obtenu 169 sièges sur 343 le 28 avril 2025, trois de moins que la majorité. Cinq députés de l’opposition les ont ensuite rejoints, et leurs victoires à trois élections partielles le 13 avril 2026 leur ont fait franchir le seuil de 172 sièges, sans élection générale. Après les partielles du 7 décembre 2026, ils ont 176 sièges.",
       "Los liberales obtuvieron 169 de los 343 escaños el 28 de abril de 2025, tres menos que la mayoría. Después se les unieron cinco diputados de la oposición, y sus victorias en tres elecciones parciales el 13 de abril de 2026 les hicieron superar el umbral de 172 escaños sin elecciones generales. Tras las parciales del 7 de diciembre de 2026 tienen 176 escaños."),
    sat: L3("63% approve of Mark Carney’s performance and 29% disapprove (Liaison Strategies, December 2026). Angus Reid measured 58% and 34% in early November, down from 62% approval in September. In that survey, more people said the government had helped than hurt Canada’s standing in the world; the reverse was true for the cost of living and housing.",
       "63 % approuvent l’action de Mark Carney et 29 % la désapprouvent (Liaison Strategies, décembre 2026). Angus Reid mesurait 58 % et 34 % début novembre, contre 62 % d’approbation en septembre. Dans cette enquête, plus de gens jugeaient que le gouvernement avait renforcé la place du Canada dans le monde que l’inverse ; pour le coût de la vie et le logement, c’était le contraire.",
       "El 63 % aprueba la gestión de Mark Carney y el 29 % la desaprueba (Liaison Strategies, diciembre de 2026). Angus Reid medía un 58 % y un 34 % a principios de noviembre, frente a un 62 % de aprobación en septiembre. En esa encuesta, eran más quienes creían que el Gobierno había reforzado la posición de Canadá en el mundo que quienes creían lo contrario; con el coste de la vida y la vivienda ocurría al revés."),
    satSrc: {
      t: "Angus Reid Institute, 16 November 2026 (1,634 adults, 3-6 November)",
      u: "https://angusreid.org/the-carney-checkup-pms-government-is-assessed-well-on-international-affairs-but-less-so-on-canadians-core-concerns/"
    },
    prog: [
      [
        L3("Mandate letter of 21 May 2025: seven priorities for the whole government (United States and allies, one Canadian economy, cost of living, housing, security, immigration and talent, public spending)",
           "Lettre de mandat du 21 mai 2025 : sept priorités pour tout le gouvernement (États-Unis et alliés, une seule économie canadienne, coût de la vie, logement, sécurité, immigration et talents, dépenses publiques)",
           "Carta de mandato del 21 de mayo de 2025: siete prioridades para todo el Gobierno (Estados Unidos y aliados, una sola economía canadiense, coste de la vida, vivienda, seguridad, inmigración y talento, gasto público)"),
        "https://www.pm.gc.ca/en/mandate-letters/2025/05/21/mandate-letter"
      ]
    ],
    track: [
      [
        L3("Polimeter (Université Laval), 27 April 2026: of 440 Liberal promises from 2025, 28 fully kept (6%), 14 partly kept (3%), 113 under way (26%), 273 pending (62%) and 12 broken (3%), after one year.",
           "Polimètre (Université Laval), 27 avril 2026 : sur 440 promesses libérales de 2025, 28 réalisées (6 %), 14 en partie réalisées (3 %), 113 en voie de réalisation (26 %), 273 en suspens (62 %) et 12 rompues (3 %), après un an.",
           "Polimètre (Université Laval), 27 de abril de 2026: de 440 promesas liberales de 2025, 28 cumplidas (6 %), 14 cumplidas en parte (3 %), 113 en marcha (26 %), 273 pendientes (62 %) y 12 incumplidas (3 %), al cabo de un año."),
        "https://pressroom.ulaval.ca/2026/04/27/carney-polimeter-tracking-440-liberal-election-promises-279494da-ac98-4aa1-90f7-ad32eee8c8e5"
      ],
      [
        L3("Parliamentary Budget Officer, on Budget 2026: deficits forecast at C$62.3bn in 2026-27 and C$52.9bn in 2030-31, lower every year than in the spring update; debt peaking at 40.4% of GDP in 2028-29.",
           "Directeur parlementaire du budget, sur le budget de 2026 : déficits prévus de 62,3 milliards de dollars canadiens en 2026-2027 et de 52,9 milliards en 2030-2031, plus faibles chaque année que dans la mise à jour du printemps ; dette au plus haut en 2028-2029, à 40,4 % du PIB.",
           "Oficina Parlamentaria del Presupuesto, sobre el presupuesto de 2026: déficits previstos de 62.300 millones de dólares canadienses en 2026-2027 y de 52.900 millones en 2030-2031, menores cada año que en la actualización de primavera; deuda con un máximo del 40,4 % del PIB en 2028-2029."),
        "https://distribution-a617274656661637473.pbo-dpb.ca/9c3593bb562f9f6c2104707d798decd86827c1056b3648f67dec5e3ae40f2a76"
      ]
    ],
    fx: [
      [
        L3("Bank of Canada, 9 December 2026: growth of 2.2% in the third quarter, inflation at 3.1% in October, unemployment around 6.5%; key rate raised to 2.75%.",
           "Banque du Canada, 9 décembre 2026 : croissance de 2,2 % au troisième trimestre, inflation à 3,1 % en octobre, chômage autour de 6,5 % ; taux directeur relevé à 2,75 %.",
           "Banco de Canadá, 9 de diciembre de 2026: crecimiento del 2,2 % en el tercer trimestre, inflación del 3,1 % en octubre, paro en torno al 6,5 %; tipo de referencia elevado al 2,75 %."),
        "https://www.bankofcanada.ca/2026/12/fad-press-release-2026-12-09/"
      ],
      [
        L3("Statistics Canada: non-permanent residents fell by 154,614 in a year to 2,779,774 on 1 July 2026, or 6.7% of the population, the largest yearly drop since 1971-72. Population growth was 0.5%.",
           "Statistique Canada : le nombre de résidents non permanents a baissé de 154 614 en un an, à 2 779 774 au 1er juillet 2026, soit 6,7 % de la population : la plus forte baisse annuelle depuis 1971-1972. La population a augmenté de 0,5 %.",
           "Statistics Canada: los residentes no permanentes bajaron en 154.614 en un año, hasta 2.779.774 el 1 de julio de 2026, el 6,7 % de la población: el mayor descenso anual desde 1971-1972. La población creció un 0,5 %."),
        "https://www150.statcan.gc.ca/n1/daily-quotidien/260923/dq260923a-eng.htm"
      ],
      [
        L3("Statistics Canada: average weekly earnings were C$1,357.92 in September 2026, up 3.3% in a year.",
           "Statistique Canada : la rémunération hebdomadaire moyenne était de 1 357,92 dollars canadiens en septembre 2026, en hausse de 3,3 % sur un an.",
           "Statistics Canada: la remuneración semanal media era de 1.357,92 dólares canadienses en septiembre de 2026, un 3,3 % más que un año antes."),
        "https://www150.statcan.gc.ca/n1/daily-quotidien/261126/dq261126a-eng.htm"
      ]
    ]
  },
  watch: [
    [
      "2027-01-01",
      L3("US tariffs on Canadian cars and parts could rise from 25% to 50% if no deal is found. On 15 December there was none; the US ambassador spoke of a 'high probability', and Mark Carney said: 'We're not going to sign a bad deal.'",
         "Les droits de douane américains sur les voitures et pièces canadiennes pourraient passer de 25 % à 50 % sans accord. Le 15 décembre, il n’y en avait pas ; l’ambassadeur des États-Unis parlait d’une « forte probabilité » et Mark Carney disait : « Nous n’allons pas signer un mauvais accord. »",
         "Los aranceles de EE. UU. a los coches y piezas canadienses podrían subir del 25 % al 50 % si no hay acuerdo. El 15 de diciembre no lo había; el embajador estadounidense hablaba de una «alta probabilidad» y Mark Carney decía: «No vamos a firmar un mal acuerdo»."),
      "https://www.cp24.com/news/world/2026/12/14/carney-to-attend-trumps-dinner-as-new-tariffs-loom-live-g20-updates-here/"
    ],
    [
      "2027-01-27",
      L3("Next interest rate decision and new economic forecasts from the Bank of Canada, after the rise to 2.75% in December.",
         "Prochaine décision sur les taux d’intérêt et nouvelles prévisions économiques de la Banque du Canada, après la hausse à 2,75 % en décembre.",
         "Próxima decisión sobre los tipos de interés y nuevas previsiones económicas del Banco de Canadá, tras la subida al 2,75 % en diciembre."),
      "https://www.bankofcanada.ca/2026/12/fad-press-release-2026-12-09/"
    ],
    [
      null,
      L3("By-election to be called in Parry Sound—Muskoka (Ontario), the only vacant seat: its Conservative MP resigned at the end of November 2026.",
         "Élection partielle à convoquer à Parry Sound—Muskoka (Ontario), seul siège vacant : son député conservateur a démissionné fin novembre 2026.",
         "Elección parcial por convocar en Parry Sound—Muskoka (Ontario), el único escaño vacante: su diputado conservador dimitió a finales de noviembre de 2026."),
      "https://cfjctoday.com/2026/12/08/loss-for-tories-ndp-gain-mixed-bag-for-liberals-5-things-about-byelection-results/"
    ],
    [
      null,
      L3("NDP: with 7 MPs after the December by-elections, it is 5 short of the 12 needed to be a recognised party in the House.",
         "NPD : avec 7 députés après les partielles de décembre, il lui en manque 5 pour atteindre les 12 qui font un parti reconnu à la Chambre.",
         "NDP: con 7 diputados tras las parciales de diciembre, le faltan 5 para llegar a los 12 que hacen falta para ser un partido reconocido en la Cámara."),
      "https://www.ourcommons.ca/members/en/party-standings"
    ],
    [
      null,
      L3("Quebec: the Parti Québécois, with 59 of 127 seats since 5 October 2026, promised a referendum on sovereignty. It needs other members' support to hold one.",
         "Québec : le Parti Québécois, avec 59 sièges sur 127 depuis le 5 octobre 2026, a promis un référendum sur la souveraineté. Il lui faut l’appui d’autres députés pour l’organiser.",
         "Quebec: el Parti Québécois, con 59 de 127 escaños desde el 5 de octubre de 2026, prometió un referéndum sobre la soberanía. Necesita el apoyo de otros diputados para celebrarlo."),
      "https://www.chroniclejournal.com/news/national/five-takeways-from-quebec-election-as-parti-qu-b-cois-forms-minority-government/article_f416f667-77ca-5cf9-a5a7-38f5c2db0e3b.html"
    ],
    [
      "2029-10-15",
      L3("Date set by law for the next federal election, unless Parliament is dissolved earlier",
         "Date fixée par la loi pour la prochaine élection fédérale, sauf dissolution du Parlement avant",
         "Fecha fijada por la ley para las próximas elecciones federales, salvo disolución anticipada del Parlamento"),
      "https://laws-lois.justice.gc.ca/eng/acts/E-2.01/page-6.html"
    ]
  ],
  turnout: {
    last: L3("69.0% of registered voters on 28 April 2025 (19,811,520 ballots)",
       "69,0 % des inscrits le 28 avril 2025 (19 811 520 bulletins)",
       "69,0 % de los inscritos el 28 de abril de 2025 (19.811.520 papeletas)"),
    src: "https://elections.ca/res/rep/off/ovrGE45/62/table3E.html",
    how: L3("Check or update your registration online at ereg.elections.ca, or register when you go to vote, with proof of identity and address. From age 14, Canadians can join the Register of Future Electors.",
       "On vérifie ou on met à jour son inscription sur ereg.elections.ca, ou on s’inscrit en allant voter, avec une preuve d’identité et d’adresse. Dès 14 ans, les Canadiens peuvent s’inscrire au Registre des futurs électeurs.",
       "La inscripción se comprueba o actualiza en ereg.elections.ca, o se hace al ir a votar, con prueba de identidad y domicilio. Desde los 14 años, los canadienses pueden apuntarse al Registro de Futuros Electores.")
  },
  progNote: L3("The Polimeter’s team calls its April 2026 count preliminary. It covers the first year of a term that can last until October 2029.",
     "L’équipe du Polimètre qualifie son décompte d’avril 2026 de préliminaire. Il couvre la première année d’un mandat qui peut durer jusqu’en octobre 2029.",
     "El equipo del Polimètre califica de preliminar su recuento de abril de 2026. Abarca el primer año de un mandato que puede durar hasta octubre de 2029."),
  parties: [
    {
      id: "lpc",
      born: {
        y: 1867,
        gov: "lead",
        u: "https://www.thecanadianencyclopedia.ca/en/article/liberal-party"
      },
      get name(){return N(L3("Liberal Party",
         "Parti libéral",
         "Partido Liberal"))},
      get full(){return N(L3("Liberal Party of Canada",
         "Parti libéral du Canada",
         "Partido Liberal de Canadá"))},
      leader: "Mark Carney",
      seats: L3("176 of 343 seats (House of Commons page, read in December 2026); 169 seats and 43.8% of the vote at the general election of 28 April 2025",
         "176 sièges sur 343 (page de la Chambre des communes, lue en décembre 2026) ; 169 sièges et 43,8 % des voix aux élections générales du 28 avril 2025",
         "176 de 343 escaños (página de la Cámara de los Comunes, leída en diciembre de 2026); 169 escaños y el 43,8 % de los votos en las elecciones generales del 28 de abril de 2025"),
      role: "gov",
      pos: -0.4,
      style: "lean",
      dit: [
        L3("Cut income tax for the middle class",
           "Baisser l’impôt sur le revenu de la classe moyenne",
           "Bajar el impuesto sobre la renta de la clase media"),
        L3("Double home building to 500,000 homes a year, with a new agency, Build Canada Homes",
           "Doubler la construction pour atteindre 500 000 logements par an, avec une nouvelle agence, Maisons Canada",
           "Duplicar la construcción hasta 500.000 viviendas al año, con una nueva agencia, Build Canada Homes"),
        L3("One Canadian economy: free trade between provinces and major nation-building projects",
           "Une seule économie canadienne : le libre-échange entre provinces et de grands projets nationaux",
           "Una sola economía canadiense: libre comercio entre provincias y grandes proyectos nacionales"),
        L3("Protect $10-a-day child care, dental care and pharmacare",
           "Protéger les garderies à 10 $ par jour, les soins dentaires et l’assurance médicaments",
           "Proteger las guarderías a 10 $ al día, la atención dental y el seguro de medicamentos")
      ],
      fait: [
        [
          L3("Its Bill C-4, passed in March 2026, cut the lowest federal income tax rate from 15% to 14% (applied since July 2025), removed the sales tax (GST) on new homes up to $1 million for first-time buyers and abolished the consumer carbon price in law.",
             "Sa loi C-4, adoptée en mars 2026, a fait passer le taux d’impôt fédéral le plus bas de 15 % à 14 % (appliqué depuis juillet 2025), supprimé la taxe de vente fédérale (TPS) sur les logements neufs jusqu’à 1 million $ pour un premier achat et aboli dans la loi le prix du carbone payé par les consommateurs.",
             "Su ley C-4, aprobada en marzo de 2026, bajó el tipo federal más bajo del impuesto sobre la renta del 15 % al 14 % (aplicado desde julio de 2025), suprimió el impuesto federal sobre las ventas (GST) en viviendas nuevas de hasta 1 millón de dólares para la primera compra y abolió en la ley el precio del carbono que pagaban los consumidores."),
          "https://www.canada.ca/en/department-finance/news/2026/03/legislation-to-make-life-more-affordable-receives-royal-assent.html"
        ],
        [
          L3("Its Bill C-5, law since 26 June 2025, eases federal limits on trade between provinces and speeds up permits for large projects. Provinces hold most of the powers over internal trade.",
             "Sa loi C-5, adoptée le 26 juin 2025, allège les limites fédérales au commerce entre provinces et accélère les permis des grands projets. Les provinces détiennent l’essentiel des pouvoirs sur le commerce intérieur.",
             "Su ley C-5, aprobada el 26 de junio de 2025, reduce los límites federales al comercio entre provincias y acelera los permisos de los grandes proyectos. Las provincias tienen la mayoría de las competencias sobre el comercio interior."),
          "https://www.bnnbloomberg.ca/business/2025/06/30/cfib-says-internal-trade-barriers-coming-down-but-patchwork-could-create-challenges/"
        ],
        [
          L3("In November 2025 it signed an agreement with Alberta: Ottawa will not apply its planned cap on oil and gas emissions and calls an oil pipeline to Asian markets a project of national interest; in return, Alberta's industrial carbon price is to rise to at least $130 a tonne.",
             "En novembre 2025, il a signé un accord avec l’Alberta : Ottawa n’appliquera pas le plafond prévu sur les émissions du pétrole et du gaz et juge d’intérêt national un oléoduc vers les marchés d’Asie ; en échange, le prix du carbone industriel en Alberta doit monter à au moins 130 $ la tonne.",
             "En noviembre de 2025 firmó un acuerdo con Alberta: Ottawa no aplicará el tope previsto a las emisiones del petróleo y el gas y considera de interés nacional un oleoducto hacia los mercados de Asia; a cambio, el precio del carbono industrial en Alberta debe subir al menos a 130 $ por tonelada."),
          "https://www.pm.gc.ca/en/news/backgrounders/2025/11/27/canada-alberta-memorandum-understanding"
        ]
      ],
      ok: [
        L3("Set up the Canadian Dental Care Plan: 4.0 million people received care in 2025-26, up from 2.1 million the year before (Parliamentary Budget Officer)",
           "A créé le Régime canadien de soins dentaires : 4,0 millions de personnes soignées en 2025-2026, contre 2,1 millions un an plus tôt (Directeur parlementaire du budget)",
           "Creó el plan canadiense de atención dental: 4,0 millones de personas atendidas en 2025-2026, frente a 2,1 millones un año antes (responsable parlamentario del presupuesto)"),
        L3("Brought defence spending to 2% of GDP in 2025, NATO's benchmark, up from 1.47% in 2024 (NATO figures)",
           "A porté les dépenses de défense à 2 % du PIB en 2025, le repère de l’OTAN, contre 1,47 % en 2024 (chiffres de l’OTAN)",
           "Elevó el gasto en defensa al 2 % del PIB en 2025, la referencia de la OTAN, frente al 1,47 % en 2024 (cifras de la OTAN)"),
        L3("In office since 2015: the official poverty rate was 26% lower in 2024 than in 2015 (National Advisory Council on Poverty), although it rose from 7.0% in 2020 to 11.0% in 2024 (Statistics Canada)",
           "Au pouvoir depuis 2015 : le taux officiel de pauvreté était 26 % plus bas en 2024 qu’en 2015 (Conseil consultatif national sur la pauvreté), même s’il est remonté de 7,0 % en 2020 à 11,0 % en 2024 (Statistique Canada)",
           "En el poder desde 2015: la tasa oficial de pobreza era un 26 % más baja en 2024 que en 2015 (Consejo Consultivo Nacional sobre la Pobreza), aunque subió del 7,0 % en 2020 al 11,0 % en 2024 (Statistics Canada)")
      ],
      pairs: [
        [
          L3("Double home building within ten years, to 500,000 homes a year (2025)",
             "Doubler la construction en dix ans, à 500 000 logements par an (2025)",
             "Duplicar la construcción en diez años, hasta 500.000 viviendas al año (2025)"),
          L3("It created Build Canada Homes, but the 2026 budget no longer states the goal of doubling; it aims to triple non-market housing starts. On 17 November 2026 the Parliamentary Budget Officer found the government 'not on track' to double housing starts: from January to September they were about 4% lower than a year earlier. Asked about the goal, the minister did not repeat it; his office pointed to a statement from six months earlier.",
             "Il a créé l’agence Maisons Canada, mais le budget de 2026 ne reprend plus l’objectif de doubler ; il vise à tripler les mises en chantier de logements hors marché. Le 17 novembre 2026, le Directeur parlementaire du budget a jugé que le gouvernement n’était « pas en voie » de doubler les mises en chantier : de janvier à septembre, elles étaient environ 4 % plus basses qu’un an plus tôt. Interrogé, le ministre n’a pas répété l’objectif ; son cabinet a renvoyé à une déclaration faite six mois plus tôt.",
             "Creó la agencia Build Canada Homes, pero el presupuesto de 2026 ya no recoge el objetivo de duplicar; pretende triplicar las viviendas iniciadas fuera del mercado. El 17 de noviembre de 2026 el responsable parlamentario del presupuesto concluyó que el Gobierno «no va camino» de duplicar las viviendas iniciadas: de enero a septiembre fueron un 4 % menos que un año antes. Preguntado por el objetivo, el ministro no lo repitió; su gabinete remitió a una declaración de seis meses antes."),
          "https://www.pbo-dpb.ca/en/publications/NT-2627-017-S--pbo-assessment-budget-2026-government-major-capital-priorities--evaluation-budget-2026-bdpb-grandes-priorites-investissement-gouvernement",
          "mixed",
          ["https://ca.finance.yahoo.com/news/housing-minister-wont-reaffirm-liberal-164737882.html", "https://www.ckom.com/2026/11/11/budget-2026-shifts-liberal-governments-language-on-home-construction-targets/", "https://liberal.ca/wp-content/uploads/sites/292/2025/03/Mark-Carneys-Liberals-unveil-Canadas-most-ambitious-housing-plan-since-the-Second-World-War.pdf"]
        ],
        [
          L3("Protect public dental care",
             "Protéger les soins dentaires publics",
             "Proteger la atención dental pública"),
          L3("The plan, part of its 2022 agreement with the NDP, is in place: 4.0 million people received care in 2025-26, up from 2.1 million the year before. In October 2026 the Auditor General found it 'efficiently managed', but about $1.1 billion over budget in its first two years.",
             "Le régime, prévu par son entente de 2022 avec le NPD, est en place : 4,0 millions de personnes ont été soignées en 2025-2026, contre 2,1 millions un an plus tôt. En octobre 2026, la vérificatrice générale l’a jugé géré « de manière efficiente », mais avec un dépassement d’environ 1,1 milliard $ sur les deux premières années.",
             "El plan, previsto en su acuerdo de 2022 con el NPD, está en marcha: 4,0 millones de personas recibieron atención en 2025-2026, frente a 2,1 millones un año antes. En octubre de 2026 la auditora general lo consideró «gestionado con eficiencia», aunque superó su presupuesto en unos 1.100 millones de dólares en los dos primeros años."),
          "https://www.pbo-dpb.ca/en/publications/RP-2627-016-S--canadian-dental-care-plan-program-overview-cost-estimate--regime-canadien-soins-dentaires-apercu-programme-estimation-couts",
          "kept",
          ["https://www.canada.ca/en/auditor-general/media-room/news-release-millions-benefiting-from-more-affordable-dental-care-with-opportunities-improve-canadian-dental-care-plan.html"]
        ],
        [
          L3("Cut greenhouse gas emissions by 40 to 45% below 2005 levels by 2030 (target set by the Liberal government in 2021)",
             "Réduire les émissions de gaz à effet de serre de 40 à 45 % par rapport à 2005 d’ici 2030 (objectif fixé par le gouvernement libéral en 2021)",
             "Reducir las emisiones de gases de efecto invernadero entre un 40 y un 45 % respecto a 2005 para 2030 (objetivo fijado por el Gobierno liberal en 2021)"),
          L3("The government ended the consumer carbon price and gave up its planned cap on oil and gas emissions. In October 2026 the environment commissioner found Canada 'moving further away' from the target, with several measures cancelled or weakened: the projected cut is 28%, against 36% projected in 2023. On 3 December 2026 Mark Carney said the target would not be met. He argued it cannot be reached by raising costs for families during price shocks, and is keeping the goal of net zero by 2050.",
             "Le gouvernement a supprimé le prix du carbone pour les consommateurs et renoncé au plafond prévu sur les émissions du pétrole et du gaz. En octobre 2026, le commissaire à l’environnement a constaté que le Canada « s’éloignait encore » de l’objectif, plusieurs mesures ayant été annulées ou affaiblies : la baisse prévue est de 28 %, contre 36 % prévus en 2023. Le 3 décembre 2026, Mark Carney a dit que l’objectif ne serait pas atteint. Selon lui, on ne peut pas y arriver en augmentant les coûts des familles pendant des chocs de prix ; il garde le but de la carboneutralité en 2050.",
             "El Gobierno suprimió el precio del carbono para los consumidores y renunció al tope previsto a las emisiones del petróleo y el gas. En octubre de 2026 el comisario de Medio Ambiente constató que Canadá «se aleja aún más» del objetivo, con varias medidas anuladas o debilitadas: la reducción prevista es del 28 %, frente al 36 % previsto en 2023. El 3 de diciembre de 2026 Mark Carney dijo que el objetivo no se cumplirá. Según él, no se puede lograr subiendo los costes de las familias en plena crisis de precios; mantiene la meta de cero emisiones netas en 2050."),
          "https://www.canada.ca/en/auditor-general/media-room/new-release-growing-emissions-gap-environment-climate-change-canada-did-not-report-how-canada-will-meet-its-2030-target.html",
          "mixed",
          ["https://globalnews.ca/news/12177408/canada-climate-target/", "https://www.pm.gc.ca/en/news/backgrounders/2025/11/27/canada-alberta-memorandum-understanding", "https://www.canada.ca/en/department-finance/news/2026/03/legislation-to-make-life-more-affordable-receives-royal-assent.html"]
        ],
        [
          L3("Continue child welfare reform for First Nations and keep funding Jordan's Principle, which guarantees their children access to public services (2025)",
             "Poursuivre la réforme de la protection de l’enfance des Premières Nations et financer le principe de Jordan, qui garantit à leurs enfants l’accès aux services publics (2025)",
             "Continuar la reforma de la protección de menores de las Primeras Naciones y financiar el principio de Jordan, que garantiza a sus niños el acceso a los servicios públicos (2025)"),
          L3("In 2016 the Canadian Human Rights Tribunal found that Ottawa discriminated against First Nations children by underfunding child welfare on reserves; in 2019 it ordered $40,000 per child affected since 2006, a period that also covers the previous Conservative government. The Liberal government asked the Federal Court to set the order aside, arguing that the tribunal had gone beyond its powers. The Court dismissed its request on 29 September 2021. The government appealed while opening talks, then dropped the appeal in January 2024. In October 2023 a judge approved a $23 billion settlement for more than 300,000 children and relatives.",
             "En 2016, le Tribunal canadien des droits de la personne a jugé qu’Ottawa avait discriminé des enfants des Premières Nations en finançant trop peu la protection de l’enfance dans les réserves ; en 2019, il a ordonné de verser 40 000 $ par enfant touché depuis 2006, une période qui couvre aussi le gouvernement conservateur précédent. Le gouvernement libéral a demandé à la Cour fédérale d’annuler cet ordre, estimant que le tribunal avait dépassé ses pouvoirs. La Cour a rejeté sa demande le 29 septembre 2021. Le gouvernement a fait appel tout en ouvrant des discussions, puis a retiré cet appel en janvier 2024. En octobre 2023, un juge a approuvé un accord de 23 milliards $ pour plus de 300 000 enfants et proches.",
             "En 2016 el Tribunal Canadiense de Derechos Humanos concluyó que Ottawa había discriminado a niños de las Primeras Naciones al financiar de forma insuficiente la protección de menores en las reservas; en 2019 ordenó pagar 40.000 $ por cada niño afectado desde 2006, periodo que abarca también el anterior Gobierno conservador. El Gobierno liberal pidió al Tribunal Federal que anulara la orden, alegando que el tribunal se había excedido en sus competencias. El Tribunal Federal rechazó la petición el 29 de septiembre de 2021. El Gobierno apeló mientras abría conversaciones y retiró el recurso en enero de 2024. En octubre de 2023 un juez aprobó un acuerdo de 23.000 millones $ para más de 300.000 niños y familiares."),
          "https://www.cbc.ca/1.6074346",
          "rights",
          ["https://globalnews.ca/news/10045834/first-nations-child-welfare-settlement-approved", "https://liberal.ca/wp-content/uploads/sites/292/2025/04/Canada-Strong.pdf", "https://www.ctvnews.ca/politics/feds-appeal-first-nations-child-compensation-order-but-launch-resolution-talks-1.5643910", "https://www.fncaringsociety.com/sites/default/files/2024-01/Notice%20of%20Discontinuance%20-%20A-290-21.pdf"]
        ],
        [
          L3("Child care at an average of $10 a day by March 2026, with 250,000 new places",
             "Des garderies à 10 $ par jour en moyenne d’ici mars 2026, avec 250 000 nouvelles places",
             "Guarderías a 10 $ al día de media para marzo de 2026, con 250.000 plazas nuevas"),
          L3("The Auditor General found that average fees in funded places had fallen to about $16.50 a day by March 2024, and that just over 112,000 places had been created in three years. In June 2026 five provinces had still not reached $10 a day; in Ontario the average was about $19.",
             "La vérificatrice générale a constaté que le tarif moyen des places financées était tombé à environ 16,50 $ par jour en mars 2024, et qu’un peu plus de 112 000 places avaient été créées en trois ans. En juin 2026, cinq provinces n’étaient toujours pas à 10 $ par jour ; en Ontario, la moyenne était d’environ 19 $.",
             "La auditora general constató que la tarifa media de las plazas financiadas había bajado a unos 16,50 $ al día en marzo de 2024 y que se habían creado algo más de 112.000 plazas en tres años. En junio de 2026 cinco provincias seguían sin llegar a los 10 $ al día; en Ontario la media era de unos 19 $."),
          "https://www.canada.ca/content/canadasite/en/auditor-general/our-work/audit-reports/canada-wide-early-learning-and-child-care-system.html",
          "mixed",
          ["https://nationalnewswatch.com/2026/06/26/ontario-should-focus-more-on-creating-child-care-spaces-than-10-a-day-goal-expert"]
        ]
      ],
      casier: [
        [
          "sanc",
          L3("Jaime Battiste, Liberal MP: $600 penalty from the Commissioner of Canada Elections, published on 6 November 2025, for false information in his official documents and for giving his own 2019 nomination campaign almost $1,500 more than the legal limit. No response from him was reported.",
             "Jaime Battiste, député libéral : pénalité de 600 $ du commissaire aux élections fédérales, publiée le 6 novembre 2025, pour des informations fausses dans ses documents officiels et pour avoir donné à sa propre campagne d’investiture de 2019 près de 1 500 $ de plus que la limite légale. Sa réponse n’est pas rapportée.",
             "Jaime Battiste, diputado liberal: sanción de 600 $ del comisionado de Elecciones de Canadá, publicada el 6 de noviembre de 2025, por información falsa en sus documentos oficiales y por aportar a su propia campaña de nominación de 2019 casi 1.500 $ más del límite legal. No consta su respuesta."),
          "https://globalnews.ca/news/11514744/liberal-nova-scotia-mp-election-financing-law",
          "A"
        ],
        [
          "adm",
          L3("Justin Trudeau, then prime minister (no longer in office): on 14 August 2019 the Conflict of Interest and Ethics Commissioner found that he breached section 9 of the Conflict of Interest Act by seeking to influence the attorney general in the SNC-Lavalin case. No penalty reported; he took responsibility but disagreed with some of the conclusions.",
             "Justin Trudeau, alors premier ministre (n’est plus en fonction) : le 14 août 2019, le commissaire aux conflits d’intérêts et à l’éthique a conclu qu’il avait enfreint l’article 9 de la Loi sur les conflits d’intérêts en cherchant à influencer la procureure générale dans l’affaire SNC-Lavalin. Aucune sanction signalée ; il a assumé la responsabilité, mais contesté certaines conclusions.",
             "Justin Trudeau, entonces primer ministro (ya no ocupa el cargo): el 14 de agosto de 2019 el comisionado de Conflictos de Intereses y Ética concluyó que infringió el artículo 9 de la Ley de Conflictos de Intereses al intentar influir en la fiscal general en el caso SNC-Lavalin. No consta sanción; asumió la responsabilidad, pero discrepó de algunas conclusiones."),
          "https://www.ethicscanada.ca/en/news/da49cb512bf426d07dd9f81cfe91bf8c",
          "A"
        ],
        [
          "adm",
          L3("Bill Morneau, then finance minister (no longer in office): on 13 May 2021 the Ethics Commissioner found that he breached subsection 6(1) and sections 7 and 21 of the Conflict of Interest Act in the WE Charity file, by not recusing himself and giving the group preferential treatment.",
             "Bill Morneau, alors ministre des Finances (n’est plus en fonction) : le 13 mai 2021, le commissaire aux conflits d’intérêts et à l’éthique a conclu qu’il avait enfreint le paragraphe 6(1) et les articles 7 et 21 de la Loi sur les conflits d’intérêts dans le dossier UNIS (WE Charity), faute de s’être récusé et pour avoir accordé un traitement de faveur à l’organisme.",
             "Bill Morneau, entonces ministro de Finanzas (ya no ocupa el cargo): el 13 de mayo de 2021 el comisionado de Ética concluyó que infringió el apartado 6(1) y los artículos 7 y 21 de la Ley de Conflictos de Intereses en el caso WE Charity, por no abstenerse y por dar un trato preferente a la organización."),
          "https://www.ethicscanada.ca/en/report/d0265f98fb94ee502f95f23e45efdc90",
          "A"
        ],
        [
          "adm",
          L3("Justin Trudeau, then prime minister (no longer in office): on 20 December 2017 the Ethics Commissioner found that he breached sections 5, 11, 12 and 21 of the Conflict of Interest Act over holidays on the Aga Khan's private island; other alleged breaches were not upheld. No penalty reported; he apologised.",
             "Justin Trudeau, alors premier ministre (n’est plus en fonction) : le 20 décembre 2017, la commissaire aux conflits d’intérêts et à l’éthique a conclu qu’il avait enfreint les articles 5, 11, 12 et 21 de la Loi sur les conflits d’intérêts pour des vacances sur l’île privée de l’Aga Khan ; d’autres manquements allégués n’ont pas été retenus. Aucune sanction signalée ; il s’est excusé.",
             "Justin Trudeau, entonces primer ministro (ya no ocupa el cargo): el 20 de diciembre de 2017 la comisionada de Ética concluyó que infringió los artículos 5, 11, 12 y 21 de la Ley de Conflictos de Intereses por unas vacaciones en la isla privada del Aga Khan; otras infracciones alegadas no se confirmaron. No consta sanción; pidió disculpas."),
          "https://www.ethicscanada.ca/documents/EN/Investigation/The_Trudeau_Report_e.pdf",
          "A"
        ],
        [
          "adm",
          L3("Mary Ng, then trade minister (no longer in office): on 13 December 2022 the Ethics Commissioner found that she breached the Conflict of Interest Act by not recusing herself when her office awarded a contract of just under $17,000 to a friend's public relations firm. No penalty reported; she apologised and said she gained no personal benefit.",
             "Mary Ng, alors ministre du Commerce (n’est plus en fonction) : le 13 décembre 2022, le commissaire aux conflits d’intérêts et à l’éthique a conclu qu’elle avait enfreint la Loi sur les conflits d’intérêts en ne se récusant pas lorsque son bureau a attribué un contrat d’un peu moins de 17 000 $ à l’agence de relations publiques d’une amie. Aucune sanction signalée ; elle s’est excusée et a dit n’en avoir tiré aucun avantage personnel.",
             "Mary Ng, entonces ministra de Comercio (ya no ocupa el cargo): el 13 de diciembre de 2022 el comisionado de Ética concluyó que infringió la Ley de Conflictos de Intereses al no abstenerse cuando su oficina adjudicó un contrato de algo menos de 17.000 dólares canadienses a la agencia de relaciones públicas de una amiga. No consta sanción; pidió disculpas y dijo no haber obtenido beneficio personal."),
          "https://globalnews.ca/news/9345150/trade-minister-mary-ng-ethics-violations",
          "A"
        ],
        [
          "parl",
          L3("Greg Fergus, Liberal MP and then Speaker of the House (no longer Speaker): in 2024 the House of Commons Board of Internal Economy unanimously ordered him to pay $1,500 for using House resources for a partisan video. He apologised and paid, saying the video was not meant to be public.",
             "Greg Fergus, député libéral et alors président de la Chambre (n’est plus président) : en 2024, le Bureau de régie interne de la Chambre des communes lui a imposé à l’unanimité de payer 1 500 $ pour avoir utilisé des ressources de la Chambre dans une vidéo partisane. Il s’est excusé et a payé, affirmant que la vidéo ne devait pas être publique.",
             "Greg Fergus, diputado liberal y entonces presidente de la Cámara (ya no la preside): en 2024 la Junta de Régimen Interno de la Cámara de los Comunes le impuso por unanimidad el pago de 1.500 dólares canadienses por usar recursos de la Cámara en un vídeo partidista. Pidió disculpas y pagó; dijo que el vídeo no debía hacerse público."),
          "https://amp.cbc.ca/lite/story/1.7130079",
          "C"
        ],
        [
          "adm",
          L3("Dominic LeBlanc, minister then and now: on 12 September 2018 the Ethics Commissioner found that he breached subsection 6(1) and section 21 of the Conflict of Interest Act by deciding on a fishing licence that could have benefited his wife's first cousin. The licence was never awarded. No penalty reported; he accepted the findings.",
             "Dominic LeBlanc, ministre à l’époque et aujourd’hui : le 12 septembre 2018, le commissaire aux conflits d’intérêts et à l’éthique a conclu qu’il avait enfreint le paragraphe 6(1) et l’article 21 de la Loi sur les conflits d’intérêts en décidant d’un permis de pêche qui pouvait profiter à un cousin germain de son épouse. Le permis n’a jamais été attribué. Aucune sanction signalée ; il a accepté ces conclusions.",
             "Dominic LeBlanc, ministro entonces y ahora: el 12 de septiembre de 2018 el comisionado de Ética concluyó que infringió el apartado 6(1) y el artículo 21 de la Ley de Conflictos de Intereses al decidir sobre una licencia de pesca que podía beneficiar a un primo hermano de su esposa. La licencia nunca se concedió. Sin sanción conocida; aceptó las conclusiones."),
          "https://globalnews.ca/news/4442951/dominic-leblanc-surf-clam-license-conflict-of-interest",
          "A"
        ],
        [
          "adm",
          L3("Lori Idlout, MP elected for the NDP, Liberal since March 2026: on 2 September 2026 the Ethics Commissioner found that she breached section 8 of the MPs' Conflict of Interest Code by claiming House expenses paid to her own and her spouse's businesses. An error made in good faith, no sanction recommended; she repaid the sums.",
             "Lori Idlout, députée élue pour le NPD, libérale depuis mars 2026 : le 2 septembre 2026, le commissaire aux conflits d’intérêts et à l’éthique a conclu qu’elle avait enfreint l’article 8 du Code régissant les conflits d’intérêts des députés en se faisant rembourser par la Chambre des dépenses faites dans son entreprise et celle de son conjoint. Erreur commise de bonne foi, aucune sanction recommandée ; elle a remboursé les sommes.",
             "Lori Idlout, diputada elegida por el NPD, liberal desde marzo de 2026: el 2 de septiembre de 2026 el comisionado de Ética concluyó que infringió el artículo 8 del Código de conflictos de intereses de los diputados al cobrar a la Cámara gastos hechos en su empresa y en la de su cónyuge. Error de buena fe, sin sanción recomendada; devolvió las cantidades."),
          "https://www.ethicscanada.ca/en/report/64502f372ff64790efe89041bea4e335",
          "A"
        ]
      ],
      chute: L3("If you vote Liberal, know that the party that set the target of cutting emissions by 40 to 45% by 2030 acknowledged in December 2026 that it will not be met.",
         "Si vous votez libéral, sachez que le parti qui avait fixé l’objectif de réduire les émissions de 40 à 45 % d’ici 2030 a reconnu en décembre 2026 qu’il ne serait pas atteint.",
         "Si votas al Partido Liberal, debes saber que el partido que fijó el objetivo de reducir las emisiones entre un 40 y un 45 % para 2030 reconoció en diciembre de 2026 que no se cumplirá."),
      prom: [
        [
          L3("Cut income tax for the middle class, up to $825 a year for a two-income family (2025): in force since July 2025; the Parliamentary Budget Officer estimated an average saving of $280 per family in 2026",
             "Baisser l’impôt de la classe moyenne, jusqu’à 825 $ par an pour une famille à deux revenus (2025) : en vigueur depuis juillet 2025 ; le Directeur parlementaire du budget a estimé le gain moyen à 280 $ par famille en 2026",
             "Bajar el impuesto de la clase media, hasta 825 $ al año para una familia con dos ingresos (2025): en vigor desde julio de 2025; el responsable parlamentario del presupuesto calculó un ahorro medio de 280 $ por familia en 2026"),
          "kept",
          "https://www.canada.ca/en/department-finance/news/2026/03/legislation-to-make-life-more-affordable-receives-royal-assent.html",
          "https://www.ctvnews.ca/politics/article/average-family-to-save-280-per-year-from-liberal-tax-cut-pbo/"
        ],
        [
          L3("Cut emissions by 40 to 45% by 2030 (target set in 2021): Mark Carney said on 3 December 2026 that it would not be met; the projected cut is 28%",
             "Réduire les émissions de 40 à 45 % d’ici 2030 (objectif fixé en 2021) : Mark Carney a dit le 3 décembre 2026 qu’il ne serait pas atteint ; la baisse prévue est de 28 %",
             "Reducir las emisiones entre un 40 y un 45 % para 2030 (objetivo fijado en 2021): Mark Carney dijo el 3 de diciembre de 2026 que no se alcanzará; la reducción prevista es del 28 %"),
          "broken",
          "https://globalnews.ca/news/12177408/canada-climate-target/"
        ],
        [
          L3("Make the 2015 election the last under first-past-the-post voting: dropped in February 2017, the government saying no clear preference for a new system had emerged",
             "Faire de l’élection de 2015 la dernière au scrutin majoritaire à un tour : abandonné en février 2017, le gouvernement disant qu’aucune préférence claire pour un nouveau système ne s’était dégagée",
             "Hacer de las elecciones de 2015 las últimas con el sistema mayoritario a una vuelta: abandonado en febrero de 2017; el Gobierno dijo que no había surgido una preferencia clara por un nuevo sistema"),
          "broken",
          "https://globalnews.ca/news/3219869/justin-trudeau-electoral-reform-promise-2019-elections"
        ],
        [
          L3("Bring temporary workers and foreign students below 5% of the population by the end of 2027 (2025): temporary residents were about 6.7% of the population on 1 July 2026 (calculated from Statistics Canada figures); the platform gave a past peak of 7.3%",
             "Ramener les travailleurs temporaires et étudiants étrangers sous 5 % de la population d’ici fin 2027 (2025) : les résidents temporaires représentaient environ 6,7 % de la population au 1er juillet 2026 (calcul d’après Statistique Canada) ; le programme citait un maximum passé de 7,3 %",
             "Bajar los trabajadores temporales y estudiantes extranjeros por debajo del 5 % de la población para finales de 2027 (2025): los residentes temporales eran cerca del 6,7 % de la población el 1 de julio de 2026 (cálculo con datos de Statistics Canada); el programa citaba un máximo anterior del 7,3 %"),
          "partial",
          "https://www150.statcan.gc.ca/n1/daily-quotidien/260923/dq260923b-eng.htm"
        ],
        [
          L3("Balance the operating budget, meaning day-to-day spending without investment, by 2028 (2025): the 2026 budget forecasts it for 2027-28. The total deficit is forecast at $62.3 billion in 2026-27, and the Parliamentary Budget Officer notes that this rule does not limit borrowing",
             "Équilibrer le budget de fonctionnement, c’est-à-dire les dépenses courantes sans les investissements, d’ici 2028 (2025) : le budget de 2026 le prévoit pour 2027-2028. Le déficit total est prévu à 62,3 milliards $ en 2026-2027, et le Directeur parlementaire du budget note que cette règle ne limite pas les emprunts",
             "Equilibrar el presupuesto de funcionamiento, es decir, el gasto corriente sin las inversiones, para 2028 (2025): el presupuesto de 2026 lo prevé para 2027-2028. El déficit total previsto es de 62.300 millones de dólares en 2026-2027, y el responsable parlamentario del presupuesto señala que esta regla no limita el endeudamiento"),
          "untested",
          "https://www.pbo-dpb.ca/en/publications/NT-2627-016-S--pbo-assessment-budget-2026-fiscal-anchors-fiscal-sustainability--evaluation-budget-2026-bdpb-cibles-budgetaires-viabilite-financiere"
        ]
      ],
      verdict: L3("If you're considering voting for the Liberal Party, it's worth looking beyond the slogans.\n\nIt promised to double home building to 500,000 homes a year. In November 2026 the Parliamentary Budget Officer found it was not on track: housing starts were about 4% lower than a year earlier.\n\nIt set a target of cutting emissions by 40 to 45% by 2030. In December 2026 its leader said the target would not be met.\n\nIn 2021 the Federal Court dismissed its government's attempt to set aside an order to compensate First Nations children who had been discriminated against. A $23 billion settlement followed in 2023.\n\nTo be fair, its public dental plan paid for care for 4.0 million people in 2025-26, almost twice as many as the year before.",
         "Si vous envisagez de voter libéral, mieux vaut regarder au-delà des slogans.\n\nLe parti promettait de doubler la construction, à 500 000 logements par an. En novembre 2026, le Directeur parlementaire du budget a jugé qu’il n’était pas en voie d’y arriver : les mises en chantier étaient environ 4 % plus basses qu’un an plus tôt.\n\nIl avait fixé l’objectif de réduire les émissions de 40 à 45 % d’ici 2030. En décembre 2026, son chef a dit que cet objectif ne serait pas atteint.\n\nEn 2021, la Cour fédérale a rejeté la demande de son gouvernement, qui voulait faire annuler l’ordre d’indemniser des enfants des Premières Nations victimes de discrimination. Un accord de 23 milliards $ a suivi en 2023.\n\nPour être juste, son régime public de soins dentaires a financé les soins de 4,0 millions de personnes en 2025-2026, presque deux fois plus que l’année précédente.",
         "Si estás pensando en votar al Partido Liberal, conviene mirar más allá de los eslóganes.\n\nPrometió duplicar la construcción hasta 500.000 viviendas al año. En noviembre de 2026 el responsable parlamentario del presupuesto concluyó que no iba camino de lograrlo: las viviendas iniciadas eran un 4 % menos que un año antes.\n\nFijó el objetivo de reducir las emisiones entre un 40 y un 45 % para 2030. En diciembre de 2026 su líder dijo que no se cumplirá.\n\nEn 2021 el Tribunal Federal rechazó la petición de su Gobierno de anular la orden de indemnizar a niños de las Primeras Naciones que habían sido discriminados. En 2023 siguió un acuerdo de 23.000 millones $.\n\nPara ser justos, su plan público de atención dental pagó la atención de 4,0 millones de personas en 2025-2026, casi el doble que el año anterior."),
      fin: {
        y: "2025",
        s: "Liberal Party of Canada, release of 23 January 2026; Elections Canada quarterly figures via CBC",
        src: "https://ca.news.yahoo.com/conservatives-set-fundraising-record-nearly-184648527.html",
        p: null,
        n: L3("Donations of more than $29 million in 2025, according to the party: its record, almost double 2024. Elections Canada figures for the first three quarters: $13.2 million, $7.6 million and $2.95 million. The audited annual return could not be opened, so no breakdown of total income is given. The per-vote subsidy was abolished in 2015; the State still refunds part of election expenses and gives donors a tax credit.",
           "Plus de 29 millions $ de dons en 2025, selon le parti : son record, presque le double de 2024. Chiffres d’Élections Canada pour les trois premiers trimestres : 13,2 millions $, 7,6 millions $ et 2,95 millions $. Le rapport annuel vérifié n’a pas pu être ouvert, donc aucune répartition des recettes totales n’est donnée. L’allocation par vote a été supprimée en 2015 ; l’État rembourse encore une partie des dépenses électorales et accorde un crédit d’impôt aux donateurs.",
           "Más de 29 millones de dólares en donaciones en 2025, según el partido: su récord, casi el doble que en 2024. Cifras de Elections Canada de los tres primeros trimestres: 13,2, 7,6 y 2,95 millones de dólares. No se pudo abrir el informe anual auditado, por lo que no se da un desglose de los ingresos totales. La subvención por voto se suprimió en 2015; el Estado sigue reembolsando parte de los gastos electorales y concede una deducción fiscal a los donantes.")
      },
      prog: [
        ["2025", "https://liberal.ca/wp-content/uploads/sites/292/2025/04/Canada-Strong.pdf"]
      ]
    },
    {
      id: "cpc",
      born: {
        y: 2003,
        m: 12,
        gov: "lead",
        u: "https://www.thecanadianencyclopedia.ca/article/conservative-party"
      },
      get name(){return N(L3("Conservative Party",
         "Parti conservateur",
         "Partido Conservador"))},
      get full(){return N(L3("Conservative Party of Canada",
         "Parti conservateur du Canada",
         "Partido Conservador de Canadá"))},
      leader: "Pierre Poilievre",
      seats: L3("137 of 343 seats (after the by-elections of 7 Dec. 2026); 144 elected in April 2025, with 41.3% of the vote",
         "137 sièges sur 343 (après les élections partielles du 7 déc. 2026) ; 144 élus en avril 2025, avec 41,3 % des voix",
         "137 de 343 escaños (tras las elecciones parciales del 7 dic. 2026); 144 obtenidos en abril de 2025, con el 41,3 % de los votos"),
      role: "opp",
      pos: 0.9,
      style: "lean",
      dit: [
        L3("Cut the lowest income tax rate by 15% and scrap the whole carbon tax",
           "Baisser de 15 % le premier taux de l’impôt sur le revenu et supprimer toute la taxe carbone",
           "Bajar un 15 % el tipo más bajo del impuesto sobre la renta y suprimir todo el impuesto al carbono"),
        L3("Build 2.3 million homes in five years",
           "Construire 2,3 millions de logements en cinq ans",
           "Construir 2,3 millones de viviendas en cinco años"),
        L3("Stop the crime: tougher sentences and 'jail, not bail'",
           "Arrêter la criminalité : des peines plus lourdes et « la prison, pas la liberté sous caution »",
           "Frenar la delincuencia: penas más duras y «cárcel, no libertad bajo fianza»"),
        L3("Cut the deficit by 70% with less spending",
           "Réduire le déficit de 70 % en dépensant moins",
           "Reducir el déficit un 70 % gastando menos")
      ],
      fait: [
        [
          L3("In opposition, it voted on 5 June 2025, like all other parties, for the Liberal motion cutting the lowest income tax rate from 15% to 14% and removing the consumer carbon tax from the law. It had proposed 12.75%.",
             "Dans l’opposition, il a voté le 5 juin 2025, comme tous les autres partis, la motion libérale qui ramène le premier taux d’impôt de 15 % à 14 % et retire de la loi la taxe carbone pour les consommateurs. Il proposait 12,75 %.",
             "En la oposición votó el 5 de junio de 2025, como todos los demás partidos, a favor de la moción liberal que baja el tipo más bajo del impuesto del 15 % al 14 % y elimina de la ley el impuesto al carbono para los consumidores. Proponía el 12,75 %."),
          "https://ca.news.yahoo.com/house-unanimously-adopts-liberals-promised-174747569.html"
        ],
        [
          L3("In government, it posted six deficits in a row, from 2008-09 to 2013-14, with a peak of $55.6 billion in 2009-10, then a $1.9 billion surplus in 2014-15.",
             "Au gouvernement, il a enregistré six déficits de suite, de 2008-2009 à 2013-2014, avec un maximum de 55,6 milliards de dollars en 2009-2010, puis un excédent de 1,9 milliard en 2014-2015.",
             "En el Gobierno registró seis déficits seguidos, de 2008-2009 a 2013-2014, con un máximo de 55.600 millones de dólares en 2009-2010, y después un superávit de 1.900 millones en 2014-2015."),
          "https://globalnews.ca/news/2202138/did-harper-really-run-eight-straight-deficits-like-the-ndp-liberals-claim"
        ],
        [
          L3("In government, it cut health coverage for refugee claimants in 2012. In 2014 the Federal Court ruled that these cuts breached the Charter's ban on cruel and unusual treatment. The government said refused claimants should not get better care than Canadians, and appealed; the appeal was dropped after the change of government in 2015.",
             "Au gouvernement, il a réduit en 2012 la couverture santé des demandeurs d’asile. En 2014, la Cour fédérale a jugé ces coupes contraires à l’interdiction des traitements cruels et inusités inscrite dans la Charte. Le gouvernement répondait que les demandeurs déboutés ne devaient pas être mieux soignés que les Canadiens, et a fait appel ; l’appel a été retiré après le changement de gouvernement de 2015.",
             "En el Gobierno recortó en 2012 la cobertura sanitaria de los solicitantes de asilo. En 2014 el Tribunal Federal concluyó que esos recortes vulneraban la prohibición de tratos crueles e inusitados de la Carta. El Gobierno alegó que los solicitantes rechazados no debían recibir mejor atención que los canadienses, y recurrió; el recurso se retiró tras el cambio de Gobierno de 2015."),
          "https://www.ctvnews.ca/canada/court-gov-t-cuts-to-refugee-health-care-cruel-and-unusual-treatment-1.1898922"
        ]
      ],
      ok: [
        L3("Cut the federal sales tax (GST) from 7% to 5%: $13.3 billion a year less paid by consumers, according to the Parliamentary Budget Officer (2014)",
           "A baissé la taxe fédérale sur les ventes (TPS) de 7 % à 5 % : 13,3 milliards de dollars de moins payés par an par les consommateurs, selon le Directeur parlementaire du budget (2014)",
           "Bajó el impuesto federal sobre las ventas (GST) del 7 % al 5 %: los consumidores pagan 13.300 millones de dólares menos al año, según el Director Parlamentario del Presupuesto (2014)"),
        L3("Brought the federal budget back to a $1.9 billion surplus in 2014-15, a year earlier than planned (Department of Finance)",
           "A ramené le budget fédéral à un excédent de 1,9 milliard de dollars en 2014-2015, un an plus tôt que prévu (ministère des Finances)",
           "Devolvió el presupuesto federal a un superávit de 1.900 millones de dólares en 2014-2015, un año antes de lo previsto (Ministerio de Finanzas)"),
        L3("Tabled motions against the consumer carbon tax from opposition; its removal from the law, which the party voted for in June 2025, became final in March 2026",
           "A déposé, dans l’opposition, des motions contre la taxe carbone pour les consommateurs ; son retrait de la loi, voté par le parti en juin 2025, est définitif depuis mars 2026",
           "Presentó desde la oposición mociones contra el impuesto al carbono para los consumidores; su retirada de la ley, que el partido votó en junio de 2025, es definitiva desde marzo de 2026")
      ],
      pairs: [
        [
          L3("Cut the lowest income tax rate from 15% to 12.75% and scrap the whole carbon tax (2025)",
             "Ramener le premier taux d’impôt de 15 % à 12,75 % et supprimer toute la taxe carbone (2025)",
             "Bajar el tipo más bajo del impuesto del 15 % al 12,75 % y suprimir todo el impuesto al carbono (2025)"),
          L3("In opposition, its motion to stop the carbon tax increase was defeated on 20 March 2024. On 5 June 2025 it voted for the Liberal motion, less far-reaching than its own promise: a 14% rate and an end to the consumer carbon tax. Pierre Poilievre said: 'We will vote for every tax cut always and everywhere.' The law was passed in March 2026.",
             "Dans l’opposition, sa motion pour bloquer la hausse de la taxe carbone a été rejetée le 20 mars 2024. Le 5 juin 2025, il a voté la motion libérale, moins large que sa propre promesse : un taux de 14 % et la fin de la taxe carbone pour les consommateurs. Pierre Poilievre a déclaré : « Nous voterons pour toutes les baisses d’impôt, toujours et partout. » La loi a reçu la sanction royale en mars 2026.",
             "En la oposición, su moción para frenar la subida del impuesto al carbono fue rechazada el 20 de marzo de 2024. El 5 de junio de 2025 votó a favor de la moción liberal, de menor alcance que su propia promesa: un tipo del 14 % y el fin del impuesto al carbono para los consumidores. Pierre Poilievre declaró: «Votaremos a favor de todas las bajadas de impuestos, siempre y en todas partes». La ley recibió la sanción real en marzo de 2026."),
          "https://ca.news.yahoo.com/house-unanimously-adopts-liberals-promised-174747569.html",
          "consistent",
          ["https://globalnews.ca/news/10372265/conservative-carbon-price-motion", "https://www.canada.ca/en/department-finance/news/2026/03/legislation-to-make-life-more-affordable-receives-royal-assent.html", "https://canada-first-for-a-change.s3.us-west-2.amazonaws.com/20250418_CPCPlatform_8-5x11_EN_R1-pages.pdf"]
        ],
        [
          L3("Balanced public finances: 'We'll never go back into deficit' (Stephen Harper, October 2008); cut the deficit by 70% (2025)",
             "Des finances publiques équilibrées : « Nous ne retomberons jamais en déficit » (Stephen Harper, octobre 2008) ; réduire le déficit de 70 % (2025)",
             "Cuentas públicas equilibradas: «Nunca volveremos al déficit» (Stephen Harper, octubre de 2008); reducir el déficit un 70 % (2025)"),
          L3("Six deficits followed, from 2008-09 to 2013-14, as the government spent to respond to the 2008 recession. The budget returned to a $1.9 billion surplus in 2014-15. The 2025 platform planned four more deficits, falling from $31.4 billion to $14.2 billion.",
             "Six déficits ont suivi, de 2008-2009 à 2013-2014, le gouvernement ayant dépensé pour répondre à la récession de 2008. Le budget est revenu à un excédent de 1,9 milliard de dollars en 2014-2015. Le programme de 2025 prévoyait encore quatre déficits, ramenés de 31,4 à 14,2 milliards.",
             "Siguieron seis déficits, de 2008-2009 a 2013-2014, porque el Gobierno gastó para responder a la recesión de 2008. El presupuesto volvió a un superávit de 1.900 millones de dólares en 2014-2015. El programa de 2025 preveía otros cuatro déficits, que bajaban de 31.400 a 14.200 millones."),
          "https://globalnews.ca/news/2202138/did-harper-really-run-eight-straight-deficits-like-the-ndp-liberals-claim",
          "mixed",
          ["https://macleans.ca/politics/ottawa/promises-guarantees-and-projections/", "https://globalnews.ca/news/2219008/ottawa-posts-surprise-1-9b-surplus-balances-books-one-year-early", "https://www.thecanadianencyclopedia.ca/article/conservative-party", "https://canada-first-for-a-change.s3.us-west-2.amazonaws.com/20250418_CPCPlatform_8-5x11_EN_R1-pages.pdf", "https://ifsd.ca/?p=3924"]
        ],
        [
          L3("Longer sentences for people convicted of several murders",
             "Des peines plus longues pour les auteurs de plusieurs meurtres",
             "Penas más largas para los autores de varios asesinatos"),
          L3("Its 2011 law let judges add up the 25-year periods without parole. On 27 May 2022 the Supreme Court unanimously struck it down, ruling that it breached the Charter's ban on cruel and unusual punishment. The party disputes the ruling and promises to bring the law back using the notwithstanding clause.",
             "Sa loi de 2011 permettait aux juges d’additionner les périodes de 25 ans sans libération conditionnelle. Le 27 mai 2022, la Cour suprême l’a annulée à l’unanimité, la jugeant contraire à l’interdiction des peines cruelles et inusitées inscrite dans la Charte. Le parti conteste cet arrêt et promet de rétablir la loi grâce à la clause dérogatoire.",
             "Su ley de 2011 permitía a los jueces sumar los periodos de 25 años sin libertad condicional. El 27 de mayo de 2022 el Tribunal Supremo la anuló por unanimidad, al considerarla contraria a la prohibición de penas crueles e inusitadas de la Carta. El partido discrepa de la sentencia y promete restablecer la ley mediante la cláusula derogatoria («notwithstanding clause»)."),
          "https://scc-csc.ca/judgments-jugements/cb/2022/39544/",
          "rights",
          ["https://www.conservative.ca/?p=121223", "https://amp.cbc.ca/lite/story/1.7509497"]
        ],
        [
          L3("'Jail, not bail': make release before trial harder (2025)",
             "« La prison, pas la liberté sous caution » : rendre plus difficile la libération avant le procès (2025)",
             "«Cárcel, no libertad bajo fianza»: dificultar la puesta en libertad antes del juicio (2025)"),
          L3("In opposition, it tabled its own bill, C-242, in September 2025. The House rejected it on 25 March 2026 by 193 votes to 136. A government bail and sentencing bill, C-14, became law on 15 June 2026.",
             "Dans l’opposition, il a déposé son propre projet de loi, C-242, en septembre 2025. La Chambre l’a rejeté le 25 mars 2026 par 193 voix contre 136. Un texte du gouvernement sur la liberté sous caution et les peines, C-14, est devenu loi le 15 juin 2026.",
             "En la oposición presentó su propio proyecto de ley, C-242, en septiembre de 2025. La Cámara lo rechazó el 25 de marzo de 2026 por 193 votos contra 136. Un texto del Gobierno sobre la libertad bajo fianza y las penas, C-14, se convirtió en ley el 15 de junio de 2026."),
          "https://www.parl.ca/LegisInfo/en/bill/45-1/c-242",
          "consistent",
          ["https://www.parl.ca/legisinfo/en/bill/45-1/c-14", "https://canada-first-for-a-change.s3.us-west-2.amazonaws.com/20250418_CPCPlatform_8-5x11_EN_R1-pages.pdf"]
        ],
        [
          L3("Lower taxes: cut the GST from 7% to 5%",
             "Baisser les taxes : ramener la TPS de 7 % à 5 %",
             "Bajar los impuestos: reducir el GST del 7 % al 5 %"),
          L3("Done in government. In 2014 the Parliamentary Budget Officer estimated that consumers were paying $13.3 billion a year less in value-added taxes, and ranked the GST cut as the second most effective measure of 2005-2013 for reducing income inequality, with the largest gain relative to income for the lowest earners. In dollars, the top 20% of earners received 36% of all the tax cuts of the period, and the bottom 20% received 6%.",
             "Fait au gouvernement. En 2014, le Directeur parlementaire du budget estimait que les consommateurs payaient 13,3 milliards de dollars de moins par an en taxes sur les ventes, et classait la baisse de la TPS au deuxième rang des mesures de 2005-2013 qui ont le plus réduit les inégalités de revenu, avec le gain le plus fort, par rapport au revenu, pour les plus modestes. En dollars, les 20 % les plus aisés ont reçu 36 % de l’ensemble des baisses d’impôt de la période, et les 20 % les plus modestes 6 %.",
             "Hecho en el Gobierno. En 2014 el Director Parlamentario del Presupuesto calculó que los consumidores pagaban 13.300 millones de dólares menos al año en impuestos sobre las ventas, y situó la bajada del GST como la segunda medida de 2005-2013 que más redujo la desigualdad de ingresos, con la mayor ganancia, en proporción a los ingresos, para los más modestos. En dólares, el 20 % con más ingresos recibió el 36 % del conjunto de las bajadas de impuestos del periodo, y el 20 % con menos ingresos, el 6 %."),
          "https://globalnews.ca/news/1356467/tax-cuts-since-2005-net-canadians-30b-pbo",
          "kept",
          ["https://distribution-a617274656661637473.pbo-dpb.ca/b2ebcc9dc32f97a3d19fa347bd1e79ce1798e60d9769d51dd14be015fdee8a57"]
        ]
      ],
      casier: [
        [
          "adm",
          L3("Pierre Poilievre, current party leader: compliance agreement with the Commissioner of Canada Elections, made public on 20 July 2017. He acknowledged wearing a party shirt at government-funded events in 2015, when he was a minister, which amounted to a prohibited contribution valued at about $4,800; no fine, and an agreement is not a conviction.",
             "Pierre Poilievre, chef actuel du parti : transaction conclue avec le commissaire aux élections fédérales, rendue publique le 20 juillet 2017. Il a reconnu avoir porté un polo du parti lors d’événements financés par l’État en 2015, alors qu’il était ministre, ce qui constituait une contribution interdite évaluée à environ 4 800 $ ; aucune amende, et une transaction n’est pas une condamnation.",
             "Pierre Poilievre, líder actual del partido: acuerdo de cumplimiento con el comisionado de Elecciones de Canadá, hecho público el 20 de julio de 2017. Reconoció haber llevado un polo del partido en actos financiados por el Estado en 2015, cuando era ministro, lo que suponía una contribución prohibida valorada en unos 4.800 dólares canadienses; sin multa, y el acuerdo no es una condena."),
          "https://gazette.gc.ca/rp-pr/p1/2017/2017-07-22/html/parliament-parlement-eng.html",
          "A"
        ],
        [
          "adm",
          L3("Stephanie Kusie, Conservative MP: on 4 December 2018 the Ethics Commissioner found that she breached the MPs' Conflict of Interest Code by publishing too early her request for an investigation of a Liberal MP. No sanction: an error made in good faith, on the advice of the Opposition leader's office.",
             "Stephanie Kusie, députée conservatrice : le 4 décembre 2018, le commissaire aux conflits d’intérêts et à l’éthique a conclu qu’elle avait enfreint le Code régissant les conflits d’intérêts des députés en publiant trop tôt sa demande d’enquête visant un député libéral. Aucune sanction : une erreur commise de bonne foi, sur le conseil du bureau du chef de l’opposition.",
             "Stephanie Kusie, diputada conservadora: el 4 de diciembre de 2018 el comisionado de Ética concluyó que infringió el Código de Conflictos de Intereses de los diputados al publicar demasiado pronto su petición de investigar a un diputado liberal. Sin sanción: un error de buena fe, por consejo de la oficina del líder de la oposición."),
          "https://cfjctoday.com/?p=459536",
          "A"
        ],
        [
          "parl",
          L3("Pierre Poilievre, current party leader: named by the Speaker and removed from the House of Commons on 30 April 2024 after refusing to withdraw the words “wacko prime minister” about Justin Trudeau. He said he was being censored for describing the government's drug policy.",
             "Pierre Poilievre, chef actuel du parti : désigné par son nom par le président et expulsé de la Chambre des communes le 30 avril 2024, après avoir refusé de retirer l’expression « wacko » (« cinglé ») visant le premier ministre Justin Trudeau. Il a dit être censuré pour avoir décrit la politique du gouvernement en matière de drogues.",
             "Pierre Poilievre, líder actual del partido: el presidente de la Cámara de los Comunes lo expulsó de la sala el 30 de abril de 2024, tras negarse a retirar la expresión «wacko» («chiflado») dirigida al primer ministro Justin Trudeau. Dijo que se le censuraba por describir la política de drogas del Gobierno."),
          "https://globalnews.ca/news/10460333/poilievre-booted-house-of-commons-trudeau/",
          "B"
        ]
      ],
      chute: L3("If you vote Conservative, know that the party promises to use the notwithstanding clause to bring back two sentencing laws the Supreme Court ruled contrary to the Charter.",
         "Si vous votez pour le Parti conservateur, sachez qu’il promet d’utiliser la clause dérogatoire pour rétablir deux lois sur les peines que la Cour suprême a jugées contraires à la Charte.",
         "Si votas al Partido Conservador, debes saber que promete usar la cláusula derogatoria («notwithstanding clause») para restablecer dos leyes sobre penas que el Tribunal Supremo declaró contrarias a la Carta."),
      prom: [
        [
          L3("Cut the GST: lowered from 7% to 5%; $13.3 billion a year less paid by consumers, according to the Parliamentary Budget Officer (2014)",
             "Baisser la TPS : ramenée de 7 % à 5 % ; 13,3 milliards de dollars de moins payés par an par les consommateurs, selon le Directeur parlementaire du budget (2014)",
             "Bajar el GST: reducido del 7 % al 5 %; los consumidores pagan 13.300 millones de dólares menos al año, según el Director Parlamentario del Presupuesto (2014)"),
          "kept",
          "https://globalnews.ca/news/1356467/tax-cuts-since-2005-net-canadians-30b-pbo",
          "https://globalnews.ca/news/1356467/tax-cuts-since-2005-net-canadians-30b-pbo"
        ],
        [
          L3("'Never go back into deficit' (October 2008): six deficits in a row, then a $1.9 billion surplus in 2014-15",
             "« Ne jamais retomber en déficit » (octobre 2008) : six déficits de suite, puis un excédent de 1,9 milliard de dollars en 2014-2015",
             "«Nunca volver al déficit» (octubre de 2008): seis déficits seguidos y después un superávit de 1.900 millones de dólares en 2014-2015"),
          "broken",
          "https://globalnews.ca/news/2219008/ottawa-posts-surprise-1-9b-surplus-balances-books-one-year-early"
        ],
        [
          L3("Not to touch income trusts, a type of investment (2006 election): the government announced a tax on them on 31 October 2006, citing 'a growing trend to corporate tax avoidance'",
             "Ne pas toucher aux fiducies de revenu, un type de placement (élection de 2006) : le gouvernement a annoncé leur taxation le 31 octobre 2006, en invoquant « une tendance croissante à l’évitement fiscal des entreprises »",
             "No tocar los fideicomisos de ingresos, un tipo de inversión (elecciones de 2006): el Gobierno anunció su tributación el 31 de octubre de 2006, alegando «una tendencia creciente a la elusión fiscal de las empresas»"),
          "broken",
          "https://www.cbc.ca/news/business/flaherty-named-business-newsmaker-of-2006-for-trust-tax-1.607850"
        ],
        [
          L3("Build 2.3 million homes in five years (2025): the party is in opposition, untested",
             "Construire 2,3 millions de logements en cinq ans (2025) : le parti est dans l’opposition, non testé",
             "Construir 2,3 millones de viviendas en cinco años (2025): el partido está en la oposición, sin probar"),
          "untested",
          "https://canada-first-for-a-change.s3.us-west-2.amazonaws.com/20250418_CPCPlatform_8-5x11_EN_R1-pages.pdf"
        ]
      ],
      verdict: L3("If you're considering voting for the Conservative Party, it's worth looking beyond the slogans.\n\nIn October 2008 Stephen Harper promised never to go back into deficit. Six deficits followed, during and after the recession, then a surplus in 2014-15.\n\nIn the 2006 election the party promised not to touch income trusts. It announced a tax on them on 31 October of the same year.\n\nIts 2011 law on sentences for multiple murders was struck down unanimously by the Supreme Court in 2022. It promises to bring it back using the notwithstanding clause.\n\nTo be fair, it did cut the GST from 7% to 5%: according to the Parliamentary Budget Officer, consumers were paying $13.3 billion a year less in 2014.",
         "Si vous envisagez de voter pour le Parti conservateur, mieux vaut regarder au-delà des slogans.\n\nEn octobre 2008, Stephen Harper promettait de ne jamais retomber en déficit. Six déficits ont suivi, pendant et après la récession, puis un excédent en 2014-2015.\n\nÀ l’élection de 2006, le parti promettait de ne pas toucher aux fiducies de revenu. Il a annoncé leur taxation le 31 octobre de la même année.\n\nSa loi de 2011 sur les peines pour meurtres multiples a été annulée à l’unanimité par la Cour suprême en 2022. Il promet de la rétablir grâce à la clause dérogatoire.\n\nPour être juste, il a bien ramené la TPS de 7 % à 5 % : selon le Directeur parlementaire du budget, les consommateurs payaient 13,3 milliards de dollars de moins par an en 2014.",
         "Si estás pensando en votar al Partido Conservador, conviene mirar más allá de los eslóganes.\n\nEn octubre de 2008 Stephen Harper prometió no volver nunca al déficit. Siguieron seis déficits, durante y después de la recesión, y luego un superávit en 2014-2015.\n\nEn las elecciones de 2006 el partido prometió no tocar los fideicomisos de ingresos. Anunció su tributación el 31 de octubre de ese mismo año.\n\nSu ley de 2011 sobre las penas por asesinatos múltiples fue anulada por unanimidad por el Tribunal Supremo en 2022. Promete restablecerla mediante la cláusula derogatoria.\n\nPara ser justos, sí bajó el GST del 7 % al 5 %: según el Director Parlamentario del Presupuesto, los consumidores pagaban 13.300 millones de dólares menos al año en 2014."),
      fin: {
        y: "2025",
        s: "Elections Canada, audited 2025 financial statements of the Conservative Fund Canada (Deloitte)",
        src: "https://www.elections.ca/fin/oth/pol/asset/2025/onservative_2025_e.pdf",
        p: {
          pub: 38.6,
          elu: 0,
          cot: 3.4,
          don: 57.1,
          aut: 0.8
        },
        n: L3("Total income of $84.6 million in 2025, an election year: $48.4 million in donations, $32.7 million in government transfers and $2.9 million in membership fees. Expenses were $99.0 million, a shortfall of $14.3 million. There were no government transfers in 2024.",
           "Recettes totales de 84,6 millions de dollars en 2025, année électorale : 48,4 millions de dons, 32,7 millions de transferts publics et 2,9 millions de cotisations. Les dépenses ont atteint 99,0 millions, soit un déficit de 14,3 millions. Il n’y avait eu aucun transfert public en 2024.",
           "Ingresos totales de 84,6 millones de dólares en 2025, año electoral: 48,4 millones en donaciones, 32,7 millones en transferencias públicas y 2,9 millones en cuotas. Los gastos fueron de 99,0 millones, con un déficit de 14,3 millones. En 2024 no hubo transferencias públicas.")
      },
      prog: [
        ["2025", "https://canada-first-for-a-change.s3.us-west-2.amazonaws.com/20250418_CPCPlatform_8-5x11_EN_R1-pages.pdf"]
      ],
      demw: [
        [
          L3("Bring back life sentences with no possible parole after 25 years for multiple murders (April 2025)",
             "Rétablir, pour les meurtres multiples, la prison à vie sans libération conditionnelle possible après 25 ans (avril 2025)",
             "Restablecer, para los asesinatos múltiples, la cadena perpetua sin libertad condicional posible a los 25 años (abril de 2025)"),
          L3("On 27 May 2022 the Supreme Court ruled unanimously that this measure, created in 2011, breached section 12 of the Charter, which bans cruel and unusual punishment. The party disputes the ruling, which its platform calls 'shocking', and says it will pass the law again using section 33 of the Charter, the notwithstanding clause.",
             "Le 27 mai 2022, la Cour suprême a jugé à l’unanimité que cette mesure, créée en 2011, violait l’article 12 de la Charte, qui interdit les peines cruelles et inusitées. Le parti conteste cet arrêt, que son programme qualifie de « choquant », et dit qu’il fera de nouveau adopter la loi en utilisant l’article 33 de la Charte, la clause dérogatoire.",
             "El 27 de mayo de 2022 el Tribunal Supremo concluyó por unanimidad que esta medida, creada en 2011, vulneraba el artículo 12 de la Carta, que prohíbe las penas crueles e inusitadas. El partido discrepa de la sentencia, que su programa califica de «escandalosa», y dice que volverá a aprobar la ley usando el artículo 33 de la Carta, la cláusula derogatoria («notwithstanding clause»)."),
          "https://www.conservative.ca/?p=121223",
          6,
          ["https://scc-csc.ca/judgments-jugements/cb/2022/39544/", "https://amp.cbc.ca/lite/story/1.7509497", "https://canada-first-for-a-change.s3.us-west-2.amazonaws.com/20250418_CPCPlatform_8-5x11_EN_R1-pages.pdf"]
        ],
        [
          L3("Bring back minimum prison sentences for possessing child sexual abuse material (October 2025)",
             "Rétablir des peines minimales de prison pour possession de matériel d’abus sexuels d’enfants (octobre 2025)",
             "Restablecer penas mínimas de prisión por posesión de material de abusos sexuales a menores (octubre de 2025)"),
          L3("On 31 October 2025 the Supreme Court ruled, by five judges to four, that the automatic one-year minimum breached section 12 of the Charter, because it could lead to a grossly disproportionate sentence in some cases. The offence itself is not in question. Pierre Poilievre disputes the ruling, which he called 'disgusting', and said a Conservative government would use the notwithstanding clause to overturn it.",
             "Le 31 octobre 2025, la Cour suprême a jugé, par cinq juges contre quatre, que le minimum automatique d’un an violait l’article 12 de la Charte, car il pouvait mener, dans certains cas, à une peine exagérément disproportionnée. Le délit lui-même n’est pas remis en cause. Pierre Poilievre conteste cet arrêt, qu’il a qualifié de « dégoûtant », et a dit qu’un gouvernement conservateur utiliserait la clause dérogatoire pour l’écarter.",
             "El 31 de octubre de 2025 el Tribunal Supremo concluyó, por cinco jueces contra cuatro, que el mínimo automático de un año vulneraba el artículo 12 de la Carta, porque en algunos casos podía llevar a una pena exageradamente desproporcionada. El delito en sí no se cuestiona. Pierre Poilievre discrepa de la sentencia, que calificó de «repugnante», y dijo que un Gobierno conservador usaría la cláusula derogatoria para dejarla sin efecto."),
          "https://www.cp24.com/news/canada/2025/11/01/poilievre-condemns-supreme-court-ruling-on-child-porn-would-use-notwithstanding-clause-to-overturn/",
          6,
          ["https://scc-csc.ca/judgments-jugements/cb/2025/40882/"]
        ]
      ]
    },
    {
      id: "bq",
      born: {
        y: 1991,
        m: 6,
        gov: "never",
        u: "https://thecanadianencyclopedia.ca/en/article/bloc-quebecois"
      },
      get name(){return N(L3("Bloc Québécois",
         "Bloc Québécois",
         "Bloc Québécois"))},
      get full(){return N(L3("Bloc Québécois",
         "Bloc Québécois",
         "Bloque Quebequés (Bloc Québécois)"))},
      leader: "Yves-François Blanchet",
      seats: L3("21 of 343 seats (December 2026), all in Quebec. It only runs candidates in Quebec: 27.7% of the vote there in April 2025, or 6.29% across Canada (22 seats).",
         "21 sièges sur 343 (décembre 2026), tous au Québec. Il ne présente des candidats qu’au Québec : 27,7 % des voix dans cette province en avril 2025, soit 6,29 % dans tout le Canada (22 sièges).",
         "21 de 343 escaños (diciembre de 2026), todos en Quebec. Solo presenta candidatos en Quebec: 27,7 % de los votos en esa provincia en abril de 2025, es decir, 6,29 % en todo Canadá (22 escaños)."),
      role: "opp",
      pos: -0.4,
      style: "lean",
      dit: [
        L3("A law to protect supply management (dairy, eggs, poultry) in trade talks",
           "Une loi pour protéger la gestion de l’offre (lait, œufs, volaille) dans les négociations commerciales",
           "Una ley que proteja la gestión de la oferta (leche, huevos, aves) en las negociaciones comerciales"),
        L3("Raise the Old Age Security pension by 10% for people aged 65 to 74",
           "Augmenter de 10 % la pension de la Sécurité de la vieillesse des 65 à 74 ans",
           "Subir un 10 % la pensión pública de vejez de las personas de 65 a 74 años"),
        L3("Raise federal health transfers to 35% of total costs",
           "Porter les transferts fédéraux en santé à 35 % des coûts totaux",
           "Elevar las transferencias federales de sanidad al 35 % de los costes totales"),
        L3("Transfer all immigration powers to Quebec",
           "Transférer au Québec tous les pouvoirs en immigration",
           "Transferir a Quebec todas las competencias de inmigración")
      ],
      fait: [
        [
          L3("Its leader's bill C-202, which bars the government from conceding more access to the dairy, poultry and egg markets in trade deals, passed every remaining stage in the House of Commons on 5 June 2025 and became law on 26 June 2025.",
             "Le projet de loi C-202 de son chef, qui interdit au gouvernement de céder davantage d’accès aux marchés du lait, de la volaille et des œufs dans les accords commerciaux, a franchi toutes les étapes restantes à la Chambre des communes le 5 juin 2025 et est devenu loi le 26 juin 2025.",
             "El proyecto de ley C-202 de su líder, que prohíbe al Gobierno ceder más acceso a los mercados de la leche, las aves y los huevos en los acuerdos comerciales, superó todas las fases restantes en la Cámara de los Comunes el 5 de junio de 2025 y se convirtió en ley el 26 de junio de 2025."),
          "https://www.parl.ca/LegisInfo/en/bill/45-1/C-202"
        ],
        [
          L3("In autumn 2024 it gave the Liberal government until 29 October to pass two of its bills, on pensions and supply management. Neither became law in time, and the Bloc said it would work with the other opposition parties to bring the government down.",
             "À l’automne 2024, il a donné au gouvernement libéral jusqu’au 29 octobre pour faire adopter deux de ses projets de loi, sur les pensions et la gestion de l’offre. Aucun n’est devenu loi à temps, et le Bloc a annoncé qu’il travaillerait avec les autres partis d’opposition à faire tomber le gouvernement.",
             "En otoño de 2024 dio al Gobierno liberal hasta el 29 de octubre para aprobar dos de sus proyectos de ley, sobre pensiones y gestión de la oferta. Ninguno fue ley a tiempo, y el Bloc anunció que trabajaría con los demás partidos de la oposición para hacer caer al Gobierno."),
          "https://www.cbc.ca/1.7366655"
        ],
        [
          L3("In December 2025 a House committee adopted, with Liberal support, its amendment to bill C-9 removing the religious exemption from the hate speech rules in the Criminal Code. The Bloc said it only stopped religion being used to promote hatred; a Conservative MP said it removed long-standing protections for religious speech.",
             "En décembre 2025, un comité de la Chambre a adopté, avec l’appui des libéraux, son amendement au projet de loi C-9 supprimant l’exemption religieuse dans les règles du Code criminel sur les discours haineux. Le Bloc disait vouloir seulement empêcher d’utiliser la religion pour promouvoir la haine ; un député conservateur y voyait la fin de protections anciennes du discours religieux.",
             "En diciembre de 2025 un comité de la Cámara aprobó, con apoyo liberal, su enmienda al proyecto de ley C-9 que suprimía la excepción religiosa en las normas del Código Penal sobre el discurso de odio. El Bloc decía que solo quería impedir que se usara la religión para promover el odio; un diputado conservador lo veía como el fin de antiguas protecciones del discurso religioso."),
          "https://openparliament.ca/debates/2026/3/23/chak-au-1/"
        ]
      ],
      ok: [
        L3("Got its own bill on supply management passed from opposition (law in force since 26 June 2025)",
           "A fait adopter, depuis l’opposition, son propre projet de loi sur la gestion de l’offre (loi en vigueur depuis le 26 juin 2025)",
           "Logró aprobar desde la oposición su propio proyecto de ley sobre la gestión de la oferta (en vigor desde el 26 de junio de 2025)"),
        L3("Had a motion adopted by 281 votes to 2 (June 2021) recognising that Quebec can write into its part of the Constitution that it is a nation with French as its official language; a Liberal MP said it did not amount to agreeing to a constitutional amendment",
           "A fait adopter par 281 voix contre 2 (juin 2021) une motion reconnaissant que le Québec peut inscrire dans sa partie de la Constitution qu’il est une nation ayant le français pour langue officielle ; selon un député libéral, elle ne vaut pas accord à une modification constitutionnelle",
           "Logró aprobar por 281 votos a 2 (junio de 2021) una moción que reconoce que Quebec puede inscribir en su parte de la Constitución que es una nación con el francés como lengua oficial; según un diputado liberal, no equivale a aceptar una reforma constitucional"),
        L3("Its bill to better protect public servants who report wrongdoing (C-290) passed the House by 328 votes to 0 in January 2024; it lapsed in the Senate",
           "Son projet de loi pour mieux protéger les fonctionnaires qui dénoncent des fautes (C-290) a été adopté par la Chambre par 328 voix contre 0 en janvier 2024 ; le Sénat ne l’a pas adopté avant la fin de la législature",
           "Su proyecto de ley para proteger mejor a los funcionarios que denuncian irregularidades (C-290) fue aprobado por la Cámara por 328 votos a 0 en enero de 2024; decayó en el Senado")
      ],
      pairs: [
        [
          L3("Table first a bill protecting supply management in trade talks (2025)",
             "Déposer en premier un projet de loi protégeant la gestion de l’offre dans les négociations commerciales (2025)",
             "Presentar en primer lugar un proyecto de ley que proteja la gestión de la oferta en las negociaciones comerciales (2025)"),
          L3("Done on paper: bill C-202, tabled by Yves-François Blanchet on 29 May 2025, became law on 26 June 2025. We found no independent measurement of its effect on farmers or consumers.",
             "Fait sur le papier : le projet de loi C-202, déposé par Yves-François Blanchet le 29 mai 2025, est devenu loi le 26 juin 2025. Nous n’avons trouvé aucune mesure indépendante de son effet sur les agriculteurs ou les consommateurs.",
             "Hecho sobre el papel: el proyecto de ley C-202, presentado por Yves-François Blanchet el 29 de mayo de 2025, se convirtió en ley el 26 de junio de 2025. No hemos encontrado ninguna medición independiente de su efecto en los agricultores o los consumidores."),
          "https://www.parl.ca/LegisInfo/en/bill/45-1/C-202",
          "mixed",
          ["https://blocquebecois.org/plateforme/"]
        ],
        [
          L3("Raise the Old Age Security pension by 10% for people aged 65 to 74",
             "Augmenter de 10 % la pension de la Sécurité de la vieillesse des 65 à 74 ans",
             "Subir un 10 % la pensión pública de vejez de las personas de 65 a 74 años"),
          L3("Its bill C-261 was defeated at second reading on 2 December 2026, by 164 votes to 146; its 21 MPs present voted for it. A similar bill had not become law in 2024. The Bloc itself puts the cost at $14.3 billion over five years.",
             "Son projet de loi C-261 a été rejeté en deuxième lecture le 2 décembre 2026, par 164 voix contre 146 ; ses 21 députés présents ont voté pour. Un texte semblable n’avait pas abouti en 2024. Le Bloc chiffre lui-même la mesure à 14,3 milliards de dollars sur cinq ans.",
             "Su proyecto de ley C-261 fue rechazado en segunda lectura el 2 de diciembre de 2026, por 164 votos a 146; sus 21 diputados presentes votaron a favor. Un texto similar no había prosperado en 2024. El propio Bloc calcula el coste en 14.300 millones de dólares en cinco años."),
          "https://www.ourcommons.ca/Members/en/votes/45/1/232",
          "consistent",
          ["https://www.parl.ca/legisinfo/en/bill/45-1/c-261", "https://www.blocquebecois.org/wp-content/uploads/2025/10/bq-attentes-2025.pdf", "https://www.cbc.ca/1.7366655"]
        ],
        [
          L3("Raise federal health transfers to 35% of total costs",
             "Porter les transferts fédéraux en santé à 35 % des coûts totaux",
             "Elevar las transferencias federales de sanidad al 35 % de los costes totales"),
          L3("For the 2025 budget it asked for health transfers to grow by 6% a year instead of 3%. Saying its key demands were not met, it voted against the budget on 17 November 2025; the budget passed by 170 votes to 168.",
             "Pour le budget de 2025, il demandait que les transferts en santé augmentent de 6 % par an au lieu de 3 %. Estimant que ses demandes essentielles n’étaient pas satisfaites, il a voté contre le budget le 17 novembre 2025 ; celui-ci a été adopté par 170 voix contre 168.",
             "Para el presupuesto de 2025 pedía que las transferencias de sanidad crecieran un 6 % anual en lugar de un 3 %. Al considerar que no se cumplían sus demandas esenciales, votó en contra del presupuesto el 17 de noviembre de 2025; se aprobó por 170 votos a 168."),
          "https://www.cp24.com/news/canada/2025/11/18/liberals-clear-high-stakes-confidence-vote-to-pass-federal-budget-avoid-holiday-election/",
          "consistent",
          ["https://www.blocquebecois.org/wp-content/uploads/2025/10/bq-attentes-2025.pdf", "https://blocquebecois.org/plateforme/"]
        ],
        [
          L3("A law removing Quebec from Canada's multiculturalism model",
             "Une loi retirant le Québec du modèle canadien de multiculturalisme",
             "Una ley que saque a Quebec del modelo canadiense de multiculturalismo"),
          L3("Its bill C-245, so that the Canadian Multiculturalism Act would not apply in Quebec, was defeated on 4 February 2026 by 307 votes to 22.",
             "Son projet de loi C-245, qui visait à ne plus appliquer au Québec la Loi sur le multiculturalisme canadien, a été rejeté le 4 février 2026 par 307 voix contre 22.",
             "Su proyecto de ley C-245, para que la Ley de Multiculturalismo Canadiense no se aplicara en Quebec, fue rechazado el 4 de febrero de 2026 por 307 votos a 22."),
          "https://www.parl.ca/legisinfo/en/bill/45-1/c-245",
          "consistent",
          ["https://blocquebecois.org/plateforme/"]
        ]
      ],
      casier: [],
      chute: L3("If you vote Bloc Québécois, know that in autumn 2024 it gave the Liberal government until 29 October to pass two of its bills, and that neither became law in time.",
         "Si vous votez Bloc Québécois, sachez qu’à l’automne 2024 il a donné au gouvernement libéral jusqu’au 29 octobre pour faire adopter deux de ses projets de loi, et qu’aucun n’est devenu loi à temps.",
         "Si votas al Bloc Québécois, debes saber que en otoño de 2024 dio al Gobierno liberal hasta el 29 de octubre para aprobar dos de sus proyectos de ley, y que ninguno fue ley a tiempo."),
      prom: [
        [
          L3("A law protecting supply management (2025): in force since 26 June 2025; no independent measurement of its effect found",
             "Une loi protégeant la gestion de l’offre (2025) : en vigueur depuis le 26 juin 2025 ; aucune mesure indépendante de son effet trouvée",
             "Una ley que proteja la gestión de la oferta (2025): en vigor desde el 26 de junio de 2025; no se ha encontrado ninguna medición independiente de su efecto"),
          "partial",
          "https://www.parl.ca/LegisInfo/en/bill/45-1/C-202"
        ],
        [
          L3("Old Age Security up 10% for people aged 65 to 74 (2025): bill defeated on 2 December 2026, so not applied",
             "Pension de vieillesse augmentée de 10 % pour les 65 à 74 ans (2025) : projet de loi rejeté le 2 décembre 2026, donc non appliqué",
             "Pensión de vejez un 10 % más alta para las personas de 65 a 74 años (2025): proyecto de ley rechazado el 2 de diciembre de 2026, por lo que no se aplica"),
          "untested",
          "https://www.parl.ca/legisinfo/en/bill/45-1/c-261"
        ],
        [
          L3("Federal health transfers at 35% of total costs (2025): not applied, the party is in opposition",
             "Transferts fédéraux en santé à 35 % des coûts totaux (2025) : non appliqué, le parti est dans l’opposition",
             "Transferencias federales de sanidad al 35 % de los costes totales (2025): sin aplicar, el partido está en la oposición"),
          "untested",
          "https://blocquebecois.org/plateforme/"
        ],
        [
          L3("All immigration powers transferred to Quebec (2025): not applied, the party is in opposition",
             "Tous les pouvoirs en immigration transférés au Québec (2025) : non appliqué, le parti est dans l’opposition",
             "Todas las competencias de inmigración transferidas a Quebec (2025): sin aplicar, el partido está en la oposición"),
          "untested",
          "https://blocquebecois.org/plateforme/"
        ]
      ],
      verdict: L3("If you're considering voting for the Bloc Québécois, it's worth looking beyond the slogans.\n\nIt only runs candidates in Quebec, and has never been in government.\n\nIn autumn 2024 it gave the Liberal government until 29 October to pass two of its bills. Neither became law in time.\n\nIts bill to raise pensions by 10% for people aged 65 to 74 was defeated in December 2026, by 164 votes to 146.\n\nIts bill to remove Quebec from the Canadian Multiculturalism Act received 22 votes in favour and 307 against.\n\nTo be fair, it got its own bill on supply management passed from opposition: it has been law since 26 June 2025.",
         "Si vous envisagez de voter Bloc Québécois, mieux vaut regarder au-delà des slogans.\n\nIl ne présente des candidats qu’au Québec et n’a jamais participé au gouvernement.\n\nÀ l’automne 2024, il a donné au gouvernement libéral jusqu’au 29 octobre pour faire adopter deux de ses projets de loi. Aucun n’est devenu loi à temps.\n\nSon projet de loi augmentant de 10 % la pension des 65 à 74 ans a été rejeté en décembre 2026, par 164 voix contre 146.\n\nSon projet de loi pour soustraire le Québec à la Loi sur le multiculturalisme canadien a reçu 22 voix pour et 307 contre.\n\nPour être juste, il a fait adopter depuis l’opposition son propre projet de loi sur la gestion de l’offre : c’est une loi depuis le 26 juin 2025.",
         "Si estás pensando en votar al Bloc Québécois, conviene mirar más allá de los eslóganes.\n\nSolo presenta candidatos en Quebec y nunca ha estado en el Gobierno.\n\nEn otoño de 2024 dio al Gobierno liberal hasta el 29 de octubre para aprobar dos de sus proyectos de ley. Ninguno fue ley a tiempo.\n\nSu proyecto de ley para subir un 10 % la pensión de las personas de 65 a 74 años fue rechazado en diciembre de 2026, por 164 votos a 146.\n\nSu proyecto de ley para excluir a Quebec de la Ley de Multiculturalismo Canadiense obtuvo 22 votos a favor y 307 en contra.\n\nPara ser justos, logró aprobar desde la oposición su propio proyecto de ley sobre la gestión de la oferta: es ley desde el 26 de junio de 2025."),
      fin: {
        y: "2025",
        s: "Elections Canada quarterly returns, compiled by The Writ",
        src: "https://www.thewrit.ca/p/weekly-writ-25-conservatives-and",
        p: null,
        n: L3("Contributions of about $2.2 million in 2025, a record for the party. This figure covers contributions only; its full annual return could not be read, so no breakdown is given.",
           "Environ 2,2 M$ de contributions en 2025, un record pour le parti. Ce chiffre ne couvre que les contributions ; son rapport annuel complet n’a pas pu être lu, d’où l’absence de répartition.",
           "Unos 2,2 M$ de contribuciones en 2025, un récord para el partido. Esta cifra solo incluye las contribuciones; no se pudo leer su informe anual completo, por lo que no se ofrece desglose.")
      },
      prog: [
        ["2025", "https://www.blocquebecois.org/wp-content/uploads/2025/03/blocqcplateforme-2025web.pdf"]
      ]
    },
    {
      id: "ndp",
      born: {
        y: 1961,
        gov: "never",
        u: "https://thecanadianencyclopedia.ca/en/article/new-democratic-party"
      },
      get name(){return N(L3("NDP",
         "NPD",
         "NPD"))},
      get full(){return N(L3("New Democratic Party",
         "Nouveau Parti démocratique",
         "Nuevo Partido Democrático"))},
      leader: "Avi Lewis",
      seats: L3("7 of 343 seats (December 2026). With fewer than 12 MPs, it is not a recognised party in the House of Commons. In April 2025: 7 seats and 6.29% of the vote.",
         "7 sièges sur 343 (décembre 2026). Avec moins de 12 députés, ce n’est pas un parti reconnu à la Chambre des communes. En avril 2025 : 7 sièges et 6,29 % des voix.",
         "7 de 343 escaños (diciembre de 2026). Con menos de 12 diputados, no es un partido reconocido en la Cámara de los Comunes. En abril de 2025: 7 escaños y 6,29 % de los votos."),
      role: "opp",
      pos: -1.0,
      style: "lean",
      dit: [
        L3("A family doctor for everyone by 2030",
           "Un médecin de famille pour tous d’ici 2030",
           "Un médico de familia para todos antes de 2030"),
        L3("Universal public drug coverage within four years",
           "Une assurance médicaments publique et universelle en quatre ans",
           "Una cobertura pública y universal de medicamentos en cuatro años"),
        L3("A yearly tax of 1% to 3% on wealth above $10 million",
           "Un impôt annuel de 1 % à 3 % sur les fortunes de plus de 10 M$",
           "Un impuesto anual del 1 % al 3 % sobre los patrimonios de más de 10 M$"),
        L3("Emergency price caps on basic foods",
           "Des prix plafonnés d’urgence sur les aliments de base",
           "Topes de precios de emergencia para los alimentos básicos")
      ],
      fait: [
        [
          L3("On 4 September 2024 it ended its agreement to support the Liberal government, calling the Liberals 'too weak' and 'too beholden to corporate interests'. In December it voted against a Conservative motion of non-confidence that quoted its own leader's criticism; Jagmeet Singh said he would not play the Conservatives' 'games'.",
             "Le 4 septembre 2024, il a mis fin à son entente de soutien au gouvernement libéral, jugeant les libéraux « trop faibles » et trop soumis aux intérêts des grandes entreprises. En décembre, il a voté contre une motion de défiance conservatrice qui citait les critiques de son propre chef ; Jagmeet Singh a dit refuser d’entrer dans les « jeux » des conservateurs.",
             "El 4 de septiembre de 2024 puso fin a su acuerdo de apoyo al Gobierno liberal, al considerar a los liberales «demasiado débiles» y demasiado sometidos a los intereses de las grandes empresas. En diciembre votó en contra de una moción de censura conservadora que citaba las críticas de su propio líder; Jagmeet Singh dijo que no entraría en los «juegos» de los conservadores."),
          "https://www.cbc.ca/lite/story/1.7405298"
        ],
        [
          L3("On 17 November 2025 it said it did not support the budget, but two of its seven MPs abstained and the budget passed by 170 votes to 168. Interim leader Don Davies said the party did not want to trigger an election.",
             "Le 17 novembre 2025, il a déclaré ne pas soutenir le budget, mais deux de ses sept députés se sont abstenus et le budget a été adopté par 170 voix contre 168. Le chef par intérim Don Davies a expliqué que le parti ne voulait pas provoquer d’élection.",
             "El 17 de noviembre de 2025 declaró que no apoyaba el presupuesto, pero dos de sus siete diputados se abstuvieron y el presupuesto se aprobó por 170 votos a 168. El líder interino, Don Davies, explicó que el partido no quería provocar elecciones."),
          "https://www.cp24.com/news/canada/2025/11/18/liberals-clear-high-stakes-confidence-vote-to-pass-federal-budget-avoid-holiday-election/"
        ],
        [
          L3("After backing the consumer carbon price in several votes, it distanced itself from it in September 2024, saying climate action should not put 'the burden on the backs of working people'. Its 2025 platform promised to scrap it and keep the carbon price for industry.",
             "Après avoir soutenu dans plusieurs votes la taxe carbone des consommateurs, il s’en est éloigné en septembre 2024, disant que la lutte pour le climat ne devait pas faire porter « le fardeau » aux travailleurs. Son programme de 2025 promettait de la supprimer en gardant le prix du carbone pour l’industrie.",
             "Tras respaldar en varias votaciones el precio del carbono para los consumidores, se distanció de él en septiembre de 2024, al afirmar que la acción climática no debía poner «la carga» sobre los trabajadores. Su programa de 2025 prometía suprimirlo y mantener el precio del carbono para la industria."),
          "https://amp.cbc.ca/lite/story/1.7321426"
        ]
      ],
      ok: [
        L3("Obtained the federal dental care plan through its 2022 agreement with the Liberals: 6.9 million people enrolled in March 2026, and about 61% had used it (Auditor General)",
           "A obtenu le régime fédéral de soins dentaires par son entente de 2022 avec les libéraux : 6,9 millions de personnes inscrites en mars 2026, dont environ 61 % l’avaient utilisé (vérificatrice générale)",
           "Obtuvo el plan federal de atención dental mediante su acuerdo de 2022 con los liberales: 6,9 millones de personas inscritas en marzo de 2026, de las que cerca del 61 % lo había utilizado (Auditoría General)"),
        L3("Obtained a law banning replacement workers during strikes in federally regulated workplaces (in force since 20 June 2025)",
           "A obtenu une loi interdisant les travailleurs de remplacement pendant les grèves dans les secteurs de compétence fédérale (en vigueur depuis le 20 juin 2025)",
           "Obtuvo una ley que prohíbe los trabajadores de reemplazo durante las huelgas en los sectores de competencia federal (en vigor desde el 20 de junio de 2025)"),
        L3("Its first leader, Tommy Douglas, had introduced public health insurance in Saskatchewan in 1947 as head of that province's government, before the NDP existed",
           "Son premier chef, Tommy Douglas, avait créé dès 1947 une assurance santé publique en Saskatchewan, quand il dirigeait le gouvernement de cette province, avant la naissance du NPD",
           "Su primer líder, Tommy Douglas, había creado ya en 1947 un seguro de salud público en Saskatchewan, cuando dirigía el gobierno de esa provincia, antes de que existiera el NPD")
      ],
      pairs: [
        [
          L3("A public dental care plan for people without insurance (2022 agreement with the Liberals)",
             "Un régime public de soins dentaires pour les personnes sans assurance (entente de 2022 avec les libéraux)",
             "Un plan público de atención dental para las personas sin seguro (acuerdo de 2022 con los liberales)"),
          L3("Obtained from the Liberal government, which runs it. In October 2026 the Auditor General found that members who used it paid on average $264 of their own money for dental care in 2025, compared with $536 for households in the latest comparable data. The plan went about $1.1 billion over its budget in two years.",
             "Obtenu du gouvernement libéral, qui le gère. En octobre 2026, la vérificatrice générale a constaté que les membres qui l’ont utilisé ont payé de leur poche en moyenne 264 $ de soins dentaires en 2025, contre 536 $ pour les ménages dans les dernières données comparables. Le régime a dépassé son budget d’environ 1,1 milliard de dollars en deux ans.",
             "Obtenido del Gobierno liberal, que lo gestiona. En octubre de 2026 la Auditoría General constató que los miembros que lo usaron pagaron de su bolsillo una media de 264 $ en atención dental en 2025, frente a 536 $ de los hogares según los últimos datos comparables. El plan superó su presupuesto en unos 1.100 millones de dólares en dos años."),
          "https://www.canada.ca/en/auditor-general/our-work/audit-reports/22-auditor-general-202610-canadian-dental-care-plan.html",
          "kept",
          ["https://www.canada.ca/en/auditor-general/media-room/news-release-millions-benefiting-from-more-affordable-dental-care-with-opportunities-improve-canadian-dental-care-plan.html", "https://www.cbc.ca/lite/story/1.7313353"]
        ],
        [
          L3("Universal public drug coverage, starting with diabetes medication and birth control",
             "Une assurance médicaments publique et universelle, en commençant par le diabète et la contraception",
             "Una cobertura pública y universal de medicamentos, empezando por la diabetes y los anticonceptivos"),
          L3("Half done: the federal government now pays for certain diabetes drugs and contraceptives, but only through agreements with 4 of the 13 provinces and territories. In November 2026 the NDP asked the Prime Minister to sign with the others.",
             "À moitié fait : le gouvernement fédéral finance désormais certains médicaments contre le diabète et des contraceptifs, mais seulement par des ententes avec 4 des 13 provinces et territoires. En novembre 2026, le NPD a demandé au Premier ministre d’en signer avec les autres.",
             "A medias: el Gobierno federal financia ya ciertos medicamentos para la diabetes y anticonceptivos, pero solo mediante acuerdos con 4 de las 13 provincias y territorios. En noviembre de 2026 el NDP pidió al primer ministro que firmara con las demás."),
          "https://www.canada.ca/en/health-canada/services/health-services-benefits/national-pharmacare/about.html",
          "mixed",
          ["https://www.ndp.ca/news/2026-11-03-ndp-leader-avi-lewis-lays-out-priorities-to-pmo-ahead/", "https://www.cbc.ca/lite/story/1.7313353"]
        ],
        [
          L3("Protect the right to strike by banning replacement workers",
             "Protéger le droit de grève en interdisant les travailleurs de remplacement",
             "Proteger el derecho de huelga prohibiendo los trabajadores de reemplazo"),
          L3("The law was part of what the NDP obtained from its agreement with the Liberals. It has applied since 20 June 2025 in federally regulated workplaces only. We found no independent measurement of its effect.",
             "La loi fait partie de ce que le NPD a obtenu par son entente avec les libéraux. Elle s’applique depuis le 20 juin 2025, uniquement dans les secteurs de compétence fédérale. Nous n’avons trouvé aucune mesure indépendante de son effet.",
             "La ley forma parte de lo que el NDP obtuvo con su acuerdo con los liberales. Se aplica desde el 20 de junio de 2025, solo en los sectores de competencia federal. No hemos encontrado ninguna medición independiente de su efecto."),
          "https://www.canada.ca/en/employment-social-development/news/2025/06/protecting-canadian-labour-replacement-workers-legislation-now-in-force.html",
          "mixed",
          ["https://www.cbc.ca/lite/story/1.7313353", "https://www.ndp.ca/news/ndp-celebrates-anti-scab-bill-coming-force-workers"]
        ],
        [
          L3("Change the voting system, with a citizens' assembly",
             "Changer le mode de scrutin, avec une assemblée citoyenne",
             "Cambiar el sistema electoral, con una asamblea ciudadana"),
          L3("Its MP Lisa Marie Barron tabled a motion for a citizens' assembly on electoral reform. The House defeated it on 7 February 2024. The party promised the assembly again in 2025.",
             "Sa députée Lisa Marie Barron a déposé une motion pour créer une assemblée citoyenne sur la réforme électorale. La Chambre l’a rejetée le 7 février 2024. Le parti a de nouveau promis cette assemblée en 2025.",
             "Su diputada Lisa Marie Barron presentó una moción para crear una asamblea ciudadana sobre la reforma electoral. La Cámara la rechazó el 7 de febrero de 2024. El partido volvió a prometer esa asamblea en 2025."),
          "https://www.ourcommons.ca/members/en/111023/motions/12517157",
          "consistent",
          ["https://www.ndp.ca/news/liberals-and-conservatives-team-push-canadians-out-electoral-reform-0", "https://www.ndp.ca/campaign-commitments"]
        ]
      ],
      casier: [
        [
          "parl",
          L3("Jagmeet Singh, then party leader (no longer leader): barred from the House of Commons sitting on 17 June 2020 by the Speaker after calling a Bloc Québécois MP racist and refusing to apologise. He stood by the remark; the Bloc called it an unjustified insult.",
             "Jagmeet Singh, alors chef du parti (n’est plus chef) : exclu de la séance de la Chambre des communes le 17 juin 2020 par le président, après avoir traité de raciste un député du Bloc québécois et refusé de s’excuser. Il a maintenu ses propos ; le Bloc a dénoncé une insulte injustifiée.",
             "Jagmeet Singh, entonces líder del partido (ya no lo es): excluido de la sesión de la Cámara de los Comunes el 17 de junio de 2020 por su presidente, tras llamar racista a un diputado del Bloc Québécois y negarse a disculparse. Mantuvo sus palabras; el Bloc habló de un insulto injustificado."),
          "https://globalnews.ca/news/7077587/singh-booted-commons-bloc-mp-racist",
          "B"
        ]
      ],
      chute: L3("If you vote NDP, know that in November 2025 the party said it did not support the Liberal budget, but two of its seven MPs abstained and the budget passed by 170 votes to 168.",
         "Si vous votez NPD, sachez qu’en novembre 2025 le parti disait ne pas soutenir le budget libéral, mais que deux de ses sept députés se sont abstenus et que le budget a été adopté par 170 voix contre 168.",
         "Si votas al NDP, debes saber que en noviembre de 2025 el partido decía no apoyar el presupuesto liberal, pero dos de sus siete diputados se abstuvieron y el presupuesto se aprobó por 170 votos a 168."),
      prom: [
        [
          L3("A public dental care plan (2022 agreement): members who used it paid on average $264 out of pocket in 2025, against $536 for households in the latest comparable data (Auditor General)",
             "Un régime public de soins dentaires (entente de 2022) : ses utilisateurs ont payé de leur poche en moyenne 264 $ en 2025, contre 536 $ pour les ménages dans les dernières données comparables (vérificatrice générale)",
             "Un plan público de atención dental (acuerdo de 2022): sus usuarios pagaron de su bolsillo una media de 264 $ en 2025, frente a 536 $ de los hogares según los últimos datos comparables (Auditoría General)"),
          "kept",
          "https://www.cbc.ca/lite/story/1.7313353",
          "https://www.canada.ca/en/auditor-general/our-work/audit-reports/22-auditor-general-202610-canadian-dental-care-plan.html"
        ],
        [
          L3("Universal public drug coverage: some diabetes drugs and contraceptives covered, in 4 of the 13 provinces and territories",
             "Une assurance médicaments publique et universelle : certains médicaments contre le diabète et contraceptifs couverts, dans 4 des 13 provinces et territoires",
             "Una cobertura pública y universal de medicamentos: ciertos fármacos para la diabetes y anticonceptivos cubiertos, en 4 de las 13 provincias y territorios"),
          "partial",
          "https://www.canada.ca/en/health-canada/services/health-services-benefits/national-pharmacare/about.html"
        ],
        [
          L3("A proportional voting system: not applied, its motion for a citizens' assembly was defeated in February 2024",
             "Un mode de scrutin proportionnel : non appliqué, sa motion pour une assemblée citoyenne a été rejetée en février 2024",
             "Un sistema electoral proporcional: sin aplicar, su moción para una asamblea ciudadana fue rechazada en febrero de 2024"),
          "untested",
          "https://www.ourcommons.ca/members/en/111023/motions/12517157"
        ],
        [
          L3("A tax of 1% to 3% on wealth above $10 million (2025, repeated in November 2026): not applied, the party is in opposition",
             "Un impôt de 1 % à 3 % sur les fortunes de plus de 10 M$ (2025, répété en novembre 2026) : non appliqué, le parti est dans l’opposition",
             "Un impuesto del 1 % al 3 % sobre los patrimonios de más de 10 M$ (2025, reiterado en noviembre de 2026): sin aplicar, el partido está en la oposición"),
          "untested",
          "https://www.ndp.ca/campaign-commitments"
        ]
      ],
      verdict: L3("If you're considering voting for the NDP, it's worth looking beyond the slogans.\n\nThe public drug coverage it wants to be universal covers certain diabetes drugs and contraceptives, in 4 of the 13 provinces and territories.\n\nIn September 2024 it ended its agreement with the Liberals. In December it voted against a Conservative non-confidence motion that quoted its own leader.\n\nIn November 2025 it said it did not support the budget. Two of its seven MPs abstained, and the budget passed by two votes.\n\nTo be fair, the Auditor General measured that users of the dental plan it obtained paid on average $264 out of pocket in 2025, against $536 for households in the latest comparable data.",
         "Si vous envisagez de voter NPD, mieux vaut regarder au-delà des slogans.\n\nL’assurance médicaments publique qu’il veut universelle couvre certains médicaments contre le diabète et des contraceptifs, dans 4 des 13 provinces et territoires.\n\nEn septembre 2024, il a mis fin à son entente avec les libéraux. En décembre, il a voté contre une motion de défiance conservatrice qui citait son propre chef.\n\nEn novembre 2025, il disait ne pas soutenir le budget. Deux de ses sept députés se sont abstenus, et le budget est passé à deux voix près.\n\nPour être juste, la vérificatrice générale a mesuré que les utilisateurs du régime dentaire qu’il a obtenu ont payé de leur poche en moyenne 264 $ en 2025, contre 536 $ pour les ménages dans les dernières données comparables.",
         "Si estás pensando en votar al NDP, conviene mirar más allá de los eslóganes.\n\nLa cobertura pública de medicamentos que quiere universal incluye ciertos fármacos para la diabetes y anticonceptivos, en 4 de las 13 provincias y territorios.\n\nEn septiembre de 2024 puso fin a su acuerdo con los liberales. En diciembre votó en contra de una moción de censura conservadora que citaba a su propio líder.\n\nEn noviembre de 2025 decía que no apoyaba el presupuesto. Dos de sus siete diputados se abstuvieron, y el presupuesto salió adelante por dos votos.\n\nPara ser justos, la Auditoría General midió que los usuarios del plan dental que obtuvo pagaron de su bolsillo una media de 264 $ en 2025, frente a 536 $ de los hogares según los últimos datos comparables."),
      fin: {
        y: "2025",
        s: "Elections Canada quarterly returns, compiled by The Writ",
        src: "https://www.thewrit.ca/p/weekly-writ-25-conservatives-and",
        p: null,
        n: L3("Contributions of about $6.3 million in 2025, close to the level of the previous four years. This figure covers contributions only; its full annual return could not be read, so no breakdown is given.",
           "Environ 6,3 M$ de contributions en 2025, un niveau proche des quatre années précédentes. Ce chiffre ne couvre que les contributions ; son rapport annuel complet n’a pas pu être lu, d’où l’absence de répartition.",
           "Unos 6,3 M$ de contribuciones en 2025, un nivel cercano al de los cuatro años anteriores. Esta cifra solo incluye las contribuciones; no se pudo leer su informe anual completo, por lo que no se ofrece desglose.")
      },
      prog: [
        ["2025", "https://www.ndp.ca/campaign-commitments"]
      ]
    }
  ],
  media: {
    ctx: L3("37% of Canadians trust most news most of the time, the same as the average of the countries surveyed: 35% among English speakers and 44% among French speakers, the lowest so far for both. 45% sometimes or often avoid the news (Reuters Institute, Digital News Report 2026).",
       "37 % des Canadiens font confiance à la plupart des informations la plupart du temps, comme la moyenne des pays étudiés : 35 % des anglophones et 44 % des francophones, le plus bas niveau mesuré pour les deux. 45 % évitent parfois ou souvent l’actualité (Reuters Institute, Digital News Report 2026).",
       "El 37 % de los canadienses confía en la mayoría de las noticias la mayor parte del tiempo, igual que la media de los países estudiados: el 35 % de los anglófonos y el 44 % de los francófonos, el nivel más bajo medido en ambos. El 45 % evita a veces o a menudo la actualidad (Reuters Institute, Digital News Report 2026)."),
    ctxSrc: "https://reutersinstitute.politics.ox.ac.uk/digital-news-report/2026/canada",
    rec: [
      [
        "CBC / Radio-Canada",
        L3("Public broadcaster, funded mostly by the federal state. Among people who know them, 62% of English speakers trust CBC News and 72% of French speakers trust ICI Radio-Canada/RDI (2026).",
           "Diffuseur public, financé surtout par l’État fédéral. Parmi ceux qui les connaissent, 62 % des anglophones font confiance à CBC News et 72 % des francophones à ICI Radio-Canada/RDI (2026).",
           "Radiotelevisión pública, financiada sobre todo por el Estado federal. Entre quienes las conocen, el 62 % de los anglófonos confía en CBC News y el 72 % de los francófonos en ICI Radio-Canada/RDI (2026)."),
        "https://www.cem.ulaval.ca/wp-content/uploads/2026/06/dnrcanada2026e.pdf"
      ],
      [
        "CTV News",
        L3("News service of the private television network CTV, owned by Bell Media (BCE group).",
           "Service d’information du réseau de télévision privé CTV, qui appartient à Bell Média (groupe BCE).",
           "Servicio de noticias de la cadena privada de televisión CTV, propiedad de Bell Media (grupo BCE)."),
        "https://futureofmedia.hsites.harvard.edu/sites/g/files/omnuum9986/files/2025-10/canadian_mainstream_media_ownership_index_by_iqss_harvard_e_0.pdf"
      ],
      [
        "Global News",
        L3("News service of the private television network Global, owned by Corus Entertainment.",
           "Service d’information du réseau de télévision privé Global, qui appartient à Corus Entertainment.",
           "Servicio de noticias de la cadena privada de televisión Global, propiedad de Corus Entertainment."),
        "https://futureofmedia.hsites.harvard.edu/sites/g/files/omnuum9986/files/2025-10/canadian_mainstream_media_ownership_index_by_iqss_harvard_e_0.pdf"
      ],
      [
        "The Globe and Mail",
        L3("National English-language daily, owned by the Thomson family through its company Woodbridge.",
           "Quotidien national de langue anglaise, propriété de la famille Thomson par sa société Woodbridge.",
           "Diario nacional en lengua inglesa, propiedad de la familia Thomson a través de su sociedad Woodbridge."),
        "https://futureofmedia.hsites.harvard.edu/sites/g/files/omnuum9986/files/2025-10/canadian_mainstream_media_ownership_index_by_iqss_harvard_e_0.pdf"
      ],
      [
        "La Presse",
        L3("French-language daily from Montreal, run as a non-profit since 2018.",
           "Quotidien francophone de Montréal, géré comme un organisme sans but lucratif depuis 2018.",
           "Diario francófono de Montreal, gestionado como entidad sin ánimo de lucro desde 2018."),
        "https://futureofmedia.hsites.harvard.edu/sites/g/files/omnuum9986/files/2025-10/canadian_mainstream_media_ownership_index_by_iqss_harvard_e_0.pdf"
      ]
    ],
    vid: [
      [
        "CBC, At Issue",
        L3("Political panel hosted by Rosemary Barton, with a new episode every Friday; also a podcast (in English).",
           "Débat politique animé par Rosemary Barton, avec un nouvel épisode chaque vendredi ; existe en balado (en anglais).",
           "Tertulia política presentada por Rosemary Barton, con un episodio nuevo cada viernes; también en pódcast (en inglés)."),
        "https://podcasts.apple.com/us/podcast/at-issue/id1310502047"
      ],
      [
        "CPAC",
        L3("Parliamentary channel: sittings of the House and the Senate, Question Period, and the programme PrimeTime Politics.",
           "Chaîne parlementaire : séances de la Chambre et du Sénat, période des questions et émission PrimeTime Politics.",
           "Canal parlamentario: sesiones de la Cámara y del Senado, turno de preguntas y el programa PrimeTime Politics."),
        "https://www.cpac.ca/shows"
      ],
      [
        "CTV, Question Period",
        L3("Political interviews and debates, as video episodes and a podcast (in English).",
           "Entretiens et débats politiques, en vidéo et en balado (en anglais).",
           "Entrevistas y debates políticos, en vídeo y en pódcast (en inglés)."),
        "https://www.ctvnews.ca/qp/power-play-links-7.750174"
      ]
    ],
    own: [
      L3("Public: CBC/Radio-Canada, created by an Act of Parliament in 1936",
         "Public : CBC/Radio-Canada, créée par une loi du Parlement en 1936",
         "Pública: CBC/Radio-Canada, creada por una ley del Parlamento en 1936"),
      L3("Telecoms and television groups: Bell Media (CTV), Corus Entertainment (Global), Québecor (TVA, Le Journal de Montréal)",
         "Groupes de télécoms et de télévision : Bell Média (CTV), Corus Entertainment (Global), Québecor (TVA, Le Journal de Montréal)",
         "Grupos de telecomunicaciones y televisión: Bell Media (CTV), Corus Entertainment (Global), Québecor (TVA, Le Journal de Montréal)"),
      L3("Newspapers: Woodbridge (The Globe and Mail), Postmedia (National Post), NordStar (Toronto Star)",
         "Journaux : Woodbridge (The Globe and Mail), Postmedia (National Post), NordStar (Toronto Star)",
         "Periódicos: Woodbridge (The Globe and Mail), Postmedia (National Post), NordStar (Toronto Star)"),
      L3("Non-profit or trust: La Presse and Le Devoir",
         "Sans but lucratif ou fiducie : La Presse et Le Devoir",
         "Sin ánimo de lucro o fideicomiso: La Presse y Le Devoir")
    ],
    ownSrc: "https://futureofmedia.hsites.harvard.edu/sites/g/files/omnuum9986/files/2025-10/canadian_mainstream_media_ownership_index_by_iqss_harvard_e_0.pdf",
    facts: [
      [
        L3("Meta has blocked news on Facebook and Instagram in Canada in response to the Online News Act (2023), which asks large platforms to pay news outlets. Talks with the government on bringing news links back had resumed in 2026.",
           "Meta bloque les informations sur Facebook et Instagram au Canada en réponse à la Loi sur les nouvelles en ligne (2023), qui demande aux grandes plateformes de payer les médias. Les discussions avec le gouvernement sur le retour des liens avaient repris en 2026.",
           "Meta bloquea las noticias en Facebook e Instagram en Canadá en respuesta a la Ley de Noticias en Línea (2023), que pide a las grandes plataformas que paguen a los medios. Las conversaciones con el Gobierno para recuperar los enlaces se habían reanudado en 2026."),
        "https://reutersinstitute.politics.ox.ac.uk/digital-news-report/2026/canada"
      ],
      [
        L3("RSF 2026: Canada ranks 20th of 180 (78.76 points). At least 603 news outlets closed between 2008 and 2025, and RSF notes arrests of journalists covering protests on Indigenous land rights.",
           "RSF 2026 : le Canada est 20e sur 180 (78,76 points). Au moins 603 médias ont fermé entre 2008 et 2025, et RSF signale des arrestations de journalistes qui couvraient des manifestations sur les droits fonciers autochtones.",
           "RSF 2026: Canadá ocupa el puesto 20 de 180 (78,76 puntos). Al menos 603 medios cerraron entre 2008 y 2025, y RSF señala detenciones de periodistas que cubrían protestas por los derechos territoriales indígenas."),
        "https://rsf.org/en/country/canada"
      ],
      [
        L3("53% of Canadians got news from social media in the week before the 2026 survey, ahead of television (49%). YouTube is the first platform for news videos (35%).",
           "53 % des Canadiens se sont informés sur les réseaux sociaux la semaine avant l’enquête de 2026, devant la télévision (49 %). YouTube est la première plateforme pour les vidéos d’actualité (35 %).",
           "El 53 % de los canadienses se informó en las redes sociales la semana anterior a la encuesta de 2026, por delante de la televisión (49 %). YouTube es la primera plataforma para vídeos de noticias (35 %)."),
        "https://www.cem.ulaval.ca/publications/dnr-2026-canada-eng/"
      ],
      [
        L3("68% of Canadians worry about telling what is real from what is fake online (Centre d’études sur les médias, 2026).",
           "68 % des Canadiens s’inquiètent de distinguer le vrai du faux en ligne (Centre d’études sur les médias, 2026).",
           "Al 68 % de los canadienses le preocupa distinguir lo verdadero de lo falso en internet (Centre d'études sur les médias, 2026)."),
        "https://www.cem.ulaval.ca/wp-content/uploads/2026/06/dnrcanada2026e.pdf"
      ]
    ]
  },
  sources: [
    {
      t: "Elections Canada — Official Voting Results, 45th general election (2025), votes by party",
      u: "https://elections.ca/res/rep/off/ovrGE45/62/table8E.html"
    },
    {
      t: "Elections Canada — Official Voting Results 2025, ballots cast and turnout",
      u: "https://elections.ca/res/rep/off/ovrGE45/62/table3E.html"
    },
    {
      t: "House of Commons — Party standings",
      u: "https://www.ourcommons.ca/members/en/party-standings"
    },
    {
      t: "Canada Elections Act — fixed election date (s. 56.1)",
      u: "https://laws-lois.justice.gc.ca/eng/acts/E-2.01/page-6.html"
    },
    {
      t: "Parliament of Canada — How a bill becomes a law",
      u: "https://learn.parl.ca/understanding-comprendre/en/how-parliament-works/how-a-bill-becomes-a-law/"
    },
    {
      t: "Prime Minister of Canada — Mandate letter, 21 May 2025",
      u: "https://www.pm.gc.ca/en/mandate-letters/2025/05/21/mandate-letter"
    },
    {
      t: "Parliamentary Budget Officer — Assessment of Budget 2026",
      u: "https://distribution-a617274656661637473.pbo-dpb.ca/9c3593bb562f9f6c2104707d798decd86827c1056b3648f67dec5e3ae40f2a76"
    },
    {
      t: "Bank of Canada — Rate decision, 9 December 2026",
      u: "https://www.bankofcanada.ca/2026/12/fad-press-release-2026-12-09/"
    },
    {
      t: "Statistics Canada — Population estimates, 1 July 2026",
      u: "https://www150.statcan.gc.ca/n1/daily-quotidien/260923/dq260923a-eng.htm"
    },
    {
      t: "Université Laval — Carney Polimeter, 27 April 2026",
      u: "https://pressroom.ulaval.ca/2026/04/27/carney-polimeter-tracking-440-liberal-election-promises-279494da-ac98-4aa1-90f7-ad32eee8c8e5"
    },
    {
      t: "Reuters Institute — Digital News Report 2026: Canada",
      u: "https://reutersinstitute.politics.ox.ac.uk/digital-news-report/2026/canada"
    },
    {
      t: "RSF — Canada, 2026 Index",
      u: "https://rsf.org/en/country/canada"
    }
  ]
});
})();
