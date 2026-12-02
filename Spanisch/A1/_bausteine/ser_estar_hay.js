window.TRAINER = {
  id: "ser_estar_hay",
  title: "ser, estar, hay üben",
  intro: "Completa con el verbo correcto y la forma correcta.",
  introDe: "Setze das richtige Verb und die richtige Form ein.",
  keys: "áéíóúñü¿¡",
  modes: [
    { id: "mix", label: "Mix (20 zufällige)", pick: 20 },
    { id: "serestar", label: "ser oder estar", pick: 0, groups: ["ser", "estar"] },
    { id: "hayestar", label: "hay oder estar", pick: 0, groups: ["hay", "estar_ort"] },
    { id: "all", label: "Alle", pick: 0 }
  ],
  rules: {
    alle: "<b>ser:</b> Identität, Herkunft, Beruf und feste Eigenschaften (Mi hermana es médica).<br><b>estar:</b> Befinden und veränderliche Zustände (Hoy estoy cansado) sowie die Lage bestimmter Personen und Dinge (El banco está aquí).<br><b>hay:</b> Existenz, etwas Neues wird eingeführt (En el parque hay un árbol).",
    ser: "<b>ser:</b> Für Identität, Herkunft, Beruf und feste Eigenschaften: Mi hermana es médica.",
    estar: "<b>estar:</b> Für Befinden und veränderliche Zustände: Hoy estoy cansado.",
    estar_ort: "<b>estar – Ort:</b> Für die Lage bestimmter Personen und Dinge: El banco está aquí.",
    hay: "<b>hay:</b> Für die Existenz von Personen und Dingen: En el parque hay un árbol.",
    hay_estar: "<b>hay oder estar:</b> hay führt etwas ein; estar nennt den Ort von etwas Bestimmtem: Hay un museo. El museo está aquí.",
    formen: "<b>Formen:</b> ser: soy, eres, es, somos, sois, son; estar: estoy, estás, está, estamos, estáis, están."
  },
  "pools": {
    "serestar": [
      [
        "ser",
        [
          "soy",
          "eres",
          "es",
          "somos",
          "sois",
          "son"
        ]
      ],
      [
        "estar",
        [
          "estoy",
          "estás",
          "está",
          "estamos",
          "estáis",
          "están"
        ]
      ]
    ],
    "hayestar": [
      [
        "hay",
        [
          "hay"
        ]
      ],
      [
        "estar (Lage)",
        [
          "está",
          "están"
        ]
      ]
    ],
    "*": [
      [
        "ser",
        [
          "soy",
          "eres",
          "es",
          "somos",
          "sois",
          "son"
        ]
      ],
      [
        "estar",
        [
          "estoy",
          "estás",
          "está",
          "estamos",
          "estáis",
          "están"
        ]
      ],
      [
        "hay",
        [
          "hay"
        ]
      ]
    ]
  },
  items: [
    { q: "El banco ___ al lado del hotel.", a: [["está"]], de: "Die Bank ist neben dem Hotel.", group: "estar_ort", tag: "Ort", hint: "Es geht um die Lage eines bestimmten Gebäudes.", rule: "alle" },
    { q: "Yo ___ de España.", a: [["soy"]], de: "Ich komme aus Spanien.", group: "ser", tag: "Herkunft", hint: "Die Person nennt, woher sie kommt.", rule: "alle" },
    { q: "En la ciudad ___ un museo.", a: [["hay"]], de: "In der Stadt gibt es ein Museum.", group: "hay", tag: "Existenz", hint: "Ein Museum wird zum ersten Mal erwähnt.", rule: "alle" },
    { q: "Tú ___ cansado después del trabajo.", a: [["estás"]], de: "Du bist nach der Arbeit müde.", group: "estar", tag: "Befinden", hint: "Die Aussage beschreibt, wie es dir gerade geht.", rule: "alle" },
    { q: "La capital de España ___ Madrid.", a: [["es"]], de: "Die Hauptstadt von Spanien ist Madrid.", group: "ser", tag: "Identität", hint: "Eine Stadt wird mit ihrem Namen gleichgesetzt.", rule: "alle" },
    { q: "En esta calle ___ una farmacia.", a: [["hay"]], de: "In dieser Strasse gibt es eine Apotheke.", group: "hay", tag: "Existenz", hint: "Eine Apotheke wird neu genannt.", rule: "alle" },
    { q: "Nosotros ___ contentos con el resultado.", a: [["estamos"]], de: "Wir sind mit dem Ergebnis zufrieden.", group: "estar", tag: "Befinden", hint: "Die Aussage beschreibt ein momentanes Gefühl.", rule: "alle" },
    { q: "Madrid ___ en España.", a: [["está"]], de: "Madrid liegt in Spanien.", group: "estar_ort", tag: "Ort", hint: "Es geht um die Lage einer bestimmten Stadt.", rule: "alle" },
    { q: "Mi madre ___ profesora.", a: [["es"]], de: "Meine Mutter ist Lehrerin.", group: "ser", tag: "Beruf", hint: "Die Aussage nennt den Beruf einer Person.", rule: "alle" },
    { q: "En el aula ___ veinte sillas.", a: [["hay"]], de: "Im Klassenzimmer gibt es zwanzig Stühle.", group: "hay", tag: "Existenz", hint: "Eine Anzahl von Gegenständen wird genannt.", rule: "alle" },
    { q: "La puerta ___ abierta ahora.", a: [["está"]], de: "Die Tür ist jetzt offen.", group: "estar", tag: "Zustand", hint: "Die Aussage beschreibt den jetzigen Zustand der Tür.", rule: "alle" },
    { q: "Vosotras ___ españolas.", a: [["sois"]], de: "Ihr seid Spanierinnen.", group: "ser", tag: "Nationalität", hint: "Die Aussage nennt eure Nationalität.", rule: "alle" },
    { q: "El museo ___ en el centro.", a: [["está"]], de: "Das Museum liegt im Zentrum.", group: "estar_ort", tag: "Ort", hint: "Es geht um den Ort des bereits bekannten Museums.", rule: "alle" },
    { q: "No ___ leche en la nevera.", a: [["hay"]], de: "Es gibt keine Milch im Kühlschrank.", group: "hay", tag: "Existenz", hint: "Die Aussage verneint, dass Milch vorhanden ist.", rule: "alle" },
    { q: "Él ___ enfermo hoy.", a: [["está"]], de: "Er ist heute krank.", group: "estar", tag: "Befinden", hint: "Die Aussage beschreibt sein heutiges Befinden.", rule: "alle" },
    { q: "El chico ___ alto.", a: [["es"]], de: "Der Junge ist gross.", group: "ser", tag: "Eigenschaft", hint: "Die Aussage beschreibt eine Eigenschaft des Jungen.", rule: "alle" },
    { q: "Las llaves ___ en la mochila.", a: [["están"]], de: "Die Schlüssel sind im Rucksack.", group: "estar_ort", tag: "Ort", hint: "Es geht um den Ort der bestimmten Schlüssel.", rule: "alle" },
    { q: "En el parque ___ muchos niños.", a: [["hay"]], de: "Im Park gibt es viele Kinder.", group: "hay", tag: "Existenz", hint: "Die Aussage nennt, was sich im Park befindet.", rule: "alle" },
    { q: "Ella ___ Ana.", a: [["es"]], de: "Sie heisst Ana.", group: "ser", tag: "Name", hint: "Die Person wird mit ihrem Namen vorgestellt.", rule: "alle" },
    { q: "El café ___ frío ahora.", a: [["está"]], de: "Der Kaffee ist jetzt kalt.", group: "estar", tag: "Zustand", hint: "Die Temperatur des Kaffees hat sich verändert.", rule: "alle" },
    { q: "El perro ___ debajo de la silla.", a: [["está"]], de: "Der Hund ist unter dem Stuhl.", group: "estar_ort", tag: "Ort", hint: "Es geht um den Ort eines bestimmten Tiers.", rule: "alle" },
    { q: "En la mesa ___ una botella de agua.", a: [["hay"]], de: "Auf dem Tisch gibt es eine Wasserflasche.", group: "hay", tag: "Existenz", hint: "Eine Wasserflasche wird neu eingeführt.", rule: "alle" },
    { q: "Ellos ___ hermanos.", a: [["son"]], de: "Sie sind Brüder.", group: "ser", tag: "Familie", hint: "Die Aussage nennt ihre Verwandtschaft.", rule: "alle" },
    { q: "Ana ___ soltera.", a: [["está"]], de: "Ana ist ledig.", group: "estar", tag: "Familienstand", hint: "Die Aussage nennt ihren aktuellen Familienstand.", rule: "alle" },
    { q: "La estación ___ cerca del centro.", a: [["está"]], de: "Der Bahnhof liegt in der Nähe des Zentrums.", group: "estar_ort", tag: "Ort", hint: "Es geht um die Lage eines bestimmten Gebäudes.", rule: "alle" },
    { q: "En mi barrio ___ dos supermercados.", a: [["hay"]], de: "In meinem Quartier gibt es zwei Supermärkte.", group: "hay", tag: "Existenz", hint: "Die Aussage nennt eine Anzahl von Geschäften.", rule: "alle" },
    { q: "Hoy ___ lunes.", a: [["es"]], de: "Heute ist Montag.", group: "ser", tag: "Datum", hint: "Der Wochentag wird genannt.", rule: "alle" },
    { q: "Vosotras ___ listas para salir.", a: [["estáis"]], de: "Ihr seid bereit, loszugehen.", group: "estar", tag: "Zustand", hint: "Die Aussage beschreibt eure momentane Bereitschaft.", rule: "alle" },
    { q: "El libro ___ sobre la mesa.", a: [["está"]], de: "Das Buch liegt auf dem Tisch.", group: "estar_ort", tag: "Ort", hint: "Es geht um den Ort eines bestimmten Buches.", rule: "alle" },
    { q: "En la plaza ___ una fuente.", a: [["hay"]], de: "Auf dem Platz gibt es einen Brunnen.", group: "hay", tag: "Existenz", hint: "Ein Brunnen wird neu erwähnt.", rule: "alle" },
    { q: "La casa ___ grande.", a: [["es"]], de: "Das Haus ist gross.", group: "ser", tag: "Eigenschaft", hint: "Die Aussage beschreibt eine feste Eigenschaft des Hauses.", rule: "alle" },
    { q: "Yo ___ bien, gracias.", a: [["estoy"]], de: "Mir geht es gut, danke.", group: "estar", tag: "Befinden", hint: "Die Person antwortet auf die Frage nach ihrem Befinden.", rule: "formen" },
    { q: "La farmacia ___ enfrente del banco.", a: [["está"]], de: "Die Apotheke liegt gegenüber der Bank.", group: "estar_ort", tag: "Ort", hint: "Die Lage einer bestimmten Apotheke wird beschrieben.", rule: "alle" },
    { q: "En la nevera ___ mucha fruta.", a: [["hay"]], de: "Im Kühlschrank gibt es viel Obst.", group: "hay", tag: "Existenz", hint: "Die Aussage nennt eine grosse Menge.", rule: "alle" },
    { q: "Tú ___ mi hermano.", a: [["eres"]], de: "Du bist mein Bruder.", group: "ser", tag: "Familie", hint: "Die Aussage nennt die Beziehung zwischen zwei Personen.", rule: "formen" },
    { q: "El cielo ___ nublado.", a: [["está"]], de: "Der Himmel ist bewölkt.", group: "estar", tag: "Wetter", hint: "Die Aussage beschreibt das Wetter im Moment.", rule: "alle" },
    { q: "Barcelona ___ junto al mar.", a: [["está"]], de: "Barcelona liegt am Meer.", group: "estar_ort", tag: "Ort", hint: "Es geht um die Lage einer bestimmten Stadt.", rule: "alle" },
    { q: "En el jardín ___ tres árboles.", a: [["hay"]], de: "Im Garten gibt es drei Bäume.", group: "hay", tag: "Existenz", hint: "Die Aussage nennt eine Anzahl von Bäumen.", rule: "alle" },
    { q: "El café ___ barato.", a: [["es"]], de: "Der Kaffee ist günstig.", group: "ser", tag: "Preis", hint: "Die Aussage bewertet den Preis des Kaffees.", rule: "alle" },
    { q: "Ellos ___ nerviosos antes del examen.", a: [["están"]], de: "Sie sind vor der Prüfung nervös.", group: "estar", tag: "Befinden", hint: "Die Aussage beschreibt ein Gefühl vor einer Prüfung.", rule: "alle" },
    { q: "Mis padres ___ en casa.", a: [["están"]], de: "Meine Eltern sind zu Hause.", group: "estar_ort", tag: "Ort", hint: "Der Aufenthaltsort bestimmter Personen wird genannt.", rule: "alle" },
    { q: "En la cocina ___ un gato.", a: [["hay"]], de: "In der Küche gibt es eine Katze.", group: "hay", tag: "Existenz", hint: "Ein Tier wird in diesem Raum neu erwähnt.", rule: "alle" },
    { q: "Este libro ___ interesante.", a: [["es"]], de: "Dieses Buch ist interessant.", group: "ser", tag: "Eigenschaft", hint: "Die Aussage beschreibt eine Eigenschaft des Buches.", rule: "alle" },
    { q: "Nosotros ___ cansados después del viaje.", a: [["estamos"]], de: "Wir sind nach der Reise müde.", group: "estar", tag: "Befinden", hint: "Die Aussage beschreibt, wie es euch nach der Reise geht.", rule: "alle" },
    { q: "La escuela ___ en esta calle.", a: [["está"]], de: "Die Schule liegt in dieser Strasse.", group: "estar_ort", tag: "Ort", hint: "Es geht um die Lage einer bestimmten Schule.", rule: "alle" },
    { q: "En la estación ___ muchos viajeros.", a: [["hay"]], de: "Am Bahnhof gibt es viele Reisende.", group: "hay", tag: "Existenz", hint: "Die Aussage nennt, wer sich am Bahnhof befindet.", rule: "alle" },
    { q: "La mesa ___ roja.", a: [["es"]], de: "Der Tisch ist rot.", group: "ser", tag: "Farbe", hint: "Die Aussage beschreibt die Farbe des Tisches.", rule: "alle" },
    { q: "La ventana ___ cerrada.", a: [["está"]], de: "Das Fenster ist geschlossen.", group: "estar", tag: "Zustand", hint: "Die Aussage beschreibt den momentanen Zustand des Fensters.", rule: "alle" },
    { q: "Los niños ___ en el parque.", a: [["están"]], de: "Die Kinder sind im Park.", group: "estar_ort", tag: "Ort", hint: "Der Aufenthaltsort der bestimmten Kinder wird genannt.", rule: "alle" },
    { q: "En el centro ___ una parada de autobús.", a: [["hay"]], de: "Im Zentrum gibt es eine Bushaltestelle.", group: "hay", tag: "Existenz", hint: "Eine Bushaltestelle wird neu erwähnt.", rule: "alle" },
    { q: "Mi cumpleaños ___ en mayo.", a: [["es"]], de: "Mein Geburtstag ist im Mai.", group: "ser", tag: "Datum", hint: "Der Monat eines besonderen Tages wird genannt.", rule: "alle" },
    { q: "Él ___ casado.", a: [["está"]], de: "Er ist verheiratet.", group: "estar", tag: "Familienstand", hint: "Die Aussage nennt seinen aktuellen Familienstand.", rule: "alle" },
    { q: "El autobús ___ en la parada.", a: [["está"]], de: "Der Bus ist an der Haltestelle.", group: "estar_ort", tag: "Ort", hint: "Es geht um den Ort des bestimmten Busses.", rule: "alle" },
    { q: "En mi pueblo ___ una escuela pequeña.", a: [["hay"]], de: "In meinem Dorf gibt es eine kleine Schule.", group: "hay", tag: "Existenz", hint: "Eine Schule wird als vorhanden eingeführt.", rule: "alle" },
    { q: "¿Quién ___ ese chico?", a: [["es"]], de: "Wer ist dieser Junge?", group: "ser", tag: "Identität", hint: "Die Frage will wissen, wer eine Person ist.", rule: "alle" },
    { q: "Tú ___ enfermo y necesitas descansar.", a: [["estás"]], de: "Du bist krank und brauchst Ruhe.", group: "estar", tag: "Befinden", hint: "Die Aussage beschreibt deinen Gesundheitszustand.", rule: "alle" },
    { q: "La biblioteca ___ detrás del ayuntamiento.", a: [["está"]], de: "Die Bibliothek liegt hinter dem Rathaus.", group: "estar_ort", tag: "Ort", hint: "Es geht um die Lage einer bestimmten Bibliothek.", rule: "alle" },
    { q: "En la caja ___ cinco lápices.", a: [["hay"]], de: "In der Schachtel gibt es fünf Bleistifte.", group: "hay", tag: "Existenz", hint: "Die Aussage nennt, wie viele Bleistifte vorhanden sind.", rule: "alle" },
    { q: "¿Vosotros ___ españoles?", a: [["sois"]], de: "Seid ihr Spanier?", group: "ser", tag: "Nationalität", hint: "Die Frage erkundigt sich nach eurer Nationalität.", rule: "formen" },
    { q: "La reunión ___ a las seis.", a: [["es"]], de: "Die Sitzung ist um sechs Uhr.", group: "ser", tag: "Uhrzeit", hint: "Die Uhrzeit eines geplanten Ereignisses wird genannt.", rule: "alle" },
    { q: "Las ventanas ___ abiertas.", a: [["están"]], de: "Die Fenster sind offen.", group: "estar", tag: "Zustand", hint: "Die Aussage beschreibt den Zustand der Fenster.", rule: "alle" },
    { q: "El profesor ___ amable.", a: [["es"]], de: "Der Lehrer ist freundlich.", group: "ser", tag: "Eigenschaft", hint: "Die Aussage beschreibt eine persönliche Eigenschaft.", rule: "alle" },
    { q: "Ahora ___ las tres.", a: [["son"]], de: "Jetzt ist es drei Uhr.", group: "ser", tag: "Uhrzeit", hint: "Die aktuelle Uhrzeit wird genannt.", rule: "alle" },
    { q: "Nosotros ___ estudiantes de español.", a: [["somos"]], de: "Wir sind Spanischstudierende.", group: "ser", tag: "Beruf", hint: "Die Aussage nennt, was wir sind.", rule: "formen" },
    { q: "Los zapatos ___ veinte euros.", a: [["son"]], de: "Die Schuhe kosten zwanzig Euro.", group: "ser", tag: "Preis", hint: "Der Preis eines Gegenstands wird genannt.", rule: "alle" },
    { q: "El precio del pan ___ dos euros.", a: [["es"]], de: "Der Preis des Brotes beträgt zwei Euro.", group: "ser", tag: "Preis", hint: "Die Aussage nennt den Preis eines Lebensmittels.", rule: "alle" },
    { q: "Mi abuelo ___ de Sevilla.", a: [["es"]], de: "Mein Grossvater stammt aus Sevilla.", group: "ser", tag: "Herkunft", hint: "Die Herkunft eines Familienmitglieds wird genannt.", rule: "alle" },
    { q: "Yo ___ estudiante.", a: [["soy"]], de: "Ich bin Student.", group: "ser", tag: "Beruf", hint: "Die Person nennt, was sie ist.", rule: "alle" },
    { q: "El reloj ___ nuevo.", a: [["es"]], de: "Die Uhr ist neu.", group: "ser", tag: "Eigenschaft", hint: "Die Aussage beschreibt eine Eigenschaft des Gegenstands.", rule: "alle" },
    { q: "El nombre de la calle ___ Calle Mayor.", a: [["es"]], de: "Der Name der Strasse ist Calle Mayor.", group: "ser", tag: "Name", hint: "Die Aussage nennt die Bezeichnung einer Strasse.", rule: "alle" },
    { q: "En el hotel ___ muchas habitaciones.", a: [["hay"]], de: "Im Hotel gibt es viele Zimmer.", group: "hay", tag: "Existenz", hint: "Die Aussage nennt eine grosse Anzahl von Räumen.", rule: "alle" },
    { q: "No ___ ningún banco en esta calle.", a: [["hay"]], de: "In dieser Strasse gibt es keine Bank.", group: "hay", tag: "Existenz", hint: "Die Aussage verneint, dass sich dort eine Bank befindet.", rule: "alle" },
    { q: "En la mesa ___ un vaso y dos platos.", a: [["hay"]], de: "Auf dem Tisch gibt es ein Glas und zwei Teller.", group: "hay", tag: "Existenz", hint: "Die Aussage führt mehrere Gegenstände ein.", rule: "alle" },
    { q: "En el barrio ___ muchas tiendas pequeñas.", a: [["hay"]], de: "Im Quartier gibt es viele kleine Geschäfte.", group: "hay", tag: "Existenz", hint: "Die Aussage nennt, was in diesem Quartier vorhanden ist.", rule: "alle" }
  ]
};
