# Parte III — Le funzioni principali

## 8. Projects (Progetti)

**Livello:** Base, con approfondimenti Intermedi

**In breve:** imparerai a usare i Progetti per raccogliere in un unico posto conversazioni, documenti e istruzioni che riguardano lo stesso lavoro.

### 8.1 Cosa sono e quando usarli

Un **Progetto** è uno spazio di lavoro dedicato a un argomento: la tesi di laurea, il lancio di un prodotto, la ristrutturazione di casa, un cliente. Dentro un progetto trovi:

![Figura 9. Gli elementi di un Progetto](img/f09_progetto.png){width=16cm}

- **le conversazioni** su quel tema, tutte insieme;
- **la conoscenza del progetto:** documenti, file e note che Claude consulta in ogni conversazione del progetto;
- **le istruzioni del progetto:** regole che Claude segue sempre in quel progetto.

Usa un progetto quando lavori allo stesso tema per più giorni o in più conversazioni, o quando hai documenti di riferimento che non vuoi ricaricare ogni volta.

> **Nota.** Nel piano Free puoi creare fino a 5 progetti; nei piani a pagamento i progetti sono illimitati.

### 8.2 Creare un progetto, passo passo

1. Nella barra laterale apri la sezione **Progetti** e scegli **Nuovo progetto**.
2. Dai un nome chiaro e una breve descrizione.
3. Aggiungi la **conoscenza**: carica documenti, incolla testi, collega file da Google Drive o da altri connettori.
4. Scrivi le **istruzioni** del progetto.
5. Inizia una conversazione dentro il progetto.

Puoi anche **spostare una chat esistente** dentro un progetto (funzione in beta per Pro, Max e Ultra).

### 8.3 Scrivere buone istruzioni di progetto

Le istruzioni sono il "regolamento" del progetto. Esempio per un progetto di tesi:

```
Sto scrivendo una tesi magistrale in Economia sul tema
"L'impatto del lavoro da remoto sulla produttività delle PMI italiane".
- Rispondi sempre in italiano accademico, ma chiaro.
- Quando citi una fonte, indica autore, anno e titolo; se non sei
  sicuro che la fonte esista, dillo esplicitamente.
- Il mio relatore preferisce paragrafi brevi e argomentazioni basate
  su dati.
- I documenti nella conoscenza del progetto sono i capitoli già scritti
  e la bibliografia: tienili sempre in considerazione.
```

### 8.4 Organizzare i lavori lunghi

- Tieni **una conversazione per ogni sotto-attività** (es. "Capitolo 2 – revisione", "Analisi dati").
- Quando una conversazione produce un risultato importante (un capitolo, una decisione), **salvalo nella conoscenza del progetto** perché sia disponibile nelle chat successive.
- Aggiorna le istruzioni quando cambiano le regole.

### 8.5 Condivisione e collaborazione

Nei piani Team ed Enterprise puoi condividere un progetto con i colleghi: tutti vedono la stessa conoscenza e le stesse istruzioni. È utile per basi di conoscenza aziendali, manuali interni, assistenza clienti.

> **Per esperti.** Quando la conoscenza di un progetto supera la finestra di contesto, Claude attiva automaticamente una ricerca interna nei documenti e recupera solo le parti pertinenti. Per questo conviene caricare documenti ben strutturati, con titoli chiari: Claude li ritrova più facilmente.

### 8.6 Prompt pronti

```
Questo progetto riguarda [tema]. Leggi i documenti caricati e
proponimi le istruzioni ideali per questo progetto: regole di stile,
cose da ricordare sempre, errori da evitare.
```

#### Ripasso del capitolo

**Da ricordare**

- Un Progetto riunisce conversazioni, conoscenza, istruzioni e memoria su un tema.
- Le istruzioni del progetto valgono in tutte le sue chat.

**Mettiti alla prova**

1. Crea un progetto per un'attività reale, carica 2 documenti e scrivi le istruzioni.

## 9. Artifacts

**Livello:** Base, con approfondimenti Intermedi e Avanzati

**In breve:** scoprirai gli Artifacts, i contenuti che Claude crea in una finestra separata: documenti, codice, siti, app interattive, grafici e animazioni, che puoi modificare, pubblicare e condividere.

### 9.1 Cosa sono

Quando chiedi a Claude di creare qualcosa di "concreto", il risultato può comparire come **Artifact**: un contenuto autonomo, separato dalla conversazione, che puoi vedere, provare, modificare e condividere. Esempi:

- una pagina web o un sito di una pagina;
- un'app interattiva: calcolatrice, quiz, gioco, gestore di spese;
- un grafico o una dashboard;
- un diagramma;
- un componente di codice (per esempio in React);
- un documento o un'animazione;
- un oggetto 3D da stampare o costruire (Claude 3D Builds, vedi 35.6).

Gli Artifacts che crei li ritrovi nella sezione dedicata della barra laterale.

### 9.2 Creare e modificare un artifact

1. Chiedi ciò che ti serve: *"Crea un'app per tenere traccia delle mie spese mensili, con categorie e un grafico a torta."*
2. Claude crea l'artifact e lo mostra accanto alla conversazione: puoi già usarlo.
3. Chiedi modifiche in linguaggio naturale: *"Aggiungi una categoria 'Animali' e fai i colori più chiari."*
4. Claude aggiorna l'artifact e conserva le **versioni** precedenti, così puoi tornare indietro.

![Figura 10. Dalla richiesta alla condivisione di un Artifact](img/f10_artifact.png){width=16cm}

### 9.3 App con intelligenza artificiale e dati salvati

Gli Artifacts possono essere vere applicazioni:

- **con l'intelligenza artificiale dentro:** l'app può a sua volta chiedere a Claude di elaborare testi (per esempio un correttore di temi, un generatore di quiz);
- **con dati che restano salvati** tra una visita e l'altra (una lista di cose da fare, un diario);
- **collegate ai connettori:** un artifact pubblicato può leggere dati e compiere azioni tramite i connettori di **chi lo apre** (per esempio mostrare gli eventi del suo calendario), sempre con il suo permesso.

### 9.4 Pubblicare e condividere

Un artifact è privato finché non decidi di condividerlo. Puoi:

- condividerlo con persone specifiche o con la tua organizzazione;
- creare un **link pubblico**;
- nei piani Team ed Enterprise, dare ad altri il ruolo di **editor**.

Chi riceve un invito può accettarlo con il proprio account Claude, anche se l'invito era stato inviato a un altro indirizzo email.

Alcuni artifacts possono anche essere **installati come app** sul computer (Mac, Windows, Linux) o diventare un **widget** sulla schermata Home del telefono (beta su iPhone, iPad e Android per Pro, Max e Ultra).

### 9.5 Esempi pratici

**Quiz per la classe**

```
Crea un quiz interattivo di 10 domande sulla Seconda guerra mondiale
per ragazzi di terza media. Domande a scelta multipla, punteggio
finale, spiegazione dopo ogni risposta, grafica colorata.
```

**Calcolatore di mutuo**

```
Crea un calcolatore di mutuo: importo, durata, tasso fisso. Mostra
rata mensile, interessi totali e un grafico di capitale e interessi
nel tempo. Interfaccia in italiano, formato euro.
```

**Mini-gioco**

```
Crea un gioco in cui bisogna indovinare la capitale di un paese
europeo entro 10 secondi. Tieni il record migliore anche dopo
la chiusura della pagina.
```

> **Per esperti.** Gli Artifacts sono pagine web (HTML, CSS, JavaScript, spesso React) eseguite in un ambiente protetto. Puoi chiedere librerie specifiche, stili precisi, accessibilità. Da Claude Code puoi trasformare l'output di una sessione in un artifact che si aggiorna mentre la sessione lavora (capitolo 24).

#### Ripasso del capitolo

**Da ricordare**

- Gli Artifacts sono contenuti autonomi: pagine, app, grafici, documenti, animazioni.
- Possono usare l'intelligenza artificiale, salvare dati e usare i connettori di chi li apre.
- Si condividono con un link e conservano le versioni.

**Mettiti alla prova**

1. Crea un'app per un tuo bisogno quotidiano (lista spesa, abitudini, spese) e migliorala con 3 modifiche.

## 10. Memoria

**Livello:** Base

**In breve:** capirai come Claude ricorda le informazioni tra una conversazione e l'altra e come controllare ciò che ricorda.

### 10.1 Come funziona

Senza memoria, ogni nuova conversazione parte da zero. Con la **memoria** attiva, Claude ricorda elementi utili delle conversazioni passate: il tuo lavoro, i progetti in corso, le tue preferenze. Così non devi ripetere ogni volta chi sei e cosa ti serve.

La memoria è disponibile anche nel piano Free. Da agosto 2026 la memoria è unica per chat e lavori in autonomia ed è **attiva per impostazione predefinita** nei piani Free, Pro e Max; nei piani Team ed Enterprise resta spenta finché l'utente non la attiva, e l'amministratore decide se renderla disponibile. Un interruttore separato decide se Claude può ricordare **argomenti sensibili** (salute, politica, identità e simili): è spento finché non lo accendi tu.

### 10.2 Gestire la memoria

Nelle **Impostazioni** puoi:

- attivare o disattivare la memoria;
- vedere cosa Claude ricorda di te;
- modificare o cancellare singoli ricordi;
- chiedere direttamente in chat: *"Ricordati che preferisco risposte brevi"* oppure *"Dimentica le informazioni sul mio vecchio lavoro"*.

### 10.3 Memoria e progetti

Ogni progetto ha una sua memoria separata: ciò che Claude impara in un progetto resta in quel progetto. È utile per non mescolare, per esempio, il lavoro con la vita privata.

### 10.4 Chat in incognito

Se vuoi una conversazione che non venga salvata e non usi né aggiorni la memoria, apri una **chat in incognito**.

> **Consiglio.** Rivedi ogni tanto i ricordi salvati: elimina le informazioni non più vere e quelle che non vuoi che Claude usi.

### 10.5 Prompt pronti

```
Cosa ricordi di me? Elenca le informazioni che hai salvato e dimmi
quali potrebbero essere superate.
```

### 10.6 Flussi pratici con la memoria

**Insegnare a Claude come lavori.** All'inizio basta una conversazione di presentazione; la memoria farà il resto:

```
Ricorda queste informazioni su di me: sono consulente del lavoro
a Bari, i miei clienti sono piccole imprese edili, scrivo ai clienti
con il "lei", preferisco risposte brevi con elenchi puntati e
le cifre sempre in tabella.
```

**Fare il punto periodicamente.** Ogni tanto chiedi un controllo dei ricordi, come faresti con l'agenda:

```
Rivedi cosa ricordi di me: dividi i ricordi in "ancora validi",
"probabilmente superati" e "da chiarire". Per quelli superati
chiedimi se cancellarli.
```

**Separare i mondi.** Usa progetti diversi per lavoro, studio e vita privata: ognuno ha la sua memoria (10.3). Per una domanda delicata che non vuoi lasciare traccia, usa la chat in incognito (10.4).

**Memoria e lavoro di squadra.** Nei piani Team ed Enterprise la memoria è personale: ciò che Claude ricorda di te non è visibile ai colleghi. Le informazioni che devono essere condivise vanno nelle **istruzioni e nei file del progetto** comune (capitolo 8), non nella memoria.

### 10.7 Caso completo con il risultato: la memoria al lavoro

**Prima conversazione (lunedì):** Sara, insegnante di matematica alle medie, chiede una verifica sulle frazioni e durante la conversazione precisa che ha due classi seconde, che in una c'è un alunno con DSA e che preferisce esercizi con contesti di vita quotidiana.

**Conversazione nuova (giovedì):**

```
Mi prepari la verifica sulle percentuali?
```

**Risposta di Claude (estratto):**

> Certo. Come per la verifica sulle frazioni, la preparo per le tue seconde con esercizi legati alla vita quotidiana (sconti, ricette, voti). Preparo anche la **versione con le misure dispensative e compensative** per l'alunno con DSA: carattere più grande, consegne brevi, formulario allegato e meno esercizi a parità di obiettivi. Vuoi la stessa durata di 50 minuti?

Sara non ha dovuto ripetere nulla: classe, contesto e versione adattata sono arrivati dalla memoria.

> **Attenzione.** Informazioni come quelle sugli alunni sono dati personali. Usa descrizioni generiche (mai nomi e dati sanitari degli studenti) e segui le regole della tua scuola (capitolo 37).

#### Ripasso del capitolo

**Da ricordare**

- La memoria ricorda informazioni tra le conversazioni ed è separata per progetto.
- Nei piani individuali è attiva per impostazione predefinita: puoi vederla, modificarla e cancellarla.
- Le chat in incognito non usano né aggiornano la memoria.

**Mettiti alla prova**

1. Chiedi a Claude «Cosa ricordi di me?» e correggi ciò che non è più vero.

## 11. Ricerca web e Ricerca approfondita

**Livello:** Base

**In breve:** imparerai a far cercare informazioni aggiornate a Claude e a ottenere report completi con le fonti.

### 11.1 La ricerca web

Le conoscenze di Claude arrivano a giugno o ottobre 2026, secondo il modello. Per notizie, prezzi, orari, leggi recenti o qualunque informazione che cambia, Claude può **cercare sul web**. La ricerca è disponibile in tutti i piani, compreso il Free. Claude decide da solo quando cercare, ma puoi anche chiederlo esplicitamente: *"Cerca online le ultime novità su..."*.

Le risposte basate sul web riportano le **fonti**, che puoi aprire per verificare le informazioni.

### 11.2 La Ricerca approfondita (Research)

Per domande complesse, la **Ricerca approfondita** (disponibile dal piano Pro) fa molte ricerche in sequenza, legge decine di fonti e produce un **report strutturato con citazioni**. Può richiedere diversi minuti. Esempi:

- un'analisi di mercato su un settore;
- un confronto approfondito tra prodotti o servizi;
- lo stato dell'arte di una ricerca scientifica;
- una sintesi di normative.

Con i connettori attivi (capitolo 18), la ricerca può includere anche i tuoi documenti, le email e i file aziendali.

### 11.3 Verificare le fonti

- Apri sempre almeno le fonti principali.
- Preferisci fonti ufficiali e primarie (siti istituzionali, documentazione, studi).
- Diffida delle cifre senza fonte.
- Chiedi a Claude: *"Quali affermazioni del report sono meno sicure?"*

### 11.4 Prompt pronti

```
Fai una ricerca approfondita su [tema]. Voglio: situazione attuale,
principali attori, dati più recenti con fonte, tendenze dei prossimi
2 anni, rischi e opportunità. Indica per ogni dato la fonte e la data.
```

### 11.5 Come funziona la Ricerca approfondita

- **Disponibilità:** piani a pagamento (Pro, Max, Ultra, Team, Enterprise), sul web, nell'app desktop e sul telefono. Nei piani Team ed Enterprise l'amministratore deve aver abilitato il modello usato dalla ricerca.
- **Come si attiva:** clicca **+** in basso a sinistra nella chat e scegli **Ricerca** (sul telefono può essere sotto **Altro**). Un indicatore blu mostra che è attiva; la ricerca web deve essere accesa.
- **Il modello:** la Ricerca approfondita usa un modello Opus (a fine dicembre 2026 ancora Opus 5.5) qualunque sia il modello scelto nella chat.
- **Le fonti:** il web e i servizi collegati, come Gmail, Google Calendar, Google Docs e altri connettori attivi. Sul telefono usa solo il web: per includere i tuoi documenti avviala dal computer.
- **I limiti:** usa gli stessi limiti della chat ma li consuma più in fretta, perché legge molte fonti.

> **Consiglio.** Se la ricerca non parte, scrivilo esplicitamente: *"Usa lo strumento di ricerca per..."*.

### 11.6 Scrivere una buona richiesta di ricerca

Una ricerca approfondita impiega minuti e consuma molto: vale la pena prepararla bene. Indica:

1. **la domanda precisa** (non "il mercato del caffè", ma "conviene aprire una torrefazione artigianale a Torino nel 2027?");
2. **il perimetro:** area geografica, periodo, tipo di fonti preferite;
3. **il formato del report:** sezioni, tabelle, lunghezza;
4. **cosa farai con il risultato**, così Claude mette in evidenza ciò che serve per decidere.

### 11.7 Caso completo con il risultato: aprire una torrefazione

**Richiesta (Ricerca attiva):**

```
Fai una ricerca approfondita: conviene aprire una torrefazione
artigianale con vendita al banco a Torino nel 2027? Mi servono:
andamento del consumo di caffè specialty in Italia, concorrenti
a Torino, prezzo del caffè verde negli ultimi 2 anni, costi tipici
di avvio (tostatrice, locale, autorizzazioni), rischi principali.
Fonti italiane ed europee, dati con data e fonte. Chiudi con una
tabella "punti a favore / punti contro" e 5 domande da fare a un
commercialista.
```

**Risultato (struttura del report, estratto):**

> **Sintesi in 5 righe**
>
> **1. Il mercato** — dati sul consumo e sulla crescita del segmento specialty, ciascuno con fonte e anno [1][2]
>
> **2. Concorrenza a Torino** — tabella con le torrefazioni artigianali individuate, zona, tipo di offerta, presenza online
>
> **3. Materia prima** — andamento del prezzo del caffè verde e cosa significa per i margini [5][6]
>
> **4. Costi di avvio** — tabella per voce, con intervalli minimo–massimo e fonti
>
> **5. Rischi** — volatilità dei prezzi, stagionalità, autorizzazioni sanitarie...
>
> **Punti a favore / punti contro** · **Domande per il commercialista** · **Fonti** (elenco numerato con collegamenti)

Il lavoro dopo il report: aprire le fonti dei numeri più importanti (11.3), chiedere *"Quali dati del report sono meno solidi o più vecchi?"* e approfondire con domande mirate (*"Analizza meglio i costi delle autorizzazioni a Torino"*).

### 11.8 Altri prompt pronti

```
Ricerca approfondita: confronta i 5 gestionali per studi
dentistici più usati in Italia: prezzi, funzioni, assistenza,
opinioni degli utenti, conformità GDPR. Tabella finale con punteggi
e una raccomandazione per uno studio con 3 poltrone.
```

```
Ricerca approfondita sulle agevolazioni attive nel 2027 per chi
apre un'attività in Puglia: nome, ente, requisiti, importo,
scadenza, link al bando. Segnala quelle che richiedono conferma.
```

#### Ripasso del capitolo

**Da ricordare**

- La ricerca web porta informazioni aggiornate con le fonti.
- La Ricerca approfondita produce report completi con citazioni.
- Apri e verifica sempre le fonti principali.

**Mettiti alla prova**

1. Fai una Ricerca approfondita su un tema di lavoro e controlla 3 delle fonti citate.

## 12. Creare e lavorare con i file

**Livello:** Base

**In breve:** vedrai come Claude legge i tuoi file e ne crea di nuovi: Word, Excel, PowerPoint, PDF e altri formati.

### 12.1 Claude crea file veri

Claude può creare e modificare file reali, che puoi scaricare e aprire con i tuoi programmi:

- **documenti Word** (.docx) e **PDF**;
- **fogli di calcolo Excel** (.xlsx), con formule e grafici;
- **presentazioni PowerPoint** (.pptx);
- file di testo, CSV, Markdown, codice.

Per farlo usa un ambiente in cui esegue codice. Questa funzione è disponibile anche nel piano Free.

### 12.2 File o prodotti di Claude?

Oggi hai due strade:

- **file tradizionali** (Word, Excel, PowerPoint) quando devi consegnarli o lavorarci nei programmi Microsoft;
- **i prodotti di Claude** (Docs, Slides, Sheets, Data), che restano modificabili insieme a Claude, si condividono con un link e si possono esportare nei formati classici quando serve. Li vediamo nella Parte IV.

Regola pratica: se il destinatario vuole un file, chiedi il file; se ci lavorerai ancora insieme a Claude, usa i prodotti di Claude.

### 12.3 Modificare file esistenti

Carica un file e chiedi la modifica: *"In questo Excel aggiungi una colonna con l'IVA al 22% e un totale in fondo"*, *"Correggi questo Word e aggiungi un indice"*. Claude restituisce il file modificato.

### 12.4 Prompt pronti

```
Crea un file Excel per gestire il budget familiare mensile: entrate,
uscite per categoria, risparmio, grafico delle spese. Usa formule,
non valori fissi, e un foglio per ogni mese del 2027.
```

```
Trasforma questo testo in un documento Word impaginato: titolo,
indice, titoli dei paragrafi, elenchi puntati dove servono.
[testo]
```

#### Ripasso del capitolo

**Da ricordare**

- Claude crea e modifica file veri: Word, Excel, PowerPoint, PDF.
- Usa i file quando devi consegnarli, i prodotti di Claude quando continuerai a lavorarci con lui.

**Mettiti alla prova**

1. Fatti creare un foglio Excel con formule per un tuo budget mensile.

