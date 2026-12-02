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

## Sonstiges

- Texte und Kommentare auf Deutsch (Schweizer Rechtschreibung): immer Umlaute (ä, ö, ü), nie ein scharfes S (ß), stattdessen ss.
- Commits ohne Co-Autor-Zeile.
