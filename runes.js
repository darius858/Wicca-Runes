const RUNES = [
  {
    name: "Fehu", symbol: "ᚠ", letter: "F",
    meaning: "Rijkdom & Overvloed",
    message: "Fehu draagt de energie van materiële en spirituele rijkdom. Ze nodigt je uit om dankbaar te zijn voor wat je hebt en open te staan voor nieuwe overvloed die op weg is naar jou.",
    description: "Fehu is de eerste rune van de Oudere Futhark en draagt de oerenergie van bewegende rijkdom. In de oude Germaanse wereld stond vee gelijk aan welvaart — niet bezit dat je vergaart, maar levende overvloed die stroomt en groeit. Fehu herinnert ons dat echte rijkdom nooit stilstaat. Ze vraagt je om dankbaar te zijn voor wat je hebt, en tegelijkertijd open te staan voor wat zich nog aandient. Ze is ook een waarschuwing: houd wat je hebt in beweging, want vastgehouden rijkdom verliest haar kracht. Of het nu gaat om geld, energie, liefde of creativiteit — laat het stromen.",
    paths: [[[0,0.85],[0,-0.85]], [[0,0.1],[0.55,-0.2]], [[0,-0.2],[0.55,-0.5]]]
  },
  {
    name: "Uruz", symbol: "ᚢ", letter: "U",
    meaning: "Kracht & Vitaliteit",
    message: "Uruz is de oerkracht van de wilde os. Ze roept jouw innerlijke kracht op — fysiek, emotioneel en spiritueel. Nu is het tijd om je eigen kracht te vertrouwen.",
    description: "Uruz is de rune van de wilde oeros, het uitgestorven oerwild dat kracht en vrijheid belichaamde. Ze spreekt van een rauwe, ongetemde vitaliteit die diep in elk mens aanwezig is. Uruz roept je op om contact te maken met die oerkracht — niet de gepolijste kracht van controle, maar de bruisende energie van het leven zelf. Ze is de rune van fysieke gezondheid, doorzettingsvermogen en moed om te zijn wie je werkelijk bent. Uruz verschijnt wanneer je je kracht terug moet claimen na een periode van twijfel of uitputting.",
    paths: [[[0,0.85],[0,-0.85]], [[0,0.85],[0.6,0.2]], [[0.6,0.2],[0.6,-0.85]]]
  },
  {
    name: "Thurisaz", symbol: "ᚦ", letter: "TH",
    meaning: "Bescherming & Grens",
    message: "Thurisaz is de doorn die beschermt. Ze helpt je duidelijke grenzen te stellen en jezelf te verdedigen tegen wat jou schaadt. Een krachtige beschermrune.",
    description: "Thurisaz is de rune van de doorn en de reus — een krachtige beschermer die niet te onderschatten is. Ze staat voor de grenzen die noodzakelijk zijn om te kunnen groeien, de weerstand die jou sterker maakt. Thurisaz is geen agressieve rune, maar wel een resolute: ze duldt geen inbreuk op wat heilig is. Ze verschijnt wanneer je een keuze moet maken die moed vraagt, wanneer je een grens moet trekken die lang te vaag was. Ze is ook de rune van de drempel — voor je iets nieuws begint, vraagt Thurisaz: ben je er klaar voor?",
    paths: [[[0,0.85],[0,-0.85]], [[0,0],[0.6,0.3],[0,-0.3]]]
  },
  {
    name: "Ansuz", symbol: "ᚨ", letter: "A",
    meaning: "Communicatie & Wijsheid",
    message: "Ansuz is de rune van Odin en de kracht van het woord. Ze opent kanalen voor goddelijke inspiratie, duidelijke communicatie en spiritueel inzicht.",
    description: "Ansuz is de rune van Odin, de god van wijsheid, taal en magie. Ze staat voor het goddelijke woord — niet zomaar communicatie, maar taal als scheppende kracht. Ansuz opent kanalen: tussen jou en je hogere zelf, tussen jou en de onzichtbare wereld, tussen jou en de mensen om je heen. Ze verschijnt wanneer er een belangrijke boodschap op weg is — misschien via een droom, een gesprek of een plotselinge ingeving. Ze vraagt je om te luisteren met meer dan je oren. Ansuz herinnert je ook aan de kracht van jouw eigen woorden: wat jij uitspreekt, heeft gewicht.",
    paths: [[[0,0.85],[0,-0.85]], [[-0.5,-0.1],[0.5,-0.5]], [[-0.5,-0.5],[0.5,-0.1]]]
  },
  {
    name: "Raidho", symbol: "ᚱ", letter: "R",
    meaning: "Reis & Ritme",
    message: "Raidho begeleidt elke reis — zowel fysiek als innerlijk. Vertrouw op het ritme van het leven en weet dat je op het juiste pad bent.",
    description: "Raidho is de rune van de reis en het wiel — de beweging die hoort bij het leven. Ze staat niet alleen voor fysiek reizen, maar voor elke vorm van voorwaartse beweging: een project dat vordert, een inzicht dat groeit, een relatie die zich verdiept. Raidho vraagt je om in het ritme te stappen dat het leven aanreikt. Niet forceren, niet remmen — maar bewegen in de maat van wat is. Ze herinnert je eraan dat elke reis zijn eigen tempo heeft, en dat vertrouwen in het pad net zo belangrijk is als weten waar je naartoe gaat.",
    paths: [[[0,0.85],[0,-0.85]], [[0,-0.85],[0.55,-0.4],[0,0]], [[0,0],[0.55,0.5]]]
  },
  {
    name: "Kenaz", symbol: "ᚲ", letter: "K",
    meaning: "Verlichting & Creativiteit",
    message: "Kenaz is de fakkel die de duisternis verlicht. Ze ontvlamt jouw creativiteit en brengt helderheid in onduidelijke situaties. Laat je innerlijk vuur branden.",
    description: "Kenaz is de fakkel die brandt in de duisternis — de rune van kennis, vuur en creatieve verlichting. In de oude wereld was vuur kostbaar: het gaf warmte, licht en de mogelijkheid om te smeden en te scheppen. Kenaz draagt diezelfde energie: ze ontvlamt wat sluimert, verlicht wat verborgen was en geeft je de helderheid om te creëren. Ze verschijnt wanneer je een nieuw idee voelt opkomen, wanneer je klaar bent om iets te maken of te leren. Kenaz vraagt je om je innerlijk vuur serieus te nemen en het te voeden — want het heeft een doel.",
    paths: [[[0,0.85],[0,-0.85]], [[0,-0.85],[0.6,-0.4]]]
  },
  {
    name: "Gebo", symbol: "ᚷ", letter: "G",
    meaning: "Gave & Verbinding",
    message: "Gebo is het heilige geschenk en de verbinding tussen mensen. Ze spreekt van evenwichtige relaties, wederkerigheid en de spirituele wet van geven en ontvangen.",
    description: "Gebo is de rune van het geschenk en de heilige uitwisseling. Ze heeft de vorm van een kruis — twee lijnen die elkaar ontmoeten in perfect evenwicht. Gebo spreekt van relaties waarin geven en ontvangen gelijkwaardig zijn, van verbindingen die zijn gebaseerd op vrijheid en respect. Ze is ook de rune van het offer: soms is een geschenk iets wat je loslaat zodat iets groters kan ontstaan. Gebo herinnert ons aan de spirituele wet van wederkerigheid — wat je geeft, keert terug in een andere vorm. Geef bewust, ontvang met gratie.",
    paths: [[[-0.55,-0.6],[0.55,0.6]], [[-0.55,0.6],[0.55,-0.6]]]
  },
  {
    name: "Wunjo", symbol: "ᚹ", letter: "W",
    meaning: "Vreugde & Harmonie",
    message: "Wunjo brengt vreugde, geluk en harmonie. Ze kondigt aan dat een periode van moeite ten einde loopt en ruimte maakt voor echte vervulling en geluk.",
    description: "Wunjo is de rune van vreugde, harmonie en vervulling. Ze staat voor het moment waarop alles op zijn plek valt — niet de wilde euforie van een hoogtepunt, maar de diepe tevredenheid van een leven dat klopt. Wunjo verschijnt wanneer je een periode van inspanning of verdriet achter je laat, en ruimte maakt voor wat werkelijk fijn is. Ze herinnert je eraan dat vreugde geen toeval is, maar een keuze — de keuze om aanwezig te zijn bij wat goed is. Wunjo is ook de rune van gemeenschap: echte vreugde wordt groter als je haar deelt.",
    paths: [[[0,0.85],[0,-0.85]], [[0,-0.85],[0.6,-0.5],[0,-0.1]]]
  },
  {
    name: "Hagalaz", symbol: "ᚺ", letter: "H",
    meaning: "Transformatie & Loslaten",
    message: "Hagalaz is de hagelstorm die alles schoonspoelt. Hoewel ze storend kan voelen, maakt ze ruimte voor nieuwe groei. Vertrouw op het transformatieproces.",
    description: "Hagalaz is de rune van de hagelstorm — een kracht die van buitenaf komt en alles op zijn kop zet. Ze staat voor onverwachte verandering, verstoring en de chaos die voorafgaat aan een nieuwe orde. Hagalaz is geen gemakkelijke rune, maar wel een eerlijke: ze maakt duidelijk wat niet langer houdbaar is en ruimt op wat te lang is blijven liggen. In de Noordse mythologie is hagel ook een zaadje — bevroren water dat smelt en de aarde voedt. Hagalaz belooft dat na de storm de bodem vruchtbaarder is dan ooit. Vertrouw het proces, ook als het pijn doet.",
    paths: [[[0,0.85],[0,-0.85]], [[0.6,0.85],[0.6,-0.85]], [[0,0],[0.6,0]]]
  },
  {
    name: "Nauthiz", symbol: "ᚾ", letter: "N",
    meaning: "Noodzaak & Geduld",
    message: "Nauthiz leert ons geduld en doorzettingsvermogen in tijden van tegenspoed. Wat nu moeilijk voelt, smeedt jou sterker. Blijf trouw aan je pad.",
    description: "Nauthiz is de rune van noodzaak, weerstand en het vuur dat ontstaat door wrijving. Ze staat voor de beperkingen die ons dwingen om creatief en veerkrachtig te zijn. In de oude wereld werd vuur gemaakt door twee stukken hout tegen elkaar te wrijven — Nauthiz is dat vuur. Ze verschijnt in tijden van schaarste, frustratie of tegenwerking, en vraagt je om niet weg te lopen maar door te zetten. Ze leert geduld als deugd. Nauthiz herinnert ons eraan dat de moeilijkste periodes ook de meest vormende zijn — wat jou kneedt, maakt jou sterker.",
    paths: [[[0,0.85],[0,-0.85]], [[0.6,0.85],[0.6,-0.85]], [[-0.1,0.2],[0.7,-0.2]]]
  },
  {
    name: "Isa", symbol: "ᛁ", letter: "I",
    meaning: "Stilte & Bezinning",
    message: "Isa is het ijs — stil, helder en onbeweeglijk. Ze nodigt je uit om even te stoppen, naar binnen te keren en te wachten op het juiste moment voor actie.",
    description: "Isa is de rune van het ijs — stil, transparant en onbeweeglijk. Ze staat voor stilstand, bezinning en de kracht van het wachten. In een cultuur die actie beloont, is Isa een radicale uitnodiging: stop. Keer naar binnen. Laat de wereld even zijn. Isa verschijnt wanneer vooruitgang tijdelijk geblokkeerd is — niet als straf, maar als uitnodiging tot verdieping. Onder het ijs stroomt het water nog altijd. Isa vraagt je om te vertrouwen op wat zich in de stilte ontwikkelt, onzichtbaar maar levend. De tijd van actie komt — maar nu is het tijd van zijn.",
    paths: [[[0,0.85],[0,-0.85]]]
  },
  {
    name: "Jera", symbol: "ᛃ", letter: "J",
    meaning: "Oogst & Cyclus",
    message: "Jera herinnert ons aan de cyclussen van het leven en de beloning van geduldig werk. Wat je gezaaid hebt, zul je oogsten. De juiste tijd nadert.",
    description: "Jera is de rune van het jaar en de oogst — het cyclische ritme van zaaien, groeien en oogsten. Ze staat voor de natuurwet dat alles zijn tijd nodig heeft, en dat geduldig werken uiteindelijk zijn vruchten afwerpt. Jera verschijnt wanneer je moe bent van wachten, maar de oogst toch nabij is. Ze herinnert je eraan dat het leven niet lineair is maar cyclisch: wat nu eindigt, begint ergens anders opnieuw. Jera is ook de rune van karma in zijn meest neutrale vorm — niet als oordeel, maar als echoprincipe. Wat je zaait, oogst je. Altijd.",
    paths: [[[0.3,-0.85],[0.3,0],[-0.3,0],[-0.3,0.85]], [[0.3,-0.3],[-0.3,-0.3]]]
  },
  {
    name: "Eihwaz", symbol: "ᛇ", letter: "EI",
    meaning: "Duurzaamheid & Verbinding",
    message: "Eihwaz is de taxusboom die leven en dood verbindt. Ze geeft kracht in moeilijke tijden en herinnert ons aan de continuïteit van de ziel doorheen alle levens.",
    description: "Eihwaz is de rune van de taxusboom — de boom die eeuwen oud wordt, giftig is én geneeskrachtig, en in oude culturen op begraafplaatsen stond als symbool van dood én wedergeboorte. Eihwaz staat voor de as die leven en dood verbindt, voor de kracht die voortkomt uit het aanvaarden van eindigheid. Ze is de rune van duurzaamheid: wat op een diep fundament is gebouwd, houdt stand. Ze verschijnt wanneer je geconfronteerd wordt met verlies of overgang, en vraagt je om niet weg te kijken — want juist in het doorstaan van moeilijkheid groeit de diepste wijsheid.",
    paths: [[[0,0.85],[0,-0.85]], [[0,0.3],[-0.4,0]], [[0,-0.3],[0.4,-0.6]]]
  },
  {
    name: "Perthro", symbol: "ᛈ", letter: "P",
    meaning: "Mysterie & Lot",
    message: "Perthro is de dobbelbeker van het lot. Ze spreekt van verborgen krachten, synchroniciteit en de magie van het onverwachte. Vertrouw op het mysterie.",
    description: "Perthro is een van de meest mysterieuze runes van de Futhark. Haar vorm doet denken aan een dobbelbeker of een ketel — beide symbolen van het lot en het verborgen. Ze staat voor synchroniciteit, toeval dat geen toeval is, en de verborgen krachten die ons leven vormgeven. Perthro nodigt je uit om te spelen met het onbekende, om los te laten wat je denkt te weten en open te staan voor het onverwachte. Ze is ook de rune van het onderbewuste: wat zich in de diepte bevindt, vraagt om aandacht. Vertrouw op het mysterie — het weet meer dan jij.",
    paths: [[[0,0.6],[0,-0.6]], [[0,-0.6],[0.6,-0.3],[0.6,0.3],[0,0.6]]]
  },
  {
    name: "Algiz", symbol: "ᛉ", letter: "Z",
    meaning: "Bescherming & Verbinding",
    message: "Algiz is de eland die de hemel raakt. Ze is een krachtige beschermrune die jou verbindt met hogere krachten en goddelijke bescherming biedt op jouw pad.",
    description: "Algiz is de rune van de eland en de beschermende hand — een van de krachtigste beschermrunen uit de Futhark. Haar vorm lijkt op een hand met gespreide vingers, of op een vogelspoor dat naar de hemel wijst. Ze staat voor verbinding met hogere krachten, intuïtieve bescherming en de veiligheid die voortkomt uit spirituele bewustwording. Algiz verschijnt wanneer je bescherming nodig hebt of wanneer je een grens nadert die bewaking vereist. Ze herinnert je eraan dat je niet alleen bent op je pad — er zijn krachten, zowel binnen als buiten je, die over je waken.",
    paths: [[[0,0.85],[0,-0.85]], [[0,-0.2],[-0.5,0.4]], [[0,-0.2],[0.5,0.4]]]
  },
  {
    name: "Sowilo", symbol: "ᛊ", letter: "S",
    meaning: "Zon & Succes",
    message: "Sowilo is de overwinnende zon. Ze brengt heldere energie, succes en de kracht om obstakels te overwinnen. Jouw licht is sterker dan de duisternis.",
    description: "Sowilo is de rune van de zon — overwinnend, helderend en onuitputtelijk. Ze staat voor succes, vitaliteit en de kracht die voortkomt uit het volledig aanvaarden van wie je bent. In de Noordse mythologie reed de zon over de hemel in een strijdwagen, altijd in beweging, altijd zegevierend. Sowilo verschijnt wanneer je klaar bent om je licht te laten schijnen, wanneer obstakels worden overwonnen en helderheid terugkeert. Ze herinnert je eraan dat jouw licht een functie heeft in de wereld — verstop het niet. Jouw kracht is groter dan je denkt.",
    paths: [[[0.4,0.85],[-0.4,0],[0.4,0],[-0.4,-0.85]]]
  },
  {
    name: "Tiwaz", symbol: "ᛏ", letter: "T",
    meaning: "Moed & Rechtvaardigheid",
    message: "Tiwaz is de rune van de krijger-god Tyr. Ze geeft moed, eerlijkheid en rechtvaardigheid. Doe wat juist is, ook als het offers vraagt.",
    description: "Tiwaz is de rune van Tyr, de eenhandige god van rechtvaardigheid en eer. Volgens de mythe offerde Tyr zijn hand om de wolf Fenrir te binden en de wereld te beschermen — een daad van moed en zelfopoffering voor het grotere goed. Tiwaz staat voor integriteit, eerlijkheid en de bereidheid om te doen wat juist is, ook als dat offers vraagt. Ze verschijnt wanneer je voor een moeilijke keuze staat die moed vraagt, of wanneer je gevraagd wordt om rechtvaardig te handelen ten koste van je eigen comfort. Tiwaz beloont eerlijkheid altijd op de lange termijn.",
    paths: [[[0,0.85],[0,-0.85]], [[-0.55,-0.2],[0.55,-0.2]]]
  },
  {
    name: "Berkana", symbol: "ᛒ", letter: "B",
    meaning: "Geboorte & Groei",
    message: "Berkana is de berk — symbool van nieuwe beginnen en moederlijke zorg. Ze kondigt geboorte aan: van ideeën, projecten of nieuwe levensfasen. Koester wat groeit.",
    description: "Berkana is de rune van de berk — de eerste boom die na de winter uitbot, symbool van nieuwe beginnen, zachtheid en moederlijke zorg. Ze staat voor geboorte in de breedste zin: nieuwe ideeën, nieuwe levensfasen, nieuwe relaties. Berkana draagt een koesterende energie — ze vraagt je om wat groeit te beschermen en te voeden met geduld. Ze is ook de rune van genezing: na een periode van verwonding of verlies kondigt Berkana aan dat herstel mogelijk is. Ze herinnert ons eraan dat elk einde een nieuwe kiem in zich draagt.",
    paths: [[[0,0.85],[0,-0.85]], [[0,0.05],[0.55,-0.15],[0,-0.3]], [[0,-0.3],[0.55,-0.6],[0,-0.85]]]
  },
  {
    name: "Ehwaz", symbol: "ᛖ", letter: "E",
    meaning: "Partnerschap & Beweging",
    message: "Ehwaz is het paard — symbool van harmonieuze samenwerking en voorwaartse beweging. Vertrouw op jouw partner, of dat nu een persoon, project of je eigen lichaam is.",
    description: "Ehwaz is de rune van het paard — het dier dat door de eeuwen heen naast de mens liep, hem droeg en hem verder bracht. Ze staat voor harmonieuze samenwerking, wederzijds vertrouwen en de voorwaartse beweging die ontstaat wanneer twee krachten goed op elkaar zijn afgestemd. Ehwaz verschijnt wanneer een partnerschap — met een persoon, een project of je eigen lichaam — vraagt om aandacht en afstemming. Ze herinnert je eraan dat je verder komt samen dan alleen. Goede samenwerking vraagt vertrouwen, ritme en de bereidheid om je aan de ander aan te passen.",
    paths: [[[0,0.85],[0,-0.85]], [[0.6,0.85],[0.6,-0.85]], [[0,0],[0.6,0]]]
  },
  {
    name: "Mannaz", symbol: "ᛗ", letter: "M",
    meaning: "Mens & Gemeenschap",
    message: "Mannaz verbindt ons met onze medemens en herinnert ons aan onze gedeelde menselijkheid. Zoek verbinding, wees eerlijk en erken de spiegel die anderen voor jou zijn.",
    description: "Mannaz is de rune van de mens — niet als individu, maar als wezen in relatie. Ze staat voor gemeenschap, gedeelde menselijkheid en de spiegel die anderen voor ons zijn. Mannaz herinnert ons eraan dat we onszelf het beste leren kennen via onze relaties: wat ons irriteert in anderen, leeft ook in ons. Ze verschijnt wanneer samenwerking of eerlijkheid in relaties centraal staat, en vraagt je om open te staan voor de ander als gids. Ze is ook de rune van zelfkennis: wie ben jij, los van alle rollen die je speelt?",
    paths: [[[0,0.85],[0,-0.85]], [[0.6,0.85],[0.6,-0.85]], [[0,-0.2],[0.3,0],[0.6,-0.2]]]
  },
  {
    name: "Laguz", symbol: "ᛚ", letter: "L",
    meaning: "Water & Intuïtie",
    message: "Laguz is het water dat altijd zijn weg vindt. Ze versterkt intuïtie, dromen en emotionele diepte. Vertrouw op je gevoel — het weet meer dan je denkt.",
    description: "Laguz is de rune van water — diep, vloeibaar en altijd zijn weg vindend. Ze staat voor intuïtie, dromen, het onderbewuste en de emotionele dimensie van het leven. Water past zich aan zijn omgeving aan zonder zichzelf te verliezen — dat is de les van Laguz. Ze verschijnt wanneer je intuïtie sterker spreekt dan je verstand, wanneer dromen betekenisvoller worden of wanneer emoties verwerking vragen. Laguz vraagt je om te vertrouwen op wat je voelt, ook al kun je het niet rationeel onderbouwen. De diepste wijsheid is niet altijd zichtbaar — ze stroomt.",
    paths: [[[0,0.85],[0,-0.85]], [[0,0.85],[0.6,0.2]]]
  },
  {
    name: "Ingwaz", symbol: "ᛜ", letter: "NG",
    meaning: "Potentieel & Rust",
    message: "Ingwaz is het zaadje dat wacht om te ontkiemen. Ze spreekt van innerlijke rijping, de kracht van pauze en het potentieel dat in stilte groeit.",
    description: "Ingwaz is de rune van de god Ing — een vruchtbaarheidsgod die in stilte werkt, die zaait en wacht. Haar gesloten, diamantvormige vorm symboliseert het zaad: alles is aanwezig, maar nog niet zichtbaar. Ze staat voor innerlijke rijping, de kracht van pauze en het potentieel dat in stilte groeit. Ingwaz verschijnt wanneer je klaar bent voor een nieuwe fase, maar de timing nog niet klopt. Ze vraagt je om niet te forceren — alles wat in je rijpt, heeft zijn eigen ontkiemingstijd. Vertrouw op het proces. Wat klaar is, verschijnt vanzelf.",
    paths: [[[-0.5,0],[0,-0.65],[0.5,0],[0,0.65],[-0.5,0]]]
  },
  {
    name: "Dagaz", symbol: "ᛞ", letter: "D",
    meaning: "Dageraad & Doorbraak",
    message: "Dagaz is de dageraad na de nacht. Ze kondigt een doorbraak aan — een moment van helder inzicht of een nieuw begin dat alles verandert. De transformatie is nabij.",
    description: "Dagaz is de rune van de dageraad — het magische moment waarop nacht en dag elkaar ontmoeten en alles transformeert. Ze staat voor doorbraak, bewustwording en het nieuwe begin dat voortkomt uit een voltooide cyclus. Dagaz heeft een unieke energie: ze is zowel het einde als het begin, de sluier tussen twee werelden. Ze verschijnt wanneer een grote verandering nabij is — een moment van helder inzicht dat alles anders maakt. Dagaz vraagt je om aanwezig te zijn op de drempel, want de transformatie die ze aankondigt is niet te stoppen — alleen te omarmen.",
    paths: [[[-0.6,0.6],[0.6,0.6],[0.6,-0.6],[-0.6,-0.6],[-0.6,0.6]], [[-0.6,0.6],[0.6,-0.6]], [[-0.6,-0.6],[0.6,0.6]]]
  },
  {
    name: "Othala", symbol: "ᛟ", letter: "O",
    meaning: "Erfgoed & Thuis",
    message: "Othala is de rune van thuis, stam en erfgoed. Ze verbindt je met je roots en de wijsheid van je voorouders. Wat is jouw ware thuis, jouw ware aard?",
    description: "Othala is de rune van thuis, erfgoed en stam — de diepe verbinding met de plek en de mensen waaruit je voortkomt. Ze staat voor de wijsheid van de voorouders, de patronen die door generaties worden doorgegeven en de vraag: wat is jouw ware aard? Othala verschijnt wanneer je roots aandacht vragen — om te eren, te onderzoeken of los te laten. Ze herinnert je eraan dat je niet alleen een individu bent, maar ook een schakel in een lange keten. Wat heb je meegekregen dat je wil bewaren? En wat mag je nu eindelijk loslaten?",
    paths: [[[0,-0.85],[0.5,0],[0,0.85],[-0.5,0],[0,-0.85]], [[0.5,0],[0.5,-0.55]], [[-0.5,0],[-0.5,-0.55]]]
  }
];
