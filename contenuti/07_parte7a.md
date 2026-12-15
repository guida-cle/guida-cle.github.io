# Parte VII — Claude nei campi di applicazione

Questa parte mette insieme tutto ciò che hai imparato. Ogni capitolo mostra quali strumenti di Claude usare in un campo, un esempio completo dall'inizio alla fine e una libreria di prompt pronti.

## 26. Creazione e gestione di progetti

**Livello:** Base e Intermedio

**In breve:** userai Claude per trasformare un'idea in un progetto concreto: obiettivi, piano, attività, documentazione e controllo dell'avanzamento.

### 26.1 Gli strumenti giusti

| Fase | Strumento di Claude |
|---|---|
| Raccogliere tutto in un posto | **Progetto** con conoscenza e istruzioni (cap. 8) |
| Brainstorming | Conversazione o **Whiteboards** (cap. 16) |
| Piano e documenti | **Claude Docs** (cap. 13) |
| Tabella delle attività, budget | **Claude Sheets** o Excel (cap. 16, 22) |
| Presentare il progetto | **Claude Slides** (cap. 14) |
| Seguire l'avanzamento | Connettori a Asana, Notion, Jira; attività programmate (cap. 18, 21) |

### 26.2 Il metodo in 6 passi

1. **Definisci l'obiettivo:** cosa vuoi ottenere, per chi, entro quando, con quali risorse.
2. **Chiarisci i requisiti:** fatti fare domande da Claude finché il quadro è completo.
3. **Dividi in fasi e attività:** ogni attività con durata, responsabile e dipendenze.
4. **Valuta rischi e costi.**
5. **Prepara la documentazione:** documento di progetto, cronoprogramma, presentazione.
6. **Segui l'avanzamento:** aggiornamenti periodici, problemi, decisioni.

![Figura 19. Il metodo in 6 passi per gestire un progetto con Claude](img/f19_progetti.png){width=16cm}

### 26.3 Esempio completo: aprire un piccolo bar

**Passo 1 – Il progetto in Claude.** Crea un progetto "Apertura bar" con queste istruzioni:

```
Sto aprendo un bar caffetteria di 40 mq a Bologna, vicino
all'università. Budget complessivo 80.000 euro, apertura prevista
a settembre 2027. Sono da solo, con un socio di capitale.
Rispondi in modo pratico, segnala sempre le scadenze burocratiche
e i costi, e dimmi quando un'informazione va verificata con un
commercialista o con il Comune.
```

**Passo 2 – Requisiti.**

```
Aiutami a definire il progetto. Fammi tutte le domande necessarie,
una sezione alla volta: locale, permessi, attrezzature, personale,
fornitori, marketing, finanze.
```

**Passo 3 – Piano.**

```
Ora crea il piano del progetto come documento: fasi, attività,
durate, dipendenze e un cronoprogramma da oggi a settembre 2027.
Evidenzia il percorso critico.
```

**Passo 4 – Budget e rischi.**

```
Crea un foglio con il budget dettagliato per voce e una tabella
dei 10 rischi principali con probabilità, impatto e contromisure.
```

**Passo 5 – Presentazione per la banca.**

```
Prepara una presentazione di 10 slide per chiedere un finanziamento
in banca: idea, mercato, piano, numeri, garanzie.
```

**Passo 6 – Avanzamento.**

```
Ogni lunedì mattina ricordami le attività della settimana secondo il
piano e chiedimi cosa ho completato, poi aggiorna il cronoprogramma.
```

### 26.4 Prompt pronti

**Dall'idea al progetto**

```
Ho questa idea: [idea]. Aiutami a trasformarla in un progetto.
Prima valutiamo se ha senso (punti di forza, debolezze, rischi),
poi definiamo obiettivi misurabili, poi un piano in fasi.
```

**Struttura delle attività (WBS)**

```
Scomponi il progetto [nome] in una struttura gerarchica di attività
(WBS) fino a pacchetti di lavoro di massimo 5 giorni. Presentala
come elenco numerato e poi come tabella con durata e dipendenze.
```

**Analisi dei rischi**

```
Elenca i rischi del progetto [descrizione] in una matrice
probabilità/impatto, con piano di mitigazione e responsabile.
```

**Stato di avanzamento per il capo**

```
Con queste note [note] scrivi un report di avanzamento di una pagina:
stato generale (verde/giallo/rosso), cosa è stato fatto, prossimi
passi, problemi e decisioni richieste.
```

**Retrospettiva**

```
Il progetto è finito. Aiutami a fare una retrospettiva: cosa ha
funzionato, cosa no, cosa faremo diversamente. Fammi le domande
giuste e poi scrivi un documento di lezioni apprese.
```

### 26.5 Caso completo con il risultato: il piano di un evento

**Richiesta:**

```
Organizzo la festa per i 50 anni di mia sorella: 60 invitati, sabato
6 giugno 2027, budget 3.000 euro, zona Verona. Voglio una cena in un
agriturismo con musica dal vivo. Crea il piano del progetto con
attività, scadenze a ritroso dalla data e budget per voce.
```

**Risposta di Claude (estratto):**

| Quando | Attività | Responsabile | Costo stimato |
|---|---|---|---|
| Entro 15 gennaio | Lista invitati definitiva; scelta di 3 agriturismi da visitare | Tu | — |
| Entro 31 gennaio | Prenotazione location e caparra | Tu | 1.800 € (30 € a persona) |
| Entro 28 febbraio | Ingaggio musicisti (duo acustico, 3 ore) | Tu e un amico | 600 € |
| Entro 31 marzo | Inviti digitali con conferma presenza | Tu | 0 € |
| Entro 30 aprile | Torta e allestimento floreale | Cugina | 350 € |
| Entro 20 maggio | Conferma numeri definitivi alla location | Tu | — |
| 6 giugno | Festa | Tutti | Margine imprevisti: 250 € |

> **Rischi principali:** maltempo (chiedere una sala interna di riserva); calo delle conferme (penali della location: verificare il contratto); musicisti che disdicono (avere un nome di riserva).

**Affinamento:** *"Aggiungi una colonna 'fatto sì/no' e trasformalo in un foglio di calcolo che mi avvisi delle scadenze vicine."* Claude crea il foglio con le date in evidenza in rosso quando mancano meno di 7 giorni.

**Risultato:** un piano chiaro, un budget che torna a 3.000 euro esatti con un margine per gli imprevisti, e uno strumento per seguire l'avanzamento.

#### Ripasso del capitolo

**Da ricordare**

- Metodo in 6 passi: obiettivo, requisiti, piano, rischi e costi, documenti, avanzamento.
- Un Progetto di Claude è il contenitore ideale per un progetto reale.

**Mettiti alla prova**

1. Applica il metodo in 6 passi a un progetto personale e crea il cronoprogramma.

## 27. Coding

**Livello:** Dal Base all'Avanzato

**In breve:** userai Claude per imparare a programmare, scrivere e correggere codice, fare test, revisioni e migliorare la qualità del software.

### 27.1 Gli strumenti giusti

- **Chat di Claude:** per imparare, chiedere spiegazioni, scrivere piccoli programmi, analizzare un pezzo di codice incollato.
- **Artifacts:** per vedere subito funzionare codice web (HTML, JavaScript, React).
- **Claude Code:** per lavorare su progetti veri, con molti file, test e Git (cap. 23–24).
- **API e Agent SDK:** per inserire Claude nelle tue applicazioni (cap. 25).

### 27.2 Imparare a programmare con Claude

Claude è un insegnante paziente, disponibile a ogni ora. Il segreto è chiedergli di **farti ragionare** invece di darti subito la soluzione.

```
Voglio imparare Python da zero. Ho 30 minuti al giorno. Preparami
un percorso di 8 settimane con obiettivi settimanali. Ogni giorno
spiegami un concetto con un esempio, poi dammi un esercizio.
Quando ti mando la soluzione, correggila senza riscriverla tutta:
dimmi dove sbaglio e dammi un indizio.
```

### 27.3 Scrivere codice

Un buon prompt di programmazione specifica: linguaggio e versione, cosa deve fare il programma, input e output, vincoli (librerie, prestazioni, stile), casi particolari.

```
Scrivi uno script Python 3.12 che legga tutti i file CSV di una
cartella, unisca le righe, elimini i duplicati sulla colonna "email"
e salvi il risultato in un file Excel. Gestisci file vuoti e colonne
mancanti con un messaggio chiaro. Aggiungi commenti in italiano.
```

### 27.4 Capire il codice

```
Spiegami questo codice riga per riga, come a qualcuno che conosce
le basi della programmazione. Poi dimmi se ci sono problemi.
[codice]
```

### 27.5 Debug: trovare e correggere gli errori

Dai sempre a Claude: il codice, il **messaggio di errore completo**, cosa ti aspettavi e cosa succede invece.

```
Questo codice dovrebbe [comportamento atteso], ma invece
[comportamento reale]. Ecco l'errore completo: [errore].
Trova la causa, spiegamela e proponi la correzione minima.
[codice]
```

In Claude Code basta dire: *"I test di login falliscono, trova il problema e correggilo"*.

### 27.6 Test, refactoring e revisione

```
Scrivi i test unitari per questa funzione, coprendo casi normali,
casi limite ed errori. Usa pytest.
```

```
Rifattorizza questo codice per renderlo più leggibile, senza
cambiarne il comportamento. Spiega ogni modifica.
```

```
Fai una revisione di questo codice come un senior developer:
bug, problemi di sicurezza, prestazioni, leggibilità. In ordine di
gravità, con la correzione proposta.
```

### 27.7 Sicurezza del codice

- Chiedi sempre a Claude di controllare: input non validati, password nel codice, dipendenze vulnerabili, accessi ai dati.
- In Claude Code usa `/code-review` e i plugin di sicurezza (cap. 24).
- Non incollare mai chiavi segrete o password reali nelle conversazioni.

### 27.8 Linguaggi e campi

Claude conosce praticamente tutti i linguaggi diffusi: Python, JavaScript e TypeScript, Java, C#, C e C++, Go, Rust, PHP, Ruby, Swift, Kotlin, SQL, Bash, R e molti altri, insieme ai framework più usati (React, Next.js, Vue, Django, FastAPI, Spring, .NET, Flutter...). Funziona bene anche per:

- **SQL e database:** query, ottimizzazione, progettazione delle tabelle;
- **automazioni:** script per file, email, fogli di calcolo;
- **macro per Excel** (VBA) e Google Apps Script;
- **DevOps:** Docker, configurazioni, pipeline di integrazione continua.

### 27.9 Prompt pronti per il coding

**Tradurre tra linguaggi**

```
Converti questo codice da [linguaggio A] a [linguaggio B], usando
le convenzioni tipiche di [linguaggio B]. Segnala le differenze
di comportamento.
```

**Query SQL**

```
Ho queste tabelle: [schema]. Scrivi una query che [obiettivo].
Spiegala e indica quali indici la renderebbero più veloce.
```

**Espressione regolare**

```
Scrivi un'espressione regolare che riconosca [pattern], con 5
esempi che devono funzionare e 5 che non devono funzionare.
```

**Documentazione**

```
Scrivi il README di questo progetto: a cosa serve, installazione,
utilizzo con esempi, configurazione, come contribuire.
```

**Architettura**

```
Devo costruire [sistema]. Proponimi 2 architetture possibili con
pro e contro, tecnologie consigliate e uno schema dei componenti.
```

### 27.10 Caso completo con il risultato: trovare un bug

**Richiesta:**

```
Questa funzione dovrebbe calcolare lo sconto: 10% sopra i 100 euro,
20% sopra i 500. Ma con 500 euro esatti mi dà il 10%. Perché?

def sconto(totale):
    if totale > 500:
        return totale * 0.8
    elif totale > 100:
        return totale * 0.9
    return totale
```

**Risposta di Claude:**

> Il problema è nel confronto: `totale > 500` è vero solo per valori **maggiori** di 500, quindi 500 euro esatti finisce nel ramo successivo (10%). Se lo sconto del 20% deve valere **da** 500 euro in su, usa `>=`:
>
> ```python
> def sconto(totale):
>     if totale >= 500:
>         return totale * 0.8
>     elif totale >= 100:
>         return totale * 0.9
>     return totale
> ```
>
> Ho cambiato anche la seconda soglia per coerenza: verifica che sia quello che vuoi. Ti consiglio anche di usare il tipo `Decimal` invece dei numeri decimali normali per gli importi in euro, per evitare errori di arrotondamento (per esempio 0,1 + 0,2 che dà 0,30000000000000004).

**Affinamento:** *"Scrivi i test per i casi limite."* Claude produce i test per 99,99, 100, 499,99, 500 e 0 euro.

**Risultato:** il bug è corretto, la regola di business è chiarita (la domanda sulla seconda soglia è importante) e i test impediranno che l'errore torni.

#### Ripasso del capitolo

**Da ricordare**

- Per il codice indica linguaggio, versione, input, output e vincoli.
- Nel debug dai sempre il messaggio di errore completo.
- Chiedi test, revisione e controlli di sicurezza.

**Mettiti alla prova**

1. Prendi un tuo script e chiedi a Claude una revisione da senior developer e i test.

## 28. Sviluppo di app

**Livello:** Dal Base all'Avanzato

**In breve:** vedrai come creare app, dalle mini-app senza codice fino ad applicazioni web e mobile complete e pubblicate.

### 28.1 Tre livelli di app

| Livello | Strumento | Esempi |
|---|---|---|
| **Senza codice** | Artifacts (cap. 9) | Calcolatrici, quiz, gestori di spese, mini-giochi, strumenti per il team |
| **Prototipo** | Claude Design (cap. 15) | Schermate e prototipi cliccabili da mostrare o testare |
| **App completa** | Claude Code (cap. 23–24) | App web con database e accesso utenti, app mobili, app desktop |

### 28.2 App senza codice con gli Artifacts

Per un'app personale o per un piccolo gruppo, un artifact spesso basta: si crea in pochi minuti, si usa nel browser, salva i dati, può usare l'intelligenza artificiale e i connettori, e si condivide con un link. Può anche diventare un widget sul telefono o un'app installata sul computer.

```
Crea un'app per gestire i turni dei volontari della nostra
associazione: calendario settimanale, ognuno può segnarsi nei turni
liberi, massimo 3 persone per turno, riepilogo delle ore per persona.
I dati devono restare salvati.
```

### 28.3 Dall'idea all'app online con Claude Code: esempio completo

**Obiettivo:** un'app web per prenotare lezioni in una palestra.

**1. Definisci i requisiti** (in chat o in un Progetto):

```
Voglio un'app web per la mia palestra: i clienti si registrano,
vedono il calendario delle lezioni, prenotano (massimo 15 posti),
ricevono una email di conferma, possono cancellare fino a 2 ore prima.
L'amministratore crea le lezioni e vede le presenze.
Aiutami a scrivere i requisiti completi e a scegliere le tecnologie
più semplici da mantenere per chi non è un programmatore esperto.
```

**2. Progetta l'interfaccia** con Claude Design e passa il pacchetto a Claude Code.

**3. Costruisci** con Claude Code, partendo dalla modalità piano:

```
Leggi requirements.md. Proponi un piano di sviluppo in fasi, con
la struttura del progetto, il database e le schermate. Non scrivere
codice finché non approvo il piano.
```

Poi, fase per fase: *"Procedi con la fase 1 e scrivi i test"*.

**4. Prova:** chiedi a Claude di avviare l'app in locale e di verificarla nel browser integrato.

**5. Pubblica:**

```
Voglio pubblicare l'app online con un costo mensile basso.
Guidami passo passo nella pubblicazione, nella configurazione del
database e del dominio, e nell'invio delle email.
```

### 28.4 App mobili

Claude Code sa creare app per iPhone e Android con tecnologie native (Swift, Kotlin) o multipiattaforma (React Native, Flutter). Nell'app desktop di Claude Code il **simulatore iOS** (beta) permette a Claude di avviare l'app e provarla toccando lo schermo virtuale.

> **Nota.** Per pubblicare negli store servono gli account sviluppatore di Apple e Google, con le relative regole di revisione.

### 28.5 Prompt pronti

**Valutare un'idea di app**

```
Ho un'idea di app: [descrizione]. Analizzala: problema risolto,
utenti, app simili già esistenti, funzionalità minime per una prima
versione (MVP), costi e tempi stimati.
```

**Specifiche tecniche**

```
Scrivi le specifiche tecniche dell'app [nome]: funzionalità, ruoli
utente, schermate, modello dei dati, integrazioni, requisiti di
sicurezza e privacy (GDPR).
```

**Test di usabilità**

```
Prova l'app nel browser come farebbe un utente alle prime armi:
completa [compito], annota ogni punto in cui ti blocchi o qualcosa
non è chiaro, e proponi miglioramenti.
```

### 28.6 Altri casi tipici, dal più semplice al più complesso

**Un'app interna per un piccolo ufficio (artifact):**

```
Crea un'app per prenotare le 2 sale riunioni del nostro ufficio:
calendario settimanale, prenotazione con nome e motivo, nessuna
sovrapposizione, elenco delle mie prenotazioni con possibilità di
cancellarle. I dati devono restare salvati e visibili a tutti.
```

**Un gestionale per una piccola attività (Claude Code):**

```
Voglio un gestionale web per la mia scuola di musica: allievi,
insegnanti, corsi, calendario lezioni, pagamenti mensili con
promemoria via email, accesso separato per segreteria e insegnanti.
Prima scrivi le specifiche e il modello dei dati e aspetta il mio
ok; poi sviluppa per fasi, con test, partendo da allievi e corsi.
```

**Un'estensione per il browser:**

```
Crea un'estensione per Chrome che, sulle pagine di un negozio
online, mostri in un riquadro lo storico dei prezzi che ho visto
io negli ultimi 30 giorni, salvato in locale. Spiegami come
installarla in modalità sviluppatore.
```

**Un'app con l'intelligenza artificiale dentro (API):**

```
Crea un'app web in cui i clienti della mia agenzia di viaggi
descrivono la vacanza ideale e ricevono 3 proposte dal nostro
catalogo (file JSON allegato), generate con l'API di Claude.
La chiave API deve restare sul server, mai nel browser.
```

### 28.7 Dalla prima versione all'app usata davvero

Un'app non finisce quando funziona sul tuo computer. Chiedi a Claude di aiutarti anche nelle fasi successive:

- **Pubblicazione:** *"Pubblica l'app su un servizio di hosting adatto, con dominio personalizzato e HTTPS, e scrivimi i passaggi che devo fare io."*
- **Sicurezza:** *"Fai una revisione di sicurezza: accessi, permessi, dati sensibili, dipendenze vulnerabili."* (capitolo 27)
- **Privacy:** informativa, consenso ai cookie, dove sono conservati i dati (GDPR).
- **Manutenzione:** copie di sicurezza del database, aggiornamenti delle librerie, registro degli errori.
- **Manuale d'uso:** *"Scrivi la guida per gli utenti con le schermate principali spiegate passo passo."*

> **Consiglio.** Per un'app che gestisce pagamenti, dati sanitari o dati di molte persone, fai sempre controllare il lavoro da un professionista prima di metterla in produzione.

#### Ripasso del capitolo

**Da ricordare**

- Tre livelli: Artifacts senza codice, prototipi con Claude Design, app complete con Claude Code.
- Per le app vere: requisiti, piano, sviluppo a fasi con test, pubblicazione.

**Mettiti alla prova**

1. Crea con un artifact un'app per la tua famiglia o il tuo team e condividila.

## 29. Siti web

**Livello:** Dal Base all'Avanzato

**In breve:** imparerai a creare siti web con Claude, dalla pagina singola in pochi minuti al sito professionale, curando design, contenuti, SEO e pubblicazione.

### 29.1 Le strade possibili

- **Artifact:** una pagina web pronta in pochi minuti, condivisibile con un link.
- **Claude Design:** progetto grafico della home e delle pagine, esportabile in HTML.
- **Claude Code:** sito completo, con più pagine, blog, modulo contatti, pubblicazione.
- **Piattaforme esistenti** (WordPress, Shopify, Wix): Claude scrive testi, codice personalizzato, temi e plugin, e ti guida nella configurazione.

### 29.2 Esempio completo: il sito di un professionista

**1. Contenuti.**

![Figura 20. Le fasi per creare un sito web con Claude](img/f20_sito.png){width=16cm}

```
Sono un architetto a Lecce specializzato in ristrutturazioni di
masserie. Scrivi i testi per il mio sito: home, chi sono, servizi,
progetti (3 schede di esempio), contatti. Tono professionale e
caldo. Ogni testo ottimizzato per la ricerca su Google con parole
chiave locali.
```

**2. Design** con Claude Design: *"Progetta il sito con questi testi, stile minimalista, colori pietra leccese e verde ulivo"*.

**3. Costruzione** con Claude Code:

```
Costruisci il sito con questi testi e questo design. Requisiti:
veloce, adatto ai telefoni, accessibile, modulo di contatto,
galleria fotografica, informativa privacy e cookie, Google Maps.
```

**4. Controllo qualità:**

```
Controlla il sito: velocità, accessibilità, SEO tecnica (titoli,
descrizioni, dati strutturati), link rotti, visualizzazione su
telefono. Correggi i problemi.
```

**5. Pubblicazione:** chiedi a Claude di guidarti nella scelta di dominio e hosting e nella messa online.

### 29.3 SEO e contenuti

```
Analizza la pagina [testo o indirizzo]: parole chiave principali,
titolo e descrizione per Google, struttura dei titoli, suggerimenti
per migliorare il posizionamento per la ricerca "[parola chiave]".
```

### 29.4 Accessibilità e normative

Un sito professionale in Italia deve rispettare la normativa sulla privacy (GDPR, informativa e cookie) e, per molte attività, i requisiti di accessibilità. Chiedi a Claude di verificarli, ma per i testi legali definitivi fai controllare a un professionista.

### 29.5 Prompt pronti

**Landing page**

```
Crea una landing page per [prodotto/servizio] con: titolo forte,
sottotitolo, 3 benefici, testimonianze, prezzo, domande frequenti,
pulsante d'azione. Pubblico: [pubblico].
```

**Restyling**

```
Ecco il mio sito attuale [indirizzo o codice]. Proponimi un restyling:
cosa non funziona, nuova struttura, nuovo stile. Poi realizzalo.
```

**WordPress**

```
Scrivi un plugin WordPress che aggiunga [funzione]. Spiegami come
installarlo e come testarlo in sicurezza prima di metterlo online.
```

### 29.6 Caso completo con il risultato: la pagina di un ristorante

**Richiesta (in chat, con un artifact):**

```
Crea la pagina web della "Trattoria da Nino" di Trastevere: foto
grande in alto (usa un colore al posto della foto), menù del giorno
modificabile, orari, mappa, pulsante per chiamare. Stile caldo,
adatto ai telefoni.
```

**Risultato di Claude:** un artifact con una pagina completa. In alto il nome della trattoria su uno sfondo color terracotta con il pulsante "Chiama per prenotare"; sotto, il menù del giorno diviso in primi, secondi e dolci con i prezzi; gli orari in una tabella; un riquadro per la mappa; i colori crema e terracotta e caratteri leggibili anche sul telefono.

**Affinamento:**

```
Il menù deve essere modificabile da me senza toccare il codice:
aggiungi un'area "Gestione" protetta da un codice di 4 cifre dove
posso scrivere i piatti del giorno, che restano salvati.
```

Claude aggiunge un pulsante discreto in fondo alla pagina; inserendo il codice si apre un modulo per aggiornare il menù, e i dati restano salvati.

**Passo successivo:** per avere un dominio proprio (trattoriadanino.it) si porta il progetto in Claude Code e lo si pubblica su un servizio di hosting, come descritto in 29.2.

#### Ripasso del capitolo

**Da ricordare**

- Un sito nasce da contenuti, design, costruzione, controllo e pubblicazione.
- Verifica velocità, SEO, accessibilità e privacy.

**Mettiti alla prova**

1. Crea la landing page di un tuo progetto e chiedi a Claude un controllo SEO.

