# Parte I — Iniziare con Claude

## 1. Che cos'è Claude

**Livello:** Base

**In breve:** capirai che cos'è Claude, chi lo sviluppa, come funziona "dietro le quinte" e, soprattutto, cosa può e non può fare.

### 1.1 Anthropic e Claude

Claude è un assistente di intelligenza artificiale sviluppato da **Anthropic**, un'azienda statunitense fondata nel 2021 che si occupa di ricerca e sicurezza dell'intelligenza artificiale. Il nome "Claude" indica sia l'app che usi (sul web, sul computer o sul telefono) sia la famiglia di **modelli linguistici** che la fa funzionare.

Anthropic mette al centro due obiettivi: rendere Claude **utile**, cioè capace di aiutarti davvero nel lavoro e nello studio, e **sicuro**, cioè onesto, attento a non causare danni e rispettoso delle persone. Questo si nota nell'uso quotidiano: Claude tende a dire quando non è sicuro di qualcosa, chiede conferma prima di compiere azioni importanti e rifiuta richieste dannose.

### 1.2 Come funziona un modello linguistico, spiegato semplice

Un modello linguistico è un programma addestrato su un'enorme quantità di testi: libri, siti web, codice, articoli. Durante l'addestramento impara le relazioni tra le parole e i concetti, fino a saper **prevedere quale testo ha senso scrivere dopo** un certo testo di partenza.

![Figura 1. Come un modello linguistico trasforma la tua richiesta in una risposta](img/f01_modello.png){width=16cm}

Detto così sembra poco, ma questa capacità, portata su scala gigantesca, permette di:

- capire domande scritte in linguaggio naturale, anche in italiano colloquiale;
- ragionare per passaggi, fare calcoli, confrontare opzioni;
- scrivere testi, codice, tabelle, presentazioni;
- leggere e interpretare documenti, immagini, grafici e fogli di calcolo.

Il testo viene elaborato in piccoli pezzi chiamati **token** (in media un token corrisponde a circa tre quarti di una parola italiana breve, o a una sillaba di una parola lunga). I token servono a misurare quanto testo Claude può leggere in una volta e quanto costa usarlo tramite le API.

> **Per esperti.** I modelli Claude attuali usano il **ragionamento adattivo**: prima di rispondere possono "pensare" per un tempo variabile, scegliendo da soli quanto ragionare in base alla difficoltà del compito. La quantità di ragionamento si regola con il livello di **impegno** (*effort*). Ne parliamo nel capitolo 2.

### 1.3 Cosa Claude sa fare

In questo manuale vedrai Claude al lavoro in moltissimi campi. Ecco una panoramica:

| Campo | Esempi |
|---|---|
| Scrittura | Email, articoli, relazioni, traduzioni, correzione di bozze |
| Studio | Spiegazioni, riassunti, esercizi, simulazioni d'esame |
| Lavoro d'ufficio | Documenti, presentazioni, fogli di calcolo, verbali di riunione |
| Analisi | Lettura di PDF lunghi, analisi di dati, grafici, dashboard |
| Programmazione | Scrivere, spiegare, correggere e testare codice in decine di linguaggi |
| Creazione di app e siti | Dal prototipo interattivo all'app pubblicata online |
| Progetti | Pianificazione, roadmap, documentazione, gestione delle attività |
| Video e grafica | Sceneggiature, storyboard, animazioni, progetti grafici |
| Automazione | Attività programmate, agenti che lavorano in autonomia, collegamento con altre app |

### 1.4 Cosa Claude non sa fare (e perché è importante saperlo)

Conoscere i limiti è il primo passo per usare bene qualsiasi strumento.

- **Può sbagliare.** Claude può produrre informazioni false ma scritte in modo convincente: in gergo si chiamano **allucinazioni**. Succede soprattutto con dati molto specifici (date, citazioni, numeri, riferimenti di legge). Verifica sempre le informazioni importanti.
- **Ha una data di aggiornamento.** Le conoscenze dei modelli attuali arrivano fino a **giugno 2026** (Fable e Haiku) o **ottobre 2026** (Opus e Sonnet). Per fatti successivi Claude deve cercare sul web (capitolo 11).
- **Non ricorda tutto per sempre.** Ricorda ciò che è nella conversazione corrente e, se attivi la memoria, alcune informazioni tra una conversazione e l'altra (capitolo 10).
- **Non genera video realistici né fotografie.** Può creare grafica, animazioni da codice e progetti visivi, ma non è un generatore di immagini fotorealistiche o di filmati (capitolo 31).
- **Non agisce senza permesso.** Quando lavora sul tuo computer, nel browser o con le tue app, Claude chiede conferma prima delle azioni importanti, salvo che tu gli dia più autonomia.

> **Regola d'oro.** Tratta Claude come un collaboratore molto preparato e velocissimo, ma che può distrarsi: delega il lavoro, poi controlla il risultato.

### 1.5 Claude e gli altri assistenti

Sul mercato esistono altri assistenti basati su modelli linguistici, come ChatGPT di OpenAI o Gemini di Google. Ognuno ha punti di forza diversi. Claude è particolarmente apprezzato per:

- la qualità della scrittura e la naturalezza in molte lingue, italiano compreso;
- le capacità di programmazione e di lavoro "agentico", cioè di portare avanti compiti lunghi in più passaggi;
- la grande quantità di testo che può leggere in una volta (fino a circa un milione di token);
- l'attenzione alla sicurezza e all'onestà.

### 1.6 Prompt pronti

```
Spiegami in parole semplici che cosa sei e cosa puoi fare per me.
Io lavoro come [professione] e uso il computer soprattutto per [attività].
Dammi 10 esempi concreti di come potresti aiutarmi nella mia giornata.
```

```
Quali sono i tuoi limiti principali? Elencali e per ognuno dimmi
come posso accorgermi di un errore e come verificarlo.
```

#### Ripasso del capitolo

**Da ricordare**

- Claude è un assistente di Anthropic basato su modelli linguistici che elaborano il testo in token.
- Può sbagliare (allucinazioni) e conosce i fatti fino a giugno o ottobre 2026, secondo il modello: verifica le informazioni importanti.
- Delega a Claude, ma controlla sempre il risultato.

**Mettiti alla prova**

1. Chiedi a Claude di presentarsi e di elencare 10 modi in cui può aiutarti nel tuo lavoro.
2. Fagli una domanda su un fatto molto recente con e senza ricerca web e confronta le risposte.

## 2. I modelli di Claude

**Livello:** Base, con approfondimenti Intermedi

**In breve:** conoscerai i modelli disponibili, le loro differenze e come scegliere quello giusto per ogni attività.

### 2.1 La famiglia attuale

Claude non è un unico programma, ma una famiglia di modelli con dimensioni e capacità diverse. A dicembre 2026 i modelli principali sono quattro:

![Figura 2. I quattro modelli principali, dal più veloce al più potente](img/f02_modelli.png){width=16cm}

| Modello | Caratteristiche | Quando usarlo |
|---|---|---|
| **Claude Fable 5.2** | Il più potente, per ragionamenti molto complessi e lavori lunghi e autonomi | Problemi difficili, ricerca approfondita, progetti software complessi |
| **Claude Opus 5.6** | Molto intelligente, pensato per il lavoro di lunga durata e il coding | Il punto di partenza consigliato per la maggior parte dei lavori impegnativi |
| **Claude Sonnet 5.6** | Il miglior equilibrio tra velocità e intelligenza | L'uso quotidiano: scrittura, analisi, programmazione |
| **Claude Haiku 5.5** | Il più veloce ed economico | Risposte rapide, compiti semplici e ripetitivi |

Tutti e quattro:

- leggono testo e immagini e rispondono con testo (che può diventare documenti, codice, grafici e altro);
- parlano molte lingue, italiano compreso;
- hanno una **finestra di contesto** di 1 milione di token;
- possono scrivere risposte fino a 128.000 token;
- hanno conoscenze affidabili fino a giugno 2026 (Fable 5.2 e Haiku 5.5) o a ottobre 2026 (Opus 5.6 e Sonnet 5.6).

**Opus 5.6 e Sonnet 5.6** sono usciti il 21 dicembre 2026 al posto dei modelli 5.5. Opus 5.6 è più forte nei lavori lunghi e complessi e legge meglio grafici, schemi e disegni 3D; Sonnet 5.6 è più affidabile nel lavoro di tutti i giorni, per esempio correggere errori nel codice, controllare fogli di calcolo e scrivere relazioni. Sonnet 5.6 è il modello predefinito del piano Free; entrambi sono disponibili nei piani a pagamento (in Enterprise li attiva l'amministratore, vedi 38.5).

Esistono anche modelli precedenti (come Opus 5.5, Sonnet 5.5 o la serie 4.x), ancora disponibili per chi li usa nelle proprie applicazioni, e il modello **Claude Mythos**, riservato a organizzazioni verificate per usi particolari come la sicurezza informatica.

### 2.2 Quale modello scegliere

Nell'app Claude puoi scegliere il modello dal selettore vicino alla casella in cui scrivi. Alcuni modelli sono disponibili solo con certi piani (capitolo 3). Una regola pratica:

1. **Inizia con il modello predefinito** che l'app ti propone: è scelto per funzionare bene nella maggior parte dei casi.
2. **Passa a un modello più potente** (Opus o Fable) se il compito è complesso: un'analisi lunga, un progetto di programmazione, un problema in cui Claude sbaglia.
3. **Usa un modello più veloce** (Sonnet o Haiku) per domande semplici, bozze rapide o quando vuoi risparmiare sui limiti di utilizzo.

> **Nota.** I modelli più potenti consumano più rapidamente i limiti di utilizzo del tuo piano. Se arrivi spesso al limite, usa i modelli più leggeri per i compiti semplici.

> **Se Claude cambia modello da solo.** Quando un messaggio tocca temi delicati, come la sicurezza informatica offensiva o certe ricerche di biologia, un controllo automatico può far rispondere un modello precedente o bloccare la richiesta. Può succedere anche con domande innocue: dal selettore puoi tornare al modello che usavi, oppure riscrivere il messaggio spiegando meglio il contesto.

### 2.3 Il ragionamento e i livelli di impegno

I modelli attuali possono "pensare" prima di rispondere: analizzano il problema, valutano alternative, controllano i passaggi. Questo si chiama **ragionamento adattivo** perché è il modello a decidere quanto pensare in base alla difficoltà.

Puoi influenzare quanto Claude ragiona tramite il **livello di impegno**:

- **basso (low):** risposte rapide, poco ragionamento;
- **medio (medium):** equilibrio tra velocità e accuratezza;
- **alto (high):** ragionamento approfondito;
- **molto alto (xhigh):** per lavori lunghi e difficili, ad esempio nella programmazione;
- **massimo (max):** il livello più alto, per i problemi più difficili in assoluto; consuma molto di più e spesso migliora poco il risultato.

Nell'app apri il menu del modello, accanto al pulsante di invio, e scegli **Impegno** (*Effort*): il livello consigliato per ogni modello è indicato come predefinito. Con Opus 5.6 e Sonnet 5.6 conviene partire da **medio** e salire solo se il risultato non basta.

Più impegno significa risposte più accurate nei compiti difficili, ma anche più tempo e più consumo dei limiti.

### 2.4 La finestra di contesto

La **finestra di contesto** è la quantità di testo che Claude può "tenere a mente" in una volta: i tuoi messaggi, le sue risposte, i documenti caricati. Un milione di token corrisponde a circa 555.000 parole: l'equivalente di diversi romanzi interi.

![Figura 3. Cosa occupa la finestra di contesto](img/f03_contesto.png){width=16cm}

Anche se la finestra è grande, conviene ricordare che:

- conversazioni molto lunghe rendono le risposte più lente e consumano più limiti;
- quando cambi argomento, è meglio aprire una **nuova conversazione**;
- per lavori lunghi su più conversazioni conviene usare i **Progetti** (capitolo 8).

> **Per esperti.** Tramite le API ogni modello ha un identificativo preciso: `claude-fable-5-2`, `claude-opus-5-6`, `claude-sonnet-5-6`, `claude-haiku-5-5`. Il ragionamento esteso "manuale" dei modelli più vecchi (con un budget di token fisso) è stato sostituito dal ragionamento adattivo, regolato dal parametro `effort`. Con l'API Batch i modelli 5.5 arrivano fino a 300.000 token di risposta; Opus 5.6 e Sonnet 5.6 si fermano a 128.000. Vedi il capitolo 25.

### 2.5 Prompt pronti

```
Devo [descrivi il compito]. Secondo te è un compito semplice o complesso?
Quale modello di Claude e quale livello di impegno mi consigli, e perché?
```

#### Ripasso del capitolo

**Da ricordare**

- Fable è il più potente, Opus il punto di partenza per i lavori impegnativi, Sonnet l'equilibrio, Haiku il più veloce.
- Il livello di impegno regola quanto Claude ragiona.
- La finestra di contesto è di 1 milione di token: per argomenti nuovi apri una nuova chat.

**Mettiti alla prova**

1. Fai la stessa richiesta complessa con due modelli diversi e confronta qualità e tempi.

## 3. Piani, account e dove usare Claude

**Livello:** Base

**In breve:** scoprirai quali piani esistono, cosa include ciascuno, come funzionano i limiti di utilizzo e su quali dispositivi puoi usare Claude.

### 3.1 I piani per le persone

| Piano | Prezzo (dicembre 2026) | Per chi è |
|---|---|---|
| **Free** | Gratuito | Chi vuole provare Claude o lo usa saltuariamente |
| **Pro** | 20 $ al mese (17 $ al mese con pagamento annuale) | Chi usa Claude ogni giorno, anche per programmare |
| **Max** | 100 $ al mese | Chi lo usa intensamente: 5 volte l'uso di Pro |
| **Ultra** | 200 $ al mese | Uso professionale molto intenso: 10 volte l'uso di Pro, nessun limite delle 5 ore per gli account verificati |

![Figura 4. I piani individuali e cosa aggiunge ciascun livello](img/f04_piani.png){width=16cm}

**Cosa include il piano Free:** chat su web, computer e telefono; ricerca sul web; creazione di file; esecuzione di codice; memoria; connettori; Artifacts; Skills; Claude Sheets e Whiteboards (le lavagne non si condividono); chat in incognito; fino a 5 progetti. Non include Claude Code né la Ricerca approfondita.

**Cosa aggiunge Pro:** più utilizzo, Claude Code, Ricerca approfondita, progetti illimitati, i modelli più potenti come Opus, Claude in Chrome, l'integrazione con Microsoft 365 e Google Workspace, le attività programmate, Claude Duet (non ancora disponibile in Italia, vedi 3.5), Claude Science, Claude Data, Claude 3D Builds (beta, vedi 35.6) e la condivisione delle lavagne di Whiteboards.

**Cosa aggiunge Max:** cinque volte l'utilizzo di Pro, il modello Fable incluso fino a metà del limite settimanale, 100 $ al mese di crediti per le API e accesso anticipato alle nuove funzioni.

**Cosa aggiunge Ultra:** dieci volte l'utilizzo di Pro, 200 $ al mese di crediti API e, per gli account verificati, nessun limite delle 5 ore.

### 3.2 I piani per team e aziende

| Piano | Prezzo | Caratteristiche principali |
|---|---|---|
| **Team** | 25 $ per utente al mese (20 $ con pagamento annuale); posto Premium 125 $ (100 $ annuale) | Da 2 a 150 utenti; fatturazione centralizzata, accesso unico (SSO), Skills condivise, Claude Motion, Claude Tag, ricerca nei documenti aziendali |
| **Enterprise** | 20 $ per utente al mese più il consumo a tariffa API, minimo 20 utenti | Tutto Team, più controlli di sicurezza e conformità avanzati (registri di controllo, conservazione dei dati personalizzata, opzione HIPAA, Claude Security) |

### 3.3 Come funzionano i limiti di utilizzo

Ogni piano ha dei **limiti di utilizzo**: un tetto ogni 5 ore e un tetto settimanale. Il consumo dipende da:

- la lunghezza delle conversazioni e dei documenti caricati;
- il modello scelto (i più potenti consumano di più);
- il livello di impegno;
- le attività in background, gli agenti e Claude Code.

Quando raggiungi il limite, l'app ti avvisa e ti dice quando potrai riprendere. Nei piani a pagamento puoi anche acquistare **crediti di utilizzo** aggiuntivi.

> **Consigli per far durare i limiti.** Apri una nuova conversazione quando cambi argomento; usa Sonnet o Haiku per le cose semplici; carica solo le parti di documento che servono; usa i Progetti invece di ricaricare gli stessi file in ogni chat.

### 3.4 Dove puoi usare Claude

- **Sul web:** all'indirizzo claude.ai, da qualsiasi browser.
- **App desktop:** per Windows e macOS, e in beta per Linux (Ubuntu e Debian). L'app desktop permette funzioni in più, come l'uso del computer e il collegamento a cartelle locali.
- **App mobile:** per iPhone, iPad e Android, con modalità vocale e widget per la schermata Home.
- **Nel browser Chrome:** con l'estensione Claude in Chrome (capitolo 21).
- **Nelle app di ufficio:** Excel, PowerPoint, Word, Outlook e Google Workspace (capitolo 22).
- **Nel terminale e negli editor di codice:** con Claude Code (capitoli 23 e 24).
- **Nelle tue applicazioni:** tramite le API (capitolo 25).

### 3.5 Claude in Italia e nell'Unione Europea

Claude è disponibile in Italia, con l'interfaccia e le risposte in italiano. Alcune cose da sapere:

- **Prezzi:** Anthropic li pubblica in dollari, tasse escluse; l'importo addebitato in euro può variare per IVA e cambio.
- **Funzioni non ancora disponibili:** a dicembre 2026 **Claude Duet** non è attivo per i piani fatturati nello Spazio economico europeo, nel Regno Unito e in Svizzera. La disponibilità dipende dal paese di fatturazione, non da dove ti trovi.
- **Claude Motion** è riservato ai piani Team ed Enterprise, in Italia come altrove.
- **Memoria:** nei piani Free, Pro e Max è attiva per impostazione predefinita; puoi disattivarla nelle Impostazioni (capitolo 10).
- **Regole europee:** il GDPR e l'AI Act valgono per chi usa Claude in Italia, soprattutto in ambito lavorativo (capitolo 37).

> **Consiglio.** Prima di contare su una funzione appena annunciata, controlla nel centro assistenza di Anthropic se è disponibile nel tuo paese: spesso le novità arrivano prima negli Stati Uniti.

### 3.6 Creare un account

1. Vai su claude.ai oppure scarica l'app.
2. Registrati con un indirizzo email o con un account Google o Apple.
3. Conferma l'email e scegli il piano (puoi iniziare con Free e passare a un piano a pagamento in qualsiasi momento).

### 3.7 Privacy e gestione dei dati

Nelle **Impostazioni** dell'app trovi le opzioni sulla privacy: puoi decidere se le tue conversazioni possono essere usate per migliorare i modelli, gestire la memoria, esportare o cancellare i tuoi dati. Le **chat in incognito** non vengono salvate nella cronologia e non usano la memoria.

> **Attenzione.** Non inserire mai password, dati bancari completi o dati sensibili di altre persone se non è strettamente necessario. Nei piani aziendali le regole sui dati le stabilisce l'amministratore. Approfondiamo nel capitolo 37.

#### Ripasso del capitolo

**Da ricordare**

- Free per provare, Pro per l'uso quotidiano e Claude Code, Max e Ultra per l'uso intenso, Team ed Enterprise per le organizzazioni.
- I limiti si calcolano ogni 5 ore e ogni settimana.
- In Italia alcune funzioni (come Duet) non sono ancora disponibili.

**Mettiti alla prova**

1. Controlla nelle Impostazioni il tuo piano, i limiti e le opzioni sulla privacy.

## 4. Primi passi: l'interfaccia e "un solo Claude"

**Livello:** Base

**In breve:** farai la tua prima conversazione, imparerai a caricare file, a personalizzare le risposte e capirai come Claude lavora oggi, anche in autonomia.

### 4.1 La prima conversazione, passo passo

1. Apri Claude: vedrai una casella di testo al centro dello schermo.
2. Scrivi una richiesta in italiano, come faresti con una persona. Per esempio: *"Aiutami a organizzare una cena per 8 persone sabato sera, con un budget di 100 euro."*
3. Premi **Invio**. Claude risponde in pochi secondi.
4. **Continua la conversazione:** puoi chiedere modifiche ("togli il pesce, uno degli ospiti è allergico"), approfondimenti o un formato diverso ("fammi la lista della spesa in tabella").

Non serve usare un linguaggio speciale: più sei chiaro e completo, migliore sarà il risultato. Nella Parte II imparerai a scrivere richieste davvero efficaci.

### 4.2 Gli elementi dell'interfaccia

- **Casella di testo:** dove scrivi. Accanto trovi i pulsanti per allegare file, attivare strumenti e scegliere il modello.
- **Barra laterale:** contiene la cronologia delle conversazioni, i Progetti, gli Artifacts e le altre creazioni.
- **Selettore del modello:** per scegliere tra Fable, Opus, Sonnet e Haiku (secondo il tuo piano).
- **Strumenti:** ricerca web, Ricerca approfondita, connettori, stile di risposta.
- **Impostazioni:** profilo, preferenze, memoria, privacy, connettori, Skills, fatturazione.

![Figura 5. Le zone principali dell'app Claude (schema indicativo: l'aspetto reale può cambiare)](img/f05_interfaccia.png){width=16cm}

### 4.3 Caricare file e immagini

Puoi trascinare un file nella conversazione o usare il pulsante a forma di graffetta (o "+"). Claude legge:

- documenti di testo, PDF, Word;
- fogli di calcolo Excel e file CSV;
- presentazioni;
- immagini, foto, screenshot, grafici e scansioni;
- file di codice.

Esempi di richieste: *"Riassumi questo contratto e segnalami le clausole rischiose"*, *"Cosa c'è che non va in questo grafico?"*, *"Trasforma la foto di questa ricevuta in una tabella"*.

### 4.4 Personalizzare le risposte

- **Preferenze personali:** nelle Impostazioni puoi dire a Claude chi sei e come preferisci le risposte (ad esempio "Rispondi sempre in italiano, in modo sintetico, con esempi pratici"). Varranno per tutte le conversazioni.
- **Stili di risposta:** puoi scegliere uno stile (per esempio più conciso, più formale, più esplicativo) o crearne uno tuo partendo da un testo di esempio.
- **Memoria:** Claude può ricordare informazioni utili tra le conversazioni (capitolo 10).

### 4.5 Voce e dispositivi mobili

Nelle app mobili e desktop puoi parlare con Claude a voce: detti la richiesta oppure usi la **modalità voce** per una conversazione parlata. La sezione 4.9 spiega come usarla passo passo. È comodo in macchina (senza distrarti), mentre cucini o per esercitarti in una lingua straniera.

### 4.6 Un solo Claude: chat, lavoro e creazione nello stesso posto

Fino all'estate 2026 esistevano modalità separate: la chat per conversare e **Cowork** per affidare a Claude lavori più lunghi. Dal **16 settembre 2026** sono diventati **un solo Claude**. In pratica:

![Figura 6. Con «un solo Claude» una richiesta può diventare una risposta, una creazione o un lavoro in autonomia](img/f06_unsolo.png){width=16cm}

- **non devi scegliere dove mettere un compito:** Claude capisce da solo se basta una risposta, se serve creare un documento, una presentazione, un progetto grafico, o se deve lavorare a lungo con i tuoi strumenti;
- **i lavori continuano anche quando chiudi il computer:** puoi controllarne l'avanzamento dal telefono;
- **Claude chiede prima di agire:** per impostazione predefinita chiede conferma prima delle azioni; se vuoi, puoi attivare una modalità in cui lavora in autonomia e ti interpella solo quando serve;
- **tutto ciò che crea sta su un unico link** condivisibile;
- **puoi programmare attività ricorrenti**, come un resoconto settimanale.

> **Esempio.** Scrivi: *"Ogni lunedì alle 9 preparami un riepilogo delle email importanti della settimana precedente e mettilo in un documento."* Con i connettori giusti (capitolo 18), Claude crea un'attività programmata e la esegue ogni settimana.

### 4.7 Organizzare le conversazioni

- **Rinomina** le conversazioni importanti con un titolo chiaro.
- **Spostale in un Progetto** per tenerle insieme ai documenti di riferimento (funzione in beta per Pro, Max e Ultra).
- **Usa la ricerca** nella barra laterale per ritrovare una chat passata.
- **Apri una nuova chat** per ogni argomento diverso: le risposte saranno più precise.

### 4.8 Prompt pronti

```
È la prima volta che ti uso. Fammi un tour guidato: fammi 5 domande
su di me e sul mio lavoro, poi proponimi 5 modi concreti in cui puoi
aiutarmi da subito.
```

```
Ti allego [documento]. Leggilo e dimmi: di cosa parla in 3 righe,
quali sono i punti più importanti, e quali domande dovrei farti
per capirlo meglio.
```

### 4.9 L'app mobile e la modalità voce in pratica

L'app per **iPhone, iPad e Android** è la stessa Claude che usi al computer: trovi le stesse conversazioni, i progetti e la memoria. È il modo migliore per usare Claude fuori casa: fotografare un documento, dettare un'idea, controllare un lavoro lungo avviato dal computer.

**La modalità voce** è disponibile su tutti i piani, compreso il Free, sul telefono, sull'app desktop e sul web (anche da Apple Watch).

1. **Avviala:** sul telefono tocca l'icona della voce accanto al microfono nel campo di scrittura; al computer clicca l'icona a forma di onda sonora in basso a destra.
2. **Scegli come parlare:** a mani libere (Claude risponde quando fai una pausa) oppure *premi per parlare*, più comodo nei luoghi rumorosi.
3. **Imposta la lingua parlata** nelle impostazioni della voce: è separata dalla lingua dell'app. Le lingue diverse dall'inglese sono ancora in beta, quindi la pronuncia di nomi propri e termini tecnici può non essere perfetta.
4. **Scegli la voce** e la velocità nelle impostazioni.

Durante una conversazione a voce Claude può usare i connettori (Gmail, Google Calendar, Google Docs, Slack e altri): nel piano Free puoi collegarne uno, nei piani a pagamento di più. Le conversazioni vocali consumano i normali limiti del piano. La voce usa gli stessi modelli della chat, tranne **Claude Fable**, che non è disponibile in modalità voce.

**Usi che funzionano bene a voce:**

- *"Ripassiamo il capitolo 4 di diritto privato: fammi domande e correggimi."*
- *"Cosa ho in agenda domani? Sposta la riunione delle 15 a giovedì e prepara l'avviso."*
- *"Ho un'idea per un nuovo servizio, aiutami a ragionarci facendomi domande."*
- conversazione in una lingua straniera per esercitarsi, con correzioni alla fine.

> **Consiglio.** Al volante usa solo la modalità a mani libere e comandi brevi: la sicurezza viene prima.

#### Ripasso del capitolo

**Da ricordare**

- Si scrive a Claude come a una persona, in italiano.
- Puoi allegare documenti, immagini e fogli di calcolo.
- Con «un solo Claude» una richiesta può diventare risposta, creazione, lavoro in autonomia o attività programmata.

**Mettiti alla prova**

1. Imposta le tue preferenze personali e carica un documento chiedendone il riassunto in 5 punti.

