// Note del relatore, una per slide, nell'ordine della presentazione (59 slide).
// Struttura: durata, messaggio chiave, cosa dire, esempio, domanda o attività, approfondimento.
module.exports = [

// 1 Copertina
`DURATA: circa 1 minuto

MESSAGGIO CHIAVE
Questa presentazione è la versione "da raccontare" del Manuale completo di Claude: una guida pratica per chi parte da zero e per chi lo usa già per lavoro.

COSA DIRE
- Presentati e spiega da dove nasce il manuale: una guida gratuita, scritta in italiano, con un tono semplice ma tecnico.
- Il sottotitolo riassume lo scopo: usare Claude per lavorare, studiare, creare e programmare.
- Le informazioni sono aggiornate a {{MESE}} (versione {{VERSIONE}}, verificata al {{VERIFICATO}}). Claude cambia in fretta: alcuni dettagli potrebbero essere già diversi quando presenti.
- Sottolinea subito che è una guida non ufficiale: non è prodotta né approvata da Anthropic.

COME USARE QUESTA PRESENTAZIONE
- Ogni slide richiama il capitolo del manuale dove trovare esempi completi e prompt pronti.
- Per un corso breve puoi saltare le Parti VI (sviluppo) e VII (campi) e scegliere solo i campi che interessano al pubblico.

DOMANDA DI APERTURA
"Chi di voi ha già usato Claude o un altro assistente di intelligenza artificiale? Per fare cosa?" Ti aiuta a capire il livello della sala e su quali parti insistere.`,

// 2 Prima di iniziare
`DURATA: circa 1-2 minuti

MESSAGGIO CHIAVE
Prima di entrare nel merito, tre cose da sapere: chi ha scritto la guida, come si può riusare e perché va sempre verificata con le fonti ufficiali.

COSA DIRE
- Autore: Manuel De Chiara. Versione {{VERSIONE}} del manuale, informazioni verificate al {{VERIFICATO}}.
- Licenza Creative Commons BY-NC-SA 4.0: puoi copiare, distribuire e modificare il manuale e questa presentazione gratuitamente, a tre condizioni: citare l'autore, non usarli a fini commerciali, distribuire le versioni modificate con la stessa licenza.
- Marchi: Claude, Claude Code e Anthropic sono marchi di Anthropic, PBC. Gli altri nomi di prodotti sono citati solo per identificarli.
- Guida non ufficiale: indipendente, non sponsorizzata né affiliata ad Anthropic.
- Avvertenze: funzioni, piani e prezzi cambiano spesso. I prezzi sono in dollari statunitensi, tasse escluse, come li pubblica Anthropic. Fanno fede le fonti ufficiali dell'Appendice C (claude.com/pricing, support.claude.com, claude.com/changelog).
- Le risposte di Claude negli esempi sono illustrative: le tue saranno diverse, perché i modelli non danno mai due volte lo stesso testo.
- Su temi legali, fiscali, medici e finanziari Claude informa ma non sostituisce un professionista. I comandi e il codice vanno provati prima su copie dei file.

APPROFONDIMENTO
Pagina "Informazioni sull'edizione" all'inizio del manuale; Appendice C per le fonti ufficiali; Appendice G per il registro delle versioni.`,

// 3 Come è fatto il manuale
`DURATA: circa 2 minuti

MESSAGGIO CHIAVE
Il manuale va dal primo utilizzo all'uso professionale: {{PAGINE}} pagine, {{CAPITOLI}} capitoli in 8 parti, {{SCHEMI}} schemi e {{APPENDICI}} appendici.

COSA DIRE
- Le 8 parti seguono un percorso naturale: si parte dalle basi (cos'è Claude, quanto costa, come si usa), si impara a chiedere bene (prompting), si scoprono le funzioni e gli strumenti, poi le estensioni e lo sviluppo, infine i campi di applicazione e le buone pratiche.
- Le schede arancio chiaro sono le parti per tutti; quelle azzurre sono più pratiche o più tecniche (sviluppo, campi di applicazione, amministrazione).
- Ogni capitolo ha la stessa struttura: il livello (Base, Intermedio, Avanzato), un riassunto "In breve", la spiegazione, esempi, prompt pronti da copiare, riquadri "Per esperti" e un ripasso finale con "Da ricordare" e "Mettiti alla prova".
- I casi completi mostrano la richiesta e il risultato reale di Claude, così si vede la differenza tra un uso generico e un uso efficace.
- Le appendici: glossario di 47 voci, scorciatoie e comandi, risorse ufficiali, percorsi di lettura, cronologia delle novità 2026, scheda rapida da stampare, registro delle versioni.

SUGGERIMENTO
Invita il pubblico a non leggere il manuale dall'inizio alla fine: conviene seguire un percorso di lettura (slide successiva).`,

// 4 Percorsi
`DURATA: circa 2 minuti

MESSAGGIO CHIAVE
Non serve leggere tutto: scegli il percorso adatto al tuo livello e ai tuoi obiettivi.

COSA DIRE
- Neofita (circa 3 ore): capitoli 1-4 per capire cos'è Claude, i modelli, i piani e i primi passi; capitolo 5 per le basi del prompting; capitolo 7 per i prompt pronti; capitoli 8 e 10 su Progetti e memoria; capitolo 37 sull'uso responsabile. Poi un capitolo della Parte VII legato ai propri interessi e il capitolo 36 sulla propria professione.
- Intermedio (circa 6 ore): tutto il prompting (5-7), le funzioni principali (8-12), la suite (13-17), connettori, Skills, agenti e app d'ufficio (18, 20, 21, 22), e i campi più usati al lavoro: progetti, analisi, produttività, immagini, professione (26, 30, 34, 35, 36).
- Professionista e sviluppatore: modelli ed effort (2), prompting avanzato (6), MCP, Skills e agenti (19-21), Claude Code, API, Agent SDK e Managed Agents (23-25), i campi tecnici (27-31), l'amministrazione aziendale (38) e tutti i riquadri "Per esperti".

ATTIVITÀ
Chiedi al pubblico di alzare la mano per percorso: ti dice quanto tempo dedicare alle parti tecniche nel resto della presentazione.

APPROFONDIMENTO
Appendice D, Percorsi di lettura.`,

// 5 Parte I
`DURATA: circa 30 secondi

MESSAGGIO CHIAVE
La Parte I serve a tutti: è la base per capire che cosa si ha davanti, quanto costa e come si comincia.

COSA DIRE
- Quattro capitoli: che cos'è Claude e come funziona (1), i modelli e come sceglierli (2), piani, limiti e dispositivi (3), l'interfaccia e il concetto di "un solo Claude" (4).
- Alla fine di questa parte il pubblico saprà scegliere il modello giusto, capire il proprio piano e fare la prima conversazione efficace.

TRANSIZIONE
"Partiamo dalla domanda più semplice: che cos'è, esattamente, Claude?"`,

// 6 Che cos'è Claude
`DURATA: circa 3 minuti

MESSAGGIO CHIAVE
Claude è un assistente basato su modelli linguistici: è bravissimo con il linguaggio e il ragionamento, ma può sbagliare. Delega, ma controlla.

COSA DIRE
- Claude è sviluppato da Anthropic, azienda statunitense fondata nel 2021 che si occupa di ricerca e sicurezza dell'intelligenza artificiale. Il nome indica sia l'app sia la famiglia di modelli.
- Due obiettivi dichiarati: essere utile ed essere sicuro (onesto, attento a non causare danni). Nell'uso si nota: Claude tende a dire quando non è sicuro.
- Come funziona (schema): la richiesta viene divisa in token, piccoli pezzi di testo (in media un token vale circa tre quarti di una parola italiana breve). Il modello, addestrato su enormi quantità di testi, ragiona sul contesto e prevede pezzo dopo pezzo il testo più adatto. Il risultato può essere un testo, un documento, del codice, una tabella.
- Cosa sa fare: scrittura, studio, lavoro d'ufficio, analisi di PDF e dati, programmazione, app e siti, progetti, video e grafica, automazione.
- Cosa non sa fare: garantire che tutto sia vero. Le "allucinazioni" sono informazioni false scritte in modo convincente, soprattutto su date, citazioni, numeri e riferimenti di legge. Conosce i fatti fino a giugno o ottobre 2026, secondo il modello: per quelli successivi deve cercare sul web. Non genera video realistici né fotografie. Non agisce senza permesso.
- Rispetto ad altri assistenti (ChatGPT, Gemini) è apprezzato per la qualità della scrittura in italiano, il coding, il lavoro "agentico" su compiti lunghi e la grande quantità di testo che legge.

METAFORA DA USARE
"Trattate Claude come un collaboratore molto preparato e velocissimo, ma che ogni tanto si distrae."

ATTIVITÀ
Fai una domanda su un fatto recentissimo con e senza ricerca web e mostra la differenza.

APPROFONDIMENTO
Capitolo 1.`,

// 7 Modelli
`DURATA: circa 3 minuti

MESSAGGIO CHIAVE
Claude è una famiglia di quattro modelli: si sceglie la "taglia" in base alla difficoltà del compito e ai limiti del piano.

COSA DIRE
- Haiku 5.5: il più veloce ed economico, per risposte rapide e compiti semplici e ripetitivi.
- Sonnet 5.6: il miglior equilibrio tra velocità e intelligenza, per l'uso quotidiano (scrittura, analisi, programmazione).
- Opus 5.6: molto intelligente, pensato per il lavoro lungo e il coding; il punto di partenza consigliato per i lavori impegnativi.
- Fable 5.2: il più potente, per i ragionamenti molto complessi e i lavori lunghi e autonomi.
- Caratteristiche comuni: leggono testo e immagini, parlano italiano, finestra di contesto di 1 milione di token, risposte fino a 128.000 token, conoscenze fino a giugno 2026 (Fable e Haiku) o ottobre 2026 (Opus e Sonnet).
- Opus 5.6 e Sonnet 5.6 sono usciti il 21 dicembre 2026; Sonnet 5.6 è il modello predefinito del piano Free.
- Esistono modelli precedenti (Opus 5.5, Sonnet 5.5, serie 4.x) ancora usabili via API, e Claude Mythos, riservato a organizzazioni verificate per usi come la sicurezza informatica.

REGOLA PRATICA (in tre passi)
1. Parti dal modello predefinito dell'app.
2. Passa a Opus o Fable se il compito è complesso o se Claude sbaglia.
3. Usa Sonnet o Haiku per le cose semplici e per risparmiare i limiti: i modelli più potenti li consumano più in fretta.

PER IL PUBBLICO TECNICO
Identificativi API: claude-fable-5-2, claude-opus-5-6, claude-sonnet-5-6, claude-haiku-5-5. Con l'API Batch i modelli 5.5 arrivano a 300.000 token di risposta, i 5.6 a 128.000.

APPROFONDIMENTO
Capitolo 2.1-2.2.`,

// 8 Ragionamento e contesto
`DURATA: circa 3 minuti

MESSAGGIO CHIAVE
Puoi regolare quanto Claude "pensa" prima di rispondere, e devi sapere quanto testo può tenere a mente in una volta.

COSA DIRE - IL RAGIONAMENTO
- I modelli attuali usano il ragionamento adattivo: prima di rispondere analizzano il problema, valutano alternative e controllano i passaggi, decidendo da soli quanto ragionare.
- Il livello di impegno (effort) influenza questa scelta: basso per risposte rapide, medio per un equilibrio, alto per un ragionamento approfondito, molto alto (xhigh) per lavori lunghi e difficili, per esempio nella programmazione, massimo (max) solo per i problemi più difficili in assoluto. Con Opus 5.6 e Sonnet 5.6 conviene partire da medio.
- Più impegno significa più accuratezza nei compiti difficili, ma anche più tempo e più consumo dei limiti.

COSA DIRE - LA FINESTRA DI CONTESTO
- È la quantità di testo che Claude tiene a mente in una volta: istruzioni, documenti caricati, la conversazione. Un milione di token equivale a circa 555.000 parole, più romanzi interi.
- Anche se è grande, le conversazioni lunghissime diventano più lente e consumano più limiti.
- Due regole pratiche: quando cambi argomento apri una nuova chat; per lavori lunghi su più conversazioni usa un Progetto (Parte III).

PER IL PUBBLICO TECNICO
Il vecchio "ragionamento esteso" con un budget di token fisso è stato sostituito dal ragionamento adattivo, regolato dal parametro effort dell'API.

APPROFONDIMENTO
Capitolo 2.3-2.4.`,

// 9 Piani individuali
`DURATA: circa 3 minuti

MESSAGGIO CHIAVE
Si può iniziare gratis; Pro è il piano per l'uso quotidiano e per Claude Code; Max e Ultra servono a chi lo usa in modo intenso.

COSA DIRE
- Free (gratuito): chat su web, computer e telefono, ricerca web, creazione di file, esecuzione di codice, memoria, connettori, Artifacts, Skills, Sheets e Whiteboards, chat in incognito, fino a 5 progetti. Non include Claude Code né la Ricerca approfondita.
- Pro (20 dollari al mese, 17 con pagamento annuale): più utilizzo, Claude Code, Ricerca approfondita, progetti illimitati, Opus, Claude in Chrome, integrazione con Microsoft 365 e Google Workspace, attività programmate, Claude Science, Data e la condivisione delle lavagne. Include anche Claude Duet, che però non è ancora attivo in Italia.
- Max (100 dollari al mese): cinque volte l'uso di Pro, Fable incluso fino a metà del limite settimanale, 100 dollari al mese di crediti per le API, accesso anticipato alle novità.
- Ultra (200 dollari al mese): dieci volte l'uso di Pro, 200 dollari di crediti API e, per gli account verificati, nessun limite delle 5 ore.
- Prezzi di dicembre 2026, in dollari e tasse escluse: in euro l'importo varia per IVA e cambio.

CONSIGLIO DA DARE
"Iniziate con Free. Passate a Pro se lo usate ogni giorno o vi servono Claude Code e la Ricerca approfondita; a Max o Ultra solo se arrivate spesso ai limiti."

APPROFONDIMENTO
Capitolo 3.1; prezzi aggiornati su claude.com/pricing.`,

// 10 Team e limiti
`DURATA: circa 2-3 minuti

MESSAGGIO CHIAVE
Le organizzazioni hanno piani dedicati; tutti i piani hanno limiti di utilizzo che si possono far durare di più con poche abitudini.

COSA DIRE - PIANI PER ORGANIZZAZIONI
- Team: 25 dollari per utente al mese (20 con pagamento annuale), posto Premium 125 dollari (100 annuale) per chi lo usa molto. Da 2 a 150 utenti, fatturazione centralizzata, accesso unico (SSO), Skills condivise, Claude Motion, Claude Tag, ricerca nei documenti aziendali.
- Enterprise: 20 dollari per utente al mese più il consumo a tariffa API, minimo 20 utenti. Tutto Team più controlli avanzati: registri di controllo, conservazione dei dati personalizzata, opzione HIPAA per i dati sanitari, Claude Security.

COSA DIRE - LIMITI DI UTILIZZO
- Due tetti: uno ogni 5 ore e uno settimanale. Quando si raggiungono, l'app avvisa e dice quando si potrà riprendere; nei piani a pagamento si possono comprare crediti aggiuntivi.
- Consumano di più: conversazioni e documenti lunghi, modelli potenti, impegno alto, attività in background, agenti e Claude Code.
- Per farli durare: nuova chat quando si cambia argomento; Sonnet o Haiku per le cose semplici; caricare solo le parti utili dei documenti; usare i Progetti invece di ricaricare gli stessi file.

DOMANDA AL PUBBLICO
"Vi è mai capitato di arrivare al limite? In che situazione?" Di solito la risposta è una chat lunghissima: ottimo aggancio al consiglio della nuova chat.

APPROFONDIMENTO
Capitoli 3.2-3.3 e, per le aziende, capitolo 38.`,

// 11 Dove usare Claude
`DURATA: circa 2-3 minuti

MESSAGGIO CHIAVE
Claude è lo stesso ovunque: sul web, sul computer, sul telefono, nel browser, nelle app d'ufficio, nel terminale e nei tuoi programmi.

COSA DIRE
- Web: claude.ai da qualsiasi browser.
- App desktop: Windows e macOS, in beta per Linux (Ubuntu e Debian). Aggiunge funzioni come l'uso del computer e il collegamento a cartelle locali.
- App mobile: iPhone, iPad e Android, con modalità voce e widget per la schermata Home. Ritrovi le stesse conversazioni, progetti e memoria.
- Chrome: estensione Claude in Chrome (capitolo 21).
- App d'ufficio: Excel, Word, PowerPoint, Outlook e Google Workspace (capitolo 22).
- Terminale ed editor di codice: Claude Code (capitoli 23-24).
- I tuoi programmi: tramite le API (capitolo 25).

ITALIA E UNIONE EUROPEA
- Claude è disponibile in italiano, interfaccia compresa.
- Prezzi in dollari, tasse escluse: l'addebito in euro varia per IVA e cambio.
- Claude Duet a dicembre 2026 non è attivo per i piani fatturati nello Spazio economico europeo, nel Regno Unito e in Svizzera: conta il paese di fatturazione, non dove ti trovi.
- Claude Motion è riservato a Team ed Enterprise ovunque.
- Memoria attiva per impostazione predefinita nei piani Free, Pro e Max.
- GDPR e AI Act valgono anche per chi usa Claude, soprattutto al lavoro.

CONSIGLIO
Prima di contare su una novità appena annunciata, verificare sul centro assistenza se è disponibile nel proprio paese: spesso arriva prima negli Stati Uniti.

APPROFONDIMENTO
Capitolo 3.4-3.6.`,

// 12 Interfaccia
`DURATA: circa 2 minuti

MESSAGGIO CHIAVE
L'interfaccia ha quattro zone: barra laterale, casella di testo, conversazione e pannello delle creazioni. Lo schema è indicativo, perché l'aspetto reale cambia spesso.

COSA DIRE
- Barra laterale: nuova chat, cronologia, Progetti, Artifacts e altre creazioni, Impostazioni.
- Casella di testo: si scrive come a una persona, in italiano. Accanto: il pulsante per allegare file (graffetta o "+"), gli strumenti (ricerca web, Ricerca approfondita, connettori, stile di risposta), il selettore del modello e il pulsante della voce.
- Pannello delle creazioni: accanto alla conversazione compaiono Artifacts, documenti, presentazioni e progetti grafici.
- Impostazioni: profilo, preferenze, memoria, privacy, connettori, Skills, fatturazione.

LA PRIMA CONVERSAZIONE (da mostrare dal vivo)
"Aiutami a organizzare una cena per 8 persone sabato sera, con un budget di 100 euro." Poi continuare: "Togli il pesce, un ospite è allergico", "Fammi la lista della spesa in tabella". Il messaggio: la conversazione serve a migliorare il risultato.

FILE E PERSONALIZZAZIONE
- Claude legge PDF, Word, Excel e CSV, presentazioni, immagini e scansioni, file di codice.
- Nelle Impostazioni si possono scrivere le preferenze personali ("Rispondi sempre in modo sintetico, con esempi pratici") e scegliere uno stile di risposta.
- Modalità voce su tutti i piani: a mani libere o "premi per parlare"; la lingua parlata si imposta a parte.

APPROFONDIMENTO
Capitolo 4.1-4.5 e 4.9 (app mobile e voce).`,

// 13 Un solo Claude
`DURATA: circa 2-3 minuti

MESSAGGIO CHIAVE
Dal 16 settembre 2026 chat e lavoro in autonomia sono diventati "un solo Claude": non devi scegliere lo strumento, chiedi il risultato.

COSA DIRE
- Prima esistevano modalità separate: la chat e Cowork per i lavori lunghi. Ora sono un unico ambiente.
- La stessa richiesta, scritta o detta, dal computer o dal telefono, può diventare:
  - una risposta (spiegazioni, consigli, idee);
  - una creazione (documento, presentazione, progetto grafico, app, foglio di calcolo);
  - un lavoro in background, che continua anche a computer chiuso e si controlla dal telefono;
  - un'attività programmata, ripetuta ogni giorno, settimana o mese.
- Claude chiede conferma prima di agire, salvo che tu gli dia più autonomia.
- Tutto ciò che crea sta su un unico link condivisibile.

ESEMPIO DA RACCONTARE
"Ogni lunedì alle 9 preparami un riepilogo delle email importanti della settimana precedente e mettilo in un documento." Con i connettori giusti, Claude crea un'attività programmata e la esegue ogni settimana.

ORGANIZZARE LE CONVERSAZIONI
Rinominare le chat importanti, spostarle in un Progetto, usare la ricerca nella barra laterale, aprire una nuova chat per ogni argomento.

ATTIVITÀ
Esercizio del capitolo: impostare le proprie preferenze personali e chiedere il riassunto in 5 punti di un proprio documento.

APPROFONDIMENTO
Capitolo 4.6-4.7.`,

// 14 Parte II
`DURATA: circa 30 secondi

MESSAGGIO CHIAVE
Il prompting è la competenza che migliora tutto il resto: chi chiede bene ottiene risultati migliori con qualsiasi strumento di Claude.

COSA DIRE
- Tre capitoli: le basi (5), le tecniche avanzate usate dai professionisti (6) e una libreria di prompt pronti da copiare (7).
- Non serve un linguaggio speciale: serve chiarezza, come quando si dà un incarico a un collaboratore nuovo.

TRANSIZIONE
"Claude non legge nel pensiero: lavora con quello che gli diamo. Vediamo cosa dargli."`,

// 15 Quattro pilastri
`DURATA: circa 3-4 minuti

MESSAGGIO CHIAVE
Un buon prompt risponde a quattro domande: obiettivo, contesto, istruzioni e formato.

COSA DIRE
- Un prompt è semplicemente la richiesta che scrivi: una parola, una domanda o pagine di istruzioni con documenti allegati.
- Paragone utile: è come dare un incarico a un collaboratore bravissimo che però non conosce te, la tua azienda né il tuo obiettivo.
- I quattro pilastri, con l'esempio della scheda rapida:
  1. Obiettivo: cosa voglio ottenere? "Convincere il capo ad approvare due giorni di smart working."
  2. Contesto: cosa deve sapere Claude? "Ufficio contabile di 12 persone, capo attento ai risultati e ai costi."
  3. Istruzioni: cosa deve fare e con quali vincoli? "Email di massimo 200 parole, tono rispettoso ma deciso, 3 argomenti concreti."
  4. Formato: come voglio la risposta? "Oggetto e testo, poi due varianti dell'apertura."

ERRORI COMUNI DEI PRINCIPIANTI
Essere troppo vaghi; dare per scontato il contesto; chiedere tutto in un colpo solo; accettare la prima risposta; non dire il formato; non chiedere a Claude di fare domande.

I TRE TRUCCHI IN BASSO
- "Fammi tutte le domande che ti servono prima di rispondere": migliora moltissimo il risultato quando non sai bene cosa ti serve.
- La prima risposta è una bozza: chiedi modifiche precise.
- Un esempio dello stile che vuoi vale più di dieci aggettivi.

APPROFONDIMENTO
Capitolo 5.1-5.5.`,

// 16 Debole vs efficace
`DURATA: circa 3 minuti

MESSAGGIO CHIAVE
Lo stesso compito con due prompt diversi dà due risultati diversi: il contesto e i vincoli fanno la differenza.

COSA DIRE
- A sinistra il prompt debole: "Scrivi un post su LinkedIn sul mio nuovo lavoro". Il risultato è corretto ma generico: potrebbe essere di chiunque.
- A destra il prompt efficace: dice chi sei e da dove vieni (contesto), cosa deve contenere il post (istruzioni), i vincoli (120 parole, 2 emoji) e il formato (due versioni, formale e personale). Il risultato è subito usabile.
- Leggi ad alta voce il prompt efficace e fai notare i quattro pilastri al suo interno.

UN SECONDO CASO DA RACCONTARE (capitolo 5.6)
Marta gestisce un B&B a Matera e deve rispondere a una recensione negativa. Con "Rispondi a questa recensione" ottiene una risposta di cortesia generica ("Prenderemo in considerazione i suoi suggerimenti..."). Con i quattro pilastri (nome e tipo di struttura, obiettivo di mostrare ai futuri ospiti che ascolta i clienti, cosa è cambiato: colazione con prodotti di un forno locale e numero WhatsApp attivo fino a mezzanotte, tono caldo senza scuse esagerate, massimo 90 parole, firma) ottiene una risposta specifica e credibile, utile anche ai futuri ospiti. Ha speso meno di un minuto in più per scrivere il prompt.

ATTIVITÀ
Chiedi al pubblico di riscrivere un proprio prompt recente con i quattro pilastri e confrontare i risultati.

APPROFONDIMENTO
Capitolo 5.3 (tre esempi: scrittura, studio, lavoro) e 5.6.`,

// 17 Tecniche avanzate
`DURATA: circa 4 minuti

MESSAGGIO CHIAVE
Sei tecniche usate dai professionisti rendono le risposte più precise e affidabili nei compiti complessi.

COSA DIRE
1. Assegna un ruolo: "Sei un revisore esperto di contratti di affitto" orienta tono, lessico e profondità. Attenzione: un ruolo non trasforma Claude in un professionista abilitato.
2. Dai esempi (few-shot): uno o più esempi del risultato desiderato sono il modo più rapido per ottenere lo stile giusto.
3. Struttura con i tag: nei prompt lunghi separa le parti con titoli o tag tra parentesi angolari, come <contesto>, <documento>, <vincoli>. Claude capisce meglio cosa è istruzione e cosa è materiale.
4. Passo per passo: per logica, calcoli e decisioni chiedi di mostrare i passaggi. I modelli ragionano già da soli, ma vedere i passaggi ti permette di controllarli.
5. Itera: non "fallo meglio", ma "accorcia il secondo paragrafo e rendi la chiusura più decisa". Indica cosa ti piace, chiedi alternative, chiedi una revisione critica.
6. Fatti aiutare: "Riscrivi questo prompt perché sia più efficace" o "Scrivi il prompt migliore per ottenere...".

PER IL PUBBLICO TECNICO
Nei prompt di sistema delle applicazioni valgono gli stessi principi: istruzioni chiare, la motivazione delle regole ("non usare elenchi perché il testo sarà letto ad alta voce"), esempi racchiusi in tag, output strutturato.

ATTIVITÀ
Scrivere un prompt con un ruolo, due esempi e i tag <contesto> e <vincoli>.

APPROFONDIMENTO
Capitolo 6.`,

// 18 Concatenare
`DURATA: circa 2 minuti

MESSAGGIO CHIAVE
I lavori complessi riescono meglio se divisi in fasi: ogni risposta diventa il punto di partenza del passo successivo.

COSA DIRE
- Esempio dal manuale, una guida per i nuovi dipendenti:
  1. Struttura: "Aiutami a definire l'indice della guida."
  2. Bozza: "Ora scrivi il capitolo 1, seguendo questo indice."
  3. Critica: "Rileggi il capitolo 1 come se fossi un nuovo assunto e dimmi cosa non è chiaro."
  4. Correzione: "Correggi i punti che hai trovato."
- Vantaggio: a ogni passaggio controlli tu, ed è molto più facile correggere una tappa che rifare tutto da capo.
- Il passo 3 è il più sottovalutato: chiedere a Claude di rileggere "con gli occhi del destinatario" fa emergere i punti deboli.

COLLEGAMENTO
Lo stesso schema torna in tutta la presentazione: prima la struttura, poi il testo, poi la revisione (Docs, Slides, Motion, Claude Code con il plan mode).

APPROFONDIMENTO
Capitolo 6.5-6.6.`,

// 19 Modello universale
`DURATA: circa 2-3 minuti

MESSAGGIO CHIAVE
Un solo modello da adattare copre la maggior parte delle richieste: ruolo, contesto, obiettivo, compito, vincoli, formato.

COSA DIRE
- Il riquadro scuro è il "modello completo" del capitolo 7: si copia e si sostituiscono le parti tra parentesi quadre con i propri dati.
- I trucchi che funzionano sempre: "Fammi prima le domande che ti servono"; "Ragiona passo per passo"; "Dammi 3 alternative"; "Quali parti della risposta sono meno sicure?"; mostrare un esempio dello stile voluto.
- La libreria del capitolo 7 è divisa in cinque aree:
  - Scrittura e revisione: correggere un testo, cambiare tono, accorciare, email difficili.
  - Studio: spiegazione a livelli, tutor interattivo, mappa concettuale.
  - Lavoro: verbale di riunione, pianificare la settimana, preparare una trattativa.
  - Creatività: brainstorming, storie su misura.
  - Vita quotidiana: viaggi, ricette con quello che hai in frigo.
- C'è anche il "revisore critico", un prompt che chiede a Claude di trovare i punti deboli di un testo.
- I capitoli della Parte VII hanno librerie specifiche per ogni campo.

ATTIVITÀ
Creare la propria raccolta di 5 prompt preferiti e salvarla in un Progetto, così è sempre a portata di mano.

APPROFONDIMENTO
Capitolo 7 e Appendice F (scheda rapida).`,

// 20 Parte III
`DURATA: circa 30 secondi

MESSAGGIO CHIAVE
Gli strumenti di tutti i giorni: dove organizzare il lavoro, come creare contenuti interattivi, come Claude ricorda, cerca e produce file.

COSA DIRE
- Cinque capitoli: Progetti (8), Artifacts (9), Memoria (10), Ricerca web e Ricerca approfondita (11), Creare e lavorare con i file (12).
- Quasi tutto è disponibile anche nel piano Free; la Ricerca approfondita richiede Pro.

TRANSIZIONE
"Iniziamo da come tenere in ordine un lavoro che dura settimane."`,

// 21 Projects
`DURATA: circa 3 minuti

MESSAGGIO CHIAVE
Un Progetto è uno spazio di lavoro dedicato a un tema: conversazioni, documenti, istruzioni e memoria tutti insieme, senza ricaricare nulla.

COSA DIRE
- Lo schema mostra il progetto "Tesi di laurea" con i suoi quattro elementi: istruzioni (regole che Claude segue sempre), conoscenza (documenti e file consultati in ogni chat), conversazioni e memoria propria.
- Quando usarlo: un cliente, un corso, un libro, la ristrutturazione di casa, un'attività che dura settimane.
- Come si crea: barra laterale, Progetti, Nuovo progetto; nome e descrizione; carica la conoscenza (anche da Google Drive); scrivi le istruzioni; inizia una chat.
- Istruzioni efficaci: chi sei, a cosa serve il progetto, tono, formato, cosa evitare.
- Organizzare i lavori lunghi: una conversazione per sotto-attività; salvare nella conoscenza i risultati importanti; aggiornare le istruzioni quando cambiano le regole.
- Free: fino a 5 progetti; piani a pagamento: illimitati. Nei piani Team ed Enterprise i progetti si condividono con i colleghi (basi di conoscenza, manuali interni, assistenza clienti).

PER IL PUBBLICO TECNICO
Quando la conoscenza supera la finestra di contesto, Claude cerca automaticamente nei documenti e recupera solo le parti pertinenti: per questo conviene caricare documenti con titoli chiari.

APPROFONDIMENTO
Capitolo 8.`,

// 22 Artifacts
`DURATA: circa 3 minuti

MESSAGGIO CHIAVE
Gli Artifacts sono contenuti autonomi che Claude crea accanto alla chat: pagine, app, grafici, documenti, animazioni. Si usano subito e si condividono con un link.

COSA DIRE
- Il flusso (schema): chiedi ("Crea un'app per le spese mensili con categorie e grafico a torta"); l'artifact compare accanto alla chat già funzionante; chiedi modifiche a parole ("Aggiungi la categoria Animali, colori più chiari") e le versioni precedenti restano salvate; condividi.
- Possono essere vere applicazioni:
  - con l'intelligenza artificiale dentro (un correttore di temi, un generatore di quiz);
  - con dati salvati tra una visita e l'altra (lista di cose da fare, diario);
  - collegate ai connettori di chi le apre (per esempio i suoi eventi del calendario), sempre con il suo permesso.
- Condivisione: privato finché non decidi; con persone specifiche, con l'organizzazione o con un link pubblico. Nei piani Team ed Enterprise si può dare il ruolo di editor.
- Alcuni artifacts si installano come app sul computer o diventano un widget sul telefono (beta per Pro, Max e Ultra).

ESEMPI DA PROPORRE
Lista della spesa che ricorda gli articoli, tracker di abitudini, quiz di studio corretto dall'IA, calcolatore di mutuo o di preventivi, mini-gioco.

ATTIVITÀ
Creare un'app per un bisogno quotidiano e migliorarla con 3 modifiche.

APPROFONDIMENTO
Capitolo 9.`,

// 23 Memoria
`DURATA: circa 2-3 minuti

MESSAGGIO CHIAVE
Con la memoria Claude ricorda chi sei e come lavori tra una conversazione e l'altra. Resta sempre sotto il tuo controllo.

COSA DIRE
- Senza memoria ogni chat parte da zero; con la memoria Claude ricorda il tuo lavoro, i progetti in corso, le preferenze.
- Da agosto 2026 è attiva per impostazione predefinita nei piani Free, Pro e Max; nei piani Team ed Enterprise resta spenta finché l'utente non la attiva.
- È separata per progetto: ciò che impara in un progetto resta lì. Utile per non mescolare lavoro e vita privata.
- Si gestisce nelle Impostazioni (vedere, modificare, cancellare singoli ricordi) o direttamente in chat: "Ricordati che preferisco risposte brevi", "Dimentica le informazioni sul mio vecchio lavoro".
- Chat in incognito: non viene salvata e non usa né aggiorna la memoria. Per le domande delicate.
- Nei piani aziendali la memoria è personale: le informazioni da condividere vanno nelle istruzioni e nei file del progetto comune.

CASO DA RACCONTARE (capitolo 10.7)
Sara, insegnante di matematica, lunedì chiede una verifica sulle frazioni e spiega che ha due classi seconde, un alunno con DSA e che preferisce esercizi di vita quotidiana. Giovedì, in una chat nuova, chiede una verifica sulle percentuali: Claude la prepara già per le seconde, con contesti quotidiani e la versione con misure dispensative. Non ha dovuto ripetere nulla. Attenzione: mai nomi o dati sanitari degli studenti.

ATTIVITÀ
Chiedere a Claude "Cosa ricordi di me?" e correggere ciò che non è più vero.

APPROFONDIMENTO
Capitolo 10.`,

// 24 Ricerca
`DURATA: circa 3 minuti

MESSAGGIO CHIAVE
La ricerca web porta informazioni aggiornate con le fonti; la Ricerca approfondita produce report completi con citazioni. In entrambi i casi le fonti vanno verificate.

COSA DIRE - RICERCA WEB
- Le conoscenze di Claude arrivano a giugno o ottobre 2026, secondo il modello: per notizie, prezzi, orari, leggi recenti serve la ricerca web. È disponibile in tutti i piani, compreso il Free. Claude decide da solo quando cercare, ma si può chiedere esplicitamente.

COSA DIRE - RICERCA APPROFONDITA
- Dal piano Pro. Fa molte ricerche in sequenza, legge decine di fonti e scrive un report strutturato con citazioni. Richiede diversi minuti.
- Si attiva con il pulsante "+" in basso a sinistra, voce Ricerca. Usa un modello Opus qualunque sia quello scelto in chat. Con i connettori attivi include anche email, calendario e documenti (solo dal computer).
- Consuma i limiti più in fretta: vale la pena preparare bene la richiesta.

UNA BUONA RICHIESTA DI RICERCA
1. La domanda precisa: non "il mercato del caffè", ma "conviene aprire una torrefazione artigianale a Torino nel 2027?".
2. Il perimetro: area, periodo, tipo di fonti.
3. Il formato del report: sezioni, tabelle, lunghezza.
4. Cosa farai con il risultato.

CASO (capitolo 11.7)
Il report sulla torrefazione: sintesi, mercato, concorrenza a Torino, prezzo del caffè verde, costi di avvio, rischi, pro e contro, domande per il commercialista, fonti numerate. Dopo: aprire le fonti dei numeri chiave e chiedere "Quali dati sono meno solidi o più vecchi?".

APPROFONDIMENTO
Capitolo 11.`,

// 25 File veri
`DURATA: circa 2 minuti

MESSAGGIO CHIAVE
Claude crea e modifica file veri (Word, Excel, PowerPoint, PDF) che si aprono con i soliti programmi. Anche nel piano Free.

COSA DIRE
- Formati: documenti Word e PDF, fogli Excel con formule e grafici, presentazioni PowerPoint, file di testo, CSV, Markdown, codice. Per crearli Claude usa un ambiente in cui esegue codice.
- Si possono anche modificare file esistenti: "In questo Excel aggiungi una colonna con l'IVA al 22% e un totale in fondo", "Correggi questo Word e aggiungi un indice".
- La scelta tra file e prodotti di Claude:
  - un file tradizionale quando devi consegnarlo o lavorarci nei programmi Microsoft;
  - un prodotto di Claude (Docs, Slides, Sheets, Data) quando continuerai a lavorarci con Claude: resta modificabile, si condivide con un link e si esporta quando serve.

ESEMPIO DA MOSTRARE
Il prompt del riquadro: un budget mensile di casa in Excel con entrate, spese fisse e variabili, formule per totali e risparmio, grafico a torta delle spese. È anche l'esercizio di fine capitolo.

APPROFONDIMENTO
Capitolo 12; per i prodotti di Claude, Parte IV.`,

// 26 Parte IV
`DURATA: circa 30 secondi

MESSAGGIO CHIAVE
Nel 2026 Claude è diventato una suite: documenti, presentazioni, grafica, dati, fogli di calcolo, lavagne e animazioni, tutti creati e modificati dentro la conversazione.

COSA DIRE
- Cinque capitoli: Docs (13), Slides (14), Design (15), Data, Sheets e Whiteboards (16), Motion (17).
- Docs e Slides sono ancora in beta: funzionano, ma possono cambiare. Nei piani Enterprise è l'amministratore a decidere quando attivarli.

TRANSIZIONE
"Vediamo prima la mappa: quale prodotto usare per cosa, e con quale piano."`,

// 27 Suite
`DURATA: circa 2 minuti

MESSAGGIO CHIAVE
Ogni prodotto della suite ha un compito preciso; il colore dello schema dice con quale piano è disponibile.

COSA DIRE
- Arancio chiaro, tutti i piani compreso Free: Docs (documenti da scrivere, commentare, esportare; beta), Slides (presentazioni da modificare, presentare, scaricare; beta), Design (interfacce, prototipi, grafiche per il marketing), Sheets (fogli di calcolo) e Whiteboards (lavagne di brainstorming; con Free non si condividono).
- Azzurro, da Pro in su: Data (dashboard e storie dei dati).
- Arancio pieno, solo Team ed Enterprise: Motion (animazioni e video esplicativi da codice, esportazione in MP4).
- Sheets, Whiteboards e Motion sono usciti dalla beta il 17 dicembre 2026.
- Tutti funzionano dentro la conversazione: chiedi, Claude crea, tu modifichi a parole o a mano, poi condividi o esporti.

DOMANDA AL PUBBLICO
"Quale di questi strumenti vi farebbe risparmiare più tempo questa settimana?" Aiuta a scegliere su quale insistere.

APPROFONDIMENTO
Introduzione alla Parte IV e Appendice F.`,

// 28 Docs e Slides
`DURATA: circa 3-4 minuti

MESSAGGIO CHIAVE
Docs e Slides si costruiscono come con un collaboratore: prima la struttura, poi il contenuto, poi la revisione mirata.

COSA DIRE - CLAUDE DOCS
- Documenti "vivi": restano modificabili con Claude, si condividono con un link, si commentano, si esportano in Word, PDF, Markdown o Google Docs.
- Quattro fasi: chiedi solo l'indice; scrivi una sezione alla volta; fai revisioni precise ("trasforma le regole in una tabella Chi/Cosa/Quando"); rileggi con gli occhi del destinatario.
- Collaborazione: commenti a cui Claude può rispondere, schede (tab) per dividere un documento lungo, grafici collegati ai dati.
- Caso 13.6: policy sul lavoro da remoto per uno studio di 12 commercialisti (2 giorni a settimana, reperibilità 9-13 e 14-17, VPN obbligatoria), con modulo di richiesta e domande frequenti in schede separate.
- Limite: per impaginazioni grafiche complesse è meglio Claude Design.

COSA DIRE - CLAUDE SLIDES
- Il brief: pubblico, obiettivo, durata, materiale di partenza, stile.
- Dal documento alla presentazione: prima la scaletta con un messaggio per slide; se leggendo solo i titoli si capisce il discorso, la scaletta funziona.
- Regole di una buona slide: un messaggio per slide scritto nel titolo, poche parole, un grafico dice una cosa sola, numeri arrotondati, chiusura con la prossima azione.
- Si presenta da Claude o si scarica in PowerPoint (modificabile) e PDF. Per modelli aziendali rigidi, meglio Claude per PowerPoint.
- Caso 14.6: formazione per i nuovi assunti di un'azienda di logistica, 10 slide con note del relatore.

APPROFONDIMENTO
Capitoli 13 e 14.`,

// 29 Design, Data, Sheets, Whiteboards
`DURATA: circa 3-4 minuti

MESSAGGIO CHIAVE
Design per la grafica e le interfacce, Data per le dashboard, Sheets per i fogli di calcolo, Whiteboards per le idee del team.

COSA DIRE - CLAUDE DESIGN (tutti i piani, integrato in Claude da dicembre 2026)
- Crea progetti di interfaccia, prototipi cliccabili, landing page, grafiche social, volantini, one-pager.
- Il punto di forza è il sistema di design: Claude legge logo, sito e grafiche e ricava colori, caratteri e componenti del marchio; da lì ogni progetto rispetta l'identità visiva.
- Esporta in Canva, PDF, PowerPoint, HTML o passa a Claude Code con un pacchetto di consegna.
- Caso 15.6: la campagna di una palestra con landing page, 3 post Instagram, una storia e un volantino A5.

COSA DIRE - CLAUDE DATA (da Pro)
- Dashboard e storie dei dati da file o fonti collegate; su Team ed Enterprise query certificate e condivisione dal vivo (fuori dalla beta dal 17 dicembre 2026); definizioni certificate delle metriche ("cliente attivo = ha comprato negli ultimi 90 giorni"); aggiornamento automatico.
- Prima di tutto far descrivere i dati: una dashboard su dati sporchi è bella ma sbagliata.
- Caso 16.5: negozio online di prodotti tipici. Storia dei dati: dicembre vale il 31% del fatturato, 5 prodotti valgono il 58%, i clienti del Nord riacquistano di più.

COSA DIRE - SHEETS E WHITEBOARDS (tutti i piani, compreso Free)
- Sheets: puoi chiedere "perché" a ogni formula e fartela spiegare. Budget, ammortamenti, turni, inventari.
- Whiteboards: tre momenti di una riunione, divergere, raggruppare, convergere in un piano con responsabili e scadenze.

APPROFONDIMENTO
Capitoli 15 e 16.`,

// 30 Motion
`DURATA: circa 3 minuti

MESSAGGIO CHIAVE
Claude Motion crea animazioni scrivendo codice: anima testi, grafici e immagini, ma non genera filmati realistici. È solo per Team ed Enterprise.

COSA DIRE
- Usi tipici: video esplicativi, dati e grafici animati, presentazioni di prodotto, titoli, sigle, infografiche in movimento.
- Il flusso (schema): descrivi contenuto, durata, stile e formato; Claude crea l'animazione come artifact e la modifichi a parole; esporti in MP4 o la invii a programmi come Adobe, Descript, HeyGen, Higgsfield, invideo, Luma AI, Runway.
- Attenzione: nel programma di montaggio l'MP4 è una clip unica; testi e forme si cambiano solo in Claude.
- In beta da ottobre 2026, definitivo dal 17 dicembre 2026, solo Team ed Enterprise, senza costi aggiuntivi oltre ai limiti del piano. Con gli altri piani: Remotion con Claude Code (capitolo 31).

IL SEGRETO: LO STORYBOARD PER SCENE
- Una tabella con scena, durata, cosa si vede e testo. Approvala prima di creare l'animazione: modificare una tabella è più veloce che rifare un video.
- Indica formato (16:9 YouTube, 9:16 storie e reel, 1:1 post), durata, colori, ritmo e se ci sarà una voce fuori campo.
- Caso 17.6: 30 secondi per un'app di prenotazione per parrucchieri, 5 scene, circa 70 parole di voce fuori campo.

CONSIGLI
Dare i dati esatti per i grafici; chiedere le varianti di formato in Claude invece di ritagliare il video; musica e immagini proprie o con licenza.

APPROFONDIMENTO
Capitolo 17.`,

// 31 Parte V
`DURATA: circa 30 secondi

MESSAGGIO CHIAVE
Qui Claude esce dalla chat: si collega ai tuoi strumenti, impara le tue procedure e lavora in autonomia.

COSA DIRE
- Cinque capitoli: connettori (18), MCP, lo standard su cui si basano (19), Skills e plugin (20), agenti (21), Claude nelle app d'ufficio (22).
- Il filo conduttore è il controllo: più autonomia si dà a Claude, più conta dare solo i permessi necessari.

TRANSIZIONE
"Iniziamo dal modo più semplice per collegare Claude alla posta, al calendario e ai documenti."`,

// 32 Connettori
`DURATA: circa 3 minuti

MESSAGGIO CHIAVE
I connettori collegano Claude ai servizi che usi: può leggere informazioni e compiere azioni, sempre con il tuo permesso.

COSA DIRE
- Leggere: email, eventi del calendario, file di Drive, pagine di Notion. Agire: creare un evento, preparare una bozza, aggiornare un'attività.
- Esempi (schema): Gmail e Outlook, Google Calendar, Drive, OneDrive e SharePoint, Slack, Notion, Asana, Jira, GitHub e GitLab, Figma, Canva, HeyGen. L'elenco aggiornato è nella directory di Claude.
- Disponibili anche nel piano Free. Si attivano dalle Impostazioni: scegli il servizio, Collega, autorizza. In ogni chat si accendono o spengono dal menu degli strumenti.

CONFIGURARE I CONNETTORI GOOGLE (18.6)
Collega solo quelli che userai; controlla di usare l'account giusto (personale o di lavoro); prova con una richiesta di sola lettura ("Quali appuntamenti ho domani?"); nei piani aziendali l'amministratore potrebbe dover approvare l'app nella console di Google Workspace.

SICUREZZA
- Claude vede solo ciò che il servizio gli permette con il tuo account; chiede conferma per inviare, cancellare, pagare; puoi scollegare quando vuoi.
- Email e pagine di terzi possono contenere istruzioni nascoste: Claude le tratta come informazioni, ma è buona pratica controllare le azioni proposte.
- Nelle richieste che toccano molti dati, chiedi prima una tabella da approvare e solo dopo le azioni.

APPROFONDIMENTO
Capitolo 18 (tre flussi completi: preparare una riunione, seguire le scadenze, riordinare i file).`,

// 33 MCP
`DURATA: circa 3 minuti (più spazio con un pubblico tecnico)

MESSAGGIO CHIAVE
MCP è lo standard aperto che fa da "presa universale" tra l'intelligenza artificiale e qualsiasi strumento. I connettori di Claude sono server MCP già pronti.

COSA DIRE
- MCP (Model Context Protocol) è stato creato da Anthropic ed è oggi adottato da tutto il settore. Chi sviluppa un servizio scrive un server MCP una volta e funziona con tutte le app compatibili.
- Schema: Claude (app), Claude Code e altre app parlano lo stesso "linguaggio" con server remoti (servizi online), server locali (file, programmi e database sul tuo computer) e server tuoi (sistemi interni dell'azienda).
- Server remoti: si aggiungono come connettori personalizzati (Impostazioni, Aggiungi connettore personalizzato, nome e indirizzo, autorizza).
- Server locali: si usano con l'app desktop e con Claude Code (comandi claude mcp add e claude mcp login).
- Sicurezza: installa solo server di fonti affidabili, perché un server può leggere i dati a cui gli dai accesso.

PER IL PUBBLICO TECNICO
- Un server espone strumenti (azioni), risorse (dati) e prompt (modelli).
- Il capitolo 19.4 costruisce passo passo un server in Python per il magazzino di un negozio (cercare un prodotto, elencare quelli sotto scorta, regole di riordino), lo prova con l'MCP Inspector e lo collega a Claude Code.
- Buone pratiche: pochi strumenti ben descritti; azioni di lettura separate da quelle che modificano; risultati compatti; messaggi d'errore utili; niente password nel codice.

APPROFONDIMENTO
Capitolo 19.`,

// 34 Skills
`DURATA: circa 3 minuti

MESSAGGIO CHIAVE
Una Skill insegna a Claude a svolgere un tipo di lavoro sempre nello stesso modo; Claude la usa da solo quando serve.

COSA DIRE
- Esempi: preventivi con il tuo logo e le tue condizioni, revisione degli articoli secondo la guida di stile, report mensile con la stessa struttura.
- Anthropic fornisce Skills integrate per Excel, Word, PowerPoint e PDF. Sono disponibili in tutti i piani, anche in Claude Code e nelle API.
- Il modo più semplice per crearne una è chiederlo a Claude: "Crea una Skill per il report che preparo ogni lunedì".
- Anatomia (riquadro): una cartella con il file SKILL.md, obbligatorio, e cartelle facoltative per script, documenti di riferimento e modelli. Il file inizia con nome e descrizione.
- La descrizione è la parte più importante: deve dire cosa fa la Skill e quando usarla, con le parole che l'utente userebbe davvero.
- Caricamento progressivo: Claude legge all'inizio solo nome e descrizione di ogni Skill; il SKILL.md completo solo quando la richiesta corrisponde; i file di supporto solo se servono. Per questo si possono installare molte Skills senza appesantirlo.
- Provare una Skill: 5-10 richieste realistiche, comprese alcune che non devono attivarla. Se non si attiva, migliora la descrizione; se sbaglia, migliora le istruzioni.
- Plugin: pacchetti di Skills, connettori e comandi; nei piani Team ed Enterprise si condividono con l'organizzazione. Installare solo da fonti affidabili.

APPROFONDIMENTO
Capitolo 20.`,

// 35 Agenti
`DURATA: circa 3-4 minuti

MESSAGGIO CHIAVE
Un agente non si limita a rispondere: pianifica, agisce, verifica e corregge finché il lavoro è finito. Più autonomia significa più attenzione ai permessi.

COSA DIRE
- Il ciclo (schema): obiettivo, pianifica, agisce con gli strumenti (connettori, browser, codice), verifica, e se qualcosa non va corregge e ripete. Prima di inviare, pagare, firmare o cancellare, chiede la tua approvazione.
- Attività in background e programmate: lavori lunghi che continuano a computer chiuso, e lavori ricorrenti (per esempio un riepilogo settimanale).
- Claude in Chrome: un pannello nel browser che legge la pagina, clicca, naviga e compila moduli con gli accessi che hai già. Controllo automatico di coerenza, protezione dalle istruzioni nascoste nelle pagine, possibilità di approvare ogni azione a mano. Solo Google Chrome.
- Uso del computer (app desktop, Pro, Max e Ultra su macOS e Windows): Claude guarda lo schermo, muove il mouse, scrive. Chiede il permesso per ogni app; browser e app di trading solo in visione; niente password né numeri di carta. Non è un ambiente isolato: non usarlo con app di banca, sanità o pubblica amministrazione.
- Claude Duet: agente proattivo che controlla i servizi collegati e propone azioni. Uscito dall'anteprima il 10 dicembre 2026 in oltre 150 paesi, ma non ancora per i piani fatturati in UE, Regno Unito e Svizzera.

REGOLE DI SICUREZZA DA RIPETERE
Solo i permessi necessari; nessun sito bancario aperto mentre lavora un agente; controllare le azioni importanti; interrompere l'agente se fa qualcosa di inatteso.

APPROFONDIMENTO
Capitolo 21.`,

// 36 App d'ufficio
`DURATA: circa 2-3 minuti

MESSAGGIO CHIAVE
Non serve cambiare programma: Claude lavora dentro Excel, Word, PowerPoint, Outlook, Google Workspace e Slack.

COSA DIRE
- Claude per Microsoft 365 (dal piano Pro), in un pannello laterale:
  - Excel: modelli, formule, analisi, grafici, ricerca degli errori;
  - Word: scrive, rivede, riassume, confronta versioni;
  - PowerPoint: crea e riorganizza slide rispettando il modello aziendale;
  - Outlook: riassume conversazioni lunghe e prepara risposte.
- Google Workspace (dal piano Pro): Gmail, Calendar, Drive, Docs dalla conversazione.
- Claude Tag (beta, Team ed Enterprise): nei canali Slack chiunque scrive @Claude e gli assegna un compito; Claude divide la richiesta in fasi e risponde nel thread.

CASI PRATICI (capitolo 22.4)
Controllare un modello Excel prima di inviarlo; costruirne uno da zero; rivedere un testo lungo in Word con le revisioni; rispettare il modello aziendale in PowerPoint; gestire una conversazione lunga in Outlook.

CONSIGLIO CHIAVE
Nelle app d'ufficio chiedere a Claude di proporre prima di modificare ("elenca e poi aspetta"): in un modello Excel complesso un intervento sbagliato è difficile da trovare dopo.

ATTIVITÀ
Installare Claude per Excel (o usare Google Workspace) e farsi spiegare una formula complessa.

APPROFONDIMENTO
Capitolo 22.`,

// 37 Parte VI
`DURATA: circa 30 secondi

MESSAGGIO CHIAVE
Per chi programma e per chi vuole iniziare: Claude Code lavora direttamente sui file del progetto; API e Agent SDK portano Claude nei tuoi programmi.

COSA DIRE
- Tre capitoli: introduzione a Claude Code (23), uso professionale (24), API, Agent SDK e Managed Agents (25).
- Anche chi non programma può usare Claude Code per progetti semplici: descrive cosa vuole e Claude lo costruisce. Conoscere le basi aiuta a controllare ciò che fa.

TRANSIZIONE
Con un pubblico non tecnico, presenta le slide 38-39 e passa velocemente alle altre.`,

// 38 Claude Code intro
`DURATA: circa 3 minuti

MESSAGGIO CHIAVE
Claude Code è l'agente di programmazione di Anthropic: non dà solo suggerimenti da copiare, fa il lavoro sui file e ti mostra cosa ha fatto.

COSA DIRE
- Legge e capisce il codice, scrive e modifica file, esegue comandi, lancia i test, usa Git.
- A chi serve: sviluppatori (più velocità, bug, revisioni), chi non programma (strumenti, siti, app descrivendo cosa vuole), chi lavora con i dati (analisi e automazioni), team (revisioni automatiche).
- Dove si usa: terminale (macOS, Linux, Windows), editor VS Code e JetBrains, app desktop (sezione Code), web su claude.ai/code con sessioni nel cloud, telefono, automazioni con GitHub Actions e GitLab.
- Richiede un piano Pro o superiore, oppure un account della Console API.

INSTALLAZIONE (riquadro)
- macOS, Linux, WSL: curl -fsSL https://claude.ai/install.sh | bash
- Windows PowerShell: irm https://claude.ai/install.ps1 | iex
- In alternativa: brew install --cask claude-code (macOS) o winget install Anthropic.ClaudeCode (Windows). Su Windows non serve più Git Bash.
- Verifica: claude --version

IL PRIMO PROGETTO
Crea una cartella vuota, aprila nel terminale, scrivi claude, accedi, chiedi per esempio un sito di una pagina. Claude crea i file e chiede il permesso prima delle azioni importanti. Poi: "Aggiungi una sezione con le recensioni".

PER CHI NON HA MAI USATO IL TERMINALE
È un programma in cui si scrivono comandi invece di cliccare ("Terminale" su Mac, "PowerShell" su Windows). In alternativa si può partire dall'app desktop o dal web.

QUANDO SCEGLIERLO
Rispetto ai generatori di app nel browser (creano e pubblicano un'app sulla loro piattaforma) e agli assistenti nell'editor (suggeriscono righe di codice), Claude Code lavora sull'intero progetto con i tuoi strumenti: file, comandi, test, Git.

APPROFONDIMENTO
Capitoli 23.1-23.4 e 23.7.`,

// 39 Lavoro tipico
`DURATA: circa 3 minuti

MESSAGGIO CHIAVE
Un lavoro con Claude Code segue sei fasi, e in due di queste il controllo resta a te: l'approvazione del piano e la revisione.

COSA DIRE - LE SEI FASI
1. Richiesta: descrivi cosa vuoi.
2. Piano: Claude propone, tu approvi (meglio in plan mode per i lavori grandi).
3. Modifiche: scrive e modifica i file.
4. Test: li esegue e corregge.
5. Revisione: /code-review cerca bug nelle modifiche; poi controlli tu.
6. Commit: salva con Git e apre la pull request.

I COMANDI ESSENZIALI (tabella)
- claude avvia una sessione; claude "compito" parte con una richiesta; claude -p risponde una volta ed esce (utile negli script); claude -c continua l'ultima conversazione; claude -r ne riprende una precedente.
- /init crea il CLAUDE.md; /model cambia modello; /effort regola l'impegno; /usage mostra i consumi; /code-review fa la revisione; /doctor diagnostica i problemi; /clear inizia una nuova conversazione; /help mostra i comandi.
- Maiusc+Tab cambia la modalità dei permessi.
- Tasti da ricordare: Esc ferma Claude e permette di correggere la direzione; Esc due volte (o /rewind) torna a un punto precedente; ! esegue un comando della shell; @ include un file nel messaggio.

GIT IN LINGUAGGIO NATURALE
"Quali file ho modificato?", "Fai un commit con un messaggio chiaro", "Crea un ramo per questa funzione", "Aiutami a risolvere i conflitti", "Apri una pull request".

BUONE PRATICHE
Piano prima dei lavori grandi; un ramo separato; sempre i test; rileggere le modifiche prima di unirle; CLAUDE.md aggiornato.

APPROFONDIMENTO
Capitoli 23.4-23.6 e 24.7.`,

// 40 CLAUDE.md e permessi
`DURATA: circa 4 minuti

MESSAGGIO CHIAVE
Due strumenti trasformano Claude Code in un collega affidabile: il file CLAUDE.md con le regole del progetto e le modalità dei permessi.

COSA DIRE - CLAUDE.md
- Sta nella cartella del progetto e contiene le istruzioni permanenti: come si avvia, come si eseguono i test, architettura, convenzioni, cose da evitare. Claude Code lo legge a ogni sessione; /init ne crea una prima versione.
- Va tenuto breve e concreto: comandi, architettura, regole. Le istruzioni lunghe e generiche vengono seguite peggio.

COSA DIRE - MODALITÀ DEI PERMESSI (si cambiano con Maiusc+Tab)
- Predefinita: chiede prima di modificare file ed eseguire comandi.
- Accetta modifiche: modifica i file da sola, chiede per i comandi.
- Plan mode: analizza e propone un piano senza toccare nulla. Ideale prima di un lavoro grande.
- Auto mode: un controllo automatico approva le azioni sicure e blocca quelle rischiose (cancellazioni distruttive, comandi Git che farebbero perdere lavoro). Da agosto 2026 è la predefinita su Pro, Max e Team. Dal 16 febbraio 2027 servono Claude Code 2.1.345 o successivo e l'app desktop 19.9903.1 o successiva, altrimenti l'auto mode smette di funzionare.

ESTENDERE CLAUDE CODE
- Hook: comandi che partono sempre in un certo momento (formattare il codice dopo ogni modifica, bloccare i file protetti).
- Subagent: agenti specializzati, per esempio un revisore o uno scrittore di test.
- Server MCP, plugin, Skills.
- Lavoro in parallelo: vista agenti, /fork, worktree Git, /goal, sessioni nel cloud, attività programmate, Remote Control dal telefono.
- I file di configurazione stanno in .claude/ (settings.json, agents, hooks) e .mcp.json; quelli personali in ~/.claude/.

CONTESTO, CHECKPOINT E SICUREZZA (se c'è tempo)
- /context mostra cosa occupa il contesto; /clear tra un lavoro e l'altro; /compact per riassumere. Dopo due correzioni fallite meglio /clear e un prompt migliore.
- I checkpoint salvano un punto di ripristino a ogni messaggio: /rewind riporta indietro codice e conversazione, ma non sostituisce Git.
- Le regole che non ammettono eccezioni (per esempio "non leggere mai .env") vanno in regole deny e hook, non solo nel CLAUDE.md. Contro la prompt injection: rileggere i comandi, sandbox, server MCP solo da fonti fidate.

PER ESPERTI
Per i lavori lunghi in autonomia: una specifica scritta (SPEC.md), plan mode, poi auto mode con regole deny, un subagent revisore, hook che eseguono test e lint, e /goal con una condizione verificabile.

APPROFONDIMENTO
Capitolo 24 (24.10-24.15 per contesto, checkpoint, prompt, sicurezza, flussi pronti e scelta degli strumenti).`,

// 41 API
`DURATA: circa 3-4 minuti

MESSAGGIO CHIAVE
Con l'API controlli tutto (modello, prompt di sistema, strumenti, impegno, costi) e porti Claude dentro il tuo software.

COSA DIRE
- Il punto di partenza è la Claude Developer Platform (platform.claude.com): account, credito, chiavi API, la Console per provare i prompt, la documentazione.
- Il percorso di una chiamata (schema): la tua applicazione invia una richiesta con modello, prompt di sistema, messaggi, strumenti ed effort; Claude risponde con un testo oppure chiedendo di usare uno dei tuoi strumenti.
- Il codice del riquadro: pip install anthropic, chiave nella variabile ANTHROPIC_API_KEY, una chiamata a messages.create con il modello claude-sonnet-5-6; il codice cerca il blocco di testo perché il primo può contenere il ragionamento. Esistono librerie per TypeScript, Java, Go, C#, PHP e Ruby.

FUNZIONI PRINCIPALI
Prompt di sistema; tool use (Claude chiama le tue funzioni); strumenti del server (ricerca web, esecuzione di codice); streaming; ragionamento adattivo ed effort; output strutturati in JSON secondo uno schema; Skills via API. L'API non ricorda nulla tra una chiamata e l'altra: la cronologia la rimandi tu.

COSTI
- Si paga per token, con prezzi diversi per ingresso e uscita. Esempio dalle FAQ: Sonnet 5.6 costa 2 dollari per milione di token in ingresso e 10 in uscita; una conversazione tipica costa pochi centesimi.
- Cache dei prompt: le parti ripetute costano molto meno (lettura al 10% del prezzo normale).
- API Batch: lavori non urgenti con il 50% di sconto, risultati entro qualche ora.
- Scegli il modello più piccolo che fa bene il lavoro e limita la lunghezza delle risposte.

PER ESPERTI
Prima di scrivere codice prova prompt e strumenti nella Console; misura la qualità con le valutazioni (eval) e confronta modelli e livelli di effort.

APPROFONDIMENTO
Capitolo 25.1-25.4, 25.7, 25.10-25.11.`,

// 42 Quale strumento
`DURATA: circa 2-3 minuti

MESSAGGIO CHIAVE
Per costruire con Claude esistono cinque strade: si sceglie in base a quanto controllo si vuole e a chi gestisce l'infrastruttura.

COSA DIRE
- Client SDK (API Messages): chiami Claude dal tuo codice e controlli ogni passaggio. Per integrazioni su misura.
- Agent SDK: lo stesso motore di Claude Code nei tuoi programmi, con strumenti già pronti per leggere e modificare file, eseguire comandi, cercare sul web, più permessi, hook, subagent e MCP. Gira sui tuoi server. Si installa con pip (Python 3.10 o superiore) o npm.
- Managed Agents (beta pubblica da aprile 2026): definisci istruzioni e strumenti, Anthropic ospita ed esegue l'agente e si occupa di infrastruttura e sicurezza.
- Claude Code con -p o con GitHub Actions: per automatizzare il lavoro sul codice da terminale o nell'integrazione continua.
- Un Artifact pubblicato: per un'app destinata a pochi utenti, senza server.

ESEMPIO DAL MANUALE (25.8)
Un agente con l'Agent SDK che legge un file, trova i casi che lo farebbero andare in crash e lo corregge. Con lo strumento Bash può anche eseguire i test; con WebSearch può cercare sul web. Gli strumenti che gli dai decidono cosa può fare: solo lettura, lettura e modifica, automazione completa.

ATTENZIONE
Per i prodotti distribuiti ad altri si usa l'autenticazione con chiave API: senza autorizzazione non si può offrire l'accesso con l'account claude.ai degli utenti.

APPROFONDIMENTO
Capitolo 25.5-25.9.`,

// 43 Parte VII
`DURATA: circa 30 secondi

MESSAGGIO CHIAVE
La parte più pratica: per ogni campo gli strumenti giusti, un metodo, un esempio completo con il risultato e i prompt pronti.

COSA DIRE
- Undici capitoli: progetti (26), coding (27), app (28), siti web (29), analisi dati (30), video e animazione (31), scrittura e marketing (32), studio e ricerca (33), produttività (34), immagini e grafica (35), Claude per professione (36).
- Mette insieme tutto ciò che abbiamo visto finora.

SUGGERIMENTO
Se il tempo è poco, chiedi al pubblico quali campi interessano e presenta solo quelli.`,

// 44 Progetti
`DURATA: circa 3 minuti

MESSAGGIO CHIAVE
Un metodo in sei passi trasforma un'idea in un progetto concreto, e un Progetto di Claude è il contenitore ideale per seguirlo.

COSA DIRE - IL METODO
1. Obiettivo: cosa, per chi, entro quando, con quali risorse.
2. Requisiti: Claude ti fa domande finché il quadro è completo.
3. Piano: fasi e attività con durata, responsabile e dipendenze.
4. Rischi e costi: budget e contromisure.
5. Documenti: documento di progetto, cronoprogramma, presentazione.
6. Avanzamento: aggiornamenti periodici, problemi, decisioni.

GLI STRUMENTI PER OGNI FASE
Progetto (raccogliere tutto), conversazione o Whiteboards (brainstorming), Claude Docs (piano), Sheets o Excel (attività e budget), Slides (presentare), connettori ad Asana, Notion, Jira e attività programmate (seguire l'avanzamento).

ESEMPIO COMPLETO (26.3): APRIRE UN BAR
Bar caffetteria di 40 mq a Bologna, budget 80.000 euro, apertura a settembre 2027. Le istruzioni del progetto chiedono di segnalare sempre scadenze burocratiche e costi e di dire quando verificare con il commercialista o il Comune. Poi requisiti per sezioni, piano con percorso critico, budget e rischi, presentazione per la banca, aggiornamenti.

CASO (26.5): IL PIANO DI UN EVENTO
La festa per i 50 anni di una sorella: 60 invitati, cena in agriturismo vicino a Verona con musica dal vivo, budget 3.000 euro. Claude crea un cronoprogramma a ritroso con responsabili e costi, margine per gli imprevisti, poi un foglio che evidenzia in rosso le scadenze a meno di 7 giorni.

APPROFONDIMENTO
Capitolo 26.`,

// 45 Coding
`DURATA: circa 3 minuti

MESSAGGIO CHIAVE
Per ottenere codice che funziona servono richieste precise, il messaggio di errore completo e sempre test, revisione e controlli di sicurezza.

COSA DIRE
- Strumenti: la chat per imparare e per piccoli programmi; gli Artifacts per vedere subito funzionare il codice web; Claude Code per i progetti veri; API e Agent SDK per integrare Claude.
- Imparare: chiedere a Claude di farti ragionare invece di darti subito la soluzione.
- Scrivere: indicare linguaggio e versione, cosa deve fare, input e output, vincoli, casi particolari.
- Debug: dare il codice, l'errore completo, cosa ti aspettavi e cosa succede. In Claude Code basta "I test di login falliscono, trova il problema e correggilo".
- Sicurezza: input non validati, password nel codice, dipendenze vulnerabili, accessi ai dati. Mai incollare chiavi segrete reali.
- Linguaggi: praticamente tutti i diffusi (Python, JavaScript e TypeScript, Java, C#, C e C++, Go, Rust, PHP, Swift, Kotlin, SQL, Bash, R), più SQL, macro VBA, Google Apps Script, Docker.

CASO DA RACCONTARE (27.10)
Una funzione di sconto: 10% sopra i 100 euro, 20% sopra i 500, ma con 500 euro esatti dà il 10%. Claude spiega che il confronto "maggiore di 500" esclude 500, propone "maggiore o uguale" e chiede di chiarire la regola per la seconda soglia. Poi scrive i test per i casi limite (99,99, 100, 499,99, 500 e 0 euro), così l'errore non torna.

ATTIVITÀ
Prendere un proprio script e chiedere una revisione "da senior developer" con i test.

APPROFONDIMENTO
Capitolo 27.`,

// 46 App
`DURATA: circa 3 minuti

MESSAGGIO CHIAVE
Le app si fanno su tre livelli: senza codice con gli Artifacts, prototipi con Claude Design, app complete con Claude Code.

COSA DIRE
- Artifacts: per un'app personale o di un piccolo gruppo spesso bastano. Si creano in minuti, salvano i dati, possono usare l'IA e i connettori, si condividono con un link.
- Claude Design: schermate e prototipi cliccabili per provare un'idea o mostrarla.
- Claude Code: app web con database e accesso utenti, app mobili (Swift, Kotlin, React Native, Flutter, con il simulatore iOS in beta), app desktop.

ESEMPIO COMPLETO (28.3): PRENOTAZIONI IN PALESTRA
1. Requisiti: clienti che si registrano, calendario delle lezioni, massimo 15 posti, email di conferma, cancellazione fino a 2 ore prima, l'amministratore crea le lezioni e vede le presenze.
2. Interfaccia con Claude Design, poi pacchetto a Claude Code.
3. Costruzione in plan mode: "Proponi un piano in fasi e non scrivere codice finché non approvo". Poi una fase alla volta, con i test.
4. Prova in locale nel browser integrato.
5. Pubblicazione online con un costo mensile basso.

DOPO LA PRIMA VERSIONE (28.7)
Pubblicazione con dominio e HTTPS, revisione di sicurezza, privacy e cookie (GDPR), copie di sicurezza e aggiornamenti, manuale d'uso per gli utenti.

APPROFONDIMENTO
Capitolo 28.`,

// 47 Siti
`DURATA: circa 3 minuti

MESSAGGIO CHIAVE
Un sito nasce in cinque fasi: contenuti, design, costruzione, controllo e pubblicazione. E va verificato su velocità, SEO, accessibilità e privacy.

COSA DIRE - LE STRADE
Un Artifact per una pagina in pochi minuti; Claude Design per il progetto grafico, esportabile in HTML; Claude Code per un sito completo; oppure le piattaforme esistenti (WordPress, Shopify, Wix), dove Claude scrive testi, codice, temi e plugin.

ESEMPIO COMPLETO (29.2): IL SITO DI UN ARCHITETTO A LECCE
1. Contenuti: testi per home, chi sono, servizi, progetti, contatti, con parole chiave locali.
2. Design: stile minimalista, colori pietra leccese e verde ulivo.
3. Costruzione: veloce, adatto ai telefoni, accessibile, modulo di contatto, galleria, informativa privacy e cookie, mappa.
4. Controllo: velocità, accessibilità, SEO tecnica (titoli, descrizioni, dati strutturati), link rotti, visualizzazione su telefono.
5. Pubblicazione: scelta di dominio e hosting.

CASO (29.6): LA PAGINA DI UN RISTORANTE
Un artifact con il menù del giorno e il pulsante "Chiama per prenotare", poi un modulo protetto da codice per aggiornare il menù. Per un dominio proprio si passa a Claude Code.

NORMATIVE
Un sito professionale in Italia deve rispettare il GDPR (informativa e cookie) e spesso i requisiti di accessibilità. Claude aiuta a verificarli, ma i testi legali definitivi vanno controllati da un professionista.

APPROFONDIMENTO
Capitolo 29.`,

// 48 Analisi dati
`DURATA: circa 3 minuti

MESSAGGIO CHIAVE
Claude non stima i numeri a occhio: scrive ed esegue codice per i calcoli. Segui il metodo in quattro passi e chiedi sempre di vedere i passaggi.

COSA DIRE - IL METODO
1. Esplora: colonne, tipi di dati, valori mancanti, anomalie.
2. Pulisci: formati delle date, duplicati, valori strani.
3. Analizza: domande precise.
4. Comunica: grafici, tabelle, riepilogo, dashboard o presentazione.

GLI STRUMENTI
File occasionali in chat; Claude Data per dashboard da aggiornare; Claude per Excel per lavorare nel file; un Progetto per documenti lunghi; Ricerca approfondita per ricerche di mercato; Claude Code o API per grandi volumi.

DOCUMENTI LUNGHI
Con 1 milione di token Claude legge documenti di centinaia di pagine. Per contratti e documenti finanziari chiedere sempre i riferimenti precisi (pagina, articolo).

CASO DA RACCONTARE (30.7): LE SPESE DI UN'ASSOCIAZIONE
Il tesoriere carica un file di 1.200 righe. Claude segnala 4 righe senza importo e 6 spese registrate due volte (escluse), calcola il totale (48.320 euro, +12%), scopre che quasi tutto l'aumento viene dalle trasferte (+38%, 6 trasferte in più in pullman) e propone tre risparmi concreti. Poi 5 slide semplici per l'assemblea.

PER ESPERTI
Regressioni, test di ipotesi, serie storiche, segmentazioni in Python o R, chiedendo sempre quale metodo è adatto e perché.

APPROFONDIMENTO
Capitolo 30.`,

// 49 Video
`DURATA: circa 3 minuti

MESSAGGIO CHIAVE
Claude non è un generatore di video, ma aiuta in ogni fase della produzione: prima, durante e dopo le riprese.

COSA DIRE - LE FASI (schema)
Idea (format, pubblico, calendario editoriale); scrittura (sceneggiatura, voce fuori campo); pianificazione (storyboard, inquadrature, piano di produzione); le riprese restano a te; animazione (Motion, Remotion, Artifacts); montaggio (FFmpeg, script per DaVinci Resolve, Premiere, After Effects); pubblicazione (sottotitoli, titoli, descrizioni, testi per i social).

ANIMAZIONI CON QUALSIASI PIANO
- Artifacts: animazioni web da registrare con una cattura dello schermo.
- Remotion con Claude Code: video scritti in React, esportati in MP4. Il tutorial 31.12 parte da una cartella vuota, apre lo Studio con l'anteprima e arriva al file finale, fino ai video in serie.
- Manim e librerie Python per animazioni matematiche.

FFMPEG
Programma gratuito da riga di comando: tagli, conversioni, unioni, formati verticali, sottotitoli. Claude scrive i comandi o li esegue con Claude Code. Il riquadro mostra un taglio senza ricodifica; il manuale ha un ricettario di comandi pronti.

SOTTOTITOLI E TRADUZIONI
Claude divide la trascrizione in sottotitoli, la corregge, la traduce mantenendo i tempi e rispettando i caratteri per riga.

APPROFONDIMENTO
Capitolo 31.`,

// 50 Scrittura e studio
`DURATA: circa 3 minuti

MESSAGGIO CHIAVE
Nella scrittura Claude deve parlare con la tua voce; nello studio deve aiutarti a capire, non fare i compiti al posto tuo.

COSA DIRE - SCRITTURA E MARKETING
- Per evitare testi generici: esempi del tuo stile, fatti e opinioni veri, bozze da rivedere, una Skill con la tua guida di stile.
- Usi: articoli, strategie, newsletter, traduzioni, piani editoriali, articoli SEO, comunicati stampa, sequenze di email, comunicazioni difficili.
- Caso 32.4: un'insegnante di yoga a Torino lancia un corso per principianti. Il post risponde alla paura "non sono abbastanza flessibile", dà date, orari e prezzo e chiude con un invito chiaro.
- Regole: niente recensioni o numeri inventati; affermazioni dimostrabili; licenze per immagini e musiche; in alcuni casi va segnalato il contenuto generato con l'IA.

COSA DIRE - STUDIO E RICERCA
- Chiedere a Claude di spiegare, interrogare, correggere, dare indizi.
- Strumenti: un Progetto con appunti e libri, Artifacts per flashcard e quiz, modalità voce per ripetere, Ricerca approfondita per le tesine.
- Ricerca accademica: Claude può sbagliare titoli, anni e autori. Fonti sempre verificate.
- Claude Science (beta, da Pro): ambiente per scienziati e ricercatori.
- Caso 33.7 (riquadro): il tutor di matematica guida lo studente a risolvere un'equazione di secondo grado una domanda alla volta, poi propone esercizi simili.

APPROFONDIMENTO
Capitoli 32 e 33.`,

// 51 Produttività e immagini
`DURATA: circa 3 minuti

MESSAGGIO CHIAVE
Con connettori e attività programmate email, riunioni e agenda diventano più leggere. Con le immagini Claude legge molto, ma non genera fotografie.

COSA DIRE - PRODUTTIVITÀ
- Email: riepiloghi e bozze nel tuo tono. Riunioni: ordine del giorno, verbali, azioni. Agenda: priorità e tempi liberi.
- Automazioni: riepilogo mattutino, report settimanale, controllo di scadenze, raccolta delle richieste dei clienti.
- Caso 34.6: un libero professionista chiede il riepilogo della giornata. Claude elenca appuntamenti ed email urgenti, prepara una risposta e propone un piano con due ore per il progetto principale, ma chiede conferma prima di bloccare il calendario e inoltrare una fattura.
- Una giornata tipo (34.8): alle 8 riepilogo, alle 9 preparazione della riunione, alle 11:30 verbale, alle 14 analisi delle vendite, alle 16 presentazione, alle 17:30 piano per domani.

COSA DIRE - IMMAGINI
- Claude legge foto, screenshot, scansioni, grafici, appunti a mano: descrive, trascrive, estrae dati (scontrini, bollette, tabelle), analizza, confronta.
- Limiti: immagini sfocate o piccole riducono la precisione; i numeri importanti vanno ricontrollati; non riconosce le persone dal volto.
- Claude 3D Builds (35.6, beta dal 21 dicembre 2026, piani Pro, Max e Ultra): progetta oggetti da stampare in 3D o costruire; i test di resistenza sono solo stime.
- Grafica senza foto: Claude Design, disegni SVG, diagrammi con gli Artifacts, grafici dai dati. Per le foto realistiche scrive il prompt per un generatore dedicato.
- Accessibilità: testi alternativi, descrizioni, controllo dei contrasti.

APPROFONDIMENTO
Capitoli 34 e 35.`,

// 52 Professioni
`DURATA: circa 3 minuti

MESSAGGIO CHIAVE
In ogni professione Claude prepara e propone; la responsabilità resta sempre al professionista.

COSA DIRE
- Avvocati: prima lettura e sintesi di contratti e atti, confronto tra versioni, scalette di atti, ricerche preliminari da verificare sulle banche dati ufficiali, spiegazioni per i clienti.
- Commercialisti e consulenti: analisi di bilanci ed estratti conto, circolari, controllo di formule, scadenzari.
- Medici e sanitari: materiali informativi in linguaggio semplice, sintesi di articoli, organizzazione dello studio, traduzioni per pazienti stranieri.
- Insegnanti e formatori: lezioni, verifiche, griglie, materiali per DSA e BES, quiz interattivi, comunicazioni alle famiglie.
- PMI e commercianti: sito e social, risposte a clienti e recensioni, preventivi, analisi delle vendite, procedure, ricerca di bandi da verificare.
- Pubblica amministrazione: testi in linguaggio chiaro, sintesi di norme e circolari, modulistica, risposte ai cittadini.
- Creativi e giornalisti: brainstorming, scalette, titoli, revisione, adattamento per canali diversi.
- Sviluppatori e IT: Claude Code, API, Agent SDK, MCP.

CAUTELE COMUNI
Rendere anonimi i dati di clienti e pazienti ("Cliente A" invece del nome); verificare norme, numeri e riferimenti; nei piani aziendali seguire la policy interna.

ATTIVITÀ
Provare i prompt della propria professione (capitolo 36) su un caso reale reso anonimo.

APPROFONDIMENTO
Capitolo 36.`,

// 53 Parte VIII
`DURATA: circa 30 secondi

MESSAGGIO CHIAVE
Usare Claude bene significa anche usarlo in modo sicuro, corretto e organizzato.

COSA DIRE
- Tre capitoli: uso responsabile (37), amministrazione in team e in azienda (38), risoluzione dei problemi (39).
- Il capitolo 37 è consigliato a tutti, anche ai neofiti.

TRANSIZIONE
"Abbiamo visto cosa può fare Claude. Ora vediamo come usarlo senza correre rischi."`,

// 54 Responsabile
`DURATA: circa 3 minuti

MESSAGGIO CHIAVE
Quattro regole: proteggere i dati, verificare sempre, rispettare il diritto d'autore, conoscere le regole europee.

COSA DIRE
1. Privacy e dati sensibili: condividere solo ciò che serve, togliendo o sostituendo i dati personali inutili. Mai password, codici di carte, chiavi segrete. I dati di clienti, pazienti e dipendenti seguono il GDPR; in azienda conviene usare Team o Enterprise. Usare le chat in incognito per gli argomenti delicati e rivedere i servizi collegati.
2. Verificare sempre: numeri, date, nomi, citazioni, riferimenti normativi; consigli medici, legali, fiscali e finanziari; codice che va in produzione; azioni proposte da un agente. Domanda utile: "Quali parti della tua risposta sono meno sicure e come posso verificarle?".
3. Diritto d'autore: creare contenuti propri, non copiare opere altrui; non chiedere di riprodurre per intero testi protetti; rivedere ciò che si pubblica e assumersene la responsabilità; in scuola, università, giornalismo ed editoria può essere richiesto di dichiarare l'uso dell'IA.
4. Regole europee: l'AI Act entra in vigore per gradi tra il 2025 e il 2027. Per l'uso quotidiano cambia poco; per le aziende contano la formazione del personale, la trasparenza verso il pubblico e regole più severe per gli usi ad alto rischio (selezione del personale, credito, sanità).

NOTA
Le scadenze dell'AI Act si stanno precisando con linee guida successive: per usi delicati in azienda, consultare un esperto o le associazioni di categoria.

APPROFONDIMENTO
Capitolo 37.`,

// 55 Team e azienda
`DURATA: circa 3 minuti

MESSAGGIO CHIAVE
In azienda Claude va configurato e governato: l'amministratore decide funzioni, strumenti e costi, e serve una policy scritta con formazione.

COSA DIRE
1. Team o Enterprise: Team da 2 a 150 utenti; Enterprise da 20 utenti in su, con provisioning automatico (SCIM), ruoli avanzati, registri di controllo, conservazione dei dati personalizzata, limiti di spesa, opzione HIPAA e Claude Security.
2. Primi passi: creare l'organizzazione e assegnare posti Standard o Premium; verificare il dominio e configurare l'accesso unico (SSO); invitare gli utenti; decidere le funzioni attive (memoria, ricerca web, connettori, Skills, Claude Code, prodotti in beta); preparare progetti, Skills e plugin condivisi.
3. Connettori e Skills: l'amministratore sceglie i connettori permessi; le Skills aziendali si pubblicano in una libreria interna con approvazione e arrivano a tutti.
4. Claude Code: impostazioni gestite che nessuno sviluppatore può scavalcare (permessi, modelli consentiti, impegno massimo, server MCP autorizzati, versioni minime).
5. Costi: analisi dell'utilizzo, limiti di spesa, etichette di costo per centro di costo, router automatico dei modelli (beta, Enterprise).
6. Policy e formazione: per quali attività è incoraggiato o vietato, quali dati non si inseriscono mai, chi verifica i contenuti in uscita, quando dichiarare l'uso dell'IA, a chi rivolgersi.

NOTA
L'AI Act chiede alle organizzazioni un livello sufficiente di alfabetizzazione del personale sull'IA: questo manuale e questa presentazione possono essere un punto di partenza per la formazione interna.

APPROFONDIMENTO
Capitolo 38.`,

// 56 Problemi
`DURATA: circa 2-3 minuti

MESSAGGIO CHIAVE
Quasi tutti i problemi si risolvono controllando limiti, contesto, file e connettori.

COSA DIRE (tabella)
- Limite raggiunto: aspettare il ripristino, modello più leggero, nuove chat invece di allungare le vecchie, eventualmente piano superiore o crediti.
- Risposta generica: aggiungere contesto, obiettivo, esempi e formato.
- Informazione inventata: chiedere la fonte, attivare la ricerca web, verificare, segnalare l'errore nella conversazione.
- Chat lenta o confusa: nuova chat con un riassunto dei punti chiave, oppure un Progetto.
- Funzione che non compare: piano, aggiornamento dell'app, attivazione da parte dell'amministratore.
- Rifiuto di una richiesta legittima: spiegare contesto e scopo ("sono un'infermiera e devo spiegare ai pazienti...").
- Claude Code non parte: claude --version e /doctor.
- Altri casi del manuale: file non letto (formato e dimensione), connettore che non funziona (scollegare e ricollegare, controllare i permessi).

DOMANDE FREQUENTI DA TENERE PRONTE
- Le conversazioni servono ad addestrare i modelli? Dipende dalle impostazioni sulla privacy e dal piano.
- È connesso a internet? Sì con ricerca web, connettori e browser; altrimenti conosce i fatti fino a giugno o ottobre 2026, secondo il modello.
- Perché risposte diverse alla stessa domanda? I modelli non sono deterministici: istruzioni ed esempi rendono i risultati più coerenti.
- Sostituisce un medico o un avvocato? No: aiuta a capire e a prepararsi.
- Funziona senza connessione? No, gira sui server di Anthropic.

APPROFONDIMENTO
Capitolo 39.`,

// 57 Scheda rapida
`DURATA: circa 2 minuti

MESSAGGIO CHIAVE
Una sola tabella per ricordare quale strumento usare in base a ciò che vuoi ottenere.

COSA DIRE
- Leggi alcune righe ad alta voce e collega ognuna alla parte della presentazione in cui ne abbiamo parlato:
  - risposta o idea: la chat; lavoro lungo su un tema: un Progetto; app, quiz o grafico interattivo: un Artifact;
  - documento: Docs; presentazione: Slides; grafica: Design; dashboard: Data;
  - animazione: Motion (Team ed Enterprise) o Remotion; informazioni aggiornate: ricerca web o approfondita;
  - email, calendario e documenti: connettori; lavoro ricorrente: attività programmata;
  - codice: Claude Code; Claude nel proprio software: API o Agent SDK.
- Quale modello: Haiku per le cose rapide, Sonnet per l'uso quotidiano, Opus per i lavori impegnativi, Fable per i problemi più difficili.
- Ricorda anche i comandi essenziali di Claude Code: claude, claude -c, /init, /model, /effort, /usage, /code-review, /doctor, Maiusc+Tab, /help.

SUGGERIMENTO
La scheda rapida è nell'Appendice F del manuale ed è pensata per essere stampata: consiglia al pubblico di tenerla vicino al computer.

APPROFONDIMENTO
Appendice F.`,

// 58 Regole d'oro
`DURATA: circa 2 minuti

MESSAGGIO CHIAVE
Cinque regole riassumono tutto il manuale.

COSA DIRE
1. Delega, ma controlla: Claude è veloce e preparato, ma può sbagliare con sicurezza.
2. Dai contesto, non dati sensibili: più contesto significa risposte migliori; i dati personali e riservati restano fuori.
3. Verifica numeri, citazioni e consigli specialistici: chiedi le fonti e controllale.
4. Agli agenti, solo i permessi necessari: più autonomia richiede più attenzione.
5. La responsabilità finale è sempre tua: Claude prepara e propone, tu decidi.

NEL MANUALE TROVI ANCHE
- Glossario di 47 voci (Appendice A), utile ai neofiti per i termini tecnici: token, contesto, MCP, agente, artifact.
- Scorciatoie e comandi rapidi (Appendice B).
- Risorse ufficiali per verificare le novità (Appendice C): claude.com/pricing, claude.com/changelog, support.claude.com, code.claude.com/docs, platform.claude.com/docs, academy.claude.com con corsi gratuiti.
- Cronologia delle novità 2026 e registro delle versioni (Appendici E e G).

DOMANDA AL PUBBLICO
"Quale di queste regole vi sembra più difficile da rispettare nel vostro lavoro?" Di solito apre una buona discussione finale.`,

// 59 Chiusura
`DURATA: circa 1-2 minuti, più le domande

MESSAGGIO CHIAVE
La presentazione è un assaggio: il manuale completo ha esempi, casi con il risultato e prompt pronti per ogni campo.

COSA DIRE
- Ricapitola il percorso: basi, prompting, funzioni, suite, estensioni, sviluppo, campi di applicazione, buone pratiche.
- Invita a scegliere un percorso di lettura (Appendice D) e a fare subito un esercizio: per esempio impostare le preferenze personali e creare il primo Progetto.
- Ricorda che Claude cambia in fretta: per le novità fanno fede le fonti ufficiali dell'Appendice C, e il manuale ha un registro delle versioni.
- Informazioni sull'opera: Manuale completo di Claude, versione {{VERSIONE}}, {{MESE}}, di Manuel De Chiara, licenza CC BY-NC-SA 4.0. Si può condividere e adattare citando l'autore, senza uso commerciale e con la stessa licenza.
- Guida non ufficiale, non affiliata ad Anthropic. Claude è un marchio di Anthropic, PBC.

DOMANDE E RISPOSTE
Tieni a portata di mano le slide 9 (piani), 15 (quattro pilastri), 56 (problemi) e 57 (scheda rapida): sono quelle a cui si torna più spesso durante le domande.`,
];
