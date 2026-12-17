# Manuale completo di Claude — sito web

Guida gratuita e **non ufficiale** a Claude in italiano, di Manuel De Chiara.
Non affiliata ad Anthropic. Testo con licenza [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.it).

- Testo del manuale: `contenuti/` (italiano) e `contenuti-en/` (inglese, pubblicato in `/en/`)
- Quiz: `quiz/it.json`, `quiz/en.json`
- Generatore del sito: `strumenti/build.py` → `python3 strumenti/build.py` (servono pandoc e beautifulsoup4)
- Pubblicazione: automatica su GitHub Pages a ogni modifica di `main`
- Manuale Word/PDF e presentazione PowerPoint/PDF in `download/`: `bash strumenti/documenti/build.sh` (servono anche LibreOffice, poppler-utils, python-docx e Node.js)
- Recensioni: Supabase (`supabase/schema.sql`, chiavi pubbliche in `strumenti/static/config.js`)
- Aggiornamento settimanale: `AGGIORNAMENTO_SETTIMANALE.md`
- Guida per mettere online il sito: `GUIDA_PUBBLICAZIONE.md`
