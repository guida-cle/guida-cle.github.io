#!/usr/bin/env python3
"""Genera il sito del Manuale di Claude dai file Markdown.

Uso:  python3 strumenti/build.py [cartella_uscita]   (predefinita: _site)
Richiede: pandoc (3.x) e beautifulsoup4.

Lingue: italiano da contenuti/ (radice del sito) e, se esiste, inglese da contenuti-en/ (sottocartella en/).
"""
import glob, hashlib, html, json, os, random, re, shutil, subprocess, sys, unicodedata
from email.utils import format_datetime
from datetime import date, datetime, timezone
from bs4 import BeautifulSoup, NavigableString

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
STATIC = os.path.join(ROOT, "strumenti", "static")
OUT = os.path.abspath(sys.argv[1]) if len(sys.argv) > 1 else os.path.join(ROOT, "_site")
META = json.load(open(os.path.join(ROOT, "sito.json"), encoding="utf-8"))
BASE = META.get("indirizzo", "").rstrip("/")
# Titoli e descrizioni per i motori di ricerca, per lingua e identificatore di pagina
SEO = json.load(open(os.path.join(ROOT, "seo.json"), encoding="utf-8"))
# Data dell'ultima modifica di ogni pagina, con l'impronta del testo a cui si riferisce
DATE_FILE = os.path.join(ROOT, "date-pagine.json")
DATE = json.load(open(DATE_FILE, encoding="utf-8")) if os.path.exists(DATE_FILE) else {}
ROMAN = {"I": 1, "II": 2, "III": 3, "IV": 4, "V": 5, "VI": 6, "VII": 7, "VIII": 8}
MESI = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto",
        "settembre", "ottobre", "novembre", "dicembre"]

# Percorsi di lettura (Appendice D): elenchi di capitoli
PERCORSI = {
    "neofita": [1, 2, 3, 4, 5, 7, 8, 10, 36, 37],
    "intermedio": [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 20, 21, 22, 26, 30, 34, 35, 36],
    "esperto": [2, 6, 19, 20, 21, 23, 24, 25, 27, 28, 29, 30, 31, 38],
}

LANG = {
    "it": {
        "src": "contenuti", "dir": "", "R": "", "html_lang": "it",
        "part_re": r"Parte ([IVX]+) — (.+)", "app_title": "Appendici", "part_word": "Parte", "part_slug": "parte",
        "app_slug": "appendice", "level_key": "livello", "short_key": "in breve",
        "callouts": [("per esperti", "esperti"), ("attenzione", "attenzione"), ("cautela", "attenzione"),
                     ("limiti", "attenzione"), ("regola", "regola"), ("consiglio", "consiglio"),
                     ("consigli", "consiglio"), ("buone pratiche", "consiglio"), ("alternativa", "consiglio"),
                     ("nota", "nota"), ("esempio", "nota"), ("per chi non", "nota"), ("automazione", "nota")],
        "files": {"index": "index", "prompt": "prompt", "novita": "novita", "recensioni": "recensioni",
                  "note": "note", "privacy": "privacy", "scarica": "scarica", "legale": "informazioni-sull-edizione",
                  "start": "come-usare-questo-manuale"},
    },
    "en": {
        "src": "contenuti-en", "dir": "en", "R": "../", "html_lang": "en",
        "part_re": r"Part ([IVX]+) — (.+)", "app_title": "Appendices", "part_word": "Part", "part_slug": "part",
        "app_slug": "appendix", "level_key": "level", "short_key": "in short",
        "callouts": [("for experts", "esperti"), ("warning", "attenzione"), ("caution", "attenzione"),
                     ("limits", "attenzione"), ("rule", "regola"), ("golden rule", "regola"), ("tip", "consiglio"),
                     ("tips", "consiglio"), ("good practice", "consiglio"), ("alternative", "consiglio"),
                     ("note", "nota"), ("example", "nota"), ("if you have never", "nota"), ("automation", "nota")],
        "files": {"index": "index", "prompt": "prompts", "novita": "updates", "recensioni": "reviews",
                  "note": "notes", "privacy": "privacy", "scarica": "download", "legale": "about-this-edition",
                  "start": "how-to-use-this-manual"},
    },
}

T = {
    "it": {
        "home": "Inizio", "overview": "Panoramica", "all_prompts": "Tutti i prompt", "updates": "Novità e aggiornamenti",
        "reviews": "Recensioni", "notes": "Le mie note", "download": "Scarica PDF e presentazione", "privacy": "Privacy",
        "nav_label": "Indice del manuale", "search": "Cerca nel manuale", "theme": "Cambia tema chiaro o scuro",
        "menu": "Apri l'indice", "skip": "Vai al contenuto", "switch_label": "Read in English",
        "chapter": "Capitolo", "appendix": "Appendice", "appendices": "Appendici", "prompts_n": "prompt da copiare",
        "min": "min di lettura", "on_page": "In questa pagina", "prev": "Precedente", "next": "Successivo",
        "nearby": "Pagine vicine", "prompt": "Prompt", "copy": "Copia", "copy_label": "Copia il testo",
        "search_ph": "Cerca un argomento, una funzione, un prompt…", "close": "Chiudi la ricerca",
        "footer1": "<strong>Guida non ufficiale, non affiliata ad Anthropic.</strong> Claude, Claude Code e Anthropic sono marchi di Anthropic, PBC, citati solo per identificarli.",
        "cookie_prefs": "Preferenze cookie", "footer2": "Testo con licenza", "version": "Versione", "verified": "informazioni verificate al",
        "about": "Informazioni sull'edizione", "mark_read": "Segna come letto", "read_done": "Letto",
        "notes_h": "Le mie note", "notes_p": "Restano salvate solo in questo browser: nessuno le vede tranne te.",
        "notes_ph": "Scrivi qui appunti, idee, prompt personalizzati…", "notes_label": "Le mie note su questo capitolo",
        "rev_h": "Recensioni del capitolo", "rev_vote": "Il tuo voto", "rev_vote_label": "Il tuo voto, da 1 a 5 stelle",
        "rev_name": "Nome (facoltativo)", "rev_text": "Commento", "rev_ph": "Cosa ti è stato utile? Cosa miglioreresti?",
        "rev_private": "Messaggio privato per l'autore (segnalazione di errore o suggerimento, non pubblicato)",
        "rev_send": "Invia",
        "rev_note": "Le recensioni compaiono dopo l'approvazione dell'autore. Non scrivere dati personali. Inviando accetti l'<a href=\"{privacy}.html\">informativa privacy</a>.",
        "quiz_h": "Quiz del capitolo", "quiz_p": "Verifica cosa hai capito: scegli una risposta per ogni domanda.",
        "of5": "su 5", "notfound": "Pagina non trovata",
        "notfound_p": "La pagina che cerchi non esiste o è stata spostata. Prova la <button class=\"link cerca-apri\" type=\"button\">ricerca</button> o torna all'<a href=\"index.html\">inizio</a>.",
    },
    "en": {
        "home": "Home", "overview": "Overview", "all_prompts": "All prompts", "updates": "What's new",
        "reviews": "Reviews", "notes": "My notes", "download": "Download PDF and slides", "privacy": "Privacy",
        "nav_label": "Manual contents", "search": "Search the manual", "theme": "Switch light or dark theme",
        "menu": "Open contents", "skip": "Skip to content", "switch_label": "Leggi in italiano",
        "chapter": "Chapter", "appendix": "Appendix", "appendices": "Appendices", "prompts_n": "prompts to copy",
        "min": "min read", "on_page": "On this page", "prev": "Previous", "next": "Next",
        "nearby": "Nearby pages", "prompt": "Prompt", "copy": "Copy", "copy_label": "Copy the text",
        "search_ph": "Search a topic, a feature, a prompt…", "close": "Close search",
        "footer1": "<strong>Unofficial guide, not affiliated with Anthropic.</strong> Claude, Claude Code and Anthropic are trademarks of Anthropic, PBC, mentioned only to identify them.",
        "cookie_prefs": "Cookie preferences", "footer2": "Text licensed under", "version": "Version", "verified": "information checked on",
        "about": "About this edition", "mark_read": "Mark as read", "read_done": "Read",
        "notes_h": "My notes", "notes_p": "Saved only in this browser: nobody else can see them.",
        "notes_ph": "Write notes, ideas, your own prompts…", "notes_label": "My notes on this chapter",
        "rev_h": "Chapter reviews", "rev_vote": "Your rating", "rev_vote_label": "Your rating, 1 to 5 stars",
        "rev_name": "Name (optional)", "rev_text": "Comment", "rev_ph": "What helped you? What would you improve?",
        "rev_private": "Private message to the author (error report or suggestion, not published)",
        "rev_send": "Send",
        "rev_note": "Reviews appear after the author approves them. Do not include personal data. By sending you accept the <a href=\"{privacy}.html\">privacy notice</a>.",
        "quiz_h": "Chapter quiz", "quiz_p": "Check what you learned: pick one answer for each question.",
        "of5": "out of 5", "notfound": "Page not found",
        "notfound_p": "The page you are looking for does not exist or has moved. Try <button class=\"link cerca-apri\" type=\"button\">search</button> or go back <a href=\"index.html\">home</a>.",
    },
}


def slugify(s):
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode()
    s = re.sub(r"[^a-zA-Z0-9]+", "-", s.lower()).strip("-")
    return s[:60].rstrip("-")


def esc(s):
    return html.escape(s or "", quote=True)


def page_id(p):
    """Identificatore uguale in tutte le lingue: note, progressi e recensioni lo usano."""
    if p["kind"] == "chapter":
        return f"cap-{p['num']:02d}"
    if p["kind"] == "appendix":
        return f"app-{p['label'].lower()}"
    if p["kind"] == "part":
        return f"parte-{p['part']['num']}"
    return p.get("special", p["slug"])


def testo_hash(testo):
    """Impronta di un testo, senza badare a spazi e a capo."""
    return hashlib.sha256(" ".join(testo.split()).encode("utf-8")).hexdigest()[:12]


def data_modifica(chiave, testo):
    """Data (AAAA-MM-GG) dell'ultima modifica: cambia solo se cambia il testo della pagina."""
    h = testo_hash(testo)
    if DATE.get(chiave, {}).get("h") != h:
        DATE[chiave] = {"h": h, "d": date.today().isoformat()}
    return DATE[chiave]["d"]


# ---------------------------------------------------------------- lettura
def read_sources(src):
    lines = []
    for f in sorted(glob.glob(os.path.join(src, "[0-9]*.md"))):
        t = open(f, encoding="utf-8").read()
        t = re.sub(r"\A---\n.*?\n---\n", "", t, flags=re.S)
        lines += t.split("\n") + [""]
    return lines


def split_pages(lines, L):
    pages, cur, fence, part = [], None, False, None
    first_page = True
    for l in lines:
        if l.startswith("```"):
            fence = not fence
        new = None
        if not fence:
            m1 = re.match(r"^# (.+)$", l)
            m2 = re.match(r"^## ((\d+)|([A-G]))\. (.+)$", l)
            if m1:
                title = m1.group(1).strip()
                mp = re.match(L["part_re"], title)
                if mp:
                    part = {"num": ROMAN[mp.group(1)], "roman": mp.group(1), "name": mp.group(2), "title": title}
                    new = {"kind": "part", "title": title, "part": part, "slug": f"{L['part_slug']}-{part['num']}", "level": 1}
                elif title == L["app_title"]:
                    part = {"num": 9, "roman": "", "name": title, "title": title}
                    new = {"kind": "part", "title": title, "part": part, "slug": slugify(title), "level": 1}
                else:
                    part = None
                    special = "legale" if first_page else "start"
                    first_page = False
                    new = {"kind": "page", "title": title, "part": None, "slug": L["files"][special],
                           "special": special, "level": 1}
            elif m2:
                if m2.group(2):
                    n = int(m2.group(2))
                    new = {"kind": "chapter", "num": n, "label": str(n), "title": m2.group(4).strip(),
                           "part": part, "slug": f"{n:02d}-{slugify(m2.group(4))}", "level": 2}
                else:
                    a = m2.group(3)
                    new = {"kind": "appendix", "num": a, "label": a, "title": m2.group(4).strip(), "part": part,
                           "slug": f"{L['app_slug']}-{a.lower()}-{slugify(m2.group(4))}", "level": 2}
        if new:
            cur = dict(new, md=[])
            pages.append(cur)
            continue
        if cur is not None:
            cur["md"].append(l)
    return pages


def pandoc(md, shift):
    r = subprocess.run(["pandoc", "-f", "markdown", "-t", "html5", "--no-highlight",
                        f"--shift-heading-level-by={shift}"],
                       input=md, capture_output=True, text=True, check=True)
    return r.stdout


# --------------------------------------------------------------- glossario
def read_glossary(pages):
    g = next((p for p in pages if p.get("label") == "A"), None)
    terms = {}
    if not g:
        return terms
    for l in g["md"]:
        m = re.match(r"^\| \*\*(.+?)\*\* \| (.+?) \|$", l.strip())
        if m:
            terms[m.group(1)] = re.sub(r"\*\*|`", "", m.group(2))
    return terms


def add_glossary(soup, terms, skip_title):
    """Segna la prima comparsa di ogni termine del glossario con la sua definizione."""
    if not terms:
        return
    used = set()
    pats = []
    for t in sorted(terms, key=len, reverse=True):
        if len(t) < 3 or t.lower() in skip_title.lower():
            continue
        flags = 0 if t.isupper() else re.I
        pats.append((t, re.compile(r"(?<![\w-])(" + re.escape(t) + r")(?![\w-])", flags)))
    skip_tags = ["pre", "code", "a", "h1", "h2", "h3", "h4", "th", "figcaption", "span", "button", "label", "summary"]
    for node in list(soup.find_all(string=True)):
        if not node.strip() or node.find_parent(skip_tags) or not node.find_parent(["p", "li", "td"]):
            continue
        cur = node
        while True:
            text = str(cur)
            best = None
            for t, rx in pats:
                if t in used:
                    continue
                m = rx.search(text)
                if m and (best is None or m.start() < best[1].start()):
                    best = (t, m)
            if not best:
                break
            t, m = best
            used.add(t)
            span = soup.new_tag("span", attrs={"class": "gloss", "tabindex": "0", "data-def": terms[t]})
            span.string = m.group(1)
            before, after = NavigableString(text[:m.start()]), NavigableString(text[m.end():])
            cur.replace_with(before, span, after)
            cur = after


# ------------------------------------------------- rimandi tra capitoli
RIMANDO = re.compile(r"\b(?:capitol[oi]|chapters?|appendic[ei]|appendix|appendices)\s+"
                     r"((?:\d{1,2}|[A-G])\b(?:(?:\s*[,–-]\s*|\s+(?:e|and|o|or)\s+)(?:\d{1,2}|[A-G])\b)*)", re.I)


def add_links(soup, page, slugs):
    """Trasforma «capitolo 6» o «Appendice C» in un link alla pagina. Salta esempi, prompt e codice."""
    for node in list(soup.find_all(string=RIMANDO)):
        if node.find_parent(["pre", "code", "a", "em", "h1", "h2", "h3", "h4", "figcaption"]):
            continue
        text, pos, out = str(node), 0, []
        for m in RIMANDO.finditer(text):
            if text[:m.start()].rstrip(" ")[-1:] in ('"', "“", "«"):
                continue  # titolo di esempio tra virgolette
            singolo = re.fullmatch(r"\d{1,2}|[A-G]", m.group(1))
            for n in re.finditer(r"\d{1,2}|\b[A-G]\b", m.group(1)):
                pid = f"cap-{int(n.group()):02d}" if n.group().isdigit() else f"app-{n.group().lower()}"
                if pid not in slugs or pid == page_id(page):
                    continue
                a = m.start() if singolo else m.start(1) + n.start()
                b = m.start(1) + n.end()
                link = soup.new_tag("a", attrs={"href": slugs[pid] + ".html"})
                link.string = text[a:b]
                out += [NavigableString(text[pos:a]), link]
                pos = b
        if out:
            node.replace_with(*out, NavigableString(text[pos:]))


# --------------------------------------------------------------- arricchire
def enrich(fragment, page, L, terms, t, slugs):
    soup = BeautifulSoup(fragment, "html.parser")
    for img in soup.find_all("img"):
        img["src"] = L["R"] + "img/" + os.path.basename(img.get("src", ""))
        img["loading"] = "lazy"
        for a in ("style", "width", "height"):
            img.attrs.pop(a, None)
    for fig in soup.find_all("figure"):
        fig["class"] = fig.get("class", []) + ["schema"]
    for tb in soup.find_all("table"):
        tb.wrap(soup.new_tag("div", attrs={"class": "tabella"}))
    for p in soup.find_all("p", recursive=False):
        s = p.find("strong")
        if not s or p.contents[0] != s:
            continue
        key = s.get_text().strip().rstrip(":").lower()
        if key == L["level_key"]:
            page["livello"] = p.get_text().split(":", 1)[1].strip().rstrip(".")
            p.decompose()
        elif key == L["short_key"]:
            p["class"] = ["in-breve"]
    for bq in soup.find_all("blockquote"):
        first = bq.find("strong")
        lead = (first.get_text() if first else bq.get_text(" ", strip=True)[:30]).lower().strip(" .:")
        kind = "citazione"
        for k, cls in L["callouts"]:
            if lead.startswith(k):
                kind = cls
                break
        bq.name = "aside"
        bq["class"] = ["riquadro", "riquadro-" + kind]
    prompts = []
    for pre in soup.find_all("pre"):
        code = pre.find("code")
        lang = ""
        for el in (code, pre):
            if el is not None and el.get("class"):
                cl = [c for c in el["class"] if c != "sourceCode"]
                if cl:
                    lang = cl[0]
                    break
        is_prompt = lang == ""
        wrap = soup.new_tag("div", attrs={"class": "copiabile " + ("prompt" if is_prompt else "codice")})
        head = soup.new_tag("div", attrs={"class": "copiabile-testa"})
        lab = soup.new_tag("span")
        lab.string = t["prompt"] if is_prompt else {"bash": "Terminal" if L["html_lang"] == "en" else "Terminale",
                                                    "json": "JSON", "python": "Python", "markdown": "Markdown"}.get(lang, lang.capitalize())
        btn = soup.new_tag("button", attrs={"class": "copia", "type": "button", "aria-label": t["copy_label"]})
        btn.string = t["copy"]
        head.append(lab)
        head.append(btn)
        pre.wrap(wrap)
        wrap.insert(0, head)
        h = pre.find_previous(["h2", "h3", "h4"])
        if is_prompt:
            prompts.append({"testo": pre.get_text().strip("\n"), "sezione": h.get_text() if h else "",
                            "ancora": h.get("id", "") if h else ""})
    add_links(soup, page, slugs)
    if page["kind"] in ("chapter", "page", "part"):
        add_glossary(soup, terms, page.get("title", ""))
    return soup, prompts


def sections_for_search(soup, page, heading):
    out, cur = [], {"t": "", "a": "", "x": []}
    for el in soup.children:
        name = getattr(el, "name", None)
        if name in ("h2", "h3"):
            out.append(cur)
            cur = {"t": el.get_text(" ", strip=True), "a": el.get("id", ""), "x": []}
        elif name:
            cur["x"].append(el.get_text(" ", strip=True))
    out.append(cur)
    res = []
    for s in out:
        txt = re.sub(r"\s+", " ", " ".join(s["x"])).strip()
        if not txt and not s["t"]:
            continue
        res.append({"p": page["slug"], "c": heading, "t": s["t"], "a": s["a"], "x": txt[:1800]})
    return res


# ------------------------------------------------------------------ pagine
class Site:
    def __init__(self, code):
        self.code = code
        self.L = LANG[code]
        self.t = T[code]
        self.out = os.path.join(OUT, self.L["dir"])
        self.F = self.L["files"]
        self.pages, self.prompts, self.search = [], [], []
        self.other = None

    def m(self, key):
        """Valore di sito.json nella lingua giusta."""
        if self.code != "it" and key in META.get(self.code, {}):
            return META[self.code][key]
        return META[key]

    def heading(self, p):
        if p["kind"] == "chapter":
            return f"{p['num']}. {p['title']}"
        if p["kind"] == "appendix":
            return f"{self.t['appendix']} {p['label']}. {p['title']}"
        return p["title"]

    def short(self, p):
        return p["part"]["title"] if p["kind"] == "part" else self.heading(p)

    def write(self, name, text):
        os.makedirs(self.out, exist_ok=True)
        with open(os.path.join(self.out, name), "w", encoding="utf-8") as f:
            f.write(text)

    def counterpart(self, pid):
        o = self.other
        for p in o.pages:
            if page_id(p) == pid:
                return p["slug"]
        for k, v in self.F.items():
            if v == pid or k == pid:
                return o.F[k]
        return "index"

    def level_badge(self, lvl):
        if not lvl:
            return ""
        first = slugify(lvl.split()[0].rstrip(","))
        cls = {"beginner": "base", "intermediate": "intermedio", "advanced": "avanzato", "all": "tutti"}.get(first, first)
        return f'<span class="livello livello-{cls}">{esc(lvl)}</span>'

    def nav(self, current):
        t, F = self.t, self.F
        out = [f'<nav class="indice" aria-label="{t["nav_label"]}">',
               f'<a class="nav-home{" attivo" if current == "index" else ""}" href="index.html">{t["home"]}</a>']
        groups = []
        for p in self.pages:
            if p.get("special") == "start":
                out.append(f'<a class="nav-pagina{" attivo" if current == p["slug"] else ""}" href="{p["slug"]}.html">{esc(p["title"])}</a>')
            elif p["kind"] == "part":
                groups.append([p, []])
            elif groups and p["kind"] in ("chapter", "appendix"):
                groups[-1][1].append(p)
        for part, children in groups:
            open_ = current == part["slug"] or any(c["slug"] == current for c in children)
            lab = part["part"]["name"] if part["part"]["roman"] == "" else f"{part['part']['roman']}. {part['part']['name']}"
            out.append(f'<details class="nav-parte"{" open" if open_ else ""}><summary>{esc(lab)}</summary>')
            out.append(f'<a class="nav-cap{" attivo" if current == part["slug"] else ""}" href="{part["slug"]}.html"><span class="n"></span><span class="nav-tit">{t["overview"]}</span></a>')
            for c in children:
                out.append(f'<a class="nav-cap{" attivo" if current == c["slug"] else ""}" href="{c["slug"]}.html" data-id="{page_id(c)}">'
                           f'<span class="n">{esc(c["label"])}</span><span class="nav-tit">{esc(c["title"])}</span></a>')
            out.append("</details>")
        extra = [("prompt", t["all_prompts"]), ("novita", t["updates"]), ("recensioni", t["reviews"]),
                 ("note", t["notes"]), ("scarica", t["download"]), ("privacy", t["privacy"])]
        out.append('<div class="nav-extra">' + "".join(
            f'<a href="{F[k]}.html"{" class=attivo" if current == F[k] else ""}>{esc(v)}</a>' for k, v in extra) + "</div></nav>")
        return "\n".join(out)

    def url(self, slug):
        # La home ha un solo indirizzo ufficiale, quello con la barra finale.
        return f"{BASE}/{self.L['dir'] + '/' if self.L['dir'] else ''}" + ("" if slug == "index" else f"{slug}.html")

    def seo(self, pid):
        """Titolo e descrizione per i motori di ricerca, da seo.json (None se mancano)."""
        chiave = next((k for k, v in self.F.items() if v == pid), pid)
        voce = SEO.get(self.code, {}).get(chiave)
        if not voce:
            return None
        n = {"{prompt}": str(len(self.prompts)),
             "{capitoli}": str(sum(1 for p in self.pages if p["kind"] == "chapter"))}
        return tuple(re.sub(r"\{prompt\}|\{capitoli\}", lambda m: n[m.group()], voce[k]) for k in ("titolo", "descrizione"))

    def json_ld(self, pid, slug, titolo, descrizione):
        """Dati strutturati schema.org: sito (home), articolo (capitoli e appendici), percorso di navigazione."""
        if not BASE or pid in ("404", "offline", "note"):
            return ""
        autore = {"@type": "Person", "name": META["autore"], "url": self.url(self.F["legale"])}
        lingua, home = self.L["html_lang"], self.url("index")
        if pid == "index":
            dati = [{"@type": "WebSite", "name": self.m("titolo_breve"), "alternateName": self.m("titolo"), "url": home,
                     "description": descrizione, "inLanguage": lingua, "author": autore,
                     "license": "https://creativecommons.org/licenses/by-nc-sa/4.0/"}]
        else:
            p = next((x for x in self.pages if x["slug"] == slug), None)
            passi = [(self.t["home"], home)]
            if p and p["kind"] in ("chapter", "appendix") and p.get("part"):
                ps = next(x for x in self.pages if x["kind"] == "part" and x["part"] is p["part"])
                passi.append((ps["part"]["name"], self.url(ps["slug"])))
            passi.append((p["part"]["name"] if p and p["kind"] == "part" else p["title"] if p else titolo, self.url(slug)))
            dati = [{"@type": "BreadcrumbList", "itemListElement": [
                {"@type": "ListItem", "position": i, "name": n, "item": u} for i, (n, u) in enumerate(passi, 1)]}]
            if p and p["kind"] in ("chapter", "appendix"):
                dati.insert(0, {"@type": "Article", "headline": p["title"], "description": descrizione,
                                "image": f"{BASE}/og.png", "author": autore, "inLanguage": lingua,
                                "datePublished": META["prima_pubblicazione"], "dateModified": p["data"],
                                "mainEntityOfPage": self.url(slug), "isAccessibleForFree": True,
                                "license": "https://creativecommons.org/licenses/by-nc-sa/4.0/"})
        testo = json.dumps({"@context": "https://schema.org", "@graph": dati}, ensure_ascii=False, separators=(",", ":"))
        return '<script type="application/ld+json">' + testo.replace("<", "\\u003c") + "</script>\n"

    def shell(self, title, body, current, desc="", pid=None):
        t, R = self.t, self.L["R"]
        pid = pid or current
        name = self.m("titolo_breve")
        full = f"{title} · {name}" if current != "index" else self.m("titolo")
        desc = desc or self.m("descrizione")
        if self.seo(pid):
            full, desc = self.seo(pid)
        d = esc(desc)
        json_ld = self.json_ld(pid, current, title, desc)
        robots = '<meta name="robots" content="noindex">\n' if pid in (self.F["note"], "note") else ""
        head_extra, switch = "", ""
        if self.other:
            other = self.counterpart(pid)
            other_href = ("en/" if self.code == "it" else "../") + other + ".html"
            switch = (f'<a class="lingua" href="{other_href}" hreflang="{self.other.code}" lang="{self.other.code}" '
                      f'aria-label="{t["switch_label"]}">{"EN" if self.code == "it" else "IT"}</a>')
            if BASE:
                me, ot = self.url(current), self.other.url(other)
                head_extra = (f'<link rel="canonical" href="{me}">\n<link rel="alternate" hreflang="{self.code}" href="{me}">\n'
                              f'<link rel="alternate" hreflang="{self.other.code}" href="{ot}">')
        og_img = (BASE + "/og.png") if BASE else R + "og.png"
        feed = R + "feed.xml"
        gv = META.get("google_site_verification", "")
        google_meta = f'<meta name="google-site-verification" content="{esc(gv)}" />\n' if gv else ""
        gtag_id = google_tag_id()
        google_tag = (GOOGLE_TAG.replace("__ID__", gtag_id) + "\n") if gtag_id else ""
        body_tag = ' data-tag-google="1"' if gtag_id else ""
        cookie_link = f' · <button type="button" class="link preferenze-cookie">{t["cookie_prefs"]}</button>' if gtag_id else ""
        return f"""<!DOCTYPE html>
<html lang="{self.L['html_lang']}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(full)}</title>
<meta name="description" content="{d}">
<meta name="author" content="{esc(META['autore'])}">
<meta property="og:type" content="website">
<meta property="og:title" content="{esc(full)}">
<meta property="og:description" content="{d}">
<meta property="og:image" content="{og_img}">
<meta property="og:locale" content="{'it_IT' if self.code == 'it' else 'en_US'}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#C15F3C">
{robots}{google_tag}{google_meta}{head_extra}
{json_ld}<link rel="icon" href="{R}favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="{R}icona-192.png">
<link rel="manifest" href="{R}manifest.webmanifest">
<link rel="alternate" type="application/rss+xml" title="{esc(name)}" href="{feed}">
<link rel="stylesheet" href="{R}stile.css?v={META['build']}">
<script>try{{var t=localStorage.getItem('tema');if(t)document.documentElement.dataset.tema=t}}catch(e){{}}</script>
</head>
<body data-pagina="{esc(pid)}" data-radice="{R}"{body_tag}>
<a class="salta" href="#contenuto">{t['skip']}</a>
<header class="testata">
  <button class="menu" type="button" aria-label="{t['menu']}" aria-expanded="false"><span></span><span></span><span></span></button>
  <a class="marchio" href="index.html"><span class="marchio-segno" aria-hidden="true">M</span><span>{esc(name)}</span></a>
  <button class="cerca-apri" type="button" aria-label="{t['search']}"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg><span>{t['search']}</span><kbd>/</kbd></button>
  {switch}
  <button class="tema" type="button" aria-label="{t['theme']}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z"/></svg></button>
</header>
<div class="disposizione">
<aside class="laterale">{self.nav(current)}</aside>
<main id="contenuto" class="contenuto">
{body}
</main>
</div>
<footer class="piede">
  <p>{t['footer1']}</p>
  <p>© {META['anno']} {esc(META['autore'])} · {t['footer2']} <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/{'deed.it' if self.code == 'it' else ''}" rel="license">CC BY-NC-SA 4.0</a> · {t['version']} {esc(META['versione'])}, {t['verified']} {esc(self.m('verificato_al'))} · <a href="{self.F['legale']}.html">{t['about']}</a> · <a href="{self.F['privacy']}.html">{t['privacy']}</a>{cookie_link} · <a href="{feed}">RSS</a></p>
</footer>
<div class="cerca" hidden role="dialog" aria-modal="true" aria-label="{t['search']}">
  <div class="cerca-box">
    <input type="search" placeholder="{t['search_ph']}" aria-label="{t['search']}" autocomplete="off">
    <button type="button" class="cerca-chiudi" aria-label="{t['close']}">Esc</button>
    <div class="cerca-risultati" role="listbox"></div>
  </div>
</div>
<div class="avviso" role="status" aria-live="polite"></div>
<script src="{R}config.js?v={META['build']}"></script>
<script src="{R}app.js?v={META['build']}"></script>
</body>
</html>
"""

    def review_form(self, prefix, rows=3):
        t = self.t
        stars = "".join(f'<input type="radio" name="voto" id="{prefix}{i}" value="{i}"><label for="{prefix}{i}" title="{i} {t["of5"]}">★</label>'
                        for i in range(5, 0, -1))
        return f"""<form class="recensione-form">
      <span class="voto-etichetta">{t['rev_vote']}</span>
      <fieldset class="stelle" aria-label="{t['rev_vote_label']}">{stars}</fieldset>
      <label>{t['rev_name']}<input name="nome" maxlength="40" autocomplete="nickname"></label>
      <label>{t['rev_text']}<textarea name="testo" maxlength="1500" rows="{rows}" required placeholder="{t['rev_ph']}"></textarea></label>
      <label class="tipo"><input type="checkbox" name="privato"> {t['rev_private']}</label>
      <input class="trappola" name="sito_web" tabindex="-1" autocomplete="off" aria-hidden="true">
      <button type="submit">{t['rev_send']}</button>
      <p class="piccolo">{t['rev_note'].format(privacy=self.F['privacy'])}</p>
    </form>"""

    def interact(self, p, quiz):
        t, pid = self.t, page_id(p)
        q = ""
        if quiz:
            q = (f'<div class="blocco-quiz" data-id="{pid}"><h2>{t["quiz_h"]}</h2><p class="piccolo">{t["quiz_p"]}</p>'
                 f'<script type="application/json" class="quiz-dati">{json.dumps(quiz, ensure_ascii=False).replace("<", "\\u003c")}</script>'
                 '<div class="quiz"></div></div>')
        return f"""
<div class="letto-riga"><button class="letto-btn" type="button" data-id="{pid}" aria-pressed="false"><span class="spunta" aria-hidden="true">✓</span> <span class="letto-testo">{t['mark_read']}</span></button></div>
<section class="interazioni" id="note-e-recensioni" aria-label="{t['notes_h']}">
  {q}
  <div class="blocco-note">
    <h2>{t['notes_h']}</h2>
    <p class="piccolo">{t['notes_p']}</p>
    <textarea class="nota-testo" rows="5" placeholder="{t['notes_ph']}" aria-label="{t['notes_label']}"></textarea>
    <div class="nota-stato piccolo"></div>
  </div>
  <div class="blocco-recensioni" data-pagina="{pid}">
    <h2>{t['rev_h']}</h2>
    <div class="recensioni-media"></div>
    <div class="recensioni-lista"></div>
    {self.review_form("v" + pid + "-")}
  </div>
</section>"""

    def load(self):
        self.pages = split_pages(read_sources(os.path.join(ROOT, self.L["src"])), self.L)
        self.terms = read_glossary(self.pages)
        qpath = os.path.join(ROOT, "quiz", f"{self.code}.json")
        self.quiz = json.load(open(qpath, encoding="utf-8")) if os.path.exists(qpath) else {}
        for cap, domande in self.quiz.items():  # mescola le risposte in modo stabile
            for i, d in enumerate(domande):
                giusta = d["o"][d["c"]]
                random.Random(f"{cap}-{i}").shuffle(d["o"])
                d["c"] = d["o"].index(giusta)
        slugs = {page_id(p): p["slug"] for p in self.pages}
        for p in self.pages:
            md = "\n".join(p["md"]).strip("\n")
            p["data"] = data_modifica(f"{self.code}/{page_id(p)}", p["title"] + "\n" + md)
            frag = pandoc(md, -1 if p["level"] == 2 else 0) if md else ""
            soup, prompts = enrich(frag, p, self.L, self.terms, self.t, slugs)
            p["html"] = str(soup)
            p["toc"] = [(h.get("id"), h.get_text(" ", strip=True)) for h in soup.find_all("h2") if h.get("id")]
            p["n_prompt"] = len(prompts)
            hd = self.heading(p)
            self.search += sections_for_search(soup, p, hd)
            for pr in prompts:
                pr.update({"pagina": p["slug"], "capitolo": hd})
            self.prompts += prompts
            p["riassunto"] = ""
            for para in soup.find_all("p"):
                if "in-breve" in (para.get("class") or []):
                    p["riassunto"] = para.get_text(" ", strip=True).split(":", 1)[-1].strip()
                    break
            if not p["riassunto"]:
                first = soup.find("p")
                if first:
                    p["riassunto"] = first.get_text(" ", strip=True)[:220]

    def build(self):
        t = self.t
        reading = [p for p in self.pages if p.get("special") != "legale"]
        for p in self.pages:
            idx = reading.index(p) if p in reading else -1
            prev_ = reading[idx - 1] if idx > 0 else None
            next_ = reading[idx + 1] if 0 <= idx < len(reading) - 1 else None
            crumbs = f'<a href="index.html">{t["home"]}</a>'
            if p["kind"] in ("chapter", "appendix") and p.get("part"):
                ps = next(x for x in self.pages if x["kind"] == "part" and x["part"] is p["part"])
                crumbs += f' › <a href="{ps["slug"]}.html">{esc(p["part"]["title"])}</a>'
            meta = []
            if p.get("livello"):
                meta.append(self.level_badge(p["livello"]))
            if p["n_prompt"]:
                meta.append(f'<span class="meta-voce">{p["n_prompt"]} {t["prompts_n"]}</span>')
            words = len(re.sub("<[^>]+>", " ", p["html"]).split())
            if words > 120:
                meta.append(f'<span class="meta-voce">{max(1, round(words / 200))} {t["min"]}</span>')
            if p["kind"] in ("chapter", "appendix"):
                meta.append(f'<span class="meta-voce letto-segno" hidden>✓ {t["read_done"]}</span>')
            meta.append('<span class="voto-medio" hidden></span>')
            toc = ""
            if len(p["toc"]) > 2:
                toc = (f'<details class="sommario" open><summary>{t["on_page"]}</summary><ol>' +
                       "".join(f'<li><a href="#{esc(a)}">{esc(x)}</a></li>' for a, x in p["toc"]) + "</ol></details>")
            body = [f'<div class="briciole">{crumbs}</div>', '<article class="testo">']
            if p["kind"] == "part":
                eyebrow = f'{self.L["part_word"]} {p["part"]["roman"]}' if p["part"]["roman"] else t["appendices"]
                body.append(f'<p class="sopratitolo">{eyebrow}</p><h1>{esc(p["part"]["name"])}</h1>')
            elif p["kind"] == "chapter":
                body.append(f'<p class="sopratitolo">{t["chapter"]} {p["num"]}</p><h1>{esc(p["title"])}</h1>')
            elif p["kind"] == "appendix":
                body.append(f'<p class="sopratitolo">{t["appendix"]} {p["label"]}</p><h1>{esc(p["title"])}</h1>')
            else:
                body.append(f'<h1>{esc(p["title"])}</h1>')
            body += [f'<div class="meta">{"".join(meta)}</div>', toc, p["html"]]
            if p["kind"] == "part":
                kids = [c for c in self.pages if c["kind"] in ("chapter", "appendix") and c.get("part") is p["part"]]
                body.append('<div class="schede">' + "".join(
                    f'<a class="scheda" href="{c["slug"]}.html" data-id="{page_id(c)}"><span class="scheda-n">{esc(c["label"])}</span>'
                    f'<strong>{esc(c["title"])}</strong>{self.level_badge(c.get("livello", ""))}'
                    f'<span class="scheda-testo">{esc(c["riassunto"][:180])}</span></a>' for c in kids) + "</div>")
            body.append("</article>")
            if p["kind"] in ("chapter", "appendix"):
                body.append(self.interact(p, self.quiz.get(str(p["num"])) if p["kind"] == "chapter" else None))
            nav = f'<nav class="avanti-indietro" aria-label="{t["nearby"]}">'
            nav += (f'<a class="indietro" href="{prev_["slug"]}.html"><span>{t["prev"]}</span>{esc(self.short(prev_))}</a>' if prev_ else "<span></span>")
            nav += (f'<a class="avanti" href="{next_["slug"]}.html"><span>{t["next"]}</span>{esc(self.short(next_))}</a>' if next_ else "<span></span>")
            body.append(nav + "</nav>")
            self.write(p["slug"] + ".html", self.shell(self.heading(p), "\n".join(body), p["slug"], p["riassunto"], page_id(p)))

        for fn in (build_home, build_prompts, build_novita, build_recensioni, build_note, build_scarica, build_privacy):
            fn(self)
        self.write("404.html", self.shell(t["notfound"], f'<article class="testo"><h1>{t["notfound"]}</h1><p>{t["notfound_p"]}</p></article>', "404"))
        with open(os.path.join(self.out, "cerca.json"), "w", encoding="utf-8") as f:
            json.dump(self.search, f, ensure_ascii=False, separators=(",", ":"))
        with open(os.path.join(self.out, "pagine.json"), "w", encoding="utf-8") as f:
            json.dump({page_id(p): {"t": self.heading(p), "u": p["slug"]} for p in self.pages}, f, ensure_ascii=False)


# ------------------------------------------------------------ pagine speciali
def load_updates():
    path = os.path.join(ROOT, "aggiornamenti.json")
    return json.load(open(path, encoding="utf-8")) if os.path.exists(path) else []


def tr(a, key, code):
    return a.get(key + "_en") if code == "en" and a.get(key + "_en") else a.get(key, "")


def chapter_slug(s, n):
    return next(x["slug"] for x in s.pages if x["kind"] == "chapter" and x["num"] == n)


HOME = {
    "it": {
        "eyebrow": "Guida non ufficiale · Versione {v} · aggiornata al {d}",
        "lead": "{c} capitoli, {p} prompt pronti da copiare e compilare, 22 schemi, un quiz e un ripasso per ogni capitolo. Dal primo messaggio a Claude fino a Claude Code, alle API e agli agenti.",
        "start": "Inizia a leggere", "find": "Cerca un argomento", "browse": "Sfoglia i prompt",
        "where": "Da dove parto?", "paths_note": 'Percorsi completi nell\'<a href="{D}.html">Appendice D</a> · Scheda da stampare nell\'<a href="{F}.html">Appendice F</a>',
        "paths": [("neofita", "base", "Base", "Non ho mai usato Claude", "Le basi, i piani, il prompting, Progetti e memoria: circa 3 ore."),
                  ("intermedio", "intermedio", "Intermedio", "Lo uso, ma voglio di più", "Prompting completo, la suite, connettori, Skills e agenti: circa 6 ore."),
                  ("esperto", "avanzato", "Avanzato", "Voglio automatizzare e programmare", "MCP, Claude Code, API, Agent SDK e i campi tecnici.")],
        "parts": "Le parti del manuale", "chapters": "Capitoli", "apps": "Appendici A–G", "progress": "Il tuo avanzamento",
        "upd_h": "Sempre aggiornato", "upd_p": "Anthropic rilascia novità quasi ogni settimana. Ogni lunedì il manuale viene confrontato con le note di rilascio ufficiali e le modifiche approvate dall'autore compaiono qui.",
        "upd_a": "Tutte le novità →", "rev_h": "Dì la tua",
        "rev_p": "In fondo a ogni capitolo puoi lasciare una recensione con le stelle, segnalare un errore all'autore o prendere note personali.",
        "rev_a": "Leggi le recensioni →", "dl_h": "Leggilo dove vuoi",
        "dl_p": "Scarica il manuale in PDF o la presentazione, oppure installa il sito sul telefono: funziona anche offline.",
        "dl_a": "Scarica →", "new": "Novità",
    },
    "en": {
        "eyebrow": "Unofficial guide · Version {v} · updated {d}",
        "lead": "{c} chapters, {p} ready-to-fill prompts, 22 diagrams, a quiz and a review for every chapter. From your first message to Claude all the way to Claude Code, the API and agents.",
        "start": "Start reading", "find": "Search a topic", "browse": "Browse prompts",
        "where": "Where do I start?", "paths_note": 'Full reading paths in <a href="{D}.html">Appendix D</a> · Printable cheat sheet in <a href="{F}.html">Appendix F</a>',
        "paths": [("neofita", "base", "Beginner", "I have never used Claude", "Basics, plans, prompting, Projects and memory: about 3 hours."),
                  ("intermedio", "intermedio", "Intermediate", "I use it, but want more", "Full prompting, the suite, connectors, Skills and agents: about 6 hours."),
                  ("esperto", "avanzato", "Advanced", "I want to automate and code", "MCP, Claude Code, API, Agent SDK and technical fields.")],
        "parts": "Parts of the manual", "chapters": "Chapters", "apps": "Appendices A–G", "progress": "Your progress",
        "upd_h": "Always up to date", "upd_p": "Anthropic ships something new almost every week. Every Monday the manual is checked against the official release notes, and the changes approved by the author appear here.",
        "upd_a": "All updates →", "rev_h": "Have your say",
        "rev_p": "At the end of each chapter you can leave a star review, report an error to the author or take private notes.",
        "rev_a": "Read the reviews →", "dl_h": "Read it anywhere",
        "dl_p": "Download the manual as a PDF (in Italian) or the slides, or install the site on your phone: it also works offline.",
        "dl_a": "Download →", "new": "New",
    },
}


def build_home(s):
    x, code = HOME[s.code], s.code
    chapters = [p for p in s.pages if p["kind"] == "chapter"]
    cards = []
    for pt in [p for p in s.pages if p["kind"] == "part"]:
        kids = [c for c in s.pages if c["kind"] in ("chapter", "appendix") and c.get("part") is pt["part"]]
        rng = f"{x['chapters']} {kids[0]['label']}–{kids[-1]['label']}" if kids and kids[0]["kind"] == "chapter" else x["apps"]
        ids = " ".join(page_id(c) for c in kids if c["kind"] == "chapter")
        cards.append(f'<a class="parte-card" href="{pt["slug"]}.html" data-ids="{ids}"><span class="parte-num">{pt["part"]["roman"] or "+"}</span>'
                     f'<strong>{esc(pt["part"]["name"])}</strong><span class="piccolo">{rng}</span><span class="barra" hidden><span></span></span></a>')
    D = next(p["slug"] for p in s.pages if p.get("label") == "D")
    Fp = next(p["slug"] for p in s.pages if p.get("label") == "F")
    agg = load_updates()
    latest = ""
    if agg:
        a = agg[0]
        latest = (f'<a class="banner-novita" href="{s.F["novita"]}.html"><span class="banner-tag">{x["new"]}</span>'
                  f'<span><strong>{esc(a["data"])}</strong> · {esc(tr(a, "titolo", code))}</span><span aria-hidden="true">→</span></a>')
    paths = "".join(
        f'<a class="percorso" href="{chapter_slug(s, PERCORSI[k][0])}.html" data-ids="{" ".join(f"cap-{n:02d}" for n in PERCORSI[k])}">'
        f'<span class="livello livello-{cls}">{lab}</span><strong>{h}</strong><span class="percorso-testo">{d}</span>'
        f'<span class="barra" hidden><span></span></span></a>'
        for k, cls, lab, h, d in x["paths"])
    body = f"""
{latest}
<section class="eroe">
  <p class="sopratitolo">{esc(x['eyebrow'].format(v=META['versione'], d=s.m('verificato_al')))}</p>
  <h1>{esc(s.m('titolo'))}</h1>
  <p class="eroe-sotto">{esc(s.m('sottotitolo'))}</p>
  <p>{esc(x['lead'].format(c=len(chapters), p=len(s.prompts)))}</p>
  <div class="eroe-azioni">
    <a class="bottone" href="{s.F['start']}.html">{x['start']}</a>
    <button class="bottone secondario cerca-apri" type="button">{x['find']}</button>
    <a class="bottone secondario" href="{s.F['prompt']}.html">{x['browse']}</a>
  </div>
</section>
<section class="avanzamento" hidden>
  <h2 class="titolo-sezione">{x['progress']}</h2>
  <div class="avanzamento-totale"><span class="barra grande"><span></span></span><span class="avanzamento-testo"></span></div>
</section>
<section>
  <h2 class="titolo-sezione">{x['where']}</h2>
  <div class="percorsi">{paths}</div>
  <p class="piccolo">{x['paths_note'].format(D=D, F=Fp)}</p>
</section>
<section>
  <h2 class="titolo-sezione">{x['parts']}</h2>
  <div class="parti">{''.join(cards)}</div>
</section>
<section class="riga-tre">
  <div class="riquadro-home"><h2>{x['upd_h']}</h2><p>{x['upd_p']}</p><a href="{s.F['novita']}.html">{x['upd_a']}</a></div>
  <div class="riquadro-home"><h2>{x['rev_h']}</h2><p>{x['rev_p']}</p><a href="{s.F['recensioni']}.html">{x['rev_a']}</a></div>
  <div class="riquadro-home"><h2>{x['dl_h']}</h2><p>{x['dl_p']}</p><a href="{s.F['scarica']}.html">{x['dl_a']}</a></div>
</section>"""
    s.write("index.html", s.shell(s.m("titolo"), body, "index", pid="index"))


def build_prompts(s):
    t, code = s.t, s.code
    groups = {}
    for pr in s.prompts:
        groups.setdefault(pr["capitolo"], []).append(pr)
    opts = "".join(f'<option value="{esc(slugify(k))}">{esc(k)}</option>' for k in groups)
    if code == "it":
        h, lead, ph, allc, coll = ("Tutti i prompt", f"{len(s.prompts)} prompt pronti, raccolti da tutti i capitoli. Premi <strong>Compila</strong> per riempire le parti tra parentesi quadre con i tuoi dati, poi <strong>Copia</strong> e incolla in Claude.",
                                   "Filtra i prompt (es. email, Excel, sito)…", "Tutti i capitoli", "Raccolta")
    else:
        h, lead, ph, allc, coll = ("All prompts", f"{len(s.prompts)} ready-made prompts from every chapter. Press <strong>Fill in</strong> to replace the parts in square brackets with your own details, then <strong>Copy</strong> and paste into Claude.",
                                   "Filter prompts (e.g. email, Excel, website)…", "All chapters", "Collection")
    parts = [f'<div class="briciole"><a href="index.html">{t["home"]}</a></div><article class="testo larga"><p class="sopratitolo">{coll}</p>'
             f'<h1>{h}</h1><p class="in-breve">{lead}</p>'
             f'<div class="filtri"><input type="search" class="filtro-testo" placeholder="{ph}" aria-label="{ph}">'
             f'<select class="filtro-cap" aria-label="{allc}"><option value="">{allc}</option>{opts}</select>'
             '<span class="filtro-conta piccolo"></span></div>']
    for cap, items in groups.items():
        parts.append(f'<section class="gruppo-prompt" data-cap="{esc(slugify(cap))}"><h2><a href="{items[0]["pagina"]}.html">{esc(cap)}</a></h2>')
        for pr in items:
            link = f'{pr["pagina"]}.html' + (f'#{pr["ancora"]}' if pr["ancora"] else "")
            parts.append(f'<div class="voce-prompt"><a class="piccolo" href="{esc(link)}">{esc(pr["sezione"])}</a>'
                         f'<div class="copiabile prompt"><div class="copiabile-testa"><span>{t["prompt"]}</span><button class="copia" type="button" aria-label="{t["copy_label"]}">{t["copy"]}</button></div>'
                         f'<pre><code>{esc(pr["testo"])}</code></pre></div></div>')
        parts.append("</section>")
    parts.append("</article>")
    s.write(s.F["prompt"] + ".html", s.shell(h, "\n".join(parts), s.F["prompt"], re.sub("<[^>]+>", "", lead)))


def build_novita(s):
    t, code = s.t, s.code
    g = next(p for p in s.pages if p.get("label") == "G")
    e = next(p for p in s.pages if p.get("label") == "E")
    C = next(p for p in s.pages if p.get("label") == "C")
    slug_of = {page_id(p): p["slug"] for p in s.pages}
    items = ""
    for a in load_updates():
        links = "".join(f'<a href="{slug_of.get(x["id"], "index")}.html">{esc(tr(x, "nome", code))}</a> ' for x in a.get("pagine", []))
        items += f'<li><time>{esc(a["data"])}</time><div><strong>{esc(tr(a, "titolo", code))}</strong><p>{esc(tr(a, "testo", code))}</p>{links}</div></li>'
    R = s.L["R"]
    if code == "it":
        L1 = ("Aggiornamenti", "Novità e aggiornamenti", "Anthropic aggiorna Claude quasi ogni settimana. Qui trovi le modifiche portate nel manuale, dalla più recente.",
              f"Ultimo controllo delle fonti ufficiali: {META['ultimo_controllo']}", "Ultimi aggiornamenti del manuale",
              "Nessun aggiornamento dopo la prima edizione.",
              f"<strong>Come funziona.</strong> Ogni lunedì un'attività programmata di Claude legge le note di rilascio ufficiali di Anthropic, confronta le novità con il manuale e prepara le modifiche. L'autore le controlla e le approva: solo allora compaiono qui. Per questo tra l'annuncio di una novità e il suo arrivo nel manuale possono passare alcuni giorni. Le fonti ufficiali sono nell'<a href=\"{C['slug']}.html\">Appendice C</a>. Puoi seguire gli aggiornamenti con il <a href=\"{R}feed.xml\">feed RSS</a>.",
              "Registro delle versioni", "Cronologia delle novità di Claude")
    else:
        L1 = ("Updates", "What's new", "Anthropic updates Claude almost every week. Here are the changes made to the manual, newest first.",
              f"Last check of official sources: {s.m('ultimo_controllo')}", "Latest manual updates",
              "No updates since the first edition.",
              f"<strong>How it works.</strong> Every Monday a scheduled Claude task reads Anthropic's official release notes, compares them with the manual and prepares changes. The author reviews and approves them: only then do they appear here, so a new feature may take a few days to reach the manual. Official sources are listed in <a href=\"{C['slug']}.html\">Appendix C</a>. Follow updates with the <a href=\"{R}feed.xml\">RSS feed</a> (in Italian).",
              "Version history", "Claude release timeline")
    body = f"""<div class="briciole"><a href="index.html">{t['home']}</a></div>
<article class="testo"><p class="sopratitolo">{L1[0]}</p><h1>{L1[1]}</h1>
<p class="in-breve">{L1[2]}</p>
<div class="meta"><span class="meta-voce">{esc(L1[3])}</span></div>
<h2>{L1[4]}</h2>
{'<ol class="cronologia">' + items + '</ol>' if items else f'<p>{L1[5]}</p>'}
<aside class="riquadro riquadro-nota"><p>{L1[6]}</p></aside>
<h2 id="registro">{L1[7]}</h2>
{g['html']}
<h2 id="cronologia">{L1[8]}</h2>
{e['html']}
</article>"""
    s.write(s.F["novita"] + ".html", s.shell(L1[1], body, s.F["novita"], L1[2]))


def build_recensioni(s):
    t = s.t
    L1 = (("Comunità", "Recensioni", "Cosa pensano i lettori del manuale. Puoi lasciare la tua qui o alla fine di ogni capitolo.", "Recensisci il manuale")
          if s.code == "it" else
          ("Community", "Reviews", "What readers think of the manual. Leave yours here or at the end of any chapter.", "Review the manual"))
    body = f"""<div class="briciole"><a href="index.html">{t['home']}</a></div>
<article class="testo"><p class="sopratitolo">{L1[0]}</p><h1>{L1[1]}</h1>
<p class="in-breve">{L1[2]}</p>
<div class="recensioni-media"></div>
<div class="recensioni-tutte"></div>
</article>
<section class="interazioni sola">
  <div class="blocco-recensioni" data-pagina="generale">
    <h2>{L1[3]}</h2>
    {s.review_form("g", 4)}
  </div>
</section>"""
    s.write(s.F["recensioni"] + ".html", s.shell(L1[1], body, s.F["recensioni"], L1[2]))


def build_note(s):
    t = s.t
    if s.code == "it":
        x = ("Solo per te", "Le mie note", "Tutte le note che hai scritto alla fine dei capitoli. Note, capitoli letti e risultati dei quiz sono salvati solo in questo browser: se cambi dispositivo o cancelli i dati del browser li perdi, quindi scarica ogni tanto una copia di sicurezza.",
             "Scarica le note (.md)", "Importa una copia", "Copia di sicurezza (.json)")
    else:
        x = ("Just for you", "My notes", "All the notes you wrote at the end of chapters. Notes, chapters read and quiz results are saved only in this browser: if you switch device or clear browser data they are lost, so download a backup now and then.",
             "Download notes (.md)", "Import a backup", "Backup (.json)")
    body = f"""<div class="briciole"><a href="index.html">{t['home']}</a></div>
<article class="testo"><p class="sopratitolo">{x[0]}</p><h1>{x[1]}</h1>
<p class="in-breve">{x[2]}</p>
<div class="note-azioni"><button class="bottone note-scarica" type="button">{x[3]}</button>
<label class="bottone secondario">{x[4]}<input type="file" class="note-importa" accept=".json,application/json" hidden></label>
<button class="bottone secondario note-esporta" type="button">{x[5]}</button></div>
<div class="note-elenco"></div>
</article>"""
    s.write(s.F["note"] + ".html", s.shell(x[1], body, s.F["note"]))


def build_scarica(s):
    t, code = s.t, s.code
    rows = ""
    for f in META.get("download", []):
        path = os.path.join(ROOT, "download", f["file"])
        if not os.path.exists(path):
            continue
        size = f"{os.path.getsize(path) / 1048576:.1f} MB"
        if code == "it":
            size = size.replace(".", ",")
        rows += (f'<a class="scarica-voce" href="{s.L["R"]}download/{esc(f["file"])}?v={esc(str(META["build"]))}" download>'
                 f'<span class="scarica-tipo">{esc(f["file"].rsplit(".", 1)[1].upper())}</span>'
                 f'<span><strong>{esc(tr(f, "nome", code))}</strong><span class="piccolo">{esc(tr(f, "desc", code))} · {size}</span></span></a>')
    if code == "it":
        x = ("Scarica", "Scarica il manuale", "Il manuale completo in PDF da stampare o leggere offline, e la presentazione per corsi e incontri. I file corrispondono all'edizione indicata; il sito riceve per primo gli aggiornamenti settimanali.",
             "Installa il sito sul telefono", "Il sito si può installare come un'app e le pagine che hai già aperto funzionano anche senza connessione. Su Android (Chrome): menu ⋮ → <em>Installa app</em> o <em>Aggiungi a schermata Home</em>. Su iPhone (Safari): tasto Condividi → <em>Aggiungi alla schermata Home</em>.",
             "Licenza", "Puoi condividere e modificare questi file gratuitamente citando l'autore, senza usi commerciali e con la stessa licenza (CC BY-NC-SA 4.0).", "Installa ora")
    else:
        x = ("Download", "Download the manual", "The complete manual as a PDF to print or read offline (in Italian), and the slide deck for courses and talks. The files match the edition shown; the website receives weekly updates first.",
             "Install the site on your phone", "The site can be installed like an app, and pages you have already opened work offline. On Android (Chrome): menu ⋮ → <em>Install app</em> or <em>Add to Home screen</em>. On iPhone (Safari): Share → <em>Add to Home Screen</em>.",
             "Licence", "You may share and adapt these files for free, crediting the author, for non-commercial use and under the same licence (CC BY-NC-SA 4.0).", "Install now")
    body = f"""<div class="briciole"><a href="index.html">{t['home']}</a></div>
<article class="testo"><p class="sopratitolo">{x[0]}</p><h1>{x[1]}</h1>
<p class="in-breve">{x[2]}</p>
<div class="scarica-elenco">{rows}</div>
<h2>{x[3]}</h2><p>{x[4]}</p><p><button class="bottone installa" type="button" hidden>{x[7]}</button></p>
<h2>{x[5]}</h2><p>{x[6]}</p>
</article>"""
    s.write(s.F["scarica"] + ".html", s.shell(x[1], body, s.F["scarica"], x[2]))


PRIVACY = {
    "it": """<p class="sopratitolo">Informativa</p><h1>Privacy</h1>
{breve}
<h2>Chi gestisce il sito</h2>
<p>Il titolare del trattamento è {autore}, autore del manuale. Puoi contattarlo {how}.</p>
<h2>Recensioni e messaggi</h2>
<p>Quando invii una recensione o un messaggio privato salviamo: il nome che scrivi (facoltativo), il voto, il testo, la pagina da cui scrivi e la data. Non salviamo indirizzo email né indirizzo IP nel database delle recensioni.</p>
<ul>
<li><strong>Perché:</strong> mostrare le recensioni approvate e permettere all'autore di migliorare il manuale.</li>
<li><strong>Base giuridica:</strong> il tuo consenso, che dai inviando il modulo (art. 6, par. 1, lett. a del GDPR).</li>
<li><strong>Dove:</strong> in un database Supabase con sede nell'Unione europea (Francoforte). Supabase agisce come responsabile del trattamento.</li>
<li><strong>Per quanto tempo:</strong> finché il sito è online, o finché non chiedi di cancellarli.</li>
<li><strong>Chi li vede:</strong> le recensioni approvate sono pubbliche; i messaggi privati li legge solo l'autore.</li>
</ul>
<h2>Dati salvati sul tuo dispositivo</h2>
<p>Note personali, capitoli segnati come letti, risultati dei quiz e tema chiaro o scuro sono salvati solo nel tuo browser (localStorage). Non vengono inviati a nessuno e puoi cancellarli dalle impostazioni del browser. Il sito salva anche una copia delle pagine visitate per farle funzionare offline.</p>
<h2>Statistiche delle visite</h2>
<p>Se attive, le statistiche usano GoatCounter, un servizio che non usa cookie e non traccia le persone: conta solo le pagine viste, in forma aggregata e anonima.</p>
{cookie}<h2>Ospitalità del sito</h2>
<p>Il sito è ospitato da GitHub Pages (GitHub, Inc.), che per motivi di sicurezza può registrare l'indirizzo IP dei visitatori nei propri log tecnici, secondo la sua informativa.</p>
<h2>I tuoi diritti</h2>
<p>Puoi chiedere in qualsiasi momento di vedere, correggere o cancellare i tuoi dati, o revocare il consenso, {how}. Hai anche il diritto di presentare reclamo al Garante per la protezione dei dati personali (garanteprivacy.it).</p>
<p class="piccolo">Ultimo aggiornamento: {data}.</p>""",
    "en": """<p class="sopratitolo">Notice</p><h1>Privacy</h1>
{breve}
<h2>Who runs the site</h2>
<p>The data controller is {autore}, author of the manual. You can reach him {how}.</p>
<h2>Reviews and messages</h2>
<p>When you send a review or a private message we store: the name you type (optional), the rating, the text, the page you wrote from and the date. No email address or IP address is stored in the reviews database.</p>
<ul>
<li><strong>Why:</strong> to show approved reviews and help the author improve the manual.</li>
<li><strong>Legal basis:</strong> your consent, given by sending the form (Art. 6(1)(a) GDPR).</li>
<li><strong>Where:</strong> in a Supabase database located in the European Union (Frankfurt). Supabase acts as data processor.</li>
<li><strong>How long:</strong> as long as the site is online, or until you ask for deletion.</li>
<li><strong>Who sees them:</strong> approved reviews are public; private messages are read only by the author.</li>
</ul>
<h2>Data stored on your device</h2>
<p>Personal notes, chapters marked as read, quiz results and the light or dark theme are stored only in your browser (localStorage). They are never sent anywhere and you can delete them from your browser settings. The site also keeps a copy of visited pages so they work offline.</p>
<h2>Visit statistics</h2>
<p>When enabled, statistics use GoatCounter, a service that uses no cookies and does not track people: it only counts page views, in aggregate and anonymous form.</p>
{cookie}<h2>Hosting</h2>
<p>The site is hosted by GitHub Pages (GitHub, Inc.), which may log visitors' IP addresses for security purposes, according to its own privacy statement.</p>
<h2>Your rights</h2>
<p>You can ask at any time to access, correct or delete your data, or withdraw consent, {how}. You also have the right to lodge a complaint with your data protection authority.</p>
<p class="piccolo">Last updated: {data}.</p>""",
}


PRIVACY_BREVE = {
    "it": ('<p class="in-breve">Questo sito non usa cookie, non mostra pubblicità e raccoglie solo i dati che scegli di inviare con una recensione.</p>',
           '<p class="in-breve">Questo sito non mostra pubblicità. Usa cookie di Google solo se li accetti, per capire quante visite arrivano dagli annunci del manuale. Per il resto raccoglie solo i dati che scegli di inviare con una recensione.</p>'),
    "en": ('<p class="in-breve">This site uses no cookies, shows no ads and only collects what you choose to send in a review.</p>',
           '<p class="in-breve">This site shows no ads. It uses Google cookies only if you accept them, to see how many visits come from the manual\'s own ads. Otherwise it only collects what you choose to send in a review.</p>'),
}
PRIVACY_COOKIE = {
    "it": """<h2>Cookie di Google (Tag Manager e Google Ads)</h2>
<p>Il manuale viene promosso con annunci Google Ads. Per sapere quali annunci portano lettori, il sito può usare Google Tag Manager e Google Ads, che salvano cookie sul tuo dispositivo e inviano a Google dati sulla visita (per esempio pagina vista, provenienza dall'annuncio, tipo di dispositivo).</p>
<ul>
<li><strong>Solo con il tuo consenso:</strong> questi strumenti si attivano solo se premi «Accetta» nel banner. Se rifiuti o non scegli, non viene caricato nulla da Google (art. 6, par. 1, lett. a del GDPR e linee guida del Garante sui cookie).</li>
<li><strong>Chi li tratta:</strong> Google Ireland Ltd., secondo la sua informativa (policies.google.com/privacy). I dati possono essere trasferiti fuori dall'UE con le garanzie previste da Google.</li>
<li><strong>Cambiare idea:</strong> puoi modificare la scelta in qualsiasi momento con il link «Preferenze cookie» in fondo a ogni pagina.</li>
</ul>
""",
    "en": """<h2>Google cookies (Tag Manager and Google Ads)</h2>
<p>The manual is promoted with Google Ads. To learn which ads bring readers, the site may use Google Tag Manager and Google Ads, which store cookies on your device and send Google data about the visit (for example page viewed, arrival from an ad, device type).</p>
<ul>
<li><strong>Only with your consent:</strong> these tools are activated only if you press “Accept” in the banner. If you decline or make no choice, nothing is loaded from Google (Art. 6(1)(a) GDPR).</li>
<li><strong>Who processes them:</strong> Google Ireland Ltd., under its own privacy policy (policies.google.com/privacy). Data may be transferred outside the EU with the safeguards Google provides.</li>
<li><strong>Changing your mind:</strong> you can change your choice at any time with the “Cookie preferences” link at the bottom of every page.</li>
</ul>
""",
}

# Google tag (Tag Manager / Google Ads): parte con tutti i consensi negati (Consent Mode v2)
# e si carica solo dopo che il visitatore ha accettato i cookie dal banner (app.js).
GOOGLE_TAG = """<script>
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'});
window.caricaTagGoogle=function(){if(window.tagGoogleCaricato)return;window.tagGoogleCaricato=true;
gtag('consent','update',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'});
var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id=__ID__';document.head.appendChild(s);
gtag('js',new Date());};
try{if(localStorage.getItem('consenso-cookie')==='si')window.caricaTagGoogle();}catch(e){}
</script>"""


def google_tag_id():
    v = (META.get("google_tag") or "").strip()
    return v if re.fullmatch(r"(GTM|G|AW)-[A-Z0-9]+", v) else ""


def build_privacy(s):
    contact, rec = META.get("contatto_email", ""), s.F["recensioni"]
    if s.code == "it":
        how = (f'scrivendo a <a href="mailto:{esc(contact)}">{esc(contact)}</a>' if contact else
               f'con un messaggio privato dal modulo nella pagina <a href="{rec}.html">Recensioni</a> (spunta «Messaggio privato per l\'autore»)')
    else:
        how = (f'by writing to <a href="mailto:{esc(contact)}">{esc(contact)}</a>' if contact else
               f'with a private message from the form on the <a href="{rec}.html">Reviews</a> page (tick “Private message to the author”)')
    body = (f'<div class="briciole"><a href="index.html">{s.t["home"]}</a></div><article class="testo">' +
            PRIVACY[s.code].format(autore=esc(META["autore"]), how=how, data=esc(s.m("verificato_al")),
                                   breve=PRIVACY_BREVE[s.code][bool(google_tag_id())],
                                   cookie=PRIVACY_COOKIE[s.code] if google_tag_id() else "") + "</article>")
    s.write(s.F["privacy"] + ".html", s.shell("Privacy", body, s.F["privacy"]))


# ------------------------------------------------------------------- extra
def build_feed(sites):
    it = sites["it"]
    base = BASE or "."
    slug_of = {page_id(p): p["slug"] for p in it.pages}
    items = []
    for a in load_updates():
        link = f"{base}/{slug_of.get(a['pagine'][0]['id'], it.F['novita']) if a.get('pagine') else it.F['novita']}.html"
        try:
            g, mm, y = a["data"].split()
            dt = datetime(int(y), MESI.index(mm) + 1, int(g), 8, 0, tzinfo=timezone.utc)
        except Exception:
            dt = datetime.now(timezone.utc)
        items.append(f"<item><title>{esc(a['titolo'])}</title><link>{esc(link)}</link><guid isPermaLink=\"false\">{esc(a['data'] + ' ' + a['titolo'])}</guid>"
                     f"<pubDate>{format_datetime(dt)}</pubDate><description>{esc(a['testo'])}</description></item>")
    home = f"{base}/index.html"
    items.append(f"<item><title>Prima edizione del manuale (versione 1.0)</title><link>{esc(home)}</link><guid isPermaLink=\"false\">v1.0</guid>"
                 f"<pubDate>{format_datetime(datetime(2026, 12, 15, 8, 0, tzinfo=timezone.utc))}</pubDate>"
                 "<description>39 capitoli in 8 parti, prompt pronti, schemi, quiz e appendici A–G.</description></item>")
    rss = ('<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel>'
           f"<title>{esc(META['titolo'])}: novità</title><link>{esc(home)}</link>"
           "<description>Aggiornamenti del manuale non ufficiale su Claude.</description><language>it-it</language>"
           + "".join(items) + "</channel></rss>")
    with open(os.path.join(OUT, "feed.xml"), "w", encoding="utf-8") as f:
        f.write(rss)


def build_sitemap(sites):
    if not BASE:
        return
    urls = []
    for s in sites.values():
        date_p = {p["slug"]: p["data"] for p in s.pages}
        recente = max(date_p.values())
        # Home, prompt, novità e download cambiano con i testi; recensioni e privacy solo con la struttura.
        speciali = {s.F["index"]: recente, s.F["prompt"]: recente, s.F["novita"]: recente,
                    s.F["recensioni"]: "", s.F["scarica"]: recente, s.F["privacy"]: ""}
        # "struttura_aggiornata": ultima volta che link, titoli o dati strutturati sono cambiati in tutte le pagine.
        urls += [(s.url(n), max(d, META["struttura_aggiornata"])) for n, d in {**speciali, **date_p}.items()]
    with open(os.path.join(OUT, "sitemap.xml"), "w", encoding="utf-8") as f:
        f.write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
                "".join(f"<url><loc>{u}</loc>" + (f"<lastmod>{d}</lastmod>" if d else "") + "</url>" for u, d in urls) + "</urlset>")
    with open(os.path.join(OUT, "robots.txt"), "w", encoding="utf-8") as f:
        f.write(f"User-agent: *\nAllow: /\nSitemap: {BASE}/sitemap.xml\n")


def build_sw(sites):
    """Service worker: il sito si può installare e le pagine visitate funzionano offline."""
    core = ["./", "index.html", "stile.css", "app.js", "config.js", "favicon.svg", "cerca.json", "pagine.json",
            "manifest.webmanifest", "icona-192.png", "offline.html"]
    sw = open(os.path.join(ROOT, "strumenti", "sw.template.js"), encoding="utf-8").read()
    sw = sw.replace("__VERSIONE__", str(META["build"])).replace("__CORE__", json.dumps(core))
    with open(os.path.join(OUT, "sw.js"), "w", encoding="utf-8") as f:
        f.write(sw)
    it = sites["it"]
    off = it.shell("Sei offline", '<article class="testo"><h1>Sei offline</h1><p>Questa pagina non è ancora salvata sul dispositivo. '
                   'Riconnettiti per leggerla: da quel momento sarà disponibile anche senza connessione. Le pagine che hai già aperto funzionano offline.</p>'
                   '<p lang="en"><em>You are offline. This page is not saved on your device yet; pages you have already opened work offline.</em></p></article>', "offline")
    with open(os.path.join(OUT, "offline.html"), "w", encoding="utf-8") as f:
        f.write(off)


def main():
    if os.path.isdir(OUT):
        shutil.rmtree(OUT)
    os.makedirs(OUT)
    shutil.copytree(os.path.join(ROOT, "contenuti", "img"), os.path.join(OUT, "img"))
    if os.path.isdir(os.path.join(ROOT, "download")):
        shutil.copytree(os.path.join(ROOT, "download"), os.path.join(OUT, "download"))
    for f in os.listdir(STATIC):
        shutil.copy(os.path.join(STATIC, f), OUT)
    sites = {"it": Site("it")}
    if glob.glob(os.path.join(ROOT, "contenuti-en", "[0-9]*.md")):
        sites["en"] = Site("en")
    for s in sites.values():
        s.load()
    if "en" in sites:
        sites["it"].other, sites["en"].other = sites["en"], sites["it"]
    for s in sites.values():
        s.build()
    build_feed(sites)
    build_sitemap(sites)
    build_sw(sites)
    with open(DATE_FILE, "w", encoding="utf-8") as f:
        f.write("{\n" + ",\n".join(f"  {json.dumps(k)}: {json.dumps(v)}" for k, v in sorted(DATE.items())) + "\n}\n")
    for s in sites.values():
        mancanti = [page_id(p) for p in s.pages if not s.seo(page_id(p))]
        if mancanti:
            print(f"ATTENZIONE: in seo.json ({s.code}) mancano titolo e descrizione di: {', '.join(mancanti)}")
    open(os.path.join(OUT, ".nojekyll"), "w").close()
    for s in sites.values():
        print(f"[{s.code}] {len(s.pages)} pagine, {len(s.prompts)} prompt, {len(s.search)} sezioni, "
              f"{len(s.terms)} termini di glossario, quiz per {len(s.quiz)} capitoli")
    print("Sito creato in", OUT)


if __name__ == "__main__":
    main()
