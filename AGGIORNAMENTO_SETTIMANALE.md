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
- Controlla che `python3 strumenti/build.py` finisca senza errori.

Se non c'è nessuna novità rilevante, aggiorna solo `ultimo_controllo` in `sito.json`
e apri comunque la PR con titolo "Controllo settimanale: nessuna modifica".

## 4. Apri la pull request
- Ramo: `aggiornamento-AAAA-MM-GG`. Titolo: `Aggiornamento settimanale del GG mese AAAA`.
- Nella descrizione, in italiano semplice:
  1. elenco delle modifiche, ognuna con il capitolo e il link alla fonte ufficiale;
  2. novità scartate e perché (una riga ciascuna);
  3. proposte più grandi che richiedono una decisione di Manuel.
- Non fare merge: lo fa Manuel.
