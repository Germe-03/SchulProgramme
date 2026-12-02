window.TRAINER = {
  "id": "lectura",
  "title": "Lesetexte üben",
  "intro": "Lee el texto y elige la respuesta correcta para cada pregunta. Las respuestas no están escritas igual que en el texto: tienes que entender el sentido. Después de comprobar ves la solución y las partes del texto que ayudan.",
  "introDe": "Lies den Text und wähle bei jeder Frage die richtige Antwort. Die Antworten stehen meist nicht wörtlich im Text: Du musst verstehen, was gemeint ist. Nach dem Prüfen siehst du die Lösung und die Stellen im Text, die dazu passen.",
  "keys": "áéíóúñü¿¡",
  "modes": [
    {
      "id": "mix",
      "label": "5 zufällige Texte",
      "pick": 5
    },
    {
      "id": "all",
      "label": "Alle Texte",
      "pick": 0
    }
  ],
  "rules": {
    "fragen_zuerst": "<b>Fragen zuerst:</b> Lies die Fragen, bevor du den Text liest, und suche nach Namen, Orten oder Zahlen.",
    "schluesselwoerter": "<b>Schlüsselwörter:</b> Markiere wichtige Wörter in der Frage und finde gleiche oder ähnliche Wörter im Text.",
    "vf": "<b>Verdadero/falso:</b> Prüfe jede Aussage genau, besonders kleine Wörter wie no, nunca und siempre.",
    "sinonimos": "<b>Gleicher Sinn, andere Wörter:</b> Die Antwort steht oft mit anderen Wörtern im Text, zum Beispiel junto a = al lado de, a pie = andando, quince = 15. Suche den Sinn, nicht das gleiche Wort.",
    "schlussfolgern": "<b>Nachdenken:</b> Manche Antworten stehen nicht direkt im Text, du kannst sie aber ausrechnen oder schliessen, zum Beispiel aus zwei Uhrzeiten oder zwei Altersangaben."
  },
  "items": [
    {
      "text": "Hola, me llamo Lucía y tengo dieciséis años. Soy de Valencia, pero ahora vivo en Madrid con mi madre. Estudio español e inglés en el instituto. En mi clase hay veinte alumnos y mi profesora se llama Ana.\nY tú, Pablo, ¿cómo estás? Yo estoy muy bien. Mi número de teléfono es 612 345 789 y mi dirección es calle Mayor, 18. Me gusta la música, pero no me gusta bailar. ¡Hasta pronto!",
      "q": "1. ¿De dónde es Lucía? ___\n2. ¿Cuántos años tiene Lucía? ___\n3. ¿Con quién vive Lucía ahora en Madrid? ___\n4. ¿Cuántos estudiantes hay en su clase? ___\n5. A Lucía no le gusta bailar. ___",
      "a": [
        [
          "de Valencia"
        ],
        [
          "16 años"
        ],
        [
          "con su madre"
        ],
        [
          "20 estudiantes"
        ],
        [
          "verdadero"
        ]
      ],
      "opts": [
        [
          "de Madrid",
          "de Valencia",
          "de Sevilla"
        ],
        [
          "14 años",
          "16 años",
          "18 años"
        ],
        [
          "con su madre",
          "con su profesora Ana",
          "con su amigo Pablo"
        ],
        [
          "12 estudiantes",
          "20 estudiantes",
          "30 estudiantes"
        ],
        [
          "verdadero",
          "falso"
        ]
      ],
      "ev": [
        [
          "Soy de Valencia"
        ],
        [
          "tengo dieciséis años"
        ],
        [
          "vivo en Madrid con mi madre"
        ],
        [
          "hay veinte alumnos"
        ],
        [
          "no me gusta bailar"
        ]
      ],
      "group": "presentacion",
      "tag": "Presentación y correo",
      "hint": "Busca el lugar de origen y la edad al principio del texto.",
      "rule": "fragen_zuerst"
    },
    {
      "text": "Me llamo Marcos y tengo catorce años. Vivo en Zaragoza con mi familia. Mi padre se llama Luis y es cocinero en un restaurante. Mi madre, Elena, trabaja en una tienda. Tengo una hermana mayor, Clara; tiene diecisiete años y estudia en el instituto. También tenemos un perro pequeño, Nube.\nLos domingos comemos todos en casa y hablamos mucho. Mi abuela vive cerca, en la misma calle. No tengo hermanos pequeños y mi familia no es muy grande.",
      "q": "1. ¿Cuántos años tiene Marcos? ___\n2. ¿Qué hace el padre de Marcos? ___\n3. ¿Quién tiene más años: Marcos o su hermana Clara? ___\n4. ¿Cómo es el perro de la familia? ___\n5. La abuela de Marcos vive en la misma calle que él. ___",
      "a": [
        [
          "14 años"
        ],
        [
          "cocina en un restaurante"
        ],
        [
          "Clara, tiene tres años más"
        ],
        [
          "pequeño y se llama Nube"
        ],
        [
          "verdadero"
        ]
      ],
      "opts": [
        [
          "14 años",
          "15 años",
          "17 años"
        ],
        [
          "cocina en un restaurante",
          "trabaja en una tienda",
          "estudia en el instituto"
        ],
        [
          "Clara, tiene tres años más",
          "Marcos, tiene tres años más",
          "los dos tienen la misma edad"
        ],
        [
          "pequeño y se llama Nube",
          "grande y se llama Nube",
          "pequeño y se llama Clara"
        ],
        [
          "verdadero",
          "falso"
        ]
      ],
      "ev": [
        [
          "tengo catorce años"
        ],
        [
          "es cocinero en un restaurante"
        ],
        [
          "tiene diecisiete años"
        ],
        [
          "un perro pequeño, Nube"
        ],
        [
          "Mi abuela vive cerca, en la misma calle"
        ]
      ],
      "group": "familia",
      "tag": "Familia y profesiones",
      "hint": "Fíjate en las frases sobre los padres, la hermana y la abuela.",
      "rule": "sinonimos"
    },
    {
      "text": "Vivo en Sevilla, en un barrio tranquilo. Mi casa está cerca del centro y al lado de una plaza pequeña. En mi calle hay una panadería, dos cafeterías y una farmacia. La estación de autobuses está a diez minutos a pie.\nMe gusta mi barrio porque hay muchos árboles y un parque grande. En el parque hay bancos y una zona para niños. En mi calle no hay cine, pero el cine está en el centro, junto a la estación. Mi amiga Rosa vive en la misma calle, en el número 25.",
      "q": "1. ¿En qué ciudad vive la persona? ___\n2. ¿Cómo se va desde su casa a la estación de autobuses? ___\n3. ¿Qué cosa NO hay en la calle de la persona? ___\n4. ¿Dónde está el cine? ___\n5. Rosa vive en el número 52. ___",
      "a": [
        [
          "Sevilla"
        ],
        [
          "a pie, en diez minutos"
        ],
        [
          "un cine"
        ],
        [
          "en el centro, al lado de la estación"
        ],
        [
          "falso"
        ]
      ],
      "opts": [
        [
          "Granada",
          "Sevilla",
          "Madrid"
        ],
        [
          "a pie, en diez minutos",
          "en autobús, en diez minutos",
          "a pie, en una hora"
        ],
        [
          "una farmacia",
          "una panadería",
          "un cine"
        ],
        [
          "en el parque grande",
          "en su calle, cerca de la plaza",
          "en el centro, al lado de la estación"
        ],
        [
          "verdadero",
          "falso"
        ]
      ],
      "ev": [
        [
          "Vivo en Sevilla"
        ],
        [
          "está a diez minutos a pie"
        ],
        [
          "En mi calle no hay cine"
        ],
        [
          "el cine está en el centro, junto a la estación"
        ],
        [
          "en el número 25"
        ]
      ],
      "group": "ciudad",
      "tag": "Lugares del barrio",
      "hint": "Localiza las expresiones de lugar que describen la casa, la calle y el cine.",
      "rule": "schluesselwoerter"
    },
    {
      "text": "En Madrid, la primavera es agradable. Hace sol muchos días, pero a veces llueve y hace viento. En verano hace mucho calor y la gente lleva ropa ligera. Mi estación favorita es el otoño porque no hace demasiado frío y los parques tienen muchos colores.\nEn invierno hace frío y algunos días está nublado. Mi hermano prefiere el invierno porque le gusta la lluvia. Yo no llevo paraguas en verano, pero en otoño siempre tengo uno en la mochila. Esta semana hace buen tiempo y vamos al parque después de clase.",
      "q": "1. ¿Qué tiempo hace en verano? ___\n2. ¿Cuál es la estación preferida de la persona? ___\n3. ¿Por qué le gusta el otoño a la persona? ___\n4. ¿Qué lleva siempre en la mochila en otoño? ___\n5. En invierno hay días con nubes. ___",
      "a": [
        [
          "Hace calor y la gente lleva ropa fina"
        ],
        [
          "el otoño"
        ],
        [
          "Porque la temperatura es agradable y los parques son muy coloridos"
        ],
        [
          "algo para la lluvia"
        ],
        [
          "verdadero"
        ]
      ],
      "opts": [
        [
          "Hace calor y la gente lleva ropa fina",
          "Hace frío y la gente lleva abrigo",
          "Llueve y hace viento casi todos los días"
        ],
        [
          "la primavera",
          "el otoño",
          "el invierno"
        ],
        [
          "Porque la temperatura es agradable y los parques son muy coloridos",
          "Porque llueve mucho y le gusta la lluvia",
          "Porque hace calor y puede llevar ropa ligera"
        ],
        [
          "algo para el sol",
          "algo para la lluvia",
          "algo para el frío"
        ],
        [
          "verdadero",
          "falso"
        ]
      ],
      "ev": [
        [
          "En verano hace mucho calor y la gente lleva ropa ligera"
        ],
        [
          "Mi estación favorita es el otoño"
        ],
        [
          "no hace demasiado frío y los parques tienen muchos colores"
        ],
        [
          "Yo no llevo paraguas en verano",
          "en otoño siempre tengo uno en la mochila"
        ],
        [
          "algunos días está nublado"
        ]
      ],
      "group": "tiempo",
      "tag": "Estaciones y tiempo",
      "hint": "Compara las frases de verano, otoño e invierno.",
      "rule": "schlussfolgern"
    },
    {
      "text": "Hoy voy de compras con mi hermana en una tienda de ropa del centro. Necesito una camiseta para el instituto y ella busca unos pantalones. Hay camisetas de muchos colores. Me gusta una camiseta azul que cuesta quince euros; la blanca cuesta doce euros. Mi hermana compra unos pantalones negros por treinta euros.\nTambién vemos unas chaquetas, pero son caras: cuestan cincuenta euros. Yo no compro zapatos porque tengo unos nuevos en casa. La tienda está abierta hasta las ocho y hay un probador grande al fondo.",
      "q": "1. ¿Qué necesita la persona para el instituto? ___\n2. ¿Cuánto cuesta la camiseta que le gusta? ___\n3. ¿Por qué no compra zapatos? ___\n4. ¿Qué cosa cuesta más? ___\n5. La tienda cierra a las seis. ___",
      "a": [
        [
          "una camiseta"
        ],
        [
          "15 euros"
        ],
        [
          "porque ya tiene unos nuevos"
        ],
        [
          "las chaquetas"
        ],
        [
          "falso"
        ]
      ],
      "opts": [
        [
          "una camiseta",
          "unos pantalones",
          "unos zapatos"
        ],
        [
          "12 euros",
          "15 euros",
          "30 euros"
        ],
        [
          "porque son muy caros",
          "porque ya tiene unos nuevos",
          "porque la tienda no tiene su número"
        ],
        [
          "la camiseta blanca",
          "los pantalones negros",
          "las chaquetas"
        ],
        [
          "verdadero",
          "falso"
        ]
      ],
      "ev": [
        [
          "Necesito una camiseta para el instituto"
        ],
        [
          "una camiseta azul que cuesta quince euros"
        ],
        [
          "Yo no compro zapatos porque tengo unos nuevos en casa"
        ],
        [
          "la blanca cuesta doce euros",
          "por treinta euros",
          "cuestan cincuenta euros"
        ],
        [
          "La tienda está abierta hasta las ocho"
        ]
      ],
      "group": "ropa",
      "tag": "Ropa y precios",
      "hint": "Busca cada prenda y su precio en el primer y el segundo párrafo.",
      "rule": "vf"
    },
    {
      "text": "De lunes a viernes me levanto a las siete. Me ducho, me visto y desayuno leche con pan. A las ocho salgo de casa y voy al instituto en autobús. Las clases empiezan a las ocho y media y terminan a las dos.\nComo con mi familia a las tres. Después descanso un poco y hago los deberes en mi habitación. A las seis paseo a mi perro por el parque. Ceno a las nueve con mis padres y mi hermano. Antes de dormir, leo un libro. Normalmente me acuesto a las diez y media.",
      "q": "1. ¿A qué hora se levanta? ___\n2. ¿Cómo llega al instituto? ___\n3. ¿Cuánto tiempo pasa en clase cada día? ___\n4. ¿Qué hace después de comer? ___\n5. Se acuesta antes de las diez. ___",
      "a": [
        [
          "a las 7"
        ],
        [
          "en transporte público"
        ],
        [
          "cinco horas y media"
        ],
        [
          "descansa un rato"
        ],
        [
          "falso"
        ]
      ],
      "opts": [
        [
          "a las 6",
          "a las 7",
          "a las 8"
        ],
        [
          "en transporte público",
          "andando",
          "en coche"
        ],
        [
          "cuatro horas y media",
          "cinco horas y media",
          "seis horas y media"
        ],
        [
          "descansa un rato",
          "pasea al perro",
          "cena con sus padres"
        ],
        [
          "verdadero",
          "falso"
        ]
      ],
      "ev": [
        [
          "me levanto a las siete"
        ],
        [
          "voy al instituto en autobús"
        ],
        [
          "Las clases empiezan a las ocho y media y terminan a las dos"
        ],
        [
          "Después descanso un poco"
        ],
        [
          "Normalmente me acuesto a las diez y media"
        ]
      ],
      "group": "rutina",
      "tag": "Horas del día",
      "hint": "Sigue el orden de las actividades desde que se levanta hasta que se acuesta.",
      "rule": "sinonimos"
    },
    {
      "text": "Me llamo Pablo y en mi tiempo libre me gusta escuchar música y jugar al fútbol. Los martes juego con mis amigos en el polideportivo del barrio. Mi amiga Sara prefiere leer; le gustan las novelas cortas y también los cómics.\nLos sábados vamos al centro. A veces tomamos un café y hablamos de música. A Sara no le gusta el fútbol, pero le encanta bailar. Yo no bailo muy bien, aunque me gusta la música. En casa, mi hermano toca la guitarra y nosotros cantamos juntos. Para mí, la música es muy divertida.",
      "q": "1. ¿Qué hace Pablo los martes? ___\n2. ¿Qué prefiere hacer Sara? ___\n3. ¿Cómo baila Pablo? ___\n4. ¿Qué hacen Pablo y su hermano en casa? ___\n5. A Sara le interesa más el fútbol que los libros. ___",
      "a": [
        [
          "juega al fútbol con sus amigos"
        ],
        [
          "leer"
        ],
        [
          "no muy bien"
        ],
        [
          "uno toca la guitarra y cantan juntos"
        ],
        [
          "falso"
        ]
      ],
      "opts": [
        [
          "juega al fútbol con sus amigos",
          "toca la guitarra",
          "va al centro con Sara"
        ],
        [
          "leer",
          "bailar",
          "jugar al fútbol"
        ],
        [
          "muy bien",
          "no muy bien",
          "nunca baila"
        ],
        [
          "uno toca la guitarra y cantan juntos",
          "escuchan rock",
          "juegan al fútbol"
        ],
        [
          "verdadero",
          "falso"
        ]
      ],
      "ev": [
        [
          "Los martes juego con mis amigos en el polideportivo del barrio"
        ],
        [
          "Mi amiga Sara prefiere leer"
        ],
        [
          "Yo no bailo muy bien"
        ],
        [
          "mi hermano toca la guitarra y nosotros cantamos juntos"
        ],
        [
          "A Sara no le gusta el fútbol"
        ]
      ],
      "group": "tiempo_libre",
      "tag": "Aficiones",
      "hint": "Fíjate en las actividades favoritas de Pablo y Sara.",
      "rule": "schlussfolgern"
    },
    {
      "text": "Mi tía Carmen es médica y trabaja en un hospital de Bilbao. Tiene cuarenta años y vive cerca del trabajo con su marido. Normalmente empieza a trabajar a las ocho de la mañana y termina a las cuatro de la tarde. En el hospital hay muchos médicos y enfermeros.\nA Carmen le gusta su trabajo porque ayuda a las personas. Los lunes y los miércoles tiene una clase de inglés después del trabajo. Su marido es profesor y trabaja en un colegio. Los dos cenan en casa a las nueve y hablan de su día. Carmen no trabaja los domingos.",
      "q": "1. ¿Cuál es la profesión de Carmen? ___\n2. ¿Dónde trabaja el marido de Carmen? ___\n3. ¿Cuántas horas trabaja Carmen cada día? ___\n4. ¿Cuándo tiene Carmen clase de inglés? ___\n5. Carmen vive lejos de su trabajo. ___",
      "a": [
        [
          "doctora"
        ],
        [
          "en una escuela"
        ],
        [
          "ocho horas"
        ],
        [
          "dos días a la semana, después del trabajo"
        ],
        [
          "falso"
        ]
      ],
      "opts": [
        [
          "doctora",
          "profesora",
          "enfermera"
        ],
        [
          "en una escuela",
          "en un hospital",
          "en una oficina"
        ],
        [
          "seis horas",
          "ocho horas",
          "nueve horas"
        ],
        [
          "dos días a la semana, después del trabajo",
          "todos los días, antes del trabajo",
          "solo los fines de semana"
        ],
        [
          "verdadero",
          "falso"
        ]
      ],
      "ev": [
        [
          "Mi tía Carmen es médica"
        ],
        [
          "Su marido es profesor y trabaja en un colegio"
        ],
        [
          "empieza a trabajar a las ocho de la mañana y termina a las cuatro de la tarde"
        ],
        [
          "Los lunes y los miércoles tiene una clase de inglés después del trabajo"
        ],
        [
          "vive cerca del trabajo con su marido"
        ]
      ],
      "group": "trabajo",
      "tag": "Profesiones y horarios",
      "hint": "Busca la información sobre su profesión y su horario laboral.",
      "rule": "sinonimos"
    },
    {
      "text": "¡Hola, Marta! Soy Diego, tengo quince años y soy de Salamanca. Ahora vivo en un piso de Málaga con mi padre y mi hermana. Mi instituto está cerca de casa, así que voy a clase a pie. Estudio español, matemáticas y música. Mi asignatura favorita es música porque me gusta cantar.\nEn mi clase hay veintidós estudiantes. Mi mejor amigo se llama Nico y tiene quince años también. Después de clase, normalmente estoy en casa a las cinco. ¿Y tú? ¿Dónde vives? ¿Qué asignatura te gusta? Un abrazo, Diego.",
      "q": "1. ¿De dónde es Diego? ___\n2. ¿Con quién vive Diego ahora? ___\n3. ¿Por qué va a clase a pie? ___\n4. ¿Por qué le gusta a Diego la música? ___\n5. Diego y su amigo Nico tienen la misma edad. ___",
      "a": [
        [
          "de Salamanca"
        ],
        [
          "con su padre y su hermana"
        ],
        [
          "porque el instituto está cerca de su casa"
        ],
        [
          "porque le gusta cantar"
        ],
        [
          "verdadero"
        ]
      ],
      "opts": [
        [
          "de Málaga",
          "de Salamanca",
          "de Sevilla"
        ],
        [
          "con su padre y su hermana",
          "con su madre y su amigo Nico",
          "con sus abuelos"
        ],
        [
          "porque el instituto está cerca de su casa",
          "porque vive lejos del instituto",
          "porque no tiene bicicleta"
        ],
        [
          "porque le gusta cantar",
          "porque su amigo Nico estudia música",
          "porque tiene clase a las cinco"
        ],
        [
          "verdadero",
          "falso"
        ]
      ],
      "ev": [
        [
          "soy de Salamanca"
        ],
        [
          "vivo en un piso de Málaga con mi padre y mi hermana"
        ],
        [
          "Mi instituto está cerca de casa, así que voy a clase a pie"
        ],
        [
          "Mi asignatura favorita es música porque me gusta cantar"
        ],
        [
          "tengo quince años",
          "tiene quince años también"
        ]
      ],
      "group": "presentacion",
      "tag": "Un correo personal",
      "hint": "Lee el comienzo del correo para encontrar sus datos y el final para saber cómo se desplaza.",
      "rule": "schluesselwoerter"
    },
    {
      "text": "Mi ciudad, Córdoba, es bonita y bastante tranquila. En el centro hay una plaza grande y muchas tiendas. La biblioteca está junto al ayuntamiento, y el mercado está enfrente de la plaza. Hay un museo pequeño cerca del río.\nMi casa está en un barrio al norte de la ciudad. Para ir al centro, cojo el autobús número seis. La parada está delante de mi casa y el viaje dura veinte minutos. En mi barrio hay un colegio, un supermercado y un parque. Me gusta vivir aquí porque todo está cerca y las calles son bonitas.",
      "q": "1. ¿Cómo es la ciudad de la persona? ___\n2. ¿Dónde está la biblioteca? ___\n3. ¿Qué hay cerca del río? ___\n4. ¿Cuánto tiempo tarda en llegar al centro en autobús? ___\n5. La parada de autobús está muy cerca de su casa. ___",
      "a": [
        [
          "bonita y tranquila"
        ],
        [
          "al lado del ayuntamiento"
        ],
        [
          "un museo"
        ],
        [
          "20 minutos"
        ],
        [
          "verdadero"
        ]
      ],
      "opts": [
        [
          "bonita y tranquila",
          "bonita y muy grande",
          "pequeña y fea"
        ],
        [
          "al lado del ayuntamiento",
          "enfrente de la plaza",
          "cerca del río"
        ],
        [
          "un museo",
          "un mercado",
          "una biblioteca"
        ],
        [
          "10 minutos",
          "20 minutos",
          "30 minutos"
        ],
        [
          "verdadero",
          "falso"
        ]
      ],
      "ev": [
        [
          "es bonita y bastante tranquila"
        ],
        [
          "La biblioteca está junto al ayuntamiento"
        ],
        [
          "Hay un museo pequeño cerca del río"
        ],
        [
          "el viaje dura veinte minutos"
        ],
        [
          "La parada está delante de mi casa"
        ]
      ],
      "group": "ciudad",
      "tag": "La ciudad y el transporte",
      "hint": "Busca las expresiones de lugar y el dato sobre la duración del viaje.",
      "rule": "sinonimos"
    },
    {
      "text": "En mi familia somos cinco: mis padres, mis dos hermanos y yo. Me llamo Inés y soy la menor. Mi hermano Pablo tiene veinte años y estudia en la universidad. Mi hermana Laura tiene doce años y va al instituto. Mi padre es alto y lleva gafas; trabaja en una oficina. Mi madre es baja y es profesora de español.\nVivimos en Alicante y cenamos juntos casi todas las noches. Tenemos un gato blanco que se llama Sol. A mi madre le gusta cocinar, y a mi padre le gusta leer. Los sábados visitamos a mis abuelos, que viven cerca.",
      "q": "1. ¿Cuántas personas hay en la familia de Inés? ___\n2. ¿Quién es la más joven de la familia? ___\n3. ¿Qué hace el hermano mayor de Inés? ___\n4. ¿Cómo es el padre de Inés? ___\n5. La madre de Inés trabaja en una oficina. ___",
      "a": [
        [
          "5"
        ],
        [
          "Inés"
        ],
        [
          "va a la universidad"
        ],
        [
          "alto, con gafas"
        ],
        [
          "falso"
        ]
      ],
      "opts": [
        [
          "4",
          "5",
          "6"
        ],
        [
          "Inés",
          "Laura",
          "Pablo"
        ],
        [
          "va a la universidad",
          "va al instituto",
          "trabaja en una oficina"
        ],
        [
          "alto, con gafas",
          "bajo, sin gafas",
          "bajo, con gafas"
        ],
        [
          "verdadero",
          "falso"
        ]
      ],
      "ev": [
        [
          "En mi familia somos cinco"
        ],
        [
          "soy la menor"
        ],
        [
          "Mi hermano Pablo tiene veinte años y estudia en la universidad"
        ],
        [
          "Mi padre es alto y lleva gafas"
        ],
        [
          "trabaja en una oficina",
          "es profesora de español"
        ]
      ],
      "group": "familia",
      "tag": "Personas de la familia",
      "hint": "Fíjate en las edades y en las descripciones de cada persona.",
      "rule": "schlussfolgern"
    },
    {
      "text": "Los fines de semana me gusta hacer cosas con mis amigos. El sábado por la mañana vamos en bicicleta al parque, que está cerca de mi casa. Después comemos un bocadillo y hablamos. A mi amigo Jaime le gusta hacer fotos de los árboles y los pájaros.\nPor la tarde, mi hermana y yo escuchamos música en casa. Ella prefiere las canciones pop y a mí me gusta el rock. El domingo normalmente juego a juegos de mesa con mi familia. No me gusta ver la televisión por la mañana, pero por la noche vemos una película juntos.",
      "q": "1. ¿Cómo va la persona al parque el sábado? ___\n2. ¿Qué hacen después en el parque? ___\n3. ¿Qué le gusta hacer a Jaime? ___\n4. ¿Qué música prefiere la hermana de la persona? ___\n5. Por la noche la familia ve una película. ___",
      "a": [
        [
          "en bicicleta"
        ],
        [
          "comen algo y charlan"
        ],
        [
          "sacar fotos de la naturaleza"
        ],
        [
          "el pop"
        ],
        [
          "verdadero"
        ]
      ],
      "opts": [
        [
          "en bicicleta",
          "a pie",
          "en autobús"
        ],
        [
          "comen algo y charlan",
          "ven una película",
          "juegan juegos de mesa"
        ],
        [
          "sacar fotos de la naturaleza",
          "escuchar rock",
          "jugar con la familia"
        ],
        [
          "el pop",
          "el rock",
          "la clásica"
        ],
        [
          "verdadero",
          "falso"
        ]
      ],
      "ev": [
        [
          "El sábado por la mañana vamos en bicicleta al parque"
        ],
        [
          "Después comemos un bocadillo y hablamos"
        ],
        [
          "A mi amigo Jaime le gusta hacer fotos de los árboles y los pájaros"
        ],
        [
          "Ella prefiere las canciones pop"
        ],
        [
          "por la noche vemos una película juntos"
        ]
      ],
      "group": "tiempo_libre",
      "tag": "Planes del fin de semana",
      "hint": "Sigue las actividades del sábado y del domingo por separado.",
      "rule": "vf"
    }
  ]
};
