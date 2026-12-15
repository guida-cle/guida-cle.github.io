#!/usr/bin/env python3
"""Genera il sito del Manuale di Claude dai file Markdown in contenuti/.

Uso:  python3 strumenti/build.py [cartella_uscita]   (predefinita: _site)
Richiede: pandoc (3.x) e beautifulsoup4.
"""
import glob, html, json, os, re, shutil, subprocess, sys, unicodedata
from datetime import date
from bs4 import BeautifulSoup

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "contenuti")
STATIC = os.path.join(ROOT, "strumenti", "static")
OUT = os.path.abspath(sys.argv[1]) if len(sys.argv) > 1 else os.path.join(ROOT, "_site")
META = json.load(open(os.path.join(ROOT, "sito.json"), encoding="utf-8"))

ROMAN = {"I": 1, "II": 2, "III": 3, "IV": 4, "V": 5, "VI": 6, "VII": 7, "VIII": 8}


def slugify(s):
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode()
    s = re.sub(r"[^a-zA-Z0-9]+", "-", s.lower()).strip("-")
    return s[:60].rstrip("-")


def esc(s):
    return html.escape(s, quote=True)


# ---------------------------------------------------------------- lettura
def read_sources():
    lines = []
    for f in sorted(glob.glob(os.path.join(SRC, "[0-9]*.md"))):
        t = open(f, encoding="utf-8").read()
        t = re.sub(r"\A---\n.*?\n---\n", "", t, flags=re.S)  # front matter YAML
        lines += t.split("\n") + [""]
    return lines


def split_pages(lines):
    """Divide il testo in pagine. Restituisce una lista di dict."""
    pages, cur, fence, part = [], None, False, None
    for l in lines:
        if l.startswith("```"):
            fence = not fence
        new = None
        if not fence:
            m1 = re.match(r"^# (.+)$", l)
            m2 = re.match(r"^## ((\d+)|([A-G]))\. (.+)$", l)
            if m1:
                title = m1.group(1).strip()
                mp = re.match(r"Parte ([IVX]+) — (.+)", title)
                if mp:
                    part = {"num": ROMAN[mp.group(1)], "roman": mp.group(1), "name": mp.group(2), "title": title}
                    new = {"kind": "part", "title": title, "part": part,
                           "slug": f"parte-{part['num']}", "level": 1}
                elif title == "Appendici":
                    part = {"num": 9, "roman": "", "name": "Appendici", "title": "Appendici"}
                    new = {"kind": "part", "title": title, "part": part, "slug": "appendici", "level": 1}
                else:
                    part = None
                    new = {"kind": "page", "title": title, "part": None, "slug": slugify(title), "level": 1}
            elif m2:
                if m2.group(2):
                    n = int(m2.group(2))
                    new = {"kind": "chapter", "num": n, "label": str(n), "title": m2.group(4).strip(),
                           "part": part, "slug": f"{n:02d}-{slugify(m2.group(4))}", "level": 2}
                else:
                    a = m2.group(3)
                    new = {"kind": "appendix", "num": a, "label": a, "title": m2.group(4).strip(),
                           "part": part, "slug": f"appendice-{a.lower()}-{slugify(m2.group(4))}", "level": 2}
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


# --------------------------------------------------------------- arricchire
CALLOUTS = [("per esperti", "esperti", "Per esperti"), ("attenzione", "attenzione", None),
            ("avvertenza", "attenzione", None), ("importante", "attenzione", None),
            ("regola d'oro", "regola", None), ("suggerimento", "consiglio", None),
            ("consiglio", "consiglio", None), ("trucco", "consiglio", None),
            ("in italia", "italia", None), ("nota", "nota", None)]


def enrich(fragment, page):
    soup = BeautifulSoup(fragment, "html.parser")
    # immagini
    for img in soup.find_all("img"):
        src = img.get("src", "")
        img["src"] = "img/" + os.path.basename(src)
        img["loading"] = "lazy"
        for a in ("style", "width", "height"):
            img.attrs.pop(a, None)
    for fig in soup.find_all("figure"):
        fig["class"] = fig.get("class", []) + ["schema"]
    # tabelle scorrevoli
    for t in soup.find_all("table"):
        t.wrap(soup.new_tag("div", attrs={"class": "tabella"}))
    # livello e "In breve"
    for p in soup.find_all("p", recursive=False):
        s = p.find("strong")
        if not s or p.contents[0] != s:
            continue
        key = s.get_text().strip().rstrip(":").lower()
        if key == "livello":
            lvl = p.get_text().split(":", 1)[1].strip().rstrip(".")
            page["livello"] = lvl
            p.decompose()
        elif key == "in breve":
            p["class"] = ["in-breve"]
    # riquadri
    for bq in soup.find_all("blockquote"):
        txt = bq.get_text(" ", strip=True).lower()
        kind = "nota"
        for k, cls, _ in CALLOUTS:
            if txt.startswith(k):
                kind = cls
                break
        bq.name = "aside"
        bq["class"] = ["riquadro", "riquadro-" + kind]
    # blocchi di testo da copiare
    prompts = []
    for pre in soup.find_all("pre"):
        code = pre.find("code")
        lang = ""
        if code and code.get("class"):
            lang = [c for c in code["class"] if c not in ("sourceCode",)][0]
        if pre.get("class"):
            lang = lang or [c for c in pre["class"] if c != "sourceCode"][0]
        is_prompt = lang == ""
        wrap = soup.new_tag("div", attrs={"class": "copiabile " + ("prompt" if is_prompt else "codice")})
        head = soup.new_tag("div", attrs={"class": "copiabile-testa"})
        lab = soup.new_tag("span")
        lab.string = "Prompt" if is_prompt else {"bash": "Terminale", "json": "JSON", "python": "Python",
                                                  "markdown": "Markdown"}.get(lang, lang.capitalize())
        btn = soup.new_tag("button", attrs={"class": "copia", "type": "button", "aria-label": "Copia il testo"})
        btn.string = "Copia"
        head.append(lab)
        head.append(btn)
        pre.wrap(wrap)
        wrap.insert(0, head)
        # sezione di appartenenza per la pagina dei prompt
        h = pre.find_previous(["h2", "h3"])
        text = pre.get_text()
        if is_prompt:
            prompts.append({"testo": text.strip("\n"), "sezione": h.get_text() if h else "",
                            "ancora": h.get("id", "") if h else ""})
    return soup, prompts


def sections_for_search(soup, page):
    """Spezza la pagina per titoli h2/h3 per l'indice di ricerca."""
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
        res.append({"p": page["slug"], "c": page_heading(page), "t": s["t"], "a": s["a"], "x": txt[:1800]})
    return res


def toc_of(soup):
    items = []
    for h in soup.find_all(["h2"]):
        if h.get("id"):
            items.append((h.get("id"), h.get_text(" ", strip=True)))
    return items


# ------------------------------------------------------------------ pagine
def page_heading(p):
    if p["kind"] == "chapter":
        return f"{p['num']}. {p['title']}"
    if p["kind"] == "appendix":
        return f"Appendice {p['label']}. {p['title']}"
    return p["title"]


def short_title(p):
    if p["kind"] == "part":
        return p["part"]["title"]
    return page_heading(p)


def nav_html(pages, current):
    out = ['<nav class="indice" aria-label="Indice del manuale">',
           f'<a class="nav-home{" attivo" if current == "index" else ""}" href="index.html">Inizio</a>']
    groups = []
    for p in pages:
        if p["kind"] in ("page",):
            out.append(f'<a class="nav-pagina{" attivo" if current == p["slug"] else ""}" href="{p["slug"]}.html">{esc(p["title"])}</a>')
        elif p["kind"] == "part":
            groups.append([p, []])
        elif groups:
            groups[-1][1].append(p)
    for part, children in groups:
        open_ = current == part["slug"] or any(c["slug"] == current for c in children)
        lab = part["part"]["name"] if part["part"]["roman"] == "" else f"{part['part']['roman']}. {part['part']['name']}"
        out.append(f'<details class="nav-parte"{" open" if open_ else ""}><summary>{esc(lab)}</summary>')
        out.append(f'<a class="nav-cap{" attivo" if current == part["slug"] else ""}" href="{part["slug"]}.html">Panoramica</a>')
        for c in children:
            out.append(f'<a class="nav-cap{" attivo" if current == c["slug"] else ""}" href="{c["slug"]}.html">'
                       f'<span class="n">{esc(c["label"])}</span>{esc(c["title"])}</a>')
        out.append("</details>")
    out.append('<div class="nav-extra">'
               f'<a href="prompt.html"{" class=attivo" if current == "prompt" else ""}>Tutti i prompt</a>'
               f'<a href="novita.html"{" class=attivo" if current == "novita" else ""}>Novità e aggiornamenti</a>'
               f'<a href="recensioni.html"{" class=attivo" if current == "recensioni" else ""}>Recensioni</a>'
               f'<a href="note.html"{" class=attivo" if current == "note" else ""}>Le mie note</a>'
               '</div></nav>')
    return "\n".join(out)


def shell(title, body, pages, current, desc="", extra_head="", page_id=""):
    m = META
    full = f"{title} · {m['titolo_breve']}" if current != "index" else m["titolo"]
    d = esc(desc or m["descrizione"])
    return f"""<!DOCTYPE html>
<html lang="it">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(full)}</title>
<meta name="description" content="{d}">
<meta name="author" content="{esc(m['autore'])}">
<meta property="og:title" content="{esc(full)}">
<meta property="og:description" content="{d}">
<meta name="theme-color" content="#C15F3C">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="stile.css?v={m['build']}">
<script>try{{var t=localStorage.getItem('tema');if(t)document.documentElement.dataset.tema=t}}catch(e){{}}</script>
{extra_head}
</head>
<body data-pagina="{esc(page_id or current)}">
<a class="salta" href="#contenuto">Vai al contenuto</a>
<header class="testata">
  <button class="menu" type="button" aria-label="Apri l'indice" aria-expanded="false"><span></span><span></span><span></span></button>
  <a class="marchio" href="index.html"><span class="marchio-segno" aria-hidden="true">M</span><span>{esc(m['titolo_breve'])}</span></a>
  <button class="cerca-apri" type="button" aria-label="Cerca nel manuale"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg><span>Cerca nel manuale</span><kbd>/</kbd></button>
  <button class="tema" type="button" aria-label="Cambia tema chiaro o scuro"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z"/></svg></button>
</header>
<div class="disposizione">
<aside class="laterale">{nav_html(pages, current)}</aside>
<main id="contenuto" class="contenuto">
{body}
</main>
</div>
<footer class="piede">
  <p><strong>Guida non ufficiale, non affiliata ad Anthropic.</strong> Claude, Claude Code e Anthropic sono marchi di Anthropic, PBC, citati solo per identificarli.</p>
  <p>© {m['anno']} {esc(m['autore'])} · Testo con licenza <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.it" rel="license">CC BY-NC-SA 4.0</a> · Versione {esc(m['versione'])}, informazioni verificate al {esc(m['verificato_al'])} · <a href="informazioni-sull-edizione.html">Informazioni sull'edizione</a></p>
</footer>
<div class="cerca" hidden role="dialog" aria-modal="true" aria-label="Cerca nel manuale">
  <div class="cerca-box">
    <input type="search" placeholder="Cerca un argomento, una funzione, un prompt…" aria-label="Testo da cercare" autocomplete="off">
    <button type="button" class="cerca-chiudi" aria-label="Chiudi la ricerca">Esc</button>
    <div class="cerca-risultati" role="listbox"></div>
  </div>
</div>
<div class="avviso" role="status" aria-live="polite"></div>
<script src="config.js?v={m['build']}"></script>
<script src="app.js?v={m['build']}"></script>
</body>
</html>
"""


def level_badge(lvl):
    if not lvl:
        return ""
    cls = slugify(lvl.split()[0])
    return f'<span class="livello livello-{cls}">{esc(lvl)}</span>'


def interact_block(p):
    return f"""
<section class="interazioni" id="note-e-recensioni" aria-label="Note e recensioni">
  <div class="blocco-note">
    <h2>Le mie note</h2>
    <p class="piccolo">Restano salvate solo in questo browser: nessuno le vede tranne te.</p>
    <textarea class="nota-testo" rows="5" placeholder="Scrivi qui appunti, idee, prompt personalizzati…" aria-label="Le mie note su questo capitolo"></textarea>
    <div class="nota-stato piccolo"></div>
  </div>
  <div class="blocco-recensioni" data-pagina="{esc(p['slug'])}" data-titolo="{esc(page_heading(p))}">
    <h2>Recensioni del capitolo</h2>
    <div class="recensioni-media"></div>
    <div class="recensioni-lista"></div>
    <form class="recensione-form">
      <span class="voto-etichetta">Il tuo voto</span>
      <fieldset class="stelle" aria-label="Il tuo voto, da 1 a 5 stelle">
        {''.join(f'<input type="radio" name="voto" id="v{i}-{p["slug"]}" value="{i}"><label for="v{i}-{p["slug"]}" title="{i} su 5">★</label>' for i in range(5, 0, -1))}
      </fieldset>
      <label>Nome (facoltativo)<input name="nome" maxlength="40" autocomplete="nickname"></label>
      <label>Commento<textarea name="testo" maxlength="1500" rows="3" required placeholder="Cosa ti è stato utile? Cosa miglioreresti?"></textarea></label>
      <label class="tipo"><input type="checkbox" name="privato"> Messaggio privato per l'autore (segnalazione di errore o suggerimento, non pubblicato)</label>
      <input class="trappola" name="sito_web" tabindex="-1" autocomplete="off" aria-hidden="true">
      <button type="submit">Invia</button>
      <p class="piccolo">Le recensioni compaiono dopo l'approvazione dell'autore. Non scrivere dati personali.</p>
    </form>
  </div>
</section>"""


def build():
    if os.path.isdir(OUT):
        shutil.rmtree(OUT)
    os.makedirs(OUT)
    shutil.copytree(os.path.join(SRC, "img"), os.path.join(OUT, "img"))
    for f in os.listdir(STATIC):
        shutil.copy(os.path.join(STATIC, f), OUT)

    pages = split_pages(read_sources())
    # ordine di lettura: prima "Come usare", poi parti; la nota legale resta accessibile dal piede
    legal = [p for p in pages if p["slug"] == "informazioni-sull-edizione"]
    rest = [p for p in pages if p["slug"] != "informazioni-sull-edizione"]
    reading = rest
    nav_pages = rest

    search, all_prompts = [], []
    rendered = {}
    for p in pages:
        md = "\n".join(p["md"]).strip("\n")
        shift = -1 if p["level"] == 2 else 0
        frag = pandoc(md, shift) if md else ""
        soup, prompts = enrich(frag, p)
        p["html"] = str(soup)
        p["toc"] = toc_of(soup)
        p["n_prompt"] = len(prompts)
        search += sections_for_search(soup, p)
        for pr in prompts:
            pr.update({"pagina": p["slug"], "capitolo": page_heading(p),
                       "parte": p["part"]["title"] if p.get("part") else ""})
        all_prompts += prompts
        intro = BeautifulSoup(frag, "html.parser").find("p", class_=None)
        p["riassunto"] = ""
        for para in soup.find_all("p"):
            if "in-breve" in (para.get("class") or []):
                p["riassunto"] = para.get_text(" ", strip=True).split(":", 1)[-1].strip()
                break
        if not p["riassunto"] and intro:
            p["riassunto"] = intro.get_text(" ", strip=True)[:220]

    # pagine
    for i, p in enumerate(pages):
        idx = reading.index(p) if p in reading else -1
        prev_ = reading[idx - 1] if idx > 0 else None
        next_ = reading[idx + 1] if 0 <= idx < len(reading) - 1 else None
        crumbs = '<a href="index.html">Inizio</a>'
        if p["kind"] in ("chapter", "appendix") and p.get("part"):
            ps = next(x for x in pages if x["kind"] == "part" and x["part"] is p["part"])
            crumbs += f' › <a href="{ps["slug"]}.html">{esc(p["part"]["title"])}</a>'
        meta = []
        if p.get("livello"):
            meta.append(level_badge(p["livello"]))
        if p["n_prompt"]:
            meta.append(f'<span class="meta-voce">{p["n_prompt"]} prompt da copiare</span>')
        words = len(re.sub("<[^>]+>", " ", p["html"]).split())
        if words > 120:
            meta.append(f'<span class="meta-voce">{max(1, round(words / 200))} min di lettura</span>')
        meta.append('<span class="voto-medio" hidden></span>')
        toc = ""
        if len(p["toc"]) > 2:
            toc = ('<details class="sommario" open><summary>In questa pagina</summary><ol>' +
                   "".join(f'<li><a href="#{esc(a)}">{esc(t)}</a></li>' for a, t in p["toc"]) + "</ol></details>")
        body = [f'<div class="briciole">{crumbs}</div>', '<article class="testo">']
        if p["kind"] == "part":
            body.append(f'<p class="sopratitolo">{"Parte " + p["part"]["roman"] if p["part"]["roman"] else "Appendici"}</p>'
                        f'<h1>{esc(p["part"]["name"])}</h1>')
        else:
            if p["kind"] == "chapter":
                body.append(f'<p class="sopratitolo">Capitolo {p["num"]}</p><h1>{esc(p["title"])}</h1>')
            elif p["kind"] == "appendix":
                body.append(f'<p class="sopratitolo">Appendice {p["label"]}</p><h1>{esc(p["title"])}</h1>')
            else:
                body.append(f'<h1>{esc(p["title"])}</h1>')
        body.append(f'<div class="meta">{"".join(meta)}</div>')
        body.append(toc)
        body.append(p["html"])
        if p["kind"] == "part":
            kids = [c for c in pages if c["kind"] in ("chapter", "appendix") and c.get("part") is p["part"]]
            body.append('<div class="schede">' + "".join(
                f'<a class="scheda" href="{c["slug"]}.html"><span class="scheda-n">{esc(c["label"])}</span>'
                f'<strong>{esc(c["title"])}</strong>{level_badge(c.get("livello", ""))}'
                f'<span class="scheda-testo">{esc(c["riassunto"][:180])}</span></a>' for c in kids) + "</div>")
        body.append("</article>")
        if p["kind"] in ("chapter", "appendix"):
            body.append(interact_block(p))
        nav = '<nav class="avanti-indietro" aria-label="Pagine vicine">'
        nav += (f'<a class="indietro" href="{prev_["slug"]}.html"><span>Precedente</span>{esc(short_title(prev_))}</a>' if prev_ else "<span></span>")
        nav += (f'<a class="avanti" href="{next_["slug"]}.html"><span>Successivo</span>{esc(short_title(next_))}</a>' if next_ else "<span></span>")
        body.append(nav + "</nav>")
        write(p["slug"] + ".html", shell(page_heading(p), "\n".join(body), nav_pages, p["slug"], p["riassunto"]))

    build_home(pages, nav_pages, all_prompts)
    build_prompts(all_prompts, nav_pages)
    build_novita(pages, nav_pages)
    build_recensioni(nav_pages)
    build_note(pages, nav_pages)
    write("404.html", shell("Pagina non trovata", '<article class="testo"><h1>Pagina non trovata</h1>'
          '<p>La pagina che cerchi non esiste o è stata spostata. Prova la <button class="link cerca-apri" type="button">ricerca</button> '
          'o torna all\'<a href="index.html">inizio</a>.</p></article>', nav_pages, "404"))
    with open(os.path.join(OUT, "cerca.json"), "w", encoding="utf-8") as f:
        json.dump(search, f, ensure_ascii=False, separators=(",", ":"))
    with open(os.path.join(OUT, "pagine.json"), "w", encoding="utf-8") as f:
        json.dump({p["slug"]: page_heading(p) for p in pages}, f, ensure_ascii=False)
    base = META.get("indirizzo", "").rstrip("/")
    if base:
        urls = ["index.html", "prompt.html", "novita.html", "recensioni.html"] + [p["slug"] + ".html" for p in pages]
        sm = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + \
             "".join(f"<url><loc>{base}/{u}</loc></url>" for u in urls) + "</urlset>"
        write("sitemap.xml", sm)
        write("robots.txt", f"User-agent: *\nAllow: /\nSitemap: {base}/sitemap.xml\n")
    open(os.path.join(OUT, ".nojekyll"), "w").close()
    print(f"Sito creato in {OUT}: {len(pages)} pagine, {len(all_prompts)} prompt, {len(search)} sezioni indicizzate")


def write(name, text):
    with open(os.path.join(OUT, name), "w", encoding="utf-8") as f:
        f.write(text)


def build_home(pages, nav_pages, prompts):
    m = META
    chapters = [p for p in pages if p["kind"] == "chapter"]
    parts = [p for p in pages if p["kind"] == "part"]
    cards = []
    for pt in parts:
        kids = [c for c in pages if c["kind"] in ("chapter", "appendix") and c.get("part") is pt["part"]]
        rng = f"Capitoli {kids[0]['label']}–{kids[-1]['label']}" if kids and kids[0]["kind"] == "chapter" else "Appendici A–G"
        cards.append(f'<a class="parte-card" href="{pt["slug"]}.html"><span class="parte-num">{pt["part"]["roman"] or "+"}</span>'
                     f'<strong>{esc(pt["part"]["name"])}</strong><span class="piccolo">{rng}</span></a>')
    body = f"""
<section class="eroe">
  <p class="sopratitolo">Guida non ufficiale · Versione {esc(m['versione'])} · aggiornata al {esc(m['verificato_al'])}</p>
  <h1>{esc(m['titolo'])}</h1>
  <p class="eroe-sotto">{esc(m['sottotitolo'])}</p>
  <p>{len(chapters)} capitoli, {len(prompts)} prompt pronti da copiare, 22 schemi e un ripasso per ogni capitolo. Dal primo messaggio a Claude fino a Claude Code, alle API e agli agenti.</p>
  <div class="eroe-azioni">
    <a class="bottone" href="come-usare-questo-manuale.html">Inizia a leggere</a>
    <button class="bottone secondario cerca-apri" type="button">Cerca un argomento</button>
    <a class="bottone secondario" href="prompt.html">Sfoglia i prompt</a>
  </div>
</section>
<section>
  <h2 class="titolo-sezione">Da dove parto?</h2>
  <div class="percorsi">
    <a class="percorso" href="01-che-cos-e-claude.html"><span class="livello livello-base">Base</span><strong>Non ho mai usato Claude</strong><span>Parti dalla Parte I e segui l'ordine: in un pomeriggio sei operativo.</span></a>
    <a class="percorso" href="05-le-basi-del-prompting.html"><span class="livello livello-intermedio">Intermedio</span><strong>Lo uso, ma voglio di più</strong><span>Prompting, Progetti, Artifacts, la suite e i connettori.</span></a>
    <a class="percorso" href="23-introduzione-a-claude-code.html"><span class="livello livello-avanzato">Avanzato</span><strong>Voglio automatizzare e programmare</strong><span>Claude Code, API, Agent SDK, MCP e agenti.</span></a>
  </div>
  <p class="piccolo">Percorsi completi nell'<a href="{next(p['slug'] for p in pages if p.get('label') == 'D')}.html">Appendice D</a> · Scheda da stampare nell'<a href="{next(p['slug'] for p in pages if p.get('label') == 'F')}.html">Appendice F</a></p>
</section>
<section>
  <h2 class="titolo-sezione">Le parti del manuale</h2>
  <div class="parti">{''.join(cards)}</div>
</section>
<section class="riga-due">
  <div class="riquadro-home">
    <h2>Sempre aggiornato</h2>
    <p>Anthropic rilascia novità quasi ogni settimana. Ogni settimana questo manuale viene confrontato con le note di rilascio ufficiali e le modifiche approvate dall'autore compaiono qui e nel registro delle versioni.</p>
    <a href="novita.html">Guarda le novità →</a>
  </div>
  <div class="riquadro-home">
    <h2>Dì la tua</h2>
    <p>Alla fine di ogni capitolo puoi lasciare una recensione con le stelle, segnalare un errore all'autore o prendere note personali che restano sul tuo dispositivo.</p>
    <a href="recensioni.html">Leggi le recensioni →</a>
  </div>
</section>"""
    write("index.html", shell(m["titolo"], body, nav_pages, "index"))


def build_prompts(prompts, nav_pages):
    groups = {}
    for pr in prompts:
        groups.setdefault(pr["capitolo"], []).append(pr)
    opts = "".join(f'<option value="{esc(slugify(k))}">{esc(k)}</option>' for k in groups)
    parts = [f'<div class="briciole"><a href="index.html">Inizio</a></div><article class="testo larga"><p class="sopratitolo">Raccolta</p>'
             f'<h1>Tutti i prompt</h1><p class="in-breve">{len(prompts)} prompt pronti, raccolti da tutti i capitoli. '
             'Premi <strong>Copia</strong>, incollali in Claude e sostituisci le parti tra parentesi quadre con i tuoi dati.</p>'
             '<div class="filtri"><input type="search" class="filtro-testo" placeholder="Filtra i prompt (es. email, Excel, sito)…" aria-label="Filtra i prompt">'
             f'<select class="filtro-cap" aria-label="Filtra per capitolo"><option value="">Tutti i capitoli</option>{opts}</select>'
             '<span class="filtro-conta piccolo"></span></div>']
    for cap, items in groups.items():
        parts.append(f'<section class="gruppo-prompt" data-cap="{esc(slugify(cap))}"><h2><a href="{items[0]["pagina"]}.html">{esc(cap)}</a></h2>')
        for pr in items:
            link = f'{pr["pagina"]}.html' + (f'#{pr["ancora"]}' if pr["ancora"] else "")
            parts.append(f'<div class="voce-prompt"><a class="piccolo" href="{esc(link)}">{esc(pr["sezione"])}</a>'
                         f'<div class="copiabile prompt"><div class="copiabile-testa"><span>Prompt</span><button class="copia" type="button" aria-label="Copia il testo">Copia</button></div>'
                         f'<pre><code>{esc(pr["testo"])}</code></pre></div></div>')
        parts.append("</section>")
    parts.append("</article>")
    write("prompt.html", shell("Tutti i prompt", "\n".join(parts), nav_pages, "prompt",
                               "Raccolta di tutti i prompt pronti del Manuale di Claude, da copiare e adattare."))


def build_novita(pages, nav_pages):
    g = next(p for p in pages if p.get("label") == "G")
    e = next(p for p in pages if p.get("label") == "E")
    agg = []
    path = os.path.join(ROOT, "aggiornamenti.json")
    if os.path.exists(path):
        agg = json.load(open(path, encoding="utf-8"))
    items = "".join(
        f'<li><time>{esc(a["data"])}</time><div><strong>{esc(a["titolo"])}</strong><p>{esc(a["testo"])}</p>'
        + ("".join(f'<a href="{esc(x["pagina"])}.html">{esc(x["nome"])}</a> ' for x in a.get("pagine", [])))
        + "</div></li>" for a in agg)
    body = f"""<div class="briciole"><a href="index.html">Inizio</a></div>
<article class="testo"><p class="sopratitolo">Aggiornamenti</p><h1>Novità e aggiornamenti</h1>
<p class="in-breve">Anthropic aggiorna Claude quasi ogni settimana. Qui trovi le modifiche portate nel manuale, dalla più recente.</p>
<div class="meta"><span class="meta-voce">Ultimo controllo delle fonti ufficiali: {esc(META['ultimo_controllo'])}</span></div>
<h2>Ultimi aggiornamenti del manuale</h2>
{'<ol class="cronologia">' + items + '</ol>' if items else '<p>Nessun aggiornamento dopo la prima edizione.</p>'}
<aside class="riquadro riquadro-nota"><p><strong>Come funziona.</strong> Ogni settimana un'attività programmata di Claude legge le note di rilascio ufficiali di Anthropic, confronta le novità con il manuale e prepara le modifiche. L'autore le controlla e le approva: solo allora compaiono qui. Per questo tra l'annuncio di una novità e il suo arrivo nel manuale possono passare alcuni giorni. Le fonti ufficiali sono nell'<a href="{next(p['slug'] for p in pages if p.get('label') == 'C')}.html">Appendice C</a>.</p></aside>
<h2 id="registro">Registro delle versioni</h2>
{g['html']}
<h2 id="cronologia">Cronologia delle novità di Claude</h2>
{e['html']}
</article>"""
    write("novita.html", shell("Novità e aggiornamenti", body, nav_pages, "novita",
                               "Le ultime modifiche al Manuale di Claude e la cronologia delle novità di Claude."))


def build_recensioni(nav_pages):
    body = """<div class="briciole"><a href="index.html">Inizio</a></div>
<article class="testo"><p class="sopratitolo">Comunità</p><h1>Recensioni</h1>
<p class="in-breve">Cosa pensano i lettori del manuale. Puoi lasciare la tua qui o alla fine di ogni capitolo.</p>
<div class="recensioni-media"></div>
<div class="recensioni-tutte"></div>
</article>
<section class="interazioni sola">
  <div class="blocco-recensioni" data-pagina="generale" data-titolo="Il manuale in generale">
    <h2>Recensisci il manuale</h2>
    <form class="recensione-form">
      <span class="voto-etichetta">Il tuo voto</span><fieldset class="stelle" aria-label="Il tuo voto, da 1 a 5 stelle">""" + "".join(
        f'<input type="radio" name="voto" id="g{i}" value="{i}"><label for="g{i}" title="{i} su 5">★</label>' for i in range(5, 0, -1)) + """</fieldset>
      <label>Nome (facoltativo)<input name="nome" maxlength="40" autocomplete="nickname"></label>
      <label>Commento<textarea name="testo" maxlength="1500" rows="4" required placeholder="Ti è stato utile? Cosa miglioreresti?"></textarea></label>
      <label class="tipo"><input type="checkbox" name="privato"> Messaggio privato per l'autore (non pubblicato)</label>
      <input class="trappola" name="sito_web" tabindex="-1" autocomplete="off" aria-hidden="true">
      <button type="submit">Invia</button>
      <p class="piccolo">Le recensioni compaiono dopo l'approvazione dell'autore. Non scrivere dati personali.</p>
    </form>
  </div>
</section>"""
    write("recensioni.html", shell("Recensioni", body, nav_pages, "recensioni",
                                   "Le recensioni dei lettori del Manuale di Claude."))


def build_note(pages, nav_pages):
    body = """<div class="briciole"><a href="index.html">Inizio</a></div>
<article class="testo"><p class="sopratitolo">Solo per te</p><h1>Le mie note</h1>
<p class="in-breve">Tutte le note che hai scritto alla fine dei capitoli. Sono salvate solo in questo browser: se cambi dispositivo o cancelli i dati del browser le perdi, quindi scaricale ogni tanto.</p>
<div class="note-azioni"><button class="bottone note-scarica" type="button">Scarica le note (.md)</button>
<label class="bottone secondario">Importa note<input type="file" class="note-importa" accept=".json,application/json" hidden></label>
<button class="bottone secondario note-esporta" type="button">Copia di sicurezza (.json)</button></div>
<div class="note-elenco"></div>
</article>"""
    write("note.html", shell("Le mie note", body, nav_pages, "note"))


if __name__ == "__main__":
    build()
