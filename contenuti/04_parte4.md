# Parte IV — La suite di Claude

Nel 2026 Claude è diventato anche una suite di strumenti per creare documenti, presentazioni, progetti grafici, fogli di calcolo, dashboard, lavagne e animazioni. Tutti funzionano dentro la conversazione: chiedi ciò che ti serve, Claude lo crea, e tu lo modifichi insieme a lui o a mano.

![Figura 11. I prodotti della suite di Claude e la loro disponibilità](img/f11_suite.png){width=16cm}

| Prodotto | Cosa crea | Disponibilità (dicembre 2026) |
|---|---|---|
| Claude Docs | Documenti | Tutti i piani, compreso Free (beta) |
| Claude Slides | Presentazioni | Tutti i piani, compreso Free (beta) |
| Claude Design | Progetti grafici, prototipi, materiali di marketing | Tutti i piani, compreso Free |
| Claude Data | Dashboard e analisi dei dati | Da Pro in su |
| Claude Sheets | Fogli di calcolo | Tutti i piani, compreso Free |
| Claude Whiteboards | Lavagne per il brainstorming | Tutti i piani, compreso Free (con Free le lavagne non si condividono) |
| Claude Motion | Animazioni e video esplicativi | Solo Team ed Enterprise |

> **Nota.** Docs e Slides sono ancora in **beta**: funzionano, ma possono cambiare. Sheets, Whiteboards e Motion sono usciti dalla beta il 17 dicembre 2026. Nei piani Enterprise è l'amministratore a decidere quando attivarli; se non ha scelto, Sheets, Whiteboards e Motion si attivano da soli il 6 gennaio 2027 nelle organizzazioni che possono usarli.

## 13. Claude Docs

**Livello:** Base

**In breve:** imparerai a scrivere documenti insieme a Claude e a condividerli, commentarli ed esportarli.

### 13.1 Cosa sono

**Claude Docs** sono documenti "vivi" che crei e modifichi con Claude: relazioni, proposte, piani, verbali, guide, curriculum, lettere. Rispetto a un file Word:

- restano **modificabili insieme a Claude**, anche nelle conversazioni successive;
- si **condividono con un link** e le persone possono **commentarli**;
- si possono **esportare** in Word, PDF, Markdown o Google Docs quando servono come file.

### 13.2 Come si usano

1. Chiedi un documento: *"Scrivi una proposta commerciale per un servizio di pulizie per uffici, con prezzi e condizioni."*
2. Claude crea il documento e lo apre accanto alla chat.
3. Modificalo a voce ("rendi la sezione prezzi una tabella") o direttamente nel testo.
4. Condividilo o esportalo quando è pronto.

### 13.3 Esempi

```
Crea un documento "Procedura di accoglienza nuovi dipendenti" per
un'azienda di 30 persone: prima settimana giorno per giorno,
documenti da firmare, contatti utili, checklist finale.
```

```
Trasforma questi appunti in un verbale formale della riunione di
condominio, con delibere numerate e votazioni.
[appunti]
```

> **Per esperti.** Quando un collega lascia un commento su un documento, puoi chiedere a Claude di rispondere al commento o di applicare la modifica richiesta. Un documento può essere diviso in schede (tab) e contenere grafici collegati ai dati.

### 13.4 Dalla richiesta al documento finito, passo passo

Un documento importante non si ottiene con una sola richiesta: si costruisce in quattro fasi, come faresti con un collaboratore.

1. **Prima la struttura.** Chiedi solo l'indice: *"Proponimi la struttura di una policy aziendale sul lavoro da remoto: titoli delle sezioni e una riga su cosa contiene ognuna. Non scrivere ancora il testo."* Correggi la struttura finché ti convince: è il momento in cui una modifica costa meno.
2. **Poi il testo, una sezione alla volta** per i documenti lunghi: *"Scrivi le sezioni 1–3. Tono formale ma chiaro, frasi brevi, nessun gergo legale inutile."*
3. **Revisione mirata.** Invece di "miglioralo", chiedi interventi precisi: *"Nella sezione 4 trasforma le regole in una tabella Chi/Cosa/Quando"*, *"Accorcia l'introduzione a 80 parole"*, *"Controlla che i termini 'dipendente' e 'collaboratore' siano usati sempre allo stesso modo"*.
4. **Controllo finale e consegna.** Chiedi a Claude di rileggere il documento come lo leggerebbe il destinatario (*"Rileggilo come un dipendente nuovo: cosa non è chiaro?"*), poi condividi il link o esporta.

### 13.5 Collaborare: commenti, schede e versioni

- **Commenti.** Chi riceve il link può commentare un passaggio. Puoi chiedere a Claude di rispondere al commento o di applicare la modifica richiesta, senza riscrivere tutto.
- **Schede (tab).** Un documento lungo si divide in schede: per esempio "Policy", "Moduli", "Domande frequenti". Ogni scheda si modifica in modo indipendente.
- **Grafici collegati ai dati.** In un report puoi inserire grafici costruiti sui dati che hai fornito; se i dati cambiano, chiedi a Claude di aggiornarli.
- **Esportazione.** Word (.docx) per chi deve modificarlo in Office, PDF per la versione definitiva da firmare o stampare, Markdown per siti e wiki, Google Docs per chi lavora in Google.

> **Consiglio.** Tieni il documento "vivo" in Claude Docs finché ci lavori, ed esporta solo la versione definitiva. Così eviti di avere dieci file con nomi come *policy_v3_finale_DAVVERO.docx*.

### 13.6 Caso completo con il risultato: la policy sul lavoro da remoto

**Richiesta:**

```
Crea un documento "Policy sul lavoro da remoto" per uno studio di
commercialisti con 12 persone. Regole: massimo 2 giorni a settimana
da casa, da concordare entro il venerdì precedente; reperibilità
9-13 e 14-17; i dati dei clienti si aprono solo con la VPN dello
studio; niente reti Wi-Fi pubbliche. Aggiungi un modulo di richiesta
e 5 domande frequenti. Tono chiaro e cordiale.
```

**Risultato di Claude (estratto del documento):**

> **Policy sul lavoro da remoto — Studio [Nome]**
>
> **1. A chi si applica.** A tutti i dipendenti e collaboratori dello studio.
>
> **2. Quanti giorni.** Puoi lavorare da casa fino a **2 giorni a settimana**. Comunica i giorni al responsabile **entro il venerdì** della settimana precedente.
>
> **3. Quando essere raggiungibili.**
>
> | Fascia | Orario |
> |---|---|
> | Mattina | 9:00–13:00 |
> | Pomeriggio | 14:00–17:00 |
>
> **4. Sicurezza dei dati.** I dati dei clienti si aprono **solo tramite la VPN dello studio**. Non usare reti Wi-Fi pubbliche (bar, stazioni, hotel)...
>
> *Scheda 2 – Modulo di richiesta · Scheda 3 – Domande frequenti*

Il lavoro di rifinitura è stato poi: *"Aggiungi una sezione su cosa fare in caso di smarrimento del portatile"* e *"Esporta in PDF con il logo dello studio in alto"*.

### 13.7 Limiti da conoscere

- Claude Docs è pensato per documenti di testo, anche lunghi; per impaginazioni grafiche complesse (brochure, riviste) è più adatto Claude Design (capitolo 15).
- L'esportazione in Word conserva testo, titoli, tabelle e immagini; layout molto elaborati possono richiedere un ritocco finale in Word.
- I documenti con dati personali o riservati seguono le regole del tuo piano e della tua organizzazione: controlla con chi condividi il link.

### 13.8 Altri prompt pronti

```
Rileggi questo documento come un revisore severo: elenca le frasi
ambigue, le ripetizioni e i punti in cui manca un'informazione.
Non riscriverlo: dammi solo l'elenco, poi decido io.
```

```
Crea una versione "in breve" di questo documento in una sola pagina,
da mettere come prima scheda, con i 7 punti che tutti devono sapere.
```

```
Confronta queste due versioni del contratto e fammi una tabella con
ogni differenza: sezione, testo vecchio, testo nuovo, effetto pratico.
```

#### Ripasso del capitolo

**Da ricordare**

- Claude Docs sono documenti modificabili con Claude, commentabili ed esportabili.

**Mettiti alla prova**

1. Crea un documento di procedura per un'attività che svolgi spesso e condividilo con un collega.

## 14. Claude Slides

**Livello:** Base

**In breve:** vedrai come creare presentazioni complete con Claude, modificarle, presentarle e scaricarle in PowerPoint o PDF.

### 14.1 Cosa sono

**Claude Slides** crea presentazioni modificabili: Claude scrive i contenuti, sceglie l'impaginazione, aggiunge grafici e immagini. Puoi poi:

- modificare ogni diapositiva a mano o chiedendo a Claude;
- **presentare** direttamente da Claude;
- **scaricare** la presentazione in **PowerPoint** o **PDF**.

### 14.2 Come ottenere una buona presentazione

Una presentazione efficace nasce da un buon brief. Indica sempre:

- **pubblico** (chi ascolta, cosa sa già);
- **obiettivo** (informare, convincere, formare);
- **durata** o numero di diapositive;
- **materiale di partenza** (documenti, dati, appunti);
- **stile** (sobrio, colorato, aziendale con i tuoi colori).

### 14.3 Esempio completo

```
Crea una presentazione di 12 slide per presentare al consiglio di
amministrazione i risultati 2026 della nostra azienda (dati nel file
allegato). Pubblico: consiglieri, poco tempo, vogliono numeri chiari.
Struttura: sintesi in una slide, ricavi e margini con grafici,
confronto con il 2025, 3 rischi, 3 priorità per il 2027.
Stile sobrio, colori blu e grigio, massimo 30 parole per slide,
note del relatore per ogni slide.
```

Poi rifinisci: *"La slide 4 è troppo piena, dividila in due"*, *"Aggiungi una slide finale con le domande frequenti"*.

> **Alternativa.** Se lavori già in PowerPoint, puoi usare **Claude per PowerPoint** direttamente dentro il programma (capitolo 22).

### 14.4 Dal documento alla presentazione

Il modo più veloce per ottenere slide di qualità è partire da un materiale che esiste già: una relazione, un Claude Docs, un foglio di dati, gli appunti di una riunione.

1. Allega o richiama il materiale: *"Usa il documento 'Piano marketing 2027' di questa conversazione."*
2. Chiedi prima la **scaletta**: titolo di ogni slide e messaggio principale in una frase. Una presentazione funziona se, leggendo solo i titoli, si capisce già il discorso.
3. Approva la scaletta, poi chiedi le slide complete, con grafici e note del relatore.
4. Rifinisci slide per slide e chiedi una **prova generale**: *"Fammi le 5 domande più difficili che potrebbe fare il pubblico, con una risposta breve per ciascuna."*

### 14.5 Le regole di una buona slide

Puoi chiedere a Claude di applicarle, ma è utile conoscerle per giudicare il risultato:

- **un messaggio per slide**, scritto nel titolo come frase completa ("I ricavi crescono del 12% grazie all'online", non "Ricavi");
- poche parole: il discorso è tuo, la slide lo accompagna;
- un grafico deve dire una cosa sola: evidenzia il dato importante con il colore;
- numeri arrotondati e con l'unità di misura;
- una slide finale con la richiesta o la prossima azione, non solo "Grazie".

### 14.6 Caso completo con il risultato: la formazione per i nuovi assunti

**Richiesta:**

```
Crea una presentazione di 10 slide per la prima giornata dei nuovi
assunti di un'azienda di logistica (80 dipendenti). Contenuti: chi
siamo, i 4 reparti, sicurezza in magazzino (DPI obbligatori, aree
vietate, cosa fare in caso di incidente), strumenti informatici,
a chi chiedere. Durata del discorso: 20 minuti. Stile pulito,
colori arancio e grigio. Note del relatore per ogni slide.
```

**Scaletta proposta da Claude (estratto):**

> 1. **Benvenuti in [Azienda]: da oggi fate parte di una squadra di 80 persone**
> 2. **Quattro reparti, un solo obiettivo: consegne puntuali** — schema dei reparti
> 3. **In magazzino la sicurezza viene prima della velocità** — i 3 DPI obbligatori con icone
> 4. **Le aree con il bordo giallo sono vietate senza autorizzazione** — piantina semplificata
> 5. **In caso di incidente: fermati, avvisa, non spostare l'infortunato** — 3 passi numerati
> ...
> 10. **La vostra prima settimana** — calendario e referenti
>
> *Note del relatore, slide 3:* "Mostrate fisicamente scarpe, giubbotto e guanti. Chiedete chi ha già lavorato in un magazzino: è il momento giusto per far parlare i partecipanti."

### 14.7 Esportare e presentare

- **Presentare da Claude:** utile per riunioni online, condividendo lo schermo.
- **PowerPoint:** scegli questa esportazione se qualcuno deve modificarla o se l'azienda ha un modello obbligatorio. Testi, forme e grafici restano modificabili.
- **PDF:** per l'invio dopo la riunione o per la stampa.

> **Limiti.** Le animazioni elaborate e le transizioni particolari di PowerPoint vanno aggiunte nel programma. Se devi usare un modello aziendale molto rigido, lavora direttamente in PowerPoint con Claude per PowerPoint (capitolo 22).

```
Trasforma questa presentazione in una versione da leggere senza
relatore: aggiungi in ogni slide 2-3 righe di spiegazione e una
slide iniziale con il riassunto. La invierò via email.
```

#### Ripasso del capitolo

**Da ricordare**

- Una buona presentazione nasce da un brief con pubblico, obiettivo, durata e stile.
- Le slide si presentano da Claude o si scaricano in PowerPoint e PDF.

**Mettiti alla prova**

1. Trasforma un tuo documento in una presentazione di 8 slide con note del relatore.

## 15. Claude Design

**Livello:** Base, con approfondimenti Intermedi

**In breve:** scoprirai come creare progetti grafici, prototipi di app e siti, materiali di marketing e presentazioni visive con Claude Design.

### 15.1 Cosa crea

**Claude Design** è nato ad aprile 2026 come prodotto separato e dal dicembre 2026 è **integrato in Claude** su tutti i piani. Crea:

- **progetti di interfaccia** per app e siti (schermate, wireframe);
- **prototipi interattivi**, cliccabili;
- **materiali di marketing:** landing page, grafiche per i social, volantini, one-pager;
- presentazioni dal forte impatto visivo.

### 15.2 Il sistema di design

Il punto di forza di Claude Design è il **sistema di design**: Claude legge i tuoi materiali (sito, file grafici, codice) e ricava colori, caratteri e componenti del tuo marchio. Da quel momento i nuovi progetti rispettano automaticamente la tua identità visiva. Un team può avere più sistemi di design, per esempio uno per ogni marchio.

### 15.3 Esportare e passare allo sviluppo

Un progetto di Claude Design può essere:

- condiviso con un link;
- esportato in **Canva**, **PDF**, **PowerPoint** o **HTML**;
- passato a **Claude Code** con un pacchetto di consegna, così Claude Code costruisce davvero l'app o il sito (capitolo 24). In Claude Code esiste anche il comando `/design` che porta le tavole di Claude Design nel terminale.

### 15.4 Esempi

```
Progetta la home page di un agriturismo in Toscana: foto grande
in alto, sezioni camere, ristorante, esperienze, prenotazione.
Stile caldo e rustico ma moderno. Proponimi 3 varianti.
```

```
Crea 5 grafiche quadrate per Instagram per promuovere i saldi
invernali del mio negozio di abbigliamento, coerenti con il nostro
logo (allegato) e con i colori bordeaux e crema.
```

> **Nota.** Se usavi il vecchio sito separato di Claude Design, i progetti andavano spostati in Claude o scaricati entro il 14 dicembre 2026.

### 15.5 Creare il tuo sistema di design, passo passo

1. **Raccogli i materiali:** logo, indirizzo del sito, qualche grafica già usata (volantini, post), eventuale manuale del marchio.
2. **Chiedi a Claude di ricavare il sistema:** *"Crea il sistema di design del mio marchio a partire da questi materiali."*
3. **Controlla il risultato.** Claude mostra colori (con i codici), caratteri, stili dei pulsanti, spaziature, tono delle immagini. Correggi ciò che non è esatto: *"Il verde principale è #2E7D4F, non quello che hai trovato sul sito"*.
4. **Usalo.** Da quel momento ogni nuovo progetto parte con la tua identità visiva. Se hai più marchi, crea un sistema per ciascuno e indica quale usare.

### 15.6 Caso completo con il risultato: la campagna di una palestra

**Richiesta:**

```
Usa il sistema di design "Palestra Forma". Crea la campagna di
gennaio "Ricomincia da te": una landing page con modulo di iscrizione
alla prova gratuita, 3 post quadrati per Instagram, 1 storia verticale
e un volantino A5 da stampare. Messaggio: prima settimana gratis,
corsi per tutti i livelli, istruttori certificati.
```

**Risultato (descrizione delle tavole prodotte):**

> - **Landing page:** in alto foto a tutta larghezza con il titolo "Ricomincia da te" e il pulsante "Prenota la prova gratuita"; sotto, tre riquadri (Per tutti i livelli · Istruttori certificati · Prima settimana gratis), orari dei corsi, opinioni degli iscritti, modulo con nome, telefono e corso preferito.
> - **Post Instagram:** tre varianti con lo stesso impianto grafico: una con il titolo, una con l'offerta, una con un'opinione di un iscritto.
> - **Storia 9:16:** testo grande in alto, adesivo "Prima settimana gratis", invito a scorrere.
> - **Volantino A5:** fronte con titolo e offerta, retro con orari, indirizzo e codice QR verso la landing page.

Le rifiniture: *"Nei post usa foto con persone di età diverse"*, *"Nel volantino aumenta il contrasto: verrà stampato in bianco e nero"*.

### 15.7 Dalla tavola al prodotto vero

- Per **stampare**, esporta in PDF e chiedi a Claude di verificare formato, margini e abbondanza richiesti dalla tipografia.
- Per i **social**, esporta le immagini o passa a **Canva** se il team lavora lì.
- Per un **sito o un'app**, invia il progetto a Claude Code con il pacchetto di consegna: Claude Code riceve le schermate, i componenti e il sistema di design e scrive il codice (capitoli 24 e 29).

> **Limiti.** Claude Design crea composizioni grafiche e interfacce, ma non sostituisce un fotografo: per le foto usa le tue o immagini con licenza (capitolo 35). Prima di stampare grandi quantità, controlla sempre una prova di stampa.

```
Prendi questa tavola e crea le varianti per tutti i formati della
campagna: 1080x1080, 1080x1920, banner 1200x628 e locandina A3.
Mantieni gerarchia e colori, adatta solo l'impaginazione.
```

#### Ripasso del capitolo

**Da ricordare**

- Claude Design crea interfacce, prototipi e grafiche, rispettando il sistema di design del marchio.
- I progetti si esportano in Canva, PDF, PowerPoint, HTML o passano a Claude Code.

**Mettiti alla prova**

1. Progetta 3 varianti di un volantino per un evento e scegli la migliore.

## 16. Claude Data, Sheets e Whiteboards

**Livello:** Intermedio

**In breve:** conoscerai tre strumenti per lavorare con i numeri e con le idee: dashboard, fogli di calcolo e lavagne condivise.

### 16.1 Claude Data

**Claude Data** (prima si chiamava Claude Dashboards) crea **dashboard** e **storie dei dati** a partire dai tuoi dati: file, fogli di calcolo o fonti collegate con i connettori. Funzioni principali:

- grafici e indicatori aggiornabili;
- **storie dei dati**, cioè analisi raccontate passo per passo;
- **definizioni certificate delle metriche**, così tutti in azienda calcolano "fatturato" o "clienti attivi" allo stesso modo;
- condivisione dal vivo e aggiornamento automatico con frequenza impostabile;
- rispetto dei colori e degli stili aziendali.

Nei piani **Team** ed **Enterprise** due funzioni sono uscite dalla beta il 17 dicembre 2026: le **query certificate** (il team dei dati approva una query e le nuove dashboard la riusano; i grafici costruiti su di essa mostrano un badge) e la **condivisione dal vivo** (i colleghi che aprono una dashboard condivisa vedono i risultati delle tue connessioni anche senza accesso alla fonte dei dati, limitatamente alle query di quella dashboard). Servono un connettore ai dati, per esempio un data warehouse o un CRM. L'amministratore le gestisce in Impostazioni dell'organizzazione → Artifacts.

```
Con i dati di vendita allegati crea una dashboard con: fatturato
mensile, top 10 prodotti, vendite per regione su mappa, confronto
con l'anno precedente. Aggiungi una breve storia dei dati che spieghi
i 3 fenomeni più importanti.
```

### 16.2 Claude Sheets

**Claude Sheets** è un foglio di calcolo che Claude costruisce e modifica insieme a te: crea tabelle, formule, grafici, controlla gli errori e spiega i calcoli. Dal 17 dicembre 2026 è uscito dalla beta ed è disponibile in tutti i piani, compreso il Free.

```
Crea un foglio per gestire le iscrizioni a un corso: nome, email,
data, quota pagata sì/no, totale incassato, elenco di chi deve ancora
pagare che si aggiorna da solo.
```

### 16.3 Claude Whiteboards

**Claude Whiteboards** è una lavagna condivisa dove il team fa brainstorming con Claude: idee, schemi, mappe, gruppi di post-it. Claude può proporre idee, raggrupparle per temi e trasformarle in un piano. Dal 17 dicembre 2026 è uscito dalla beta ed è disponibile in tutti i piani; con il piano Free però le lavagne non si possono condividere con un link o un invito. Nel piano Team è attivo in modo predefinito.

```
Apri una lavagna per il brainstorming sul nome del nostro nuovo
prodotto: proponi 30 nomi raggruppati per stile, poi aiutaci a
votare e a scegliere i 3 finalisti.
```

### 16.4 Claude Data passo passo

1. **Carica i dati** (Excel, CSV) o collega la fonte con un connettore.
2. **Fai descrivere i dati prima di tutto:** *"Descrivi queste colonne, segnala valori mancanti, duplicati e anomalie."* Una dashboard costruita su dati sporchi è bella ma sbagliata.
3. **Definisci le metriche** a parole: *"Per 'cliente attivo' intendiamo chi ha comprato negli ultimi 90 giorni."* Nei piani aziendali queste definizioni si possono **certificare**, così tutti le usano uguali.
4. **Chiedi la dashboard** indicando chi la guarderà e che decisione deve prendere.
5. **Imposta l'aggiornamento** automatico se i dati arrivano da una fonte collegata, e condividi il link.

### 16.5 Caso completo con il risultato: la dashboard di un negozio online

**Richiesta (con il file degli ordini 2026 allegato):**

```
Crea una dashboard per il titolare di un negozio online di
prodotti tipici. Deve capire in 30 secondi come va il mese.
Indicatori: fatturato del mese contro lo stesso mese 2025, numero
ordini, scontrino medio, percentuale di clienti che riacquistano.
Grafici: fatturato per mese, top 10 prodotti, ordini per regione.
Aggiungi una storia dei dati con i 3 fatti più importanti.
```

**Risultato di Claude (estratto della storia dei dati):**

> **1. Dicembre trascina l'anno.** Il fatturato di dicembre è il 31% del totale annuo, quasi tutto dovuto alle confezioni regalo.
>
> **2. Pochi prodotti fanno la differenza.** I primi 5 prodotti valgono il 58% del fatturato; 3 di questi sono stati esauriti per 9 giorni a novembre.
>
> **3. I clienti del Nord tornano di più.** Il 34% dei clienti di Lombardia e Piemonte riacquista entro 6 mesi, contro il 19% della media.
>
> *Suggerimento:* aumentare le scorte dei 5 prodotti principali prima di novembre e provare una promozione di riacquisto per le regioni con il tasso più basso.

> **Attenzione.** Le cifre di una storia dei dati vanno controllate a campione sui dati originali, soprattutto prima di prendere decisioni importanti (capitolo 30).

### 16.6 Claude Sheets in pratica

Il punto di forza di Sheets è che **puoi chiedere perché**: ogni formula può essere spiegata, corretta o rifatta a parole.

```
Nel foglio delle iscrizioni aggiungi:
- una colonna "Giorni di ritardo" per chi non ha pagato, calcolata
  dalla data di iscrizione;
- una formattazione rossa per chi è in ritardo di più di 15 giorni;
- un riepilogo in alto con incassato, da incassare e numero di
  iscritti per corso.
Spiegami ogni formula in una riga.
```

Esempio di spiegazione che Claude fornisce:

> `=SE(E2="No"; OGGI()-C2; "")` — se la quota non è pagata (colonna E), calcola i giorni passati dalla data di iscrizione (colonna C); altrimenti lascia vuoto.

Altri usi tipici: budget familiari e aziendali, piani di ammortamento, calcolo dei turni, inventari, confronto di preventivi, simulazioni "cosa succede se".

> **Consiglio.** Se il foglio deve poi essere usato in Excel, chiedi a Claude di evitare funzioni che esistono solo in alcuni programmi e di scaricarlo nel formato che ti serve. Per lavorare direttamente nei file Excel esistenti c'è anche Claude per Excel (capitolo 22).

### 16.7 Claude Whiteboards in pratica

Una lavagna funziona bene in tre momenti di una riunione:

1. **Divergere:** tutti aggiungono idee, Claude ne propone altre e fa domande per allargare il campo.
2. **Raggruppare:** Claude raccoglie le idee in temi e dà un nome a ogni gruppo.
3. **Convergere:** si vota, Claude riassume le scelte e trasforma i gruppi vincenti in un piano con responsabili e scadenze, pronto da portare in Claude Docs.

```
Sulla lavagna ci sono le idee del team per ridurre i resi dei
clienti. Raggruppale per causa, elimina i doppioni, valuta ogni
gruppo per impatto e facilità (alto/medio/basso) e proponi un
piano di 30 giorni con le 3 azioni migliori.
```

#### Ripasso del capitolo

**Da ricordare**

- Claude Data crea dashboard e storie dei dati; Sheets fogli di calcolo; Whiteboards lavagne di gruppo.

**Mettiti alla prova**

1. Carica un file di dati e chiedi una dashboard con 4 indicatori.

## 17. Claude Motion

**Livello:** Intermedio

**In breve:** scoprirai come creare animazioni e video esplicativi con Claude Motion e come portarli nei programmi di montaggio.

### 17.1 Cosa fa (e cosa non fa)

**Claude Motion**, in beta da ottobre 2026 e disponibile in versione definitiva dal 17 dicembre 2026, crea **animazioni scrivendo codice**: anima i tuoi testi, grafici, forme e immagini. È pensato per spiegare il tuo lavoro:

- video esplicativi;
- grafici e dati animati;
- presentazioni di prodotto animate;
- titoli, sigle e infografiche in movimento.

**Non** genera filmati realistici né persone: non è un generatore video. Per le riprese reali o la generazione di scene servono altri strumenti, con cui però Motion si integra.

### 17.2 Come si usa

1. Descrivi l'animazione: contenuto, durata, stile, formato (orizzontale o verticale).
2. Claude crea l'animazione come **artifact**: la vedi subito e puoi chiedere modifiche o intervenire tu.
3. Esporta in **MP4**, oppure inviala direttamente a programmi di montaggio e video: **Adobe, Descript, HeyGen, Higgsfield, invideo, Luma AI, Runway** (Canva e Captions annunciati come prossimi).

![Figura 12. Il flusso di lavoro di Claude Motion](img/f12_motion.png){width=16cm}

> **Attenzione.** Il file MP4 arriva nei programmi di montaggio come una clip unica: testi e forme non sono più modificabili lì. Per cambiarli, modifica l'animazione in Claude e inviala di nuovo.

### 17.3 Disponibilità

A dicembre 2026 Claude Motion è disponibile solo sui piani **Team** ed **Enterprise**, senza costi aggiuntivi oltre ai limiti del piano. Nei piani Enterprise, se l'amministratore non ha scelto, si attiva da solo il 6 gennaio 2027. Se usi Free, Pro, Max o Ultra, nel capitolo 31 trovi alternative che funzionano con ogni piano (per esempio animazioni da codice con Claude Code).

### 17.4 Esempi

```
Crea un'animazione di 30 secondi, formato verticale 9:16, che mostri
la crescita dei nostri clienti dal 2022 al 2026 (dati sotto) con un
grafico a barre che cresce, il logo all'inizio e un invito finale
a visitare il sito. Colori del nostro marchio: verde e bianco.
```

```
Crea un video esplicativo di 60 secondi su come funziona la nostra
app in 3 passaggi, con icone animate e testi brevi, da usare come
scena iniziale di un video più lungo in Runway.
```

### 17.5 Scrivere un buon brief: lo storyboard per scene

Un'animazione riuscita nasce da uno **storyboard**: la sequenza delle scene con durata, testo e movimento. Puoi scriverlo tu o chiederlo a Claude, ma approvalo prima di far creare l'animazione.

| Scena | Durata | Cosa si vede | Testo |
|---|---|---|---|
| 1 | 0–4 s | Il logo appare dal centro | — |
| 2 | 4–12 s | Tre icone entrano una alla volta | "Ordina · Ritira · Paga" |
| 3 | 12–22 s | Grafico che cresce da 0 a 12.000 | "12.000 clienti in un anno" |
| 4 | 22–30 s | Sfondo colorato, indirizzo del sito | "Provalo oggi" |

Nel brief indica sempre: **formato** (16:9 per YouTube e presentazioni, 9:16 per storie e reel, 1:1 per i post), **durata**, **colori e caratteri** del marchio, **ritmo** (calmo, energico), e se ci sarà una **voce fuori campo** o una musica, così Claude lascia il tempo giusto.

### 17.6 Caso completo con il risultato: il video per un'app di prenotazione

**Richiesta:**

```
Crea un'animazione di 30 secondi in 16:9 per presentare la nostra
app di prenotazione per parrucchieri. Prima proponimi lo storyboard
in tabella, poi, quando lo approvo, crea l'animazione. Colori viola
e bianco, carattere arrotondato, ritmo vivace. Lascia spazio per una
voce fuori campo che registreremo noi.
```

**Risposta di Claude (primo passo):**

> Ecco lo storyboard in 5 scene. Ho previsto circa 70 parole di voce fuori campo, che si leggono comodamente in 30 secondi.
>
> | Scena | Durata | Cosa si vede | Voce fuori campo |
> |---|---|---|---|
> | 1 | 0–5 s | Un telefono con il calendario pieno di appuntamenti segnati a penna | "Ancora appuntamenti su carta?" |
> | 2 | 5–12 s | Il calendario si trasforma nell'app | "Con [App] i clienti prenotano da soli, 24 ore su 24." |
> | ... | | | |
>
> Vuoi che modifichi qualcosa prima di creare l'animazione?

Dopo l'approvazione, Claude crea l'animazione come artifact; le richieste successive sono del tipo *"Rallenta la scena 3"*, *"Il logo finale deve restare fermo 3 secondi"*. Infine si esporta in MP4 e si invia al programma di montaggio dove si aggiunge la voce.

### 17.7 Consigli e limiti

- Chiedi sempre prima lo storyboard: modificare una tabella è più veloce che rifare un'animazione.
- Fornisci i dati esatti per i grafici animati: Claude li anima, ma non deve inventarli.
- Per le versioni in più formati (16:9 e 9:16) chiedi le varianti in Claude, non ritagliando il video dopo: l'impaginazione si adatta meglio.
- Ricorda che dopo l'esportazione l'MP4 è una clip unica (17.2): ogni correzione si fa in Claude.
- Musica e immagini devono essere tue o con licenza adatta all'uso commerciale.

#### Ripasso del capitolo

**Da ricordare**

- Claude Motion anima testi, grafici e immagini e esporta in MP4.
- Non genera filmati realistici ed è disponibile solo per Team ed Enterprise.

**Mettiti alla prova**

1. Scrivi il brief di un'animazione di 30 secondi per presentare la tua attività.

