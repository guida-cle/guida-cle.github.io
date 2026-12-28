# Parte VI — Claude Code e sviluppo

## 23. Introduzione a Claude Code

**Livello:** Intermedio (accessibile anche a chi non programma)

**In breve:** scoprirai Claude Code, l'agente di programmazione di Anthropic, farai il tuo primo progetto e imparerai comandi e scorciatoie essenziali.

### 23.1 Cos'è e a chi serve

**Claude Code** è un agente che lavora direttamente sui file del tuo progetto: legge il codice, lo capisce, scrive e modifica file, esegue comandi, lancia i test, usa Git. Non ti dà solo suggerimenti da copiare: **fa il lavoro** e ti mostra cosa ha cambiato.

Serve a:

- **sviluppatori**, per scrivere codice più velocemente, correggere bug, fare revisioni;
- **chi non programma**, per creare strumenti, siti e app descrivendo cosa vuole;
- **chi lavora con i dati**, per analisi e automazioni;
- **team**, per automatizzare revisioni del codice e attività ripetitive.

Claude Code richiede un piano **Pro o superiore** (oppure un account della Console API).

### 23.2 Dove si usa

- **Terminale** (riga di comando) su macOS, Linux e Windows;
- **editor di codice:** VS Code e JetBrains;
- **app desktop** di Claude, nella sezione Code;
- **web**, su claude.ai/code, con sessioni che girano nel cloud;
- **telefono**, per seguire e avviare sessioni;
- **automazioni:** GitHub Actions e GitLab.

### 23.3 Installazione

Apri il terminale e incolla il comando per il tuo sistema:

**macOS, Linux, WSL:**

```
curl -fsSL https://claude.ai/install.sh | bash
```

**Windows PowerShell:**

```
irm https://claude.ai/install.ps1 | iex
```

In alternativa: `brew install --cask claude-code` (macOS) oppure `winget install Anthropic.ClaudeCode` (Windows). Su Windows non serve più Git Bash: se manca, Claude Code usa PowerShell.

Verifica l'installazione con:

```
claude --version
```

> **Per chi non ha mai usato il terminale.** Il terminale è un programma in cui si scrivono comandi invece di cliccare. Su Mac si chiama "Terminale", su Windows "PowerShell". La documentazione ufficiale ha una guida al terminale per principianti. In alternativa puoi usare Claude Code dall'app desktop o dal web, senza terminale.

### 23.4 Il primo progetto, passo passo

1. Crea una cartella vuota, per esempio `mio-sito`.
2. Apri il terminale in quella cartella e scrivi `claude`.
3. Al primo avvio accedi con il tuo account Claude.
4. Scrivi la richiesta:

```
Crea un sito di una pagina per presentare il mio studio di
fisioterapia: chi sono, servizi, orari, mappa, modulo di contatto.
Stile pulito, colori azzurro e bianco, adatto ai telefoni.
Quando hai finito, dimmi come vederlo nel browser.
```

5. Claude Code crea i file e ti chiede il permesso prima delle azioni importanti.
6. Apri il sito nel browser, poi chiedi modifiche: *"Aggiungi una sezione con le recensioni"*.

### 23.5 Comandi principali

| Comando | Cosa fa |
|---|---|
| `claude` | Avvia una sessione interattiva |
| `claude "compito"` | Avvia con una richiesta iniziale |
| `claude -p "domanda"` | Risponde una volta ed esce (utile negli script) |
| `claude -c` | Continua l'ultima conversazione nella cartella |
| `claude -r` | Riprende una conversazione precedente |
| `/help` | Mostra i comandi disponibili |
| `/clear` | Inizia una nuova conversazione |
| `/resume` | Riprende una conversazione |
| `/model` | Cambia modello |
| `/effort` | Regola il livello di impegno |
| `/usage` | Mostra cosa consuma i tuoi limiti |
| `/doctor` | Controlla e ripara la configurazione |
| `/context` | Mostra quanto è pieno il contesto e cosa lo occupa |
| `/compact` | Riassume la conversazione per liberare spazio |
| `/rewind` | Torna a un punto precedente (codice, conversazione o entrambi) |
| `/btw` | Domanda veloce che non entra nella conversazione |
| `/plan` | Fa scrivere a Claude un piano prima di lavorare |
| `/diff` | Mostra le modifiche fatte ai file |
| `/permissions` | Regole di permesso e divieto |
| `/init` | Crea il file CLAUDE.md del progetto |
| `Maiusc+Tab` | Cambia modalità dei permessi |
| `/` | Mostra comandi e Skills disponibili |

### 23.6 Scorciatoie da tastiera e prefissi

Nella sessione interattiva bastano pochi tasti per controllare il lavoro. Questi sono i più utili:

| Tasto | Cosa fa |
|---|---|
| `Esc` | Ferma Claude a metà di un'azione e conserva il lavoro fatto fin lì: puoi correggere la direzione |
| `Esc` `Esc` (con la casella vuota) | Apre il menu per tornare indietro (lo stesso di `/rewind`) |
| `Maiusc+Tab` | Cambia modalità dei permessi |
| `Ctrl+C` | Interrompe; con la casella vuota, premuto due volte, chiude Claude Code |
| `Ctrl+R` | Cerca tra i messaggi scritti in precedenza |
| `Ctrl+O` | Mostra il dettaglio di ciò che Claude sta facendo (file letti, comandi) |
| `Ctrl+B` | Manda in background un comando o un agente in esecuzione |
| `Ctrl+T` | Mostra o nasconde la lista delle attività di Claude |
| `Ctrl+G` | Apre il messaggio nel tuo editor di testo, comodo per i prompt lunghi |
| `Ctrl+V` (`Alt+V` su Windows) | Incolla un'immagine, per esempio lo screenshot di un errore |
| `Alt+P` (`Option+P` su Mac) | Cambia modello senza perdere il testo che stai scrivendo |
| `?` (con la casella vuota) | Mostra l'elenco delle scorciatoie |

Tre caratteri all'inizio del messaggio cambiano il suo significato:

- **`/`** apre il menu di comandi e Skills;
- **`!`** esegue direttamente un comando della shell (per esempio `!git status`) e ne passa il risultato a Claude;
- **`@`** inserisce un file o una cartella nel messaggio (per esempio `@src/login.js`), con il completamento automatico del percorso.

> **Su Mac.** Le scorciatoie con `Alt` richiedono di impostare il tasto Option come "Meta" nelle preferenze del terminale; la documentazione ufficiale spiega come fare per ogni terminale.

### 23.7 Claude Code e gli altri strumenti di programmazione con l'IA

Gli strumenti che "scrivono codice con l'IA" non sono tutti uguali. Per capire quando scegliere Claude Code conviene distinguere tre famiglie:

| Famiglia | Come lavora | Adatta a |
|---|---|---|
| **Generatori di app nel browser** | Descrivi un'app e la piattaforma la crea e la pubblica sulla propria infrastruttura, con tecnologie scelte da lei | Prototipi rapidi e app semplici, senza installare nulla |
| **Assistenti nell'editor** | Suggeriscono righe e blocchi di codice mentre scrivi nel file aperto | Chi programma e vuole scrivere più velocemente |
| **Agenti come Claude Code** | Lavorano sull'intero progetto: leggono i file, eseguono comandi e test, usano Git, seguono le regole del CLAUDE.md | Progetti veri, codice esistente, lavori in più passi, automazioni |

Claude Code non sostituisce il tuo editor né decide la tecnologia al posto tuo: lavora **dentro** il tuo progetto e con i tuoi strumenti. Per restare dentro Claude: un Artifact basta per una pagina o un piccolo strumento in chat (capitolo 9), Claude Design per prototipi e grafica (capitolo 15), Claude Code quando serve un progetto completo da mantenere nel tempo (capitolo 28).

```
Sto valutando come costruire [descrivi il progetto]. Ho queste
competenze: [nessuna / so usare il terminale / programmo in ...].
Confronta per il mio caso un Artifact, Claude Design e Claude Code:
cosa ottengo, cosa devo saper fare, come si pubblica e come si
mantiene nel tempo. Alla fine consigliami da dove partire.
```

#### Ripasso del capitolo

**Da ricordare**

- Claude Code lavora direttamente sui file del progetto e richiede un piano Pro o superiore.
- Si usa da terminale, editor, app desktop, web e telefono.
- `Esc` ferma Claude, `Esc Esc` apre il menu per tornare indietro; `!` esegue un comando della shell, `@` include un file.
- Rispetto ai generatori di app nel browser e agli assistenti nell'editor, Claude Code lavora sull'intero progetto con i tuoi strumenti.

**Mettiti alla prova**

1. Installa Claude Code e crea un sito di una pagina seguendo il paragrafo 23.4.
2. Durante una sessione premi `?` per vedere le scorciatoie, poi prova `!git status` e un messaggio con `@` seguito dal nome di un file.

## 24. Usare Claude Code come un professionista

**Livello:** Avanzato

**In breve:** imparerai le funzioni avanzate di Claude Code: configurazione, permessi, automazioni, agenti multipli, revisione del codice e integrazioni; poi come gestire il contesto, tornare indietro, scrivere prompt efficaci, lavorare in sicurezza e scegliere lo strumento giusto, con flussi di lavoro pronti.

### 24.1 Il file CLAUDE.md

Il file `CLAUDE.md` (nella cartella del progetto) contiene le istruzioni permanenti per quel progetto: come si avvia, come si eseguono i test, convenzioni di codice, cose da evitare. Claude Code lo legge a ogni sessione. Il comando `/init` ne crea una prima versione analizzando il progetto. Claude Code ha anche una **memoria automatica** che salva ciò che impara.

```

# Progetto: gestionale magazzino
- Avvio: npm run dev  |  Test: npm test
- Linguaggio: TypeScript, stile del codice con Prettier
- Non modificare i file in /legacy senza chiedere
- Ogni nuova funzione deve avere i test
```

### 24.2 Modalità dei permessi

Claude Code può chiedere il permesso per ogni azione, oppure lavorare con più autonomia. Le modalità principali:

![Figura 16. Le modalità dei permessi di Claude Code, dal massimo controllo alla massima autonomia](img/f16_permessi.png){width=16cm}

- **predefinita:** chiede prima di modificare file ed eseguire comandi;
- **accetta modifiche:** modifica i file senza chiedere, ma chiede per i comandi;
- **piano (plan mode):** analizza e propone un piano senza modificare nulla, ideale prima di un lavoro grande;
- **auto mode:** un sistema di controllo automatico approva le azioni sicure e blocca quelle rischiose (per esempio cancellazioni distruttive o comandi Git che farebbero perdere lavoro). Dall'agosto 2026 è la modalità predefinita sui piani Pro, Max e Team.

Si passa da una all'altra con `Maiusc+Tab`. Puoi anche scrivere regole precise di permesso e divieto nelle impostazioni.

> **Attenzione.** Dal **16 febbraio 2027** l'auto mode funzionerà solo con i controlli di sicurezza fatti sui server di Anthropic. Per continuare a usarlo aggiorna Claude Code almeno alla versione 2.1.345 e l'app desktop almeno alla 19.9903.1 (anche dove usi `claude -p`, negli script, nella CI e sui runner self-hosted). Se passi da un gateway o da un proxy, deve inoltrare richieste e risposte senza modificarle verso un modello Claude.

### 24.3 Estendere Claude Code

- **Comandi personalizzati e Skills:** istruzioni riutilizzabili richiamabili con `/nome`. Le Skills del tuo account claude.ai sono disponibili anche in Claude Code.
- **Hook:** comandi che partono automaticamente in certi momenti (per esempio formattare il codice dopo ogni modifica, o bloccare la modifica di certi file).
- **Subagent:** agenti specializzati (per esempio "revisore", "scrittore di test") a cui Claude delega parti del lavoro; lavorano in background e possono a loro volta creare altri subagent.
- **Server MCP:** per collegare database, servizi e strumenti (`claude mcp add`, `claude mcp login`).
- **Plugin:** pacchetti che raccolgono comandi, Skills, hook, subagent e server MCP; si installano da "marketplace" e si possono valutare con `claude plugin eval`.

### 24.4 Lavorare in parallelo e in autonomia

- **Vista agenti** (`claude agents`): una schermata con tutte le sessioni, cosa sta girando, cosa aspetta te, cosa è finito.
- **`/fork`:** copia la conversazione in una sessione in background mentre continui a lavorare.
- **Worktree Git:** più sessioni sullo stesso progetto senza conflitti.
- **Messaggi tra sessioni:** su macOS e Linux le sessioni possono passarsi informazioni.
- **`/goal`:** Claude continua a lavorare finché una condizione di completamento è soddisfatta.
- **Sessioni nel cloud:** su claude.ai/code il lavoro gira sui server di Anthropic, anche a computer spento.
- **Attività programmate** (prima chiamate *Routines*): agenti nel cloud che partono a un orario, a un evento GitHub o con una chiamata API.
- **Remote Control:** avvii e segui dal telefono una sessione che gira sul tuo computer.

### 24.5 Qualità e sicurezza del codice

- **`/code-review`:** cerca bug nelle modifiche, in background.
- **`/ultrareview`:** una squadra di agenti nel cloud cerca bug nel codice; disponibile anche per l'integrazione continua (`claude ultrareview`).
- **Plugin di sicurezza:** analizzano le vulnerabilità e propongono correzioni.
- **Correzione automatica delle pull request:** Claude segue una pull request e corregge i problemi segnalati dai test o dai revisori.

### 24.6 Strumenti dell'app desktop

L'app desktop di Claude Code aggiunge: anteprima del sito o dell'app in sviluppo, **browser integrato**, **uso del computer** per verificare le interfacce, **simulatore iOS** (beta) per provare le app per iPhone, pannelli staccabili, ripresa delle sessioni avviate dal terminale con `/resume`.

### 24.7 Git e GitHub

Claude Code usa Git in modo conversazionale: *"quali file ho modificato?"*, *"fai un commit con un messaggio chiaro"*, *"crea un ramo per questa funzione"*, *"aiutami a risolvere i conflitti"*, *"apri una pull request"*.

![Figura 17. Le fasi di un lavoro tipico con Claude Code](img/f17_code.png){width=16cm}

> **Buone pratiche.** Chiedi prima un piano (plan mode) per i lavori grandi; fai lavorare Claude su un ramo separato; chiedi sempre i test; rileggi le modifiche prima di unirle; tieni aggiornato il CLAUDE.md.

### 24.8 Configurazione in pratica: i file di Claude Code

Questa sezione mostra i file di configurazione reali, pronti da copiare. Tutti i file di progetto stanno nella cartella `.claude/` dentro il progetto; quelli personali in `~/.claude/` (la cartella `.claude` nella tua cartella utente; su Windows `%USERPROFILE%\.claude`).

| File | A cosa serve | Chi lo vede |
|---|---|---|
| `CLAUDE.md` | Istruzioni permanenti per il progetto | Tutto il team (va nel repository) |
| `.claude/settings.json` | Permessi, hook, plugin, variabili del progetto | Tutto il team |
| `.claude/settings.local.json` | Le tue eccezioni personali per quel progetto | Solo tu (escluso da Git) |
| `~/.claude/settings.json` | Le tue preferenze in tutti i progetti | Solo tu |
| `.claude/agents/*.md` | Subagent del progetto | Tutto il team |
| `.mcp.json` | Server MCP condivisi del progetto | Tutto il team |

Le impostazioni hanno un ordine di priorità: quelle gestite dall'organizzazione vincono su tutto, poi la riga di comando, poi `settings.local.json`, poi `settings.json` del progetto, infine le impostazioni personali. Le liste (come le regole `allow`) invece si **sommano**. Con `/status` vedi quali file sono stati caricati; con `claude doctor` trovi gli errori.

#### Un CLAUDE.md efficace

```
# Gestionale Magazzino

## Comandi
- Avvio in sviluppo: npm run dev
- Test: npm test   (un singolo file: npm test -- path/al/file)
- Lint: npm run lint

## Architettura
- Frontend React in /web, API Node in /api, database PostgreSQL
- Le query al database passano SOLO da /api/db/repository.ts

## Regole
- TypeScript stretto, niente "any"
- Ogni nuova funzione ha i suoi test
- Non toccare /legacy senza chiedere
- Messaggi di commit in italiano, all'imperativo
```

> **Consiglio.** Tieni il CLAUDE.md breve e concreto: comandi, architettura, regole. Le istruzioni lunghe e generiche vengono seguite peggio.

#### Permessi: cosa Claude può fare senza chiedere

```json
{
  "$schema": "https://json.schemastore.org/claude-code-settings.json",
  "permissions": {
    "allow": [
      "Bash(npm run lint)",
      "Bash(npm run test *)"
    ],
    "deny": [
      "Read(./.env)",
      "Read(./.env.*)"
    ]
  }
}
```

Le regole hanno la forma `Strumento` oppure `Strumento(contenuto)`. In questo esempio Claude può eseguire lint e test senza chiedere, ma non può mai leggere i file `.env` con le password. Quando rispondi "Sì, e non chiedere più" a un permesso, Claude Code salva la regola in `.claude/settings.local.json`.

#### Hook: azioni automatiche e garantite

Un hook è un comando che parte sempre in un certo momento, senza dipendere dalla "memoria" di Claude. Gli eventi più usati sono `PreToolUse` (prima di usare uno strumento, può bloccarlo), `PostToolUse` (dopo), `Notification` (quando Claude aspetta te), `Stop` (quando ha finito), `SessionStart` e `UserPromptSubmit`.

**Formattare automaticamente il codice dopo ogni modifica** (`.claude/settings.json`):

```json
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          {
            "type": "command",
            "command": "f=$(jq -r '.tool_input.file_path') && npx prettier --write --ignore-unknown \"$f\""
          }
        ]
      }
    ]
  }
}
```

**Impedire modifiche a file protetti.** Crea lo script `.claude/hooks/protect-files.sh`:

```bash
#!/bin/bash
INPUT=$(cat)
FILE_PATH=$(echo "$INPUT" | jq -er '.tool_input.file_path // ""') || { echo "Bloccato: input non leggibile" >&2; exit 2; }
for pattern in ".env" "package-lock.json" ".git/"; do
  if [[ "$FILE_PATH" == *"$pattern"* ]]; then
    echo "Bloccato: $FILE_PATH è un file protetto ($pattern)" >&2
    exit 2
  fi
done
exit 0
```

Rendilo eseguibile con `chmod +x .claude/hooks/protect-files.sh` e registralo:

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          { "type": "command", "command": "\"$CLAUDE_PROJECT_DIR\"/.claude/hooks/protect-files.sh" }
        ]
      }
    ]
  }
}
```

Lo script riceve i dati dell'azione in formato JSON. Con **codice di uscita 2** l'azione viene bloccata e il messaggio scritto su stderr arriva a Claude, che cambia approccio; con **0** l'azione prosegue. Con `/hooks` vedi gli hook attivi. Gli esempi usano `jq` (installabile con `brew install jq` o `apt-get install jq`).

#### Un subagent personalizzato

File `.claude/agents/revisore.md`:

```
---
name: revisore
description: Revisiona il codice modificato cercando bug, problemi di sicurezza e test mancanti. Usalo dopo ogni modifica importante.
tools: Read, Glob, Grep
model: sonnet
---

Sei un revisore di codice senior. Analizza le modifiche e restituisci
un elenco di problemi in ordine di gravità, ognuno con file, riga,
spiegazione e correzione proposta. Non modificare i file.
```

Solo `name` e `description` sono obbligatori; la descrizione dice a Claude **quando** delegare. Con `tools` limiti cosa può fare il subagent (qui solo leggere), con `model` scegli il modello (`sonnet`, `opus`, `haiku`, `fable` o `inherit`). I subagent personali vanno in `~/.claude/agents/`.

#### Server MCP

```
# Server remoto (HTTP), per esempio Notion
claude mcp add --transport http notion https://mcp.notion.com/mcp

# Server locale (stdio) con una chiave
claude mcp add --env AIRTABLE_API_KEY=LA_TUA_CHIAVE --transport stdio airtable -- npx -y airtable-mcp-server

# Condiviso con il team (scrive in .mcp.json)
claude mcp add --transport http mio-server --scope project https://example.com/mcp
```

Il file `.mcp.json` del progetto ha questa forma:

```json
{
  "mcpServers": {
    "mio-server": {
      "type": "http",
      "url": "https://example.com/mcp"
    }
  }
}
```

Gli ambiti sono tre: **local** (predefinito, solo tu in quel progetto), **project** (tutto il team, tramite `.mcp.json`) e **user** (solo tu, in tutti i progetti).

### 24.9 Claude Code negli script e nell'integrazione continua

Con l'opzione `-p` Claude Code risponde ed esce: perfetto per script e automazioni.

```
# Riassunto delle modifiche dell'ultima settimana
git log --since="1 week ago" --oneline | claude -p "Riassumi queste modifiche per il changelog, in italiano"

# Risultato in JSON, da usare in altri programmi
claude -p "Elenca i file TODO del progetto" --output-format json
```

Con le **GitHub Actions** (e con GitLab CI/CD) Claude Code può rispondere quando qualcuno lo menziona in una issue o in una pull request, fare revisioni automatiche e correggere i test che falliscono. La configurazione guidata parte dal comando `/install-github-app` dentro Claude Code.


### 24.10 Gestire il contesto: /context, /compact e /clear

Il **contesto** è tutto ciò che Claude ha davanti in un certo momento della sessione: le istruzioni di sistema, i file CLAUDE.md, la memoria automatica, i nomi degli strumenti MCP, le descrizioni delle Skills, la conversazione, i file letti e il risultato dei comandi eseguiti. Si misura in token.

**Cosa si carica prima ancora che tu scriva:** CLAUDE.md (per intero, a ogni sessione), la memoria automatica, i nomi degli strumenti dei server MCP (i dettagli arrivano solo quando servono) e le descrizioni delle Skills (il contenuto completo arriva solo quando una Skill viene usata). **Cosa cresce mentre Claude lavora:** ogni file letto, ogni ricerca, l'output dei test e dei comandi, le risposte.

I comandi per tenerlo sotto controllo:

| Comando | Quando usarlo |
|---|---|
| `/context` | Per vedere quanto è pieno il contesto, diviso per categoria, con suggerimenti per alleggerirlo |
| `/compact` | Per riassumere la conversazione e liberare spazio restando nella stessa sessione. Puoi indicare cosa conservare: `/compact tieni le modifiche all'API e i comandi dei test` |
| `/clear` | Per iniziare da zero quando passi a un lavoro diverso. `/clear nome` dà un nome alla conversazione che lasci, così la ritrovi con `/resume` |
| `/memory` | Per vedere e modificare i file CLAUDE.md caricati e la memoria automatica |

Claude Code **compatta da solo** la conversazione quando il contesto si avvicina al limite, quindi una sessione lunga non si interrompe. Dopo la compattazione CLAUDE.md, la memoria automatica e il piano scritto in plan mode vengono ricaricati dal disco; il resto della conversazione diventa un riassunto. Le istruzioni che devono valere sempre vanno quindi nel CLAUDE.md, non solo nella chat.

La maggior parte dei modelli attuali ha una finestra di **1 milione di token**, quindi restare senza spazio è raro. Il contesto conta comunque per due motivi:

- **costo:** a ogni richiesta Claude rilegge l'intera conversazione. Una sessione che ha accumulato tre lavori diversi li "ripaga" a ogni messaggio del quarto (con lo sconto della cache finché è attiva: circa un'ora con un abbonamento, cinque minuti con una chiave API);
- **qualità:** un contesto pulito e concentrato sul compito dà risposte migliori.

**Le regole pratiche:**

1. `/clear` tra un lavoro e l'altro: non costa nulla.
2. Se hai corretto Claude due volte sulla stessa cosa e sbaglia ancora, non aggiungere una terza correzione: fai `/clear` e scrivi un prompt migliore che includa ciò che hai imparato.
3. Prima di un lavoro lungo, `/compact` con l'indicazione di cosa conservare.
4. Fai leggere a un subagent le ricerche lunghe: i file restano nel suo contesto e a te torna solo il riassunto.
5. Tieni il CLAUDE.md sotto le 200 righe; sposta il materiale di consultazione in Skills o in file dentro `.claude/rules/`.
6. Con `/usage` vedi cosa consuma i limiti (anche per Skill, subagent, plugin e server MCP).

### 24.11 Tornare indietro: checkpoint, /rewind, /branch e /btw

Claude Code salva automaticamente un **checkpoint** (un punto di ripristino) a ogni messaggio che invii: registra le modifiche ai file fatte con i suoi strumenti di modifica. I checkpoint restano anche se chiudi e riprendi la sessione.

Con **`/rewind`** (alias `/undo` e `/checkpoint`), oppure premendo **`Esc` due volte** con la casella vuota, si apre l'elenco dei tuoi messaggi. Scegli il punto e poi l'azione:

- **Ripristina codice e conversazione:** torna esattamente a quel momento;
- **Ripristina la conversazione:** torna a quel messaggio ma tiene il codice attuale;
- **Ripristina il codice:** annulla le modifiche ai file ma tiene la conversazione;
- **Riassumi da qui / Riassumi fino a qui:** comprime una parte della conversazione per liberare spazio, come un `/compact` mirato.

Questo rende sicuro provare prima la strada più ambiziosa: se non funziona, torni indietro.

> **Attenzione ai limiti.** I checkpoint non registrano i file modificati **solo** da comandi della shell (per esempio uno script o `rm`), né di solito le modifiche fatte dai subagent, e se ripristini il codice puoi perdere le modifiche che tu o un'altra sessione avete fatto dopo quel punto. I checkpoint servono per correggere in fretta dentro una sessione: **non sostituiscono Git**. Continua a fare commit.

Altri comandi per gestire le sessioni:

| Comando | Cosa fa |
|---|---|
| `/branch [nome]` | Crea un ramo della conversazione: provi un'altra direzione e l'originale resta intatto (ci torni con `/resume`) |
| `/fork [compito]` | Copia la conversazione in una sessione in background e tu continui a lavorare qui |
| `/btw domanda` | Fa una domanda veloce su ciò che c'è nella sessione senza aggiungerla alla conversazione; funziona anche mentre Claude lavora |
| `/rename nome` | Dà un nome alla sessione; da terminale la riprendi con `claude --resume nome` |
| `claude --continue` | Riprende l'ultima sessione nella cartella |

```
/btw come si chiamava il file di configurazione di cui parlavamo prima?
```

### 24.12 Scrivere prompt efficaci per Claude Code

Le regole del capitolo 5 valgono anche qui, ma in Claude Code c'è una differenza: Claude **legge il progetto da solo** e trova struttura, convenzioni e test più in fretta di quanto potresti spiegarli. Il prompt deve quindi dare ciò che **non si trova nel codice**: il sintomo, il file da cui partire, cosa significa "finito", le tue preferenze tra due soluzioni valide.

| Invece di | Scrivi |
|---|---|
| "sistema il bug del login" | "gli utenti dicono che il login fallisce dopo la scadenza della sessione. Guarda il rinnovo del token in src/auth/, scrivi un test che riproduce il problema e poi correggilo" |
| "aggiungi un calendario" | "segui lo schema di WidgetMeteo.php e crea un widget calendario che permetta di scegliere il mese e di scorrere gli anni. Nessuna libreria nuova" |

**Dai a Claude il materiale invece di descriverlo:** `@percorso/file` per includere un file, uno screenshot incollato con `Ctrl+V` per un errore o un modello grafico, l'output di un comando passato con una pipe:

```
cat errore.log | claude -p "cosa sta succedendo qui?"
```

**Quando non hai le idee chiare, fatti intervistare.** Claude ti fa domande a scelta multipla finché può scrivere una specifica; poi apri una sessione nuova e costruisci da lì, con un contesto pulito e una definizione scritta di "finito".

```
Voglio aggiungere [funzione] ma non ci ho ancora pensato bene.
Intervistami finché non sei in grado di scrivere la specifica,
poi scrivila nel file SPEC.md.
```

**Quando vuoi la versione completa, dillo.** Claude tende a leggere le richieste in modo prudente e a costruire il minimo indispensabile. Scrivere "sii ambizioso" e descrivere cosa ti aspetti (stati vuoti e di errore, salvataggio, navigazione da tastiera) gli dice quanto vuoi, cosa che dal codice non può sapere.

```
Costruisci la pagina delle impostazioni dal modello grafico allegato.
Sii ambizioso: stati vuoti e di errore, salvataggio funzionante,
navigazione da tastiera, non solo l'impaginazione.
```

**Dagli un controllo da eseguire.** Claude si ferma quando il lavoro *sembra* finito. Se ha qualcosa che risponde "passa" o "non passa" (test, compilazione, linter, uno screenshot da confrontare) può verificare da solo e correggere. Chiedi sempre le **prove**: il comando eseguito e il suo risultato, non solo "i test passano".

**Abitudini che oggi non servono più** (secondo le buone pratiche ufficiali):

- scrivere IMPORTANTE o usare le maiuscole: i modelli attuali seguono una riga scritta in modo semplice; se una regola non ammette eccezioni, va in un hook o in una regola di divieto;
- "pensa passo passo", "sii accurato": il controllo vero è il livello di impegno (`/effort`); per una sola domanda difficile scrivi `ultrathink` nel messaggio;
- "continua finché non hai finito": per i lavori lunghi usa piuttosto `/goal` o un hook `Stop`;
- descrivere nel CLAUDE.md l'architettura e la disposizione dei file: Claude la legge da solo; scrivi solo ciò che nel repository non c'è.

**Quando un prompt diventa permanente.** Se correggi Claude due volte sulla stessa convenzione, aggiungila al CLAUDE.md. Se scrivi spesso lo stesso prompt per iniziare un lavoro, o incolli per la terza volta la stessa procedura, trasformalo in una **Skill** (capitolo 20). Se qualcosa deve succedere sempre, senza chiedere, scrivi un **hook**.

### 24.13 Sicurezza: regole che non ammettono eccezioni

Ogni istruzione che dai a Claude Code è di uno di due tipi:

| | Decide Claude (non garantito) | Applica Claude Code (garantito) |
|---|---|---|
| Cosa fare | Prompt, CLAUDE.md, Skills | Hook |
| Cosa può toccare | Il controllo automatico dell'auto mode | Regole `deny`, sandbox, impostazioni gestite dall'azienda |
| Quando è finito | Richiesta di prove, `/goal`, `/code-review` | Test, hook `Stop`, integrazione continua |
| Chi ha l'ultima parola | Il riassunto di Claude | Protezione dei rami, una persona che approva l'unione |

Una riga come "non leggere mai il file .env" nel CLAUDE.md viene seguita quasi sempre, ma resta una richiesta. Per le regole che devono valere **sempre** usa la configurazione:

```json
{
  "permissions": {
    "allow": ["Bash(npm test)"],
    "ask": ["Bash(git push *)"],
    "deny": ["Read(./.env)", "Read(./.env.*)", "Read(./secrets/**)"]
  }
}
```

Le regole **`deny` valgono in ogni modalità**, anche in auto mode. Hanno però dei limiti: confrontano le chiamate agli strumenti, non le intenzioni. Una regola `Read` blocca anche `cat .env`, ma non uno script che apre il file. Per un limite a livello di sistema operativo su file e rete attiva la **sandbox** con `/sandbox` (macOS, Linux e WSL2): limita i comandi della shell e rispetta anche le tue regole di divieto.

**Prompt injection.** È il tentativo di far eseguire a Claude istruzioni nascoste in una pagina web, un file, un commento o un messaggio. Claude Code ha diverse difese: i permessi, l'approvazione dei comandi di rete come `curl` in modalità manuale, la richiesta di **fiducia** quando apri una cartella nuova, un'approvazione separata per i server MCP del file `.mcp.json`; in auto mode il controllo automatico blocca, tra l'altro, le azioni che sembrano guidate da contenuti letti invece che da te. Nessuna difesa è perfetta, quindi:

1. rileggi i comandi proposti prima di approvarli;
2. non passare a Claude contenuti di cui non ti fidi senza guardarli;
3. controlla le modifiche ai file critici;
4. per script e servizi esterni sconosciuti usa una macchina virtuale o un container;
5. installa server MCP e plugin solo da fonti di cui ti fidi: Anthropic non verifica la sicurezza dei server MCP;
6. segnala comportamenti sospetti con `/feedback`.

**Le due estremità dei permessi.** In modalità manuale approvi ogni modifica e ogni comando: è sicura, ma dopo il decimo permesso si tende ad approvare senza leggere. `bypassPermissions` approva tutto ciò che le regole non vietano e ha senso **solo** in un container usa e getta. L'auto mode sta in mezzo: lavora senza fermarsi per le azioni di routine e blocca quelle rischiose (per esempio `curl | bash`, rilasci in produzione, push forzati sul lavoro altrui, dati sensibili inviati all'esterno). Le azioni bloccate compaiono in `/permissions`, dove puoi approvarle. Se dici in chat "non fare push finché non ho controllato", il controllo automatico ne tiene conto, ma ciò che conta davvero va comunque in una regola `deny`.

```
Esegui /security-review sulle modifiche di questo ramo. Poi
controlla .claude/settings.json e proponimi le regole deny che
mancano per proteggere file di segreti, chiavi e cartelle che
non devono essere toccate. Non modificare nulla finché non approvo.
```

### 24.14 Flussi di lavoro pronti

Ricette per i lavori più comuni. Ognuna funziona da terminale, editor, app desktop o web.

**Entrare in un progetto che non conosci.** Parti da domande generali, poi scendi nei dettagli:

```
Dammi una panoramica di questo progetto: a cosa serve, come è
organizzato, come si avvia e come si eseguono i test. Poi spiegami
come sono gestiti i dati e l'autenticazione, e prepara un glossario
dei termini specifici del progetto.
```

**Correggere un bug partendo da un test.** Dai il comando per riprodurre il problema e chiedi prima un test che fallisce:

```
Quando eseguo [comando] ottengo questo errore: [incolla l'errore].
Succede [sempre / ogni tanto]. Trova la causa, scrivi prima un test
che riproduce il problema e fallisce, poi correggi il codice finché
il test passa. Mostrami il comando dei test e il risultato.
```

**Rifare il codice senza rompere nulla (refactoring).** A piccoli passi, con i test dopo ogni passo:

```
Voglio rendere più moderno [file o modulo] mantenendo esattamente
lo stesso comportamento. Prima elenca i test che coprono questo
codice e aggiungi quelli che mancano. Poi procedi a piccoli passi,
eseguendo i test dopo ognuno. Se un test fallisce, fermati e
spiegami perché.
```

**Aggiungere test al codice scoperto.**

```
Trova le funzioni di [file] non coperte dai test. Aggiungi test che
seguono lo stile di quelli esistenti, compresi i casi limite: valori
vuoti, errori, input inattesi. Esegui i nuovi test e correggi quelli
che falliscono.
```

**Revisione rispetto alla specifica.** Un revisore che non ha visto come è stato scritto il codice trova più problemi. Chiedi di ignorare lo stile, altrimenti troverà sempre "qualcosa":

```
Usa un subagent per controllare le modifiche rispetto a SPEC.md:
verifica che ogni requisito sia realizzato e che i casi limite
indicati abbiano i test. Segnala solo i problemi di correttezza,
non quelli di stile.
```

**Pull request e documentazione.** "Riassumi le modifiche che ho fatto al modulo X", poi "crea una pull request" e "evidenzia i rischi"; per la documentazione: "trova le funzioni senza commenti nel modulo X e documentale nello stile del progetto".

**Prima di lasciare Claude lavorare da solo**, per esempio di notte o in un'attività programmata, rispondi a cinque domande:

1. Sa cosa vuol dire "finito"? (una condizione con `/goal`, una specifica, un test da far passare)
2. Può verificare il proprio lavoro? (test, hook `Stop`, una revisione)
3. Cosa può toccare? (regole di permesso, sandbox, un worktree, un solo ramo su cui fare push)
4. Cosa lo ferma? (`--max-turns`, `--max-budget-usd`, un limite di spesa)
5. Dove va il risultato e chi lo approva? (una pull request che una persona unisce)

### 24.15 CLAUDE.md, Skills, subagent, hook o MCP: quale scegliere

Gli strumenti per estendere Claude Code si somigliano, ma si caricano in modo diverso e servono a cose diverse:

| Strumento | Cosa fa | Quando usarlo | Peso sul contesto |
|---|---|---|---|
| **CLAUDE.md** | Istruzioni lette a ogni sessione | Regole "fai sempre così", comandi di build e test | A ogni richiesta |
| **`.claude/rules/`** | Regole divise per argomento, anche solo per certi percorsi | Linee guida per un linguaggio o una cartella | Sempre, o solo quando Claude lavora su quei file |
| **Skill** | Istruzioni, conoscenze e procedure richiamabili | Materiale di consultazione, procedure ripetibili (`/rilascio`) | Basso: la descrizione sempre, il contenuto quando serve |
| **Subagent** | Un lavoratore con un contesto separato che restituisce un riassunto | Ricerche che leggono molti file, lavoro in parallelo, revisione indipendente | Separato dalla sessione principale |
| **Hook** | Un comando che parte sempre a un certo evento | Formattare dopo ogni modifica, bloccare azioni pericolose, notifiche | Nullo, salvo ciò che l'hook restituisce |
| **Server MCP** | Collegamento a servizi esterni | Database, Slack, browser, strumenti dell'azienda | Basso: i nomi degli strumenti, i dettagli quando servono |
| **Plugin** | Un pacchetto con Skills, hook, subagent e server MCP | Riusare la stessa configurazione in più progetti o condividerla | Quello dei componenti |

**Quando aggiungere cosa** (l'ordine tipico secondo la documentazione):

- Claude sbaglia due volte una convenzione → **CLAUDE.md**;
- scrivi sempre lo stesso prompt per iniziare un lavoro → **Skill**;
- copi dati da un sito che Claude non vede → **server MCP**;
- un'attività secondaria riempie la conversazione di output → **subagent**;
- vuoi che qualcosa succeda sempre, senza chiedere → **hook**;
- un secondo progetto ha bisogno della stessa configurazione → **plugin**.

**Se lo stesso elemento esiste in due posti:** i CLAUDE.md e gli hook valgono **tutti** (se si contraddicono, Claude può seguire l'uno o l'altro: tienili coerenti). Per Skills, subagent e server MCP con lo stesso nome ne vale **uno solo**: quello distribuito dall'organizzazione vince sempre; poi, per le Skills, la tua personale vince su quella del progetto; per i subagent, quello del progetto vince su quello personale; per i server MCP, quello aggiunto da te in quel progetto, poi quello condiviso del progetto, poi quello valido in tutti i tuoi progetti.

**Quanto costano i subagent.** Claude li usa già da solo (per esempio l'agente integrato *Explore* per le ricerche nel codice). Convengono per lavori indipendenti in parallelo, per tenere fuori dalla conversazione output lunghi e per avere un revisore che non ha visto come è stato scritto il codice. Ogni subagent però consuma token e deve prima raccogliere il contesto, quindi a volte è più lento. Per risparmiare: `model: haiku` per i lavori semplici, riassunti brevi, e `tools: Read, Grep, Glob` per un revisore che non può modificare nulla (un limite garantito da Claude Code, non solo richiesto nel prompt). Con `/usage` vedi quanto consuma ogni tipo di subagent.

**Il modello giusto per la fase giusta.** L'alias `opusplan` usa Opus in plan mode per ragionare sull'architettura e passa automaticamente a Sonnet per scrivere il codice: `/model opusplan`. Dalla versione 2.1.354 Claude Code usa Opus 5.6 e Sonnet 5.6 nella maggior parte dei piani e parte da un impegno medio: il livello salvato per i modelli 5.5 non viene ripreso, quindi se ne preferivi un altro impostalo di nuovo con `/effort`. Per tornare al modello precedente: `/model claude-opus-5-5`.

```
Guarda come lavoro in questo progetto (CLAUDE.md, .claude/ e le
ultime sessioni). Dimmi quali istruzioni del CLAUDE.md dovrebbero
diventare Skills, regole in .claude/rules/ o hook, e quali puoi
togliere perché le ricavi leggendo il codice. Proponi le modifiche
senza applicarle.
```

> **Per esperti.** Per i lavori lunghi in autonomia combina: un'intervista che produce SPEC.md, plan mode (o `opusplan`) per il piano, auto mode con regole `deny` e sandbox per l'esecuzione, un subagent revisore con soli permessi di lettura, un hook `Stop` che esegue test e lint, e `/goal` con una condizione verificabile (per esempio "tutti i test passano"). Usa `/clear` tra un lavoro e l'altro e `/usage` per vedere cosa consuma i limiti.

#### Ripasso del capitolo

**Da ricordare**

- CLAUDE.md contiene le istruzioni permanenti del progetto.
- Permessi, hook, subagent e MCP si configurano in file JSON e Markdown dentro .claude/.
- Plan mode per pianificare, auto mode per l'autonomia controllata.
- `/context` mostra cosa occupa il contesto; `/clear` tra un lavoro e l'altro; `/compact` per riassumere.
- `/rewind` (o `Esc Esc`) riporta codice e conversazione a un punto precedente, ma non sostituisce Git.
- Le regole che non ammettono eccezioni vanno in hook e regole `deny`, non nel CLAUDE.md.
- Il prompt deve dare ciò che non si trova nel codice, più un controllo da eseguire.

**Mettiti alla prova**

1. Scrivi il CLAUDE.md di un tuo progetto e aggiungi un hook che formatta il codice.
2. Crea un subagent revisore e usalo su una modifica.
3. Aggiungi regole `deny` per i file .env, chiedi a Claude di leggerli e verifica che venga bloccato.
4. Durante una sessione lunga esegui `/context`, poi prova `/rewind` per annullare l'ultima modifica.

## 25. API, Agent SDK e Managed Agents

**Livello:** Avanzato

**In breve:** imparerai a usare Claude dentro i tuoi programmi tramite le API, a costruire agenti con l'Agent SDK e a farli girare con Managed Agents.

### 25.1 La Claude Developer Platform

La **Claude Developer Platform** (platform.claude.com) è il punto di partenza per gli sviluppatori: qui crei l'account, ricarichi il credito, generi le **chiavi API**, provi i prompt nella **Console** e leggi la documentazione. Claude è disponibile anche su Amazon Bedrock, Google Cloud e Microsoft Foundry.

### 25.2 La prima chiamata API

Installa la libreria ufficiale (Python: `pip install anthropic`), imposta la chiave nella variabile d'ambiente `ANTHROPIC_API_KEY` e prova:

![Figura 18. Il percorso di una chiamata API](img/f18_api.png){width=16cm}

```python
import anthropic

client = anthropic.Anthropic()
risposta = client.messages.create(
    model="claude-sonnet-5-6",
    max_tokens=1024,
    messages=[{"role": "user", "content": "Scrivi un haiku sul caffè."}],
)
print(next(b.text for b in risposta.content if b.type == "text"))
```

La risposta è una lista di blocchi. I modelli attuali ragionano prima di rispondere, quindi il primo blocco può essere di tipo `thinking`: per questo il codice cerca il blocco di tipo `text` invece di prendere il primo. Anche il ragionamento conta nel limite `max_tokens`: se la risposta arriva tronca o vuota, alza il limite.

Esiste una libreria equivalente per JavaScript/TypeScript (`npm install @anthropic-ai/sdk`) e per altri linguaggi.

### 25.3 Funzioni principali

- **Prompt di sistema:** istruzioni generali per il comportamento dell'applicazione.
- **Tool use:** Claude può chiamare funzioni che definisci tu (per esempio "cerca nel database ordini").
- **Strumenti del server:** ricerca web ed esecuzione di codice gestite da Anthropic.
- **Tool asincroni:** un'app può dire a Claude che uno strumento sta ancora lavorando e mandare il risultato più tardi.
- **Streaming:** la risposta arriva parola per parola.
- **Ragionamento adattivo ed effort:** regoli quanto Claude ragiona.
- **Cache dei prompt:** le parti ripetute del prompt costano molto meno.
- **API Batch:** elaborazioni non urgenti con il 50% di sconto.
- **Skills** anche via API.

### 25.4 Costi

Si paga per token, con prezzi diversi per input e output. Prezzi per milione di token a dicembre 2026, tasse escluse:

| Modello | Input | Output |
|---|---|---|
| Claude Fable 5.2 | 8 $ | 40 $ |
| Claude Opus 5.6 | 4 $ | 20 $ |
| Claude Sonnet 5.6 | 2 $ | 10 $ |
| Claude Haiku 5.5 (richieste fino a 100.000 token) | 0,10 $ | 0,50 $ |
| Claude Haiku 5.5 (richieste oltre 100.000 token) | 0,50 $ | 2,50 $ |

Anche il ragionamento si paga come output. Per risparmiare: scegli il modello più piccolo che fa bene il lavoro, usa la cache e l'API Batch, limita la lunghezza delle risposte.

### 25.5 Claude Agent SDK

L'**Agent SDK** è la stessa base su cui funziona Claude Code, messa a disposizione per costruire **i tuoi agenti**: assistenti clienti, agenti di ricerca, automazioni aziendali. Gestisce il ciclo dell'agente, gli strumenti, i permessi, la memoria e i subagent.

### 25.6 Claude Managed Agents

Con **Managed Agents** (beta pubblica da aprile 2026) Anthropic ospita ed esegue gli agenti al posto tuo: tu definisci istruzioni e strumenti, Anthropic si occupa dell'infrastruttura, della sicurezza e dell'esecuzione. Riduce molto i tempi per passare dal prototipo alla produzione.

> **Per esperti.** Prima di scrivere codice, prova prompt e strumenti nella Console. Misura la qualità con una serie di casi di test (*evals*) e confronta modelli e livelli di effort: spesso un modello più piccolo con il prompt giusto basta, e costa molto meno.

### 25.7 Il codice in pratica: le funzioni principali dell'API

Gli esempi usano Python con la libreria ufficiale `anthropic` e la chiave nella variabile d'ambiente `ANTHROPIC_API_KEY`. Le stesse funzioni esistono in TypeScript, Java, Go, C#, PHP e Ruby.

#### Prompt di sistema e livello di impegno

```python
import anthropic

client = anthropic.Anthropic()
risposta = client.messages.create(
    model="claude-opus-5-6",
    max_tokens=2048,
    system="Sei l'assistente clienti di un negozio di biciclette di Bologna. "
           "Rispondi in italiano, in modo cordiale e in massimo 5 righe.",
    messages=[{"role": "user", "content": "Fate anche riparazioni di e-bike?"}],
    output_config={"effort": "low"},   # low, medium, high, xhigh, max
)
print(next(b.text for b in risposta.content if b.type == "text"))
print(risposta.usage)   # token in ingresso e in uscita, per calcolare i costi
```

Per un assistente clienti basta un impegno basso: risposte rapide ed economiche. Per un'analisi complessa usa `high` o `xhigh`.

#### Conversazioni a più turni

L'API non ricorda nulla tra una chiamata e l'altra: sei tu a rimandare la cronologia.

```python
storia = [{"role": "user", "content": "Ciao, mi chiamo Giulia."}]
r = client.messages.create(model="claude-sonnet-5-6", max_tokens=1024, messages=storia)
storia.append({"role": "assistant", "content": r.content})
storia.append({"role": "user", "content": "Come mi chiamo?"})
r = client.messages.create(model="claude-sonnet-5-6", max_tokens=1024, messages=storia)
print(next(b.text for b in r.content if b.type == "text"))   # "Ti chiami Giulia."
```

#### Streaming: la risposta parola per parola

```python
with client.messages.stream(
    model="claude-sonnet-5-6",
    max_tokens=1024,
    messages=[{"role": "user", "content": "Raccontami la storia del caffè in 10 righe."}],
) as stream:
    for testo in stream.text_stream:
        print(testo, end="", flush=True)
```

#### Tool use: Claude usa le tue funzioni

Definisci uno strumento con nome, descrizione e schema dei parametri. Quando serve, Claude risponde con `stop_reason == "tool_use"`: il tuo codice esegue la funzione e rimanda il risultato.

```python
import json

strumenti = [{
    "name": "stato_ordine",
    "description": "Restituisce lo stato di spedizione di un ordine del negozio.",
    "input_schema": {
        "type": "object",
        "properties": {"numero_ordine": {"type": "string", "description": "Es. ORD-1234"}},
        "required": ["numero_ordine"],
    },
}]
messaggi = [{"role": "user", "content": "A che punto è il mio ordine ORD-5521?"}]

r = client.messages.create(model="claude-sonnet-5-6", max_tokens=1024,
                           tools=strumenti, messages=messaggi)
if r.stop_reason == "tool_use":
    chiamata = next(b for b in r.content if b.type == "tool_use")
    # Qui interroghi il tuo gestionale; per l'esempio usiamo un valore fisso
    risultato = {"stato": "spedito", "corriere": "BRT", "consegna_prevista": "18 dicembre"}
    messaggi += [
        {"role": "assistant", "content": r.content},
        {"role": "user", "content": [{"type": "tool_result",
                                      "tool_use_id": chiamata.id,
                                      "content": json.dumps(risultato)}]},
    ]
    r = client.messages.create(model="claude-sonnet-5-6", max_tokens=1024,
                               tools=strumenti, messages=messaggi)
print(next(b.text for b in r.content if b.type == "text"))

# "Il tuo ordine ORD-5521 è stato spedito con BRT: la consegna è prevista per il 18 dicembre."
```

Per non scrivere a mano questo ciclo, le librerie offrono un **tool runner** che esegue gli strumenti e rimanda i risultati in automatico. Aggiungendo `"strict": true` alla definizione dello strumento, le chiamate seguono lo schema (con rare eccezioni sui modelli 5.6, vedi 25.10).

#### Strumenti del server: ricerca web

```python
r = client.messages.create(
    model="claude-opus-5-6",
    max_tokens=4096,
    tools=[{"type": "web_search_20260209", "name": "web_search"}],
    messages=[{"role": "user", "content": "Quali sono le ultime novità sulle tariffe dell'energia in Italia?"}],
)
```

La ricerca la esegue Anthropic e la risposta contiene le citazioni delle fonti. La ricerca web ha un costo aggiuntivo per ogni ricerca. Esistono anche strumenti del server per leggere pagine web, eseguire codice e collegarsi a server MCP remoti.

#### Cache dei prompt: risparmiare sui testi ripetuti

Se mandi spesso lo stesso testo lungo (un manuale, un contratto, un catalogo), mettilo in cache:

```python
r = client.messages.create(
    model="claude-opus-5-6",
    max_tokens=1024,
    system=[
        {"type": "text", "text": "Rispondi alle domande sul regolamento aziendale."},
        {"type": "text", "text": TESTO_REGOLAMENTO_DI_80_PAGINE,
         "cache_control": {"type": "ephemeral"}},
    ],
    messages=[{"role": "user", "content": "Quanti giorni di ferie spettano al primo anno?"}],
)
```

La cache dura 5 minuti (si rinnova a ogni uso) oppure un'ora con `"ttl": "1h"`. Scrivere in cache costa un po' di più dell'input normale (1,25 volte per 5 minuti, 2 volte per un'ora), ma ogni lettura successiva costa molto meno: il 10% del prezzo normale, il 5% su Opus 5.6 e Sonnet 5.6 (e sui rispettivi 5.5), il 2,5% su Fable 5.2. Esiste anche una cache automatica, attivabile con `cache_control` a livello di richiesta.

#### API Batch: metà prezzo per i lavori non urgenti

Per elaborare centinaia o migliaia di richieste (classificare recensioni, tradurre schede prodotto), invia un **batch**: i risultati arrivano entro qualche ora al 50% del prezzo.

#### Passare a Opus 5.6 e Sonnet 5.6

Il prezzo è lo stesso dei modelli 5.5, ma cambiare solo il nome del modello può far fallire un programma che funzionava. I controlli principali:

- **Il ragionamento è sempre attivo:** le richieste che lo spengono (`thinking` con `disabled` o, su Sonnet, `between_tools`) danno errore 400. Per spendere meno abbassa `effort`; il valore predefinito è `medium` (su Sonnet 5.5 era `high`).
- **Non si può imporre uno strumento:** `tool_choice` di tipo `any` o `tool` dà errore. Usa `auto` e scrivi nel prompt quando va usato lo strumento.
- **La cronologia non si modifica:** aggiungi messaggi in fondo, come nell'esempio delle conversazioni. Cambiare il prompt di sistema, gli strumenti o i messaggi precedenti a conversazione iniziata di norma dà errore.
- **JSON:** gestisci il nuovo motivo di arresto `schema_enforcement_failed` (vedi 25.10).
- **Riassunti del ragionamento:** arrivano tutti insieme alla fine, non più parola per parola.
- **Conservazione dei dati:** Opus 5.6 via API richiede che i dati siano conservati per 30 giorni, salvo per le organizzazioni idonee alla conservazione zero.

In Claude Code il comando `/claude-api migrate this project to claude-sonnet-5-6` aiuta ad aggiornare il codice. L'elenco completo è nella guida alla migrazione su platform.claude.com.

### 25.8 Il tuo primo agente con l'Agent SDK

L'Agent SDK porta nei tuoi programmi lo stesso motore di Claude Code: strumenti per leggere e modificare file, eseguire comandi, cercare sul web, oltre a permessi, hook, subagent e MCP.

**Installazione** (Python 3.10 o superiore):

```
python3 -m venv .venv
source .venv/bin/activate        # su Windows: .venv\Scripts\Activate.ps1
pip install claude-agent-sdk
export ANTHROPIC_API_KEY=la-tua-chiave
```

Per TypeScript: `npm install @anthropic-ai/claude-agent-sdk`.

**Un agente che trova e corregge bug** (`agente.py`):

```python
import asyncio
from claude_agent_sdk import query, ClaudeAgentOptions, AssistantMessage, ResultMessage

async def main():
    async for messaggio in query(
        prompt="Controlla utils.py, trova i bug che causano crash e correggili.",
        options=ClaudeAgentOptions(
            allowed_tools=["Read", "Glob"],      # strumenti approvati in automatico
            permission_mode="acceptEdits",       # modifiche ai file approvate in automatico
            system_prompt="Sei uno sviluppatore Python senior. Segui la PEP 8.",
        ),
    ):
        if isinstance(messaggio, AssistantMessage):
            for blocco in messaggio.content:
                if hasattr(blocco, "text"):
                    print(blocco.text)
                elif hasattr(blocco, "name"):
                    print(f"Strumento: {blocco.name}")
        elif isinstance(messaggio, ResultMessage):
            print(f"Fatto: {messaggio.subtype}")

asyncio.run(main())
```

Esegui con `python agente.py`. L'agente legge il file, individua i casi che lo farebbero andare in crash e lo modifica. Aggiungendo `"Bash"` agli strumenti può anche eseguire i test; con `"WebSearch"` può cercare sul web.

| Strumenti | Cosa può fare l'agente |
|---|---|
| `Read`, `Glob`, `Grep` | Solo analisi, in lettura |
| `Read`, `Edit`, `Glob` | Analizzare e modificare |
| `Read`, `Edit`, `Bash`, `Glob`, `Grep` | Automazione completa |

> **Attenzione.** Per i prodotti che distribuisci ad altri usa l'autenticazione con chiave API: Anthropic non permette, salvo autorizzazione, di offrire l'accesso con l'account claude.ai degli utenti. Il nome "Claude Code" non può essere usato per il tuo prodotto; puoi scrivere per esempio "NomeAgente, basato su Claude".

### 25.9 Quale strumento scegliere per costruire

| Vuoi... | Usa |
|---|---|
| Chiamare Claude dal tuo codice e controllare ogni passaggio | **Client SDK** (API Messages) |
| Un agente con file, comandi e strumenti già pronti, nei tuoi server | **Agent SDK** |
| Che Anthropic ospiti ed esegua l'agente al posto tuo | **Managed Agents** |
| Automatizzare il lavoro sul codice da terminale o in CI | **Claude Code** con `-p` o GitHub Actions |
| Un'app per pochi utenti senza server | **Artifact** pubblicato |

### 25.10 Output strutturati: risposte in JSON secondo uno schema

Quando la risposta di Claude deve essere letta da un programma (salvata in un database, inviata a un altro sistema), non basta chiedere "rispondi in JSON": serve un formato su cui il programma possa contare. Gli **output strutturati** vincolano la risposta a uno schema che definisci tu. Con Opus 5.6 e Sonnet 5.6, in rari casi, la risposta può non rispettarlo: il campo `stop_reason` te lo dice, quindi controllalo prima di usare i dati.

**Il modo consigliato in Python: un modello Pydantic.**

```python
from pydantic import BaseModel
import anthropic

class Richiesta(BaseModel):
    nome: str
    email: str
    prodotto: str
    urgente: bool

client = anthropic.Anthropic()
risposta = client.messages.parse(
    model="claude-sonnet-5-6",
    max_tokens=1024,
    messages=[{"role": "user", "content":
        "Estrai i dati da questa email: 'Sono Luca Neri "
        "(luca.neri@esempio.it), la caldaia modello K20 è ferma "
        "e in casa ho un neonato, potete venire oggi?'"}],
    output_format=Richiesta,
)
if risposta.stop_reason == "end_turn":
    dati = risposta.parsed_output
    print(dati.nome, dati.urgente)   # Luca Neri True
else:
    print("Risposta non utilizzabile:", risposta.stop_reason)
```

Se `stop_reason` vale `schema_enforcement_failed`, scarta la risposta e riprova un numero limitato di volte. Se il JSON arriva tronco, `parse()` può sollevare un errore (`pydantic.ValidationError`): nei programmi veri gestiscilo con `try`/`except`. Lascia spazio in `max_tokens`: circa il doppio della risposta che ti aspetti, ragionamento compreso.

**Senza Pydantic, con uno schema JSON:**

```python
risposta = client.messages.create(
    model="claude-sonnet-5-6",
    max_tokens=1024,
    messages=[{"role": "user", "content": "Estrai i dati da questa email: ..."}],
    output_config={
        "format": {
            "type": "json_schema",
            "schema": {
                "type": "object",
                "properties": {
                    "nome": {"type": "string"},
                    "email": {"type": "string"},
                    "urgente": {"type": "boolean"},
                },
                "required": ["nome", "email", "urgente"],
                "additionalProperties": False,
            },
        }
    },
)
```

Lo stesso vincolo esiste per gli **strumenti**: aggiungendo `"strict": True` alla definizione di uno strumento, i parametri che Claude passa seguono lo schema `input_schema`. Esegui lo strumento solo se `stop_reason` è `tool_use`.

> **Attenzione.** Lo schema riguarda il **formato**, non la **correttezza**: se l'email non contiene il nome, Claude potrebbe inventarne uno. Permetti il valore `null` per i dati che possono mancare (in Pydantic `nome: str | None`), e controlla i dati importanti.

### 25.11 Testare i prompt: le valutazioni (eval)

Un prompt usato in un'applicazione è codice: va **testato**. Una **valutazione** (in inglese *eval*) è un insieme di casi di prova con il risultato atteso, che fai girare ogni volta che cambi il prompt o il modello.

**1. Prepara i casi di prova**, presi da richieste reali, compresi quelli difficili:

```python
casi = [
    {"email": "La caldaia perde acqua, ho un neonato", "urgente": True},
    {"email": "Vorrei un preventivo per il prossimo anno", "urgente": False},
    {"email": "Sento odore di gas in cucina", "urgente": True},
    {"email": "Grazie per l'intervento di ieri!", "urgente": False},
]
```

**2. Fai girare il prompt su tutti i casi e conta i risultati corretti:**

```python
corretti = 0
for caso in casi:
    r = client.messages.parse(
        model="claude-haiku-5-5", max_tokens=1024,
        system="Classifica le email di un'azienda di assistenza caldaie.",
        messages=[{"role": "user", "content": caso["email"]}],
        output_format=Richiesta,
    )
    if r.parsed_output.urgente == caso["urgente"]:
        corretti += 1
    else:
        print("ERRORE:", caso["email"])
print(f"Corretti: {corretti}/{len(casi)}")
```

**3. Migliora e ripeti.** Cambia il prompt, rifai girare la valutazione, confronta il punteggio. Così sai se una modifica migliora davvero le cose o le peggiora in un caso che non avevi notato.

Buone regole:

- parti con 20–50 casi e aggiungi ogni errore trovato in produzione;
- includi casi limite e casi "trappola" (per esempio una email che parla di gas ma per un preventivo);
- per i testi liberi, dove non c'è una sola risposta giusta, puoi usare **Claude come giudice**: un secondo prompt che valuta la risposta secondo criteri scritti da te;
- prova lo stesso set con modelli diversi: spesso un modello più piccolo ed economico basta (capitolo 2).

> **Per esperti.** La Claude Developer Platform offre strumenti per creare e confrontare set di valutazione e per migliorare automaticamente i prompt; per progetti grandi conviene usarli insieme ai test automatici del tuo codice.

#### Ripasso del capitolo

**Da ricordare**

- Con l'API controlli modello, prompt di sistema, strumenti, impegno e costi.
- Cache e API Batch riducono molto i costi.
- L'Agent SDK porta nei tuoi programmi il motore di Claude Code.

**Mettiti alla prova**

1. Esegui l'esempio di tool use del paragrafo 25.7 con una funzione inventata da te.

