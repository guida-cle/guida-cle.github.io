const pptxgen = require('pptxgenjs');
const fs = require('fs');
const path = require('path');
const { applyTheme } = require('./tema.js');

// Uso: node build.js <cartella-schemi-ritagliati> <dati.json> <uscita.pptx>
// dati.json arriva da build.sh: versione, verificato_al, mese, pagine, capitoli, schemi, appendici.
const IMG = path.resolve(process.argv[2]) + '/';
const D = JSON.parse(fs.readFileSync(process.argv[3], 'utf8'));
const OUT = process.argv[4];
// Sostituisce i segnaposto {{VERSIONE}}, {{VERIFICATO}}, {{MESE}}, {{PAGINE}}, {{CAPITOLI}}, {{SCHEMI}}, {{APPENDICI}}, {{SITO}}.
const V = (t) => t.replace(/\{\{SITO\}\}/g, D.sito).replace(/\{\{VERSIONE\}\}/g, D.versione).replace(/\{\{VERIFICATO\}\}/g, D.verificato_al)
  .replace(/\{\{MESE\}\}/g, D.mese).replace(/\{\{PAGINE\}\}/g, D.pagine).replace(/\{\{CAPITOLI\}\}/g, D.capitoli)
  .replace(/\{\{SCHEMI\}\}/g, D.schemi).replace(/\{\{APPENDICI\}\}/g, D.appendici);

const THEME = {
  name: 'Manuale Claude',
  headFontFace: 'Arial',
  bodyFontFace: 'Calibri',
  colors: {
    dk1: '1F1E1D', lt1: 'FFFFFF', dk2: '5E5A56', lt2: 'F5EFE7',
    accent1: 'C15F3C', accent2: 'FAF1EC', accent3: 'EDF2F4',
    accent4: '8C3F24', accent5: 'E8CFC2', accent6: '5D7A88',
    hlink: 'C15F3C', folHlink: '8C3F24',
  },
};

const pres = new pptxgen();
pres.layout = 'LAYOUT_WIDE'; // 13.333 x 7.5
pres.author = 'Manuel De Chiara';
pres.title = 'Manuale completo di Claude - Presentazione';
pres.subject = 'Guida non ufficiale, non affiliata ad Anthropic';
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
const C = pres.SchemeColor;
// Note del relatore: il testo completo arriva da notes.js, una voce per slide nell'ordine della presentazione.
const NOTES = require('./notes.js').map(V);
const ALL_SLIDES = [];
{
  const orig = pres.addSlide.bind(pres);
  pres.addSlide = (opts) => { const sl = orig(opts); sl._addNotesOrig = sl.addNotes.bind(sl); sl.addNotes = () => sl;
    const addText = sl.addText.bind(sl);
    sl.addText = (t, o) => addText(typeof t === 'string' ? V(t) : Array.isArray(t) ? t.map((r) => (typeof r.text === 'string' ? Object.assign({}, r, { text: V(r.text) }) : r)) : t, o); ALL_SLIDES.push(sl); return sl; };
}
const W = 13.333, M = 0.6, CW = W - 2 * M;

// ---------- Layouts ----------
pres.defineSlideMaster({
  title: 'CONTENUTO',
  background: { color: C.background1 },
  objects: [
    { text: { text: V('Manuale completo di Claude  ·  Guida non ufficiale, non affiliata ad Anthropic  ·  {{SITO}}'),
      options: { x: M, y: 7.0, w: 8, h: 0.3, fontSize: 10, color: C.text2, margin: 0 } } },
    { placeholder: { options: { name: 'title', type: 'title', x: M, y: 0.4, w: CW, h: 0.9,
      fontSize: 32, bold: true, color: C.text1, fontFace: THEME.headFontFace, valign: 'middle', align: 'left', margin: 0 },
      text: '' } },
  ],
  slideNumber: { x: W - M - 0.8, y: 7.0, w: 0.8, h: 0.3, fontSize: 10, color: C.text2, align: 'right', margin: 0 },
});
pres.defineSlideMaster({
  title: 'PARTE',
  background: { color: C.accent1 },
  objects: [
    { placeholder: { options: { name: 'label', type: 'body', x: M + 0.1, y: 1.6, w: 7, h: 0.4,
      fontSize: 16, bold: true, color: C.background2, charSpacing: 4, align: 'left', margin: 0 }, text: '' } },
    { placeholder: { options: { name: 'title', type: 'title', x: M + 0.1, y: 2.1, w: 8.6, h: 2.2,
      fontSize: 38, bold: true, color: C.background1, fontFace: THEME.headFontFace, valign: 'top', align: 'left', margin: 0 }, text: '' } },
  ],
  slideNumber: { x: W - M - 0.8, y: 7.0, w: 0.8, h: 0.3, fontSize: 10, color: C.background2, align: 'right', margin: 0 },
});
pres.defineSlideMaster({ title: 'COPERTINA', background: { color: C.background2 }, objects: [] });

// ---------- Helpers ----------
function slide(title, section, notes) {
  const s = pres.addSlide({ masterName: 'CONTENUTO', sectionTitle: section });
  s.addText(title, { placeholder: 'title' });
  if (notes) s.addNotes(notes);
  return s;
}
function pngSize(p) {
  const b = fs.readFileSync(p);
  return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
}
function fig(s, name, x, y, w, alt) {
  const p = IMG + name; const sz = pngSize(p);
  const h = w * sz.h / sz.w;
  s.addImage({ path: p, x, y, w, h, altText: alt || name, objectName: 'Schema ' + name });
  return y + h;
}
function figH(name, w) { const sz = pngSize(IMG + name); return w * sz.h / sz.w; }
function text(s, t, o) { s.addText(t, Object.assign({ isTextBox: true, fontSize: 16, color: C.text1, valign: 'top', margin: 0 }, o)); }
function bullets(s, items, o) {
  const runs = [];
  items.forEach((it, i) => {
    const last = i === items.length - 1;
    if (Array.isArray(it)) {
      runs.push({ text: it[0], options: { bold: true, bullet: { indent: 18 }, color: C.text1 } });
      runs.push({ text: ' ' + it[1], options: { breakLine: !last, color: C.text1 } });
    } else runs.push({ text: it, options: { bullet: { indent: 18 }, breakLine: !last, color: C.text1 } });
  });
  s.addText(runs, Object.assign({ isTextBox: true, fontSize: 16, valign: 'top', margin: 0, paraSpaceAfter: 8 }, o));
}
// cards grid: arr of {t,d,dark,blue}
function cards(s, arr, o) {
  const cols = o.cols || arr.length, gap = o.gap || 0.3;
  const rows = Math.ceil(arr.length / cols);
  const cw = (o.w - gap * (cols - 1)) / cols, ch = (o.h - gap * (rows - 1)) / rows;
  arr.forEach((c, i) => {
    const x = o.x + (i % cols) * (cw + gap), y = o.y + Math.floor(i / cols) * (ch + gap);
    const fill = c.dark ? C.accent1 : c.blue ? C.accent3 : C.accent2;
    const line = c.dark ? C.accent1 : c.blue ? 'D3DEE3' : C.accent5;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: cw, h: ch, rectRadius: 0.12,
      fill: { color: fill }, line: { color: line, width: 1 }, objectName: 'Scheda ' + (c.t || i) });
    let ty = y + 0.18;
    if (o.num) {
      s.addShape(pres.shapes.OVAL, { x: x + 0.2, y: y + 0.2, w: 0.45, h: 0.45, fill: { color: c.dark ? C.background1 : C.accent1 }, line: { type: 'none' } });
      text(s, String(o.numStart ? o.numStart + i : i + 1), { x: x + 0.2, y: y + 0.2, w: 0.45, h: 0.45, align: 'center', valign: 'middle',
        fontSize: 15, bold: true, color: c.dark ? C.accent1 : C.background1 });
      ty = y + 0.78;
    }
    const big = ch >= 1.35 && cw >= 2.6; const tsz = o.tsize || (big ? 19 : 17), dsz = o.dsize || (big ? 16 : 14);
    const runs = [{ text: c.t, options: { bold: true, fontSize: tsz, color: c.dark ? C.background1 : C.text1, breakLine: !!c.d } }];
    if (c.d) runs.push({ text: c.d, options: { fontSize: dsz, color: c.dark ? C.background1 : C.text2 } });
    s.addText(runs, { isTextBox: true, x: x + 0.2, y: ty, w: cw - 0.4, h: y + ch - ty - 0.12, valign: 'top', margin: 0, paraSpaceAfter: 4 });
  });
}
function code(s, t, o) {
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: o.x, y: o.y, w: o.w, h: o.h, rectRadius: 0.1, fill: { color: C.text1 }, line: { type: 'none' }, objectName: 'Riquadro codice' });
  s.addText(t, { isTextBox: true, x: o.x + 0.25, y: o.y + 0.2, w: o.w - 0.5, h: o.h - 0.4, fontFace: 'Courier New',
    fontSize: o.size || 13, color: C.background2, valign: 'top', margin: 0 });
}
function callout(s, t, o) {
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: o.x, y: o.y, w: o.w, h: o.h, rectRadius: 0.12, fill: { color: o.fill || C.accent1 }, line: { type: 'none' }, objectName: 'Messaggio chiave' });
  s.addText(t, { isTextBox: true, x: o.x + 0.3, y: o.y, w: o.w - 0.6, h: o.h, fontSize: o.size || 17, bold: true,
    color: o.color || C.background1, valign: 'middle', margin: 0 });
}
function label(s, t, x, y, w) {
  text(s, t.toUpperCase(), { x, y, w, h: 0.3, fontSize: 12, bold: true, color: C.accent1, charSpacing: 2 });
}
function table(s, rows, o) {
  const data = rows.map((r, i) => r.map((c, j) => ({ text: c, options: {
    bold: i === 0 || (j === 0 && o.boldFirst !== false),
    color: i === 0 ? C.background1 : C.text1,
    fill: { color: i === 0 ? C.accent1 : (i % 2 ? C.background1 : C.accent2) },
  } })));
  s.addTable(data, { x: o.x, y: o.y, w: o.w, colW: o.colW, fontSize: o.size || 14, fontFace: THEME.bodyFontFace,
    border: { type: 'solid', pt: 0.75, color: 'E8CFC2' }, margin: [0.07, 0.12, 0.07, 0.12], valign: 'middle', rowH: o.rowH });
}
function rings(s, cx, cy, radii) {
  radii.forEach(r => s.addShape(pres.shapes.OVAL, { x: cx - r, y: cy - r, w: 2 * r, h: 2 * r,
    fill: { type: 'none' }, line: { color: C.background1, width: 1.25, transparency: 60 }, objectName: 'Cerchio decorativo' }));
}
function part(section, labelTxt, title, chapters, notes) {
  pres.addSection({ title: section });
  const s = pres.addSlide({ masterName: 'PARTE', sectionTitle: section });
  rings(s, 11.6, 1.2, [1.3, 2.3, 3.3, 4.3]);
  s.addText(labelTxt, { placeholder: 'label' });
  s.addText(title, { placeholder: 'title' });
  const runs = chapters.map((c, i) => ({ text: c, options: { breakLine: i < chapters.length - 1 } }));
  s.addText(runs, { isTextBox: true, x: M + 0.1, y: 4.6, w: 8.4, h: 2.2, fontSize: 16, color: C.background1, valign: 'top', margin: 0, paraSpaceAfter: 5 });
  if (notes) s.addNotes(notes);
  return s;
}

// =====================================================================
// COPERTINA
pres.addSection({ title: 'Apertura' });
{
  const s = pres.addSlide({ masterName: 'COPERTINA', sectionTitle: 'Apertura' });
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: W, h: 3.3, fill: { color: C.accent1 }, line: { type: 'none' }, objectName: 'Fascia copertina' });
  rings(s, 11.3, 0.2, [1.4, 2.4, 3.4]);
  [[0, 0], [1, 0], [0, 1], [1, 1], [2, 1]].forEach(([c, r], i) => s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: 7.0 + c * 0.95, y: 0.75 + r * 0.95, w: 0.8, h: 0.8, rectRadius: 0.15, fill: { color: C.background1, transparency: i === 3 ? 72 : 82 }, line: { type: 'none' }, objectName: 'Tessera decorativa' }));
  text(s, 'GUIDA PRATICA  ·  DAL NEOFITA AL PROFESSIONISTA', { x: M + 0.1, y: 0.7, w: 6.5, h: 0.4, fontSize: 14, bold: true, color: C.background1, charSpacing: 3 });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: M + 0.1, y: 2.45, w: 3.0, h: 0.5, rectRadius: 0.25, fill: { color: C.background2 }, line: { type: 'none' } });
  text(s, 'Edizione dicembre 2026', { x: M + 0.1, y: 2.45, w: 3.0, h: 0.5, fontSize: 15, bold: true, color: C.accent1, align: 'center', valign: 'middle' });
  s.addText([
    { text: 'Manuale completo di ', options: { color: C.text1 } },
    { text: 'Claude', options: { color: C.accent1 } },
  ], { isTextBox: true, x: M + 0.1, y: 3.65, w: 12, h: 1.1, fontSize: 54, bold: true, fontFace: THEME.headFontFace, margin: 0, valign: 'middle' });
  text(s, "Come usare l'intelligenza artificiale di Anthropic per lavorare, studiare, creare e programmare", { x: M + 0.1, y: 4.85, w: 11, h: 0.5, fontSize: 20, color: C.text2 });
  text(s, 'Presentazione tratta dal manuale  ·  di Manuel De Chiara', { x: M + 0.1, y: 5.55, w: 11, h: 0.4, fontSize: 16, bold: true, color: C.text1 });
  s.addText([{ text: 'Versione online, sempre aggiornata:  ' }, { text: '{{SITO}}', options: { bold: true, color: C.accent1, hyperlink: { url: 'https://' + D.sito + '/' } } }],
    { isTextBox: true, x: M + 0.1, y: 6.0, w: 11, h: 0.4, fontSize: 16, color: C.text1, valign: 'top', margin: 0 });
  text(s, 'Guida non ufficiale, non affiliata ad Anthropic.', { x: M + 0.1, y: 6.8, w: 6, h: 0.3, fontSize: 11, color: C.text2 });
  text(s, 'Claude è un marchio di Anthropic, PBC.  ·  CC BY-NC-SA 4.0', { x: W - M - 6.1, y: 6.8, w: 6, h: 0.3, fontSize: 11, color: C.text2, align: 'right' });
  s.addNotes('Presentazione tratta dal "Manuale completo di Claude", versione {{VERSIONE}}, {{MESE}}. Copre tutto il manuale: 8 parti, {{CAPITOLI}} capitoli e le appendici. Per ogni argomento trovi i dettagli, gli esempi e i prompt pronti nel capitolo indicato.');
}

// Informazioni
{
  const s = slide('Prima di iniziare', 'Apertura', 'Pagina legale del manuale: licenza CC BY-NC-SA 4.0, marchi, natura non ufficiale e avvertenze. Le informazioni su piani e prezzi cambiano spesso: fanno fede le fonti ufficiali (Appendice C).');
  cards(s, [
    { t: 'Autore', d: 'Manuel De Chiara. Versione {{VERSIONE}}, informazioni verificate al {{VERIFICATO}}.' },
    { t: 'Licenza CC BY-NC-SA 4.0', d: 'Puoi copiare, condividere e modificare: cita l\'autore, niente uso commerciale, stessa licenza per le versioni modificate.' },
    { t: 'Guida non ufficiale', d: 'Non prodotta, approvata o sponsorizzata da Anthropic. Claude e Claude Code sono marchi di Anthropic, PBC.' },
    { t: 'Claude cambia in fretta', d: 'Funzioni, piani e prezzi cambiano spesso. Prezzi in dollari, tasse escluse. Fanno fede le fonti ufficiali.' },
  ], { x: M, y: 1.6, w: CW, h: 4.0, cols: 2, gap: 0.35 });
  callout(s, 'Le risposte negli esempi sono illustrative. Su temi legali, fiscali, medici e finanziari Claude informa, non sostituisce un professionista.', { x: M, y: 5.95, w: CW, h: 0.8, size: 15 });
}

// Struttura
{
  const s = slide('Come è fatto il manuale', 'Apertura', '{{PAGINE}} pagine, {{CAPITOLI}} capitoli in 8 parti, più {{APPENDICI}} appendici (glossario, scorciatoie, risorse, percorsi di lettura, novità 2026, scheda rapida, registro delle versioni). Ogni capitolo indica il livello, ha un riassunto iniziale, esempi, prompt pronti, riquadri "Per esperti" e un ripasso finale.');
  cards(s, [
    { t: 'I · Iniziare', d: 'Cos\'è Claude, modelli, piani, primi passi' },
    { t: 'II · Prompting', d: 'Basi, tecniche avanzate, prompt pronti' },
    { t: 'III · Funzioni', d: 'Progetti, Artifacts, memoria, ricerca, file' },
    { t: 'IV · La suite', d: 'Docs, Slides, Design, Data, Motion' },
    { t: 'V · Estensioni', d: 'Connettori, MCP, Skills, agenti, app d\'ufficio' },
    { t: 'VI · Sviluppo', d: 'Claude Code, API, Agent SDK', blue: true },
    { t: 'VII · Campi', d: 'Progetti, codice, app, siti, dati, video e altro', blue: true },
    { t: 'VIII · Buone pratiche', d: 'Responsabilità, aziende, problemi', blue: true },
  ], { x: M, y: 1.6, w: CW, h: 3.9, cols: 4, gap: 0.3 });
  const stats = [[D.pagine, 'pagine'], [D.capitoli, 'capitoli'], [D.schemi, 'schemi'], [D.appendici, 'appendici']];
  stats.forEach(([n, l], i) => {
    const x = M + i * (CW / 4);
    s.addText([{ text: n, options: { fontSize: 36, bold: true, color: C.accent1 } }, { text: '  ' + l, options: { fontSize: 16, color: C.text2 } }],
      { isTextBox: true, x, y: 5.85, w: CW / 4, h: 0.8, margin: 0, valign: 'middle' });
  });
}

// Percorsi
{
  const s = slide('Tre percorsi di lettura', 'Apertura', 'Dall\'Appendice D. Ogni capitolo ha un livello (Tutti, Intermedio, Avanzato): puoi saltare ciò che non ti serve e tornarci dopo.');
  const cols = [
    { t: 'Neofita', h: 'circa 3 ore', items: ['Capitoli 1–4: cos\'è Claude, modelli, piani', 'Capitolo 5: le basi del prompting', 'Capitolo 7: prompt pronti', 'Capitoli 8 e 10: Progetti e memoria', 'Capitolo 37: uso responsabile'] },
    { t: 'Intermedio', h: 'circa 6 ore', items: ['Capitoli 5–7: prompting completo', 'Capitoli 8–12: funzioni principali', 'Capitoli 13–17: la suite', 'Capitoli 18, 20–22: connettori, Skills, agenti', 'Capitoli 26, 30, 34–36'] },
    { t: 'Professionista', h: 'e sviluppatore', items: ['Capitoli 2 e 6: modelli, effort, prompting avanzato', 'Capitoli 19–21: MCP, Skills, agenti', 'Capitoli 23–25: Claude Code e API', 'Capitoli 27–31: codice, app, siti, dati, video', 'Capitolo 38 e riquadri "Per esperti"'] },
  ];
  const cw = (CW - 0.6) / 3;
  cols.forEach((c, i) => {
    const x = M + i * (cw + 0.3);
    const dark = i === 2;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 1.6, w: cw, h: 5.15, rectRadius: 0.12, fill: { color: dark ? C.accent1 : C.accent2 }, line: { color: dark ? C.accent1 : C.accent5, width: 1 }, objectName: 'Percorso ' + c.t });
    text(s, c.t, { x: x + 0.3, y: 1.85, w: cw - 0.6, h: 0.5, fontSize: 24, bold: true, color: dark ? C.background1 : C.accent1 });
    text(s, c.h, { x: x + 0.3, y: 2.35, w: cw - 0.6, h: 0.35, fontSize: 14, color: dark ? C.background2 : C.text2 });
    const runs = c.items.map((t, j) => ({ text: t, options: { bullet: { indent: 16 }, breakLine: j < c.items.length - 1 } }));
    s.addText(runs, { isTextBox: true, x: x + 0.3, y: 2.95, w: cw - 0.6, h: 3.6, fontSize: 15, color: dark ? C.background1 : C.text1, margin: 0, valign: 'top', paraSpaceAfter: 9 });
  });
}

// =====================================================================
part('Parte I · Iniziare', 'PARTE I', 'Iniziare con Claude', ['1. Che cos\'è Claude', '2. I modelli di Claude', '3. Piani, account e dove usare Claude', '4. Primi passi: l\'interfaccia e "un solo Claude"'],
  'La prima parte serve a tutti: cosa è Claude, quali modelli esistono, quanto costa e come si inizia.');
{
  const sec = 'Parte I · Iniziare';
  let s = slide('Che cos\'è Claude', sec, 'Capitolo 1. Claude è l\'assistente di intelligenza artificiale di Anthropic. Un modello linguistico divide il testo in token e prevede, parola dopo parola, la risposta più adatta. Per questo è bravissimo con il linguaggio, ma può anche "allucinare", cioè scrivere cose false con sicurezza.');
  const yb = fig(s, 'f01_modello.png', M + 0.3, 1.55, CW - 0.6, 'Come un modello linguistico trasforma la richiesta in risposta');
  cards(s, [
    { t: 'Cosa sa fare', d: 'Scrivere, riassumere, tradurre, analizzare file e immagini, programmare, creare documenti e app.' },
    { t: 'Cosa non sa fare', d: 'Garantire che tutto sia vero: può sbagliare. Senza ricerca web conosce i fatti fino a giugno o ottobre 2026.' },
    { t: 'La regola d\'oro', d: 'Delega a Claude, ma controlla sempre il risultato.', dark: true },
  ], { x: M, y: Math.max(yb + 0.25, 4.3), w: CW, h: 6.8 - Math.max(yb + 0.25, 4.3), cols: 3 });

  s = slide('I modelli: una famiglia, quattro taglie', sec, 'Capitolo 2. Tutti hanno 1 milione di token di contesto, fino a 128.000 token di risposta, conoscenze fino a giugno 2026 (Fable, Haiku) o ottobre 2026 (Opus, Sonnet) e leggono testo e immagini. Esistono anche modelli precedenti e Claude Mythos, riservato a organizzazioni verificate. Identificativi API: claude-fable-5-2, claude-opus-5-6, claude-sonnet-5-6, claude-haiku-5-5.');
  const y2 = fig(s, 'f02_modelli.png', M + 0.6, 1.5, CW - 1.2, 'I quattro modelli dal più veloce al più potente');
  table(s, [
    ['Modello', 'Quando usarlo'],
    ['Haiku 5.5', 'Risposte rapide, compiti semplici e ripetitivi'],
    ['Sonnet 5.6', 'L\'uso quotidiano: scrittura, analisi, programmazione'],
    ['Opus 5.6', 'Il punto di partenza per i lavori impegnativi e il coding'],
    ['Fable 5.2', 'I problemi più difficili e i lavori lunghi e autonomi'],
  ], { x: M + 0.6, y: y2 + 0.2, w: CW - 1.2, colW: [2.6, CW - 1.2 - 2.6], size: 14 });

  s = slide('Quanto ragiona e quanto ricorda', sec, 'Capitolo 2.3 e 2.4. Il ragionamento adattivo lascia al modello la scelta di quanto pensare; il livello di impegno lo influenza. Un milione di token sono circa 555.000 parole. Conversazioni molto lunghe diventano lente e consumano più limiti: per un argomento nuovo apri una nuova chat, per lavori lunghi usa un Progetto.');
  label(s, 'Livello di impegno (effort)', M, 1.55, 6);
  cards(s, [
    { t: 'Basso', d: 'Risposte rapide' }, { t: 'Medio', d: 'Equilibrio' },
    { t: 'Alto', d: 'Ragionamento profondo' }, { t: 'Molto alto e massimo', d: 'Per i compiti più difficili', dark: true },
  ], { x: M, y: 1.95, w: CW, h: 1.2, cols: 4, tsize: 17, dsize: 13 });
  label(s, 'Finestra di contesto: 1 milione di token', M, 3.45, 8);
  fig(s, 'f03_contesto.png', M + 0.9, 3.85, CW - 1.8, 'Cosa occupa la finestra di contesto');

  s = slide('I piani per le persone', sec, 'Capitolo 3.1. Prezzi di dicembre 2026, in dollari e tasse escluse. Free include chat, ricerca web, file, memoria, connettori, Artifacts, Skills e fino a 5 progetti. Pro aggiunge Claude Code, Ricerca approfondita, progetti illimitati, Opus, Claude in Chrome, Microsoft 365 e Google Workspace, attività programmate, Data. Sheets e Whiteboards sono anche nel Free. Max: 5 volte Pro, Fable incluso fino a metà del limite settimanale, 100 dollari di crediti API. Ultra: 10 volte Pro, 200 dollari di crediti API.');
  const plans = [['Free', '0 $', 'Per provare e per l\'uso saltuario', ['Chat, ricerca web, file', 'Memoria, connettori', 'Artifacts e Skills', 'Fino a 5 progetti']],
    ['Pro', '20 $', 'L\'uso quotidiano (17 $ annuale)', ['Claude Code', 'Ricerca approfondita', 'Opus, progetti illimitati', 'Chrome, Microsoft 365, Workspace', 'Attività programmate']],
    ['Max', '100 $', 'Uso intenso', ['5 volte l\'uso di Pro', 'Fable incluso', '100 $ al mese di crediti API', 'Accesso anticipato']],
    ['Ultra', '200 $', 'Uso professionale intenso', ['10 volte l\'uso di Pro', '200 $ al mese di crediti API', 'Nessun limite delle 5 ore (account verificati)']]];
  const pw = (CW - 0.9) / 4;
  plans.forEach(([n, p, d, items], i) => {
    const x = M + i * (pw + 0.3); const dark = i === 1;
    const fg = dark ? C.background1 : C.text1;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 1.6, w: pw, h: 5.15, rectRadius: 0.12, fill: { color: dark ? C.accent1 : C.accent2 }, line: { color: dark ? C.accent1 : C.accent5, width: 1 }, objectName: 'Piano ' + n });
    text(s, n, { x: x + 0.25, y: 1.8, w: pw - 0.5, h: 0.4, fontSize: 20, bold: true, color: fg });
    s.addText([{ text: p, options: { fontSize: 40, bold: true } }, { text: i ? ' /mese' : '', options: { fontSize: 14 } }], { isTextBox: true, x: x + 0.25, y: 2.25, w: pw - 0.5, h: 0.8, margin: 0, color: dark ? C.background1 : C.accent1, valign: 'middle' });
    text(s, d, { x: x + 0.25, y: 3.1, w: pw - 0.5, h: 0.55, fontSize: 15, bold: true, color: dark ? C.background1 : C.text2 });
    const runs = items.map((t, j) => ({ text: t, options: { bullet: { indent: 15 }, breakLine: j < items.length - 1 } }));
    s.addText(runs, { isTextBox: true, x: x + 0.25, y: 3.8, w: pw - 0.5, h: 2.8, fontSize: 15, color: fg, margin: 0, valign: 'top', paraSpaceAfter: 7 });
  });

  s = slide('Team, aziende e limiti di utilizzo', sec, 'Capitolo 3.2 e 3.3. Team: da 2 a 150 utenti, 25 dollari per utente al mese (20 annuale), posto Premium 125 (100 annuale). Enterprise: 20 dollari per utente più consumo a tariffa API, minimo 20 utenti, con registri di controllo, conservazione dei dati personalizzata, opzione HIPAA. I limiti: un tetto ogni 5 ore e uno settimanale.');
  cards(s, [
    { t: 'Team', d: '25 $ per utente al mese (20 $ annuale). Da 2 a 150 utenti, SSO, Skills condivise, Claude Motion, Claude Tag.' },
    { t: 'Enterprise', d: '20 $ per utente + consumo a tariffa API, minimo 20 utenti. Sicurezza e conformità avanzate.' },
  ], { x: M, y: 1.6, w: 5.6, h: 5.15, cols: 1, gap: 0.3 });
  label(s, 'Come funzionano i limiti', 6.75, 1.6, 6);
  bullets(s, [
    ['Due tetti:', 'uno ogni 5 ore e uno settimanale.'],
    ['Consumano di più:', 'chat lunghe, file grandi, modelli potenti, impegno alto, agenti e Claude Code.'],
    ['Per farli durare:', 'nuova chat quando cambi argomento, Sonnet o Haiku per le cose semplici, solo le parti utili dei documenti, Progetti invece di ricaricare i file.'],
  ], { x: 6.75, y: 2.05, w: 5.95, h: 4.7, fontSize: 16, paraSpaceAfter: 14 });

  s = slide('Dove usare Claude (e cosa sapere in Italia)', sec, 'Capitolo 3.4 e 3.5. In Italia Claude è disponibile in italiano. Duet non è attivo per i piani fatturati in SEE, Regno Unito e Svizzera: conta il paese di fatturazione. Motion è solo Team ed Enterprise ovunque. GDPR e AI Act valgono anche per chi usa Claude.');
  cards(s, [
    { t: 'Web', d: 'claude.ai da qualsiasi browser' },
    { t: 'App desktop', d: 'Windows, macOS, Linux (beta): cartelle locali e uso del computer' },
    { t: 'App mobile', d: 'iPhone, iPad, Android, con voce e widget' },
    { t: 'Chrome', d: 'Estensione Claude in Chrome' },
    { t: 'App d\'ufficio', d: 'Excel, Word, PowerPoint, Outlook, Google Workspace' },
    { t: 'Terminale ed editor', d: 'Con Claude Code' },
    { t: 'Le tue applicazioni', d: 'Tramite le API', blue: true },
    { t: 'In Italia', d: 'Prezzi in dollari + IVA. Duet non ancora attivo in UE.', dark: true },
  ], { x: M, y: 1.6, w: CW, h: 5.15, cols: 4, gap: 0.3 });

  s = slide('L\'interfaccia, in uno sguardo', sec, 'Capitolo 4.2. Lo schema è indicativo: l\'aspetto reale dell\'app può cambiare. Si scrive come a una persona, in italiano; si possono allegare documenti, immagini e fogli di calcolo; nelle Impostazioni si personalizzano le risposte.');
  fig(s, 'f05_interfaccia.png', M + 1.4, 1.5, CW - 2.8, 'Le zone principali dell\'app Claude (schema indicativo)');

  s = slide('"Un solo Claude": una richiesta, tanti risultati', sec, 'Capitolo 4.6. Non devi scegliere prima lo strumento: chiedi quello che ti serve e Claude capisce se rispondere, creare un documento o un\'app, lavorare in autonomia o ripetere il lavoro a orari fissi.');
  fig(s, 'f06_unsolo.png', M + 0.9, 1.5, CW - 1.8, 'Una richiesta può diventare risposta, creazione, lavoro in background o attività programmata');
  callout(s, 'Prova subito: imposta le tue preferenze e chiedi il riassunto in 5 punti di un tuo documento.', { x: M + 0.9, y: 6.05, w: CW - 1.8, h: 0.7, size: 15, fill: C.accent2, color: C.accent4 });
}

// =====================================================================
part('Parte II · Prompting', 'PARTE II', 'Comunicare bene con Claude: il prompting', ['5. Le basi del prompting', '6. Tecniche avanzate di prompting', '7. Libreria di prompt pronti'],
  'Il prompting è la competenza che migliora tutto il resto. Questa parte va dalle basi alle tecniche dei professionisti.');
{
  const sec = 'Parte II · Prompting';
  let s = slide('I quattro pilastri di un buon prompt', sec, 'Capitolo 5.2. Obiettivo: cosa vuoi ottenere. Contesto: cosa deve sapere Claude. Istruzioni: cosa deve fare e con quali vincoli. Formato: come vuoi la risposta. Esempio dalla scheda rapida: convincere il capo ad approvare lo smart working; ufficio di 12 persone, capo attento ai costi; email di 200 parole, tono deciso, 3 argomenti; oggetto più testo più 2 varianti.');
  const y = fig(s, 'f07_pilastri.png', M + 0.3, 1.55, CW - 0.6, 'I quattro pilastri: obiettivo, contesto, istruzioni, formato');
  cards(s, [
    { t: '«Fammi delle domande»', d: 'Se non sai da dove partire, chiedi a Claude di farti prima le domande che gli servono.' },
    { t: 'La prima risposta è una bozza', d: 'Chiedi modifiche precise: più breve, più formale, con un esempio.' },
    { t: 'Dai un esempio', d: 'Mostra lo stile che vuoi: vale più di dieci aggettivi.' },
  ], { x: M, y: y + 0.3, w: CW, h: 6.8 - y - 0.3, cols: 3 });

  s = slide('Prompt debole e prompt efficace', sec, 'Capitolo 5.3. Lo stesso compito, due richieste. Il secondo prompt dà contesto (chi sei, da dove vieni), istruzioni con vincoli (lunghezza, emoji, cosa dire) e il formato (2 versioni). Il risultato è subito usabile.');
  const hw = (CW - 0.4) / 2;
  label(s, 'Debole', M, 1.6, hw);
  code(s, 'Scrivi un post su LinkedIn\nsul mio nuovo lavoro.', { x: M, y: 2.0, w: hw, h: 1.3, size: 15 });
  text(s, 'Risultato: un post generico, che potrebbe essere di chiunque.', { x: M, y: 3.55, w: hw, h: 0.8, fontSize: 15, color: C.text2 });
  callout(s, 'Più contesto e vincoli chiari = meno tentativi', { x: M, y: 5.6, w: hw, h: 1.15, size: 19 });
  label(s, 'Efficace', M + hw + 0.4, 1.6, hw);
  code(s, 'Ho appena iniziato come project manager\nin una startup di energie rinnovabili\na Torino, dopo 6 anni in banca.\nScrivi un post per LinkedIn che:\n- annunci il ruolo con entusiasmo\n  ma senza esagerare;\n- ringrazi i colleghi della banca;\n- spieghi in una frase perché ho scelto\n  le rinnovabili;\n- abbia max 120 parole e 2 emoji.\nProponimi 2 versioni: formale e personale.',
    { x: M + hw + 0.4, y: 2.0, w: hw, h: 4.75, size: 14 });

  s = slide('Tecniche avanzate', sec, 'Capitolo 6. Ruolo: "Sei un consulente fiscale...". Few-shot: due o tre esempi di input e output. Tag XML come <contesto>, <documento>, <vincoli> separano le parti. "Ragiona passo per passo" migliora i compiti logici. Concatenare: un lavoro grande diviso in passi. Iterare: la conversazione è lo strumento. Infine, Claude può riscrivere il tuo prompt.');
  cards(s, [
    { t: 'Assegna un ruolo', d: '«Sei un revisore esperto di contratti di affitto»' },
    { t: 'Dai esempi (few-shot)', d: 'Due o tre coppie domanda-risposta nello stile voluto' },
    { t: 'Struttura con i tag', d: '<contesto>, <documento>, <vincoli> separano le parti' },
    { t: 'Passo per passo', d: 'Per logica, calcoli e decisioni: «ragiona per passi»' },
    { t: 'Itera', d: 'Correggi una cosa alla volta, in modo preciso' },
    { t: 'Fatti aiutare', d: '«Riscrivi questo prompt perché sia più efficace»', dark: true },
  ], { x: M, y: 1.6, w: CW, h: 5.15, cols: 3, gap: 0.3, num: true });

  s = slide('Concatenare i prompt', sec, 'Capitolo 6.5. Un lavoro complesso riesce meglio diviso in passi: ogni risposta diventa l\'ingresso del passo successivo, e tu controlli a ogni tappa.');
  const y3 = fig(s, 'f08_catena.png', M + 0.3, 1.6, CW - 0.6, 'Dividere un lavoro complesso in prompt successivi');
  callout(s, 'A ogni passo controlli tu: è più facile correggere una tappa che rifare tutto da capo.', { x: M + 0.3, y: Math.min(y3 + 0.4, 5.9), w: CW - 0.6, h: 0.85, size: 17 });

  s = slide('Il modello universale da adattare', sec, 'Capitolo 7. La libreria contiene prompt pronti per scrittura, studio, lavoro, creatività e vita quotidiana: si adattano sostituendo le parti tra parentesi quadre. Esercizio: crea la tua raccolta di 5 prompt preferiti e salvala in un Progetto.');
  code(s, 'Ruolo:     Sei [esperto di ...].\nContesto:  [chi sono, situazione, pubblico].\nObiettivo: Voglio ottenere [risultato].\nCompito:   [cosa deve fare, passo per passo].\nVincoli:   [lunghezza, tono, cosa evitare].\nFormato:   [elenco, tabella, email, 2 varianti].',
    { x: M, y: 1.6, w: 7.3, h: 3.3, size: 18 });
  label(s, 'Trucchi che funzionano sempre', 8.3, 1.6, 4.4);
  bullets(s, ['«Fammi prima le domande che ti servono»', '«Ragiona passo per passo»', '«Dammi 3 alternative»', '«Quali parti sono meno sicure?»', 'Mostra un esempio dello stile che vuoi'],
    { x: 8.3, y: 2.05, w: 4.4, h: 3.0, fontSize: 15 });
  cards(s, [{ t: 'Scrittura' }, { t: 'Studio' }, { t: 'Lavoro' }, { t: 'Creatività' }, { t: 'Vita quotidiana' }],
    { x: M, y: 5.35, w: CW, h: 0.75, cols: 5, tsize: 16 });
  text(s, 'Le aree della libreria di prompt pronti (capitolo 7)', { x: M, y: 6.3, w: CW, h: 0.35, fontSize: 13, color: C.text2 });
}

// =====================================================================
part('Parte III · Funzioni', 'PARTE III', 'Le funzioni principali', ['8. Projects (Progetti)', '9. Artifacts', '10. Memoria', '11. Ricerca web e Ricerca approfondita', '12. Creare e lavorare con i file'],
  'Gli strumenti di tutti i giorni: dove organizzare il lavoro, come creare contenuti interattivi, come Claude ricorda e cerca.');
{
  const sec = 'Parte III · Funzioni';
  let s = slide('Projects: un posto per ogni lavoro lungo', sec, 'Capitolo 8. Un Progetto riunisce conversazioni, conoscenza (i file caricati), istruzioni e una memoria propria. Le istruzioni valgono in tutte le chat del progetto. Nei piani Team si condividono con i colleghi.');
  const y = fig(s, 'f09_progetto.png', M + 0.3, 1.55, CW - 0.6, 'Gli elementi di un Progetto');
  cards(s, [
    { t: 'Quando usarlo', d: 'Un cliente, un corso, un libro, un\'attività che dura settimane.' },
    { t: 'Istruzioni efficaci', d: 'Chi sei, a cosa serve il progetto, tono, formato, cosa evitare.' },
    { t: 'Prova', d: 'Crea un progetto reale, carica 2 documenti e scrivi le istruzioni.', dark: true },
  ], { x: M, y: y + 0.3, w: CW, h: 6.8 - y - 0.3, cols: 3 });

  s = slide('Artifacts: pagine e app create in chat', sec, 'Capitolo 9. Gli Artifacts sono contenuti autonomi: pagine, app, grafici, documenti, animazioni. Possono usare l\'intelligenza artificiale, salvare dati e usare i connettori di chi li apre. Si condividono con un link e conservano le versioni.');
  const y2 = fig(s, 'f10_artifact.png', M + 0.3, 1.55, CW - 0.6, 'Dalla richiesta alla condivisione di un Artifact');
  cards(s, [
    { t: 'Lista della spesa', d: 'che ricorda gli articoli' }, { t: 'Tracker di abitudini', d: 'con grafici settimanali' },
    { t: 'Quiz di studio', d: 'corretto dall\'IA' }, { t: 'Calcolatore', d: 'di preventivi o spese' },
  ], { x: M, y: y2 + 0.3, w: CW, h: 6.8 - y2 - 0.3, cols: 4, tsize: 17, dsize: 14 });

  s = slide('Memoria e chat in incognito', sec, 'Capitolo 10. Nei piani individuali la memoria è attiva per impostazione predefinita e separata per progetto. Puoi vederla, modificarla e cancellarla nelle Impostazioni. Le chat in incognito non la usano né la aggiornano.');
  cards(s, [
    { t: 'Ricorda tra le chat', d: 'Preferenze, progetti in corso, il tuo modo di lavorare.' },
    { t: 'Separata per progetto', d: 'Ogni Progetto ha la sua memoria: i temi non si mescolano.' },
    { t: 'Sotto il tuo controllo', d: 'La vedi, la correggi, la cancelli dalle Impostazioni.' },
    { t: 'Incognito', d: 'Per le chat che non devono lasciare traccia nella memoria.', blue: true },
  ], { x: M, y: 1.6, w: 7.6, h: 5.15, cols: 2, gap: 0.3 });
  callout(s, '«Cosa ricordi di me?»\n\nChiedilo a Claude e correggi ciò che non è più vero.', { x: 8.6, y: 1.6, w: 4.13, h: 5.15, size: 22 });

  s = slide('Ricerca web e Ricerca approfondita', sec, 'Capitolo 11. La ricerca web porta informazioni aggiornate con le fonti. La Ricerca approfondita (da Pro) lavora per diversi minuti: pianifica, cerca molte fonti, legge, confronta e scrive un report con citazioni. Il caso completo del manuale: aprire una torrefazione. Apri e verifica sempre le fonti principali.');
  const steps = ['Pianifica le domande', 'Cerca molte fonti', 'Legge e confronta', 'Scrive il report con citazioni'];
  cards(s, steps.map(t => ({ t })), { x: M, y: 1.6, w: CW, h: 1.35, cols: 4, num: true, tsize: 16 });
  cards(s, [
    { t: 'Ricerca web', d: 'Risposte aggiornate con le fonti, in pochi secondi. Inclusa in tutti i piani.' },
    { t: 'Ricerca approfondita', d: 'Report completi su un tema, in alcuni minuti. Da Pro in su.', blue: true },
    { t: 'Verifica', d: 'Apri le fonti principali: controlla date, numeri e citazioni.', dark: true },
  ], { x: M, y: 3.3, w: CW, h: 2.0, cols: 3 });
  code(s, 'Fai una ricerca su [tema]. Mi serve per [decisione].\nConcentrati su [paesi, anni, fonti]. Dammi un report con\nsintesi iniziale, tabella di confronto e fonti citate.', { x: M, y: 5.6, w: CW, h: 1.15, size: 14 });

  s = slide('Claude crea file veri', sec, 'Capitolo 12. Claude crea e modifica file Word, Excel con formule, PowerPoint e PDF, e può modificare i file che carichi. Regola pratica: un file quando devi consegnarlo; i prodotti di Claude (Docs, Slides, Artifacts) quando continuerai a lavorarci insieme a lui.');
  cards(s, [
    { t: 'Word', d: 'Lettere, contratti, relazioni' }, { t: 'Excel', d: 'Budget con formule vere' },
    { t: 'PowerPoint', d: 'Presentazioni da scaricare' }, { t: 'PDF', d: 'Documenti da inviare o stampare' },
  ], { x: M, y: 1.6, w: CW, h: 1.6, cols: 4 });
  const hw = (CW - 0.4) / 2;
  callout(s, 'Un file quando devi consegnarlo a qualcuno', { x: M, y: 3.55, w: hw, h: 1.2, size: 18 });
  callout(s, 'Un prodotto di Claude quando ci lavorerai ancora con lui', { x: M + hw + 0.4, y: 3.55, w: hw, h: 1.2, size: 18, fill: C.accent3, color: C.text1 });
  code(s, 'Creami un file Excel per il budget mensile di casa: entrate, spese fisse e variabili,\nformule per totali e risparmio, un grafico a torta delle spese.', { x: M, y: 5.1, w: CW, h: 1.0, size: 14 });
  text(s, 'Prompt pronto dal capitolo 12', { x: M, y: 6.3, w: CW, h: 0.35, fontSize: 13, color: C.text2 });
}

// =====================================================================
part('Parte IV · La suite', 'PARTE IV', 'La suite di Claude', ['13. Claude Docs', '14. Claude Slides', '15. Claude Design', '16. Claude Data, Sheets e Whiteboards', '17. Claude Motion'],
  'I prodotti dedicati: documenti, presentazioni, grafica, dati e animazioni, tutti creati e modificati con Claude.');
{
  const sec = 'Parte IV · La suite';
  let s = slide('La suite: cosa usare per cosa', sec, 'Capitolo 13–17. Arancione chiaro: tutti i piani. Azzurro: da Pro in su. Arancione pieno: Team ed Enterprise. Sheets, Whiteboards e Motion sono usciti dalla beta il 17 dicembre 2026.');
  fig(s, 'f11_suite.png', M + 0.9, 1.5, CW - 1.8, 'I prodotti della suite e la loro disponibilità');

  s = slide('Claude Docs e Claude Slides', sec, 'Capitoli 13 e 14. Docs: documenti modificabili con Claude, commentabili, con schede e versioni, esportabili. Caso completo: la policy sul lavoro da remoto. Slides: una buona presentazione nasce da un brief con pubblico, obiettivo, durata e stile; si presenta da Claude o si scarica in PowerPoint e PDF. Caso completo: la formazione per i nuovi assunti.');
  const hw = (CW - 0.4) / 2;
  [['Claude Docs', ['Documenti da scrivere insieme a Claude', 'Commenti, schede e versioni', 'Esportazione in Word, PDF e altri formati', 'Ideale per procedure, policy, report']],
   ['Claude Slides', ['Parti da un brief: pubblico, obiettivo, durata, stile', 'Oppure trasforma un documento in slide', 'Una slide, un messaggio', 'Presenta da Claude o scarica PPTX e PDF']]].forEach(([t, items], i) => {
    const x = M + i * (hw + 0.4);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 1.6, w: hw, h: 3.4, rectRadius: 0.12, fill: { color: C.accent2 }, line: { color: C.accent5, width: 1 }, objectName: t });
    text(s, t, { x: x + 0.3, y: 1.8, w: hw - 0.6, h: 0.5, fontSize: 22, bold: true, color: C.accent1 });
    bullets(s, items, { x: x + 0.3, y: 2.45, w: hw - 0.6, h: 2.4, fontSize: 16 });
  });
  code(s, 'Crea una presentazione di 10 slide per [pubblico] che duri [15 minuti].\nObiettivo: [cosa devono ricordare]. Stile: [sobrio, colori del marchio]. Aggiungi le note del relatore.',
    { x: M, y: 5.35, w: CW, h: 1.0, size: 14 });
  text(s, 'Il brief di una buona presentazione (capitolo 14.2)', { x: M, y: 6.45, w: CW, h: 0.3, fontSize: 13, color: C.text2 });

  s = slide('Claude Design, Data, Sheets e Whiteboards', sec, 'Capitoli 15 e 16. Design crea interfacce, prototipi e grafiche rispettando il sistema di design del marchio, ed esporta in Canva, PDF, PowerPoint, HTML o passa a Claude Code. Data crea dashboard e storie dei dati (caso: la dashboard di un negozio online). Sheets crea fogli di calcolo, Whiteboards lavagne di gruppo; entrambi per tutti i piani, compreso Free.');
  cards(s, [
    { t: 'Claude Design', d: 'Interfacce, prototipi, volantini e grafiche coerenti con il sistema di design del marchio. Esporta in Canva, PDF, PowerPoint, HTML o passa a Claude Code.' },
    { t: 'Claude Data', d: 'Dashboard e storie dei dati da un file o da una fonte collegata.', blue: true },
    { t: 'Claude Sheets', d: 'Fogli di calcolo costruiti e spiegati da Claude. Tutti i piani.' },
    { t: 'Claude Whiteboards', d: 'Lavagne per il brainstorming e i piani di gruppo. Tutti i piani.' },
  ], { x: M, y: 1.6, w: CW, h: 3.6, cols: 4, tsize: 17, dsize: 14 });
  label(s, 'Prova', M, 5.5, 3);
  bullets(s, ['Progetta 3 varianti di un volantino per un evento e scegli la migliore.', 'Carica un file di dati e chiedi una dashboard con 4 indicatori.'], { x: M, y: 5.9, w: CW, h: 0.9, fontSize: 16, paraSpaceAfter: 4 });

  s = slide('Claude Motion: animazioni e video esplicativi', sec, 'Capitolo 17. Motion anima testi, grafici e immagini e esporta in MP4. Non genera filmati realistici. Disponibile solo per Team ed Enterprise. Il segreto è il brief per scene: uno storyboard con durata, testo, immagini e movimento di ogni scena. Caso completo: il video per un\'app di prenotazione.');
  const y = fig(s, 'f12_motion.png', M + 0.3, 1.55, CW - 0.6, 'Il flusso di lavoro di Claude Motion');
  cards(s, [
    { t: 'Cosa fa', d: 'Anima testi, grafici e immagini; esporta in MP4.' },
    { t: 'Cosa non fa', d: 'Non genera filmati realistici di persone o luoghi.' },
    { t: 'Chi può usarlo', d: 'Solo piani Team ed Enterprise. Con altri piani: Remotion (cap. 31).', dark: true },
  ], { x: M, y: y + 0.3, w: CW, h: 6.8 - y - 0.3, cols: 3 });
}

// =====================================================================
part('Parte V · Estensioni', 'PARTE V', 'Estensioni, integrazioni e agenti', ['18. Connettori', '19. MCP – Model Context Protocol', '20. Skills e plugin', '21. Agenti che lavorano per te', '22. Claude nelle app che usi già'],
  'Come collegare Claude ai tuoi strumenti, insegnargli procedure e farlo lavorare in autonomia.');
{
  const sec = 'Parte V · Estensioni';
  let s = slide('Connettori: Claude nei tuoi servizi', sec, 'Capitolo 18. I connettori collegano Claude a email, calendario, documenti e app di lavoro (per esempio Gmail, Google Drive, Calendar, Notion, Slack). Claude chiede conferma per le azioni importanti e puoi scollegare un servizio quando vuoi. Il manuale spiega passo passo i connettori Google e tre flussi di lavoro.');
  const yc = fig(s, 'f13_connettori.png', M + 1.6, 1.45, CW - 3.2, 'Claude al centro dei servizi collegati');
  cards(s, [
    { t: '«Trova 3 momenti liberi per una riunione la prossima settimana»' },
    { t: '«Riassumi le email non lette dei clienti»' },
    { t: '«Cerca nel Drive l\'ultimo preventivo per Rossi»' },
    { t: 'Concedi solo i permessi necessari', dark: true },
  ], { x: M, y: yc + 0.2, w: CW, h: 6.75 - yc - 0.2, cols: 4, tsize: 16 });

  s = slide('MCP: lo standard per collegare tutto', sec, 'Capitolo 19. Il Model Context Protocol è uno standard aperto: un "server MCP" espone strumenti e dati, e qualsiasi app di IA compatibile li può usare. I server remoti si collegano via internet, quelli locali girano sul tuo computer. Il manuale mostra come costruire il primo server MCP in Python. Installa solo server affidabili.');
  const y = fig(s, 'f14_mcp.png', M + 1.2, 1.5, CW - 2.4, 'MCP collega le app di IA a qualsiasi strumento');
  cards(s, [
    { t: 'Server remoti', d: 'Su internet, si aggiungono come connettori personalizzati.' },
    { t: 'Server locali', d: 'Sul tuo computer: accesso a file e programmi locali.' },
    { t: 'Sicurezza', d: 'Installa solo server affidabili e leggi i permessi.', dark: true },
  ], { x: M, y: y + 0.25, w: CW, h: 6.8 - y - 0.25, cols: 3, dsize: 14 });

  s = slide('Skills e plugin: insegnare procedure a Claude', sec, 'Capitolo 20. Una Skill è una cartella con un file SKILL.md (obbligatorio) e, se servono, script, documenti di riferimento e modelli. Segue lo standard aperto Agent Skills. Claude legge prima solo nome e descrizione e carica il resto quando serve (caricamento progressivo). I plugin raccolgono Skills, connettori e comandi da condividere.');
  code(s, 'preventivi-impianti/\n├── SKILL.md      descrizione e istruzioni\n├── scripts/      programmi da eseguire\n├── references/   listini, documenti\n└── assets/       modelli, loghi\n\n---\nname: preventivi-impianti\ndescription: Crea preventivi per impianti\n  elettrici. Usala quando l\'utente chiede\n  un preventivo o un\'offerta.\n---',
    { x: M, y: 1.6, w: 6.3, h: 5.15, size: 16 });
  cards(s, [
    { t: 'Si attivano da sole', d: 'Claude legge nome e descrizione e carica il resto solo quando serve.' },
    { t: 'Le crea Claude', d: '«Crea una Skill per il report che preparo ogni lunedì».' },
    { t: 'Plugin', d: 'Pacchetti di Skills, connettori e comandi da condividere con il team.', dark: true },
  ], { x: 7.2, y: 1.6, w: W - M - 7.2, h: 5.15, cols: 1, gap: 0.3 });

  s = slide('Agenti che lavorano per te', sec, 'Capitolo 21. Un agente pianifica, agisce, verifica e corregge fino a completare il compito. Attività in background e programmate, Claude Duet (non ancora attivo in UE), Claude in Chrome e l\'uso del computer sono forme di lavoro autonomo. Agli agenti, solo i permessi necessari.');
  const y2 = fig(s, 'f15_agente.png', M + 0.3, 1.55, CW - 0.6, 'Il ciclo di lavoro di un agente');
  cards(s, [
    { t: 'Attività programmate', d: 'Lavori che si ripetono ogni giorno o settimana' },
    { t: 'Claude in Chrome', d: 'Naviga e compila moduli nel browser' },
    { t: 'Uso del computer', d: 'Usa le app del desktop come faresti tu' },
    { t: 'Claude Duet', d: 'Non ancora disponibile in UE', blue: true },
  ], { x: M, y: y2 + 0.3, w: CW, h: 6.8 - y2 - 0.3, cols: 4, tsize: 16, dsize: 14 });

  s = slide('Claude nelle app che usi già', sec, 'Capitolo 22. Claude lavora dentro Excel, PowerPoint, Word e Outlook (Microsoft 365) e in Google Workspace. Claude Tag porta Claude nei canali Slack del team (piani Team ed Enterprise). Il manuale mostra casi pratici in Excel, Word e PowerPoint.');
  cards(s, [
    { t: 'Excel', d: 'Formule, pulizia dei dati, tabelle pivot spiegate' },
    { t: 'Word', d: 'Revisione, riassunti, riscrittura nel tuo stile' },
    { t: 'PowerPoint', d: 'Slide da un documento, riordino, note' },
    { t: 'Outlook', d: 'Risposte, riepiloghi, organizzazione' },
    { t: 'Google Workspace', d: 'Gmail, Drive, Calendar, Docs', blue: true },
    { t: 'Claude Tag su Slack', d: 'Claude nei canali del team', dark: true },
  ], { x: M, y: 1.6, w: CW, h: 5.15, cols: 3, gap: 0.3 });
}

// =====================================================================
part('Parte VI · Sviluppo', 'PARTE VI', 'Claude Code e sviluppo', ['23. Introduzione a Claude Code', '24. Usare Claude Code come un professionista', '25. API, Agent SDK e Managed Agents'],
  'Per chi programma o vuole iniziare: Claude Code lavora direttamente sui file del progetto; API e Agent SDK portano Claude nei tuoi programmi.');
{
  const sec = 'Parte VI · Sviluppo';
  let s = slide('Claude Code: un collega che scrive codice', sec, 'Capitolo 23. Claude Code legge il progetto, scrive e modifica file, esegue comandi e test. Richiede un piano Pro o superiore. Si usa da terminale, editor (VS Code, JetBrains), app desktop, web e telefono. Chi non ha mai usato il terminale può partire dall\'app desktop o dal web. In alternativa: brew install --cask claude-code (macOS) o winget install Anthropic.ClaudeCode (Windows).');
  cards(s, [
    { t: 'Terminale' }, { t: 'Editor' }, { t: 'App desktop' }, { t: 'Web' }, { t: 'Telefono' },
  ], { x: M, y: 1.6, w: CW, h: 0.75, cols: 5, tsize: 16 });
  label(s, 'Installazione', M, 2.7, 4);
  code(s, '# macOS, Linux, WSL\ncurl -fsSL https://claude.ai/install.sh | bash\n\n# Windows PowerShell\nirm https://claude.ai/install.ps1 | iex\n\n# Verifica\nclaude --version', { x: M, y: 3.1, w: 7.0, h: 3.65, size: 15 });
  cards(s, [
    { t: 'Richiede Pro o superiore', d: 'Non è incluso nel piano Free.' },
    { t: 'Primo avvio', d: 'Entra nella cartella del progetto, scrivi claude e descrivi cosa vuoi.' },
  ], { x: 7.9, y: 2.7, w: W - M - 7.9, h: 4.05, cols: 1, gap: 0.3 });

  s = slide('Un lavoro tipico con Claude Code', sec, 'Capitolo 23.4 e 24. Descrivi cosa vuoi; Claude propone un piano e tu approvi; scrive e modifica i file; esegue i test e corregge; tu fai la revisione (anche con /code-review); infine salva con Git e apre la pull request.');
  const y = fig(s, 'f17_code.png', M, 1.6, CW, 'Le fasi di un lavoro tipico con Claude Code');
  label(s, 'Comandi essenziali', M, y + 0.35, 4);
  table(s, [
    ['Comando', 'A cosa serve', 'Comando', 'A cosa serve'],
    ['claude', 'Avvia', '/effort', 'Livello di impegno'],
    ['claude -c', 'Continua l\'ultima sessione', '/usage', 'Consumi'],
    ['/init', 'Crea il file CLAUDE.md', '/code-review', 'Revisione del codice'],
    ['/model', 'Cambia modello', '/doctor', 'Diagnosi dei problemi'],
  ], { x: M, y: y + 0.75, w: CW, colW: [1.9, CW / 2 - 1.9, 1.9, CW / 2 - 1.9], size: 14 });

  s = slide('Lavorare da professionista: CLAUDE.md e permessi', sec, 'Capitolo 24. CLAUDE.md contiene le istruzioni permanenti del progetto (comandi, architettura, regole). Le modalità dei permessi: predefinita (chiede prima di modificare ed eseguire), accetta modifiche, plan mode (pianifica senza toccare nulla), auto mode (un controllo automatico approva le azioni sicure e blocca quelle rischiose; predefinita da agosto 2026 su Pro, Max e Team). Si cambia con Maiusc+Tab. Permessi, hook, subagent e MCP si configurano nella cartella .claude/.');
  code(s, '# Gestionale Magazzino\n\n## Comandi\n- npm run dev   avvia\n- npm test      test\n\n## Architettura\n- src/api   backend\n- src/web   interfaccia\n\n## Regole\n- Scrivi i test per ogni funzione\n- Non toccare i file in /legacy', { x: M, y: 1.6, w: 4.9, h: 5.15, size: 16 });
  text(s, 'Modalità dei permessi  ·  si cambia con Maiusc+Tab', { x: 5.85, y: 1.6, w: 6.9, h: 0.35, fontSize: 15, bold: true, color: C.accent1 });
  cards(s, [
    { t: 'Predefinita', d: 'Chiede prima di modificare file ed eseguire comandi.' },
    { t: 'Accetta modifiche', d: 'Modifica i file da sola, chiede per i comandi.' },
    { t: 'Plan mode', d: 'Analizza e propone un piano, senza modificare nulla.', blue: true },
    { t: 'Auto mode', d: 'Approva le azioni sicure, blocca quelle rischiose.', dark: true },
  ], { x: 5.85, y: 2.05, w: W - M - 5.85, h: 3.6, cols: 2, gap: 0.25, tsize: 17, dsize: 15 });
  text(s, 'Estendi Claude Code con hook, subagent, server MCP e lavoro in parallelo: tutto si configura nella cartella .claude/.', { x: 5.85, y: 5.9, w: W - M - 5.85, h: 0.85, fontSize: 15, color: C.text2 });

  s = slide('L\'API: Claude dentro il tuo software', sec, 'Capitolo 25. Con l\'API controlli modello, prompt di sistema, strumenti, impegno e costi. Si paga per token, con prezzi diversi per input e output. Per risparmiare: il modello più piccolo che fa bene il lavoro, la cache dei prompt, l\'API Batch, risposte più corte. Esistono librerie per Python, JavaScript/TypeScript e altri linguaggi. Il manuale copre anche output in JSON secondo uno schema e le valutazioni (eval).');
  const y3 = fig(s, 'f18_api.png', M + 0.9, 1.5, CW - 1.8, 'Il percorso di una chiamata API');
  code(s, 'import anthropic                      # pip install anthropic\nclient = anthropic.Anthropic()        # legge ANTHROPIC_API_KEY\nr = client.messages.create(\n    model="claude-sonnet-5-6", max_tokens=1024,\n    messages=[{"role": "user",\n              "content": "Un haiku sul caffè."}])\nprint(next(b.text for b in r.content if b.type == "text"))',
    { x: M, y: y3 + 0.2, w: 8.3, h: 6.75 - y3 - 0.2, size: 14 });
  callout(s, 'Cache e API Batch riducono molto i costi', { x: 9.2, y: y3 + 0.2, w: W - M - 9.2, h: 6.75 - y3 - 0.2, size: 18 });

  s = slide('Quale strumento scegliere per costruire', sec, 'Capitolo 25.9. L\'Agent SDK porta nei tuoi programmi lo stesso motore di Claude Code, con file, comandi e strumenti già pronti. I Managed Agents sono agenti ospitati ed eseguiti da Anthropic.');
  table(s, [
    ['Vuoi...', 'Usa'],
    ['Chiamare Claude dal tuo codice e controllare ogni passaggio', 'Client SDK (API Messages)'],
    ['Un agente con file, comandi e strumenti pronti, nei tuoi server', 'Agent SDK'],
    ['Che Anthropic ospiti ed esegua l\'agente al posto tuo', 'Managed Agents'],
    ['Automatizzare il lavoro sul codice da terminale o in CI', 'Claude Code con -p o GitHub Actions'],
    ['Un\'app per pochi utenti, senza server', 'Un Artifact pubblicato'],
  ], { x: M, y: 1.6, w: CW, colW: [7.6, CW - 7.6], size: 16, rowH: 0.72 });
}

// =====================================================================
part('Parte VII · Campi', 'PARTE VII', 'Claude nei campi di applicazione', ['26. Progetti  ·  27. Coding  ·  28. App  ·  29. Siti web', '30. Analisi dati  ·  31. Video e animazione', '32. Scrittura e marketing  ·  33. Studio e ricerca', '34. Produttività  ·  35. Immagini e grafica', '36. Claude per professione'],
  'La parte più pratica: per ogni campo gli strumenti giusti, un metodo, un esempio completo con il risultato e i prompt pronti.');
{
  const sec = 'Parte VII · Campi';
  let s = slide('Creare e gestire progetti: il metodo in 6 passi', sec, 'Capitolo 26. Il metodo: obiettivo, requisiti, piano, rischi e costi, documenti, avanzamento. Un Progetto di Claude è il contenitore ideale per un progetto reale. Esempi completi: aprire un piccolo bar e il piano di un evento.');
  const y = fig(s, 'f19_progetti.png', M, 1.6, CW, 'Il metodo in 6 passi');
  code(s, 'Sto organizzando [progetto]. Obiettivo: [risultato e scadenza]. Budget: [cifra].\nAiutami a definire requisiti, un piano per fasi con date, i principali rischi e\nun elenco dei documenti da preparare. Fammi prima le domande che ti servono.',
    { x: M, y: y + 0.5, w: CW, h: 1.6, size: 17 });
  callout(s, 'Esempi completi nel manuale: aprire un piccolo bar  ·  il piano di un evento', { x: M, y: y + 2.4, w: CW, h: 0.85, size: 17, fill: C.accent2, color: C.accent4 });

  s = slide('Coding: come chiedere codice che funziona', sec, 'Capitolo 27. Indica linguaggio, versione, input, output e vincoli. Nel debug dai sempre il messaggio di errore completo e il codice coinvolto. Chiedi test, revisione e controlli di sicurezza (input non validati, segreti nel codice, dipendenze). Caso completo: trovare un bug.');
  cards(s, [
    { t: 'Imparare', d: 'Spiegazioni riga per riga, esercizi graduati' },
    { t: 'Scrivere', d: 'Linguaggio, versione, input, output, vincoli' },
    { t: 'Capire', d: 'Leggere codice altrui e documentarlo' },
    { t: 'Debug', d: 'Errore completo + codice + cosa ti aspettavi' },
    { t: 'Test e refactoring', d: 'Chiedi i test prima di cambiare il codice' },
    { t: 'Sicurezza', d: 'Chiedi sempre una revisione di sicurezza', dark: true },
  ], { x: M, y: 1.6, w: CW, h: 3.3, cols: 3, gap: 0.3 });
  code(s, 'Questo codice Python 3.12 dà l\'errore qui sotto. Spiegami la causa, proponi la correzione\nminima e un test che dimostri che il bug è risolto.\n<codice> ... </codice>   <errore> ... </errore>', { x: M, y: 5.25, w: CW, h: 1.5, size: 15 });

  s = slide('Sviluppare app: tre livelli', sec, 'Capitolo 28. Livello 1: Artifacts, senza codice, in chat. Livello 2: prototipi con Claude Design. Livello 3: app complete con Claude Code, dall\'idea alla pubblicazione online. Per le app vere: requisiti, piano, sviluppo a fasi con test, pubblicazione. Il manuale tratta anche le app mobili e il passaggio dalla prima versione all\'app usata davvero.');
  cards(s, [
    { t: 'Artifacts', d: 'Senza codice, in chat. Per te e pochi utenti: calcolatori, tracker, quiz.' },
    { t: 'Claude Design', d: 'Prototipi e interfacce cliccabili per provare un\'idea.' },
    { t: 'Claude Code', d: 'App complete: database, accessi, pubblicazione online, app mobili.', dark: true },
  ], { x: M, y: 1.6, w: CW, h: 2.9, cols: 3, num: true });
  label(s, 'Per un\'app vera', M, 4.85, 4);
  cards(s, [{ t: 'Requisiti' }, { t: 'Piano' }, { t: 'Sviluppo a fasi con test' }, { t: 'Pubblicazione' }],
    { x: M, y: 5.25, w: CW, h: 1.5, cols: 4, num: true, tsize: 16 });

  s = slide('Siti web: dai contenuti alla pubblicazione', sec, 'Capitolo 29. Le strade: un Artifact per una pagina semplice, Claude Design per il progetto grafico, Claude Code per un sito completo. Esempio completo: il sito di un professionista; caso: la pagina di un ristorante. Verifica velocità, SEO, accessibilità e privacy (cookie, GDPR).');
  const y2 = fig(s, 'f20_sito.png', M + 0.3, 1.6, CW - 0.6, 'Le fasi per creare un sito web');
  cards(s, [
    { t: 'Velocità', d: 'Immagini leggere, pagine snelle' }, { t: 'SEO', d: 'Titoli, descrizioni, contenuti utili' },
    { t: 'Accessibilità', d: 'Contrasti, testi alternativi, tastiera' }, { t: 'Privacy', d: 'Cookie e GDPR in regola', dark: true },
  ], { x: M, y: y2 + 0.45, w: CW, h: 6.75 - y2 - 0.45, cols: 4 });

  s = slide('Analisi dati e documenti', sec, 'Capitolo 30. Claude calcola eseguendo codice: chiedi di vedere i passaggi. Metodo in 4 passi: esplora, pulisci, analizza, comunica. Esempio completo: analisi delle vendite; caso: le spese di un\'associazione. Per documenti lunghi, legali e finanziari, chiedi sempre i riferimenti precisi (pagina, articolo).');
  const y3 = fig(s, 'f21_analisi.png', M + 0.3, 1.6, CW - 0.6, 'Il metodo in 4 passi per analizzare i dati');
  code(s, 'Ecco il file delle vendite 2026. Esplora i dati e segnalami problemi di qualità,\npoi trova i 3 prodotti in crescita e i 3 in calo. Mostra i calcoli e crea un grafico per ciascun risultato.',
    { x: M, y: y3 + 0.45, w: CW, h: 1.05, size: 14 });
  callout(s, 'Claude calcola con il codice: chiedi sempre di vedere i passaggi.', { x: M, y: y3 + 1.75, w: CW, h: 0.75, size: 17 });

  s = slide('Video e animazione', sec, 'Capitolo 31. Claude aiuta prima (idee, script, storyboard), durante (scalette, inquadrature) e dopo (montaggio, sottotitoli, social), ma non genera filmati realistici. Animazioni: Claude Motion (Team/Enterprise) o Remotion con Claude Code con qualsiasi piano. FFmpeg automatizza tagli, conversioni, sottotitoli: il manuale ha un ricettario di comandi pronti e un tutorial Remotion.');
  const y4 = fig(s, 'f22_video.png', M, 1.6, CW, 'Le fasi della produzione video in cui Claude può aiutare');
  const hw = (CW - 0.4) / 2;
  code(s, '# Taglia da 1:30 a 2:45 senza ricodificare\nffmpeg -i in.mp4 -ss 00:01:30 -to 00:02:45 -c copy clip.mp4', { x: M, y: y4 + 0.5, w: 8.0, h: 1.3, size: 14 });
  cards(s, [{ t: 'FFmpeg', d: 'Montaggio automatico' }, { t: 'Remotion', d: 'Video da codice' }],
    { x: M + 8.3, y: y4 + 0.5, w: CW - 8.3, h: 1.3, cols: 2, gap: 0.2, tsize: 16, dsize: 14 });
  callout(s, 'Claude non genera filmati realistici: anima testi, grafici e immagini.', { x: M, y: y4 + 2.1, w: CW, h: 0.8, size: 17, fill: C.accent2, color: C.accent4 });

  s = slide('Scrittura, marketing, studio e ricerca', sec, 'Capitoli 32 e 33. Per scrivere con la tua voce dai esempi, fatti veri e opinioni tue; chiedi bozze e rivedile. Nel marketing: niente recensioni false, dichiarazioni verificabili. Nello studio: usa Claude per capire, non per farti fare i compiti (caso: il tutor che non dà la soluzione). Claude Science è l\'ambiente dedicato alla ricerca scientifica.');
  const hw2 = (CW - 0.4) / 2;
  [['Scrittura e marketing', ['La tua voce: dai esempi, fatti veri e opinioni tue', 'Chiedi bozze e rivedile sempre', 'Post, newsletter, schede prodotto, comunicati', 'Niente recensioni o testimonianze inventate']],
   ['Studio, formazione e ricerca', ['Usa Claude per capire, non per farti fare i compiti', 'Spiegazioni a livelli, quiz, schemi, flashcard', 'Verifica sempre fonti e citazioni', 'Claude Science per la ricerca scientifica']]].forEach(([t, items], i) => {
    const x = M + i * (hw2 + 0.4);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 1.6, w: hw2, h: 3.5, rectRadius: 0.12, fill: { color: i ? C.accent3 : C.accent2 }, line: { color: i ? 'D3DEE3' : C.accent5, width: 1 }, objectName: t });
    text(s, t, { x: x + 0.3, y: 1.8, w: hw2 - 0.6, h: 0.5, fontSize: 21, bold: true, color: C.accent1 });
    bullets(s, items, { x: x + 0.3, y: 2.45, w: hw2 - 0.6, h: 2.55, fontSize: 16 });
  });
  code(s, 'Sei il mio tutor di matematica. Non darmi la soluzione: fammi una domanda alla volta\nper guidarmi, e dimmi se il mio ragionamento è corretto.', { x: M, y: 5.45, w: CW, h: 1.0, size: 15 });
  text(s, 'Il tutor che non dà la soluzione (capitolo 33.7)', { x: M, y: 6.5, w: CW, h: 0.3, fontSize: 13, color: C.text2 });

  s = slide('Produttività quotidiana, immagini e grafica', sec, 'Capitoli 34 e 35. Email, riunioni e agenda diventano più leggere con i connettori; le attività programmate automatizzano i lavori ricorrenti (caso: la mattina di un libero professionista; una giornata tipo con Claude). Claude legge foto, scansioni, grafici e appunti a mano, ma non genera fotografie: per la grafica usa Claude Design, SVG, Artifacts o un generatore dedicato. Con Claude 3D Builds (beta, piani Pro, Max e Ultra) progetta oggetti da stampare in 3D (capitolo 35.6).');
  cards(s, [
    { t: 'Email', d: 'Riepiloghi e risposte nel tuo tono' }, { t: 'Riunioni', d: 'Ordine del giorno, verbali, azioni' },
    { t: 'Agenda', d: 'Priorità e tempi liberi' }, { t: 'Automazioni', d: 'Attività programmate ricorrenti', dark: true },
  ], { x: M, y: 1.6, w: CW, h: 1.75, cols: 4 });
  label(s, 'Immagini: cosa legge e cosa crea', M, 3.7, 6);
  cards(s, [
    { t: 'Legge', d: 'Foto, scansioni, grafici, scontrini, appunti a mano', blue: true },
    { t: 'Crea grafica', d: 'Con Claude Design, SVG, Artifacts e diagrammi', blue: true },
    { t: 'Non genera foto', d: 'Per fotografie realistiche serve un generatore dedicato', blue: true },
  ], { x: M, y: 4.1, w: CW, h: 1.55, cols: 3 });
  code(s, 'Ogni lunedì alle 8: riassumi le email della settimana scorsa ancora senza risposta\ne proponimi le 5 priorità della settimana.', { x: M, y: 5.95, w: CW, h: 0.8, size: 14 });

  s = slide('Claude per professione', sec, 'Capitolo 36. In ogni professione Claude prepara e propone; la responsabilità resta al professionista. Rendi anonimi i dati di clienti e pazienti e verifica norme e numeri. Il capitolo ha esempi e prompt per ciascuna professione.');
  cards(s, [
    { t: 'Avvocati', d: 'Bozze, ricerche, sintesi di atti' }, { t: 'Commercialisti', d: 'Analisi, scadenzari, spiegazioni ai clienti' },
    { t: 'Sanità', d: 'Materiali per pazienti, aggiornamento' }, { t: 'Insegnanti', d: 'Lezioni, verifiche, materiali inclusivi' },
    { t: 'PMI e commercianti', d: 'Offerte, social, preventivi, magazzino' }, { t: 'Pubblica amministrazione', d: 'Atti chiari, comunicazioni ai cittadini' },
    { t: 'Creativi e giornalisti', d: 'Idee, revisione, verifiche' }, { t: 'Sviluppatori e IT', d: 'Codice, script, documentazione' },
  ], { x: M, y: 1.6, w: CW, h: 3.9, cols: 4, gap: 0.3 });
  callout(s, 'Claude prepara e propone. La responsabilità resta al professionista: anonimizza i dati e verifica norme e numeri.', { x: M, y: 5.85, w: CW, h: 0.9, size: 16 });
}

// =====================================================================
part('Parte VIII · Buone pratiche', 'PARTE VIII', 'Sicurezza, amministrazione e buone pratiche', ['37. Usare Claude in modo responsabile', '38. Amministrare Claude in team e in azienda', '39. Risoluzione dei problemi'],
  'Usare Claude bene significa anche usarlo in modo sicuro, corretto e organizzato.');
{
  const sec = 'Parte VIII · Buone pratiche';
  let s = slide('Usare Claude in modo responsabile', sec, 'Capitolo 37. Condividi solo i dati necessari: mai password o dati di pagamento. Verifica numeri, citazioni e consigli specialistici. Sul diritto d\'autore: rispetta le opere altrui e controlla le condizioni d\'uso. GDPR e AI Act valgono anche per chi usa Claude, soprattutto al lavoro.');
  cards(s, [
    { t: 'Privacy e dati sensibili', d: 'Condividi solo ciò che serve. Mai password, dati di pagamento o dati sanitari identificabili.' },
    { t: 'Verifica sempre', d: 'Numeri, citazioni, norme e consigli specialistici vanno controllati.' },
    { t: 'Diritto d\'autore', d: 'Rispetta le opere altrui; la responsabilità di ciò che pubblichi è tua.' },
    { t: 'Regole europee', d: 'GDPR e AI Act valgono anche per chi usa Claude, soprattutto al lavoro.', dark: true },
  ], { x: M, y: 1.6, w: CW, h: 5.15, cols: 2, gap: 0.35, num: true, tsize: 19, dsize: 15 });

  s = slide('Claude in team e in azienda', sec, 'Capitolo 38. Team per gruppi fino a 150 persone, Enterprise per esigenze di sicurezza e conformità avanzate. L\'amministratore controlla funzioni, connettori, Skills, costi e impostazioni di Claude Code. Serve una policy interna scritta, con formazione per le persone.');
  cards(s, [
    { t: 'Team o Enterprise', d: 'Team fino a 150 persone; Enterprise per sicurezza e conformità avanzate.' },
    { t: 'Primi passi', d: 'SSO, utenti, ruoli e funzioni attive.' },
    { t: 'Connettori e Skills', d: 'Quali servizi collegare e quali Skills condividere.' },
    { t: 'Claude Code', d: 'Impostazioni gestite e permessi per tutto il team.' },
    { t: 'Costi', d: 'Limiti di spesa e controllo dei consumi.' },
    { t: 'Policy e formazione', d: 'Regole scritte e persone formate.', dark: true },
  ], { x: M, y: 1.6, w: CW, h: 5.15, cols: 3, gap: 0.3, num: true });

  s = slide('Risoluzione dei problemi', sec, 'Capitolo 39. Se Claude rifiuta una richiesta legittima, spiega contesto e scopo. Le FAQ del manuale rispondono a: addestramento sulle conversazioni (dipende da impostazioni e piano), connessione a internet, uso commerciale dei contenuti, quale piano scegliere.');
  table(s, [
    ['Problema', 'Cosa fare'],
    ['Ho raggiunto il limite', 'Aspetta il ripristino, usa un modello più leggero, apri nuove chat'],
    ['La risposta è generica', 'Aggiungi contesto, obiettivo, esempi e formato'],
    ['Ha inventato un\'informazione', 'Chiedi la fonte, attiva la ricerca web, verifica'],
    ['La chat è lenta o confusa', 'Nuova chat con un riassunto, oppure un Progetto'],
    ['Una funzione non compare', 'Controlla piano, aggiornamento dell\'app, amministratore'],
    ['Claude rifiuta una richiesta legittima', 'Spiega il contesto e lo scopo'],
    ['Claude Code non si avvia', 'claude --version e /doctor'],
  ], { x: M, y: 1.6, w: CW, colW: [4.4, CW - 4.4], size: 15, rowH: 0.6 });
}

// =====================================================================
pres.addSection({ title: 'Chiusura' });
{
  const sec = 'Chiusura';
  let s = slide('Scheda rapida: quale strumento usare', sec, 'Appendice F, la scheda rapida da stampare. Quale modello: Haiku per le cose rapide, Sonnet per l\'uso quotidiano, Opus per i lavori impegnativi, Fable per i problemi più difficili.');
  const L = [['Una risposta, un\'idea', 'La chat'], ['Lavorare a lungo su un tema', 'Un Progetto'], ['Un\'app, un quiz, un grafico', 'Un Artifact'], ['Un documento da condividere', 'Claude Docs'], ['Una presentazione', 'Claude Slides'], ['Grafica e interfacce', 'Claude Design'], ['Una dashboard dai dati', 'Claude Data']];
  const R = [['Un\'animazione', 'Motion o Remotion'], ['Informazioni aggiornate', 'Ricerca web / approfondita'], ['Email, calendario, documenti', 'Connettori'], ['Un lavoro ogni settimana', 'Attività programmata'], ['Codice e progetti software', 'Claude Code'], ['Claude nel mio software', 'API o Agent SDK'], ['Quale modello?', 'Haiku · Sonnet · Opus · Fable']];
  const hw = (CW - 0.4) / 2;
  table(s, [['Voglio...', 'Uso'], ...L], { x: M, y: 1.6, w: hw, colW: [3.2, hw - 3.2], size: 14, rowH: 0.6, boldFirst: false });
  table(s, [['Voglio...', 'Uso'], ...R], { x: M + hw + 0.4, y: 1.6, w: hw, colW: [3.2, hw - 3.2], size: 14, rowH: 0.6, boldFirst: false });

  s = slide('Le regole d\'oro', sec, 'Appendice F. Cinque regole che riassumono tutto il manuale.');
  cards(s, [
    { t: 'Delega, ma controlla' }, { t: 'Dai contesto, non dati sensibili' }, { t: 'Verifica numeri, citazioni e consigli specialistici' },
    { t: 'Agli agenti, solo i permessi necessari' }, { t: 'La responsabilità finale è sempre tua', dark: true },
  ], { x: M, y: 1.6, w: CW, h: 2.6, cols: 5, num: true, tsize: 17 });
  label(s, 'Nel manuale trovi anche', M, 4.6, 6);
  cards(s, [
    { t: 'Glossario', d: '47 voci, dalla A alla Z', blue: true }, { t: 'Scorciatoie', d: 'e comandi rapidi', blue: true },
    { t: 'Risorse ufficiali', d: 'dove verificare', blue: true }, { t: 'Novità 2026', d: 'cronologia e versioni', blue: true },
  ], { x: M, y: 5.0, w: CW, h: 1.75, cols: 4 });

  // closing
  const c = pres.addSlide({ masterName: 'PARTE', sectionTitle: sec });
  rings(c, 11.6, 1.2, [1.3, 2.3, 3.3, 4.3]);
  c.addText('BUON LAVORO CON CLAUDE', { placeholder: 'label' });
  c.addText('Il manuale completo ti aspetta', { placeholder: 'title' });
  c.addText([
    { text: 'Manuale completo di Claude, versione {{VERSIONE}} · {{MESE}}', options: { breakLine: true } },
    { text: '{{PAGINE}} pagine · {{CAPITOLI}} capitoli · prompt pronti per ogni campo', options: { breakLine: true } },
    { text: 'Leggilo online: {{SITO}}', options: { breakLine: true, bold: true } },
    { text: 'Autore: Manuel De Chiara', options: { breakLine: true, bold: true } },
    { text: 'Licenza CC BY-NC-SA 4.0 · creativecommons.org/licenses/by-nc-sa/4.0/deed.it', options: { breakLine: true } },
    { text: 'Guida non ufficiale, non affiliata ad Anthropic. Claude è un marchio di Anthropic, PBC.' },
  ], { isTextBox: true, x: M + 0.1, y: 4.3, w: 11, h: 2.4, fontSize: 16, color: C.background1, margin: 0, valign: 'top', paraSpaceAfter: 6 });
  c.addNotes('Chiusura. Ricorda le fonti ufficiali dell\'Appendice C per verificare le novità: Claude cambia in fretta.');
}

(async () => {
  if (ALL_SLIDES.length !== NOTES.length) throw new Error(`slide ${ALL_SLIDES.length} ma note ${NOTES.length}`);
  ALL_SLIDES.forEach((sl, i) => sl._addNotesOrig(NOTES[i]));
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log('scritto', OUT);
})();
