#!/bin/bash
# Rigenera i file scaricabili del manuale dagli stessi testi del sito:
#   download/Manuale_Claude.docx e .pdf          (dal Markdown in contenuti/)
#   download/Manuale_Claude_Presentazione.pptx e .pdf  (da presentazione/build.js e notes.js)
# e aggiorna in sito.json le descrizioni dei download (pagine, slide, edizione).
#
# Uso, dalla radice del repository:  bash strumenti/documenti/build.sh
# Servono: pandoc 3.x, LibreOffice (soffice), poppler-utils (pdfinfo, pdftotext),
#          python3 con python-docx, Pillow e numpy, Node.js 18+ con npm.
set -euo pipefail
R=$(cd "$(dirname "$0")/../.." && pwd)
D="$R/strumenti/documenti"
T=$(mktemp -d)
trap 'rm -rf "$T"' EXIT

# Converte in PDF con LibreOffice, con un profilo temporaneo (serve negli ambienti senza home scrivibile).
pdf() { soffice -env:UserInstallation="file://$T/lo" --headless --convert-to pdf --outdir "$2" "$1" >/dev/null 2>&1; }

# ---------- Manuale (Word e PDF) ----------
echo "Manuale: Word..."
pandoc $(ls "$R"/contenuti/[0-9]*.md | sort) -o "$T/m.docx" --resource-path="$R/contenuti" \
  --reference-doc="$D/manuale/reference.docx" --toc --toc-depth=3 -M toc-title="Indice" --highlight-style=tango
python3 "$D/manuale/copertina.py" "$T/m.docx"
cp "$T/m.docx" "$T/base.docx"
# Primo passaggio: indice senza numeri, PDF per sapere a che pagina cade ogni titolo.
python3 "$D/manuale/indice.py" "$T/m.docx" >/dev/null
pdf "$T/m.docx" "$T"
python3 "$D/manuale/pagine.py" "$T/m.pdf" "$T/m.docx.heads.json" "$T/pag.json" >/dev/null
# Secondo passaggio: indice con i numeri di pagina.
cp "$T/base.docx" "$T/m.docx"
python3 "$D/manuale/indice.py" "$T/m.docx" "$T/pag.json" >/dev/null
rm -f "$T/m.pdf"
echo "Manuale: PDF..."
pdf "$T/m.docx" "$T"
mkdir -p "$R/download"
cp "$T/m.docx" "$R/download/Manuale_Claude.docx"
cp "$T/m.pdf" "$R/download/Manuale_Claude.pdf"

# ---------- Dati per la presentazione ----------
PAGINE=$(pdfinfo "$T/m.pdf" | awk '/^Pages:/{print $2}')
python3 - "$R" "$PAGINE" "$T/dati.json" <<'EOF'
import json, glob, re, sys
R, pagine, out = sys.argv[1], sys.argv[2], sys.argv[3]
s = json.load(open(f"{R}/sito.json", encoding="utf-8"))
testo = "".join(open(f, encoding="utf-8").read() for f in sorted(glob.glob(f"{R}/contenuti/[0-9]*.md")))
v = s["verificato_al"]                      # es. "22 dicembre 2026"
dati = {
    "versione": s["versione"],
    "sito": s["indirizzo"].rstrip("/").split("//")[-1],
    "verificato_al": v,
    "mese": " ".join(v.split()[-2:]),       # es. "dicembre 2026"
    "pagine": pagine,
    "capitoli": str(len(re.findall(r"^## \d+\. ", testo, re.M))),
    "appendici": str(len(re.findall(r"^## [A-Z]\. ", testo, re.M))),
    "schemi": str(len(glob.glob(f"{R}/contenuti/img/f*.png"))),
}
json.dump(dati, open(out, "w", encoding="utf-8"), ensure_ascii=False)
print("Dati:", dati)
EOF

# ---------- Presentazione (PowerPoint e PDF) ----------
echo "Presentazione: PowerPoint..."
python3 "$D/presentazione/crop.py" "$R/contenuti/img" "$T/schemi"
(cd "$D/presentazione" && npm ci --silent --no-audit --no-fund)
node "$D/presentazione/build.js" "$T/schemi" "$T/dati.json" "$T/Manuale_Claude_Presentazione.pptx"
echo "Presentazione: PDF..."
pdf "$T/Manuale_Claude_Presentazione.pptx" "$T"
cp "$T/Manuale_Claude_Presentazione.pptx" "$T/Manuale_Claude_Presentazione.pdf" "$R/download/"
SLIDE=$(pdfinfo "$T/Manuale_Claude_Presentazione.pdf" | awk '/^Pages:/{print $2}')

# ---------- Descrizioni dei download in sito.json ----------
python3 - "$R" "$PAGINE" "$SLIDE" <<'EOF'
import json, sys
R, pagine, slide = sys.argv[1], sys.argv[2], sys.argv[3]
p = f"{R}/sito.json"
s = json.load(open(p, encoding="utf-8"))
ver = s["versione"]
testi = {
    "Manuale_Claude.pdf": (f"{pagine} pagine, edizione {ver}", f"{pagine} pages, edition {ver}"),
    "Manuale_Claude.docx": (f"{pagine} pagine, edizione {ver}, modificabile", f"{pagine} pages, edition {ver}, editable"),
    "Manuale_Claude_Presentazione.pdf": (f"{slide} slide da proiettare o stampare", f"{slide} slides to present or print"),
    "Manuale_Claude_Presentazione.pptx": (f"{slide} slide modificabili con note del relatore", f"{slide} editable slides with speaker notes"),
}
for voce in s.get("download", []):
    if voce["file"] in testi:
        voce["desc"], voce["desc_en"] = testi[voce["file"]]
with open(p, "w", encoding="utf-8") as f:
    json.dump(s, f, ensure_ascii=False, indent=2)
    f.write("\n")
print(f"Fatto: manuale {pagine} pagine, presentazione {slide} slide, edizione {ver}.")
EOF
