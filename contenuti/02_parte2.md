# Parte II — Comunicare bene con Claude: il prompting

## 5. Le basi del prompting

**Livello:** Base

**In breve:** imparerai cos'è un prompt, perché il modo in cui scrivi cambia il risultato e quali sono i quattro pilastri di una richiesta efficace.

### 5.1 Cos'è un prompt

Un **prompt** è semplicemente la richiesta che scrivi a Claude. Può essere una parola, una domanda o un testo di più pagine con istruzioni, esempi e documenti allegati.

Claude non legge nel pensiero: lavora con quello che gli dai. Un prompt vago porta a una risposta generica; un prompt chiaro porta a una risposta su misura. È come dare un incarico a un nuovo collaboratore molto bravo che però non conosce te, la tua azienda né il tuo obiettivo.

### 5.2 I quattro pilastri

Un buon prompt risponde a quattro domande:

![Figura 7. I quattro pilastri di un prompt efficace](img/f07_pilastri.png){width=16cm}

1. **Obiettivo:** cosa vuoi ottenere? *("Voglio convincere il mio capo ad approvare due giorni di smart working.")*
2. **Contesto:** quali informazioni servono per farlo bene? *("Lavoro in un ufficio contabile, siamo in 12, il capo è attento ai risultati e ai costi.")*
3. **Istruzioni:** cosa deve fare Claude, con quali vincoli? *("Scrivi una email di massimo 200 parole, tono rispettoso ma deciso, con 3 argomenti concreti.")*
4. **Formato:** come deve essere la risposta? *("Dammi l'oggetto e il testo, poi due varianti dell'apertura.")*

### 5.3 Prompt debole e prompt efficace a confronto

**Esempio 1: scrittura**

Prompt debole:

```
Scrivi un post su LinkedIn sul mio nuovo lavoro.
```

Prompt efficace:

```
Ho appena iniziato a lavorare come project manager in una startup
di energie rinnovabili a Torino, dopo 6 anni in una banca.
Scrivi un post per LinkedIn che:
- annunci il nuovo ruolo con entusiasmo ma senza esagerare;
- ringrazi i colleghi della banca;
- spieghi in una frase perché ho scelto il settore delle rinnovabili
  (voglio lavorare su qualcosa che abbia un impatto concreto);
- sia lungo al massimo 120 parole e abbia al massimo 2 emoji.
Proponimi 2 versioni: una più formale e una più personale.
```

**Esempio 2: studio**

Prompt debole:

```
Spiegami la fotosintesi.
```

Prompt efficace:

```
Sono uno studente di seconda media e domani ho un'interrogazione
sulla fotosintesi. Spiegamela in modo semplice, con un esempio della
vita di tutti i giorni. Poi fammi 5 domande come farebbe la
professoressa, una alla volta, e correggimi dopo ogni risposta.
```

**Esempio 3: lavoro**

Prompt debole:

```
Analizza questi dati.
```

Prompt efficace:

```
Ti allego le vendite mensili del 2026 del nostro negozio online
(file Excel). Voglio capire:
1) quali sono i 3 prodotti che crescono di più e i 3 che calano;
2) se c'è stagionalità;
3) cosa dovremmo fare nei prossimi 3 mesi.
Rispondi con un riepilogo di 5 righe, poi una tabella, poi un grafico
delle vendite mensili totali.
```

### 5.4 Errori comuni dei principianti

- **Essere troppo vaghi:** "Fammi un piano" (di cosa? per chi? per quando?).
- **Dare per scontato il contesto:** Claude non sa chi sei, a meno che tu non glielo dica o non abbia la memoria attiva.
- **Chiedere tutto in un colpo solo:** per lavori complessi è meglio procedere a passi (capitolo 6).
- **Accettare la prima risposta:** la conversazione serve a migliorare. Chiedi modifiche!
- **Non specificare il formato:** se vuoi una tabella, un elenco o un testo breve, dillo.
- **Non chiedere a Claude di fare domande:** se non sai bene cosa ti serve, chiedigli di farti delle domande prima di rispondere.

### 5.5 Il trucco più semplice: "Fammi delle domande"

Quando non sai come impostare una richiesta, aggiungi alla fine:

```
Prima di rispondere, fammi tutte le domande che ti servono per fare
un lavoro perfetto.
```

Claude ti chiederà le informazioni mancanti e il risultato migliorerà moltissimo.

### 5.6 Caso completo con il risultato: dalla richiesta vaga a quella efficace

Vediamo la differenza in pratica. Marta gestisce un piccolo B&B a Matera e vuole rispondere a una recensione negativa.

**Primo tentativo (prompt debole):**

```
Rispondi a questa recensione: "Camera bella ma colazione scarsa
e nessuno alla reception la sera. 3 stelle."
```

**Risposta di Claude (estratto):**

> Gentile ospite, la ringraziamo per la sua recensione. Ci dispiace che la sua esperienza non sia stata all'altezza delle aspettative. Prenderemo in considerazione i suoi suggerimenti per migliorare i nostri servizi...

È corretta ma generica: potrebbe averla scritta chiunque, per qualunque struttura.

**Secondo tentativo (prompt con i quattro pilastri):**

```
Gestisco "Casa nei Sassi", un B&B di 4 camere a Matera. Rispondi
pubblicamente su Booking a questa recensione: [testo].
Obiettivo: mostrare ai futuri ospiti che ascoltiamo i clienti.
Contesto: da gennaio la colazione include prodotti di un forno
locale e dolci fatti in casa; la reception chiude alle 20 ma c'è un
numero WhatsApp attivo fino a mezzanotte, scritto in camera.
Tono: caldo, professionale, senza scuse esagerate. Massimo 90 parole.
Firma: Marta.
```

**Risposta di Claude:**

> Grazie per averci scelto e per il riscontro sincero! Siamo felici che la camera le sia piaciuta. Sulla colazione ha ragione: per questo da gennaio la arricchiamo con il pane del forno Paoicelli e dolci preparati da noi ogni mattina. La sera la reception chiude alle 20, ma siamo raggiungibili su WhatsApp fino a mezzanotte al numero indicato in camera: ci dispiace non averlo reso più evidente, lo segnaleremo meglio. Speriamo di riaccoglierla presto a Matera!
> Marta

**Affinamento:** *"Togli il nome del forno e rendi la frase sul WhatsApp più breve."*

Il risultato finale è specifico, credibile e utile ai futuri ospiti, e ha richiesto meno di un minuto in più per scrivere il prompt.

> **Nota sugli esempi di risposta.** In questo manuale le risposte di Claude sono esempi realistici, a volte abbreviati. Le tue risposte saranno diverse: i modelli non danno mai due volte lo stesso testo.

#### Ripasso del capitolo

**Da ricordare**

- Un buon prompt ha obiettivo, contesto, istruzioni e formato.
- La prima risposta è una bozza: chiedi modifiche precise.
- Se non sai da dove partire, chiedi a Claude di farti delle domande.

**Mettiti alla prova**

1. Riscrivi un tuo prompt recente usando i quattro pilastri e confronta i risultati.
2. Prova il trucco «Fammi tutte le domande che ti servono» su un compito reale.

## 6. Tecniche avanzate di prompting

**Livello:** Intermedio

**In breve:** imparerai le tecniche usate dai professionisti per ottenere risultati precisi e affidabili anche nei compiti complessi.

### 6.1 Assegnare un ruolo

Dire a Claude "chi deve essere" orienta il tono, il lessico e il livello di approfondimento.

```
Sei un commercialista esperto di partite IVA in regime forfettario.
Spiegami, come faresti con un cliente che non ha mai aperto una
partita IVA, quali sono i costi e gli adempimenti del primo anno.
```

> **Attenzione.** Un ruolo non trasforma Claude in un professionista abilitato. Per decisioni legali, fiscali o mediche, usa le risposte come punto di partenza e verifica con un esperto.

### 6.2 Dare esempi (few-shot)

Mostrare uno o più esempi del risultato desiderato è il modo più rapido per ottenere lo stile giusto.

```
Scrivi le descrizioni dei prodotti per il mio negozio online,
seguendo lo stile di questi esempi:

Esempio 1: "Tazza in ceramica fatta a mano in Umbria. Blu come il
lago Trasimeno, robusta come le colline. 350 ml di buonumore."

Esempio 2: "Tagliere in ulivo, stagionato due anni. Ogni venatura
racconta una stagione. Da usare, non da guardare."

Ora scrivi le descrizioni per: piatto da portata in terracotta,
set di 4 bicchieri in vetro soffiato, grembiule in lino.
```

### 6.3 Strutturare il prompt con sezioni e tag

Nei prompt lunghi, separa le parti con titoli o con **tag** tra parentesi angolari. Claude è addestrato a riconoscerli e capisce meglio cosa è istruzione e cosa è materiale.

```
<contesto>
Siamo un'associazione di volontariato che organizza doposcuola
gratuiti a Napoli. Cerchiamo nuovi volontari universitari.
</contesto>

<compito>
Scrivi un volantino da appendere nelle bacheche delle università.
</compito>

<vincoli>
- massimo 80 parole
- tono caldo e diretto, dare del tu
- includere: impegno di 2 ore a settimana, sede in via Toledo,
  contatto Instagram @doposcuolanapoli
</vincoli>
```

### 6.4 Far ragionare Claude passo per passo

Per problemi di logica, calcoli o decisioni, chiedi di ragionare per passaggi e di mostrarli:

```
Devo scegliere tra due offerte di lavoro (dettagli sotto).
Ragiona passo per passo: prima elenca i criteri importanti per me,
poi valuta ogni offerta su ogni criterio con un punteggio da 1 a 5,
infine dammi una raccomandazione motivata.
```

I modelli attuali ragionano già da soli quando serve, ma chiedere di mostrare i passaggi ti permette di **controllare** il ragionamento e trovare eventuali errori.

### 6.5 Concatenare i prompt

I lavori complessi riescono meglio se divisi in fasi, ognuna in un messaggio:

![Figura 8. Dividere un lavoro complesso in prompt successivi](img/f08_catena.png){width=16cm}

1. *"Aiutami a definire l'indice di una guida per i nuovi dipendenti."*
2. *"Ora scrivi il capitolo 1, seguendo questo indice."*
3. *"Rileggi il capitolo 1 come se fossi un nuovo assunto e dimmi cosa non è chiaro."*
4. *"Correggi i punti che hai trovato."*

Questo metodo ti dà il controllo a ogni passaggio ed evita di dover rifare tutto da capo.

### 6.6 Iterare: la conversazione come strumento

La prima risposta è una bozza. Per migliorarla:

- **sii specifico sulle modifiche:** non "fallo meglio", ma "accorcia il secondo paragrafo e rendi la chiusura più decisa";
- **indica cosa ti piace:** "il tono della prima versione era perfetto, mantienilo";
- **chiedi alternative:** "dammi 3 titoli diversi";
- **chiedi una revisione critica:** "trova i punti deboli di questo testo".

### 6.7 Chiedere a Claude di migliorare il tuo prompt

```
Voglio chiederti di [obiettivo]. Prima di farlo, scrivi tu il prompt
migliore possibile per ottenere questo risultato, poi chiedimi se
devo aggiungere qualcosa e infine eseguilo.
```

> **Per esperti.** Nei prompt di sistema delle applicazioni (capitolo 25) valgono gli stessi principi: istruzioni chiare, motivazioni delle regole ("non usare elenchi perché il testo sarà letto ad alta voce"), esempi racchiusi in tag, output strutturato. I modelli attuali seguono le istruzioni in modo molto letterale: se vuoi che Claude vada oltre la richiesta, diglielo esplicitamente. Anthropic pubblica una guida aggiornata alle buone pratiche di prompting nella documentazione della piattaforma.

#### Ripasso del capitolo

**Da ricordare**

- Ruoli, esempi e tag XML rendono le richieste più precise.
- Per i lavori complessi procedi a passi (concatenare i prompt).
- Puoi chiedere a Claude di scrivere il prompt migliore per te.

**Mettiti alla prova**

1. Scrivi un prompt con un ruolo, due esempi e i tag <contesto> e <vincoli>.

## 7. Libreria di prompt pronti

**Livello:** Tutti

**In breve:** una raccolta di prompt da copiare, incollare e adattare. Le parti tra parentesi quadre vanno sostituite con i tuoi dati.

### 7.1 Scrittura e revisione

**Correggere un testo**

```
Correggi errori di grammatica, ortografia e punteggiatura in questo
testo, senza cambiarne lo stile. Poi elenca le correzioni principali
che hai fatto, così imparo.
[testo]
```

**Riscrivere con un tono diverso**

```
Riscrivi questo messaggio con un tono [più formale / più amichevole /
più deciso], mantenendo tutte le informazioni.
[testo]
```

**Accorciare**

```
Riduci questo testo a [numero] parole mantenendo i concetti chiave.
[testo]
```

**Email difficile**

```
Devo scrivere una email a [destinatario] per [situazione delicata].
Il mio obiettivo è [obiettivo] senza rovinare il rapporto.
Proponimi 2 versioni: una diplomatica e una più diretta.
```

### 7.2 Studio e apprendimento

**Spiegazione a livelli**

```
Spiegami [argomento] in tre livelli: come a un bambino di 10 anni,
come a uno studente delle superiori, come a un universitario.
```

**Tutor interattivo**

```
Fammi da tutor su [argomento]. Fammi una domanda alla volta,
partendo dalle basi. Se sbaglio, non darmi subito la risposta:
dammi un indizio. Alla fine riassumi cosa devo ripassare.
```

**Mappa concettuale**

```
Crea una mappa concettuale di [argomento] come elenco gerarchico,
poi trasformala in un diagramma interattivo.
```

### 7.3 Lavoro e produttività

**Verbale di riunione**

```
Ecco gli appunti disordinati di una riunione. Trasformali in un
verbale con: partecipanti, decisioni prese, attività con
responsabile e scadenza, punti aperti.
[appunti]
```

**Pianificare la settimana**

```
Queste sono le mie attività della settimana con le scadenze:
[elenco]. Organizzale per priorità usando la matrice
urgente/importante e proponimi un calendario giorno per giorno.
```

**Preparare una trattativa**

```
Devo negoziare [cosa] con [chi]. Aiutami a prepararmi: obiettivi
minimo e ideale, argomenti a favore, obiezioni probabili con le
risposte, e simuliamo poi la trattativa: tu fai la controparte.
```

### 7.4 Creatività

**Brainstorming**

```
Dammi 20 idee per [obiettivo]. Le prime 10 realistiche, le altre 10
coraggiose e fuori dagli schemi. Poi scegli le 3 migliori e spiega perché.
```

**Storia su misura**

```
Scrivi una favola della buonanotte di 5 minuti per [nome], [età] anni,
che ama [interessi]. La morale deve essere [valore].
```

### 7.5 Vita quotidiana

**Viaggio**

```
Organizzami un viaggio di [giorni] giorni a [destinazione] a [mese],
per [persone], budget [cifra]. Ci piacciono [interessi]. Dammi un
itinerario giorno per giorno con stime dei costi.
```

**Ricette con quello che hai**

```
In frigo ho: [ingredienti]. Proponimi 3 ricette veloci (massimo 30
minuti) e dimmi cosa mi manca per ognuna.
```

### 7.6 Modelli universali da adattare

**Il modello completo**

```
Ruolo: sei [ruolo].
Contesto: [chi sono, situazione, informazioni utili].
Obiettivo: voglio [risultato].
Compito: [cosa deve fare Claude, passo per passo].
Vincoli: [lunghezza, tono, cose da evitare].
Formato: [tabella / elenco / documento / presentazione...].
Prima di iniziare, fammi le domande che ti servono.
```

**Il revisore critico**

```
Agisci come un revisore severo ma costruttivo. Analizza [testo / piano
/ codice] e dimmi: 3 punti di forza, 5 problemi in ordine di gravità
e, per ognuno, come risolverlo.
```

I capitoli della Parte VII contengono librerie di prompt specifiche per ogni campo: progetti, coding, app, siti web, analisi, video, scrittura, studio e produttività.

#### Ripasso del capitolo

**Da ricordare**

- La libreria contiene prompt pronti da adattare sostituendo le parti tra parentesi quadre.
- Il modello universale: ruolo, contesto, obiettivo, compito, vincoli, formato.

**Mettiti alla prova**

1. Crea la tua raccolta personale di 5 prompt che usi più spesso e salvala in un Progetto.

