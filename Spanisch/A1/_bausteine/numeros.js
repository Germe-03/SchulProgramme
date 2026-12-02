(function () {
  "use strict";

  function zahlZuWort(n) {
    const bis29 = [
      "cero", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete",
      "ocho", "nueve", "diez", "once", "doce", "trece", "catorce",
      "quince", "dieciséis", "diecisiete", "dieciocho", "diecinueve",
      "veinte", "veintiuno", "veintidós", "veintitrés", "veinticuatro",
      "veinticinco", "veintiséis", "veintisiete", "veintiocho", "veintinueve"
    ];
    const zehner = {
      30: "treinta",
      40: "cuarenta",
      50: "cincuenta",
      60: "sesenta",
      70: "setenta",
      80: "ochenta",
      90: "noventa"
    };
    const hunderter = {
      200: "doscientos",
      300: "trescientos",
      400: "cuatrocientos",
      500: "quinientos",
      600: "seiscientos",
      700: "setecientos",
      800: "ochocientos",
      900: "novecientos"
    };

    if (!Number.isInteger(n) || n < 0 || n > 1000) {
      throw new RangeError("Die Zahl muss zwischen 0 und 1000 liegen.");
    }
    if (n <= 29) return bis29[n];
    if (n === 100) return "cien";
    if (n < 100) {
      const basis = Math.floor(n / 10) * 10;
      return n % 10 === 0
        ? zehner[basis]
        : zehner[basis] + " y " + bis29[n % 10];
    }
    if (n === 1000) return "mil";
    if (n < 200) return "ciento " + zahlZuWort(n - 100);

    const basis = Math.floor(n / 100) * 100;
    return n % 100 === 0
      ? hunderter[basis]
      : hunderter[basis] + " " + zahlZuWort(n % 100);
  }

  const items = [];
  const seen = new Set();

  function addItem(q, a, group, tag, hint, rule) {
    if (seen.has(q)) return;
    seen.add(q);
    items.push({ q: q, a: [a], group: group, tag: tag, hint: hint, rule: rule });
  }

  function ruleForNumber(n) {
    if (n <= 15) return "r0_15";
    if (n <= 29) return "r16_29";
    if (n <= 99) return "r30";
    if (n <= 199) return "r100";
    return "r_hund";
  }

  function numberHint(n) {
    if (n <= 15) return "Diese Zahl hat im Spanischen eine eigene Wortform.";
    if (n <= 29) return "Die Zahl zwischen 16 und 29 wird zusammengeschrieben.";
    if (n < 100) return "Achte darauf, ob nur ein Zehner oder auch ein Einer vorkommt.";
    if (n === 100) return "Achte darauf, ob die Zahl genau hundert oder mehr als hundert ist.";
    if (n < 200) return "Nach hundert folgt die weitere Zahl ohne ein verbindendes y.";
    return "Achte auf die besondere Form des Hunderters.";
  }

  function addNumber(n, group) {
    const word = zahlZuWort(n);
    const rule = ruleForNumber(n);
    let tag;

    if (group === "n0_29") {
      tag = n <= 15 ? "eigenes Wort" : "ein Wort";
    } else if (group === "n30_100" && n < 100 && n % 10 !== 0) {
      tag = "Zehner + Einer";
    } else {
      tag = "Hunderter";
    }

    addItem(
      n + " = ___",
      [word],
      group,
      tag,
      numberHint(n),
      rule
    );
    addItem(
      word + " = ___",
      [String(n)],
      group,
      "Ziffern",
      "Lies das spanische Zahlwort genau und schreibe die passende Ziffer.",
      rule
    );
  }

  for (let n = 100; n <= 1000; n += 100) {
    addNumber(n, "n100_1000");
  }

  [101, 105, 115, 150, 199, 250, 321, 399, 499, 555, 678, 777, 845, 999]
    .forEach(function (n) {
      addNumber(n, "n100_1000");
    });

  for (let n = 0; n <= 29; n += 1) {
    addNumber(n, "n0_29");
  }

  for (let n = 30; n <= 90; n += 10) {
    addNumber(n, "n30_100");
  }

  [
    31, 32, 34, 36, 38, 41, 43, 45, 47, 49,
    51, 53, 55, 57, 59, 61, 63, 65, 67, 69,
    71, 73, 75, 77, 79, 81, 83, 85, 87, 89,
    91, 93, 95, 97, 99, 42, 54, 66, 78, 88
  ].forEach(function (n) {
    addNumber(n, "n30_100");
  });
  addNumber(100, "n30_100");

  const rechnenAufgaben = [
    [12, "+", 8],
    [15, "+", 7],
    [23, "+", 16],
    [30, "+", 45],
    [9, "+", 9],
    [40, "+", 12],
    [27, "+", 33],
    [50, "+", 25],
    [14, "+", 26],
    [61, "+", 19],
    [20, "-", 8],
    [35, "-", 12],
    [50, "-", 17],
    [100, "-", 45],
    [72, "-", 30],
    [44, "-", 19],
    [90, "-", 33],
    [63, "-", 21],
    [81, "-", 9],
    [55, "-", 28],
    [3, "*", 4],
    [6, "*", 7],
    [8, "*", 9],
    [5, "*", 12],
    [10, "*", 10],
    [11, "*", 8],
    [7, "*", 13],
    [4, "*", 16],
    [9, "*", 11],
    [12, "*", 8]
  ];

  rechnenAufgaben.forEach(function (aufgabe) {
    const a = aufgabe[0];
    const op = aufgabe[1];
    const b = aufgabe[2];
    const operatorWort = op === "+" ? "más" : op === "-" ? "menos" : "por";
    const ergebnis = op === "+" ? a + b : op === "-" ? a - b : a * b;
    const hint = op === "+"
      ? "Bei dieser Aufgabe werden zwei Zahlen zusammengezählt."
      : op === "-"
        ? "Bei dieser Aufgabe wird eine Zahl von der anderen abgezogen."
        : "Bei dieser Aufgabe wird eine Zahl mit der anderen vervielfacht.";

    addItem(
      zahlZuWort(a) + " " + operatorWort + " " + zahlZuWort(b) + " son ___",
      [zahlZuWort(ergebnis)],
      "rechnen",
      "Rechnen",
      hint,
      "rechnen"
    );
  });

  window.TRAINER = {
    id: "numeros",
    title: "Zahlen üben",
    intro: "Escribe el número con letras o con cifras. Cuidado con las minúsculas y los acentos.",
    introDe: "Schreibe die Zahl als Wort oder als Ziffer. Achte auf Kleinschreibung und Akzente.",
    keys: "áéíóúñü¿¡",
    modes: [
      { id: "mix", label: "Mix (20 zufällige)", pick: 20 },
      { id: "klein", label: "0 bis 29", pick: 20, groups: ["n0_29"] },
      { id: "gross", label: "30 bis 100", pick: 20, groups: ["n30_100"] },
      { id: "hunderter", label: "Hunderter bis 1000", pick: 15, groups: ["n100_1000"] },
      { id: "rechnen", label: "Rechnen", pick: 15, groups: ["rechnen"] }
    ],
    rules: {
      r0_15: "<b>Eigene Wörter:</b> 0 bis 15 haben eigene Formen, zum Beispiel cero und quince.",
      r16_29: "<b>Ein Wort:</b> 16 bis 29 werden zusammengeschrieben; Akzente stehen in dieciséis, veintidós, veintitrés und veintiséis.",
      r30: "<b>Zehner und Einer:</b> Ab 31 verbindest du Zehner und Einer mit y: treinta y uno.",
      r100: "<b>Cien oder ciento:</b> Allein steht cien, vor einer weiteren Zahl ciento: cien, ciento uno.",
      r_hund: "<b>Hunderter:</b> Die meisten Formen folgen einem Muster; quinientos, setecientos und novecientos sind unregelmässig.",
      rechnen: "<b>Rechnen:</b> Für Plus, Minus und Mal verwendest du más, menos und por; das Ergebnis folgt auf son."
    },
    items: items
  };
}());
