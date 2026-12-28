// Zuzenketa-logika: funtzio puruak, nabigatzailerik gabe probatzeko modukoak.
// Irizpideak: EHUren 2026ko urriko gida orokorra, idazlana zuzentzeko errubrika,
// testu-generoen irizpideak eta 2027ko azterketa-eredua.

import { ATZIZKIAK } from './atzizkiak.js';

// 2027ko egitura.
export const SECTIONS = [
  { id: 's11', label: '1.1', name: 'Ulermena', max: 2 },
  { id: 's12', label: '1.2', name: 'Idazlana', max: 2 },
  { id: 's21', label: '2.1', name: 'Hizkuntza', max: 1.5 },
  { id: 's22', label: '2.2', name: 'Gizartea', max: 1.5 },
  { id: 's3', label: '3', name: 'Literatura', max: 3 },
];

/** Eredu bakoitzari 2.2 eta 3. ataletako A eta B aukerak esleitzen zaizkio.
 *  3. atalean, aukera bakoitzak irakurgai bat (3.1) eta gaitegiko galdera bat (3.2) ditu.
 *  tools/build-seo.py-n kopia bat dago: aldatzekotan, biak batera aldatu. */
export function picks(m, banks, noTst) {
  const i = parseInt(m.num, 10) - 1;
  const g = banks.gizartea, gt = banks.literatura.gaitegia, ir = banks.literatura.irakurgaiak;
  const p = (i % Math.floor(g.length / 2)) * 2;
  const lit = (di, dg) => ({ ir: ir[(i + di) % ir.length], gt: gt[(i + dg) % gt.length] });
  const s3 = [lit(0, 0), lit(2, 10)];
  // B aukeran, 3.2 galderak testu bat du abiapuntu, EHUren ereduan bezala (noTst: hori baino lehenagoko saiakerak)
  const ts = banks.literatura.testuak;
  if (ts && !noTst) s3[1].gt = ts[i % ts.length];
  return { s22: [g[p], g[p + 1]], s3 };
}

/** 2.1: aukera bakoitzak hiru ariketa ditu, 0,5 puntu bakoitza, EHUren ereduan bezala (A: 0, 1 eta 4; B: 2, 3 eta 5).
 *  Saiakera zaharrek (att.legacy) bi ariketa zituzten, 0,75 puntu bakoitza. tools/build-seo.py-n kopia bat dago. */
export const blocksOf = (ch, att) => (att?.v1 ? (att.v1.block == null ? [] : [att.v1.block]) : ch === 0 || ch === 1 ? [ch * 2, ch * 2 + 1, ...(att?.legacy ? [] : [4 + ch])] : []);
export const blockFactor = (att) => (att?.v1 ? 3 : att?.legacy ? 1.5 : 1);
/** 2026ko azaroko bertsioan amaitutakoek (att.v1) literaturako galdera bakarra zuten, 3 puntukoa. */
export const openMax = (id, att) => (att?.v1 && att.v1.lit === id ? 3 : OPEN[id].max);

/** 1.1: gidaren arabera, galdera-moten konbinazioa aldakorra da. Eredu-mota bakoitzak bi ariketa ditu (galderak, gaia, laburpena).
 *  Saiakera zaharrek hirurak zituzten. tools/build-seo.py-n kopia bat dago. */
export const COMBOS = { X: { q: 1, lab: 1 }, Y: { q: 1.5, gaia: 0.5 }, Z: { gaia: 0.5, lab: 1.5 }, W: { q: 1, lab: 1 } };
/** Ideien eskema duten ereduetan (m.a2.eskema), eskemak ordezkatzen du laburpena (Z) edo testa (W). */
export const COMBOS_ESK = { Z: { gaia: 0.5, esk: 1.5 }, W: { esk: 1, lab: 1 } };
export const parts11 = (m, att) => (att?.legacy ? { q: 1, gaia: 0.5, lab: 0.5 }
  : m.a2.eskema && !att?.noEsk ? COMBOS_ESK[m.mota] : COMBOS[m.mota]);

/** Galdera irekiak: erantzunaren gakoa, puntuak eta hitz-kopurua. */
export const OPEN = {
  s22: { label: '2.2', name: 'Gizartea', max: 1.5, words: [50, 80] },
  s31: { label: '3.1', name: 'Nahitaezko irakurgaia', max: 1, words: [50, 70] },
  s32: { label: '3.2', name: 'Gaitegia', max: 2, words: [100, 120] },
};
export function openQuestion(m, banks, ans, id) {
  const pk = picks(m, banks, ans.noTst);
  if (id === 's22') return pk.s22[ans.chs22] || null;
  const o = pk.s3[ans.chs3];
  return o ? (id === 's31' ? o.ir : o.gt) : null;
}

/** Galdera irekien autoebaluazioa: betetako gakoen proportzioa, 0,25eko urratsetan. */
export function keyScore(ticks, total, max) {
  if (!Array.isArray(ticks)) return null;
  const n = ticks.filter(Boolean).length;
  return Math.round((max * n / total) * 4) / 4;
}

/** Idazlanaren errubrika ofiziala: lau atal, bakoitza 0,5 puntu. Errenkada: [izena, 0,5, 0,25, 0]. */
export const RUBRIC = [
  { name: 'Egokitasuna', rows: [
    ['Zereginari erantzutea', 'Eskatutakoari bete-betean erantzun diot.', 'Hein batean bakarrik erantzun diot.', 'Ez diot eskatutakoari erantzun: idazlanak 0 puntu.'],
    ['Testu-generoaren konbentzioak', 'Konbentzio nagusiak bete ditut.', 'Batzuk bakarrik bete ditut.', 'Ez ditut konbentzio nagusiak bete.'],
    ['Komunikazio-asmoa eta erregistroa', 'Hartzaileari eta helburuari egokituta dago.', 'Pasarteren batean ez da egokia.', 'Pasarte batean baino gehiagotan ez da egokia.'],
  ] },
  { name: 'Edukia eta ideien garapena', rows: [
    ['Edukia eskatutakoari lotzea', 'Edukia ondo lotuta dago.', 'Pasarte batzuk ez daude lotuta.', 'Edukia ez dago lotuta.'],
    ['Ideia sendo eta aberatsak', 'Ideiak sendoak eta esanguratsuak dira, oro har.', 'Batzuk bai, beste batzuk ez.', 'Oro har, ahulak eta azalekoak dira.'],
    ['Ideien kopurua, argudioak eta adibideak', 'Ideia ugari, argudio landuekin eta adibideekin.', 'Zenbait ideia, baina batzuetan bakarrik garatuta.', 'Ideia nagusi bakarra, garatu gabe.'],
  ] },
  { name: 'Koherentzia eta kohesioa', rows: [
    ['Egitura eta paragrafoak', 'Egitura argia, eta paragrafoak ideiekin bat.', 'Tarteka nahasia da.', 'Oro har nahasia da.'],
    ['Ideien ordena eta lotura', 'Ordena logikoa du, kontraesanik gabe.', 'Jauziren bat edo kontraesanen bat dago.', 'Ideia-metaketa da, loturarik gabe.'],
    ['Errepikapenak', 'Ideiaren bat errepikatzekotan, sakontzeko da.', 'Ideiaren bat errepikatu dut, ezer gehitu gabe.', 'Ideiak bitan baino gehiagotan errepikatu ditut.'],
    ['Lokailuak eta erreferentzia-mekanismoak', 'Lokailu eta menderagailu aberatsak, ondo erabilita.', 'Batzuetan falta dira edo oker daude.', 'Falta dira edo gaizki erabilita daude.'],
  ] },
  { name: 'Baliabide linguistikoak', rows: [
    ['Terminologia, aberastasuna eta puntuazioa', 'B2 mailako lexikoa, morfosintaxi aberatsa eta puntuazio zuzena.', 'Egitura bakunak, kalkoak edo beharrezkoak ez diren maileguak tarteka.', 'Lexiko errepikakorra, amaitu gabeko esaldiak, puntuazio okerra.'],
  ] },
];
export const RUBRIC_ROWS = RUBRIC.reduce((n, b) => n + b.rows.length, 0);

/** Atal baten puntuak: errenkaden batezbestekoa, gertuen dagoen mailara (0, 0,25 edo 0,5) eramanda.
 *  Errubrikak ez du zehazten errenkadak nola batu; hau aplikazioaren hurbilpena da. */
export function rubricBlocks(vals) {
  let k = 0;
  return RUBRIC.map((b) => {
    const v = b.rows.map(() => vals[k++]);
    return v.some((x) => x == null) ? null : Math.round((v.reduce((a, x) => a + x, 0) / v.length) * 4) / 4;
  });
}

export const CONNECTORS = ['hala ere', 'gainera', 'beraz', 'izan ere', 'ordea', 'aldiz', 'bestalde', 'alde batetik',
  'beste alde batetik', 'azken batean', 'nahiz eta', 'horregatik', 'hots', 'esate baterako', 'adibidez', 'ondorioz',
  'laburbilduz', 'hortaz', 'horrez gain', 'baizik eta', 'azkenik', 'lehenik', 'bigarrenik', 'dena den'];

export const norm = (s) => String(s ?? '').normalize('NFC').toLowerCase()
  .replace(/[.,;:!?¡¿«»"“”'’()[\]…—–\-_/]/g, ' ').replace(/\s+/g, ' ').trim();

export const countWords = (t) => (String(t ?? '').trim().match(/\S+/g) || []).length;

export const round = (n) => Math.round(n * 100) / 100;
export const fmt = (n) => String(round(n)).replace('.', ',');

const stemOf = (w) => (w.length > 5 ? w.slice(0, w.length - 2) : w);

/** Sinonimoak eta definizioak: lema soila nahiz deklinatuta onartzen da. */
export function loose(answer, accepted) {
  const a = norm(answer), b = norm(accepted);
  if (!a || !b) return false;
  if (a === b) return true;
  // eratorriak ez dira forma deklinatuak: izu → izugarri, zentzu → zentzugabe, hasi → hasiera
  if (a.startsWith(b) && /^(garri|gabe|kontari|keria|tasun|tsu|tiar|zale)/.test(a.slice(b.length))) return false;
  if (/[aeiou]$/.test(b) && a.startsWith(b + 'era')) return false;
  return a.startsWith(stemOf(b)) && a.length <= b.length + 8;
}

/** Sinonimoak: testuko hitz bera (deklinatuta ere) ez da onartzen, erro bereko sinonimo zehatzagoa ez bada. */
export function synonym(answer, accepted, word) {
  if (!loose(answer, accepted)) return false;
  if (!loose(answer, word)) return true;
  return norm(answer) !== norm(word) && stemOf(norm(accepted)).length > stemOf(norm(word)).length;
}

/** Aditz-formak: forma osoa behar da (esaldi osoa idatzi badu ere, barruan bilatzen da). */
export function exact(answer, accepted) {
  const a = norm(answer), b = norm(accepted);
  return !!a && !!b && (a === b || (' ' + a + ' ').includes(' ' + b + ' '));
}

const firstSeg = (s) => norm(String(s).split('…')[0]);

// Akatsa: ikasleak zati bat edo testuinguru gehiago idatz dezake. Zuzenketa: forma osoa behar da.
function overlaps(expected, given, strict = false) {
  const a = firstSeg(expected), b = norm(given);
  if (!a || b.length < 2) return false;
  if (strict) return a === b || (' ' + b + ' ').includes(' ' + a + ' ') || a.endsWith(' ' + b);
  return a === b || a.includes(b) || b.includes(a);
}

/** A.3 akatsak: errenkada bakoitza (akatsa → zuzenketa) bikote batekin lotzen da, behin bakarrik. */
export function gradeAkatsak(block, rows) {
  const used = new Set();
  return rows.map((row) => {
    if (!norm(row.w) && !norm(row.r)) return { state: 'empty' };
    const idx = block.pairs.findIndex((p, i) => !used.has(i) && overlaps(p.wrong, row.w)
      && norm(row.r) !== norm(row.w) && p.right.some((r) => overlaps(r, row.r, true)));
    if (idx >= 0) { used.add(idx); return { state: 'ok', pair: idx }; }
    return { state: 'bad' };
  });
}

/** Asmatutako bi adibideak: atzizki berarekin, testuko hitzaz bestelakoak eta elkarren desberdinak. */
export function gradeAdibideak(block, row) {
  const s = norm(row.suf), suf = '-' + s.replace(/^-/, ''), w = norm(row.word);
  const opt = block.options.find((o) => norm(o.suffix) === s);
  const known = [...(ATZIZKIAK[suf] || []), ...(opt ? opt.words : [])];
  const same = (a, b) => !!a && !!b && (a === b || known.some((k) => loose(a, k) && loose(b, k)));
  const seen = [w];
  return [row.ex1, row.ex2].map((x) => {
    const e = norm(x);
    if (!e) return { state: 'empty' };
    let reason = null;
    if (seen.some((y) => same(e, y))) return { state: 'bad', rep: true, reason: 'hitz bera errepikatuta' };
    seen.push(e);
    if (!s || !e.includes(s.replace(/^-/, ''))) reason = 'ez du atzizki hori';
    else if (!known.some((k) => loose(e, k))) reason = 'ez dago gure zerrendan; begiratu hiztegian';
    return reason ? { state: 'bad', reason } : { state: 'ok' };
  });
}

/** A.3 eratorpena: atzizkia zerrendan egon, hitza atzizki horren hitzetako bat izan (deklinatuta ere bai), ezer ez errepikatu. */
export function gradeEratorpena(block, rows, textNorm) {
  const used = new Set(), words = new Set();
  return rows.map((row) => {
    const w = norm(row.word), s = norm(row.suf);
    if (!w && !s) return { state: 'empty' };
    const opt = block.options.find((o) => norm(o.suffix) === s);
    const inText = w.length >= 4 && textNorm.includes(w.slice(0, Math.max(4, w.length - 2)));
    const has = !!s && w.includes(s);
    const hit = opt && opt.words.find((x) => loose(w, x));
    let reason = null;
    if (!opt) reason = 'Atzizki hori ez dago gure zerrendan.';
    else if (!has) reason = 'Hitzak ez du atzizki hori.';
    else if (!inText) reason = 'Hitza ez dago testuan.';
    else if (!hit) reason = 'Hitz hori ez dago gure zerrendan, atzizki horrekin.';
    else if (used.has(s)) reason = 'Atzizki bera bi aldiz.';
    else if (words.has(hit)) reason = 'Hitz bera bi aldiz.';
    if (reason) return { state: 'bad', reason };
    used.add(s);
    words.add(hit);
    return { state: 'ok' };
  });
}

/** Idazlanaren hitz-kopurua (2 puntutik kentzen dena). */
export const ESSAY = { min: 150, max: 170, tolerance: 180 };
export function wordPenalty(n) {
  if (n >= 150) return 0;
  if (n >= 130) return 0.5;
  if (n >= 110) return 1;
  return 1.5;
}

export const PENALTY_BANDS = [['150–170', 0], ['130–149', 0.5], ['110–129', 1], ['≤109', 1.5]];

/** Derrigorrezko elementu bat edo denak falta badira, guztira. */
export const CONV_PENALTY = 0.25;

/** Genero bakoitzaren derrigorrezko elementuak, heuristika sinpleekin. Ikasleak berak berresten du emaitzetan. */
export function conventions(genre, text) {
  const t = String(text ?? '');
  const lines = t.split('\n').map((l) => l.trim()).filter(Boolean);
  const first = lines[0] || '', last = lines[lines.length - 1] || '';
  const fw = countWords(first), lw = countWords(last);
  const g = norm(genre);
  // agurra: «Kaixo…» erakoak lerro-hasieran, edo tratamendu-hitz bat eta bukaeran koma edo bi puntu
  const greetRe = { test: (l) => /^(kaixo|aupa|epa|egun on|arratsalde on|gabon)(?!\p{L})/iu.test(l)
    || (/[,:]$/.test(l) && /(^|[\s-])(estimatu|agurgarri|jaun|andre|maite|lagun|hori:|horri:)/i.test(l)) };
  const byeRe = /(agur bero|agur bat|adeitasunez|besarkada|muxu|musu|erantzunaren zain|ondo izan|ikusi arte|laster arte|gero arte|zain geratzen|eskerrik asko|mila esker|zure zain)/i;
  const title = { label: 'Izenburua', ok: lines.length > 1 && fw > 0 && fw <= 12 && !/[.:;,]$/.test(first), hint: 'Lehen lerroan, puntu gabe.' };
  const sign = { label: 'Sinadura', ok: lines.length > 2 && lw >= 1 && lw <= 4 && /^(\p{Lu}\.|\p{Lu}[^\s.!?…,;:]*)(\s+\p{Lu}[^\s!?…,;:]*)*$/u.test(last), hint: 'Azken lerroan, asmatutako izen batekin, adibidez «Maite Arregi».' };
  const greet = { label: 'Hasierako agurra', ok: lines.slice(0, 8).some((l) => greetRe.test(l) && !/^(nork|nori|gaia|igorlea|hartzailea)\s*:/i.test(l)), hint: 'Hartzaileari eta erregistroari egokitua.' };
  const bye = { label: 'Amaierako agurra', ok: lines.slice(-4).some((l) => byeRe.test(l)), hint: 'Adibidez «Adeitasunez» edo «Agur bero bat».' };
  if (g.includes('artikulu') || g.includes('azalpen') || g.includes('narrazio')) return [title, sign];
  if (g.includes('mezu')) {
    return [
      { label: 'Igorlea eta hartzailea', ok: /(^|\n)\s*(nork|igorlea)\s*:/i.test(t) && /(^|\n)\s*(nori|hartzailea)\s*:/i.test(t), hint: 'Adibidez «Nork: …» eta «Nori: …», lerro banatan.' },
      { label: 'Gai-lerroa', ok: /(^|\n)\s*gaia\s*:/i.test(t), hint: 'Adibidez «Gaia: Tailer baterako proposamena».' },
      greet, bye, sign,
    ];
  }
  if (g.includes('gutun')) {
    const date = /\b(19|20)\d{2}\b|urtarril|otsail|martxo|apiril|maiatz|ekain|uztail|abuztu|irail|urri|azaro|abendu/i;
    const gi = lines.findIndex((l) => greetRe.test(l) && /[:,]$/.test(l));
    const head = lines.slice(0, gi < 0 ? 8 : gi);
    return [
      { label: 'Goiburua: igorlea, data eta hartzailea', ok: head.length >= 3 && head.some((l) => date.test(l)), hint: 'Agurraren aurretik, lerro banatan: zure datuak (asmatuak), data eta nori idazten diozun.' },
      greet, bye, sign,
    ];
  }
  if (g.includes('dekalogo')) {
    const tips = lines.filter((l) => /^(\d+\s*[.)-]|[-•–*]\s)/.test(l)).length;
    return [title, { label: `Gutxienez 8 aholku (${tips})`, ok: tips >= 8, hint: 'Zenbakituta, lerro banatan: «1. …», «2. …».' }];
  }
  return [];
}

export function usedConnectors(text) {
  const t = ' ' + norm(text) + ' ';
  return CONNECTORS.map((c) => ({ c, used: t.includes(' ' + c + ' ') }));
}

/** Testutik hitzez hitz kopiatutako segida (6 hitz edo gehiago). */
export function copiedChunk(answer, sourceNorm, n = 6) {
  const toks = norm(answer).split(' ').filter(Boolean);
  for (let i = 0; i + n <= toks.length; i++) {
    const chunk = toks.slice(i, i + n).join(' ');
    if (sourceNorm.includes(chunk)) return chunk;
  }
  return null;
}

export function textNormOf(m) {
  return norm([m.text.title, ...m.text.paragraphs].join(' '));
}

/** A.3ko bloke baten zuzenketa: item bakoitzaren egoera eta puntuak (0,1 itemeko, gehienez 0,5). */
export function gradeA3(m, bi, ans, self = {}, att = null) {
  const block = m.a3[bi];
  const ov = self[bi] || {};
  let items;
  if (block.kind === 'akatsak') {
    items = gradeAkatsak(block, ans).map((r, i) => (r.state === 'bad' && ov[i] === true ? { state: 'ok', override: true } : r));
  } else if (block.kind === 'eratorpena') {
    items = gradeEratorpena(block, ans, textNormOf(m)).map((r, i) => (r.state === 'bad' && ov[i] === true ? { state: 'ok', override: true } : r));
    // hitza eta atzizkia 0,06; asmatutako adibide bakoitza 0,02
    if (!att?.noEx) items = items.map((r, i) => {
      const ex = gradeAdibideak(block, ans[i]).map((x, j) => (x.state === 'bad' && ov[`e${i}${j}`] === true ? { state: 'ok', override: true } : x));
      return { ...r, ex, pt: r.state === 'ok' ? 0.06 + 0.02 * ex.filter((x) => x.state === 'ok').length : 0 };
    });
  } else if (block.kind === 'berridazketak') {
    items = block.items.map((it, i) => {
      const a = ans[i] || '';
      if (!norm(a)) return { state: 'empty' };
      if (norm(a) === norm(it.sentence)) return { state: 'bad', reason: 'Jatorrizko esaldi bera da.' };
      if (ov[i] === true) return { state: 'ok', self: true };
      if (ov[i] === false) return { state: 'bad', self: true };
      return { state: 'todo' };
    });
  } else {
    const match = block.kind === 'aditzak' ? exact : loose;
    items = block.items.map((it, i) => {
      const a = ans[i] || '';
      if (!norm(a)) return { state: 'empty' };
      const ok = block.kind === 'sinonimoak' ? (acc) => synonym(a, acc, it.w) : (acc) => match(a, acc);
      if (it.accepted.some(ok)) return { state: 'ok' };
      // sinonimoaren ordez esanahia azaldu badu, ikasleak berak ebaluatzen du
      if (block.kind === 'sinonimoak' && !att?.noAzal && norm(a).split(/\s+/).length >= 3) {
        return ov[i] === true ? { state: 'ok', self: true, azal: true } : ov[i] === false ? { state: 'bad', self: true, azal: true } : { state: 'todo', azal: true };
      }
      if (ov[i] === true) return { state: 'ok', override: true };
      return { state: 'bad' };
    });
  }
  const ok = items.filter((x) => x.state === 'ok').length;
  const pending = items.filter((x) => x.state === 'todo').length;
  for (const x of items) if (x.pt === undefined) x.pt = x.state === 'ok' ? 0.1 : 0;
  const pts = block.kind === 'eratorpena' ? round(Math.min(0.5, items.reduce((n, x) => n + x.pt, 0))) : Math.min(5, ok) * 0.1;
  return { items, pts, pending };
}

/** 2026ko azaroko errubrikarekin egindako ebaluazioa (4 puntutik 2ra), edo null osatu gabe badago. */
function essayV1(att, words, convPen) {
  const r = att.self?.rub;
  if (!att.v1 || !att.ans.b1.opt || !words || !r) return null;
  if (r[0] === false) return 0;
  const rub = Array.from({ length: 7 }, (_, i) => r[i]);
  if (rub.some((x) => x == null)) return null;
  const yes = rub.slice(1).filter(Boolean).length;
  const lo = yes >= 6 ? 3 : yes >= 4 ? 2 : yes >= 2 ? 1 : 0, b = att.self.b1score;
  const wp = words >= 150 ? 0 : words >= 139 ? 0.5 : words >= 129 ? 1 : words >= 119 ? 1.5 : 2.5;
  return Math.max(0, (b >= lo && b <= lo + 1 ? b : lo + 0.5) - wp - convPen * 2) / 2;
}

/** 1.2 Idazlana: errubrika (4 × 0,5) ken hitz-kopurua eta derrigorrezko elementuak. */
export function gradeEssay(m, att) {
  const s = att.self || {};
  const text = att.ans.b1.text || '';
  const words = countWords(text);
  const genre = att.ans.b1.genre || m.b1.genre;
  const vals = Array.from({ length: RUBRIC_ROWS }, (_, i) => s.e12?.[i] ?? null);
  const blocks = rubricBlocks(vals);
  const wp = wordPenalty(words);
  const conv = conventions(genre, text);
  const convPen = conv.every((c) => c.ok) || s.conv === true ? 0 : CONV_PENALTY;
  const off = vals[0] === 0; // eskatutakoari erantzun ez: ariketa osoa 0
  // errubrika berria osatu arte, lehengo ebaluazioak balio du
  const old = !off && blocks.some((b) => b === null) ? essayV1(att, words, convPen) : null;
  const pending = words > 0 && !off && old === null && blocks.some((b) => b === null) ? 1 : 0;
  const base = blocks.reduce((a, b) => a + (b ?? 0), 0);
  const pts = old !== null ? old : !words || off || pending ? 0 : round(Math.max(0, base - wp - convPen));
  return { pts, pending, words, genre, vals, blocks, wp, conv, convPen, off, base, old: old !== null };
}

/** Nota osoa, 2027ko egituran. */
export function score(m, att, banks) {
  const s = att.self || {};
  const a = att.ans;
  const out = { parts: {}, pending: 0 };
  // 1.1: ereduaren konbinazioaren arabera
  {
    const P = parts11(m, att);
    let pts = 0, pend = 0;
    const add = (answer, v, f = 1) => { if (!norm(answer)) return; if (v == null) pend++; else pts += v * f; };
    const n = m.a1.questions.length;
    if (P.q && m.a1.type === 'test') pts += m.a1.questions.filter((q, i) => a.a1[i] === q.correct).length * (P.q / n);
    else if (P.q) m.a1.questions.forEach((q, i) => add(a.a1[i], s.a1?.[i], (P.q / n) * 2)); // autoebaluazioa: 0,5 = zuzena
    if (P.gaia) add(a.a2.gaia, s.gaia);
    if (P.esk) add(a.a2.esk, s.esk, P.esk);
    if (P.lab) add(a.a2.lab, s.lab, P.lab);
    out.parts.s11 = { pts, mode: P.q && m.a1.type === 'test' ? 'mixed' : 'self', pending: pend };
  }
  const essay = gradeEssay(m, att);
  out.parts.s12 = { pts: essay.pts, mode: 'self', pending: essay.pending, essay };
  // 2.1: aukeratutako hiru ariketak, 0,5 puntu bakoitza
  {
    let pts = 0, pend = 0;
    for (const bi of blocksOf(a.ch21, att)) { const r = gradeA3(m, bi, a.a3[bi], s.a3, att); pts += r.pts * blockFactor(att); pend += r.pending; }
    out.parts.s21 = { pts, mode: 'auto', pending: pend };
  }
  // 2.2, 3.1 eta 3.2: galdera irekiak, gakoen zerrendarekin
  const open = (id) => {
    const q = banks ? openQuestion(m, banks, a, id) : null;
    if (!q || !norm(a['t' + id])) return { pts: 0, pending: 0 };
    const v = keyScore(s['k' + id], q.gakoak.length, openMax(id, att));
    return { pts: v ?? 0, pending: v === null ? 1 : 0 };
  };
  out.parts.s22 = { ...open('s22'), mode: 'self' };
  const r1 = open('s31'), r2 = open('s32');
  out.parts.s3 = { pts: r1.pts + r2.pts, pending: r1.pending + r2.pending, mode: 'self' };
  for (const sec of SECTIONS) out.pending += out.parts[sec.id].pending;
  const ort = Math.max(0, (s.ort || 0) - 1) * 0.25;
  const gram = Math.min(1, (s.gram || 0) * 0.25);
  out.pen = Math.min(2, ort + gram);
  const sum = SECTIONS.reduce((acc, sec) => acc + out.parts[sec.id].pts, 0);
  out.total = round(Math.max(0, Math.min(10, sum - out.pen)));
  // ikasleak ezer berriz ebaluatu ez badu, lehen erakutsitako nota bera
  if (att.v1 && att.v1.total != null && att.v1.sig === JSON.stringify(s)) out.total = att.v1.total;
  return out;
}

export const emptyBlock = (b) => {
  if (b.kind === 'akatsak') return Array.from({ length: 5 }, () => ({ w: '', r: '' }));
  if (b.kind === 'eratorpena') return Array.from({ length: 5 }, () => ({ word: '', suf: '', ex1: '', ex2: '' }));
  return b.items.map(() => '');
};

export function emptyAnswers(m) {
  return {
    a1: {},
    a2: { gaia: '', lab: '', esk: '' },
    a3: m.a3.map(emptyBlock),
    b1: { text: '' },
    ch21: null, chs22: null, chs3: null, ts22: '', ts31: '', ts32: '',
  };
}

// 2026ko abendura arte idazlanak bi genero zituen aukeran: saiakera zaharren generoa berreskuratzeko
const OLD_GENRES = { X: ['Iritzi-artikulua', 'Mezu elektronikoa'], Y: ['Iritzi-artikulua', 'Mezu elektronikoa'], Z: ['Gutuna', 'Iritzi-artikulua'], W: ['Gutuna', 'Dekalogoa'] };
const OLD_EXC = { '06B': 'Hitzaldia', '11B': 'Dekalogoa' };

/** Saiakera zaharrak egitura berrira egokitu, erantzunik galdu gabe. */
export const ATT_VERSION = 6;
// egitura berria argitaratu zen unea: lehenago amaitutakoak azaroko bertsioan eginda daude
const NEW_STRUCTURE = Date.UTC(2026, 11, 28, 12, 19);
export function migrate(m, att) {
  const a = att.ans, s = att.self || (att.self = {});
  if (!SECTIONS.some((x) => x.id === att.section)) att.section = 's11';
  // erantzunak dituzten saiakera zaharrek lehengo 1.1 eta 2.1 banaketari eusten diote, ezer ez desagertzeko
  const filled = (v) => (v && typeof v === 'object' ? Object.values(v).some(filled) : !!norm(v));
  // 3. bertsioan ez zegoen ideien eskemarik: hasitakoek ez dute jasotzen
  if (att.v === 3 && !att.legacy && (att.finished || filled(a.a1) || filled(a.a2))) att.noEsk = true;
  if ((att.v || 1) < 3) {
    if (att.finished || filled(a.a1) || filled(a.a2) || filled(a.a3)) att.legacy = true;
  }
  // azaroko bertsioan amaitutakoak: ariketa bakarra 2.1 atalean eta galdera bakarra literaturan
  if (att.finished && !att.v1 && 'ts3' in a) {
    const lit = norm(a.ts3) ? (norm(a.ts31) ? 's31' : norm(a.ts32) ? 's32' : null) : null;
    if ((att.v || 1) < 2) att.v1 = { block: a.ch21 ?? null, lit: a.chs3 === 0 ? 's32' : a.chs3 === 1 ? 's31' : null };
    else if (att.legacy && att.finishedAt < NEW_STRUCTURE) {
      // egitura berrian jada ireki direnak: aukeratutako ariketa erantzunetatik ondorioztatzen da
      const pts = [0, 1].map((i) => (filled(a.a3[i]) ? gradeA3(m, i, a.a3[i], s.a3, { noEx: true, noAzal: true }).pts : -1));
      att.v1 = { block: a.ch21 === 0 && Math.max(...pts) >= 0 ? (pts[1] > pts[0] ? 1 : 0) : null, lit };
    }
  }
  const total = att.v1 && (att.v || 1) < 2 && att.result && !att.result.pending ? att.result.total : null;
  if ((att.v || 1) < 2) {
    if (norm(a.b1.text) && a.b1.opt) a.b1.genre = OLD_EXC[m.num + a.b1.opt] || OLD_GENRES[m.mota][a.b1.opt === 'B' ? 1 : 0];
    // lehengo A eta B ariketak orain A aukeraren barruan daude
    if (a.ch21 === 1) a.ch21 = 0;
    // lehen A gaitegia zen eta B irakurgaia: orain biak A aukeran daude
    if (a.chs3 === 0 || a.chs3 === 1) {
      const id = a.chs3 === 0 ? 's32' : 's31';
      a['t' + id] = a.ts3 || '';
      if (s.ks3) s['k' + id] = s.ks3;
      a.chs3 = 0;
    }
  }
  // 5. bertsiora arte ez zegoen adibiderik asmatu beharrik, ez azalpenik, ez testudun galderarik
  if ((att.v || 1) < 6) {
    if (att.finished) att.noAzal = true;
    if (att.finished || m.a3.some((b, i) => b.kind === 'eratorpena' && filled(a.a3[i]))) att.noEx = true;
    if (att.finished || norm(a.ts32)) a.noTst = true;
  }
  if (total != null) { att.v1.total = total; att.v1.sig = JSON.stringify(s); }
  att.v = ATT_VERSION;
  m.a3.forEach((b, i) => { if (!a.a3[i]) a.a3[i] = emptyBlock(b); });
  for (const k of ['ch21', 'chs22', 'chs3']) if (a[k] === undefined) a[k] = null;
  if (a.a2.esk === undefined) a.a2.esk = '';
  for (const k of ['ts22', 'ts31', 'ts32']) if (a[k] === undefined) a[k] = '';
  return att;
}
