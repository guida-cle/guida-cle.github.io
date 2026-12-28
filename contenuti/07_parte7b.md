## 30. Analisi dati e documenti

**Livello:** Dal Base all'Avanzato

**In breve:** userai Claude per analizzare fogli di calcolo, dati, PDF e documenti lunghi, creare grafici e dashboard e trarre conclusioni affidabili.

### 30.1 Gli strumenti giusti

| Cosa analizzare | Strumento |
|---|---|
| File Excel o CSV occasionali | Chat con caricamento del file (Claude esegue codice per i calcoli) |
| Dashboard da condividere e aggiornare | **Claude Data** (cap. 16) |
| Lavoro dentro Excel | **Claude per Excel** (cap. 22) |
| Documenti lunghi, contratti, report | Chat o **Progetto** con i documenti nella conoscenza |
| Ricerche di mercato | **Ricerca approfondita** (cap. 11) |
| Analisi ripetitive o grandi volumi | **Claude Code** con script, o API |

### 30.2 Analizzare un file di dati

Claude non "stima" i numeri a occhio: quando carichi un file, scrive ed esegue codice per fare i calcoli. Puoi chiedergli di mostrarti il codice usato, per verificarlo.

![Figura 21. Il metodo in 4 passi per analizzare i dati](img/f21_analisi.png){width=16cm}

**Il metodo in 4 passi:**

1. **Esplora:** *"Descrivimi questo file: colonne, tipo di dati, valori mancanti, anomalie."*
2. **Pulisci:** *"Correggi i formati delle date, elimina i duplicati, segnalami i valori strani."*
3. **Analizza:** fai domande precise.
4. **Comunica:** grafici, tabelle, riepilogo, dashboard o presentazione.

### 30.3 Esempio completo: analisi delle vendite

```
Ti allego le vendite 2025-2026 del nostro e-commerce (CSV).
1) Esplora i dati e segnalami problemi di qualità.
2) Calcola fatturato, numero ordini e scontrino medio per mese.
3) Trova i prodotti con la crescita maggiore e quelli in calo.
4) Analizza i clienti: quanti tornano a comprare, entro quanto tempo.
5) Mostra i risultati con 4 grafici chiari.
6) Concludi con 5 azioni concrete per il 2027, ognuna motivata dai dati.
Spiegami ogni passaggio in modo comprensibile a chi non è un analista.
```

Poi: *"Trasforma questa analisi in una dashboard con Claude Data che si aggiorni ogni settimana"* oppure *"Fammi 8 slide per la riunione di lunedì"*.

### 30.4 Analizzare documenti lunghi

Grazie alla finestra di contesto da 1 milione di token, Claude può leggere documenti di centinaia di pagine.

```
Analizza questo contratto di fornitura. Dimmi: oggetto, durata,
prezzi e penali, clausole di recesso, obblighi a mio carico, clausole
insolite o sfavorevoli. Per ognuna indica il numero dell'articolo.
```

```
Confronta queste due versioni del regolamento ed elenca tutte le
differenze, indicando quali sono sostanziali.
```

> **Attenzione.** Per contratti, bilanci e documenti legali Claude è un ottimo primo lettore, ma la valutazione finale spetta a un professionista. Chiedi sempre il riferimento preciso (pagina, articolo) per poter verificare.

### 30.5 Statistica e modelli

Per gli utenti avanzati Claude può eseguire analisi statistiche (regressioni, test di ipotesi, serie storiche, segmentazioni), spiegare quale metodo è adatto e perché, e scrivere il codice in Python o R. Chiedi sempre di dichiarare ipotesi e limiti dell'analisi.

### 30.6 Prompt pronti

**Domande ai dati**

```
Con questi dati rispondi a: [domande]. Per ogni risposta mostra
il calcolo, il grafico più adatto e quanto è affidabile la conclusione.
```

**Report automatico**

```
Prepara un report mensile da questi dati con sempre la stessa
struttura: KPI principali, confronto col mese precedente, anomalie,
commento. Poi trasformalo in una Skill per i prossimi mesi.
```

**Sondaggio**

```
Ecco le risposte a un sondaggio (file). Analizza le domande chiuse
con percentuali e grafici e quelle aperte raggruppando i temi più
frequenti con citazioni di esempio.
```

**Formula Excel**

```
In Excel ho [descrizione colonne]. Scrivi la formula per [obiettivo]
e spiegami come funziona.
```

### 30.7 Caso completo con il risultato: le spese di un'associazione

**Richiesta (con un file Excel di 1.200 righe allegato):**

```
Sono il tesoriere di un'associazione sportiva. Nel file ci sono le
spese 2026. Dimmi dove spendiamo di più, cosa è aumentato rispetto
al 2025 e dove possiamo risparmiare. Linguaggio semplice: lo devo
presentare all'assemblea dei soci.
```

**Risposta di Claude (estratto):**

> Ho controllato il file: 1.203 righe, 4 con importo mancante (righe 87, 412, 640, 1.101: te le elenco a parte) e 6 spese registrate due volte, che ho escluso. Totale 2026: **48.320 €** (+12% sul 2025).
>
> | Voce | 2026 | Var. sul 2025 |
> |---|---|---|
> | Affitto impianti | 19.800 € | +4% |
> | Trasporti trasferte | 9.450 € | **+38%** |
> | Attrezzatura | 7.200 € | −5% |
> | Assicurazioni | 5.900 € | +2% |
> | Altro | 5.970 € | +9% |
>
> **Il dato principale:** quasi tutto l'aumento viene dalle trasferte, salite da 6.850 a 9.450 euro, per via di 6 trasferte in più in pullman a noleggio.
>
> **Dove risparmiare:** (1) accordo annuale con una sola ditta di pullman invece di prenotazioni singole; (2) car pooling per le trasferte sotto i 50 km; (3) rinegoziare l'affitto impianti con un contratto pluriennale.

Claude aggiunge un grafico a barre delle voci di spesa e uno a linee mese per mese.

**Affinamento:** *"Fammi 5 slide per l'assemblea, molto semplici."*

**Risultato:** in pochi minuti il tesoriere ha numeri verificati (con i problemi del file segnalati), una spiegazione comprensibile e una presentazione pronta.

#### Ripasso del capitolo

**Da ricordare**

- Claude calcola con il codice: chiedi di vedere i passaggi.
- Metodo: esplora, pulisci, analizza, comunica.
- Per documenti legali e finanziari chiedi sempre i riferimenti precisi.

**Mettiti alla prova**

1. Analizza un tuo file di dati con il metodo in 4 passi e fatti dare 3 conclusioni motivate.

## 31. Video e animazione

**Livello:** Dal Base all'Avanzato

**In breve:** scoprirai cosa Claude può fare davvero per i video: dalla scrittura alla produzione di animazioni, dall'automazione del montaggio alla preparazione di sottotitoli e contenuti per i social.

### 31.1 Cosa Claude può e non può fare

Claude **non** è un generatore di video: non crea riprese realistiche né persone, e non monta da solo i tuoi filmati in un programma di montaggio come farebbe una persona. Però può fare moltissimo **prima, durante e dopo** il montaggio:

![Figura 22. Le fasi della produzione video in cui Claude può aiutare](img/f22_video.png){width=16cm}

| Fase | Cosa fa Claude |
|---|---|
| Ideazione | Idee, format, analisi del pubblico, calendario editoriale |
| Scrittura | Sceneggiature, testi per la voce fuori campo, scalette, dialoghi |
| Pianificazione | Storyboard, elenco delle inquadrature, piano di produzione |
| Animazione | Animazioni da codice con **Claude Motion** o con Claude Code |
| Montaggio | Script che automatizzano tagli, conversioni, unioni e sottotitoli (FFmpeg); script per programmi come DaVinci Resolve o Premiere |
| Post-produzione | Sottotitoli, trascrizioni, traduzioni, titoli, descrizioni, miniature (progetto grafico) |
| Pubblicazione | Titoli e descrizioni ottimizzati, tag, testi per i social, analisi dei risultati |

### 31.2 Scrittura e pianificazione

**Sceneggiatura**

```
Scrivi la sceneggiatura di un video YouTube di 8 minuti su
"Come risparmiare 200 euro al mese senza rinunce". Pubblico:
25-35 anni. Struttura: gancio nei primi 10 secondi, 5 consigli con
esempi, invito finale. Formato a due colonne: video | audio.
```

**Storyboard ed elenco inquadrature**

```
Da questa sceneggiatura crea uno storyboard: per ogni scena
numero, durata, inquadratura (campo, angolazione, movimento),
cosa si vede, audio, note per il montaggio. In tabella.
```

### 31.3 Animazioni con Claude Motion (piani Team ed Enterprise)

Con **Claude Motion** (cap. 17) crei animazioni esplicative, grafici animati, titoli e presentazioni di prodotto, che esporti in MP4 o invii direttamente a Runway, Descript, HeyGen, Adobe e altri. Un uso tipico: crei in Motion le scene con dati e grafiche, poi le monti in un programma video insieme alle riprese.

### 31.4 Animazioni da codice con qualsiasi piano

Se non hai Motion, Claude può comunque creare animazioni scrivendo codice:

- **Artifacts:** animazioni web (HTML, CSS, JavaScript) da registrare con un programma di cattura dello schermo;
- **Claude Code con Remotion:** Remotion è una libreria che crea video con il codice React. Claude Code scrive le scene, le anteprima e produce un file MP4;
- **Manim o librerie Python:** per animazioni matematiche e didattiche.

```
(in Claude Code) Crea un progetto Remotion per un video di 20
secondi in formato 9:16: il logo che appare, tre frasi che entrano
una dopo l'altra con un'animazione morbida, e un finale con
l'indirizzo del sito. Esporta il video in MP4.
```

### 31.5 Automatizzare il montaggio con FFmpeg

**FFmpeg** è un programma gratuito, usato in tutto il mondo, che lavora sui video da riga di comando. Claude conosce benissimo i suoi comandi e può scriverli per te, o eseguirli direttamente con Claude Code.

Esempi di richieste:

```
Scrivimi il comando FFmpeg per: tagliare il video dal minuto 1:30
al minuto 4:10, convertirlo in formato verticale 1080x1920 con
bande sfocate ai lati, e ridurre il peso del file per Instagram.
```

```
(in Claude Code) Nella cartella "girato" ci sono 40 clip. Uniscile
in ordine di nome, normalizza l'audio, aggiungi una dissolvenza di
mezzo secondo tra una clip e l'altra e il logo in basso a destra.
```

```
Crea i sottotitoli in formato SRT da questa trascrizione con i
tempi, poi il comando FFmpeg per incorporarli nel video.
```

### 31.6 Script per i programmi di montaggio

I programmi professionali si possono automatizzare con script:

- **DaVinci Resolve:** script in Python o Lua (per esempio creare una timeline da un elenco di clip, applicare impostazioni a molte clip);
- **Adobe Premiere Pro e After Effects:** script ed espressioni (per esempio espressioni di After Effects per animare testi e forme).

```
Scrivi un'espressione di After Effects che faccia rimbalzare un
testo quando entra in scena, con un effetto elastico regolabile.
Spiegami dove incollarla.
```

### 31.7 Sottotitoli, trascrizioni e traduzioni

Claude può trasformare una trascrizione in sottotitoli ben divisi, correggerla, tradurla in altre lingue mantenendo i tempi, e adattarla ai limiti di lettura (numero di caratteri per riga). Per ottenere la trascrizione dall'audio puoi usare un servizio di trascrizione o un connettore dedicato, poi passare il testo a Claude.

### 31.8 Contenuti per i social e pubblicazione

```
Da questa sceneggiatura ricava: 5 clip brevi da 30 secondi per
TikTok e Reels (indica minuto di inizio e fine e il testo in
sovrimpressione), titolo YouTube, descrizione con capitoli,
15 tag, testo del post per LinkedIn.
```

```
Progetta 3 varianti di miniatura per questo video: testo grande
di massimo 4 parole, colori contrastanti, espressione di sorpresa.
```

### 31.9 Connettori video

Nella directory dei connettori trovi servizi video e creativi (per esempio HyperFrames di HeyGen). Con un connettore, Claude può inviare testi, scene o richieste direttamente al servizio.

### 31.10 Prompt pronti

**Calendario editoriale video**

```
Crea un calendario editoriale di 3 mesi per un canale YouTube su
[tema]: 2 video a settimana, titolo, idea, formato, durata, obiettivo.
```

**Revisione di una sceneggiatura**

```
Rileggi questa sceneggiatura come un montatore esperto: ritmo,
punti noiosi, cosa tagliare, dove serve una grafica, come
migliorare i primi 15 secondi.
```

**Piano di produzione**

```
Prepara il piano di produzione per girare questo video: location,
attrezzatura, persone, ordine delle riprese per risparmiare tempo,
checklist per il giorno delle riprese.
```

### 31.11 Ricettario FFmpeg: comandi pronti

Questi comandi funzionano su Windows, macOS e Linux una volta installato FFmpeg (sito ufficiale ffmpeg.org; su Mac `brew install ffmpeg`, su Windows `winget install ffmpeg`). Sostituisci i nomi dei file con i tuoi. Se un comando non fa esattamente ciò che ti serve, incollalo a Claude e chiedi di adattarlo.

**Tagliare un pezzo senza ricodificare (velocissimo)**

```
ffmpeg -ss 00:01:30 -to 00:04:10 -i input.mp4 -c copy taglio.mp4
```

**Tagliare in modo preciso al fotogramma (ricodifica)**

```
ffmpeg -i input.mp4 -ss 00:01:30 -to 00:04:10 -c:v libx264 -crf 20 -c:a aac taglio.mp4
```

**Comprimere un video mantenendo una buona qualità**

```
ffmpeg -i input.mp4 -c:v libx264 -crf 23 -preset slow -c:a aac -b:a 128k compresso.mp4
```

Il valore `-crf` va da 18 (qualità altissima, file grande) a 28 (file piccolo): 23 è un buon compromesso.

**Da orizzontale a verticale 9:16 con sfondo sfocato (per Reels e TikTok)**

```
ffmpeg -i input.mp4 -filter_complex "[0:v]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=20:5[bg];[0:v]scale=1080:-2[fg];[bg][fg]overlay=(W-w)/2:(H-h)/2" -c:a copy verticale.mp4
```

**Unire più clip con le stesse caratteristiche**

Crea un file `elenco.txt` con una riga per clip:

```
file 'clip1.mp4'
file 'clip2.mp4'
file 'clip3.mp4'
```

poi:

```
ffmpeg -f concat -safe 0 -i elenco.txt -c copy unito.mp4
```

**Aggiungere il logo in basso a destra**

```
ffmpeg -i input.mp4 -i logo.png -filter_complex "overlay=W-w-40:H-h-40" -c:a copy con_logo.mp4
```

**Incorporare i sottotitoli nel video**

```
ffmpeg -i input.mp4 -vf "subtitles=sottotitoli.srt:force_style='FontSize=22'" -c:a copy sottotitolato.mp4
```

**Estrarre l'audio (per la trascrizione)**

```
ffmpeg -i input.mp4 -vn -c:a libmp3lame -q:a 2 audio.mp3
```

**Normalizzare il volume**

```
ffmpeg -i input.mp4 -af loudnorm=I=-16:TP=-1.5:LRA=11 -c:v copy normalizzato.mp4
```

**Creare una GIF da un pezzo di video**

```
ffmpeg -ss 5 -t 4 -i input.mp4 -vf "fps=12,scale=600:-1:flags=lanczos" animazione.gif
```

**Estrarre un fotogramma (per la miniatura)**

```
ffmpeg -ss 00:00:12 -i input.mp4 -frames:v 1 fotogramma.jpg
```

> **Automazione con Claude Code.** Invece di scrivere i comandi uno per uno, apri Claude Code nella cartella dei video e descrivi il risultato: *"Per ogni video della cartella crea una versione verticale con sottotitoli incorporati e logo, e salvala nella cartella 'social'"*. Claude scrive ed esegue lo script, poi ti mostra il risultato su un primo video prima di elaborare tutti gli altri.

### 31.12 Tutorial: il tuo primo video con Remotion e Claude Code

**Remotion** è una libreria open source che crea video scrivendo codice React: ogni fotogramma è una pagina web. È ideale per titoli animati, grafici animati, video esplicativi e video personalizzati in serie (per esempio 100 video con nomi diversi). Per l'uso commerciale da parte di aziende verifica le condizioni di licenza di Remotion.

**Cosa serve:** Node.js installato e Claude Code (cap. 23).

**Passo 1. Crea il progetto.** In una cartella vuota avvia Claude Code e scrivi:

```
Crea un nuovo progetto Remotion in questa cartella con il comando
ufficiale di creazione, usando il modello vuoto. Poi avvia
l'anteprima e dimmi come aprirla nel browser.
```

Claude esegue il comando di creazione (`npx create-video@latest`), installa le dipendenze e avvia lo **Studio** di Remotion, un'anteprima nel browser con la timeline.

**Passo 2. Descrivi il video.**

```
Crea una composizione di 20 secondi, 1080x1920, 30 fotogrammi al
secondo:
- 0-3 s: il logo (logo.png) appare al centro con una dissolvenza;
- 3-15 s: tre frasi entrano una dopo l'altra dal basso, con un
  movimento morbido: "Ordina online", "Ritira in 30 minuti",
  "Paga in negozio";
- 15-20 s: sfondo verde, testo grande "panificiorossi.it".
Usa il carattere Inter e i colori verde #2E7D32 e bianco.
```

**Passo 3. Rifinisci guardando l'anteprima.** *"Rallenta l'ingresso delle frasi"*, *"aggiungi un leggero zoom sul logo"*, *"metti una musica di sottofondo da musica.mp3 con dissolvenza finale"*.

**Passo 4. Esporta.**

```
Esporta il video in MP4 nella cartella "out".
```

Claude esegue il comando di esportazione (`npx remotion render`) e ti indica il file creato.

**Passo 5. Video in serie (avanzato).**

```
Rendi il testo finale un parametro e crea 5 versioni del video,
una per ciascuna delle nostre sedi (elenco in sedi.csv).
```

> **Per esperti.** Remotion permette di usare dati esterni (per esempio un CSV o un'API) per generare video personalizzati, e di esportare in parallelo o nel cloud. Claude Code può anche scrivere i test visivi e uno script che esporta tutte le versioni in un solo comando.

#### Ripasso del capitolo

**Da ricordare**

- Claude aiuta prima, durante e dopo le riprese, ma non genera filmati realistici.
- FFmpeg e Remotion permettono di automatizzare montaggio e animazioni.

**Mettiti alla prova**

1. Taglia e converti un tuo video in formato verticale con un comando del ricettario.

## 32. Scrittura, marketing e comunicazione

**Livello:** Base e Intermedio

**In breve:** userai Claude per scrivere meglio e più in fretta: articoli, email, testi pubblicitari, social, newsletter e traduzioni.

### 32.1 La tua voce, non quella di Claude

Il rischio della scrittura con l'intelligenza artificiale è un testo generico. Per evitarlo:

- **dai esempi del tuo stile** (o crea uno stile personalizzato, cap. 4);
- **dai informazioni vere:** fatti, aneddoti, dati, opinioni tue;
- **chiedi bozze, poi rivedi:** tieni il controllo del messaggio;
- crea una **Skill** con la tua guida di stile (cap. 20).

### 32.2 Esempi

**Articolo per il blog**

```
Scrivi un articolo di 1.200 parole per il blog della mia enoteca su
"Come scegliere il vino per il pranzo di Natale". Usa questi miei
consigli: [elenco]. Tono competente ma alla mano, sottotitoli,
un box finale con 5 abbinamenti. Ottimizzato per Google.
```

**Strategia di marketing**

```
Crea un piano di marketing di 6 mesi per [attività], budget [cifra]:
pubblico, posizionamento, canali, contenuti, calendario, indicatori
da misurare.
```

**Newsletter**

```
Scrivi la newsletter mensile con queste notizie [elenco]: oggetto
che invogli ad aprirla (3 varianti), apertura personale, notizie
brevi, invito all'azione.
```

**Traduzione e adattamento**

```
Traduci questa pagina del sito in inglese e tedesco, adattando i
riferimenti culturali e il tono per i turisti di quei paesi.
Non tradurre letteralmente gli slogan: proponi equivalenti efficaci.
```

### 32.3 Prompt pronti

```
Riscrivi questo testo per tre canali diversi: LinkedIn (professionale),
Instagram (breve, con emoji), email ai clienti (cordiale).
```

```
Scrivi 10 titoli per [contenuto] usando tecniche diverse: domanda,
numero, beneficio, curiosità, urgenza. Indica la tecnica usata.
```

```
Analizza i testi del sito del mio concorrente [testo] e dimmi come
differenziare il nostro messaggio.
```

### 32.4 Caso completo con il risultato: il post per lanciare un corso

**Richiesta:**

```
Sono un'insegnante di yoga a Torino e il 12 gennaio parte un corso
serale per principianti (lunedì e giovedì 19-20, 8 settimane,
90 euro). Scrivi un post Instagram che convinca chi non ha mai fatto
yoga e ha paura di "non essere abbastanza flessibile".
```

**Risposta di Claude:**

> Non serve toccarsi le punte dei piedi per iniziare yoga. 🧘
>
> Serve solo la voglia di prenderti un'ora per te, dopo il lavoro.
>
> Dal **12 gennaio** parte il corso **per principianti assoluti**:
> lunedì e giovedì, 19-20, per 8 settimane.
>
> Niente pose impossibili, niente gare: partiamo da respiro, postura e movimenti semplici, al tuo ritmo.
>
> 90 € per tutto il corso. Posti limitati a 12 persone.
>
> Scrivimi in DM "PRINCIPIANTE" e ti tengo il posto. 💛

**Affinamento:** *"Dammi anche 3 versioni brevi per le storie e 10 hashtag locali."*

**Risultato:** un testo che risponde direttamente al timore del pubblico, con tutte le informazioni pratiche e un invito chiaro all'azione.

### 32.5 Altri casi di scrittura e comunicazione

**Piano editoriale:**

```
Crea un piano editoriale di 4 settimane per i social della mia
pasticceria: 3 post e 5 storie a settimana, temi a rotazione
(prodotti, dietro le quinte, clienti, stagionalità), orario
consigliato, testo pronto e idea per la foto di ogni post.
```

**Articolo pensato per i motori di ricerca (SEO):**

```
Voglio posizionarmi su Google per "ristrutturazione bagno Padova".
Proponi: titolo, meta descrizione (max 155 caratteri), struttura
dei sottotitoli, domande frequenti da includere, collegamenti interni
al mio sito. Poi scrivi l'articolo con i miei prezzi indicativi:
[prezzi]. Niente frasi riempitive.
```

**Comunicato stampa:**

```
Scrivi un comunicato stampa per l'inaugurazione della nostra nuova
sede a Cagliari: chi, cosa, quando, dove, perché nel primo paragrafo;
una citazione del titolare; informazioni per i giornalisti in fondo.
Massimo una pagina.
```

**Email di vendita in sequenza:**

```
Scrivi una sequenza di 4 email per chi ha scaricato la nostra guida
gratuita sull'orto: benvenuto, consiglio utile, caso di un cliente,
offerta del corso con scadenza. Oggetto e anteprima per ognuna,
tono amichevole, nessuna promessa esagerata.
```

**Revisione di un testo tuo:**

```
Fai l'editor di questo mio racconto: non riscriverlo. Segnala i
punti in cui il ritmo cala, i dialoghi poco credibili e le
ripetizioni, con il numero del paragrafo e un suggerimento.
```

**Comunicazione difficile:**

```
Devo comunicare ai clienti un aumento dei prezzi dell'8% da febbraio.
Scrivi un'email onesta che spieghi i motivi (costi dell'energia e
delle materie prime), ricordi cosa resta invariato e offra uno
sconto a chi rinnova entro gennaio. Niente toni da comunicato.
```

### 32.6 Regole per un uso corretto nel marketing

- **Trasparenza:** nelle recensioni, nelle testimonianze e nei casi dei clienti usa solo fatti e persone reali, con il loro consenso. Non far inventare a Claude recensioni o numeri.
- **Pubblicità corretta:** le affermazioni sui prodotti ("il migliore", "riduce del 50%") devono essere dimostrabili.
- **Diritti:** immagini, musiche e marchi altrui richiedono una licenza (capitolo 35).
- **Etichettatura:** in alcuni casi la normativa europea richiede di segnalare i contenuti generati con l'intelligenza artificiale (capitolo 37).

#### Ripasso del capitolo

**Da ricordare**

- Per scrivere con la tua voce dai esempi, fatti veri e opinioni tue.
- Chiedi bozze e rivedile.

**Mettiti alla prova**

1. Fai riscrivere un tuo testo per tre canali diversi.

## 33. Studio, formazione e ricerca

**Livello:** Base e Intermedio

**In breve:** userai Claude come tutor personale, per studiare meglio, preparare esami, fare ricerca e, per chi insegna, preparare lezioni.

### 33.1 Studiare con Claude (senza farsi fare i compiti)

Claude rende di più quando ti aiuta a **capire**, non quando fa il lavoro al posto tuo. Chiedigli di spiegarti, interrogarti, correggerti, darti indizi.

```
Ho l'esame di Diritto privato tra 3 settimane. Ecco il programma
[programma] e i miei appunti [file]. Preparami un piano di studio
giornaliero, poi ogni giorno interrogami sugli argomenti studiati
come farebbe il professore, e segnami gli argomenti deboli.
```

### 33.2 Strumenti utili per lo studio

- **Progetto** con gli appunti e i libri del corso nella conoscenza.
- **Artifacts** per flashcard interattive, quiz, mappe concettuali.
- **Modalità voce** per ripetere ad alta voce.
- **Ricerca approfondita** per tesine e approfondimenti con fonti.

### 33.3 Ricerca accademica

- Chiedi sempre **fonti verificabili** e controllale: Claude può sbagliare titoli, anni e autori.
- Usa la ricerca web o la Ricerca approfondita per trovare studi reali.
- Per tesi e articoli, usa Claude per strutturare, rivedere e chiarire, non per inventare contenuti.

### 33.4 Claude Science

**Claude Science** (beta, dal piano Pro; nei piani Team ed Enterprise va attivato dall'amministratore) è un ambiente di lavoro per scienziati e ricercatori. Riunisce in un solo posto ricerca bibliografica (per esempio PubMed), notebook Jupyter, R e terminali di calcolo; esegue analisi in più passaggi, produce grafici e bozze di articoli, e conserva il codice e l'ambiente dietro ogni risultato, così è **verificabile e riproducibile**. Un agente revisore controlla citazioni e calcoli. I calcoli possono girare sul tuo computer, nel cloud di Anthropic o sui server del laboratorio.

### 33.5 Per chi insegna

```
Prepara una lezione di 50 minuti su [argomento] per [classe]:
obiettivi, attività introduttiva, spiegazione, esercizio di gruppo,
verifica finale con griglia di valutazione. Includi adattamenti per
studenti con DSA.
```

### 33.6 Prompt pronti

```
Trasforma questi appunti in 30 flashcard domanda/risposta e crea
un'app per ripassarle che ripresenti più spesso quelle che sbaglio.
```

```
Spiegami [concetto] con un'analogia della vita quotidiana, poi
verifica se ho capito con 3 domande di difficoltà crescente.
```

```
Rileggi la mia tesina e dimmi: chiarezza, struttura, argomentazioni
deboli, frasi da riscrivere. Non riscriverla tu: dammi indicazioni.
```

### 33.7 Caso completo con il risultato: il tutor che non dà la soluzione

**Richiesta:**

```
Sono in terza superiore. Non capisco come risolvere le equazioni di
secondo grado. Non darmi le soluzioni: guidami con domande.
Esercizio: x² − 5x + 6 = 0
```

**Risposta di Claude:**

> Va benissimo, ci arriviamo insieme. Prima domanda: un'equazione di secondo grado ha la forma ax² + bx + c = 0. Nella tua equazione, quanto valgono **a**, **b** e **c**? Attento al segno di b!

**Studente:** *a = 1, b = 5, c = 6*

> Quasi! a = 1 e c = 6 sono giusti. Per b guarda bene il segno davanti al 5: nell'equazione c'è scritto **−5x**. Quindi b quanto vale?

**Studente:** *−5*

> Esatto. Ora calcoliamo il **discriminante**, Δ = b² − 4ac. Prova tu a sostituire i valori: quanto ti viene?

Si prosegue così fino alle soluzioni (x = 2 e x = 3), poi Claude propone due esercizi simili e uno con Δ negativo, per verificare che il metodo sia chiaro.

**Risultato:** lo studente arriva da solo alla soluzione e capisce il procedimento, invece di copiarlo.

#### Ripasso del capitolo

**Da ricordare**

- Usa Claude per capire, non per farti fare i compiti.
- Verifica sempre fonti e citazioni.
- Claude Science è l'ambiente dedicato alla ricerca scientifica.

**Mettiti alla prova**

1. Chiedi a Claude di interrogarti su un argomento che stai studiando, una domanda alla volta.

## 34. Lavoro e produttività quotidiana

**Livello:** Base e Intermedio

**In breve:** userai Claude per alleggerire il lavoro di tutti i giorni: email, riunioni, agenda, documenti e automazioni.

### 34.1 Email

Con il connettore della posta, Claude può leggere, riassumere e preparare bozze.

```
Riassumi le email non lette di oggi in 3 gruppi: da gestire subito,
da gestire questa settimana, solo informative. Per quelle urgenti
prepara una bozza di risposta.
```

### 34.2 Riunioni

```
Prima della riunione con [cliente] di domani: cerca nelle email e
nei documenti tutto ciò che riguarda questo cliente e preparami una
pagina con storia del rapporto, questioni aperte e obiettivi.
```

```
Ecco la trascrizione della riunione. Scrivi il verbale con decisioni
e attività, e prepara l'email di riepilogo per i partecipanti.
```

### 34.3 Agenda e priorità

```
Guarda il mio calendario della settimana e le attività in scadenza.
Dimmi se il carico è realistico, cosa posso spostare e blocca due
ore al giorno per il lavoro concentrato.
```

### 34.4 Automazioni

Combinando connettori, attività programmate e, dove disponibile, Claude Duet (cap. 18 e 21), puoi automatizzare:

- il riepilogo mattutino di email e appuntamenti;
- il report settimanale da inviare al capo;
- il controllo delle scadenze (fatture, contratti, rinnovi);
- la raccolta delle richieste dei clienti in una tabella.

### 34.5 Prompt pronti

```
Ogni mattina alle 8 preparami un riepilogo: appuntamenti di oggi,
email importanti arrivate di notte, attività in scadenza, meteo.
```

```
Trasforma questa procedura che faccio a mano ogni mese [descrizione]
in un'automazione: dimmi cosa può fare Claude da solo e cosa devo
controllare io.
```

```
Scrivi una checklist per [attività ricorrente] da usare ogni volta,
con i punti che dimentico più spesso: [elenco].
```

### 34.6 Caso completo con il risultato: la mattina di un libero professionista

**Richiesta (con i connettori di posta e calendario attivi):**

```
Prepara il mio riepilogo di oggi: appuntamenti, email a cui devo
rispondere entro oggi, e un piano della giornata con due ore libere
per lavorare al progetto Rossi.
```

**Risposta di Claude (estratto):**

> **Oggi, martedì 15 dicembre**
>
> **Appuntamenti:** 10:00 call con Studio Bianchi (30 min) · 15:30 dentista.
>
> **Email da gestire oggi:**
> 1. *Rossi srl* chiede la bozza del preventivo entro stasera. Ti ho preparato una risposta che conferma l'invio entro le 18.
> 2. *Commercialista:* serve la fattura di novembre del fornitore Neri. L'ho trovata in un'email del 3 dicembre: vuoi che la inoltri?
> 3. Le altre 14 email non sono urgenti.
>
> **Piano proposto:** 9:00–10:00 email · 10:00–10:30 call · **10:45–12:45 progetto Rossi** (blocco in calendario) · 14:00–15:15 preventivo Rossi · 15:30 dentista · 17:00 invio preventivo.
>
> Confermi che blocco il calendario e inoltro la fattura?

**Risultato:** in un minuto la giornata è organizzata. Claude ha preparato le azioni, ma **ha chiesto conferma** prima di modificare il calendario e inviare email.

### 34.7 Altri usi quotidiani

**Burocrazia e moduli:**

```
Spiegami in parole semplici questa lettera dell'Agenzia delle
Entrate (allegata): cosa mi chiedono, entro quando, cosa succede
se non rispondo e quali documenti devo preparare.
```

**Viaggi di lavoro:**

```
Devo essere a Milano giovedì alle 10 e a Bologna venerdì alle 14,
partendo da Roma. Proponimi l'organizzazione più comoda con treni
e alberghi vicino alle stazioni, con costi indicativi. Cerca online
orari e prezzi aggiornati.
```

**Note vocali e idee al volo:** dal telefono detta un'idea in modalità voce (sezione 4.9) e chiedi: *"Trasforma quello che ti ho detto in un elenco di attività e mettile in un documento 'Idee da sviluppare'."*

**Riordinare i file del computer** (app desktop, con accesso alla cartella):

```
Nella cartella Download ci sono centinaia di file. Proponimi come
organizzarli in sottocartelle (fatture, contratti, foto, altro) e
quali sembrano doppioni. Non spostare né cancellare nulla finché
non approvo l'elenco.
```

**Decisioni ragionate:**

```
Devo scegliere tra due offerte di lavoro (dettagli sotto). Fammi
una tabella con stipendio netto stimato, tempi di spostamento,
crescita, rischi; poi fammi 5 domande per capire cosa conta di più
per me, e solo dopo dammi un parere.
```

### 34.8 Una giornata tipo con Claude

| Momento | Cosa fa Claude | Strumento |
|---|---|---|
| 8:00 | Riepilogo di email, appuntamenti e scadenze | Attività programmata + connettori |
| 9:00 | Prepara la riunione delle 11 con email e documenti del cliente | Connettori (18.7) |
| 11:30 | Verbale e attività dalla trascrizione della riunione | Chat o Claude Docs |
| 14:00 | Analisi del file di vendite e grafici per il capo | Claude per Excel o Claude Data |
| 16:00 | Presentazione per la riunione di domani | Claude Slides |
| 17:30 | Elenco delle cose rimaste aperte e piano per domani | Chat + calendario |

> **Consiglio.** Non automatizzare tutto subito. Scegli **un'attività ripetitiva** che ti pesa, affidala a Claude per due settimane, controlla i risultati e solo dopo passa alla successiva.

#### Ripasso del capitolo

**Da ricordare**

- Email, riunioni e agenda diventano più leggere con i connettori.
- Le attività programmate automatizzano i lavori ricorrenti.

**Mettiti alla prova**

1. Automatizza un riepilogo mattutino delle tue email e degli appuntamenti.

## 35. Immagini, foto e grafica

**Livello:** Base e Intermedio

**In breve:** scoprirai cosa Claude sa fare con le immagini (leggerle, analizzarle, trasformarle in dati) e come ottenere grafica anche se Claude non genera fotografie.

### 35.1 Claude "vede" le immagini

Tutti i modelli attuali leggono le immagini. Puoi caricare foto, screenshot, scansioni, grafici, disegni a mano, schemi tecnici, e chiedere a Claude di:

- **descrivere** cosa c'è nell'immagine;
- **leggere il testo** (anche scritto a mano, in molti casi) e trascriverlo;
- **estrarre dati:** da uno scontrino, una bolletta, una tabella fotografata, un grafico;
- **analizzare:** un grafico di vendite, un'interfaccia da migliorare, un errore sullo schermo;
- **confrontare** due immagini (per esempio due versioni di un progetto grafico).

### 35.2 Esempi pratici

**Da foto a tabella**

```
Ti allego la foto di 6 scontrini della trasferta. Crea una tabella
con data, esercente, categoria (vitto, alloggio, trasporto) e
importo, poi il totale per categoria. Segnalami gli scontrini poco
leggibili.
```

**Errore sullo schermo**

```
Ti allego lo screenshot dell'errore che vedo quando apro il
programma di fatturazione. Cosa significa e cosa posso fare?
```

**Appunti scritti a mano**

```
Trascrivi questi appunti scritti a mano e riorganizzali in un
documento ordinato con titoli ed elenchi.
```

**Grafico da interpretare**

```
Spiegami questo grafico come a qualcuno che non legge mai grafici:
cosa mostra, qual è il messaggio principale, ci sono trucchi visivi
(per esempio assi che non partono da zero)?
```

**Una stanza da arredare**

```
Ecco la foto del mio soggiorno (4x5 metri). Proponimi 3 modi di
disporre divano, tavolo e libreria, con pro e contro, e una lista
della spesa con fasce di prezzo.
```

### 35.3 Limiti nella lettura delle immagini

- Immagini sfocate, piccole o molto scure riducono la precisione: chiedi a Claude di **segnalare ciò che non legge bene**.
- I numeri letti da una foto vanno sempre ricontrollati se sono importanti (importi, codici, dosaggi).
- Claude non riconosce le persone dal volto e non identifica chi compare in una foto.

### 35.4 Creare grafica senza generare fotografie

Claude **non genera fotografie o immagini realistiche** come i generatori di immagini specializzati. Però può creare molta grafica in altri modi:

| Cosa ti serve | Come lo fa Claude |
|---|---|
| Grafiche per social, volantini, banner | **Claude Design** (cap. 15) |
| Icone, loghi semplici, illustrazioni vettoriali | Disegni **SVG** creati con il codice, modificabili |
| Diagrammi, mappe concettuali, organigrammi | **Artifacts** o diagrammi (per esempio Mermaid) |
| Grafici dai dati | Claude Data, Artifacts, Excel (cap. 16, 30) |
| Infografiche | Artifacts o Claude Design |
| Oggetti da stampare in 3D o costruire | **Claude 3D Builds** (vedi 35.6) |
| Immagini fotografiche | Un generatore di immagini dedicato: Claude ti scrive il **prompt perfetto** da usarci |

```
Crea un'icona SVG semplice per la mia app di ricette: una pentola
stilizzata con del vapore, due colori (verde salvia e bianco),
linee pulite, adatta anche a dimensioni piccole.
```

```
Scrivi un prompt dettagliato in inglese per un generatore di
immagini: foto di un tavolo apparecchiato per una cena di Natale
in stile rustico, luce calda di candele, inquadratura dall'alto.
Dammi anche 3 varianti di stile.
```

### 35.5 Accessibilità

Claude è molto utile per rendere le immagini accessibili: scrive **testi alternativi** (alt text) per siti e social, descrive le immagini a chi non vede, controlla il contrasto dei colori di un progetto grafico.

```
Scrivi il testo alternativo per queste 5 foto prodotto del mio
e-commerce: massimo 125 caratteri, descrittivo, senza "immagine di".
```

### 35.6 Oggetti 3D con Claude 3D Builds (beta)

**Claude 3D Builds**, in beta dal 21 dicembre 2026 per i piani **Pro, Max e Ultra**, progetta oggetti reali: descrivi cosa ti serve e Claude crea un modello 3D da perfezionare, stampare o costruire.

1. In **Impostazioni › Funzionalità** (*Capabilities*) controlla che l'esecuzione di codice e la creazione di file siano attive.
2. In una chat chiedi di usare 3D Builds e descrivi l'oggetto, le **misure** e come lo realizzerai. Puoi allegare una foto, uno schizzo o un file CAD (STEP, STL, 3MF, OBJ). Il primo modello richiede alcuni minuti.
3. Chiedi modifiche a parole oppure cambia le misure direttamente sul modello.
4. Provalo con la simulazione o con lo **stress test**, che stima dove un pezzo potrebbe piegarsi o rompersi.
5. Apri **Build it** per l'elenco dei pezzi e le istruzioni, poi esporta in 3MF o STL per la stampa 3D, o in STEP per altri programmi CAD.

```
Usa 3D Builds. Progetta un supporto da scrivania per il telefono:
telefono largo 78 mm e spesso 10 mm con la custodia, inclinazione
di 60 gradi, passaggio per il cavo di ricarica. Lo stamperò in 3D
in PLA. Prima di iniziare fammi le domande che ti servono.
```

I pulsanti sono in inglese, ma puoi scrivere in italiano. Funziona meglio sul web o nell'app desktop e consuma più di una chat normale. Claude rifiuta di progettare armi (anche repliche) e di ricreare personaggi protetti da copyright.

> **Attenzione.** I test sono solo stime: provano un pezzo alla volta e non considerano giunti, urti o ribaltamenti. Prova sempre dal vero tutto ciò che deve reggere un peso o da cui dipende la sicurezza di qualcuno.

#### Ripasso del capitolo

**Da ricordare**

- Claude legge foto, scansioni, grafici e appunti a mano.
- Non genera fotografie: per la grafica usa Claude Design, SVG, Artifacts o un generatore dedicato.
- Con Claude 3D Builds (beta, da Pro a Ultra) progetta oggetti da stampare in 3D: i test di resistenza sono solo stime.

**Mettiti alla prova**

1. Fotografa 3 scontrini e fatti creare una tabella delle spese.

## 36. Claude per professione

**Livello:** Base e Intermedio

**In breve:** troverai, professione per professione, gli usi più utili, i prompt pronti e le cautele da rispettare.

> **Regola generale.** In ogni professione Claude prepara, organizza, spiega e propone; la decisione e la responsabilità restano al professionista. Dati di clienti e pazienti vanno trattati secondo il GDPR e le regole deontologiche: rendili anonimi quando possibile e usa i piani aziendali, con le garanzie contrattuali che offrono.

### 36.1 Avvocati e studi legali

**Usi utili:** prima lettura e sintesi di contratti e atti; confronto tra versioni; scalette di atti e memorie; ricerche preliminari da verificare sulle banche dati ufficiali; spiegazioni per i clienti in linguaggio semplice.

```
Riassumi questo contratto di locazione commerciale in una tabella:
parti, durata, canone e aggiornamento ISTAT, recesso, oneri a carico
del conduttore, clausole insolite. Indica sempre l'articolo.
```

```
Spiega al mio cliente, in linguaggio non tecnico e in mezza pagina,
cosa significa questa clausola e quali rischi comporta.
```

> **Cautela.** Ogni riferimento a norme e sentenze va verificato sulle fonti ufficiali: Claude può citare in modo impreciso numeri di articoli o di sentenze.

### 36.2 Commercialisti e consulenti

**Usi utili:** analisi di bilanci ed estratti conto; spiegazioni di adempimenti per i clienti; preparazione di circolari informative; controllo di fogli di calcolo e formule; scadenzari.

```
Da questo bilancio (PDF) calcola i principali indici: liquidità,
indebitamento, ROE, ROI, margine operativo. Commenta ogni indice in
una riga e segnala i punti di attenzione.
```

```
Scrivi una circolare per i clienti in regime forfettario sulle
scadenze fiscali del primo semestre, con un linguaggio semplice.
Segnala con [DA VERIFICARE] ogni data o importo.
```

> **Cautela.** Le norme fiscali cambiano spesso: usa la ricerca web e verifica sempre su fonti ufficiali (Agenzia delle Entrate, Gazzetta Ufficiale).

### 36.3 Medici e professionisti sanitari

**Usi utili:** materiale informativo per i pazienti in linguaggio semplice; sintesi di articoli scientifici; organizzazione dell'agenda e delle procedure dello studio; traduzioni per pazienti stranieri; preparazione di presentazioni per congressi.

```
Scrivi un foglio informativo di una pagina per i pazienti che
devono fare una colonscopia: preparazione nei 3 giorni prima,
cosa aspettarsi, quando chiamare lo studio. Linguaggio semplice.
```

> **Cautela.** Claude non sostituisce il giudizio clinico: diagnosi, terapie e dosaggi spettano al medico. Non inserire dati identificativi dei pazienti nei piani personali.

### 36.4 Insegnanti e formatori

**Usi utili:** lezioni, verifiche e griglie di valutazione; materiali differenziati per livelli e per studenti con DSA o BES; esercizi con soluzioni; quiz interattivi (Artifacts); comunicazioni alle famiglie.

```
Prepara una verifica di 10 domande su [argomento] per [classe] in
due versioni (A e B) di pari difficoltà, con soluzioni e griglia di
valutazione. Prepara anche una versione semplificata per studenti
con DSA: carattere grande, frasi brevi, niente doppie negazioni.
```

### 36.5 Piccole e medie imprese e commercianti

**Usi utili:** testi per il sito e i social; risposte ai clienti e alle recensioni; preventivi e listini; analisi delle vendite; procedure interne; ricerca di bandi e finanziamenti (da verificare); piccoli strumenti su misura con gli Artifacts.

```
Ho un negozio di ferramenta a Brescia. Creami un modello di
preventivo per i clienti che chiedono lavori su misura: intestazione,
voci, IVA al 22%, condizioni di pagamento, validità 30 giorni.
```

```
Analizza le recensioni Google del mio negozio (te le incollo) e
dimmi i 3 punti forti e i 3 problemi più citati, con proposte.
```

### 36.6 Pubblica amministrazione

**Usi utili:** riscrittura di testi amministrativi in linguaggio chiaro; sintesi di normative e circolari; modulistica; risposte alle domande frequenti dei cittadini; verbali.

```
Riscrivi questo avviso pubblico in linguaggio chiaro, comprensibile
a tutti i cittadini, senza cambiarne il contenuto giuridico. Frasi
brevi, forma attiva, i termini tecnici spiegati la prima volta.
```

> **Cautela.** Gli enti pubblici devono seguire le proprie regole interne sull'uso dell'intelligenza artificiale e le linee guida nazionali; i dati dei cittadini richiedono particolare attenzione.

### 36.7 Creativi, giornalisti e comunicatori

**Usi utili:** brainstorming, scalette, revisione di testi, titoli, adattamento per canali diversi, verifica della coerenza, ricerca di fonti da controllare.

```
Ecco la bozza del mio articolo. Non riscriverla: segnalami i
passaggi poco chiari, le affermazioni che richiedono una fonte, le
ripetizioni e 5 titoli alternativi.
```

### 36.8 Sviluppatori e tecnici informatici

Vedi i capitoli 23–25 e 27. In sintesi: Claude Code per il lavoro quotidiano sul codice, revisione e sicurezza; API e Agent SDK per integrare Claude nei prodotti; MCP per collegare i sistemi aziendali.

#### Ripasso del capitolo

**Da ricordare**

- In ogni professione Claude prepara e propone; la responsabilità resta al professionista.
- Rendi anonimi i dati di clienti e pazienti e verifica norme e numeri.

**Mettiti alla prova**

1. Prova i prompt della tua professione su un caso reale reso anonimo.

