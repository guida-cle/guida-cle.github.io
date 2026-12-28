# Parte V — Estensioni, integrazioni e agenti

## 18. Connettori

**Livello:** Base, con approfondimenti Intermedi

**In breve:** imparerai a collegare Claude alle app che usi (email, calendario, documenti, strumenti di lavoro) perché possa leggere informazioni e compiere azioni al posto tuo.

### 18.1 Cosa sono

Un **connettore** collega Claude a un servizio esterno. Una volta collegato, Claude può, con il tuo permesso:

![Figura 13. Claude al centro dei servizi collegati con i connettori](img/f13_connettori.png){width=16cm}

- **leggere** informazioni (le tue email, gli eventi del calendario, i file di Drive, le pagine di Notion);
- **compiere azioni** (creare un evento, preparare una bozza di email, aggiornare un'attività).

I connettori sono disponibili anche nel piano Free.

**File e connettori.** Dal 18 dicembre 2026 Claude può anche **inviare un file** a un'app collegata e **salvare un file** da quell'app: per esempio mettere nel tuo archivio cloud la presentazione che ha appena creato. Funziona con i connettori della directory che supportano i file; prima di inviare il primo file a ogni app Claude chiede il permesso. È attivo in modo predefinito su Pro, Max e Ultra; nel Free funziona solo nelle chat ed è in arrivo; nei piani Team ed Enterprise lo attiva il proprietario dell'organizzazione. Funziona sul web, nell'app desktop, su iOS e Android e in Claude Code (non in Claude Code sul web).

### 18.2 Esempi di connettori

| Area | Esempi |
|---|---|
| Google | Gmail, Google Calendar, Google Drive |
| Microsoft | Outlook, OneDrive, SharePoint, Teams, OneNote |
| Lavoro di squadra | Slack, Notion, Asana, Linear, Jira, Confluence |
| Sviluppo | GitHub, GitLab, servizi cloud |
| Design e video | Figma, Canva, servizi video come HeyGen |
| Dati e vendite | CRM, database, strumenti di analisi |

L'elenco completo e aggiornato è nella **directory** di Claude, dove trovi insieme connettori, Skills e plugin.

### 18.3 Attivare un connettore

1. Apri le **Impostazioni** e la sezione dei connettori (oppure la directory).
2. Scegli il servizio e premi **Collega**.
3. Accedi al servizio e autorizza Claude.
4. In ogni conversazione puoi attivare o disattivare i connettori dal menu degli strumenti.

### 18.4 Esempi d'uso

```
Guarda il mio calendario della prossima settimana e trova tre
momenti liberi di un'ora per una riunione con Marco, preferibilmente
di mattina. Poi prepara una bozza di invito.
```

```
Cerca nelle mie email degli ultimi 30 giorni tutte le fatture
ricevute e fammi una tabella con fornitore, data, importo e scadenza.
```

### 18.5 Sicurezza e permessi

- Claude vede solo ciò che il servizio gli permette di vedere con il tuo account.
- Per le azioni importanti (inviare, cancellare, pagare) Claude chiede conferma.
- Puoi scollegare un connettore in qualsiasi momento.
- Nei piani aziendali l'amministratore decide quali connettori sono permessi.

> **Attenzione.** I contenuti che Claude legge tramite i connettori (email, pagine web, documenti di altri) possono contenere istruzioni scritte da terzi. Claude è addestrato a trattarle come informazioni e non come ordini, ma è buona pratica controllare le azioni che propone, soprattutto se coinvolgono email ricevute da sconosciuti.

### 18.6 Configurare i connettori Google, passo passo

I connettori più usati sono quelli di posta, calendario e documenti. Ecco come prepararli bene.

1. **Collega** Gmail, Google Calendar e Google Drive dalla sezione connettori (18.3). Puoi collegarli uno alla volta: attiva solo quelli che userai davvero.
2. **Autorizza con l'account giusto.** Se hai un account personale e uno di lavoro, controlla quale stai usando nella finestra di accesso di Google.
3. **Prova con una richiesta di sola lettura**, per esempio *"Quali appuntamenti ho domani?"*: è il modo più sicuro per verificare che tutto funzioni.
4. **Decidi cosa può fare Claude.** Per le azioni (creare eventi, preparare bozze) Claude chiede conferma. Se una conversazione non ne ha bisogno, disattiva i connettori dal menu degli strumenti.
5. **Nei piani aziendali** l'amministratore potrebbe dover approvare l'app di Claude nella console di Google Workspace: se il collegamento non riesce, chiedi a lui.

### 18.7 Tre flussi di lavoro con i connettori

**Preparare una riunione (Calendar + Gmail + Drive):**

```
Domani alle 11 ho la riunione con Ferri Srl. Guarda l'invito nel
calendario, cerca le ultime email con loro e i documenti su Drive
che li riguardano. Preparami una pagina con: partecipanti, punti
aperti, cosa abbiamo promesso l'ultima volta, 3 domande da fare.
```

**Seguire le scadenze (Gmail):**

```
Cerca nelle email degli ultimi 60 giorni contratti, rinnovi e
abbonamenti con una scadenza. Fammi una tabella ordinata per data
con: servizio, scadenza, importo, come disdire.
```

**Riordinare i file (Drive):**

```
Nella cartella Drive "Clienti 2026" elenca i file senza un nome
chiaro e proponimi un nome nel formato AAAA-MM-GG_Cliente_Tipo.
Non rinominare niente: dammi solo la tabella da approvare.
```

> **Consiglio.** Nelle richieste che toccano molti dati, chiedi prima una **tabella da approvare** e solo dopo le azioni. È il modo più semplice per tenere il controllo.

#### Ripasso del capitolo

**Da ricordare**

- I connettori collegano Claude a email, calendario, documenti e app di lavoro.
- Claude chiede conferma per le azioni importanti; puoi scollegare un servizio quando vuoi.

**Mettiti alla prova**

1. Collega il calendario e chiedi a Claude di trovare 3 momenti liberi per una riunione.

## 19. MCP – Model Context Protocol

**Livello:** Intermedio e Avanzato

**In breve:** capirai cos'è MCP, lo standard aperto su cui si basano i connettori, e come usarlo per collegare Claude a qualsiasi strumento.

### 19.1 Cos'è MCP, spiegato semplice

**MCP (Model Context Protocol)** è uno standard aperto, creato da Anthropic e oggi adottato da tutto il settore, che definisce come un'intelligenza artificiale si collega a strumenti e dati esterni. Pensalo come una **presa universale**: chi sviluppa un servizio crea un "server MCP" una volta sola, e qualsiasi applicazione compatibile, Claude compreso, può usarlo.

![Figura 14. MCP collega le app di intelligenza artificiale a qualsiasi strumento](img/f14_mcp.png){width=16cm}

I connettori di Claude sono server MCP già pronti. Con MCP puoi anche collegare strumenti che non sono nella directory.

### 19.2 Server remoti e server locali

- **Server remoti:** si trovano su internet e si collegano con un indirizzo. Si aggiungono come **connettori personalizzati** nelle impostazioni di Claude.
- **Server locali:** girano sul tuo computer e danno a Claude accesso a file, programmi o database locali. Si usano con l'app desktop e con Claude Code.

### 19.3 Aggiungere un connettore personalizzato

1. Ottieni l'indirizzo del server MCP (dalla documentazione del servizio).
2. Nelle impostazioni dei connettori scegli **Aggiungi connettore personalizzato**.
3. Inserisci nome e indirizzo, poi autorizza.

In Claude Code si usa il comando `claude mcp add` e, per l'accesso, `claude mcp login` (capitolo 24).

> **Attenzione.** Installa solo server MCP di fonti affidabili: un server può leggere i dati a cui gli dai accesso.

> **Per esperti.** Un server MCP espone tre tipi di elementi: **strumenti** (azioni che Claude può eseguire), **risorse** (dati da leggere) e **prompt** (modelli predefiniti). Esistono SDK ufficiali in vari linguaggi per scriverne uno. Puoi anche chiedere a Claude Code di scriverti un server MCP per un tuo sistema interno.

### 19.4 Costruire il tuo primo server MCP in Python

Questa sezione è per chi programma. Costruiremo un piccolo server MCP che dà a Claude accesso al **magazzino** di un negozio, salvato in un file CSV. Il server offre:

- uno **strumento** per cercare un prodotto;
- uno **strumento** per elencare i prodotti sotto scorta;
- una **risorsa** con le regole di riordino.

**1. Prepara il progetto.** Con il gestore di pacchetti `uv`:

```bash
uv init magazzino-mcp
cd magazzino-mcp
uv add "mcp[cli]"
```

**2. Crea il file dei dati** `magazzino.csv`:

```
codice,prodotto,quantita,scorta_minima
A001,Olio extravergine 1L,42,20
A002,Pasta di Gragnano 500g,8,30
A003,Passata di pomodoro,15,25
```

**3. Scrivi il server** in `server.py`:

```python
import csv
from pathlib import Path
from mcp.server.fastmcp import FastMCP

mcp = FastMCP("magazzino")
FILE = Path(__file__).parent / "magazzino.csv"

def leggi() -> list[dict]:
    with open(FILE, encoding="utf-8") as f:
        return list(csv.DictReader(f))

@mcp.tool()
def cerca_prodotto(testo: str) -> list[dict]:
    """Cerca nel magazzino i prodotti il cui nome contiene il testo."""
    return [r for r in leggi() if testo.lower() in r["prodotto"].lower()]

@mcp.tool()
def sotto_scorta() -> list[dict]:
    """Elenca i prodotti con quantità inferiore alla scorta minima."""
    return [r for r in leggi()
            if int(r["quantita"]) < int(r["scorta_minima"])]

@mcp.resource("regole://riordino")
def regole_riordino() -> str:
    """Regole aziendali per i riordini."""
    return "Riordina il doppio della scorta minima. Ordini il martedì."

if __name__ == "__main__":
    mcp.run()
```

Nota tre dettagli importanti:

- la **docstring** di ogni funzione diventa la descrizione che Claude legge per decidere quando usare lo strumento: scrivila con cura;
- i **tipi** dei parametri (`testo: str`) diventano lo schema dei dati che Claude deve passare;
- il server non decide niente: espone dati e azioni, e Claude li usa.

**4. Provalo con l'MCP Inspector**, uno strumento grafico che permette di chiamare gli strumenti a mano prima di collegarli a Claude:

```bash
uv run mcp dev server.py
```

**5. Collegalo a Claude Code** (il server gira in locale e comunica attraverso il terminale):

```bash
claude mcp add magazzino -- uv run --directory /percorso/magazzino-mcp python server.py
```

Ora puoi chiedere in Claude Code: *"Quali prodotti sono sotto scorta? Prepara l'ordine secondo le regole di riordino."* Claude chiamerà `sotto_scorta`, leggerà la risorsa con le regole e calcolerà le quantità.

**6. Per l'app desktop** il pacchetto offre un comando di installazione diretta:

```bash
uv run mcp install server.py
```

> **Per esperti.** Per offrire il server a più persone via internet si usa il trasporto HTTP (`mcp.run(transport="streamable-http")`), lo si pubblica su un server con HTTPS e un sistema di accesso (OAuth), e lo si aggiunge in Claude come connettore personalizzato (19.3). La documentazione ufficiale del protocollo e degli SDK è su modelcontextprotocol.io.

### 19.5 Buone pratiche per i server MCP

- **Pochi strumenti, ben descritti.** Meglio 5 strumenti chiari che 40 simili tra loro: Claude sceglie meglio.
- **Azioni di sola lettura separate da quelle che modificano.** Così si possono dare permessi diversi.
- **Risultati compatti.** Restituisci solo i campi utili e limita il numero di righe: ogni risultato occupa contesto.
- **Messaggi d'errore utili:** "Prodotto A999 inesistente; codici validi iniziano con A" aiuta Claude a correggersi da solo.
- **Sicurezza:** non mettere password nel codice (usa variabili d'ambiente), controlla i parametri ricevuti, registra le azioni eseguite.

```
(in Claude Code) Scrivi un server MCP in Python che dia accesso in
sola lettura al nostro database PostgreSQL degli ordini: strumenti
per cercare un ordine per numero e per cliente, risultati limitati
a 50 righe, credenziali da variabili d'ambiente, test inclusi.
```

#### Ripasso del capitolo

**Da ricordare**

- MCP è lo standard aperto per collegare l'intelligenza artificiale a strumenti e dati.
- I server possono essere remoti o locali; installa solo quelli affidabili.

**Mettiti alla prova**

1. Cerca nella directory un connettore utile al tuo lavoro e leggi quali permessi richiede.

## 20. Skills e plugin

**Livello:** Intermedio

**In breve:** scoprirai le Skills, pacchetti di istruzioni e strumenti che insegnano a Claude a svolgere compiti specifici, e i plugin che le raccolgono insieme ai connettori.

### 20.1 Cosa sono le Skills

Una **Skill** è una "competenza" che puoi dare a Claude: un insieme di istruzioni, modelli ed eventualmente script per svolgere un tipo di lavoro sempre nello stesso modo. Claude usa le Skills **automaticamente** quando servono: non devi richiamarle.

Anthropic fornisce Skills integrate per creare e modificare **Excel, Word, PowerPoint e PDF**. Puoi aggiungerne altre o crearne di tue. Le Skills sono disponibili in tutti i piani, compreso il Free, e anche in Claude Code e nelle API.

### 20.2 Attivare le Skills

1. Nelle impostazioni, assicurati che **esecuzione del codice e creazione di file** siano attive (nei piani individuali sono nella sezione Funzionalità).
2. Nell'elenco delle Skills, attiva o disattiva quelle che ti servono.

### 20.3 Creare una Skill personalizzata

Esempi di Skills utili:

- "Preventivo aziendale": crea preventivi con il tuo logo, le tue condizioni e il tuo calcolo dei prezzi;
- "Revisione articoli": controlla i testi secondo la guida di stile della tua redazione;
- "Report mensile": prepara il resoconto mensile sempre con la stessa struttura.

Il modo più semplice è **chiederlo a Claude**:

```
Voglio creare una Skill che prepari i preventivi della mia ditta di
impianti elettrici. Ti spiego come li faccio: [descrizione, esempio
di preventivo, listino]. Crea la Skill.
```

Una Skill è una cartella con un file principale chiamato `SKILL.md` (istruzioni e descrizione di quando usarla) ed eventuali file di supporto. Si carica come archivio ZIP nella sezione dei plugin.

### 20.4 Plugin e condivisione

I **plugin** raccolgono Skills, connettori e comandi in un unico pacchetto installabile. Nei piani Team ed Enterprise puoi condividere Skills e plugin con colleghi o con tutta l'organizzazione, anche tramite una libreria interna con approvazione degli amministratori.

**Skills dai server MCP.** Un server MCP collegato (capitolo 19) può fornire, insieme ai suoi strumenti, anche delle Skills che spiegano a Claude come usarli bene. Dal 18 dicembre 2026 la funzione è uscita dalla beta, in Claude e in Claude Code: su Pro, Max e Ultra è attiva in modo predefinito; su Team ed Enterprise è spenta finché l'organizzazione non la attiva, e dal 21 gennaio 2027 si accenderà da sola per i membri idonei, salvo diversa scelta degli amministratori.

> **Attenzione.** Installa Skills e plugin solo da fonti affidabili e controlla il codice incluso prima di attivarli.

### 20.5 Anatomia di una Skill

Una Skill segue uno standard aperto (Agent Skills), usato da Claude e da altri strumenti. È una cartella con questa struttura:

```
preventivi-impianti/
├── SKILL.md          # obbligatorio: descrizione e istruzioni
├── scripts/          # facoltativo: programmi da eseguire
│   └── calcola.py
├── references/       # facoltativo: documenti da consultare
│   └── listino.md
└── assets/           # facoltativo: modelli, loghi, immagini
    └── modello.docx
```

Il file `SKILL.md` inizia con un'intestazione (frontmatter) e prosegue con le istruzioni:

```markdown
---
name: preventivi-impianti
description: Crea preventivi per impianti elettrici civili della
  ditta Rossi Impianti, con listino, manodopera e condizioni. Usala
  quando l'utente chiede un preventivo, un'offerta o un costo per
  lavori elettrici.
---

# Preventivi Rossi Impianti

## Procedura
1. Chiedi tipo di immobile, metri quadri e lavori richiesti, se mancano.
2. Prendi i prezzi dei materiali da references/listino.md.
3. Calcola la manodopera con scripts/calcola.py (ore x 38 euro).
4. Compila assets/modello.docx: intestazione, voci, totale, IVA 22%.
5. Aggiungi le condizioni: validità 30 giorni, acconto 30%.

## Regole
- Arrotonda i totali all'euro.
- Se un materiale non è nel listino, segnalalo invece di inventare il prezzo.
```

Le regole da rispettare:

- **name:** obbligatorio, massimo 64 caratteri, solo lettere minuscole, numeri e trattini, uguale al nome della cartella;
- **description:** obbligatoria, massimo 1024 caratteri. È la parte più importante: deve dire **cosa fa** la Skill e **quando usarla**, con le parole che l'utente userebbe davvero;
- tieni `SKILL.md` sotto le 500 righe e sposta i dettagli nei file di `references/`.

### 20.6 Come Claude usa le Skills: il caricamento progressivo

Claude non legge tutte le Skills a ogni domanda, perché occuperebbero troppo spazio. Funziona in tre livelli:

1. all'avvio legge solo **nome e descrizione** di ogni Skill (poche decine di parole ciascuna);
2. quando una richiesta corrisponde alla descrizione, legge **tutto il file SKILL.md**;
3. solo se servono, apre i **file di supporto** o esegue gli script.

Per questo puoi installare molte Skills senza appesantire Claude, ma la descrizione deve essere precisa: se è vaga ("aiuta con i documenti"), Claude non saprà quando usarla.

### 20.7 Provare e migliorare una Skill

1. Scrivi 5–10 richieste realistiche, comprese alcune che **non** devono attivarla.
2. Provale in conversazioni nuove e controlla: la Skill si attiva quando deve? Il risultato rispetta le regole?
3. Se non si attiva, migliora la **descrizione**; se si attiva ma sbaglia, migliora le **istruzioni**.
4. Chiedi a Claude stesso: *"Ecco la mia Skill e tre risultati sbagliati: cosa devo cambiare nel SKILL.md?"*

> **Per esperti.** In Claude Code le Skills personali vanno in `~/.claude/skills/<nome>/` e quelle di progetto in `.claude/skills/<nome>/`, così si condividono con il team tramite il repository. Il campo facoltativo `allowed-tools` (sperimentale) indica gli strumenti che la Skill può usare senza chiedere. Le Skills si usano anche tramite le API (capitolo 25).

#### Ripasso del capitolo

**Da ricordare**

- Le Skills insegnano a Claude compiti specifici e si attivano da sole quando servono.
- Una Skill è una cartella con un file SKILL.md; i plugin raccolgono Skills, connettori e comandi.

**Mettiti alla prova**

1. Chiedi a Claude di creare una Skill per un documento che prepari sempre allo stesso modo.

## 21. Agenti che lavorano per te

**Livello:** Intermedio

**In breve:** conoscerai i modi in cui Claude può lavorare in autonomia: attività in background e programmate, Claude Duet, Claude in Chrome e l'uso del computer.

### 21.1 Cos'è un agente

Un **agente** è un'intelligenza artificiale che non si limita a rispondere, ma **porta avanti un compito in più passaggi**: pianifica, usa strumenti, controlla i risultati, corregge e continua finché il lavoro è finito. Oggi Claude lavora così in molte situazioni.

![Figura 15. Il ciclo di lavoro di un agente](img/f15_agente.png){width=16cm}

### 21.2 Attività in background e programmate

Con "un solo Claude" (capitolo 4) puoi affidare lavori lunghi che continuano anche a computer chiuso, e controllarli dal telefono. Puoi anche **programmare attività ricorrenti**:

```
Ogni venerdì alle 17 prepara un riepilogo della settimana: riunioni
fatte (dal calendario), email a cui non ho risposto, attività in
scadenza la settimana prossima. Mettilo in un documento.
```

### 21.3 Claude Duet

**Claude Duet** è un agente **proattivo**: invece di aspettare le tue richieste, controlla i servizi collegati (email, calendario e altri) e prende iniziative. Ogni mattina prepara un riepilogo di ciò che richiede attenzione, durante la giornata segue le novità e ti scrive quando serve una decisione. Può organizzare riunioni, preparare dashboard e previsioni, scrivere bozze di email di risposta.

- Lavora su una sua macchina virtuale, quindi anche a computer spento.
- Chiede **sempre** la tua approvazione prima di inviare messaggi, fare pagamenti, firmare documenti o cancellare qualcosa.
- È uscito dall'anteprima il 10 dicembre 2026 ed è disponibile per Pro, Max, Ultra e Team in oltre 150 paesi; per i piani Team viene attivato automaticamente dal 17 dicembre, salvo diversa scelta del proprietario.
- **Non è ancora disponibile in Italia:** l'accesso dipende dal paese in cui il piano viene fatturato, e per i piani fatturati nello Spazio economico europeo (UE compresa), nel Regno Unito e in Svizzera Anthropic non ha ancora indicato una data.
- Il lavoro in background consuma i limiti del piano.
- Dal 21 dicembre 2026 puoi scegliere nelle Impostazioni il modello e il livello di impegno di Duet (nei piani Team se l'organizzazione lo permette).

> **Attenzione.** Anthropic stessa avverte che Duet può fraintendere una conversazione, valutare male l'urgenza o perdere un aggiornamento. Controlla le sue proposte, almeno all'inizio.

### 21.4 Claude in Chrome

L'estensione **Claude in Chrome** porta Claude nel browser: in un pannello laterale vede la pagina che hai aperto e può leggere, scrivere, cliccare sui collegamenti, navigare tra le schede e compilare moduli usando gli accessi che hai già fatto ai siti. Dall'agosto 2026 è disponibile per tutti i piani a pagamento e il pannello è una sessione completa di Claude, con Skills e connettori, che puoi continuare dall'app desktop, dal web o dal telefono.

**Come iniziare**

1. Installa l'estensione dal **Chrome Web Store** (funziona solo con Google Chrome: per ora non con altri browser né sul telefono).
2. Accedi con il tuo account Claude e apri il pannello laterale.
3. Inizia con un compito semplice di sola lettura, per esempio un riassunto della pagina.

**Le protezioni integrate**

- Prima di ogni azione, un controllo automatico verifica che sia coerente con ciò che hai chiesto; le azioni che non c'entrano vengono bloccate.
- Claude approva da solo le azioni che giudica sicure; nelle impostazioni puoi disattivarlo e **approvare ogni azione a mano**.
- I contenuti delle pagine vengono analizzati per riconoscere istruzioni nascoste (la cosiddetta *prompt injection*); se ne trova, Claude diventa più prudente e può chiederti conferma.
- Nelle aziende l'amministratore può limitare l'uso ai siti approvati.

Esempi:

```
Confronta il prezzo di questo aspirapolvere su tre negozi online
e dimmi dove conviene comprarlo, comprese le spese di spedizione.
```

```
Compila il modulo di questa pagina con i dati della mia azienda
(te li incollo sotto), ma non inviarlo: lo controllo prima io.
```

```
Apri le ultime 10 offerte di lavoro salvate in questa scheda,
estrai ruolo, azienda, città, stipendio se indicato e requisiti,
e fammi una tabella ordinata per corrispondenza con il mio profilo.
```

L'app desktop di Claude ha anche un proprio **browser integrato**, con un profilo separato: utile quando non vuoi che Claude lavori nel tuo Chrome personale.

### 21.5 L'uso del computer

Con l'app desktop, Claude può **usare il computer** come faresti tu: guarda lo schermo, muove il mouse, scrive, apre i programmi. Serve per i lavori nei programmi che non hanno un connettore. Claude segue un ordine preciso: prima prova con un **connettore**, poi con il **browser**, e solo se non c'è altro modo interagisce direttamente con lo schermo.

**Disponibilità (dicembre 2026):** piani Pro, Max e Ultra su macOS e Windows; nei piani Team ed Enterprise è in beta e va abilitato dal proprietario dell'organizzazione. Su macOS può lavorare in background mentre usi il computer (serve macOS 15 o successivo).

**Come si attiva:** aggiorna l'app desktop, poi in **Impostazioni › Funzionalità** attiva **Abilita uso del computer**. Su alcuni account è già attivo.

**Permessi per ogni app.** Claude chiede il permesso prima di usare ogni applicazione; il permesso scade dopo 2 ore di inattività e comunque dopo 24 ore. Il livello di accesso dipende dal tipo di app:

| Tipo di app | Cosa può fare Claude |
|---|---|
| Browser, molte app di trading, investimenti e criptovalute | Solo guardare |
| Terminale ed editor di codice | Cliccare e scorrere, ma non scrivere |
| La maggior parte delle altre app | Accesso completo |
| Musica, video in streaming, libri elettronici | Nessun accesso |

Puoi anche bloccare tu le app che non vuoi far usare.

**Cosa non fa:** Claude è addestrato a non fare operazioni di trading, a non inserire password o numeri di carta e a chiederti conferma prima di inviare messaggi o moduli. Le schermate catturate vengono salvate con la conversazione.

> **Attenzione.** L'uso del computer **non** avviene in un ambiente isolato: Claude lavora sul tuo vero computer. Anthropic stessa raccomanda di non usarlo con app di banca, sanità o pubblica amministrazione, di partire da compiti semplici e di osservare Claude mentre lavora, almeno le prime volte.

```
Apri il programma di contabilità, esporta l'elenco delle fatture
di novembre in Excel e salvalo nella cartella Documenti/Fatture.
Fermati e chiedimi conferma prima di qualsiasi altra operazione.
```

> **Regole di sicurezza per gli agenti.** Dai solo i permessi necessari; non lasciare aperti siti bancari o account sensibili durante il lavoro dell'agente; controlla le azioni importanti; interrompi l'agente se fa qualcosa di inatteso.

#### Ripasso del capitolo

**Da ricordare**

- Un agente pianifica, agisce, verifica e corregge fino a completare il compito.
- Attività programmate, Duet, Claude in Chrome e uso del computer sono forme di lavoro autonomo.
- Dai agli agenti solo i permessi necessari.

**Mettiti alla prova**

1. Crea un'attività programmata settimanale che ti prepari un riepilogo.

## 22. Claude nelle app che usi già

**Livello:** Base

**In breve:** vedrai come usare Claude dentro Excel, PowerPoint, Word, Outlook, Google Workspace e Slack.

### 22.1 Claude per Microsoft 365

Claude è disponibile come componente aggiuntivo dentro **Excel, PowerPoint, Word e Outlook** (dal piano Pro). Lavori nel programma che conosci e Claude ti aiuta in un pannello laterale:

- **Excel:** costruisce modelli, scrive formule, analizza dati, crea grafici, trova errori;
- **PowerPoint:** crea e riorganizza diapositive rispettando il modello aziendale;
- **Word:** scrive, rivede, riassume, confronta versioni;
- **Outlook:** riassume conversazioni, prepara risposte.

Claude può anche leggere i **file completi** di Microsoft 365, non solo il testo.

```
(in Excel) Analizza questo foglio di vendite: trova anomalie,
aggiungi una colonna con la variazione percentuale sul mese
precedente e crea un grafico delle vendite per area.
```

### 22.2 Google Workspace

Dal piano Pro Claude si integra anche con **Google Workspace** (Gmail, Calendar, Drive, Docs). Puoi lavorare sui tuoi file Google direttamente dalla conversazione.

### 22.3 Claude Tag: Claude nel team su Slack

**Claude Tag** (beta per Team ed Enterprise) porta Claude nei canali **Slack**: chiunque nel canale scrive *@Claude* e gli assegna un compito. Claude divide la richiesta in fasi, lavora e risponde nel thread. Ha una memoria condivisa per canale, può programmare attività future e, in modalità proattiva, segnala ciò che ritiene importante. Gli amministratori decidono canali, strumenti e limiti di spesa. Claude Tag sostituisce la precedente app Claude per Slack.

```
@Claude raccogli dal canale le richieste dei clienti di questa
settimana, raggruppale per tema e prepara una tabella con priorità.
```

### 22.4 Casi pratici in Excel, Word e PowerPoint

**Excel – controllare un modello prima di inviarlo:**

```
Controlla tutto questo file di budget: formule che puntano a celle
sbagliate, valori scritti a mano dove dovrebbe esserci una formula,
totali che non tornano, celle con errori. Elenca i problemi con il
riferimento della cella e proponi la correzione, senza modificare.
```

**Excel – costruire un modello da zero:**

```
Crea in un nuovo foglio un piano finanziario a 3 anni per un bar:
ipotesi in un foglio separato (coperti al giorno, scontrino medio,
costo personale, affitto), conto economico mensile per il primo anno
e annuale per i successivi, punto di pareggio. Le ipotesi devono
poter cambiare e aggiornare tutto.
```

**Word – rivedere un testo lungo con le revisioni:**

```
Rivedi questo contratto di fornitura dal punto di vista del
fornitore: proponi le modifiche come revisioni e aggiungi un
commento a ogni clausola che ti sembra rischiosa, spiegando perché.
```

**PowerPoint – rispettare il modello aziendale:**

```
Usando il modello aziendale aperto, crea 6 slide sui risultati del
trimestre dai dati del file Excel allegato. Usa solo i layout del
modello, i nostri colori e il grafico a colonne standard.
```

**Outlook – gestire una conversazione lunga:**

```
Riassumi questa catena di 23 email: chi ha chiesto cosa, cosa è
stato deciso, cosa resta aperto e a chi tocca. Poi prepara una
risposta che chiuda i punti aperti.
```

> **Consiglio.** Nelle app d'ufficio chiedi a Claude di **proporre prima di modificare** ("elenca e poi aspetta"): soprattutto in Excel, un intervento sbagliato su un modello complesso è difficile da trovare dopo.

#### Ripasso del capitolo

**Da ricordare**

- Claude lavora dentro Excel, PowerPoint, Word, Outlook e Google Workspace.
- Claude Tag porta Claude nei canali Slack del team.

**Mettiti alla prova**

1. Installa Claude per Excel (o usa Google Workspace) e fatti spiegare una formula complessa.

