window.TRAINER = {
  id: "posesivos",
  title: "Possessiv und Demonstrativ üben",
  intro: "Completa los huecos con el posesivo o el demostrativo correcto.",
  introDe: "Fülle die Lücken mit dem passenden Possessiv- oder Demonstrativbegleiter.",
  keys: "áéíóúñü¿¡",
  modes: [
    { id: "mix", label: "Mix (20 zufällige)", pick: 20 },
    { id: "pos", label: "Nur mi, tu, su …", pick: 0, groups: ["posesivo"] },
    { id: "dem", label: "Nur este, esta …", pick: 0, groups: ["demostrativo"] },
    { id: "all", label: "Alle", pick: 0 }
  ],
  rules: {
    poss: "<b>Besitzwörter:</b> yo: mi, mis · tú: tu, tus · él, ella, usted, ellos: su, sus · nosotros: nuestro, nuestra, nuestros, nuestras · vosotros: vuestro, vuestra, vuestros, vuestras. Bei mi, tu und su zählt nur ein oder mehrere Dinge, bei nuestro und vuestro auch das Geschlecht des Nomens.",
    dem: "<b>Hinweiswörter:</b> este, esta, estos, estas stehen vor einem Nomen und passen sich Zahl und Geschlecht an (este libro, estas camisetas). Esto steht ohne Nomen und ist neutral (¿Qué es esto?)."
  },
  "pools": {
    "pos": [
      [
        "Besitzwörter",
        [
          "mi",
          "mis",
          "tu",
          "tus",
          "su",
          "sus",
          "nuestro",
          "nuestra",
          "nuestros",
          "nuestras",
          "vuestro",
          "vuestra",
          "vuestros",
          "vuestras"
        ]
      ]
    ],
    "dem": [
      [
        "Hinweiswörter",
        [
          "este",
          "esta",
          "estos",
          "estas",
          "esto"
        ]
      ]
    ],
    "*": [
      [
        "Besitzwörter",
        [
          "mi",
          "mis",
          "tu",
          "tus",
          "su",
          "sus",
          "nuestro",
          "nuestra",
          "nuestros",
          "nuestras",
          "vuestro",
          "vuestra",
          "vuestros",
          "vuestras"
        ]
      ],
      [
        "Hinweiswörter",
        [
          "este",
          "esta",
          "estos",
          "estas",
          "esto"
        ]
      ]
    ]
  },
  items: [
    {
      q: "(yo) ___ madre vive en Sevilla.",
      a: [["mi"]],
      de: "Meine Mutter lebt in Sevilla.",
      group: "posesivo",
      tag: "Besitzer: ich",
      hint: "Das Nomen steht im Singular.",
      rule: "poss"
    },
    {
      q: "(yo) ___ hermanos estudian en Madrid.",
      a: [["mis"]],
      de: "Meine Brüder lernen in Madrid.",
      group: "posesivo",
      tag: "Mehrzahl",
      hint: "Der Besitzer spricht über sich selbst.",
      rule: "poss"
    },
    {
      q: "(yo) ___ habitación tiene una ventana grande.",
      a: [["mi"]],
      de: "Mein Zimmer hat ein grosses Fenster.",
      group: "posesivo",
      tag: "Ein Zimmer",
      hint: "Das Nomen ist weiblich und steht im Singular.",
      rule: "poss"
    },
    {
      q: "(yo) ___ libros están en la mesa.",
      a: [["mis"]],
      de: "Meine Bücher liegen auf dem Tisch.",
      group: "posesivo",
      tag: "Mehrere Bücher",
      hint: "Der Besitzer spricht über sich selbst.",
      rule: "poss"
    },
    {
      q: "(tú) ___ padre trabaja en un hospital.",
      a: [["tu"]],
      de: "Dein Vater arbeitet in einem Spital.",
      group: "posesivo",
      tag: "Besitzer: du",
      hint: "Das Nomen steht im Singular.",
      rule: "poss"
    },
    {
      q: "(tú) ___ primas viven cerca.",
      a: [["tus"]],
      de: "Deine Cousinen wohnen in der Nähe.",
      group: "posesivo",
      tag: "Mehrzahl",
      hint: "Der Besitzer wird direkt angesprochen.",
      rule: "poss"
    },
    {
      q: "(tú) ___ chaqueta es azul.",
      a: [["tu"]],
      de: "Deine Jacke ist blau.",
      group: "posesivo",
      tag: "Ein Kleidungsstück",
      hint: "Das Nomen steht im Singular.",
      rule: "poss"
    },
    {
      q: "(tú) ___ zapatos son nuevos.",
      a: [["tus"]],
      de: "Deine Schuhe sind neu.",
      group: "posesivo",
      tag: "Mehrere Schuhe",
      hint: "Der Besitzer wird direkt angesprochen.",
      rule: "poss"
    },
    {
      q: "(yo) ___ uniforme está limpio.",
      a: [["mi"]],
      de: "Meine Uniform ist sauber.",
      group: "posesivo",
      tag: "Ein Kleidungsstück",
      hint: "Das Nomen steht im Singular.",
      rule: "poss"
    },
    {
      q: "(tú) ___ cuadernos están en la mochila.",
      a: [["tus"]],
      de: "Deine Hefte sind im Rucksack.",
      group: "posesivo",
      tag: "Schulsachen",
      hint: "Der Besitzer wird direkt angesprochen.",
      rule: "poss"
    },
    {
      q: "(yo) ___ abuelos viven en Valencia.",
      a: [["mis"]],
      de: "Meine Grosseltern wohnen in Valencia.",
      group: "posesivo",
      tag: "Familie",
      hint: "Das Nomen steht im Plural.",
      rule: "poss"
    },
    {
      q: "(tú) ___ mochila es verde.",
      a: [["tu"]],
      de: "Dein Rucksack ist grün.",
      group: "posesivo",
      tag: "Ein Schulgegenstand",
      hint: "Das Nomen steht im Singular.",
      rule: "poss"
    },
    {
      q: "(él) ___ hermana estudia medicina.",
      a: [["su"]],
      de: "Seine Schwester studiert Medizin.",
      group: "posesivo",
      tag: "Besitzer: er",
      hint: "Es geht um eine einzelne Person aus der Familie.",
      rule: "poss"
    },
    {
      q: "(ella) ___ padres viven en Zaragoza.",
      a: [["sus"]],
      de: "Ihre Eltern wohnen in Saragossa.",
      group: "posesivo",
      tag: "Besitzerin: sie",
      hint: "Das Nomen steht im Plural.",
      rule: "poss"
    },
    {
      q: "(usted) ___ casa es muy bonita.",
      a: [["su"]],
      de: "Ihr Haus ist sehr schön.",
      group: "posesivo",
      tag: "Höfliche Anrede",
      hint: "Das Nomen steht im Singular.",
      rule: "poss"
    },
    {
      q: "(ellos) ___ padre es médico.",
      a: [["su"]],
      de: "Ihr Vater ist Arzt.",
      group: "posesivo",
      tag: "Besitzer: sie",
      hint: "Die Besitzer sind mehrere Personen; das Nomen steht im Singular.",
      rule: "poss"
    },
    {
      q: "(ellas) ___ camisetas son blancas.",
      a: [["sus"]],
      de: "Ihre T-Shirts sind weiss.",
      group: "posesivo",
      tag: "Besitzerinnen: sie",
      hint: "Das Nomen steht im Plural.",
      rule: "poss"
    },
    {
      q: "(ustedes) ___ habitación está ordenada.",
      a: [["su"]],
      de: "Ihr Zimmer ist aufgeräumt.",
      group: "posesivo",
      tag: "Höfliche Anrede",
      hint: "Die Besitzer werden mit ustedes angesprochen; das Nomen steht im Singular.",
      rule: "poss"
    },
    {
      q: "(él) ___ pantalones son negros.",
      a: [["sus"]],
      de: "Seine Hosen sind schwarz.",
      group: "posesivo",
      tag: "Kleidung",
      hint: "Das Nomen steht im Plural.",
      rule: "poss"
    },
    {
      q: "(ella) ___ colegio está en el centro.",
      a: [["su"]],
      de: "Ihre Schule ist im Zentrum.",
      group: "posesivo",
      tag: "Besitzerin: sie",
      hint: "Das Nomen steht im Singular.",
      rule: "poss"
    },
    {
      q: "(ellos) ___ hijas van a clase.",
      a: [["sus"]],
      de: "Ihre Töchter gehen zum Unterricht.",
      group: "posesivo",
      tag: "Familie",
      hint: "Das Nomen steht im Plural.",
      rule: "poss"
    },
    {
      q: "(ustedes) ___ libros están en la mesa.",
      a: [["sus"]],
      de: "Ihre Bücher liegen auf dem Tisch.",
      group: "posesivo",
      tag: "Schulsachen",
      hint: "Das Nomen steht im Plural.",
      rule: "poss"
    },
    {
      q: "(nosotros) ___ casa tiene un balcón.",
      a: [["nuestra"]],
      de: "Unser Haus hat einen Balkon.",
      group: "posesivo",
      tag: "Wohnung",
      hint: "Das Nomen ist weiblich und steht im Singular.",
      rule: "poss"
    },
    {
      q: "(nosotros) ___ hermanos son altos.",
      a: [["nuestros"]],
      de: "Unsere Brüder sind gross.",
      group: "posesivo",
      tag: "Familie",
      hint: "Das Nomen ist männlich und steht im Plural.",
      rule: "poss"
    },
    {
      q: "(nosotros) ___ madre cocina muy bien.",
      a: [["nuestra"]],
      de: "Unsere Mutter kocht sehr gut.",
      group: "posesivo",
      tag: "Familie",
      hint: "Das Nomen ist weiblich und steht im Singular.",
      rule: "poss"
    },
    {
      q: "(nosotros) ___ cuadernos están en clase.",
      a: [["nuestros"]],
      de: "Unsere Hefte sind im Klassenzimmer.",
      group: "posesivo",
      tag: "Schulsachen",
      hint: "Das Nomen ist männlich und steht im Plural.",
      rule: "poss"
    },
    {
      q: "(nosotros) ___ chaquetas son rojas.",
      a: [["nuestras"]],
      de: "Unsere Jacken sind rot.",
      group: "posesivo",
      tag: "Kleidung",
      hint: "Das Nomen ist weiblich und steht im Plural.",
      rule: "poss"
    },
    {
      q: "(nosotros) ___ piso es pequeño.",
      a: [["nuestro"]],
      de: "Unsere Wohnung ist klein.",
      group: "posesivo",
      tag: "Wohnung",
      hint: "Das Nomen ist männlich und steht im Singular.",
      rule: "poss"
    },
    {
      q: "(vosotros) ___ habitación es luminosa.",
      a: [["vuestra"]],
      de: "Euer Zimmer ist hell.",
      group: "posesivo",
      tag: "Wohnung",
      hint: "Das Nomen ist weiblich und steht im Singular.",
      rule: "poss"
    },
    {
      q: "(vosotros) ___ padres trabajan en Madrid.",
      a: [["vuestros"]],
      de: "Eure Eltern arbeiten in Madrid.",
      group: "posesivo",
      tag: "Familie",
      hint: "Das Nomen ist männlich und steht im Plural.",
      rule: "poss"
    },
    {
      q: "(vosotros) ___ camiseta está en el armario.",
      a: [["vuestra"]],
      de: "Euer T-Shirt ist im Schrank.",
      group: "posesivo",
      tag: "Kleidung",
      hint: "Das Nomen ist weiblich und steht im Singular.",
      rule: "poss"
    },
    {
      q: "(vosotros) ___ zapatos están limpios.",
      a: [["vuestros"]],
      de: "Eure Schuhe sind sauber.",
      group: "posesivo",
      tag: "Kleidung",
      hint: "Das Nomen ist männlich und steht im Plural.",
      rule: "poss"
    },
    {
      q: "(vosotros) ___ profesora es simpática.",
      a: [["vuestra"]],
      de: "Eure Lehrerin ist sympathisch.",
      group: "posesivo",
      tag: "Schule",
      hint: "Das Nomen ist weiblich und steht im Singular.",
      rule: "poss"
    },
    {
      q: "(vosotros) ___ libros son interesantes.",
      a: [["vuestros"]],
      de: "Eure Bücher sind interessant.",
      group: "posesivo",
      tag: "Schulsachen",
      hint: "Das Nomen ist männlich und steht im Plural.",
      rule: "poss"
    },
    {
      q: "___ libro está aquí, junto a mí.",
      a: [["este"]],
      de: "Dieses Buch ist hier, neben mir.",
      group: "demostrativo",
      tag: "Nah beim Sprecher",
      hint: "Das Nomen ist männlich und steht im Singular.",
      rule: "dem"
    },
    {
      q: "___ mesa es de madera.",
      a: [["esta"]],
      de: "Dieser Tisch ist aus Holz.",
      group: "demostrativo",
      tag: "Nah beim Sprecher",
      hint: "Das Nomen ist weiblich und steht im Singular.",
      rule: "dem"
    },
    {
      q: "___ cuadernos son para clase.",
      a: [["estos"]],
      de: "Diese Hefte sind für den Unterricht.",
      group: "demostrativo",
      tag: "Nah beim Sprecher",
      hint: "Das Nomen ist männlich und steht im Plural.",
      rule: "dem"
    },
    {
      q: "___ ventanas dan al patio.",
      a: [["estas"]],
      de: "Diese Fenster gehen zum Innenhof.",
      group: "demostrativo",
      tag: "Nah beim Sprecher",
      hint: "Das Nomen ist weiblich und steht im Plural.",
      rule: "dem"
    },
    {
      q: "Mira ___ jersey que llevo puesto.",
      a: [["este"]],
      de: "Schau diesen Pullover an, den ich anhabe.",
      group: "demostrativo",
      tag: "Kleidung",
      hint: "Das Kleidungsstück ist beim Sprecher.",
      rule: "dem"
    },
    {
      q: "___ falda combina con la camiseta.",
      a: [["esta"]],
      de: "Dieser Rock passt zum T-Shirt.",
      group: "demostrativo",
      tag: "Kleidung",
      hint: "Das Nomen ist weiblich und steht im Singular.",
      rule: "dem"
    },
    {
      q: "___ pantalones son de mi hermano.",
      a: [["estos"]],
      de: "Diese Hosen gehören meinem Bruder.",
      group: "demostrativo",
      tag: "Kleidung",
      hint: "Das Nomen ist männlich und steht im Plural.",
      rule: "dem"
    },
    {
      q: "___ camisetas son de algodón.",
      a: [["estas"]],
      de: "Diese T-Shirts sind aus Baumwolle.",
      group: "demostrativo",
      tag: "Kleidung",
      hint: "Das Nomen ist weiblich und steht im Plural.",
      rule: "dem"
    },
    {
      q: "___ lápiz es mío.",
      a: [["este"]],
      de: "Dieser Bleistift gehört mir.",
      group: "demostrativo",
      tag: "Schulsachen",
      hint: "Das Nomen ist männlich und steht im Singular.",
      rule: "dem"
    },
    {
      q: "___ regla mide treinta centímetros.",
      a: [["esta"]],
      de: "Dieses Lineal ist dreissig Zentimeter lang.",
      group: "demostrativo",
      tag: "Schulsachen",
      hint: "Das Nomen ist weiblich und steht im Singular.",
      rule: "dem"
    },
    {
      q: "___ bolígrafos escriben bien.",
      a: [["estos"]],
      de: "Diese Kugelschreiber schreiben gut.",
      group: "demostrativo",
      tag: "Schulsachen",
      hint: "Das Nomen ist männlich und steht im Plural.",
      rule: "dem"
    },
    {
      q: "___ mochilas son de mis compañeras.",
      a: [["estas"]],
      de: "Diese Rucksäcke gehören meinen Mitschülerinnen.",
      group: "demostrativo",
      tag: "Schulsachen",
      hint: "Das Nomen ist weiblich und steht im Plural.",
      rule: "dem"
    },
    {
      q: "___ sofá está en el salón.",
      a: [["este"]],
      de: "Dieses Sofa steht im Wohnzimmer.",
      group: "demostrativo",
      tag: "Wohnung",
      hint: "Das Nomen ist männlich und steht im Singular.",
      rule: "dem"
    },
    {
      q: "___ cocina es pequeña.",
      a: [["esta"]],
      de: "Diese Küche ist klein.",
      group: "demostrativo",
      tag: "Wohnung",
      hint: "Das Nomen ist weiblich und steht im Singular.",
      rule: "dem"
    },
    {
      q: "___ armarios son nuevos.",
      a: [["estos"]],
      de: "Diese Schränke sind neu.",
      group: "demostrativo",
      tag: "Wohnung",
      hint: "Das Nomen ist männlich und steht im Plural.",
      rule: "dem"
    },
    {
      q: "___ habitaciones tienen balcón.",
      a: [["estas"]],
      de: "Diese Zimmer haben einen Balkon.",
      group: "demostrativo",
      tag: "Wohnung",
      hint: "Das Nomen ist weiblich und steht im Plural.",
      rule: "dem"
    },
    {
      q: "___ abuelo vive en el piso de arriba.",
      a: [["este"]],
      de: "Dieser Grossvater wohnt in der oberen Wohnung.",
      group: "demostrativo",
      tag: "Familie",
      hint: "Das Nomen ist männlich und steht im Singular.",
      rule: "dem"
    },
    {
      q: "___ primas van al colegio.",
      a: [["estas"]],
      de: "Diese Cousinen gehen zur Schule.",
      group: "demostrativo",
      tag: "Familie",
      hint: "Das Nomen ist weiblich und steht im Plural.",
      rule: "dem"
    },
    {
      q: "___ camiseta es roja y ___ pantalones son negros.",
      a: [["esta"], ["estos"]],
      de: "Dieses T-Shirt ist rot und diese Hose ist schwarz.",
      group: "demostrativo",
      tag: "Kleidung",
      hint: "Schau bei jeder Lücke auf Geschlecht und Zahl des Nomens danach.",
      rule: "dem"
    },
    {
      q: "___ libro y ___ cuaderno están en mi mesa.",
      a: [["este"], ["este"]],
      de: "Dieses Buch und dieses Heft liegen auf meinem Tisch.",
      group: "demostrativo",
      tag: "Schulsachen",
      hint: "Beide Nomen sind männlich und stehen im Singular.",
      rule: "dem"
    },
    {
      q: "¿Qué es ___?",
      a: [["esto"]],
      de: "Was ist das?",
      group: "demostrativo",
      tag: "Ohne Nomen",
      hint: "Hier fragst du nach etwas, ohne ein Nomen zu nennen.",
      rule: "dem"
    },
    {
      q: "No sé qué es ___.",
      a: [["esto"]],
      de: "Ich weiss nicht, was das ist.",
      group: "demostrativo",
      tag: "Ohne Nomen",
      hint: "Der Satz bezieht sich auf eine Sache, deren Name nicht genannt wird.",
      rule: "dem"
    },
    {
      q: "¿Puedes mirar ___?",
      a: [["esto"]],
      de: "Kannst du dir das ansehen?",
      group: "demostrativo",
      tag: "Ohne Nomen",
      hint: "Nach der Lücke folgt kein Nomen.",
      rule: "dem"
    },
    {
      q: "___ es muy fácil.",
      a: [["esto"]],
      de: "Das ist sehr einfach.",
      group: "demostrativo",
      tag: "Ohne Nomen",
      hint: "Der Begleiter steht hier allein und verweist auf eine Sache.",
      rule: "dem"
    }
  ]
};
