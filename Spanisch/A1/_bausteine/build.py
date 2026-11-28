"""Baut aus vorlage.html und den Daten-Dateien (*.js) die fertigen Übungsprogramme.

Aufruf (im Ordner _bausteine):  python build.py            -> alle Daten-Dateien
                                python build.py gustar.js  -> nur diese

Jede fertige HTML-Datei ist eigenständig (Doppelklick genügt) und landet eine Ebene höher
in Spanisch/A1/, benannt nach dem Feld title der Daten-Datei.
"""
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
OUT = HERE.parent
SKIP = {"validate.js"}


def build(data_file: Path) -> Path:
    data = data_file.read_text(encoding="utf-8")
    m = re.search(r'"?title"?\s*:\s*"([^"]+)"', data)
    if not m:
        raise SystemExit(f"{data_file.name}: kein title gefunden")
    title = m.group(1)
    if "</script" in data.lower():
        raise SystemExit(f"{data_file.name}: darf kein </script enthalten")
    tpl = (HERE / "vorlage.html").read_text(encoding="utf-8")
    html = tpl.replace("__TITLE__", title).replace("/*__DATA__*/", data)
    out = OUT / f"{title}.html"
    out.write_text(html, encoding="utf-8", newline="\n")
    return out


if __name__ == "__main__":
    names = sys.argv[1:] or sorted(p.name for p in HERE.glob("*.js") if p.name not in SKIP)
    for n in names:
        print("gebaut:", build(HERE / n).name)
