/* Manuale di Claude — funzioni del sito:
   copia e compila i prompt, ricerca, tema, menu, note, progressi, quiz, glossario, recensioni, app installabile. */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var body = document.body;
  var pagina = body.dataset.pagina;
  var RADICE = body.dataset.radice || "";
  var CFG = window.MANUALE_CONFIG || {};
  var EN = document.documentElement.lang === "en";
  var LOC = EN ? "en-GB" : "it-IT";

  var S = EN ? {
    copied: "Copied ✓", copiedMsg: "Text copied: paste it into Claude", copyFail: "Copy failed: select the text and press Ctrl+C",
    copy: "Copy", fill: "Fill in", fillClose: "Close", fillHint: "Fill in the fields: the prompt updates as you type. Empty fields stay as they are.",
    fillReset: "Clear", searchOffline: "Search works when the site is online (or served by a local web server).",
    searchShort: "Type at least two letters. Examples: <em>Artifacts</em>, <em>pricing</em>, <em>Excel</em>, <em>MCP</em>, <em>video editing</em>.",
    searchNone: "No results. Try a synonym or a shorter word.", searchFuzzy: "Showing results for similar words: ",
    saved: "Saved at ", noNotes: "You have not written any notes yet. You will find the notes box at the end of each chapter.",
    noNotesDl: "No notes to download", imported: " items imported", badFile: "Invalid file",
    notesTitle: "# My notes on the Claude Manual", markRead: "Mark as read", read: "Read ✓",
    chaptersRead: function (a, b) { return a + " of " + b + " chapters read"; },
    pathDone: function (a, b) { return a + "/" + b + " read"; },
    quizCheck: "Check answers", quizRetry: "Try again", quizScore: function (a, b) { return "You got " + a + " out of " + b + " right."; },
    quizBest: "Best score: ", quizAll: "Answer every question first",
    revOff: "Reviews will be active once the site is published. Meanwhile you can use your personal notes.",
    revOffAll: "Reviews will appear here once the site is published.",
    revFirst: "No reviews yet: be the first!", revLoadFail: "Cannot load reviews right now.",
    revOne: " review", revMany: " reviews", revOut: " out of 5", anon: "Anonymous reader",
    pickStars: "Choose a rating from 1 to 5 stars", writeComment: "Write a short comment", wait: "Please wait a minute before sending another",
    thanksPriv: "Thank you! Your message has reached the author.", thanksRev: "Thank you! Your review will appear after the author approves it.",
    sendFail: "Sending failed, please try again later", installed: "Installed: you will find it among your apps", shown: " prompts shown"
  } : {
    copied: "Copiato ✓", copiedMsg: "Testo copiato: incollalo in Claude", copyFail: "Copia non riuscita: seleziona il testo e usa Ctrl+C",
    copy: "Copia", fill: "Compila", fillClose: "Chiudi", fillHint: "Compila i campi: il prompt si aggiorna mentre scrivi. I campi vuoti restano come sono.",
    fillReset: "Svuota", searchOffline: "La ricerca funziona quando il sito è online (o aperto con un piccolo server locale).",
    searchShort: "Scrivi almeno due lettere. Esempi: <em>Artifacts</em>, <em>prezzi</em>, <em>Excel</em>, <em>MCP</em>, <em>montaggio video</em>.",
    searchNone: "Nessun risultato. Prova con un sinonimo o una parola più breve.", searchFuzzy: "Risultati per parole simili: ",
    saved: "Salvata alle ", noNotes: "Non hai ancora scritto note. Le trovi in fondo a ogni capitolo.",
    noNotesDl: "Nessuna nota da scaricare", imported: " elementi importati", badFile: "File non valido",
    notesTitle: "# Le mie note sul Manuale di Claude", markRead: "Segna come letto", read: "Letto ✓",
    chaptersRead: function (a, b) { return a + " capitoli letti su " + b; },
    pathDone: function (a, b) { return a + "/" + b + " letti"; },
    quizCheck: "Verifica le risposte", quizRetry: "Riprova", quizScore: function (a, b) { return "Hai risposto bene a " + a + " domande su " + b + "."; },
    quizBest: "Miglior risultato: ", quizAll: "Rispondi prima a tutte le domande",
    revOff: "Le recensioni saranno attive quando il sito sarà pubblicato. Intanto puoi usare le note personali.",
    revOffAll: "Le recensioni compariranno qui quando il sito sarà pubblicato.",
    revFirst: "Ancora nessuna recensione: scrivi la prima!", revLoadFail: "Non riesco a caricare le recensioni in questo momento.",
    revOne: " recensione", revMany: " recensioni", revOut: " su 5", anon: "Lettore anonimo",
    pickStars: "Scegli un voto da 1 a 5 stelle", writeComment: "Scrivi un breve commento", wait: "Attendi un minuto prima di inviarne un'altra",
    thanksPriv: "Grazie! Il messaggio è arrivato all'autore.", thanksRev: "Grazie! La recensione comparirà dopo l'approvazione dell'autore.",
    sendFail: "Invio non riuscito, riprova più tardi", installed: "Installato: lo trovi tra le tue app", shown: " prompt mostrati"
  };

  function avviso(msg) {
    var a = $(".avviso"); if (!a) return;
    a.textContent = msg; a.classList.add("su");
    clearTimeout(avviso.t); avviso.t = setTimeout(function () { a.classList.remove("su"); }, 2400);
  }
  function memoria(k, v) {
    try {
      if (v === undefined) return localStorage.getItem(k);
      if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v);
    } catch (e) { return null; }
  }
  function escHtml(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function norm(s) { return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

  /* ---------- copia ---------- */
  function copiaTesto(t) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(t);
    return new Promise(function (ok, ko) {
      var ta = document.createElement("textarea"); ta.value = t; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy") ? ok() : ko(); } catch (e) { ko(e); } finally { ta.remove(); }
    });
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest(".copia"); if (!b) return;
    var pre = b.closest(".copiabile").querySelector("pre");
    copiaTesto(pre.innerText.replace(/\n$/, "")).then(function () {
      b.textContent = S.copied; b.classList.add("fatto"); avviso(S.copiedMsg);
      setTimeout(function () { b.textContent = S.copy; b.classList.remove("fatto"); }, 1800);
    }, function () { avviso(S.copyFail); });
  });

  /* ---------- prompt compilabili ---------- */
  var RE_SEGNAPOSTO = /\[([^\[\]\n]{2,90})\]/g;
  $$(".copiabile.prompt").forEach(function (box) {
    var pre = $("pre", box), code = $("code", pre) || pre;
    var originale = code.textContent;
    var nomi = [];
    originale.replace(RE_SEGNAPOSTO, function (m, n) { if (n.trim() && nomi.indexOf(n) < 0) nomi.push(n); return m; });
    if (!nomi.length) return;
    var valori = {};
    function disegna() {
      var h = "", ultimo = 0;
      originale.replace(RE_SEGNAPOSTO, function (m, n, pos) {
        h += escHtml(originale.slice(ultimo, pos));
        var v = valori[n];
        h += v ? '<span class="riempito">' + escHtml(v) + "</span>" : '<span class="segnaposto">' + escHtml(m) + "</span>";
        ultimo = pos + m.length; return m;
      });
      code.innerHTML = h + escHtml(originale.slice(ultimo));
    }
    disegna();
    var btn = el("button", "compila", S.fill); btn.type = "button"; btn.setAttribute("aria-expanded", "false");
    var testa = $(".copiabile-testa", box);
    testa.insertBefore(btn, $(".copia", testa));
    var modulo = null;
    btn.addEventListener("click", function () {
      if (!modulo) {
        modulo = el("div", "compila-modulo"); modulo.hidden = true;
        modulo.appendChild(el("p", "piccolo", S.fillHint));
        nomi.forEach(function (n) {
          var lab = el("label"); lab.appendChild(el("span", null, n));
          var lungo = /testo|text|incolla|paste|codice|code|descri|elenco|list|note|dati|data|email|messaggio|message/i.test(n);
          var inp = document.createElement(lungo ? "textarea" : "input");
          if (lungo) inp.rows = 2;
          inp.addEventListener("input", function () { valori[n] = inp.value; disegna(); });
          lab.appendChild(inp); modulo.appendChild(lab);
        });
        var svuota = el("button", "link", S.fillReset); svuota.type = "button";
        svuota.addEventListener("click", function () { valori = {}; $$("input,textarea", modulo).forEach(function (i) { i.value = ""; }); disegna(); });
        modulo.appendChild(svuota);
        box.appendChild(modulo);
      }
      modulo.hidden = !modulo.hidden;
      btn.textContent = modulo.hidden ? S.fill : S.fillClose;
      btn.setAttribute("aria-expanded", String(!modulo.hidden));
      if (!modulo.hidden) $("input,textarea", modulo).focus();
    });
  });

  /* ---------- tema e menu ---------- */
  var tema = $(".tema");
  if (tema) tema.addEventListener("click", function () {
    var d = document.documentElement;
    var scuro = d.dataset.tema ? d.dataset.tema === "scuro" : matchMedia("(prefers-color-scheme: dark)").matches;
    d.dataset.tema = scuro ? "chiaro" : "scuro"; memoria("tema", d.dataset.tema);
  });
  var menu = $(".menu");
  if (menu) menu.addEventListener("click", function () {
    var aperto = body.classList.toggle("menu-aperto");
    menu.setAttribute("aria-expanded", aperto ? "true" : "false");
  });
  document.addEventListener("click", function (e) {
    if (body.classList.contains("menu-aperto") && !e.target.closest(".laterale,.menu")) body.classList.remove("menu-aperto");
  });
  var lat = $(".laterale"), att = $(".indice a.attivo");
  if (lat && att) lat.scrollTop = att.offsetTop - lat.clientHeight / 2;

  /* ---------- glossario ---------- */
  var pop = null;
  function mostraDef(g) {
    if (!pop) { pop = el("div", "gloss-pop"); pop.setAttribute("role", "tooltip"); document.body.appendChild(pop); }
    pop.textContent = ""; pop.appendChild(el("strong", null, g.textContent + ": ")); pop.appendChild(document.createTextNode(g.dataset.def));
    pop.style.display = "block";
    var r = g.getBoundingClientRect(), w = pop.offsetWidth;
    var x = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), window.innerWidth - w - 8);
    var y = r.bottom + 8;
    if (y + pop.offsetHeight > window.innerHeight - 8) y = r.top - pop.offsetHeight - 8;
    pop.style.left = x + "px"; pop.style.top = y + "px";
  }
  function nascondiDef() { if (pop) pop.style.display = "none"; }
  $$(".gloss").forEach(function (g) {
    g.addEventListener("mouseenter", function () { mostraDef(g); });
    g.addEventListener("mouseleave", nascondiDef);
    g.addEventListener("focus", function () { mostraDef(g); });
    g.addEventListener("blur", nascondiDef);
  });
  window.addEventListener("scroll", nascondiDef, { passive: true });

  /* ---------- ricerca ---------- */
  var indice = null, vocab = null, box = $(".cerca"), campo = box && $("input", box), ris = box && $(".cerca-risultati", box), sel = -1;
  var SINONIMI = {
    ppt: "slides", powerpoint: "slides", presentazione: "slides", presentazioni: "slides", excel: "sheets", foglio: "sheets",
    prezzo: "prezzi", costo: "prezzi", costi: "prezzi", abbonamento: "piani", video: "motion", sito: "siti",
    programmare: "code", plugin: "skills", estensioni: "connettori", pricing: "plans", price: "plans", spreadsheet: "sheets"
  };
  function carica() {
    if (indice) return Promise.resolve(indice);
    return fetch("cerca.json").then(function (r) { return r.json(); }).then(function (d) {
      var v = {};
      d.forEach(function (s) {
        s.nt = norm(s.t); s.nx = norm(s.x); s.nc = norm(s.c);
        (s.nt + " " + s.nx).split(/[^a-z0-9]+/).forEach(function (w) { if (w.length >= 4) v[w] = 1; });
      });
      indice = d; vocab = Object.keys(v); return d;
    });
  }
  function distanza(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    var prev = [], i, j;
    for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) {
      var cur = [i], best = i;
      for (j = 1; j <= b.length; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (cur[j] < best) best = cur[j];
      }
      if (best > max) return max + 1;
      prev = cur;
    }
    return prev[b.length];
  }
  function simili(p) {
    var max = p.length >= 8 ? 2 : 1, cand = [];
    vocab.forEach(function (w) { var d = distanza(p, w, max); if (d <= max) cand.push([d, w]); });
    cand.sort(function (a, b) { return a[0] - b[0]; });
    return cand.slice(0, 4).map(function (c) { return c[1]; });
  }
  function presente(p) { for (var i = 0; i < indice.length; i++) if (indice[i].nx.indexOf(p) >= 0 || indice[i].nt.indexOf(p) >= 0) return true; return false; }
  function apri() {
    if (!box) return; box.hidden = false; campo.focus(); campo.select();
    carica().then(cerca, function () { ris.innerHTML = '<div class="cerca-vuoto">' + S.searchOffline + "</div>"; });
  }
  function chiudi() { if (box) box.hidden = true; }
  function evidenzia(testo, parole) {
    var h = escHtml(testo);
    parole.forEach(function (p) {
      if (p.length < 2) return;
      var re = new RegExp("(" + p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "gi");
      h = h.replace(re, "<mark>$1</mark>");
    });
    return h;
  }
  function estratto(s, parole) {
    var i = -1;
    for (var k = 0; k < parole.length && i < 0; k++) i = s.nx.indexOf(parole[k]);
    var start = Math.max(0, i - 60);
    return (start > 0 ? "…" : "") + s.x.substr(start, 170) + (s.x.length > start + 170 ? "…" : "");
  }
  function cerca() {
    if (!indice) return;
    var q = norm(campo.value.trim());
    sel = -1;
    if (q.length < 2) { ris.innerHTML = '<div class="cerca-vuoto">' + S.searchShort + "</div>"; return; }
    var parole = q.split(/\s+/).filter(Boolean), gruppi = [], corrette = [];
    parole.forEach(function (p) {
      var alt = [p];
      if (SINONIMI[p]) alt.push(SINONIMI[p]);
      if (p.length >= 4 && !presente(p)) { var sm = simili(p); alt = alt.concat(sm); if (sm.length) corrette.push(sm[0]); }
      gruppi.push(alt);
    });
    var out = [];
    indice.forEach(function (s) {
      var punti = 0;
      for (var g = 0; g < gruppi.length; g++) {
        var hitG = false;
        for (var a = 0; a < gruppi[g].length; a++) {
          var p = gruppi[g][a], peso = a === 0 ? 1 : 0.7;
          if (s.nt.indexOf(p) >= 0) { punti += 10 * peso; hitG = true; }
          if (s.nc.indexOf(p) >= 0) { punti += 4 * peso; hitG = true; }
          var c = s.nx.split(p).length - 1;
          if (c) { punti += Math.min(c, 6) * peso; hitG = true; }
        }
        if (!hitG) return;
      }
      if (s.nx.indexOf(q) >= 0 || s.nt.indexOf(q) >= 0) punti += 8;
      out.push([punti, s]);
    });
    out.sort(function (a, b) { return b[0] - a[0]; });
    out = out.slice(0, 30);
    if (!out.length) { ris.innerHTML = '<div class="cerca-vuoto">' + S.searchNone + "</div>"; return; }
    var tutte = [].concat.apply([], gruppi);
    var pre = corrette.length ? '<div class="cerca-vuoto">' + S.searchFuzzy + "<strong>" + escHtml(corrette.join(", ")) + "</strong></div>" : "";
    ris.innerHTML = pre + out.map(function (o) {
      var s = o[1], url = s.p + ".html" + (s.a ? "#" + s.a : "");
      return '<a href="' + escHtml(url) + '"><span class="r-cap">' + escHtml(s.c) + '</span><span class="r-tit">' +
        evidenzia(s.t || s.c, tutte) + '</span><span class="r-est">' + evidenzia(estratto(s, tutte), tutte) + "</span></a>";
    }).join("");
  }
  $$(".cerca-apri").forEach(function (b) { b.addEventListener("click", apri); });
  if (box) {
    $(".cerca-chiudi", box).addEventListener("click", chiudi);
    box.addEventListener("click", function (e) { if (e.target === box) chiudi(); });
    var tempo; campo.addEventListener("input", function () { clearTimeout(tempo); tempo = setTimeout(cerca, 90); });
    campo.addEventListener("keydown", function (e) {
      var voci = $$("a", ris);
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault(); if (!voci.length) return;
        sel = (sel + (e.key === "ArrowDown" ? 1 : -1) + voci.length) % voci.length;
        voci.forEach(function (v, i) { v.classList.toggle("sel", i === sel); }); voci[sel].scrollIntoView({ block: "nearest" });
      } else if (e.key === "Enter" && voci.length) { location.href = voci[Math.max(sel, 0)].href; }
    });
    ris.addEventListener("click", chiudi);
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") chiudi();
    var dentro = /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
    if (!dentro && (e.key === "/" || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k"))) { e.preventDefault(); apri(); }
  });

  /* ---------- filtro dei prompt ---------- */
  var ft = $(".filtro-testo"), fc = $(".filtro-cap");
  function filtra() {
    var q = norm(ft.value.trim()), cap = fc.value, n = 0;
    $$(".gruppo-prompt").forEach(function (g) {
      var vis = 0, capOk = !cap || g.dataset.cap === cap;
      $$(".voce-prompt", g).forEach(function (v) {
        var ok = capOk && (!q || norm(v.textContent).indexOf(q) >= 0);
        v.hidden = !ok; if (ok) { vis++; n++; }
      });
      g.hidden = !vis;
    });
    $(".filtro-conta").textContent = n + S.shown;
  }
  if (ft) { ft.addEventListener("input", filtra); fc.addEventListener("change", filtra); filtra(); }

  /* ---------- progressi di lettura ---------- */
  function letto(id) { return memoria("letto:" + id) === "1"; }
  function aggiornaLetti() {
    $$(".indice a[data-id], .scheda[data-id]").forEach(function (a) { a.classList.toggle("letto", letto(a.dataset.id)); });
    var qualcuno = false;
    $$("[data-ids]").forEach(function (c) {
      var ids = c.dataset.ids.split(" ").filter(Boolean); if (!ids.length) return;
      var n = ids.filter(letto).length; if (n) qualcuno = true;
      var barra = $(".barra", c); if (!barra) return;
      barra.hidden = n === 0; $("span", barra).style.width = Math.round(100 * n / ids.length) + "%";
      barra.title = S.pathDone(n, ids.length);
    });
    var av = $(".avanzamento");
    if (av) {
      var tutti = $$(".indice a[data-id^='cap-']"), n = tutti.filter(function (a) { return letto(a.dataset.id); }).length;
      av.hidden = !qualcuno;
      if (qualcuno) { $(".avanzamento-totale .barra span").style.width = Math.round(100 * n / tutti.length) + "%"; $(".avanzamento-testo").textContent = S.chaptersRead(n, tutti.length); }
    }
  }
  var lb = $(".letto-btn");
  if (lb) {
    var aggiornaBtn = function () {
      var si = letto(lb.dataset.id); lb.setAttribute("aria-pressed", String(si)); lb.classList.toggle("si", si);
      $(".letto-testo", lb).textContent = si ? S.read : S.markRead;
      var segno = $(".letto-segno"); if (segno) segno.hidden = !si;
    };
    lb.addEventListener("click", function () { memoria("letto:" + lb.dataset.id, letto(lb.dataset.id) ? null : "1"); aggiornaBtn(); aggiornaLetti(); });
    aggiornaBtn();
  }
  aggiornaLetti();

  /* ---------- quiz ---------- */
  $$(".blocco-quiz").forEach(function (q) {
    var dati; try { dati = JSON.parse($(".quiz-dati", q).textContent); } catch (e) { return; }
    var cont = $(".quiz", q), id = q.dataset.id;
    function disegna() {
      cont.textContent = "";
      dati.forEach(function (d, i) {
        var f = el("fieldset", "quiz-domanda"); f.appendChild(el("legend", null, (i + 1) + ". " + d.q));
        d.o.forEach(function (o, j) {
          var l = el("label", "quiz-opzione"), r = document.createElement("input");
          r.type = "radio"; r.name = id + "-q" + i; r.value = j; l.appendChild(r); l.appendChild(el("span", null, o)); f.appendChild(l);
        });
        f.appendChild(el("p", "quiz-spiega"));
        cont.appendChild(f);
      });
      var b = el("button", "bottone quiz-verifica", S.quizCheck); b.type = "button"; cont.appendChild(b);
      var esito = el("p", "quiz-esito"); esito.setAttribute("aria-live", "polite"); cont.appendChild(esito);
      var best = memoria("quiz:" + id); if (best) esito.textContent = S.quizBest + best + "/" + dati.length;
      b.addEventListener("click", function () {
        if (b.dataset.fatto) { disegna(); return; }
        var risposte = dati.map(function (d, i) { var c = $("input[name='" + id + "-q" + i + "']:checked", cont); return c ? +c.value : -1; });
        if (risposte.indexOf(-1) >= 0) { avviso(S.quizAll); return; }
        var giuste = 0;
        $$(".quiz-domanda", cont).forEach(function (f, i) {
          var ok = risposte[i] === dati[i].c; if (ok) giuste++;
          f.classList.add(ok ? "giusta" : "sbagliata");
          $$(".quiz-opzione", f).forEach(function (l, j) { if (j === dati[i].c) l.classList.add("corretta"); $("input", l).disabled = true; });
          $(".quiz-spiega", f).textContent = (ok ? "✓ " : "✗ ") + dati[i].e;
        });
        esito.textContent = S.quizScore(giuste, dati.length);
        var prima = +(memoria("quiz:" + id) || 0); if (giuste > prima) memoria("quiz:" + id, String(giuste));
        b.textContent = S.quizRetry; b.dataset.fatto = "1";
      });
    }
    disegna();
  });

  /* ---------- note personali ---------- */
  var nota = $(".nota-testo");
  if (nota) {
    var chiave = "nota:" + pagina, st = $(".nota-stato"), t2;
    nota.value = memoria(chiave) || "";
    nota.addEventListener("input", function () {
      clearTimeout(t2);
      t2 = setTimeout(function () {
        if (nota.value.trim()) { memoria(chiave, nota.value); memoria("nota-data:" + pagina, new Date().toISOString()); }
        else { memoria(chiave, null); memoria("nota-data:" + pagina, null); }
        st.textContent = S.saved + new Date().toLocaleTimeString(LOC, { hour: "2-digit", minute: "2-digit" });
      }, 400);
    });
  }
  function datiLocali() {
    var out = {};
    try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (/^(nota|nota-data|letto|quiz):/.test(k)) out[k] = localStorage.getItem(k); } } catch (e) {}
    return out;
  }
  function scarica(nome, testo, tipo) {
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([testo], { type: tipo })); a.download = nome;
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  var elenco = $(".note-elenco");
  if (elenco) {
    fetch("pagine.json").then(function (r) { return r.json(); }).catch(function () { return {}; }).then(function (P) {
      function note() {
        var d = datiLocali();
        return Object.keys(d).filter(function (k) { return k.indexOf("nota:") === 0; }).sort()
          .map(function (k) { var id = k.slice(5); return { testo: d[k], titolo: (P[id] && P[id].t) || id, url: P[id] ? P[id].u + ".html" : "#" }; });
      }
      function mostra() {
        var n = note(); elenco.textContent = "";
        if (!n.length) { elenco.appendChild(el("p", "disattivo", S.noNotes)); return; }
        n.forEach(function (x) {
          var d = el("div", "nota-voce"), h = el("h3"), a = el("a", null, x.titolo); a.href = x.url;
          h.appendChild(a); d.appendChild(h); d.appendChild(el("p", null, x.testo)); elenco.appendChild(d);
        });
      }
      mostra();
      $(".note-scarica").addEventListener("click", function () {
        var n = note(); if (!n.length) return avviso(S.noNotesDl);
        scarica(EN ? "my-claude-manual-notes.md" : "mie-note-manuale-claude.md",
          S.notesTitle + "\n\n" + n.map(function (x) { return "## " + x.titolo + "\n\n" + x.testo + "\n"; }).join("\n"), "text/markdown");
      });
      $(".note-esporta").addEventListener("click", function () {
        scarica(EN ? "claude-manual-backup.json" : "manuale-claude-copia.json", JSON.stringify(datiLocali(), null, 2), "application/json");
      });
      $(".note-importa").addEventListener("change", function (e) {
        var f = e.target.files[0]; if (!f) return;
        f.text().then(function (t) {
          var d = JSON.parse(t), n = 0;
          Object.keys(d).forEach(function (k) { if (/^(nota|nota-data|letto|quiz):[\w-]+$/.test(k) && typeof d[k] === "string") { memoria(k, d[k]); n++; } });
          avviso(n + S.imported); mostra();
        }).catch(function () { avviso(S.badFile); });
      });
    });
  }

  /* ---------- recensioni (Supabase) ---------- */
  var attive = !!(CFG.supabaseUrl && CFG.supabaseAnonKey);
  var API = attive ? CFG.supabaseUrl.trim().replace(/\/+$/, "").replace(/\/rest\/v1$/, "") + "/rest/v1/recensioni" : "";
  function richiesta(url, opz) {
    opz = opz || {};
    var h = { apikey: CFG.supabaseAnonKey.trim(), "Content-Type": "application/json" };
    // le vecchie chiavi "anon" sono JWT (iniziano con eyJ) e vanno anche in Authorization; le nuove "publishable" no
    if (/^eyJ/.test(CFG.supabaseAnonKey)) h.Authorization = "Bearer " + CFG.supabaseAnonKey;
    opz.headers = Object.assign(h, opz.headers || {});
    return fetch(url, opz).then(function (r) { if (!r.ok) throw new Error(r.status); return r.status === 204 || r.status === 201 ? null : r.json(); });
  }
  function stelle(n) { return "★★★★★".slice(0, n) + "☆☆☆☆☆".slice(0, 5 - n); }
  function dataLoc(s) { try { return new Date(s).toLocaleDateString(LOC, { day: "numeric", month: "long", year: "numeric" }); } catch (e) { return ""; } }
  function voceRecensione(r, P) {
    var d = el("div", "recensione"), top = el("div");
    var v = el("span", "voto", stelle(r.voto)); v.setAttribute("aria-label", r.voto + S.revOut);
    top.appendChild(v); top.appendChild(el("span", "chi", " " + (r.nome || S.anon))); top.appendChild(el("span", "quando", " · " + dataLoc(r.creata_il)));
    d.appendChild(top);
    if (P && r.pagina !== "generale" && P[r.pagina]) { var a = el("a", "dove", P[r.pagina].t); a.href = P[r.pagina].u + ".html"; d.appendChild(a); }
    d.appendChild(el("p", null, r.testo));
    return d;
  }
  function media(box, lista) {
    if (!box) return;
    if (!lista.length) { box.textContent = S.revFirst; return; }
    var m = lista.reduce(function (s, r) { return s + r.voto; }, 0) / lista.length;
    var f = m.toFixed(1); if (!EN) f = f.replace(".", ",");
    box.textContent = ""; box.appendChild(el("b", null, f + " ★"));
    box.appendChild(document.createTextNode(S.revOut + " · " + lista.length + (lista.length === 1 ? S.revOne : S.revMany)));
    var badge = $(".voto-medio"); if (badge) { badge.hidden = false; badge.textContent = "★ " + f + " (" + lista.length + ")"; }
  }
  $$(".blocco-recensioni").forEach(function (blocco) {
    var form = $(".recensione-form", blocco), pg = blocco.dataset.pagina;
    if (!attive) { form.replaceWith(el("p", "disattivo", S.revOff)); return; }
    var lista = $(".recensioni-lista", blocco), med = $(".recensioni-media", blocco);
    if (lista) richiesta(API + "?select=pagina,nome,voto,testo,creata_il&pagina=eq." + encodeURIComponent(pg) + "&order=creata_il.desc&limit=50")
      .then(function (rows) { media(med, rows); rows.forEach(function (r) { lista.appendChild(voceRecensione(r)); }); })
      .catch(function () { if (med) med.textContent = S.revLoadFail; });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = new FormData(form);
      if (f.get("sito_web")) return;
      var voto = parseInt(f.get("voto"), 10), privato = !!f.get("privato");
      if (!privato && !(voto >= 1 && voto <= 5)) return avviso(S.pickStars);
      var testo = String(f.get("testo") || "").trim();
      if (testo.length < 3) return avviso(S.writeComment);
      if (Date.now() - parseInt(memoria("ultima-recensione") || "0", 10) < 60000) return avviso(S.wait);
      var btn = $("button[type=submit]", form); btn.disabled = true;
      richiesta(API, { method: "POST", headers: { Prefer: "return=minimal" }, body: JSON.stringify({
        pagina: pg, nome: String(f.get("nome") || "").trim().slice(0, 40) || null,
        voto: voto >= 1 && voto <= 5 ? voto : null, testo: testo.slice(0, 1500), tipo: privato ? "privato" : "recensione"
      }) }).then(function () {
        memoria("ultima-recensione", String(Date.now()));
        form.replaceWith(el("p", "disattivo", privato ? S.thanksPriv : S.thanksRev));
      }).catch(function () { avviso(S.sendFail); }).then(function () { btn.disabled = false; });
    });
  });
  var tutte = $(".recensioni-tutte");
  if (tutte && attive) {
    Promise.all([richiesta(API + "?select=pagina,nome,voto,testo,creata_il&order=creata_il.desc&limit=200"),
      fetch("pagine.json").then(function (r) { return r.json(); }).catch(function () { return {}; })])
      .then(function (res) { media($(".testo .recensioni-media"), res[0]); res[0].forEach(function (r) { tutte.appendChild(voceRecensione(r, res[1])); }); })
      .catch(function () { tutte.textContent = S.revLoadFail; });
  } else if (tutte) {
    tutte.appendChild(el("p", "disattivo", S.revOffAll));
  }

  /* ---------- app installabile e offline ---------- */
  if ("serviceWorker" in navigator && location.protocol === "https:") {
    try { navigator.serviceWorker.register(RADICE + "sw.js").catch(function () {}); } catch (e) {}
  }
  var installa = $(".installa"), richiestaInst = null;
  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); richiestaInst = e; if (installa) installa.hidden = false; });
  if (installa) installa.addEventListener("click", function () {
    if (!richiestaInst) return; richiestaInst.prompt();
    richiestaInst.userChoice.then(function (c) { if (c.outcome === "accepted") avviso(S.installed); installa.hidden = true; richiestaInst = null; });
  });

  /* ---------- banner cookie: il tag Google (Ads / Tag Manager) parte solo dopo «Accetta» ---------- */
  if (body.dataset.tagGoogle) {
    var CK = EN ? {
      text: "We use Google cookies (Tag Manager and Google Ads) only to measure visits that come from the manual's ads. Nothing is loaded from Google unless you accept.",
      yes: "Accept", no: "Decline", more: "Privacy notice", label: "Cookie consent"
    } : {
      text: "Usiamo cookie di Google (Tag Manager e Google Ads) solo per misurare le visite che arrivano dagli annunci del manuale. Senza il tuo consenso non carichiamo nulla da Google.",
      yes: "Accetta", no: "Rifiuta", more: "Informativa privacy", label: "Consenso ai cookie"
    };
    var leggiScelta = function () { try { return localStorage.getItem("consenso-cookie"); } catch (e) { return null; } };
    var salvaScelta = function (v) { try { localStorage.setItem("consenso-cookie", v); } catch (e) {} };
    var scadiCookieGoogle = function () {
      document.cookie.split(";").forEach(function (c) {
        var n = c.split("=")[0].trim();
        if (/^(_ga|_gcl|_gid|_gat|_gac)/.test(n)) {
          ["", "; domain=" + location.hostname, "; domain=." + location.hostname].forEach(function (d) {
            document.cookie = n + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" + d;
          });
        }
      });
    };
    var mostraBanner = function () {
      if ($(".banner-cookie")) return;
      var b = document.createElement("div");
      b.className = "banner-cookie";
      b.setAttribute("role", "dialog"); b.setAttribute("aria-label", CK.label);
      var pr = document.createElement("p"); pr.textContent = CK.text + " ";
      var a = document.createElement("a"); a.href = RADICE + (EN ? "en/" : "") + "privacy.html"; a.textContent = CK.more;
      pr.appendChild(a); b.appendChild(pr);
      var az = document.createElement("div"); az.className = "banner-cookie-azioni";
      var no = document.createElement("button"), si = document.createElement("button");
      no.type = si.type = "button";
      no.className = "banner-cookie-no"; no.textContent = CK.no;
      si.className = "banner-cookie-si"; si.textContent = CK.yes;
      var chiudi = function () { if (b.parentNode) b.parentNode.removeChild(b); };
      no.addEventListener("click", function () {
        var prima = leggiScelta(); salvaScelta("no"); chiudi();
        if (prima === "si") { scadiCookieGoogle(); location.reload(); }
      });
      si.addEventListener("click", function () { salvaScelta("si"); chiudi(); if (window.caricaTagGoogle) window.caricaTagGoogle(); });
      az.appendChild(no); az.appendChild(si); b.appendChild(az);
      body.appendChild(b);
    };
    if (!leggiScelta()) mostraBanner();
    $$(".preferenze-cookie").forEach(function (x) { x.addEventListener("click", mostraBanner); });
  }

  /* ---------- statistiche senza cookie (GoatCounter), solo se configurate ---------- */
  if (CFG.goatcounter && /^[a-z0-9-]+$/.test(CFG.goatcounter) && location.protocol === "https:") {
    var gc = document.createElement("script");
    gc.async = true; gc.src = "https://gc.zgo.at/count.js";
    gc.setAttribute("data-goatcounter", "https://" + CFG.goatcounter + ".goatcounter.com/count");
    document.body.appendChild(gc);
  }
})();
