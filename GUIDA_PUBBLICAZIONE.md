# Come mettere online il sito del manuale

Guida per Manuel, passo per passo. Tempo totale: circa 20 minuti. Tutto è gratuito.

Alla fine avrai:
- il sito pubblico all'indirizzo `https://TUONOME.github.io/manuale-claude/`;
- le recensioni dei lettori, che compaiono solo dopo la tua approvazione;
- un controllo automatico ogni lunedì delle novità di Claude, con le modifiche proposte da approvare.

---

## Parte 1 — GitHub (dove vive il sito)

GitHub è un servizio gratuito che conserva i file del sito e lo pubblica online (GitHub Pages).

1. Vai su **github.com/signup** e crea un account. Scegli bene il nome utente: comparirà nell'indirizzo
   del sito (es. `manueldechiara` → `manueldechiara.github.io/manuale-claude`).
2. Crea il repository (la "cartella" del sito): in alto a destra **+** → **New repository**.
   - Repository name: `manuale-claude`
   - Visibilità: **Public** (GitHub Pages gratuito funziona solo con repository pubblici;
     il testo è comunque già con licenza libera CC BY-NC-SA)
   - Non spuntare nient'altro → **Create repository**.
3. Collega GitHub a Claude, così posso caricare io i file e preparare gli aggiornamenti:
   apri **claude.ai/connect-github**, accedi e autorizza; quando ti chiede dove installare l'app Claude,
   scegli **Only select repositories** → `manuale-claude`.
4. Scrivimi nel thread "fatto GitHub" con il tuo nome utente. Carico io tutti i file.
5. Dopo che ti ho confermato il caricamento: nel repository vai su **Settings → Pages** e in
   **Build and deployment → Source** scegli **GitHub Actions**. Dopo 1–2 minuti il sito è online.

## Parte 2 — Supabase (dove si salvano le recensioni)

Supabase è un database online con piano gratuito. Lo usiamo solo per le recensioni.

1. Vai su **supabase.com** → **Start your project** → accedi con **Continue with GitHub** (nessuna nuova password).
2. **New project**:
   - Name: `manuale-claude`
   - Database password: premi **Generate a password** e salvala nel tuo gestore di password
     (non serve darla a me né a nessuno).
   - Region: **Central EU (Frankfurt)**, così i dati restano in Europa.
   - Piano: **Free** → **Create new project**. Attendi un paio di minuti.
3. Crea la tabella: menu a sinistra **SQL Editor** → **New query** → incolla tutto il contenuto del file
   `supabase/schema.sql` del repository → **Run**. Deve comparire "Success".
4. Prendi i due dati pubblici: in **Project Settings → Data API** copia il **Project URL**
   (tipo `https://abcd1234.supabase.co`); in **Project Settings → API Keys** copia la
   **publishable key** (inizia con `sb_publishable_`). Non copiare mai la **secret key** né la `service_role`.
5. Inseriscile nel sito: su GitHub apri il file `strumenti/static/config.js`, premi la **matita** (Edit),
   incolla l'indirizzo tra le virgolette di `supabaseUrl` e la chiave tra quelle di `supabaseAnonKey`,
   poi **Commit changes**. Il sito si ripubblica da solo in 1–2 minuti e le recensioni si attivano.

   La publishable key è fatta per stare in un sito pubblico: le regole del database permettono ai visitatori
   solo di inviare recensioni e di leggere quelle approvate.

## Parte 3 — Approvare le recensioni

1. In Supabase apri **Table Editor → recensioni**.
2. Ogni riga è un invio. La colonna `tipo` dice se è una **recensione** pubblica o un messaggio **privato**
   per te (segnalazioni di errori, suggerimenti: non vengono mai pubblicati).
3. Per pubblicare una recensione fai doppio clic sulla casella **approvata** e scegli `true`.
   Per eliminarla: tasto destro sulla riga → **Delete row**.

Puoi anche chiedere a me: "mostrami le recensioni da approvare".

## Parte 4 — Gli aggiornamenti settimanali

Ogni lunedì mattina un'attività programmata di Claude:
1. legge le novità ufficiali di Anthropic (changelog, note di rilascio di app, Claude Code e API, annunci);
2. aggiorna i capitoli interessati, l'Appendice E (cronologia) e l'Appendice G (registro delle versioni);
3. ti propone tutto come **pull request**: una pagina su GitHub che mostra cosa cambia, con le fonti.

Tu ricevi un'email da GitHub. Leggi la proposta e:
- se va bene, premi **Merge pull request** → **Confirm merge**: il sito si aggiorna da solo in 1–2 minuti;
- se qualcosa non va, scrivi un commento o dimmelo nel thread e la correggo.

Cosa è automatico: la ricerca delle novità, le modifiche al testo, la pubblicazione dopo il tuo clic.
Cosa decidi tu: ogni modifica pubblicata, e le proposte più grandi (nuovi capitoli, riscritture).
Non è una sincronizzazione in tempo reale: tra un annuncio di Anthropic e il manuale passano al massimo
circa 7 giorni, più il tempo della tua approvazione.

## Parte 5 — Statistiche delle visite (facoltativo)

Il sito non usa cookie. Se vuoi sapere quante persone lo visitano, puoi usare **GoatCounter**, un servizio
gratuito per siti non commerciali che non usa cookie e non raccoglie dati personali (quindi niente banner).

1. Vai su goatcounter.com e crea un account; scegli un codice, per esempio `manuale-claude`.
2. Su GitHub apri `strumenti/static/config.js`, premi la matita e scrivi il codice tra le virgolette di
   `goatcounter: ""` (per esempio `goatcounter: "manuale-claude"`). Premi **Commit changes**.
3. Dopo 1–2 minuti le visite compaiono nella dashboard di GoatCounter. La pagina Privacy del sito
   le menziona già.

## Parte 6 — Un indirizzo tutto tuo (facoltativo, circa 10–15 € l'anno)

All'inizio il sito ha un indirizzo come `tuonome.github.io/manuale-claude`. Se vuoi un indirizzo come
`manualeclaude.it`, devi comprare il dominio presso un registrar (per esempio Aruba, Register.it, Namecheap,
Cloudflare): costa circa 10–15 € l'anno. Il dominio lo compri tu: io non posso fare acquisti.

1. **Verifica il dominio su GitHub** (consigliato, evita che altri lo usino): in alto a destra, foto
   profilo → **Settings** → **Pages** → **Add a domain**, e segui le istruzioni (un record TXT nel DNS).
2. Nel repository: **Settings** → **Pages** → **Custom domain**: scrivi il dominio e premi **Save**.
3. Nel pannello DNS del registrar, cancella i record predefiniti del dominio principale e aggiungi
   quattro record **A** che puntano a:
   `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
4. Per la versione con `www`, aggiungi un record **CNAME** `www` che punta a `tuonome.github.io`
   (senza il nome del repository). GitHub reindirizza da solo tra le due versioni.
5. Quando il DNS è attivo (da pochi minuti fino a 24 ore), torna in **Settings** → **Pages** e spunta
   **Enforce HTTPS**.
6. Scrivimi il nuovo indirizzo: aggiorno `indirizzo` in `sito.json` (serve per la sitemap, l'anteprima
   sui social e il feed RSS) con una pull request.

Con la pubblicazione tramite GitHub Actions, come in questo sito, non serve nessun file `CNAME` nel repository.
Non usare record "jolly" come `*.manualeclaude.it`.

## Parte 7 — La versione inglese

Il sito ha anche la versione inglese completa all'indirizzo `/en/` (pulsante **EN** / **IT** in alto).
Si genera da sola dalla cartella `contenuti-en/`. Gli aggiornamenti settimanali la tengono allineata
all'italiano. Gli schemi (le figure) restano in italiano.

## Costi

Zero. GitHub Pages è gratuito per i repository pubblici. Il piano Free di Supabase basta ampiamente per
le recensioni di un sito come questo. Unico limite da sapere: un progetto gratuito con pochissimo traffico
per 7 giorni viene messo in pausa. Ogni visita a un capitolo legge le recensioni e conta come attività, quindi
con un sito visitato succede di rado; se capita, apri la dashboard di Supabase e premi **Resume project**
(il sito continua a funzionare, mancano solo le recensioni finché non lo riattivi).
L'attività settimanale usa il tuo piano Claude.
