/* Manuale di Claude — funzioni del sito: copia, ricerca, tema, note, recensioni */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var pagina = document.body.dataset.pagina;
  var CFG = window.MANUALE_CONFIG || {};

  function avviso(msg) {
    var a = $(".avviso"); if (!a) return;
    a.textContent = msg; a.classList.add("su");
    clearTimeout(avviso.t); avviso.t = setTimeout(function () { a.classList.remove("su"); }, 2200);
  }
  function memoria(k, v) {
    try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); }
    catch (e) { return null; }
  }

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
      b.textContent = "Copiato ✓"; b.classList.add("fatto"); avviso("Testo copiato: incollalo in Claude");
      setTimeout(function () { b.textContent = "Copia"; b.classList.remove("fatto"); }, 1800);
    }, function () { avviso("Copia non riuscita: seleziona il testo e usa Ctrl+C"); });
  });

  /* ---------- tema e menu ---------- */
  var tema = $(".tema");
  if (tema) tema.addEventListener("click", function () {
    var scuro = document.documentElement.dataset.tema
      ? document.documentElement.dataset.tema === "scuro"
      : matchMedia("(prefers-color-scheme: dark)").matches;
    var nuovo = scuro ? "chiaro" : "scuro";
    document.documentElement.dataset.tema = nuovo; memoria("tema", nuovo);
  });
  var menu = $(".menu");
  if (menu) menu.addEventListener("click", function () {
    var aperto = document.body.classList.toggle("menu-aperto");
    menu.setAttribute("aria-expanded", aperto ? "true" : "false");
  });
  document.addEventListener("click", function (e) {
    if (document.body.classList.contains("menu-aperto") && !e.target.closest(".laterale,.menu")) document.body.classList.remove("menu-aperto");
  });
  var att = $(".indice a.attivo"); if (att && att.scrollIntoView) att.scrollIntoView({ block: "center" });

  /* ---------- ricerca ---------- */
  var indice = null, box = $(".cerca"), campo = box && $("input", box), ris = box && $(".cerca-risultati", box), sel = -1;
  function norm(s) { return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }
  function escHtml(s) { return s.replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function carica() {
    if (indice) return Promise.resolve(indice);
    return fetch("cerca.json").then(function (r) { return r.json(); }).then(function (d) {
      d.forEach(function (s) { s.nt = norm(s.t); s.nx = norm(s.x); s.nc = norm(s.c); }); indice = d; return d;
    });
  }
  function apri() {
    if (!box) return; box.hidden = false; campo.focus(); campo.select(); carica().then(cerca, function () {
      ris.innerHTML = '<div class="cerca-vuoto">La ricerca funziona quando il sito è online (o aperto con un piccolo server locale).</div>';
    });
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
    var t = s.x.substr(start, 170);
    return (start > 0 ? "…" : "") + t + (s.x.length > start + 170 ? "…" : "");
  }
  function cerca() {
    if (!indice) return;
    var q = norm(campo.value.trim());
    sel = -1;
    if (q.length < 2) { ris.innerHTML = '<div class="cerca-vuoto">Scrivi almeno due lettere. Esempi: <em>Artifacts</em>, <em>prezzi</em>, <em>Excel</em>, <em>MCP</em>, <em>montaggio video</em>.</div>'; return; }
    var parole = q.split(/\s+/).filter(Boolean);
    var out = [];
    indice.forEach(function (s) {
      var punti = 0;
      for (var i = 0; i < parole.length; i++) {
        var p = parole[i], hit = false;
        if (s.nt.indexOf(p) >= 0) { punti += 10; hit = true; }
        if (s.nc.indexOf(p) >= 0) { punti += 4; hit = true; }
        var c = s.nx.split(p).length - 1;
        if (c) { punti += Math.min(c, 6); hit = true; }
        if (!hit) return;
      }
      if (s.nx.indexOf(q) >= 0 || s.nt.indexOf(q) >= 0) punti += 8;
      out.push([punti, s]);
    });
    out.sort(function (a, b) { return b[0] - a[0]; });
    out = out.slice(0, 30);
    if (!out.length) { ris.innerHTML = '<div class="cerca-vuoto">Nessun risultato. Prova con un sinonimo o una parola più breve.</div>'; return; }
    ris.innerHTML = out.map(function (o) {
      var s = o[1];
      var url = s.p + ".html" + (s.a ? "#" + s.a : "");
      return '<a href="' + escHtml(url) + '"><span class="r-cap">' + escHtml(s.c) + '</span><span class="r-tit">' +
        evidenzia(s.t || s.c, parole) + '</span><span class="r-est">' + evidenzia(estratto(s, parole), parole) + "</span></a>";
    }).join("");
  }
  $$(".cerca-apri").forEach(function (b) { b.addEventListener("click", apri); });
  if (box) {
    $(".cerca-chiudi", box).addEventListener("click", chiudi);
    box.addEventListener("click", function (e) { if (e.target === box) chiudi(); });
    var tempo; campo.addEventListener("input", function () { clearTimeout(tempo); tempo = setTimeout(cerca, 80); });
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
    var dentroCampo = /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
    if (!dentroCampo && (e.key === "/" || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k"))) { e.preventDefault(); apri(); }
  });

  /* ---------- filtro dei prompt ---------- */
  var ft = $(".filtro-testo"), fc = $(".filtro-cap");
  function filtra() {
    var q = norm(ft.value.trim()), cap = fc.value, n = 0;
    $$(".gruppo-prompt").forEach(function (g) {
      var visibiliGruppo = 0, capOk = !cap || g.dataset.cap === cap;
      $$(".voce-prompt", g).forEach(function (v) {
        var ok = capOk && (!q || norm(v.textContent).indexOf(q) >= 0);
        v.hidden = !ok; if (ok) { visibiliGruppo++; n++; }
      });
      g.hidden = !visibiliGruppo;
    });
    $(".filtro-conta").textContent = n + " prompt mostrati";
  }
  if (ft) { ft.addEventListener("input", filtra); fc.addEventListener("change", filtra); filtra(); }

  /* ---------- note personali ---------- */
  var nota = $(".nota-testo");
  if (nota) {
    var chiave = "nota:" + pagina;
    nota.value = memoria(chiave) || "";
    var st = $(".nota-stato"), t2;
    nota.addEventListener("input", function () {
      clearTimeout(t2);
      t2 = setTimeout(function () {
        if (nota.value.trim()) { memoria(chiave, nota.value); memoria("nota-data:" + pagina, new Date().toISOString()); }
        else { memoria(chiave, null); memoria("nota-data:" + pagina, null); }
        st.textContent = "Salvata alle " + new Date().toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit" });
      }, 400);
    });
  }
  function tutteLeNote() {
    var out = [];
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k.indexOf("nota:") === 0) out.push({ pagina: k.slice(5), testo: localStorage.getItem(k), data: localStorage.getItem("nota-data:" + k.slice(5)) || "" });
      }
    } catch (e) {}
    return out;
  }
  function scarica(nome, testo, tipo) {
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([testo], { type: tipo })); a.download = nome;
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  var elenco = $(".note-elenco");
  if (elenco) {
    fetch("pagine.json").then(function (r) { return r.json(); }).catch(function () { return {}; }).then(function (titoli) {
      function mostra() {
        var note = tutteLeNote().sort(function (a, b) { return a.pagina < b.pagina ? -1 : 1; });
        elenco.textContent = "";
        if (!note.length) { elenco.innerHTML = '<p class="disattivo">Non hai ancora scritto note. Le trovi in fondo a ogni capitolo.</p>'; return; }
        note.forEach(function (n) {
          var d = document.createElement("div"); d.className = "nota-voce";
          var h = document.createElement("h3"); var a = document.createElement("a");
          a.href = n.pagina + ".html"; a.textContent = titoli[n.pagina] || n.pagina; h.appendChild(a);
          var p = document.createElement("p"); p.textContent = n.testo;
          d.appendChild(h); d.appendChild(p); elenco.appendChild(d);
        });
        mostra.note = note;
      }
      mostra();
      $(".note-scarica").addEventListener("click", function () {
        var note = tutteLeNote(); if (!note.length) return avviso("Nessuna nota da scaricare");
        var md = "# Le mie note sul Manuale di Claude\n\n" + note.map(function (n) { return "## " + (titoli[n.pagina] || n.pagina) + "\n\n" + n.testo + "\n"; }).join("\n");
        scarica("mie-note-manuale-claude.md", md, "text/markdown");
      });
      $(".note-esporta").addEventListener("click", function () {
        scarica("note-manuale-claude.json", JSON.stringify(tutteLeNote(), null, 2), "application/json");
      });
      $(".note-importa").addEventListener("change", function (e) {
        var f = e.target.files[0]; if (!f) return;
        f.text().then(function (t) {
          var arr = JSON.parse(t), n = 0;
          arr.forEach(function (x) { if (x && typeof x.pagina === "string" && typeof x.testo === "string") { memoria("nota:" + x.pagina, x.testo); n++; } });
          avviso(n + " note importate"); mostra();
        }).catch(function () { avviso("File non valido"); });
      });
    });
  }

  /* ---------- recensioni (Supabase) ---------- */
  var attive = !!(CFG.supabaseUrl && CFG.supabaseAnonKey);
  var API = attive ? CFG.supabaseUrl.replace(/\/$/, "") + "/rest/v1/recensioni" : "";
  function richiesta(url, opz) {
    opz = opz || {};
    var h = { apikey: CFG.supabaseAnonKey, "Content-Type": "application/json" };
    // le vecchie chiavi "anon" sono JWT (iniziano con eyJ) e vanno anche in Authorization; le nuove "publishable" no
    if (/^eyJ/.test(CFG.supabaseAnonKey)) h.Authorization = "Bearer " + CFG.supabaseAnonKey;
    opz.headers = Object.assign(h, opz.headers || {});
    return fetch(url, opz).then(function (r) { if (!r.ok) throw new Error(r.status); return r.status === 204 || r.status === 201 ? null : r.json(); });
  }
  function stelle(n) { return "★★★★★".slice(0, n) + "☆☆☆☆☆".slice(0, 5 - n); }
  function dataIt(s) { try { return new Date(s).toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" }); } catch (e) { return ""; } }
  function voceRecensione(r, titoli) {
    var d = document.createElement("div"); d.className = "recensione";
    var top = document.createElement("div");
    var v = document.createElement("span"); v.className = "voto"; v.textContent = stelle(r.voto); v.setAttribute("aria-label", r.voto + " su 5");
    var chi = document.createElement("span"); chi.className = "chi"; chi.textContent = " " + (r.nome || "Lettore anonimo");
    var q = document.createElement("span"); q.className = "quando"; q.textContent = " · " + dataIt(r.creata_il);
    top.appendChild(v); top.appendChild(chi); top.appendChild(q);
    d.appendChild(top);
    if (titoli && r.pagina !== "generale") {
      var a = document.createElement("a"); a.className = "dove"; a.href = r.pagina + ".html"; a.textContent = titoli[r.pagina] || r.pagina; d.appendChild(a);
    }
    var p = document.createElement("p"); p.textContent = r.testo; d.appendChild(p);
    return d;
  }
  function media(el, lista) {
    if (!el) return;
    if (!lista.length) { el.textContent = "Ancora nessuna recensione: scrivi la prima!"; return; }
    var m = lista.reduce(function (s, r) { return s + r.voto; }, 0) / lista.length;
    el.innerHTML = "<b>" + m.toFixed(1).replace(".", ",") + " ★</b> su 5 · " + lista.length + (lista.length === 1 ? " recensione" : " recensioni");
    var badge = $(".voto-medio"); if (badge && pagina !== "recensioni") { badge.hidden = false; badge.textContent = "★ " + m.toFixed(1).replace(".", ",") + " (" + lista.length + ")"; }
  }
  $$(".blocco-recensioni").forEach(function (blocco) {
    var form = $(".recensione-form", blocco), pg = blocco.dataset.pagina;
    if (!attive) {
      var msg = document.createElement("p"); msg.className = "disattivo";
      msg.textContent = "Le recensioni saranno attive quando il sito sarà pubblicato. Intanto puoi usare le note personali.";
      form.replaceWith(msg); return;
    }
    var lista = $(".recensioni-lista", blocco), med = $(".recensioni-media", blocco);
    if (lista) richiesta(API + "?select=pagina,nome,voto,testo,creata_il&pagina=eq." + encodeURIComponent(pg) + "&order=creata_il.desc&limit=50")
      .then(function (rows) { media(med, rows); rows.forEach(function (r) { lista.appendChild(voceRecensione(r)); }); })
      .catch(function () { if (med) med.textContent = "Non riesco a caricare le recensioni in questo momento."; });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = new FormData(form);
      if (f.get("sito_web")) return; // trappola anti-spam
      var voto = parseInt(f.get("voto"), 10), privato = !!f.get("privato");
      if (!privato && !(voto >= 1 && voto <= 5)) return avviso("Scegli un voto da 1 a 5 stelle");
      var testo = String(f.get("testo") || "").trim();
      if (testo.length < 3) return avviso("Scrivi un breve commento");
      var ultimo = parseInt(memoria("ultima-recensione") || "0", 10);
      if (Date.now() - ultimo < 60000) return avviso("Attendi un minuto prima di inviarne un'altra");
      var btn = $("button[type=submit]", form); btn.disabled = true;
      richiesta(API, { method: "POST", headers: { Prefer: "return=minimal" }, body: JSON.stringify({
        pagina: pg, nome: String(f.get("nome") || "").trim().slice(0, 40) || null,
        voto: voto >= 1 && voto <= 5 ? voto : null, testo: testo.slice(0, 1500), tipo: privato ? "privato" : "recensione"
      }) }).then(function () {
        memoria("ultima-recensione", String(Date.now()));
        form.reset();
        var ok = document.createElement("p"); ok.className = "disattivo";
        ok.textContent = privato ? "Grazie! Il messaggio è arrivato all'autore." : "Grazie! La recensione comparirà dopo l'approvazione dell'autore.";
        form.replaceWith(ok);
      }).catch(function () { avviso("Invio non riuscito, riprova più tardi"); }).then(function () { btn.disabled = false; });
    });
  });
  var tutte = $(".recensioni-tutte");
  if (tutte && attive) {
    Promise.all([richiesta(API + "?select=pagina,nome,voto,testo,creata_il&order=creata_il.desc&limit=200"),
      fetch("pagine.json").then(function (r) { return r.json(); }).catch(function () { return {}; })])
      .then(function (res) { media($(".testo .recensioni-media"), res[0]); res[0].forEach(function (r) { tutte.appendChild(voceRecensione(r, res[1])); }); })
      .catch(function () { tutte.textContent = "Non riesco a caricare le recensioni in questo momento."; });
  } else if (tutte) {
    tutte.innerHTML = '<p class="disattivo">Le recensioni saranno visibili quando il sito sarà pubblicato.</p>';
  }
})();
