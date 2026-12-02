// Daten für «Fragewörter üben»
window.TRAINER = {
 "id": "fragewoerter",
 "title": "Fragewörter üben",
 "intro": "Rellena los huecos con la palabra interrogativa o con «porque». ¡Cuidado con los acentos!",
 "introDe": "Fülle die Lücken mit dem passenden Fragewort oder mit porque aus. Achte auf die Akzente.",
 "keys": "áéíóúñü¿¡",
 "modes": [
  {
   "id": "mix",
   "label": "Mix (20 zufällige)",
   "pick": 20
  },
  {
   "id": "quecual",
   "label": "qué oder cuál",
   "pick": 0,
   "groups": [
    "que",
    "cual"
   ]
  },
  {
   "id": "cuanto",
   "label": "cuánto/a/os/as",
   "pick": 0,
   "groups": [
    "cuanto"
   ]
  },
  {
   "id": "porque",
   "label": "por qué oder porque",
   "pick": 0,
   "groups": [
    "porque"
   ]
  },
  {
   "id": "all",
   "label": "Alle",
   "pick": 0
  }
 ],
 "rules": {
  "akzent": "<b>Akzente:</b> Fragewörter tragen immer einen Akzent, zum Beispiel cómo und dónde. Die Konjunktion porque und Relativwörter tragen keinen.",
  "quecual": "<b>Qué oder cuál:</b> qué steht vor einem Nomen (¿Qué deporte practicas?); cuál/cuáles stehen mit ser oder bei einer Auswahl (¿Cuál es tu número?).",
  "donde": "<b>Ort:</b> dónde fragt nach einem Ort, de dónde nach der Herkunft und adónde nach einem Ziel.",
  "cuanto": "<b>Menge:</b> cuánto, cuánta, cuántos und cuántas richten sich nach dem Nomen: ¿Cuántas horas duermes?",
  "porque": "<b>Grund:</b> por qué fragt nach einem Grund (zwei Wörter, Akzent); porque nennt einen Grund in der Antwort (ein Wort).",
  "allg": "<b>Weitere Fragewörter:</b> cómo fragt nach der Art und Weise, quién/quiénes nach Personen und cuándo nach der Zeit: ¿Cuándo sales?"
 },
 "pools": {
   "quecual": [
     [
       "Fragewörter",
       [
         "qué",
         "cuál",
         "cuáles"
       ]
     ]
   ],
   "cuanto": [
     [
       "Fragewörter",
       [
         "cuánto",
         "cuánta",
         "cuántos",
         "cuántas"
       ]
     ]
   ],
   "porque": [
     [
       "Fragewörter",
       [
         "por qué",
         "porque"
       ]
     ]
   ],
   "*": [
     [
       "Fragewörter",
       [
         "cómo",
         "cuál",
         "cuáles",
         "cuánto",
         "cuánta",
         "cuántos",
         "cuántas",
         "dónde",
         "adónde",
         "qué",
         "por qué",
         "porque",
         "quién",
         "quiénes",
         "cuándo"
       ]
     ]
   ]
 },
 "items": [
  {
   "q": "¿___ te llamas?",
   "a": [
    [
     "cómo"
    ]
   ],
   "de": "Wie heisst du?",
   "group": "como",
   "tag": "Vorstellung",
   "hint": "Gesucht ist die übliche Frage nach dem Namen.",
   "rule": "allg"
  },
  {
   "q": "¿___ es tu número de teléfono?",
   "a": [
    [
     "cuál"
    ]
   ],
   "de": "Wie lautet deine Telefonnummer?",
   "group": "cual",
   "tag": "Angabe",
   "hint": "Hier wird nach einer bestimmten persönlichen Angabe gefragt.",
   "rule": "quecual"
  },
  {
   "q": "¿___ años tienes?",
   "a": [
    [
     "cuántos"
    ]
   ],
   "de": "Wie alt bist du?",
   "group": "cuanto",
   "tag": "Alter",
   "hint": "Das Fragewort richtet sich nach dem männlichen Nomen im Plural.",
   "rule": "cuanto"
  },
  {
   "q": "¿De ___ eres?",
   "a": [
    [
     "dónde"
    ]
   ],
   "de": "Woher kommst du?",
   "group": "donde",
   "tag": "Herkunft",
   "hint": "Die Frage erkundigt sich nach dem Herkunftsort.",
   "rule": "donde"
  },
  {
   "q": "¿___ deporte practicas?",
   "a": [
    [
     "qué"
    ]
   ],
   "de": "Welche Sportart betreibst du?",
   "group": "que",
   "tag": "Sache/Tätigkeit",
   "hint": "Das Fragewort steht direkt vor einem Nomen.",
   "rule": "quecual"
  },
  {
   "q": "¿___ estudias español? —Porque me gusta.",
   "a": [
    [
     "por qué"
    ]
   ],
   "de": "Warum lernst du Spanisch? – Weil es mir gefällt.",
   "group": "porque",
   "tag": "Grund",
   "hint": "Die Frage erkundigt sich nach der Ursache.",
   "rule": "porque"
  },
  {
   "q": "¿___ es tu profesor de español? —Es Juan.",
   "a": [
    [
     "quién"
    ]
   ],
   "de": "Wer ist dein Spanischlehrer? – Das ist Juan.",
   "group": "quien",
   "tag": "Person",
   "hint": "Gesucht ist eine einzelne Person.",
   "rule": "allg"
  },
  {
   "q": "¿___ es tu cumpleaños?",
   "a": [
    [
     "cuándo"
    ]
   ],
   "de": "Wann hast du Geburtstag?",
   "group": "cuando",
   "tag": "Zeitpunkt",
   "hint": "Die Frage erkundigt sich nach einem Datum.",
   "rule": "allg"
  },
  {
   "q": "¿___ haces después de clase?",
   "a": [
    [
     "qué"
    ]
   ],
   "de": "Was machst du nach dem Unterricht?",
   "group": "que",
   "tag": "Sache/Tätigkeit",
   "hint": "Gefragt wird nach einer Tätigkeit.",
   "rule": "quecual"
  },
  {
   "q": "¿___ llegas al instituto, en autobús o a pie?",
   "a": [
    [
     "cómo"
    ]
   ],
   "de": "Wie kommst du zur Schule, mit dem Bus oder zu Fuss?",
   "group": "como",
   "tag": "Art und Weise",
   "hint": "Die möglichen Verkehrsmittel geben einen Hinweis.",
   "rule": "allg"
  },
  {
   "q": "¿___ empieza la clase de español?",
   "a": [
    [
     "cuándo"
    ]
   ],
   "de": "Wann beginnt die Spanischstunde?",
   "group": "cuando",
   "tag": "Zeitpunkt",
   "hint": "Die Frage bezieht sich auf die Tageszeit oder den Zeitpunkt.",
   "rule": "allg"
  },
  {
   "q": "¿___ prefieres, el rojo o el azul?",
   "a": [
    [
     "cuál"
    ]
   ],
   "de": "Welchen bevorzugst du, den roten oder den blauen?",
   "group": "cual",
   "tag": "Auswahl",
   "hint": "Du sollst zwischen zwei Möglichkeiten wählen.",
   "rule": "quecual"
  },
  {
   "q": "¿___ son tus hermanos? —Ana y Pedro.",
   "a": [
    [
     "quiénes"
    ]
   ],
   "de": "Wer sind deine Geschwister? – Ana und Pedro.",
   "group": "quien",
   "tag": "Personen",
   "hint": "Die Frage zielt auf mehrere Personen.",
   "rule": "allg"
  },
  {
   "q": "¿___ hermanas tienes?",
   "a": [
    [
     "cuántas"
    ]
   ],
   "de": "Wie viele Schwestern hast du?",
   "group": "cuanto",
   "tag": "Menge",
   "hint": "Das Fragewort stimmt mit dem weiblichen Nomen im Plural überein.",
   "rule": "cuanto"
  },
  {
   "q": "¿___ vives, en Basilea o en Zúrich?",
   "a": [
    [
     "dónde"
    ]
   ],
   "de": "Wo wohnst du, in Basel oder in Zürich?",
   "group": "donde",
   "tag": "Wohnort",
   "hint": "Gesucht ist der Ort, an dem du zu Hause bist.",
   "rule": "donde"
  },
  {
   "q": "—¿Por qué estudias español? —___ me gusta.",
   "a": [
    [
     "porque"
    ]
   ],
   "de": "—Warum lernst du Spanisch? —Weil es mir gefällt.",
   "group": "porque",
   "tag": "Grund",
   "hint": "Der zweite Teil nennt die Ursache als Antwort.",
   "rule": "porque"
  },
  {
   "q": "¿___ ropa llevas cuando hace frío?",
   "a": [
    [
     "qué"
    ]
   ],
   "de": "Welche Kleidung trägst du, wenn es kalt ist?",
   "group": "que",
   "tag": "Kleidung",
   "hint": "Das Fragewort steht direkt vor dem Nomen für Kleidungsstücke.",
   "rule": "quecual"
  },
  {
   "q": "¿___ trabaja en el hospital?",
   "a": [
    [
     "quién"
    ]
   ],
   "de": "Wer arbeitet im Spital?",
   "group": "quien",
   "tag": "Person",
   "hint": "Die Frage sucht eine einzelne Person, die dort arbeitet.",
   "rule": "allg"
  },
  {
   "q": "¿___ se dice «ventana» en español?",
   "a": [
    [
     "cómo"
    ]
   ],
   "de": "Wie sagt man «Fenster» auf Spanisch?",
   "group": "como",
   "tag": "Ausdruck",
   "hint": "Gesucht ist die Art, etwas sprachlich auszudrücken.",
   "rule": "allg"
  },
  {
   "q": "¿___ es tu apellido?",
   "a": [
    [
     "cuál"
    ]
   ],
   "de": "Wie lautet dein Nachname?",
   "group": "cual",
   "tag": "Angabe",
   "hint": "Die Frage verlangt eine bestimmte persönliche Angabe.",
   "rule": "quecual"
  },
  {
   "q": "¿___ llevas un abrigo? —Porque hace frío.",
   "a": [
    [
     "por qué"
    ]
   ],
   "de": "Warum trägst du einen Mantel? – Weil es kalt ist.",
   "group": "porque",
   "tag": "Grund",
   "hint": "Hier wird nach der Ursache für die Kleidung gefragt.",
   "rule": "porque"
  },
  {
   "q": "¿___ empiezan las vacaciones?",
   "a": [
    [
     "cuándo"
    ]
   ],
   "de": "Wann beginnen die Ferien?",
   "group": "cuando",
   "tag": "Zeitpunkt",
   "hint": "Die Frage erkundigt sich nach dem Beginn.",
   "rule": "allg"
  },
  {
   "q": "¿___ cuesta esta camiseta?",
   "a": [
    [
     "cuánto"
    ]
   ],
   "de": "Wie viel kostet dieses T-Shirt?",
   "group": "cuanto",
   "tag": "Preis",
   "hint": "Das Fragewort steht passend zum Preis als einzelne Menge.",
   "rule": "cuanto"
  },
  {
   "q": "¿___ está la estación?",
   "a": [
    [
     "dónde"
    ]
   ],
   "de": "Wo ist der Bahnhof?",
   "group": "donde",
   "tag": "Ort",
   "hint": "Gesucht ist die Lage eines bestimmten Ortes.",
   "rule": "donde"
  },
  {
   "q": "¿___ profesión tiene tu padre?",
   "a": [
    [
     "qué"
    ]
   ],
   "de": "Welchen Beruf hat dein Vater?",
   "group": "que",
   "tag": "Beruf",
   "hint": "Das Fragewort steht direkt vor dem Nomen für den Beruf.",
   "rule": "quecual"
  },
  {
   "q": "¿___ prepara la cena en tu casa?",
   "a": [
    [
     "quién"
    ]
   ],
   "de": "Wer bereitet bei dir zu Hause das Abendessen zu?",
   "group": "quien",
   "tag": "Person",
   "hint": "Gesucht ist eine einzelne Person aus dem Haushalt.",
   "rule": "allg"
  },
  {
   "q": "—¿Por qué llevas un paraguas? —___ llueve.",
   "a": [
    [
     "porque"
    ]
   ],
   "de": "—Warum hast du einen Regenschirm dabei? —Weil es regnet.",
   "group": "porque",
   "tag": "Grund",
   "hint": "Der zweite Teil erklärt, weshalb der Regenschirm nötig ist.",
   "rule": "porque"
  },
  {
   "q": "¿___ quieres comprar, la falda roja o la azul?",
   "a": [
    [
     "cuál"
    ]
   ],
   "de": "Welche möchtest du kaufen, die rote oder die blaue?",
   "group": "cual",
   "tag": "Auswahl",
   "hint": "Aus zwei Kleidungsstücken soll eines ausgewählt werden.",
   "rule": "quecual"
  },
  {
   "q": "¿___ funciona este móvil?",
   "a": [
    [
     "cómo"
    ]
   ],
   "de": "Wie funktioniert dieses Mobiltelefon?",
   "group": "como",
   "tag": "Art und Weise",
   "hint": "Die Frage zielt auf die Funktionsweise.",
   "rule": "allg"
  },
  {
   "q": "¿___ vuelves a casa, por la tarde o por la noche?",
   "a": [
    [
     "cuándo"
    ]
   ],
   "de": "Wann gehst du nach dem Unterricht nach Hause zurück?",
   "group": "cuando",
   "tag": "Zeitpunkt",
   "hint": "Die Frage erkundigt sich nach der Zeit deiner Rückkehr.",
   "rule": "allg"
  },
  {
   "q": "¿___ trabaja tu madre, en un hospital o en una oficina?",
   "a": [
    [
     "dónde"
    ]
   ],
   "de": "Wo arbeitet deine Mutter, in einem Spital oder in einem Büro?",
   "group": "donde",
   "tag": "Arbeitsort",
   "hint": "Gesucht ist der Ort ihrer Arbeit.",
   "rule": "donde"
  },
  {
   "q": "¿___ vas al médico? —Porque estoy enfermo.",
   "a": [
    [
     "por qué"
    ]
   ],
   "de": "Warum gehst du zum Arzt? – Weil ich krank bin.",
   "group": "porque",
   "tag": "Grund",
   "hint": "Die Frage möchte den Anlass für den Arztbesuch wissen.",
   "rule": "porque"
  },
  {
   "q": "¿___ euros cuesta el billete?",
   "a": [
    [
     "cuántos"
    ]
   ],
   "de": "Wie viele Euro kostet das Ticket?",
   "group": "cuanto",
   "tag": "Preis",
   "hint": "Das Fragewort richtet sich nach der männlichen Währungsangabe im Plural.",
   "rule": "cuanto"
  },
  {
   "q": "¿___ idiomas estudia tu hermana?",
   "a": [
    [
     "qué",
     "cuántos"
    ]
   ],
   "de": "Welche Sprachen lernt deine Schwester?",
   "group": "que",
   "tag": "Sprache",
   "hint": "Das Fragewort steht vor dem Nomen für Sprachen.",
   "rule": "quecual"
  },
  {
   "q": "¿___ es la mujer de la foto? —Es mi tía.",
   "a": [
    [
     "quién"
    ]
   ],
   "de": "Wer ist die Frau auf dem Foto? – Das ist meine Tante.",
   "group": "quien",
   "tag": "Person",
   "hint": "Die Frage möchte wissen, um welche Person es sich handelt.",
   "rule": "allg"
  },
  {
   "q": "¿___ son más cómodos, los zapatos negros o los blancos?",
   "a": [
    [
     "cuáles"
    ]
   ],
   "de": "Welche sind bequemer, die schwarzen oder die weissen Schuhe?",
   "group": "cual",
   "tag": "Auswahl",
   "hint": "Verglichen werden zwei Gruppen von Schuhen.",
   "rule": "quecual"
  },
  {
   "q": "¿___ sale el tren a Madrid, a las diez o a las once?",
   "a": [
    [
     "cuándo"
    ]
   ],
   "de": "Wann fährt der Zug nach Madrid ab, um zehn oder um elf Uhr?",
   "group": "cuando",
   "tag": "Abfahrtszeit",
   "hint": "Die Frage erkundigt sich nach der Abfahrtszeit.",
   "rule": "allg"
  },
  {
   "q": "¿___ haces la tortilla, con cebolla o sin cebolla?",
   "a": [
    [
     "cómo"
    ]
   ],
   "de": "Wie machst du die Tortilla, mit Zwiebeln oder ohne?",
   "group": "como",
   "tag": "Art und Weise",
   "hint": "Gesucht ist die Vorgehensweise bei der Zubereitung.",
   "rule": "allg"
  },
  {
   "q": "¿___ compras el pan, en la panadería o en el supermercado?",
   "a": [
    [
     "dónde"
    ]
   ],
   "de": "Wo kaufst du das Brot, in der Bäckerei oder im Supermarkt?",
   "group": "donde",
   "tag": "Einkaufsort",
   "hint": "Die Frage zielt auf den Ort des Einkaufs.",
   "rule": "donde"
  },
  {
   "q": "—¿Por qué no sales esta noche? —___ tengo que estudiar.",
   "a": [
    [
     "porque"
    ]
   ],
   "de": "—Warum gehst du heute Abend nicht aus? —Weil ich lernen muss.",
   "group": "porque",
   "tag": "Grund",
   "hint": "Der zweite Teil erklärt, weshalb du nicht ausgehst.",
   "rule": "porque"
  },
  {
   "q": "¿___ hora es?",
   "a": [
    [
     "qué"
    ]
   ],
   "de": "Wie spät ist es?",
   "group": "que",
   "tag": "Uhrzeit",
   "hint": "In dieser festen Frage steht das Wort vor der Zeitangabe.",
   "rule": "quecual"
  },
  {
   "q": "¿___ tiempo estudias cada día?",
   "a": [
    [
     "cuánto"
    ]
   ],
   "de": "Wie lange lernst du jeden Tag?",
   "group": "cuanto",
   "tag": "Dauer",
   "hint": "Das Fragewort stimmt mit dem männlichen Nomen für Zeit überein.",
   "rule": "cuanto"
  },
  {
   "q": "¿___ te llama por teléfono cada tarde?",
   "a": [
    [
     "quién"
    ]
   ],
   "de": "Wer ruft dich jeden Nachmittag an?",
   "group": "quien",
   "tag": "Person",
   "hint": "Gesucht ist die Person, die regelmässig anruft.",
   "rule": "allg"
  },
  {
   "q": "¿___ haces los deberes, por la tarde o por la noche?",
   "a": [
    [
     "cuándo"
    ]
   ],
   "de": "Wann machst du die Hausaufgaben, am Nachmittag oder am Abend?",
   "group": "cuando",
   "tag": "Zeitpunkt",
   "hint": "Die Frage erkundigt sich nach der Zeit für diese Tätigkeit.",
   "rule": "allg"
  },
  {
   "q": "¿___ es la capital de España?",
   "a": [
    [
     "cuál"
    ]
   ],
   "de": "Was ist die Hauptstadt von Spanien?",
   "group": "cual",
   "tag": "Angabe",
   "hint": "Gefragt ist eine bestimmte Antwort auf die Frage nach der Hauptstadt.",
   "rule": "quecual"
  },
  {
   "q": "¿___ te levantas tan temprano?",
   "a": [
    [
     "por qué"
    ]
   ],
   "de": "Warum stehst du so früh auf?",
   "group": "porque",
   "tag": "Grund",
   "hint": "Die Frage sucht den Anlass für das frühe Aufstehen.",
   "rule": "porque"
  },
  {
   "q": "¿___ puedo llegar a la plaza Mayor desde aquí?",
   "a": [
    [
     "cómo"
    ]
   ],
   "de": "Wie komme ich von hier zur Plaza Mayor?",
   "group": "como",
   "tag": "Weg",
   "hint": "Die Frage erkundigt sich nach dem Weg dorthin.",
   "rule": "allg"
  },
  {
   "q": "¿___ vas después del instituto?",
   "a": [
    [
     "adónde",
     "dónde"
    ]
   ],
   "de": "Wohin gehst du nach der Schule?",
   "group": "donde",
   "tag": "Ziel",
   "hint": "Die Frage zielt auf deinen nächsten Aufenthaltsort.",
   "rule": "donde"
  },
  {
   "q": "¿___ música escuchas en el coche?",
   "a": [
    [
     "qué"
    ]
   ],
   "de": "Welche Musik hörst du im Auto?",
   "group": "que",
   "tag": "Vorlieben",
   "hint": "Das Fragewort steht direkt vor dem Nomen für Musik.",
   "rule": "quecual"
  },
  {
   "q": "¿___ viven en ese piso? —Mis tíos.",
   "a": [
    [
     "quiénes"
    ]
   ],
   "de": "Wer wohnt in dieser Wohnung? – Meine Onkel und Tanten.",
   "group": "quien",
   "tag": "Personen",
   "hint": "Die Frage sucht mehrere Personen, die dort wohnen.",
   "rule": "allg"
  },
  {
   "q": "¿___ horas duermes?",
   "a": [
    [
     "cuántas"
    ]
   ],
   "de": "Wie viele Stunden schläfst du?",
   "group": "cuanto",
   "tag": "Dauer",
   "hint": "Das Fragewort richtet sich nach dem weiblichen Nomen im Plural.",
   "rule": "cuanto"
  },
  {
   "q": "¿___ cenáis en familia, a las ocho o a las nueve?",
   "a": [
    [
     "cuándo"
    ]
   ],
   "de": "Wann esst ihr mit der Familie zu Abend, um acht oder um neun Uhr?",
   "group": "cuando",
   "tag": "Zeitpunkt",
   "hint": "Die Frage erkundigt sich nach der Zeit des gemeinsamen Essens.",
   "rule": "allg"
  },
  {
   "q": "¿___ es tu dirección?",
   "a": [
    [
     "cuál"
    ]
   ],
   "de": "Wie lautet deine Adresse?",
   "group": "cual",
   "tag": "Angabe",
   "hint": "Gesucht ist eine bestimmte persönliche Angabe.",
   "rule": "quecual"
  },
  {
   "q": "¿___ viaja tu familia en verano, a Italia o a Francia?",
   "a": [
    [
     "adónde",
     "dónde"
    ]
   ],
   "de": "Wohin reist deine Familie im Sommer? (nach Italien oder nach Frankreich?)",
   "group": "donde",
   "tag": "Reiseziel",
   "hint": "Die Frage zielt auf den Ort, den deine Familie ansteuert.",
   "rule": "donde"
  },
  {
   "q": "—¿Por qué vas al médico? —___ me duele la cabeza.",
   "a": [
    [
     "porque"
    ]
   ],
   "de": "—Warum gehst du zum Arzt? —Weil mir der Kopf weh tut.",
   "group": "porque",
   "tag": "Grund",
   "hint": "Der zweite Teil nennt die Ursache für den Arztbesuch.",
   "rule": "porque"
  },
  {
   "q": "¿___ película quieres ver esta noche?",
   "a": [
    [
     "qué"
    ]
   ],
   "de": "Welchen Film möchtest du heute Abend sehen?",
   "group": "que",
   "tag": "Freizeit",
   "hint": "Das Fragewort steht vor dem Nomen für den Film.",
   "rule": "quecual"
  },
  {
   "q": "¿___ juegan al fútbol los sábados? —Mis primos.",
   "a": [
    [
     "quiénes"
    ]
   ],
   "de": "Wer spielt samstags Fussball? – Meine Cousins.",
   "group": "quien",
   "tag": "Personen",
   "hint": "Gefragt sind die Personen, die regelmässig spielen.",
   "rule": "allg"
  },
  {
   "q": "¿___ días trabajas a la semana?",
   "a": [
    [
     "cuántos"
    ]
   ],
   "de": "Wie viele Tage arbeitest du pro Woche?",
   "group": "cuanto",
   "tag": "Menge",
   "hint": "Das Fragewort stimmt mit dem männlichen Nomen im Plural überein.",
   "rule": "cuanto"
  },
  {
   "q": "¿___ es el partido de fútbol, el sábado o el domingo?",
   "a": [
    [
     "cuándo"
    ]
   ],
   "de": "Wann ist das Fussballspiel? (am Samstag oder am Sonntag?)",
   "group": "cuando",
   "tag": "Zeitpunkt",
   "hint": "Die Frage erkundigt sich nach dem Termin des Spiels.",
   "rule": "allg"
  },
  {
   "q": "¿___ quieres, la falda negra o la blanca?",
   "a": [
    [
     "cuál"
    ]
   ],
   "de": "Welche möchtest du, die schwarze oder die weisse?",
   "group": "cual",
   "tag": "Auswahl",
   "hint": "Es soll zwischen zwei Röcken gewählt werden.",
   "rule": "quecual"
  },
  {
   "q": "¿___ se escribe tu apellido?",
   "a": [
    [
     "cómo"
    ]
   ],
   "de": "Wie schreibt man deinen Nachnamen?",
   "group": "como",
   "tag": "Schreibweise",
   "hint": "Die Frage bezieht sich auf die Buchstabenfolge.",
   "rule": "allg"
  },
  {
   "q": "¿___ hace buen tiempo en invierno?",
   "a": [
    [
     "dónde"
    ]
   ],
   "de": "Wo ist das Wetter im Winter schön?",
   "group": "donde",
   "tag": "Wetter",
   "hint": "Gesucht ist ein Ort mit angenehmem Wetter.",
   "rule": "donde"
  },
  {
   "q": "—¿Por qué estudias por la tarde? —___ por la mañana trabajo.",
   "a": [
    [
     "porque"
    ]
   ],
   "de": "—Warum lernst du am Nachmittag? —Weil ich am Morgen arbeite.",
   "group": "porque",
   "tag": "Grund",
   "hint": "Der zweite Teil erklärt, weshalb du am Nachmittag lernst.",
   "rule": "porque"
  }
 ]
};
