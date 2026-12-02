# AGENTS.md

Regeln für alle, die in diesem Repository arbeiten (Claude, Codex und andere Agenten).

## Programme so klein wie möglich

- Die Programme beschränken sich aufs Minimum: so wenig Code, so wenige Funktionen und so wenige Dateien wie möglich.
- Nur bauen, was für die Aufgabe nötig ist. Keine Extras, keine Vorratsfunktionen, keine zusätzlichen Bibliotheken.
- Jedes Programm läuft für sich allein, am besten als eine einzelne HTML-Datei, die man per Doppelklick öffnet, ohne Installation und ohne Internet.
- Einfach vor schlau: Lieber der kürzere, verständliche Weg als eine allgemeine Lösung, die niemand braucht.

## Nie mehrere Branches

- Es gibt nur einen Branch: `main`. Es dürfen nie weitere Branches angelegt werden, weder lokal noch auf GitHub.
- Keine Feature-Branches, keine Worktrees, keine Pull Requests.
- Änderungen werden direkt auf `main` committet und gepusht.
- Findet ein Agent einen weiteren Branch, legt er ihn nicht weiter an und meldet es dem Besitzer.

## Wie Übungsprogramme sein sollen

Das hat der Besitzer gesagt und als praktisch bezeichnet. Neue Programme richten sich danach.

**Ablauf**
- Man sieht die Aufgabe, überlegt oder sagt die Antwort, klickt weiter und sieht dann die Lösung, um sich zu korrigieren. Noch ein Klick (oder die Leertaste) bringt die nächste Aufgabe.
- Die Aufgabenstellung steht auf Spanisch, mit einfachen Wörtern aus dem Kurs (completa, rellena los huecos, escribe, lee, elige, conjuga). Ein Knopf «Auf Deutsch» zeigt die Übersetzung. Das zählt nicht als Hilfe und nicht als Fehler.
- Die Aufgaben kommen per Zufall. Es wird nicht gespeichert, welche schon dran waren, wenn das nicht ausdrücklich gewünscht ist.
- Genug Aufgaben einbauen (zum Beispiel rund 200 Uhrzeiten oder 100 Verben), notfalls zufällig erzeugen statt einzeln aufschreiben.
- Man soll es einfach anklicken können, wie ein Spiel: Doppelklick am PC, ein Symbol auf dem Handy. Es muss auf dem Handy gut bedienbar sein.

**Hilfen**
- Tipps in Stufen (Schild, Hinweis, Lücke füllen), dazu «Regel zeigen» und «Lösung zeigen». Wer Hilfe nimmt, bekommt für die Serie keinen Punkt.
- «Regel zeigen» darf die Lösung nie verraten. Sie erklärt immer alle Möglichkeiten nebeneinander (zum Beispiel ser, estar und hay), damit man selbst überlegen muss.
- Ein Knopf «Möglichkeiten» zeigt alle Wörter, die als Antwort infrage kommen (zum Beispiel alle Formen von ser, estar und hay oder alle este-Formen), damit man weiss, was überhaupt gemeint ist. Das zählt nicht als Hilfe, verrät aber nie die Lösung. Wo es nichts Sinnvolles zu zeigen gibt (zum Beispiel bei Uhrzeiten), erscheint der Knopf nicht.
- Bei einer falschen Antwort gleich nach «Prüfen» die richtige Form und die eigene Eingabe untereinander zeigen, der abweichende Teil ist fett. Man soll sich nicht erst durch die Tipps klicken müssen. Dann ist die Aufgabe beendet, und die Leertaste geht weiter.
- Eine Leiste mit Sonderzeichen (á, é, ñ, ¿ …) und eine Serie «in Folge» mit kleinen Animationen sind erwünscht.

**Leseaufgaben und Auswahlfragen**
- Die richtigen Antworten dürfen nicht wörtlich aus dem Text abgeschrieben werden können. Sie werden umschrieben (andere Wörter, Zahlen in Ziffern, etwas ausrechnen oder schliessen). Einzelne Wörter dürfen wörtlich sein.
- Lange Antwortsätze, die man einfach im Text wiederfindet, sind schlecht. Falsche Antworten sollen glaubwürdig sein und auch Wörter aus dem Text benutzen.
- Wahr/falsch gemischt halten, nicht fast immer dasselbe.
- Nach dem Prüfen immer die richtige Antwort zeigen und im Text die passende Stelle markieren, und zwar bei jeder Frage, nicht nur bei den falschen. Man hat vielleicht geraten.

## Arbeitsweise

- In diesem Repo nach jeder Änderung committen und pushen, ohne Rückfrage.
- Neue Programme bauen und im Browser ausprobieren, bevor man sagt, dass sie fertig sind.
- Dem Besitzer kurz und in einfachem Deutsch berichten: was gemacht wurde, was geprüft ist, was nicht.

## Sonstiges

- Texte und Kommentare auf Deutsch (Schweizer Rechtschreibung): immer Umlaute (ä, ö, ü), nie ein scharfes S (ß), stattdessen ss.
- Commits ohne Co-Autor-Zeile.
