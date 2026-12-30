# Manuale di Claude — istruzioni per Claude

Questo repository contiene il sito del "Manuale completo di Claude" di Manuel De Chiara
(guida non ufficiale, in italiano, licenza CC BY-NC-SA 4.0).

## Com'è fatto
- `contenuti/*.md`: il testo del manuale (fonte unica). I file si leggono in ordine alfabetico.
  `# Parte …` apre una parte, `## N. Titolo` un capitolo, `## A. Titolo` un'appendice.
  Le immagini sono in `contenuti/img/` e si citano come `img/nome.png`.
- `contenuti-en/*.md`: la versione inglese, con la stessa struttura (`# Part …`, `## N. Title`,
  `# Appendices`, `**Level:**`, `**In short:**`, `#### Chapter review`). Esce in `_site/en/`.
- `quiz/it.json` e `quiz/en.json`: 3 domande per capitolo ({q, o[3], c = indice della risposta giusta, e}).
- `strumenti/build.py`: trasforma i Markdown in sito (`python3 strumenti/build.py`; esce in `_site/`).
  Servono pandoc 3.x e beautifulsoup4.
- `strumenti/documenti/`: genera i file scaricabili in `download/` (manuale Word e PDF dagli stessi Markdown,
  presentazione PowerPoint e PDF da `presentazione/build.js` e `notes.js`): `bash strumenti/documenti/build.sh`.
- `strumenti/static/`: stile, script e `config.js` (chiavi pubbliche di Supabase per le recensioni).
- `sito.json`: titolo, versione, date "verificato al" e "ultimo controllo".
- `seo.json`: titolo e descrizione di ogni pagina per i motori di ricerca, in italiano e inglese.
- `date-pagine.json`: data dell'ultima modifica di ogni pagina; lo aggiorna `build.py`, non modificarlo a mano.
- `aggiornamenti.json`: elenco delle modifiche mostrate nella pagina Novità (la più recente per prima).
- Ogni push su `main` ripubblica il sito con GitHub Actions (`.github/workflows/pubblica.yml`).

## Regole fisse
- Ogni modifica al testo va fatta in italiano E in inglese, così le due versioni restano allineate.
- Italiano, tono semplice ma tecnico; ogni capitolo mantiene lo schema: Livello, In breve,
  spiegazione, come si fa, esempi, prompt pronti (blocchi ``` senza linguaggio), Per esperti, Ripasso.
- Niente logo ufficiale di Claude o Anthropic. Mantieni sempre "Guida non ufficiale, non affiliata ad Anthropic".
- Non inventare: ogni modifica si basa su una fonte ufficiale (Appendice C) e la cita nella descrizione della PR.
- Prezzi in dollari USA, tasse escluse, come li pubblica Anthropic.
- Non cambiare mai `strumenti/static/config.js`, il workflow o lo stile durante gli aggiornamenti dei contenuti.
- Non fare mai push diretto su `main`: proponi sempre una pull request, che Manuel approva.

## Aggiornamento settimanale
Segui `AGGIORNAMENTO_SETTIMANALE.md`.
