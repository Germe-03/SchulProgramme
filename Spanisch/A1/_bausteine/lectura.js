window.TRAINER = {
  id: "lectura",
  title: "Lesetexte üben",
  intro: "Lies die spanischen Texte aufmerksam und beantworte die Fragen mit passenden Angaben aus dem Text.",
  keys: "áéíóúñü¿¡",
  modes: [
    { id: "mix", label: "5 zufällige Texte", pick: 5 },
    { id: "all", label: "Alle Texte", pick: 0 }
  ],
  rules: {
    fragen_zuerst: "<b>Fragen zuerst:</b> Lies die Fragen, bevor du den Text liest, und suche nach Namen, Orten oder Zahlen.",
    schluesselwoerter: "<b>Schlüsselwörter:</b> Markiere wichtige Wörter in der Frage und finde gleiche oder ähnliche Wörter im Text.",
    vf: "<b>Verdadero/falso:</b> Prüfe jede Aussage genau, besonders kleine Wörter wie no, nunca und siempre."
  },
  items: [
    {
      text: "Hola, me llamo Lucía y tengo dieciséis años. Soy de Valencia, pero ahora vivo en Madrid con mi madre. Estudio español e inglés en el instituto. En mi clase hay veinte alumnos y mi profesora se llama Ana.\nY tú, Pablo, ¿cómo estás? Yo estoy muy bien. Mi número de teléfono es 612 345 789 y mi dirección es calle Mayor, 18. Me gusta la música, pero no me gusta bailar. ¡Hasta pronto!",
      q: "1. ¿De dónde es Lucía? ___\n2. ¿Cuántos años tiene? ___\n3. ¿Dónde vive ahora? ___\n4. ¿Cuántos alumnos hay en su clase? ___\n5. A Lucía le gusta bailar. ___",
      a: [["de Valencia"], ["dieciséis años"], ["en Madrid"], ["veinte alumnos"], ["falso"]],
      opts: [["de Madrid", "de Valencia", "de Sevilla"], ["quince años", "dieciocho años", "dieciséis años"], ["en Valencia", "en Madrid", "en Zaragoza"], ["veinte alumnos", "doce alumnos", "treinta alumnos"], ["verdadero", "falso"]],
      group: "presentacion",
      tag: "Presentación y correo",
      hint: "Busca el lugar de origen y la edad al principio del texto.",
      rule: "fragen_zuerst"
    },
    {
      text: "Me llamo Marcos y tengo catorce años. Vivo en Zaragoza con mi familia. Mi padre se llama Luis y es cocinero en un restaurante. Mi madre, Elena, trabaja en una tienda. Tengo una hermana mayor, Clara; tiene diecisiete años y estudia en el instituto. También tenemos un perro pequeño, Nube.\nLos domingos comemos todos en casa y hablamos mucho. Mi abuela vive cerca, en la misma calle. No tengo hermanos pequeños y mi familia no es muy grande.",
      q: "1. ¿Cuántos años tiene Marcos? ___\n2. ¿Dónde trabaja su padre? ___\n3. ¿Cómo se llama su hermana? ___\n4. ¿Qué animal tiene la familia? ___\n5. La abuela de Marcos vive lejos. ___",
      a: [["catorce años"], ["en un restaurante"], ["Clara"], ["un perro"], ["falso"]],
      opts: [["quince años", "catorce años", "diecisiete años"], ["en una tienda", "en un instituto", "en un restaurante"], ["Elena", "Clara", "Nube"], ["un gato", "un perro", "un conejo"], ["falso", "verdadero"]],
      group: "familia",
      tag: "Familia y profesiones",
      hint: "Fíjate en las frases sobre los padres, la hermana y la abuela.",
      rule: "schluesselwoerter"
    },
    {
      text: "Vivo en Sevilla, en un barrio tranquilo. Mi casa está cerca del centro y al lado de una plaza pequeña. En mi calle hay una panadería, dos cafeterías y una farmacia. La estación de autobuses está a diez minutos a pie.\nMe gusta mi barrio porque hay muchos árboles y un parque grande. En el parque hay bancos y una zona para niños. En mi calle no hay cine, pero el cine está en el centro, junto a la estación. Mi amiga Rosa vive en la misma calle, en el número 25.",
      q: "1. ¿En qué ciudad vive la persona? ___\n2. ¿Dónde está su casa? ___\n3. ¿Qué hay en su calle? ___\n4. ¿Dónde está el cine? ___\n5. Rosa vive en otra ciudad. ___",
      a: [["en Sevilla"], ["cerca del centro"], ["una panadería, dos cafeterías y una farmacia"], ["en el centro, junto a la estación"], ["falso"]],
      opts: [["en Granada", "en Sevilla", "en Madrid"], ["lejos del centro", "cerca del centro", "junto al parque"], ["un cine y un museo", "una panadería, dos cafeterías y una farmacia", "dos parques y una tienda"], ["en el centro, junto a la estación", "en la plaza", "en la misma calle"], ["verdadero", "falso"]],
      group: "ciudad",
      tag: "Lugares del barrio",
      hint: "Localiza las expresiones de lugar que describen la casa, la calle y el cine.",
      rule: "schluesselwoerter"
    },
    {
      text: "En Madrid, la primavera es agradable. Hace sol muchos días, pero a veces llueve y hace viento. En verano hace mucho calor y la gente lleva ropa ligera. Mi estación favorita es el otoño porque no hace demasiado frío y los parques tienen muchos colores.\nEn invierno hace frío y algunos días está nublado. Mi hermano prefiere el invierno porque le gusta la lluvia. Yo no llevo paraguas en verano, pero en otoño siempre tengo uno en la mochila. Esta semana hace buen tiempo y vamos al parque después de clase.",
      q: "1. ¿Qué tiempo hace en verano? ___\n2. ¿Cuál es la estación favorita de la persona? ___\n3. ¿Por qué le gusta el otoño? ___\n4. ¿Qué lleva en la mochila en otoño? ___\n5. En invierno hace mucho calor. ___",
      a: [["mucho calor"], ["el otoño"], ["porque no hace demasiado frío y los parques tienen muchos colores"], ["un paraguas"], ["falso"]],
      opts: [["mucho calor", "mucho frío", "viento todos los días"], ["la primavera", "el otoño", "el invierno"], ["porque llueve todos los días", "porque hace mucho calor", "porque no hace demasiado frío y los parques tienen muchos colores"], ["un libro", "un paraguas", "una chaqueta"], ["falso", "verdadero"]],
      group: "tiempo",
      tag: "Estaciones y tiempo",
      hint: "Compara las frases de verano, otoño e invierno.",
      rule: "vf"
    },
    {
      text: "Hoy voy de compras con mi hermana en una tienda de ropa del centro. Necesito una camiseta para el instituto y ella busca unos pantalones. Hay camisetas de muchos colores. Me gusta una camiseta azul que cuesta quince euros; la blanca cuesta doce euros. Mi hermana compra unos pantalones negros por treinta euros.\nTambién vemos unas chaquetas, pero son caras: cuestan cincuenta euros. Yo no compro zapatos porque tengo unos nuevos en casa. La tienda está abierta hasta las ocho y hay un probador grande al fondo.",
      q: "1. ¿Qué necesita la persona? ___\n2. ¿Cuánto cuesta la camiseta azul? ___\n3. ¿De qué color son los pantalones? ___\n4. ¿Cuánto cuestan las chaquetas? ___\n5. La persona compra unos zapatos. ___",
      a: [["una camiseta"], ["quince euros"], ["negros"], ["cincuenta euros"], ["falso"]],
      opts: [["unos pantalones", "una camiseta", "unos zapatos"], ["doce euros", "quince euros", "treinta euros"], ["azules", "blancos", "negros"], ["treinta euros", "quince euros", "cincuenta euros"], ["verdadero", "falso"]],
      group: "ropa",
      tag: "Ropa y precios",
      hint: "Busca cada prenda y su precio en el primer y el segundo párrafo.",
      rule: "fragen_zuerst"
    },
    {
      text: "De lunes a viernes me levanto a las siete. Me ducho, me visto y desayuno leche con pan. A las ocho salgo de casa y voy al instituto en autobús. Las clases empiezan a las ocho y media y terminan a las dos.\nComo con mi familia a las tres. Después descanso un poco y hago los deberes en mi habitación. A las seis paseo a mi perro por el parque. Ceno a las nueve con mis padres y mi hermano. Antes de dormir, leo un libro. Normalmente me acuesto a las diez y media.",
      q: "1. ¿A qué hora se levanta? ___\n2. ¿Cómo va al instituto? ___\n3. ¿A qué hora terminan las clases? ___\n4. ¿Qué hace a las seis? ___\n5. Se acuesta a las nueve. ___",
      a: [["a las siete"], ["en autobús"], ["a las dos"], ["pasea a su perro por el parque"], ["falso"]],
      opts: [["a las ocho", "a las siete", "a las seis"], ["a pie", "en coche", "en autobús"], ["a las dos", "a las tres", "a las ocho y media"], ["hace los deberes", "pasea a su perro por el parque", "cena con su familia"], ["falso", "verdadero"]],
      group: "rutina",
      tag: "Horas del día",
      hint: "Sigue el orden de las actividades desde que se levanta hasta que se acuesta.",
      rule: "fragen_zuerst"
    },
    {
      text: "Me llamo Pablo y en mi tiempo libre me gusta escuchar música y jugar al fútbol. Los martes juego con mis amigos en el polideportivo del barrio. Mi amiga Sara prefiere leer; le gustan las novelas cortas y también los cómics.\nLos sábados vamos al centro. A veces tomamos un café y hablamos de música. A Sara no le gusta el fútbol, pero le encanta bailar. Yo no bailo muy bien, aunque me gusta la música. En casa, mi hermano toca la guitarra y nosotros cantamos juntos. Para mí, la música es muy divertida.",
      q: "1. ¿Qué le gusta hacer a Pablo? ___\n2. ¿Qué día juega al fútbol? ___\n3. ¿Qué prefiere Sara? ___\n4. ¿Qué instrumento toca el hermano? ___\n5. A Sara le gusta el fútbol. ___",
      a: [["escuchar música y jugar al fútbol"], ["los martes"], ["leer"], ["la guitarra"], ["falso"]],
      opts: [["leer y bailar", "escuchar música y jugar al fútbol", "tomar un café"], ["los sábados", "los martes", "los jueves"], ["jugar al fútbol", "escuchar música", "leer"], ["el piano", "la guitarra", "el violín"], ["verdadero", "falso"]],
      group: "tiempo_libre",
      tag: "Aficiones",
      hint: "Fíjate en las actividades favoritas de Pablo y Sara.",
      rule: "vf"
    },
    {
      text: "Mi tía Carmen es médica y trabaja en un hospital de Bilbao. Tiene cuarenta años y vive cerca del trabajo con su marido. Normalmente empieza a trabajar a las ocho de la mañana y termina a las cuatro de la tarde. En el hospital hay muchos médicos y enfermeros.\nA Carmen le gusta su trabajo porque ayuda a las personas. Los lunes y los miércoles tiene una clase de inglés después del trabajo. Su marido es profesor y trabaja en un colegio. Los dos cenan en casa a las nueve y hablan de su día. Carmen no trabaja los domingos.",
      q: "1. ¿Qué profesión tiene Carmen? ___\n2. ¿Dónde trabaja? ___\n3. ¿A qué hora empieza a trabajar? ___\n4. ¿Qué días tiene clase de inglés? ___\n5. Carmen trabaja los domingos. ___",
      a: [["médica"], ["en un hospital de Bilbao"], ["a las ocho de la mañana"], ["los lunes y los miércoles"], ["falso"]],
      opts: [["profesora", "médica", "enfermera"], ["en un colegio", "en una tienda", "en un hospital de Bilbao"], ["a las nueve", "a las ocho de la mañana", "a las cuatro de la tarde"], ["los lunes y los miércoles", "los martes y los jueves", "los sábados y los domingos"], ["falso", "verdadero"]],
      group: "trabajo",
      tag: "Profesiones y horarios",
      hint: "Busca la información sobre su profesión y su horario laboral.",
      rule: "schluesselwoerter"
    },
    {
      text: "¡Hola, Marta! Soy Diego, tengo quince años y soy de Salamanca. Ahora vivo en un piso de Málaga con mi padre y mi hermana. Mi instituto está cerca de casa, así que voy a clase a pie. Estudio español, matemáticas y música. Mi asignatura favorita es música porque me gusta cantar.\nEn mi clase hay veintidós estudiantes. Mi mejor amigo se llama Nico y tiene quince años también. Después de clase, normalmente estoy en casa a las cinco. ¿Y tú? ¿Dónde vives? ¿Qué asignatura te gusta? Un abrazo, Diego.",
      q: "1. ¿De dónde es Diego? ___\n2. ¿Dónde vive ahora? ___\n3. ¿Cómo va al instituto? ___\n4. ¿Cuál es su asignatura favorita? ___\n5. En su clase hay veintidós estudiantes. ___",
      a: [["de Salamanca"], ["en Málaga"], ["a pie"], ["música"], ["verdadero"]],
      opts: [["de Málaga", "de Salamanca", "de Sevilla"], ["en Salamanca", "en Madrid", "en Málaga"], ["en autobús", "a pie", "en bicicleta"], ["matemáticas", "español", "música"], ["falso", "verdadero"]],
      group: "presentacion",
      tag: "Un correo personal",
      hint: "Lee el comienzo del correo para encontrar sus datos y el final para saber cómo se desplaza.",
      rule: "fragen_zuerst"
    },
    {
      text: "Mi ciudad, Córdoba, es bonita y bastante tranquila. En el centro hay una plaza grande y muchas tiendas. La biblioteca está junto al ayuntamiento, y el mercado está enfrente de la plaza. Hay un museo pequeño cerca del río.\nMi casa está en un barrio al norte de la ciudad. Para ir al centro, cojo el autobús número seis. La parada está delante de mi casa y el viaje dura veinte minutos. En mi barrio hay un colegio, un supermercado y un parque. Me gusta vivir aquí porque todo está cerca y las calles son bonitas.",
      q: "1. ¿Cómo se llama la ciudad? ___\n2. ¿Dónde está la biblioteca? ___\n3. ¿Qué hay cerca del río? ___\n4. ¿Cuánto dura el viaje en autobús? ___\n5. La parada está detrás de la casa. ___",
      a: [["Córdoba"], ["junto al ayuntamiento"], ["un museo pequeño"], ["veinte minutos"], ["falso"]],
      opts: [["Granada", "Córdoba", "Málaga"], ["enfrente de la plaza", "junto al ayuntamiento", "delante de la casa"], ["un supermercado", "un museo pequeño", "un colegio"], ["diez minutos", "veinte minutos", "media hora"], ["verdadero", "falso"]],
      group: "ciudad",
      tag: "La ciudad y el transporte",
      hint: "Busca las expresiones de lugar y el dato sobre la duración del viaje.",
      rule: "schluesselwoerter"
    },
    {
      text: "En mi familia somos cinco: mis padres, mis dos hermanos y yo. Me llamo Inés y soy la menor. Mi hermano Pablo tiene veinte años y estudia en la universidad. Mi hermana Laura tiene doce años y va al instituto. Mi padre es alto y lleva gafas; trabaja en una oficina. Mi madre es baja y es profesora de español.\nVivimos en Alicante y cenamos juntos casi todas las noches. Tenemos un gato blanco que se llama Sol. A mi madre le gusta cocinar, y a mi padre le gusta leer. Los sábados visitamos a mis abuelos, que viven cerca.",
      q: "1. ¿Cuántas personas hay en la familia? ___\n2. ¿Quién es la menor? ___\n3. ¿Dónde estudia Pablo? ___\n4. ¿De qué color es el gato? ___\n5. Los abuelos viven lejos. ___",
      a: [["cinco"], ["Inés"], ["en la universidad"], ["blanco"], ["falso"]],
      opts: [["cuatro", "cinco", "seis"], ["Laura", "Inés", "Pablo"], ["en el instituto", "en una oficina", "en la universidad"], ["negro", "blanco", "gris"], ["falso", "verdadero"]],
      group: "familia",
      tag: "Personas de la familia",
      hint: "Fíjate en las edades y en las descripciones de cada persona.",
      rule: "vf"
    },
    {
      text: "Los fines de semana me gusta hacer cosas con mis amigos. El sábado por la mañana vamos en bicicleta al parque, que está cerca de mi casa. Después comemos un bocadillo y hablamos. A mi amigo Jaime le gusta hacer fotos de los árboles y los pájaros.\nPor la tarde, mi hermana y yo escuchamos música en casa. Ella prefiere las canciones pop y a mí me gusta el rock. El domingo normalmente juego a juegos de mesa con mi familia. No me gusta ver la televisión por la mañana, pero por la noche vemos una película juntos.",
      q: "1. ¿Cuándo va en bicicleta al parque? ___\n2. ¿Con quién va al parque? ___\n3. ¿Qué le gusta hacer a Jaime? ___\n4. ¿Qué tipo de música prefiere su hermana? ___\n5. El domingo juega a juegos de mesa con sus amigos. ___",
      a: [["el sábado por la mañana"], ["con sus amigos"], ["hacer fotos"], ["las canciones pop"], ["falso"]],
      opts: [["el domingo por la mañana", "el sábado por la mañana", "el sábado por la tarde"], ["con su familia", "con sus amigos", "con su hermana"], ["jugar al fútbol", "hacer fotos", "ver películas"], ["el rock", "las canciones pop", "la música clásica"], ["verdadero", "falso"]],
      group: "tiempo_libre",
      tag: "Planes del fin de semana",
      hint: "Sigue las actividades del sábado y del domingo por separado.",
      rule: "vf"
    }
  ]
};
