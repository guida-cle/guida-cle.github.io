# Appendici

## A. Glossario

| Termine | Significato |
|---|---|
| **Agente** | Un'intelligenza artificiale che porta avanti un compito in più passaggi, usando strumenti e controllando i risultati |
| **Agent SDK** | Libreria per costruire agenti con lo stesso motore di Claude Code |
| **AI Act** | Regolamento europeo sull'intelligenza artificiale |
| **Allucinazione** | Un'informazione falsa prodotta dal modello in modo convincente |
| **API** | Interfaccia che permette ai programmi di usare Claude |
| **API Batch** | Modalità dell'API per elaborare molte richieste non urgenti a metà prezzo |
| **Artifact** | Contenuto creato da Claude in una finestra separata: pagina, app, grafico, documento, animazione |
| **Auto mode** | Modalità di Claude Code in cui un sistema di controllo approva le azioni sicure e blocca quelle rischiose |
| **Cache dei prompt** | Memorizzazione temporanea di parti ripetute del prompt, per ridurre costi e tempi |
| **Checkpoint** | In Claude Code, punto di ripristino salvato a ogni messaggio: con `/rewind` si riportano indietro codice e conversazione |
| **Claude 3D Builds** | Funzione che progetta oggetti 3D da stampare o costruire (beta, piani Pro, Max e Ultra) |
| **Claude Code** | Agente di programmazione che lavora sui file del progetto |
| **Claude Design / Docs / Slides / Data / Sheets / Whiteboards / Motion** | I prodotti della suite di Claude per grafica, documenti, presentazioni, dashboard, fogli di calcolo, lavagne e animazioni |
| **Claude Duet** | Agente proattivo che segue email, calendario e altri servizi collegati |
| **CLAUDE.md** | File con le istruzioni permanenti di un progetto per Claude Code |
| **Compattazione** | In Claude Code, il riassunto della conversazione che libera spazio nel contesto (automatico o con `/compact`) |
| **Connettore** | Collegamento tra Claude e un servizio esterno (email, calendario, documenti...) |
| **Contesto (finestra di)** | Quantità di testo che Claude può considerare in una volta |
| **Effort (impegno)** | Livello che regola quanto Claude ragiona prima di rispondere |
| **Eval (valutazione)** | Insieme di casi di prova con il risultato atteso, usato per misurare la qualità di un prompt |
| **Few-shot** | Tecnica di prompting che consiste nel dare esempi del risultato desiderato |
| **FFmpeg** | Programma gratuito da riga di comando per elaborare audio e video |
| **GDPR** | Regolamento europeo sulla protezione dei dati personali |
| **Git / repository** | Sistema per salvare la storia delle modifiche del codice; il repository è l'archivio di un progetto |
| **Hook** | In Claude Code, comando che parte automaticamente in un certo momento |
| **JSON** | Formato di testo strutturato usato per dati e file di configurazione |
| **Managed Agents** | Servizio di Anthropic che ospita ed esegue gli agenti |
| **Markdown** | Modo semplice di formattare il testo con simboli (# per i titoli, - per gli elenchi) |
| **MCP** | Model Context Protocol: standard aperto per collegare l'intelligenza artificiale a strumenti e dati |
| **Memoria** | Funzione con cui Claude ricorda informazioni tra le conversazioni |
| **Modalità piano (plan mode)** | Modalità di Claude Code che analizza e propone senza modificare nulla |
| **Modello linguistico** | Programma addestrato su grandi quantità di testo per comprendere e generare linguaggio |
| **Multimodale** | Capace di elaborare più tipi di dati, per esempio testo e immagini |
| **Output strutturati** | Risposte vincolate a uno schema JSON definito da chi sviluppa, così un programma può leggerle |
| **Plugin** | Pacchetto che raccoglie Skills, connettori e comandi |
| **Progetto** | Spazio di lavoro con conversazioni, conoscenza e istruzioni comuni |
| **Prompt** | La richiesta scritta a Claude |
| **Prompt di sistema** | Istruzioni generali che definiscono il comportamento di Claude in un'applicazione |
| **Prompt injection** | Istruzioni malevole nascoste in pagine web, email o documenti che cercano di manipolare l'intelligenza artificiale |
| **RAG** | Tecnica che recupera le parti pertinenti di documenti lunghi prima di rispondere |
| **Ragionamento adattivo** | Capacità del modello di decidere quanto ragionare prima di rispondere |
| **Remotion** | Libreria per creare video scrivendo codice React |
| **Ricerca approfondita (Research)** | Funzione che consulta molte fonti e produce un report con citazioni |
| **Sandbox** | Ambiente isolato che limita file e rete a cui possono accedere i comandi eseguiti da Claude Code |
| **Skill** | Pacchetto di istruzioni e strumenti che insegna a Claude un compito specifico |
| **SSO / SCIM** | Accesso unico con le credenziali aziendali / gestione automatica degli utenti |
| **Storyboard** | Sequenza delle scene di un video o di un'animazione, con durata, immagini e testi |
| **Streaming** | Ricezione della risposta un pezzo alla volta, mentre viene generata |
| **Subagent** | Agente secondario a cui Claude delega una parte del lavoro |
| **SVG** | Formato di grafica vettoriale scritto in codice, ingrandibile senza perdere qualità |
| **Terminale** | Programma in cui si danno comandi scritti al computer |
| **Token** | Piccola unità di testo usata dal modello per leggere e scrivere |
| **Tool use** | Capacità di Claude di usare strumenti e funzioni esterne |
| **Worktree** | Copia di lavoro separata di un repository Git, per lavorare in parallelo |

## B. Scorciatoie e comandi rapidi

### Nell'app Claude

- **Invio:** invia il messaggio; **Maiusc+Invio:** va a capo.
- **Trascinare un file** nella conversazione per allegarlo.
- Il menu degli strumenti accanto alla casella di testo attiva ricerca, connettori e altre funzioni.

### In Claude Code

| Comando | Funzione |
|---|---|
| `claude` | Avvia una sessione |
| `claude -c` / `claude -r` | Continua / riprende una conversazione |
| `claude -p "..."` | Risposta singola, per script |
| `claude agents` | Vista di tutte le sessioni |
| `/help` | Elenco dei comandi |
| `/init` | Crea il file CLAUDE.md |
| `/clear` | Nuova conversazione |
| `/resume` | Riprende una conversazione |
| `/model` | Cambia modello |
| `/effort` | Livello di impegno |
| `/usage` | Consumo dei limiti |
| `/doctor` | Diagnostica della configurazione |
| `/code-review` | Revisione del codice |
| `/fork` | Copia la conversazione in background |
| `/context` | Cosa occupa il contesto |
| `/compact` | Riassume la conversazione per liberare spazio |
| `/rewind` o `Esc Esc` | Torna a un punto precedente |
| `/btw` | Domanda veloce fuori dalla conversazione |
| `/permissions` | Regole di permesso e divieto |
| `/sandbox` | Attiva la sandbox per i comandi |
| `/goal` | Lavora fino a una condizione di completamento |
| `/design` | Tavole di Claude Design nel terminale |
| `Maiusc+Tab` | Cambia modalità dei permessi |
| `Esc` | Ferma Claude e permette di correggere la direzione |
| `!comando` | Esegue un comando della shell |
| `@file` | Include un file nel messaggio |

## C. Risorse ufficiali

- **claude.ai** – l'app di Claude sul web.
- **claude.com/pricing** – piani e prezzi aggiornati.
- **claude.com/changelog** – tutte le novità, settimana per settimana.
- **support.claude.com** – centro assistenza con guide su ogni funzione.
- **code.claude.com/docs** – documentazione di Claude Code, con la sezione "What's new"; per l'uso quotidiano sono utili soprattutto le pagine Best practices, Common workflows, Checkpointing e Security.
- **platform.claude.com/docs** – documentazione per sviluppatori: modelli, API, prompting, agenti.
- **academy.claude.com** – corsi gratuiti di Anthropic (per esempio Claude Code 101).
- **anthropic.com/news** – annunci ufficiali di Anthropic.
- **anthropic.com/transparency** – informazioni su modelli e sicurezza.

## D. Percorsi di lettura

### Percorso Neofita (circa 3 ore)

1. Capitoli 1–4: cos'è Claude, modelli, piani, primi passi.
2. Capitolo 5: le basi del prompting.
3. Capitolo 7: libreria di prompt (scegli quelli che ti servono).
4. Capitoli 8 e 10: Progetti e memoria.
5. Capitolo 37: usare Claude in modo responsabile.
6. Un capitolo della Parte VII legato ai tuoi interessi e il capitolo 36 per la tua professione.

### Percorso Intermedio (circa 6 ore)

1. Capitoli 5–7: prompting completo.
2. Capitoli 8–12: funzioni principali.
3. Capitoli 13–17: la suite di Claude.
4. Capitoli 18, 20, 21, 22: connettori, Skills, agenti, app d'ufficio.
5. Capitoli 26, 30, 34, 35, 36: progetti, analisi, produttività, immagini, la tua professione.

### Percorso Professionista e sviluppatore

1. Capitoli 2 e 6: modelli, effort, prompting avanzato.
2. Capitoli 19–21: MCP, Skills e plugin, agenti.
3. Capitoli 23–25: Claude Code, API, Agent SDK, Managed Agents.
4. Capitoli 27–31: coding, app, siti, analisi, video.
5. Capitolo 38: amministrare Claude in azienda.
6. Riquadri "Per esperti" di tutti i capitoli.

## E. Novità e cronologia 2026

| Data | Novità |
|---|---|
| Marzo | Auto mode in Claude Code (anteprima); uso del computer nell'app desktop |
| Aprile | Claude Design (Anthropic Labs); Claude Opus 4.7; Managed Agents in beta pubblica; Routines in Claude Code |
| Maggio | Claude Opus 4.8; vista agenti in Claude Code; auto mode sul piano Pro |
| Giugno | Claude Tag per Slack; Claude Science; Claude Sonnet 5; Claude in Chrome per tutti i piani diretti |
| Luglio | Claude Opus 5; browser integrato e simulatore iOS in Claude Code Desktop; artifacts collegati ai connettori |
| Agosto | Il pannello di Claude in Chrome diventa una sessione completa; auto mode predefinito su Pro, Max e Team |
| Settembre | Cowork e chat diventano "un solo Claude"; nascono Claude Docs e Claude Slides; Claude Fable 5.1 |
| Ottobre | Claude Motion e Claude Dashboards (beta); annuncio di Claude Duet |
| Novembre | Claude Whiteboards e Sheets (beta); Claude Data (ex Dashboards) disponibile per tutti |
| Dicembre | Claude Duet esce dall'anteprima in oltre 150 paesi (non ancora in UE, Regno Unito e Svizzera); Claude Design integrato in Claude; ritirato Dispatch di Cowork; widget per telefono; tool asincroni nelle API; Sheets, Whiteboards e Motion escono dalla beta (Sheets e Whiteboards anche nel piano Free); file inviati e salvati con i connettori; Skills dai server MCP fuori dalla beta; Claude Opus 5.6 e Sonnet 5.6; Claude 3D Builds (beta) |
| Fine 2026 | Famiglia attuale: Claude Fable 5.2, Opus 5.6, Sonnet 5.6, Haiku 5.5 |

> Questa cronologia riporta le novità principali ricostruite dalle fonti ufficiali al 28 dicembre 2026 e va aggiornata a ogni revisione del manuale.

## F. Scheda rapida da stampare

### Scrivere un buon prompt

| Pilastro | Domanda | Esempio |
|---|---|---|
| Obiettivo | Cosa voglio ottenere? | «Convincere il capo ad approvare lo smart working» |
| Contesto | Cosa deve sapere Claude? | «Ufficio di 12 persone, capo attento ai costi» |
| Istruzioni | Cosa deve fare, con quali vincoli? | «Email di 200 parole, tono deciso, 3 argomenti» |
| Formato | Come voglio la risposta? | «Oggetto + testo + 2 varianti» |

**Trucchi:** «Fammi prima le domande che ti servono» · «Ragiona passo per passo» · «Dammi 3 alternative» · «Quali parti della risposta sono meno sicure?» · dai un esempio dello stile che vuoi.

### Quale strumento usare

| Voglio... | Uso |
|---|---|
| Una risposta, un'idea, una spiegazione | La chat |
| Lavorare a lungo sullo stesso tema | Un **Progetto** |
| Un'app, una pagina, un quiz, un grafico interattivo | Un **Artifact** |
| Un documento da condividere | **Claude Docs** |
| Una presentazione | **Claude Slides** |
| Grafica, interfacce, volantini | **Claude Design** |
| Dashboard dai dati | **Claude Data** |
| Un oggetto da stampare in 3D | **Claude 3D Builds** (beta, Pro, Max e Ultra) |
| Un'animazione o un video esplicativo | **Claude Motion** (Team/Enterprise) o Remotion |
| Informazioni aggiornate | **Ricerca web** o **Ricerca approfondita** |
| Usare email, calendario, documenti | **Connettori** |
| Un lavoro ripetuto ogni settimana | **Attività programmata** |
| Lavorare su codice e progetti software | **Claude Code** |
| Integrare Claude nel mio software | **API** o **Agent SDK** |

### Quale modello

**Haiku** per le cose rapide · **Sonnet** per l'uso quotidiano · **Opus** per i lavori impegnativi · **Fable** per i problemi più difficili.

### Comandi essenziali di Claude Code

`claude` avvia · `claude -c` continua · `/init` crea CLAUDE.md · `/model` cambia modello · `/effort` impegno · `/usage` consumi · `/context` contesto · `/clear` nuova conversazione · `/rewind` torna indietro · `/code-review` revisione · `/doctor` diagnosi · `Maiusc+Tab` modalità dei permessi · `Esc` ferma · `/help` aiuto.

### Le regole d'oro

1. Delega, ma controlla.
2. Dai contesto, non dati sensibili.
3. Verifica numeri, citazioni e consigli specialistici.
4. Agli agenti, solo i permessi necessari.
5. La responsabilità finale è sempre tua.

## G. Registro delle versioni

| Versione | Data | Modifiche principali |
|---|---|---|
| 1.0 | 15 dicembre 2026 | Prima edizione: 39 capitoli in 8 parti, 22 schemi, casi completi con il risultato, approfondimenti tecnici su Claude Code, API e Agent SDK, ricettario FFmpeg e tutorial Remotion, capitoli su immagini, professioni e amministrazione, ripasso ed esercizi per ogni capitolo, appendici A–G. Seconda revisione: capitoli della suite ampliati con procedure e casi completi, server MCP in Python, anatomia delle Skills, connettori Google, Claude in Chrome e uso del computer, app mobile e modalità voce, output strutturati e valutazioni (eval), Memoria e Ricerca approfondita con casi completi, nuovi casi per app, scrittura e produttività |
| 1.1 | 17 dicembre 2026 | Claude Code ampliato: scorciatoie da tastiera e prefissi, confronto con gli altri strumenti di programmazione con l'IA (cap. 23); gestione del contesto, checkpoint e /rewind, prompt efficaci, sicurezza e prompt injection, flussi di lavoro pronti, scelta tra CLAUDE.md, Skills, subagent, hook e MCP (cap. 24, sezioni 24.10–24.15). Nuove voci di glossario, comandi in Appendice B, quiz aggiornati |
| 1.2 | 21 dicembre 2026 | Aggiornamento settimanale: Claude Sheets e Whiteboards fuori dalla beta e disponibili anche nel piano Free, Claude Motion fuori dalla beta, query certificate e condivisione dal vivo di Claude Data (Parte IV, cap. 3 e 16–17, figura 11); file inviati e salvati con i connettori (cap. 18); Skills dai server MCP fuori dalla beta (cap. 20); requisiti dell'auto mode dal 16 febbraio 2027 (cap. 24); quiz e presentazione aggiornati |
| 1.3 | 28 dicembre 2026 | Aggiornamento settimanale: nuovi modelli Claude Opus 5.6 e Sonnet 5.6 (cap. 1–2, 11, 24–25, 38–39, figura 2), livello di impegno massimo e scelta dell'impegno nell'app (cap. 2), Claude 3D Builds in beta (cap. 35, sezione 35.6), scelta del modello in Claude Duet (cap. 21), tabella dei prezzi API, esempi di codice adattati ai modelli 5.6 e guida al passaggio (cap. 25); quiz e presentazione aggiornati |
