// Daten für «Tagesablauf üben» (reflexive Verben, Uhrzeit, Häufigkeit)
window.TRAINER = {
 "id": "rutina",
 "title": "Tagesablauf üben",
 "intro": "Completa los huecos con la forma correcta en español: verbo, hora o expresión de orden.",
 "introDe": "Ergänze die Lücken mit der richtigen spanischen Form: Verb, Uhrzeit oder Angabe zur Reihenfolge.",
 "keys": "áéíóúñü¿¡",
 "modes": [
  {
   "id": "mix",
   "label": "Mix (20 zufällige)",
   "pick": 20
  },
  {
   "id": "refl",
   "label": "Reflexive Verben",
   "pick": 0,
   "groups": [
    "reflexivo"
   ]
  },
  {
   "id": "hora",
   "label": "Uhrzeit",
   "pick": 0,
   "groups": [
    "hora"
   ]
  },
  {
   "id": "frec",
   "label": "Häufigkeit und Reihenfolge",
   "pick": 0,
   "groups": [
    "frecuencia"
   ]
  },
  {
   "id": "all",
   "label": "Alle",
   "pick": 0
  }
 ],
 "rules": {
  "refl": "<b>Reflexivpronomen:</b> Das Reflexivpronomen steht vor dem konjugierten Verb: me, te, se, nos, os, se. Beispiel: Yo me ducho.",
  "refl_stamm": "<b>Stammwechsel:</b> Bei manchen reflexiven Verben wechselt der Stammvokal; irse hat besondere Formen. Beispiele: me acuesto, me despierto, me visto, me voy.",
  "hora_es": "<b>Uhrzeit:</b> Für ein Uhr sagt man es la una, für alle anderen Uhrzeiten son las … Beispiel: Son las cuatro.",
  "hora_min": "<b>Minuten:</b> Viertel nach heisst y cuarto, halb y media und Viertel vor menos cuarto; Minuten sagt man mit y oder menos, volle Stunden mit en punto. Beispiel: Son las dos y media.",
  "a_las": "<b>Uhrzeit mit a:</b> Auf ¿A qué hora...? antwortet man mit a la una oder a las ocho; ergänze bei Bedarf de la mañana, de la tarde oder de la noche. Beispiel: Salgo a las ocho de la mañana.",
  "frec": "<b>Häufigkeit und Reihenfolge:</b> Häufig sind siempre, casi siempre, a menudo, a veces, nunca, todos los días und una vez a la semana; Abläufe ordnen primero, después, luego und al final. Beispiel: Primero desayuno y después me ducho."
 },
 "pools": {
   "reflexivo": [
     [
       "Reflexivpronomen",
       [
         "me",
         "te",
         "se",
         "nos",
         "os",
         "se"
       ]
     ]
   ],
   "hora": null,
   "frecuencia": [
     [
       "Häufigkeit",
       [
         "siempre",
         "casi siempre",
         "a menudo",
         "a veces",
         "nunca",
         "todos los días",
         "una vez a la semana",
         "dos veces al día",
         "primero",
         "después",
         "luego",
         "al final"
       ]
     ]
   ]
 },
 "items": [
  {
   "q": "(levantarse) Yo ___ a las siete.",
   "a": [
    [
     "me levanto"
    ]
   ],
   "de": "Ich stehe um sieben Uhr auf.",
   "group": "reflexivo",
   "tag": "regelmässig",
   "hint": "Setze das passende Reflexivpronomen vor die yo-Form.",
   "rule": "refl"
  },
  {
   "q": "(levantarse) ¿A qué hora ___ tú entre semana?",
   "a": [
    [
     "te levantas"
    ]
   ],
   "de": "Um wie viel Uhr stehst du unter der Woche auf?",
   "group": "reflexivo",
   "tag": "Frage",
   "hint": "Das Subjekt ist tú; das Pronomen steht vor dem Verb.",
   "rule": "refl"
  },
  {
   "q": "(levantarse) Vosotros ___ temprano los sábados.",
   "a": [
    [
     "os levantáis"
    ]
   ],
   "de": "Ihr steht samstags früh auf.",
   "group": "reflexivo",
   "tag": "vosotros",
   "hint": "Bei vosotros steht das passende Reflexivpronomen vor der Verbform.",
   "rule": "refl"
  },
  {
   "q": "(levantarse) Nosotros ___ a las ocho.",
   "a": [
    [
     "nos levantamos"
    ]
   ],
   "de": "Wir stehen um acht Uhr auf.",
   "group": "reflexivo",
   "tag": "nosotros",
   "hint": "Die Verbform gehört zu nosotros.",
   "rule": "refl"
  },
  {
   "q": "(ducharse) Mi hermana ___ después de correr.",
   "a": [
    [
     "se ducha"
    ]
   ],
   "de": "Meine Schwester duscht nach dem Laufen.",
   "group": "reflexivo",
   "tag": "regelmässig",
   "hint": "Das Subjekt ist eine einzelne Person in der dritten Person.",
   "rule": "refl"
  },
  {
   "q": "(ducharse) Ustedes ___ por la mañana.",
   "a": [
    [
     "se duchan"
    ]
   ],
   "de": "Sie duschen am Morgen.",
   "group": "reflexivo",
   "tag": "ustedes",
   "hint": "Ustedes verwendet die Verbform der dritten Person Mehrzahl.",
   "rule": "refl"
  },
  {
   "q": "(lavarse los dientes) Yo ___ después del desayuno.",
   "a": [
    [
     "me lavo los dientes"
    ]
   ],
   "de": "Ich putze mir nach dem Frühstück die Zähne.",
   "group": "reflexivo",
   "tag": "Körperpflege",
   "hint": "Das Reflexivpronomen passt zu yo; die Zähne stehen mit Artikel.",
   "rule": "refl"
  },
  {
   "q": "(lavarse los dientes) Vosotros ___ antes de acostaros.",
   "a": [
    [
     "os laváis los dientes"
    ]
   ],
   "de": "Ihr putzt euch vor dem Schlafengehen die Zähne.",
   "group": "reflexivo",
   "tag": "vosotros",
   "hint": "Achte auf das Reflexivpronomen und die vosotros-Endung.",
   "rule": "refl"
  },
  {
   "q": "(peinarse) Ana ___ antes de salir.",
   "a": [
    [
     "se peina"
    ]
   ],
   "de": "Ana kämmt sich, bevor sie ausgeht.",
   "group": "reflexivo",
   "tag": "regelmässig",
   "hint": "Ana ist eine einzelne Person; das Pronomen steht vor dem Verb.",
   "rule": "refl"
  },
  {
   "q": "(peinarse) Nosotros ___ delante del espejo.",
   "a": [
    [
     "nos peinamos"
    ]
   ],
   "de": "Wir kämmen uns vor dem Spiegel.",
   "group": "reflexivo",
   "tag": "nosotros",
   "hint": "Verwende das Reflexivpronomen für nosotros.",
   "rule": "refl"
  },
  {
   "q": "(afeitarse) Mi padre ___ todos los días.",
   "a": [
    [
     "se afeita"
    ]
   ],
   "de": "Mein Vater rasiert sich jeden Tag.",
   "group": "reflexivo",
   "tag": "regelmässig",
   "hint": "Das Subjekt ist eine einzelne Person in der dritten Person.",
   "rule": "refl"
  },
  {
   "q": "(afeitarse) ¿Por qué no ___ tú hoy?",
   "a": [
    [
     "te afeitas"
    ]
   ],
   "de": "Warum rasierst du dich heute nicht?",
   "group": "reflexivo",
   "tag": "Verneinung",
   "hint": "Die Frage richtet sich an tú; das nicht steht bereits im Satz.",
   "rule": "refl"
  },
  {
   "q": "(maquillarse) Laura ___ para la fiesta.",
   "a": [
    [
     "se maquilla"
    ]
   ],
   "de": "Laura schminkt sich für das Fest.",
   "group": "reflexivo",
   "tag": "regelmässig",
   "hint": "Das Subjekt ist Laura; das Pronomen steht direkt vor dem Verb.",
   "rule": "refl"
  },
  {
   "q": "(maquillarse) Vosotros no ___ para ir al colegio.",
   "a": [
    [
     "os maquilláis"
    ]
   ],
   "de": "Ihr schminkt euch nicht, um zur Schule zu gehen.",
   "group": "reflexivo",
   "tag": "vosotros",
   "hint": "Verwende die vosotros-Form; no steht vor dem Reflexivpronomen.",
   "rule": "refl"
  },
  {
   "q": "(llamarse) ¿Cómo ___ usted?",
   "a": [
    [
     "se llama"
    ]
   ],
   "de": "Wie heissen Sie?",
   "group": "reflexivo",
   "tag": "Höflichkeitsform",
   "hint": "Usted verwendet die Verbform der dritten Person Singular.",
   "rule": "refl"
  },
  {
   "q": "(llamarse) Mis hermanos ___ Pablo y Luis.",
   "a": [
    [
     "se llaman"
    ]
   ],
   "de": "Meine Brüder heissen Pablo und Luis.",
   "group": "reflexivo",
   "tag": "Mehrzahl",
   "hint": "Das Subjekt ist Mehrzahl; das Reflexivpronomen steht vor dem Verb.",
   "rule": "refl"
  },
  {
   "q": "(quedarse) Yo ___ en casa cuando llueve.",
   "a": [
    [
     "me quedo"
    ]
   ],
   "de": "Ich bleibe zu Hause, wenn es regnet.",
   "group": "reflexivo",
   "tag": "regelmässig",
   "hint": "Die Verbform gehört zu yo.",
   "rule": "refl"
  },
  {
   "q": "(quedarse) Ellos ___ en la biblioteca.",
   "a": [
    [
     "se quedan"
    ]
   ],
   "de": "Sie bleiben in der Bibliothek.",
   "group": "reflexivo",
   "tag": "Mehrzahl",
   "hint": "Das Subjekt ellos verlangt die Verbform der dritten Person Mehrzahl.",
   "rule": "refl"
  },
  {
   "q": "(acostarse) ¿A qué hora ___ tú normalmente?",
   "a": [
    [
     "te acuestas"
    ]
   ],
   "de": "Um wie viel Uhr gehst du normalerweise ins Bett?",
   "group": "reflexivo",
   "tag": "o → ue",
   "hint": "In der betonten Silbe wechselt der Stammvokal.",
   "rule": "refl_stamm"
  },
  {
   "q": "(acostarse) Vosotros ___ tarde los viernes.",
   "a": [
    [
     "os acostáis"
    ]
   ],
   "de": "Ihr geht freitags spät ins Bett.",
   "group": "reflexivo",
   "tag": "vosotros",
   "hint": "Die vosotros-Form behält den Stammvokal o.",
   "rule": "refl_stamm"
  },
  {
   "q": "(despertarse) Yo ___ con el despertador.",
   "a": [
    [
     "me despierto"
    ]
   ],
   "de": "Ich wache mit dem Wecker auf.",
   "group": "reflexivo",
   "tag": "e → ie",
   "hint": "Achte auf den Stammwechsel in der betonten Silbe.",
   "rule": "refl_stamm"
  },
  {
   "q": "(despertarse) Los niños ___ a las siete.",
   "a": [
    [
     "se despiertan"
    ]
   ],
   "de": "Die Kinder wachen um sieben Uhr auf.",
   "group": "reflexivo",
   "tag": "e → ie",
   "hint": "Das Subjekt ist Mehrzahl; der Stammvokal wechselt.",
   "rule": "refl_stamm"
  },
  {
   "q": "(vestirse) Yo ___ rápidamente.",
   "a": [
    [
     "me visto"
    ]
   ],
   "de": "Ich ziehe mich schnell an.",
   "group": "reflexivo",
   "tag": "e → i",
   "hint": "Bei diesem Verb verändert sich in der yo-Form der Stammvokal.",
   "rule": "refl_stamm"
  },
  {
   "q": "(irse) ¿A qué hora ___ vosotros?",
   "a": [
    [
     "os vais"
    ]
   ],
   "de": "Um wie viel Uhr geht ihr weg?",
   "group": "reflexivo",
   "tag": "besondere Form",
   "hint": "Das Verb hat im Präsens einen besonderen Stamm.",
   "rule": "refl_stamm"
  },
  {
   "q": "(1:00) ___ la una.",
   "a": [
    [
     "es"
    ]
   ],
   "de": "Es ist ein Uhr.",
   "group": "hora",
   "tag": "Singular",
   "hint": "Bei ein Uhr steht die Zeitangabe im Singular.",
   "rule": "hora_es"
  },
  {
   "q": "(2:00) Son las ___.",
   "a": [
    [
     "dos"
    ]
   ],
   "de": "Es ist zwei Uhr.",
   "group": "hora",
   "tag": "volle Stunde",
   "hint": "Setze die spanische Zahl für zwei ein.",
   "rule": "hora_es"
  },
  {
   "q": "(3:30) Son las ___.",
   "a": [
    [
     "tres y media",
     "tres y treinta"
    ]
   ],
   "de": "Es ist halb vier.",
   "group": "hora",
   "tag": "halb",
   "hint": "Für eine halbe Stunde verwendet man y und das Wort für halb.",
   "rule": "hora_min"
  },
  {
   "q": "(8:45) Son las ___.",
   "a": [
    [
     "nueve menos cuarto",
     "ocho y cuarenta y cinco"
    ]
   ],
   "de": "Es ist Viertel vor neun.",
   "group": "hora",
   "tag": "Viertel vor",
   "hint": "Bei einer Viertelstunde vor der nächsten Stunde zählt man zurück.",
   "rule": "hora_min"
  },
  {
   "q": "(10:20) Desayuno a las ___.",
   "a": [
    [
     "diez y veinte"
    ]
   ],
   "de": "Ich frühstücke um zehn Uhr zwanzig.",
   "group": "hora",
   "tag": "Minuten",
   "hint": "Nenne zuerst die Stunde und danach die Minuten.",
   "rule": "hora_min"
  },
  {
   "q": "(7:15) Son las ___.",
   "a": [
    [
     "siete y cuarto",
     "siete y quince"
    ]
   ],
   "de": "Es ist Viertel nach sieben.",
   "group": "hora",
   "tag": "Viertel nach",
   "hint": "Für fünfzehn Minuten nach der vollen Stunde gibt es einen festen Ausdruck.",
   "rule": "hora_min"
  },
  {
   "q": "(6:45) Son las ___.",
   "a": [
    [
     "siete menos cuarto",
     "seis y cuarenta y cinco"
    ]
   ],
   "de": "Es ist Viertel vor sieben.",
   "group": "hora",
   "tag": "Viertel vor",
   "hint": "Nenne die nächste Stunde und ziehe eine Viertelstunde ab.",
   "rule": "hora_min"
  },
  {
   "q": "(4:05) Son las ___.",
   "a": [
    [
     "cuatro y cinco"
    ]
   ],
   "de": "Es ist vier Uhr fünf.",
   "group": "hora",
   "tag": "Minuten",
   "hint": "Nach der Stunde folgt die Angabe für fünf Minuten.",
   "rule": "hora_min"
  },
  {
   "q": "(12:50) Es la ___.",
   "a": [
    [
     "una menos diez"
    ]
   ],
   "de": "Es ist zehn vor eins.",
   "group": "hora",
   "tag": "zehn vor",
   "hint": "Nenne die nächste Stunde und zähle zehn Minuten zurück.",
   "rule": "hora_min"
  },
  {
   "q": "(15:00) Son las ___.",
   "a": [
    [
     "tres de la tarde",
     "tres"
    ]
   ],
   "de": "Es ist drei Uhr nachmittags.",
   "group": "hora",
   "tag": "Nachmittag",
   "hint": "Verwende die übliche Zwölf-Stunden-Angabe für den Nachmittag.",
   "rule": "a_las"
  },
  {
   "q": "(9:00) Son las nueve ___.",
   "a": [
    [
     "de la mañana",
     "en punto"
    ]
   ],
   "de": "Es ist neun Uhr morgens.",
   "group": "hora",
   "tag": "Morgen",
   "hint": "Ergänze die spanische Tageszeit für den Morgen.",
   "rule": "a_las"
  },
  {
   "q": "(20:30) Son las ___.",
   "a": [
    [
     "ocho y media de la noche",
     "ocho y media"
    ]
   ],
   "de": "Es ist halb neun abends.",
   "group": "hora",
   "tag": "Abend",
   "hint": "Nenne die Uhrzeit in der Zwölf-Stunden-Sprechweise und ergänze die Tageszeit.",
   "rule": "a_las"
  },
  {
   "q": "(8:00) ¿A qué hora empieza la clase? Empieza ___ ocho.",
   "a": [
    [
     "a las"
    ]
   ],
   "de": "Um wie viel Uhr beginnt der Unterricht? Er beginnt um acht Uhr.",
   "group": "hora",
   "tag": "Uhrzeitfrage",
   "hint": "Vor einer Uhrzeit mit einer Mehrzahlstunde steht eine kurze Präposition mit Artikel.",
   "rule": "a_las"
  },
  {
   "q": "(1:00) ¿A qué hora comes? Como ___ una.",
   "a": [
    [
     "a la"
    ]
   ],
   "de": "Um wie viel Uhr isst du? Ich esse um ein Uhr.",
   "group": "hora",
   "tag": "Uhrzeitfrage",
   "hint": "Bei ein Uhr steht der Artikel im Singular.",
   "rule": "a_las"
  },
  {
   "q": "(18:10) Vuelvo a casa a las ___.",
   "a": [
    [
     "seis y diez de la tarde",
     "seis y diez"
    ]
   ],
   "de": "Ich komme um zehn nach sechs am Abend nach Hause.",
   "group": "hora",
   "tag": "Abend",
   "hint": "Wandle die Zeit in die Zwölf-Stunden-Sprechweise um und ergänze die Tageszeit.",
   "rule": "a_las"
  },
  {
   "q": "(00:00) Son las ___.",
   "a": [
    [
     "doce de la noche",
     "doce"
    ]
   ],
   "de": "Es ist Mitternacht.",
   "group": "hora",
   "tag": "Nacht",
   "hint": "Verwende die Stunde zwölf und die passende Tageszeit.",
   "rule": "a_las"
  },
  {
   "q": "(12:00) Son las ___.",
   "a": [
    [
     "doce del mediodía",
     "doce"
    ]
   ],
   "de": "Es ist zwölf Uhr mittags.",
   "group": "hora",
   "tag": "Mittag",
   "hint": "Für die Mittagszeit verwendet man einen eigenen Ausdruck.",
   "rule": "a_las"
  },
  {
   "q": "(11:55) Son las ___.",
   "a": [
    [
     "doce menos cinco"
    ]
   ],
   "de": "Es ist fünf vor zwölf.",
   "group": "hora",
   "tag": "fünf vor",
   "hint": "Nenne die nächste Stunde und zähle fünf Minuten zurück.",
   "rule": "hora_min"
  },
  {
   "q": "(5:00) Son las ___.",
   "a": [
    [
     "cinco en punto",
     "cinco"
    ]
   ],
   "de": "Es ist genau fünf Uhr.",
   "group": "hora",
   "tag": "volle Stunde",
   "hint": "Für eine volle Stunde ohne Minuten gibt es einen festen Zusatz.",
   "rule": "hora_min"
  },
  {
   "q": "(immer) ___ desayuno en casa.",
   "a": [
    [
     "siempre"
    ]
   ],
   "de": "Ich frühstücke immer zu Hause.",
   "group": "frecuencia",
   "tag": "Häufigkeit",
   "hint": "Setze die spanische Angabe für eine Gewohnheit ohne Ausnahme ein.",
   "rule": "frec"
  },
  {
   "q": "(fast immer) ___ voy al colegio en autobús.",
   "a": [
    [
     "casi siempre"
    ]
   ],
   "de": "Ich fahre fast immer mit dem Bus zur Schule.",
   "group": "frecuencia",
   "tag": "Häufigkeit",
   "hint": "Diese Angabe bedeutet, dass etwas nur selten ausbleibt.",
   "rule": "frec"
  },
  {
   "q": "(oft) ___ hacemos los deberes por la tarde.",
   "a": [
    [
     "a menudo"
    ]
   ],
   "de": "Wir machen oft am Nachmittag die Hausaufgaben.",
   "group": "frecuencia",
   "tag": "Häufigkeit",
   "hint": "Verwende eine spanische Wendung für etwas, das häufig geschieht.",
   "rule": "frec"
  },
  {
   "q": "(manchmal) ___ ceno con mis abuelos.",
   "a": [
    [
     "a veces"
    ]
   ],
   "de": "Manchmal esse ich mit meinen Grosseltern zu Abend.",
   "group": "frecuencia",
   "tag": "Häufigkeit",
   "hint": "Die gesuchte Angabe beschreibt, dass etwas gelegentlich geschieht.",
   "rule": "frec"
  },
  {
   "q": "(nie) ___ desayuno en el tren.",
   "a": [
    [
     "nunca"
    ]
   ],
   "de": "Ich frühstücke nie im Zug.",
   "group": "frecuencia",
   "tag": "Häufigkeit",
   "hint": "Setze das Wort ein, mit dem man eine Handlung vollständig verneint.",
   "rule": "frec"
  },
  {
   "q": "(jeden Tag) ___ me levanto a las siete.",
   "a": [
    [
     "todos los días"
    ]
   ],
   "de": "Jeden Tag stehe ich um sieben Uhr auf.",
   "group": "frecuencia",
   "tag": "Häufigkeit",
   "hint": "Diese Wendung nennt eine Gewohnheit, die an jedem einzelnen Tag gilt.",
   "rule": "frec"
  },
  {
   "q": "(einmal pro Woche) ___ voy a la piscina.",
   "a": [
    [
     "una vez a la semana"
    ]
   ],
   "de": "Einmal pro Woche gehe ich ins Schwimmbad.",
   "group": "frecuencia",
   "tag": "Häufigkeit",
   "hint": "Nenne die Häufigkeit mit vez und dem Zeitraum einer Woche.",
   "rule": "frec"
  },
  {
   "q": "(zweimal am Tag) ___ me lavo los dientes.",
   "a": [
    [
     "dos veces al día"
    ]
   ],
   "de": "Zweimal am Tag putze ich mir die Zähne.",
   "group": "frecuencia",
   "tag": "Häufigkeit",
   "hint": "Nenne die Anzahl mit veces und den Zeitraum eines Tages.",
   "rule": "frec"
  },
  {
   "q": "(zuerst) ___ me ducho y después me visto.",
   "a": [
    [
     "primero"
    ]
   ],
   "de": "Zuerst dusche ich und danach ziehe ich mich an.",
   "group": "frecuencia",
   "tag": "Reihenfolge",
   "hint": "Setze das Wort ein, das den ersten Schritt einer Abfolge markiert.",
   "rule": "frec"
  },
  {
   "q": "(danach) Desayuno y ___ voy al colegio.",
   "a": [
    [
     "después",
     "luego"
    ]
   ],
   "de": "Ich frühstücke und danach gehe ich zur Schule.",
   "group": "frecuencia",
   "tag": "Reihenfolge",
   "hint": "Die gesuchte Angabe verbindet zwei aufeinanderfolgende Schritte.",
   "rule": "frec"
  },
  {
   "q": "(anschliessend) Me pongo los zapatos y ___ salgo de casa.",
   "a": [
    [
     "luego",
     "después"
    ]
   ],
   "de": "Ich ziehe die Schuhe an und anschliessend gehe ich aus dem Haus.",
   "group": "frecuencia",
   "tag": "Reihenfolge",
   "hint": "Verwende ein kurzes Wort für den nächsten Schritt in einer Abfolge.",
   "rule": "frec"
  },
  {
   "q": "(zum Schluss) ___ preparo la mochila para mañana.",
   "a": [
    [
     "al final",
     "por último"
    ]
   ],
   "de": "Zum Schluss bereite ich den Rucksack für morgen vor.",
   "group": "frecuencia",
   "tag": "Reihenfolge",
   "hint": "Diese Wendung kennzeichnet den letzten Schritt.",
   "rule": "frec"
  }
 ]
};
