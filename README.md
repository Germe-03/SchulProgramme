# SchulProgramme

Kleine Programme und Lernhilfen fürs Studium (FHNW). Alles, was ich zum Üben und Lernen baue, sammle ich hier, nach Fach geordnet.

## Aufbau

Pro Fach ein Ordner, darin Unterordner nach Stufe oder Thema:

```
SchulProgramme/
├── README.md
└── Spanisch/
    └── A1/
        ├── Konjugation Trainer A1.html
        ├── Konjugationsübung mit Lösungen A1.docx
        ├── Uhrzeit üben.html
        ├── Fragewörter üben.html, gustar üben.html, … (Lückentrainer, siehe unten)
        └── _bausteine/        (Vorlage, Daten und Build-Skript der Lückentrainer)
```

## Inhalt

### Spanisch A1

- **Konjugation Trainer A1.html:** Übungsprogramm für das Presente mit 100 Verben (25 Ausnahmen, 75 regelmässige). Modi: Mix, nur Ausnahmen, alle 100. Tipps in Stufen (Schild, Hinweis, Lücke füllen mit Vergleich deiner Eingabe), Regel zeigen, Korrektur, Serie «in Folge» mit Animationen, Leertaste für das nächste Verb und eine Leiste für Sonderzeichen (á, é, ñ, ¿ …).
- **Konjugationsübung mit Lösungen A1.docx:** 20 Verben zum Ausdrucken, 40 Seiten: eine Übungsseite, danach die Lösungsseite, mit kurzer Regel bei jedem neuen Muster.
- **Uhrzeit üben.html:** Übungsprogramm für die Uhrzeit auf Spanisch.

**Lückentrainer** (gleiche Bedienung wie der Konjugation Trainer: Modi, Tipps in Stufen, Regel zeigen, Lösung mit Vergleich, Serie mit Animationen, Leertaste weiter, Sonderzeichen):

- **Fragewörter üben.html:** qué, cuál, dónde, cómo, quién, cuánto, cuándo, por qué / porque (63 Aufgaben).
- **gustar üben.html:** gusta/gustan, me/te/le/nos/os/les, también/tampoco/sí/no (56 Aufgaben).
- **Possessiv und Demonstrativ üben.html:** mi, tu, su, nuestro, vuestro und este, esta, estos, estas, esto (58 Aufgaben).
- **ser, estar, hay üben.html:** richtiges Verb in der richtigen Form (74 Aufgaben).
- **Zahlen üben.html:** Zahl ↔ Wort von 0 bis 1000 und Rechnen auf Spanisch (232 Aufgaben).
- **Tagesablauf üben.html:** reflexive Verben, Uhrzeit, Häufigkeit und Reihenfolge (55 Aufgaben).
- **Lesetexte üben.html:** 12 kurze A1-Texte mit Auswahlfragen und richtig/falsch.

Die Lückentrainer entstehen aus `_bausteine/vorlage.html` und je einer Daten-Datei (`_bausteine/*.js`). Nach einer Änderung im Ordner `_bausteine`: `node validate.js <datei>.js` prüfen, dann `python build.py` neu bauen.

## Benutzen

Die HTML-Programme sind einzelne Dateien ohne Installation. Datei per Doppelklick im Browser öffnen, das geht auch auf dem Handy.

## Neues Programm hinzufügen

1. Ordner `Fach/Stufe` anlegen, falls es ihn noch nicht gibt.
2. Datei dort ablegen, mit einem klaren Namen.
3. Hier im README unter «Inhalt» in ein bis zwei Sätzen beschreiben.
