# Parte VIII — Sicurezza, amministrazione e buone pratiche

## 37. Usare Claude in modo responsabile

**Livello:** Tutti

**In breve:** imparerai a proteggere i tuoi dati e quelli degli altri, a verificare ciò che Claude produce e a rispettare le regole su diritto d'autore e intelligenza artificiale.

### 37.1 Privacy e dati sensibili

- **Condividi solo il necessario.** Se un documento contiene dati personali che non servono al compito, toglili o sostituiscili (per esempio "Cliente A" invece del nome).
- **Mai password, codici di carte, chiavi segrete** nelle conversazioni.
- **Dati di altre persone** (clienti, pazienti, dipendenti): rispetta il GDPR e le regole della tua organizzazione; in azienda usa i piani Team o Enterprise, che offrono maggiori garanzie contrattuali.
- **Controlla le impostazioni sulla privacy** (cap. 3) e usa le chat in incognito per gli argomenti delicati.
- **Agenti e connettori:** dai solo i permessi necessari e rivedi periodicamente i servizi collegati.

### 37.2 Verificare sempre

Claude può sbagliare con grande sicurezza. Verifica in particolare:

- numeri, date, nomi, citazioni e riferimenti normativi;
- consigli medici, legali, fiscali e finanziari (chiedi sempre conferma a un professionista);
- codice che va in produzione (test e revisione);
- azioni proposte da un agente prima di approvarle.

Una tecnica utile: chiedi a Claude stesso *"Quali parti della tua risposta sono meno sicure e come posso verificarle?"*.

### 37.3 Diritto d'autore e contenuti generati

- Usa Claude per creare contenuti tuoi, non per copiare opere altrui.
- Non chiedere di riprodurre testi protetti per intero (libri, articoli, canzoni).
- Se pubblichi contenuti creati con l'aiuto dell'intelligenza artificiale, rivedili e assumitene la responsabilità; in alcuni contesti (scuola, università, giornalismo, editoria) può essere richiesto di dichiararlo.
- Controlla le condizioni d'uso di Anthropic per l'uso commerciale dei contenuti.

### 37.4 L'intelligenza artificiale e le regole europee

L'Unione Europea ha approvato l'**AI Act**, il regolamento sull'intelligenza artificiale, che entra in vigore per gradi tra il 2025 e il 2027. Per chi usa un assistente come Claude nella vita quotidiana cambia poco; per le aziende contano soprattutto:

- la **formazione** del personale che usa l'intelligenza artificiale;
- la **trasparenza** quando contenuti generati sono presentati al pubblico o quando le persone interagiscono con un sistema di intelligenza artificiale;
- regole più severe per gli usi ad alto rischio (per esempio selezione del personale, credito, sanità).

> **Nota.** Le regole e le scadenze dell'AI Act si stanno precisando con linee guida successive: se usi Claude in azienda per attività delicate, informati presso un consulente o le associazioni di categoria.

### 37.5 Buone pratiche in sintesi

1. Delega, ma controlla.
2. Dai contesto, non dati sensibili.
3. Tieni la responsabilità delle decisioni.
4. Concedi agli agenti solo i permessi necessari.
5. Usa le fonti per verificare.
6. Sii trasparente quando serve.

#### Ripasso del capitolo

**Da ricordare**

- Condividi solo i dati necessari; mai password o dati di pagamento.
- Verifica numeri, citazioni e consigli specialistici.
- GDPR e AI Act valgono anche per chi usa Claude.

**Mettiti alla prova**

1. Rivedi le impostazioni di privacy e memoria del tuo account.

## 38. Amministrare Claude in team e in azienda

**Livello:** Intermedio e Avanzato

**In breve:** vedrai come si configura e si gestisce Claude in un'organizzazione con i piani Team ed Enterprise: utenti, sicurezza, strumenti, costi e regole.

### 38.1 Team o Enterprise?

| Esigenza | Team | Enterprise |
|---|---|---|
| Numero di utenti | Da 2 a 150 | Da 20 in su |
| Fatturazione centralizzata | Sì | Sì |
| Accesso unico (SSO) | Sì | Sì |
| Provisioning automatico degli utenti (SCIM) | — | Sì |
| Ruoli e permessi granulari | Base | Avanzati |
| Registri di controllo (audit log) e API di conformità | — | Sì |
| Conservazione dei dati personalizzata | — | Sì |
| Limiti di spesa e consumo a tariffa API | Crediti API condivisi | Sì |
| Opzione per dati sanitari (HIPAA) e Claude Security | — | Sì |

### 38.2 Primi passi per l'amministratore

1. **Crea l'organizzazione** e scegli il piano; nei Team puoi assegnare posti Standard o Premium (5 volte l'utilizzo) in base a chi usa Claude più intensamente.
2. **Configura l'accesso:** dominio aziendale verificato e, se disponibile, accesso unico con il sistema aziendale (SSO).
3. **Invita gli utenti** o, in Enterprise, collega il provisioning automatico.
4. **Decidi le funzioni attive:** memoria, ricerca web, connettori, Skills, Claude Code, Docs, Slides, Design e gli altri prodotti in beta.
5. **Prepara il materiale condiviso:** progetti di team, Skills aziendali, plugin approvati.
6. **Scrivi una policy interna** e forma le persone (vedi 38.6).

La sezione **Impostazioni dell'organizzazione** raccoglie tutto: dal dicembre 2026 ha una pagina iniziale con i prossimi passi consigliati, sezioni ricercabili e notifiche.

### 38.3 Connettori, Skills e plugin

- **Connettori:** l'amministratore decide quali sono permessi; per esempio Google Drive sì, servizi personali no.
- **Skills dell'organizzazione:** si pubblicano in una libreria interna, anche con approvazione preventiva e controllo di sicurezza, e arrivano automaticamente a tutti.
- **Plugin:** in Enterprise si gestiscono anche via API, dai sistemi aziendali.

### 38.4 Claude Code in azienda

Gli amministratori possono distribuire **impostazioni gestite** che nessuno sviluppatore può scavalcare: regole di permesso, modelli consentiti, limite massimo di impegno, server MCP autorizzati, versioni minime di Claude Code. Si distribuiscono dalla console di amministrazione di claude.ai, con strumenti di gestione dei dispositivi (MDM) o con un file `managed-settings.json`. Per le sessioni nel cloud esistono anche ambienti ospitati sull'infrastruttura aziendale (beta per Team ed Enterprise).

### 38.5 Costi e controllo dei consumi

- **Analisi dell'utilizzo:** chi usa Claude, quanto, con quali strumenti.
- **Limiti di spesa** per utente o gruppo (Enterprise).
- **Etichette di costo** (beta, Enterprise): chat, sessioni di Claude Code e attività si possono etichettare con un centro di costo; anche i progetti possono avere etichette impostate via API.
- **Router automatico dei modelli** (beta, Enterprise): sceglie modello e impegno adatti a ogni nuova chat, per bilanciare qualità e costi.
- **Nuovi modelli** (Enterprise): Opus 5.6 e Sonnet 5.6 sono spenti finché un proprietario non li attiva in Impostazioni dell'organizzazione → Modelli. Il 5 gennaio 2027 accesso e modelli predefiniti si aggiorneranno in base alle impostazioni attuali: chi non vuole deve rinunciare (*opt out*) prima di quella data.

### 38.6 Policy interna e formazione

Una buona policy sull'uso di Claude in azienda risponde a queste domande:

- Per quali attività è incoraggiato e per quali vietato?
- Quali dati si possono inserire (e quali mai: per esempio dati sanitari, dati di carte di pagamento)?
- Chi verifica i contenuti prima che escano dall'azienda?
- Quando va dichiarato l'uso dell'intelligenza artificiale a clienti o utenti?
- A chi rivolgersi per dubbi e segnalazioni?

```
Scrivi una policy aziendale di 2 pagine sull'uso di Claude per
un'azienda di 40 dipendenti nel settore assicurativo: principi,
usi consentiti, usi vietati, dati vietati, revisione umana,
formazione obbligatoria, sanzioni, referente. Linguaggio chiaro.
```

> **Nota.** L'AI Act europeo prevede che le organizzazioni che usano sistemi di intelligenza artificiale garantiscano un livello sufficiente di alfabetizzazione del personale: questo manuale può essere un punto di partenza per la formazione interna.

#### Ripasso del capitolo

**Da ricordare**

- Team per gruppi fino a 150 persone, Enterprise per esigenze di sicurezza e conformità avanzate.
- L'amministratore controlla funzioni, connettori, Skills, costi e impostazioni di Claude Code.
- Serve una policy interna con formazione.

**Mettiti alla prova**

1. Scrivi con Claude una bozza di policy sull'uso dell'intelligenza artificiale per la tua organizzazione.

## 39. Risoluzione dei problemi

**Livello:** Tutti

**In breve:** troverai le soluzioni ai problemi più comuni e le risposte alle domande più frequenti.

### 39.1 Problemi frequenti

| Problema | Cosa fare |
|---|---|
| Ho raggiunto il limite di utilizzo | Aspetta il ripristino indicato; usa un modello più leggero; apri nuove chat invece di allungare quelle vecchie; valuta un piano superiore o i crediti aggiuntivi |
| La risposta è generica | Aggiungi contesto, obiettivo, esempi e formato (cap. 5) |
| Claude ha inventato un'informazione | Chiedi la fonte; attiva la ricerca web; verifica; segnala l'errore nella conversazione |
| La conversazione è diventata lenta o confusa | Apri una nuova chat e riassumi i punti chiave, oppure usa un Progetto |
| Claude non vede il mio file | Controlla formato e dimensione; per file molto grandi carica solo le parti utili |
| Un connettore non funziona | Scollegalo e ricollegalo; controlla i permessi nel servizio; verifica che sia attivo nella conversazione |
| Una funzione non compare | Controlla il piano, l'aggiornamento dell'app e, nei piani aziendali, se l'amministratore l'ha attivata |
| Claude Code non si avvia | Esegui `claude --version` e `/doctor`; consulta la guida alla risoluzione dei problemi di installazione |

### 39.2 Quando Claude rifiuta una richiesta

Claude rifiuta le richieste che potrebbero causare danni (per esempio armi, attività illegali, contenuti che danneggiano altre persone). A volte può essere troppo prudente con una richiesta legittima: in quel caso **spiega il contesto e lo scopo** ("sono un'infermiera e devo spiegare ai pazienti..."). Se la richiesta è legittima, di solito basta questo.

### 39.3 Domande frequenti

**Claude usa le mie conversazioni per addestrarsi?**\
Dipende dalle tue impostazioni sulla privacy e dal piano: puoi controllarlo e modificarlo nelle Impostazioni. Nei piani aziendali valgono gli accordi con l'organizzazione.

**Claude è connesso a internet?**\
Sì, quando usa la ricerca web, la Ricerca approfondita, i connettori o il browser. Altrimenti usa le sue conoscenze, aggiornate a giugno o ottobre 2026, secondo il modello.

**Posso usare Claude per lavoro e vendere ciò che crea?**\
In generale sì, nel rispetto delle condizioni d'uso di Anthropic e delle leggi; resta tua la responsabilità del contenuto.

**Claude può sostituire un medico, un avvocato o un commercialista?**\
No. Può aiutarti a capire, prepararti e fare le domande giuste, ma le decisioni importanti vanno prese con un professionista.

**Quale piano mi conviene?**\
Inizia con Free. Passa a Pro se lo usi ogni giorno o vuoi Claude Code e la Ricerca approfondita; a Max o Ultra se arrivi spesso ai limiti; a Team se lo usate in più persone in azienda.

**Claude parla bene l'italiano?**\
Sì: capisce e scrive in italiano con grande naturalezza, anche in registri diversi (formale, colloquiale, tecnico).

**Claude può creare immagini o foto?**\
Non genera fotografie realistiche. Crea grafica con Claude Design, icone e illustrazioni in SVG, diagrammi e grafici; per le foto può scriverti il prompt da usare in un generatore di immagini dedicato (capitolo 35).

**Claude può montare i miei video?**\
Non monta i filmati come una persona in un programma di montaggio, ma scrive sceneggiature e sottotitoli, crea animazioni (Motion, Remotion) e automatizza tagli, conversioni e unioni con FFmpeg (capitolo 31).

**I miei dati caricati sono al sicuro?**\
Claude usa i file per rispondere a te; le regole su conservazione e addestramento dipendono dalle tue impostazioni e dal piano. Non caricare dati che non ti è permesso condividere e, in azienda, segui la policy interna (capitoli 37 e 38).

**Perché Claude a volte dà risposte diverse alla stessa domanda?**\
I modelli generano testo in modo non deterministico: ogni risposta è nuova. Per risultati più coerenti dai istruzioni precise, esempi e formato.

**Posso usare Claude senza connessione a internet?**\
No: Claude funziona sui server di Anthropic, quindi serve una connessione.

**Claude può navigare sui siti al posto mio?**\
Sì, con Claude in Chrome o con il browser integrato dell'app desktop, chiedendo conferma per le azioni importanti (capitolo 21).

**Che differenza c'è tra un Progetto e la memoria?**\
La memoria ricorda fatti su di te tra le conversazioni; un Progetto raccoglie documenti, istruzioni e chat su un tema specifico. Ogni progetto ha anche una memoria propria (capitoli 8 e 10).

**Devo saper programmare per usare Claude Code?**\
No per i progetti semplici: descrivi cosa vuoi e Claude Code lo costruisce. Conoscere le basi aiuta però a capire e controllare ciò che fa (capitolo 23).

**Quanto costa usare Claude tramite API?**\
Si paga per token: per esempio Sonnet 5.6 costa 2 $ per milione di token in ingresso e 10 $ in uscita. Una conversazione tipica costa pochi centesimi (capitolo 25).

**Cosa faccio se Claude sbaglia in modo evidente?**\
Diglielo nella conversazione indicando l'errore: di solito si corregge. Per i fatti, chiedi la fonte o attiva la ricerca web. Puoi anche segnalare la risposta con i pulsanti di valutazione.

**Claude può sostituire un dipendente?**\
È uno strumento che rende più veloci molte attività, ma richiede sempre una persona che definisca gli obiettivi, controlli i risultati e si assuma le decisioni.

#### Ripasso del capitolo

**Da ricordare**

- Per i problemi più comuni controlla limiti, contesto, file e connettori.
- Se Claude rifiuta una richiesta legittima, spiega contesto e scopo.

**Mettiti alla prova**

1. Scegli un problema che hai avuto con Claude e applica la soluzione della tabella 39.1.

