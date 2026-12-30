# Procedura dell'aggiornamento settimanale

Questa è la procedura che l'attività programmata di Claude esegue ogni lunedì mattina.
Il risultato è una **pull request** (una proposta di modifica) che Manuel legge e approva.
Nulla va online senza l'approvazione di Manuel.

## 1. Raccogli le novità della settimana
Leggi le fonti ufficiali e annota le novità dalla data in `sito.json` → `ultimo_controllo` a oggi:
- https://claude.com/changelog (app, funzioni, piani)
- https://support.claude.com — note di rilascio
- https://code.claude.com/docs — sezione "What's new" e changelog di Claude Code
- https://platform.claude.com/docs — release notes di API e modelli
- https://claude.com/pricing (solo se cambiano piani o prezzi)
- https://www.anthropic.com/news (annunci: nuovi modelli, nuovi prodotti)

Usa solo fonti ufficiali di Anthropic. Ignora voci, anticipazioni e articoli di terzi.

## 2. Decidi cosa cambia nel manuale
Per ogni novità chiediti: un lettore del manuale farebbe qualcosa di diverso? Se no, scartala.
Classifica le novità rimaste:
- **Correzione**: un'informazione del manuale non è più vera (prezzo, nome di menu, disponibilità, modello).
- **Aggiunta**: una funzione nuova che rientra in un capitolo esistente.
- **Nuovo capitolo o grande riscrittura**: non farla; descrivila nella PR come proposta per Manuel.

## 3. Modifica i file
- Correggi e aggiungi testo in `contenuti/*.md`, nello stesso stile e con lo stesso schema dei capitoli.
- Fai **la stessa modifica in inglese** nel file corrispondente di `contenuti-en/` (stessi titoli numerati,
  schema inglese: `**Level:**`, `**In short:**`, `> **For experts.**`, `#### Chapter review`...).
  Le due versioni devono restare allineate: stesso numero di capitoli, sezioni e prompt.
- Se una domanda dei quiz (`quiz/it.json` e `quiz/en.json`) non è più corretta, aggiornala in entrambe le lingue.
- Aggiungi una riga alla tabella dell'**Appendice E** (cronologia) per le novità importanti.
- Aggiungi una riga all'**Appendice G** (registro delle versioni) con versione minore successiva
  (es. 1.0 → 1.1), data e riassunto.
- In `sito.json` aggiorna `versione`, `verificato_al`, `ultimo_controllo` (formato "22 dicembre 2026")
  e aumenta `build` di 1.
- In `aggiornamenti.json` aggiungi **in cima** un elemento:
  `{"data": "22 dicembre 2026", "titolo": "…", "testo": "…", "titolo_en": "…", "testo_en": "…",
  "pagine": [{"id": "cap-09", "nome": "Capitolo 9", "nome_en": "Chapter 9"}]}`
  (l'`id` è `cap-NN` per i capitoli, `app-x` per le appendici, per esempio `app-e`).
- **Presentazione**: se la modifica cambia qualcosa che compare nelle slide (testo in
  `strumenti/documenti/presentazione/build.js`) o nelle note del relatore (`strumenti/documenti/presentazione/notes.js`),
  correggi anche lì, in italiano, con lo stesso stile. Non aggiungere né togliere slide: le note sono una per slide,
  nello stesso ordine, e il build si ferma se il numero non torna. Versione, data, pagine e capitoli
  si aggiornano da soli (segnaposto come `{{VERSIONE}}` e `{{PAGINE}}`).
- **Titoli e descrizioni per Google**: stanno in `seo.json`, per lingua e pagina (stessi `id` di `aggiornamenti.json`).
  Se una modifica rende superato un titolo o una descrizione, correggili in italiano e in inglese
  (titolo fino a circa 60 caratteri, descrizione fino a circa 160). `{prompt}` e `{capitoli}` si aggiornano da soli.
- Controlla che `python3 strumenti/build.py` finisca senza errori né righe «ATTENZIONE». Il comando aggiorna anche
  `date-pagine.json` (data dell'ultima modifica di ogni pagina, usata nella mappa del sito): includilo nella PR.

## 3b. Rigenera manuale Word/PDF e presentazione
Dopo aver aggiornato testi e `sito.json`, dalla radice del repository esegui:

```
bash strumenti/documenti/build.sh
```

Lo script rifà, dagli stessi Markdown di `contenuti/`, i file scaricabili del sito in `download/`
(`Manuale_Claude.docx`, `Manuale_Claude.pdf`, `Manuale_Claude_Presentazione.pptx`, `Manuale_Claude_Presentazione.pdf`)
e aggiorna in `sito.json` le descrizioni dei download (pagine, slide, edizione).
Servono pandoc 3.x, LibreOffice (`soffice`), poppler-utils, python3 con python-docx, Pillow e numpy, Node.js con npm:
se manca qualcosa installalo (per esempio `apt-get install -y libreoffice-writer libreoffice-impress poppler-utils`,
`pip install python-docx pillow numpy`). Se il build non riesce, apri comunque la PR e spiegalo in cima alla descrizione.
Poi controlla a campione il PDF (copertina, indice con i numeri di pagina, una pagina modificata) e rilancia
`python3 strumenti/build.py`. Includi nella PR tutti i file di `download/` cambiati.

Se non c'è nessuna novità rilevante, aggiorna solo `ultimo_controllo` in `sito.json`, **non** rigenerare i documenti
e apri comunque la PR con titolo "Controllo settimanale: nessuna modifica".

## 4. Apri la pull request
- Ramo: `aggiornamento-AAAA-MM-GG`. Titolo: `Aggiornamento settimanale del GG mese AAAA`.
- Nella descrizione, in italiano semplice:
  1. elenco delle modifiche, ognuna con il capitolo e il link alla fonte ufficiale;
  2. novità scartate e perché (una riga ciascuna);
  3. proposte più grandi che richiedono una decisione di Manuel;
  4. file scaricabili rigenerati: pagine del manuale, numero di slide e slide o note della presentazione cambiate.
- Non fare merge: lo fa Manuel.
