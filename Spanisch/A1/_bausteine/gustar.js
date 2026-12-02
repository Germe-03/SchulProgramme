window.TRAINER = {
  id: "gustar",
  title: "gustar üben",
  intro: "Rellena los huecos. Escribe con minúsculas y sin signos de puntuación. (+) significa: a mí también me gusta; (−) significa: a mí no me gusta.",
  introDe: "Fülle die Lücken aus. Schreibe klein und ohne Satzzeichen. (+) bedeutet: Ich mag es auch; (−) bedeutet: Ich mag es nicht.",
  keys: "áéíóúñü¿¡",
  modes: [
    { id: "mix", label: "Mix (20 zufällige)", pick: 20 },
    { id: "form", label: "gusta oder gustan", pick: 0, groups: ["form"] },
    { id: "pron", label: "me, te, le, nos, os, les", pick: 0, groups: ["pron"] },
    { id: "reac", label: "también, tampoco, sí, no", pick: 0, groups: ["reac"] },
    { id: "all", label: "Alle", pick: 0 }
  ],
  rules: {
    form: "<b>gusta oder gustan:</b> gusta steht bei einem Nomen in der Einzahl und bei Infinitiven; gustan steht bei Nomen in der Mehrzahl. Auch encanta/encantan und interesa/interesan richten sich danach: Me gusta leer; Me gustan los libros.",
    pron: "<b>Pronomen:</b> me, te, le, nos, os, les zeigen, wem etwas gefällt: A mí me gusta; A Juan le gustan los perros.",
    reac: "<b>Reaktionen:</b> también bedeutet «auch», tampoco «auch nicht», sí «doch» und no «nein/nicht»: —Me gusta. —A mí también.",
    betonung: "<b>Betonung und Klarheit:</b> a mí, a ti, a él, a ella, a nosotros und a vosotros betonen oder klären, wer gemeint ist: A mí me gusta el café."
  },
  "pools": {
    "form": [
      [
        "Verbform",
        [
          "gusta",
          "gustan",
          "interesa",
          "interesan",
          "encanta",
          "encantan"
        ]
      ]
    ],
    "pron": [
      [
        "Pronomen",
        [
          "me",
          "te",
          "le",
          "nos",
          "os",
          "les"
        ]
      ]
    ],
    "reac": [
      [
        "Reaktionen",
        [
          "también",
          "tampoco",
          "sí",
          "no"
        ]
      ]
    ],
    "*": [
      [
        "Verbform",
        [
          "gusta",
          "gustan",
          "interesa",
          "interesan",
          "encanta",
          "encantan"
        ]
      ],
      [
        "Pronomen",
        [
          "me",
          "te",
          "le",
          "nos",
          "os",
          "les"
        ]
      ],
      [
        "Reaktionen",
        [
          "también",
          "tampoco",
          "sí",
          "no"
        ]
      ]
    ]
  },
  items: [
    { q: "Me ___ el chocolate.", a: [["gusta"]], de: "Ich mag Schokolade.", group: "form", tag: "Einzahl oder Mehrzahl?", hint: "Achte darauf, ob das Nomen im Singular oder Plural steht.", rule: "form" },
    { q: "Te ___ las fresas.", a: [["gustan"]], de: "Du magst Erdbeeren.", group: "form", tag: "Einzahl oder Mehrzahl?", hint: "Achte auf die Endung des Nomens.", rule: "form" },
    { q: "A Laura le ___ leer.", a: [["gusta"]], de: "Laura liest gern.", group: "form", tag: "Einzahl oder Mehrzahl?", hint: "Hier folgt auf das Verb ein Infinitiv.", rule: "form" },
    { q: "A mis padres les ___ viajar.", a: [["gusta"]], de: "Meine Eltern reisen gern.", group: "form", tag: "Einzahl oder Mehrzahl?", hint: "Ein Infinitiv steht hier als Ergänzung.", rule: "form" },
    { q: "A nosotros nos ___ los perros.", a: [["gustan"]], de: "Wir mögen Hunde.", group: "form", tag: "Einzahl oder Mehrzahl?", hint: "Das Nomen steht in der Mehrzahl.", rule: "form" },
    { q: "A Juan no le ___ las matemáticas.", a: [["gustan"]], de: "Juan mag Mathematik nicht.", group: "form", tag: "Einzahl oder Mehrzahl?", hint: "Achte auf die Form des Fachs im Spanischen.", rule: "form" },
    { q: "Me ___ cantar y bailar.", a: [["gusta"]], de: "Ich singe und tanze gern.", group: "form", tag: "Einzahl oder Mehrzahl?", hint: "Auch zwei Infinitive zusammen bilden hier die Ergänzung.", rule: "form" },
    { q: "A Marta le ___ los libros.", a: [["gustan"]], de: "Marta mag Bücher.", group: "form", tag: "Einzahl oder Mehrzahl?", hint: "Das Nomen steht im Plural.", rule: "form" },
    { q: "Nos ___ la música española.", a: [["gusta"]], de: "Wir mögen spanische Musik.", group: "form", tag: "Einzahl oder Mehrzahl?", hint: "Das Nomen steht im Singular.", rule: "form" },
    { q: "¿Te ___ los deportes?", a: [["gustan"]], de: "Magst du Sport?", group: "form", tag: "Einzahl oder Mehrzahl?", hint: "Achte darauf, wie das Nomen im Spanischen lautet.", rule: "form" },
    { q: "A mis amigos les ___ la pizza.", a: [["gusta"]], de: "Meine Freunde mögen Pizza.", group: "form", tag: "Einzahl oder Mehrzahl?", hint: "Das Nomen steht im Singular.", rule: "form" },
    { q: "A Pablo le ___ los videojuegos.", a: [["gustan"]], de: "Pablo mag Videospiele.", group: "form", tag: "Einzahl oder Mehrzahl?", hint: "Das Nomen steht in der Mehrzahl.", rule: "form" },
    { q: "Me ___ la historia. (interesar)", a: [["interesa"]], de: "Ich interessiere mich für Geschichte.", group: "form", tag: "Einzahl oder Mehrzahl?", hint: "Das Fach steht im Singular.", rule: "form" },
    { q: "A Ana le ___ los museos. (interesar)", a: [["interesan"]], de: "Ana interessiert sich für Museen.", group: "form", tag: "Einzahl oder Mehrzahl?", hint: "Achte auf die Zahl des Nomens.", rule: "form" },
    { q: "A mis tíos les ___ mucho el fútbol. (encantar)", a: [["encanta"]], de: "Sie lieben Fussball sehr.", group: "form", tag: "Einzahl oder Mehrzahl?", hint: "Das Nomen steht im Singular.", rule: "form" },
    { q: "A nosotros nos ___ las películas de aventuras. (encantar)", a: [["encantan"]], de: "Wir lieben Abenteuerfilme.", group: "form", tag: "Einzahl oder Mehrzahl?", hint: "Das Nomen steht im Plural.", rule: "form" },

    { q: "A mí ___ gusta el arroz.", a: [["me"]], de: "Ich mag Reis.", group: "pron", tag: "Wer mag?", hint: "Wähle das Pronomen, das zur genannten Person passt.", rule: "pron" },
    { q: "A ti ___ gustan las manzanas.", a: [["te"]], de: "Du magst Äpfel.", group: "pron", tag: "Wer mag?", hint: "Achte darauf, welche Person angesprochen wird.", rule: "pron" },
    { q: "A Elena ___ gusta el helado.", a: [["le"]], de: "Elena mag Glace.", group: "pron", tag: "Wer mag?", hint: "Für eine einzelne Person ausserhalb des Gesprächs gibt es ein passendes Pronomen.", rule: "pron" },
    { q: "A nosotros ___ gusta nadar.", a: [["nos"]], de: "Wir schwimmen gern.", group: "pron", tag: "Wer mag?", hint: "Die genannte Gruppe schliesst die sprechende Person ein.", rule: "pron" },
    { q: "A vosotros ___ gustan los bocadillos.", a: [["os"]], de: "Ihr mögt belegte Brote.", group: "pron", tag: "Wer mag?", hint: "Verwendet wird die Anrede für mehrere Personen in Spanien.", rule: "pron" },
    { q: "A mis abuelos ___ gusta el café.", a: [["les"]], de: "Meine Grosseltern mögen Kaffee.", group: "pron", tag: "Wer mag?", hint: "Die genannte Personengruppe besteht aus mehreren anderen Personen.", rule: "pron" },
    { q: "A mí ___ interesa la geografía.", a: [["me"]], de: "Ich interessiere mich für Geografie.", group: "pron", tag: "Wer interessiert sich?", hint: "Das Pronomen muss zur sprechenden Person passen.", rule: "pron" },
    { q: "A ti ___ interesan los idiomas.", a: [["te"]], de: "Du interessierst dich für Sprachen.", group: "pron", tag: "Wer interessiert sich?", hint: "Achte auf die angesprochene Person.", rule: "pron" },
    { q: "A Sergio ___ encanta el baloncesto.", a: [["le"]], de: "Sergio liebt Basketball.", group: "pron", tag: "Wer mag?", hint: "Sergio ist eine einzelne Person, über die gesprochen wird.", rule: "pron" },
    { q: "A mis primas ___ encantan las novelas.", a: [["les"]], de: "Meine Cousinen lieben Romane.", group: "pron", tag: "Wer mag?", hint: "Das Pronomen bezieht sich auf mehrere Personen.", rule: "pron" },
    { q: "A nosotros ___ interesa el arte.", a: [["nos"]], de: "Wir interessieren uns für Kunst.", group: "pron", tag: "Wer interessiert sich?", hint: "Die sprechende Person gehört zur genannten Gruppe.", rule: "pron" },
    { q: "A vosotros ___ interesan los videojuegos.", a: [["os"]], de: "Ihr interessiert euch für Videospiele.", group: "pron", tag: "Wer interessiert sich?", hint: "Hier wird eine Gruppe in Spanien angesprochen.", rule: "pron" },

    { q: "A mí ___ el queso.", a: [["me gusta"]], de: "Ich mag Käse.", group: "full", tag: "Wer mag was?", hint: "Ergänze das Pronomen und die passende Verbform.", rule: "betonung" },
    { q: "A ti ___ las naranjas.", a: [["te gustan"]], de: "Du magst Orangen.", group: "full", tag: "Wer mag was?", hint: "Ergänze das Pronomen und achte auf die Zahl des Nomens.", rule: "betonung" },
    { q: "A Elena ___ bailar.", a: [["le gusta"]], de: "Elena tanzt gern.", group: "full", tag: "Wer mag was?", hint: "Die Ergänzung nach der Lücke ist ein Infinitiv.", rule: "betonung" },
    { q: "A nosotros ___ los animales.", a: [["nos gustan"]], de: "Wir mögen Tiere.", group: "full", tag: "Wer mag was?", hint: "Ergänze das Pronomen für die Gruppe und beachte den Plural.", rule: "betonung" },
    { q: "A vosotros ___ cocinar.", a: [["os gusta"]], de: "Ihr kocht gern.", group: "full", tag: "Wer mag was?", hint: "Die Ergänzung ist ein Infinitiv.", rule: "betonung" },
    { q: "A mis hermanas ___ la playa.", a: [["les gusta"]], de: "Meine Schwestern mögen den Strand.", group: "full", tag: "Wer mag was?", hint: "Die genannte Gruppe besteht aus mehreren Personen; das Nomen steht im Singular.", rule: "betonung" },
    { q: "A Carlos ___ los cómics.", a: [["le gustan"]], de: "Carlos mag Comics.", group: "full", tag: "Wer mag was?", hint: "Carlos ist eine einzelne Person; das Nomen steht im Plural.", rule: "betonung" },
    { q: "A mi hermano y a mí ___ viajar.", a: [["nos gusta"]], de: "Mein Bruder und ich reisen gern.", group: "full", tag: "Wer mag was?", hint: "Die genannte Gruppe schliesst die sprechende Person ein; danach folgt ein Infinitiv.", rule: "betonung" },
    { q: "A Marta y a Luis ___ las ciencias.", a: [["les gustan"]], de: "Marta und Luis mögen die Naturwissenschaften.", group: "full", tag: "Wer mag was?", hint: "Mehrere Personen mögen ein Nomen im Plural.", rule: "betonung" },
    { q: "A vosotros ___ la música clásica.", a: [["os encanta"]], de: "Ihr liebt klassische Musik.", group: "full", tag: "Wer mag was?", hint: "Die angesprochene Gruppe ist im Plural; das Nomen steht im Singular.", rule: "betonung" },
    { q: "A mí ___ aprender español.", a: [["me interesa"]], de: "Ich interessiere mich dafür, Spanisch zu lernen.", group: "full", tag: "Wer interessiert sich?", hint: "Das Pronomen passt zur sprechenden Person; danach folgt ein Infinitiv.", rule: "betonung" },
    { q: "A mis padres ___ los viajes.", a: [["les interesan"]], de: "Meine Eltern interessieren sich für Reisen.", group: "full", tag: "Wer interessiert sich?", hint: "Die Personen sind im Plural und auch das Nomen steht im Plural.", rule: "betonung" },

    { q: "—Me gusta el fútbol. —A mí ___. (+)", a: [["también"]], de: "—Ich mag Fussball. —Ich auch.", group: "reac", tag: "Reaktion", hint: "Die andere Person teilt die positive Meinung.", rule: "reac" },
    { q: "—Me gusta bailar. —A mí ___. (−)", a: [["no"]], de: "—Ich tanze gern. —Ich nicht.", group: "reac", tag: "Reaktion", hint: "Die andere Person mag es nicht.", rule: "reac" },
    { q: "—No me gusta el té. —A mí ___. (−)", a: [["tampoco"]], de: "—Ich mag Tee nicht. —Ich auch nicht.", group: "reac", tag: "Reaktion", hint: "Die andere Person teilt die negative Meinung.", rule: "reac" },
    { q: "—No me gustan los gatos. —A mí ___. (+)", a: [["sí"]], de: "—Ich mag Katzen nicht. —Doch, ich schon.", group: "reac", tag: "Reaktion", hint: "Die andere Person widerspricht der negativen Aussage.", rule: "reac" },
    { q: "—Me gustan las fresas. —A mí ___. (+)", a: [["también"]], de: "—Ich mag Erdbeeren. —Ich auch.", group: "reac", tag: "Reaktion", hint: "Die andere Person stimmt der positiven Aussage zu.", rule: "reac" },
    { q: "—Me gusta la lluvia. —A mí ___. (−)", a: [["no"]], de: "—Ich mag Regen. —Ich nicht.", group: "reac", tag: "Reaktion", hint: "Die andere Person hat eine gegenteilige Meinung.", rule: "reac" },
    { q: "—No me gustan las cebollas. —A mí ___. (−)", a: [["tampoco"]], de: "—Ich mag Zwiebeln nicht. —Ich auch nicht.", group: "reac", tag: "Reaktion", hint: "Die andere Person stimmt der negativen Aussage zu.", rule: "reac" },
    { q: "—No me gusta el pescado. —A mí ___. (+)", a: [["sí"]], de: "—Ich mag Fisch nicht. —Doch, ich schon.", group: "reac", tag: "Reaktion", hint: "Die andere Person mag es im Gegensatz zur ersten Person.", rule: "reac" },
    { q: "—Me gusta la música pop. —A mí ___. (+)", a: [["también"]], de: "—Ich mag Popmusik. —Ich auch.", group: "reac", tag: "Reaktion", hint: "Die andere Person drückt Zustimmung aus.", rule: "reac" },
    { q: "—Me gustan los exámenes. —A mí ___. (−)", a: [["no"]], de: "—Ich mag Prüfungen. —Ich nicht.", group: "reac", tag: "Reaktion", hint: "Die andere Person mag die Sache nicht.", rule: "reac" },
    { q: "—No me gusta levantarme temprano. —A mí ___. (−)", a: [["tampoco"]], de: "—Ich stehe nicht gern früh auf. —Ich auch nicht.", group: "reac", tag: "Reaktion", hint: "Die andere Person teilt die negative Meinung.", rule: "reac" },
    { q: "—No me gustan las películas de terror. —A mí ___. (+)", a: [["sí"]], de: "—Ich mag Horrorfilme nicht. —Doch, ich schon.", group: "reac", tag: "Reaktion", hint: "Die andere Person widerspricht und äussert eine positive Meinung.", rule: "reac" },
    { q: "—Me gusta el chocolate. —A mí ___. (+)", a: [["también"]], de: "—Ich mag Schokolade. —Ich auch.", group: "reac", tag: "Reaktion", hint: "Die andere Person empfindet dasselbe.", rule: "reac" },
    { q: "—Me gustan las camisetas azules. —A mí ___. (−)", a: [["no"]], de: "—Ich mag blaue T-Shirts. —Ich nicht.", group: "reac", tag: "Reaktion", hint: "Die andere Person stimmt nicht zu.", rule: "reac" },
    { q: "—No me gusta la historia. —A mí ___. (−)", a: [["tampoco"]], de: "—Ich mag Geschichte nicht. —Ich auch nicht.", group: "reac", tag: "Reaktion", hint: "Die andere Person teilt die Abneigung.", rule: "reac" },
    { q: "—No me gustan los lunes. —A mí ___. (+)", a: [["sí"]], de: "—Ich mag Montage nicht. —Doch, ich schon.", group: "reac", tag: "Reaktion", hint: "Die andere Person vertritt die gegenteilige Meinung.", rule: "reac" }
  ]
};
