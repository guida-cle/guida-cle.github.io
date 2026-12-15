# Parte VI — Claude Code e sviluppo

## 23. Introduzione a Claude Code

**Livello:** Intermedio (accessibile anche a chi non programma)

**In breve:** scoprirai Claude Code, l'agente di programmazione di Anthropic, e farai il tuo primo progetto.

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
| `Maiusc+Tab` | Cambia modalità dei permessi |
| `/` | Mostra comandi e Skills disponibili |

#### Ripasso del capitolo

**Da ricordare**

- Claude Code lavora direttamente sui file del progetto e richiede un piano Pro o superiore.
- Si usa da terminale, editor, app desktop, web e telefono.

**Mettiti alla prova**

1. Installa Claude Code e crea un sito di una pagina seguendo il paragrafo 23.4.

## 24. Usare Claude Code come un professionista

**Livello:** Avanzato

**In breve:** imparerai le funzioni avanzate di Claude Code: configurazione, permessi, automazioni, agenti multipli, revisione del codice e integrazioni.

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

> **Per esperti.** Per i lavori lunghi in autonomia combina: plan mode per il piano, auto mode per l'esecuzione, un subagent revisore, hook che eseguono test e lint, e `/goal` con una condizione verificabile (per esempio "tutti i test passano"). Per vedere cosa consuma i limiti usa `/usage`.

#### Ripasso del capitolo

**Da ricordare**

- CLAUDE.md contiene le istruzioni permanenti del progetto.
- Permessi, hook, subagent e MCP si configurano in file JSON e Markdown dentro .claude/.
- Plan mode per pianificare, auto mode per l'autonomia controllata.

**Mettiti alla prova**

1. Scrivi il CLAUDE.md di un tuo progetto e aggiungi un hook che formatta il codice.
2. Crea un subagent revisore e usalo su una modifica.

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
    model="claude-sonnet-5-5",
    max_tokens=1024,
    messages=[{"role": "user", "content": "Scrivi un haiku sul caffè."}],
)
print(risposta.content[0].text)
```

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

Si paga per token, con prezzi diversi per input e output (vedi capitolo 2). Per risparmiare: scegli il modello più piccolo che fa bene il lavoro, usa la cache e l'API Batch, limita la lunghezza delle risposte.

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
    model="claude-opus-5-5",
    max_tokens=2048,
    system="Sei l'assistente clienti di un negozio di biciclette di Bologna. "
           "Rispondi in italiano, in modo cordiale e in massimo 5 righe.",
    messages=[{"role": "user", "content": "Fate anche riparazioni di e-bike?"}],
    output_config={"effort": "low"},   # low, medium, high, xhigh, max
)
print(risposta.content[0].text)
print(risposta.usage)   # token in ingresso e in uscita, per calcolare i costi
```

Per un assistente clienti basta un impegno basso: risposte rapide ed economiche. Per un'analisi complessa usa `high` o `xhigh`.

#### Conversazioni a più turni

L'API non ricorda nulla tra una chiamata e l'altra: sei tu a rimandare la cronologia.

```python
storia = [{"role": "user", "content": "Ciao, mi chiamo Giulia."}]
r = client.messages.create(model="claude-sonnet-5-5", max_tokens=500, messages=storia)
storia.append({"role": "assistant", "content": r.content})
storia.append({"role": "user", "content": "Come mi chiamo?"})
r = client.messages.create(model="claude-sonnet-5-5", max_tokens=500, messages=storia)
print(r.content[0].text)   # "Ti chiami Giulia."
```

#### Streaming: la risposta parola per parola

```python
with client.messages.stream(
    model="claude-sonnet-5-5",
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

r = client.messages.create(model="claude-sonnet-5-5", max_tokens=1024,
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
    r = client.messages.create(model="claude-sonnet-5-5", max_tokens=1024,
                               tools=strumenti, messages=messaggi)
print(r.content[0].text)

# "Il tuo ordine ORD-5521 è stato spedito con BRT: la consegna è prevista per il 18 dicembre."
```

Per non scrivere a mano questo ciclo, le librerie offrono un **tool runner** che esegue gli strumenti e rimanda i risultati in automatico. Aggiungendo `"strict": true` alla definizione dello strumento, le chiamate rispettano sempre esattamente lo schema.

#### Strumenti del server: ricerca web

```python
r = client.messages.create(
    model="claude-opus-5-5",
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
    model="claude-opus-5-5",
    max_tokens=1024,
    system=[
        {"type": "text", "text": "Rispondi alle domande sul regolamento aziendale."},
        {"type": "text", "text": TESTO_REGOLAMENTO_DI_80_PAGINE,
         "cache_control": {"type": "ephemeral"}},
    ],
    messages=[{"role": "user", "content": "Quanti giorni di ferie spettano al primo anno?"}],
)
```

La cache dura 5 minuti (si rinnova a ogni uso) oppure un'ora con `"ttl": "1h"`. Scrivere in cache costa un po' di più dell'input normale (1,25 volte per 5 minuti, 2 volte per un'ora), ma ogni lettura successiva costa molto meno: il 10% del prezzo normale, il 5% su Opus 5.5 e Sonnet 5.5, il 2,5% su Fable 5.2. Esiste anche una cache automatica, attivabile con `cache_control` a livello di richiesta.

#### API Batch: metà prezzo per i lavori non urgenti

Per elaborare centinaia o migliaia di richieste (classificare recensioni, tradurre schede prodotto), invia un **batch**: i risultati arrivano entro qualche ora al 50% del prezzo.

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

### 25.10 Output strutturati: risposte in JSON garantito

Quando la risposta di Claude deve essere letta da un programma (salvata in un database, inviata a un altro sistema), non basta chiedere "rispondi in JSON": serve la garanzia che il formato sia sempre valido. Gli **output strutturati** vincolano la risposta a uno schema che definisci tu.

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
    model="claude-sonnet-5-5",
    max_tokens=1024,
    messages=[{"role": "user", "content":
        "Estrai i dati da questa email: 'Sono Luca Neri "
        "(luca.neri@esempio.it), la caldaia modello K20 è ferma "
        "e in casa ho un neonato, potete venire oggi?'"}],
    output_format=Richiesta,
)
dati = risposta.parsed_output
print(dati.nome, dati.urgente)   # Luca Neri True
```

**Senza Pydantic, con uno schema JSON:**

```python
risposta = client.messages.create(
    model="claude-sonnet-5-5",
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

La stessa garanzia esiste per gli **strumenti**: aggiungendo `"strict": True` alla definizione di uno strumento, i parametri che Claude passa rispettano sempre lo schema `input_schema`.

> **Attenzione.** Lo schema garantisce il **formato**, non la **correttezza**: se l'email non contiene il nome, Claude deve comunque scriverne uno. Prevedi campi facoltativi o un valore come "non indicato", e controlla i dati importanti.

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
        model="claude-haiku-5-5", max_tokens=300,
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

