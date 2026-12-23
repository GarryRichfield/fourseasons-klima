// A kalkulátor számítása. Ugyanezt a fájlt használja az oldal építése
// (az alapállapot a kész HTML-be kerül) és a böngészőben futó kalkulátor,
// így a kettő nem térhet el egymástól.

const NB = '\u00a0';

/** 215913 -> "215 913 Ft" (nem törő szóközökkel) */
export const ft = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, NB) + NB + 'Ft';
/** 3.2 -> "3,2 kW" (mindig egy tizedessel) */
export const kw = (n) => n.toFixed(1).replace('.', ',') + NB + 'kW';
/** 3.5 -> "3,5 kW", 5 -> "5 kW" */
export const kwc = (n) => String(n).replace('.', ',') + NB + 'kW';
/** 350000 -> "350" */
export const ezer = (n) => String(n / 1000);

export const USE_LABEL = { cool: 'Hűtés', heat: 'Fűtés', both: 'Hűtés és fűtés' };

export const DEFAULT = {
  area: 25, use: 'cool', unitId: null, pipe: 3, concrete: false, dekor: false, dekorLen: 3,
  dripTray: false, alpine: false,
  band: 'all', allSizes: false,
  own: false, ownLarge: false, // saját klíma: csak a szerelés kell; 5 kW-os-e a gép
};

/** Mekkora készülék való ekkora helyiséghez (kW-osztály). */
export function recoFor(area, sizing) {
  for (const s of sizing) {
    if (s.below != null && area < s.below) return s.kw;
    if (s.upTo != null && area <= s.upTo) return s.kw;
  }
  return sizing[sizing.length - 1].kw;
}

/** Melyik kW-osztályba esik egy készülék a hűtőteljesítménye alapján. */
export const classOf = (cool) => (cool < 3 ? 2.5 : (cool < 4.5 ? 3.5 : 5));

/** Ennyivel több a telepítés az alapdíjnál, a készülék osztálya szerint. */
export const sizeFee = (cls, pricing) => (cls >= 5 ? pricing.installLarge : 0);

/** Mi van benne a telepítési alapdíjban. */
export const included = (pricing) => [pricing.includedPipe + NB + 'm csővezeték', ...pricing.includes];

/** A készülékek telepített ár szerint növekvő sorban, osztállyal. */
export function prepared(units, pricing) {
  return units
    .map((u) => { const cls = classOf(u.cool); return { ...u, cls, total: u.price + pricing.install + sizeFee(cls, pricing) }; })
    .sort((a, b) => a.total - b.total);
}

export function bandOf(total, limits) {
  return total < limits[0] ? 'low' : (total < limits[1] ? 'mid' : 'high');
}

export function bandLabels(limits) {
  return {
    all: 'Mind',
    low: ezer(limits[0]) + ' ezer Ft alatt',
    mid: ezer(limits[0]) + '–' + ezer(limits[1]) + ' ezer Ft',
    high: ezer(limits[1]) + ' ezer Ft felett',
  };
}

/** Az energiaosztály olvasható formában: "A++ hűtés, A+ fűtés". */
export function energy(en) {
  const p = en.split(' / ');
  return p.length === 2 ? p[0] + ' hűtés, ' + p[1] + ' fűtés' : en + ' energiaosztály';
}

/**
 * Egy állapotból (helyiség, készülék, helyszín) kiszámolja, mi látszik a listában,
 * melyik készülék van kiválasztva, és mi áll az árajánlat-lapon.
 */
export function calc(state, { units, pricing, sizing }) {
  const s = { ...DEFAULT, ...state };
  const all = prepared(units, pricing);
  const reco = recoFor(s.area, sizing);
  const fitting = all.filter((u) => u.cls === reco);
  const sized = s.allSizes ? all : fitting;
  const L = pricing.bandLimits;
  const counts = { all: sized.length, low: 0, mid: 0, high: 0 };
  sized.forEach((u) => { counts[bandOf(u.total, L)] += 1; });
  const band = counts[s.band] ? s.band : 'all';
  const visible = band === 'all' ? sized : sized.filter((u) => bandOf(u.total, L) === band);

  let sel = all.find((u) => u.id === s.unitId);
  if (!sel || visible.indexOf(sel) < 0) sel = visible[0] || fitting[0] || all[0];

  const extraM = Math.max(0, s.pipe - pricing.includedPipe);
  // Saját klímánál a készülék nem tétel, és a gép mérete az, amit a megrendelő megadott.
  const bigFee = sizeFee(s.own ? (s.ownLarge ? 5 : 3.5) : sel.cls, pricing);
  const lines = [];
  if (!s.own) lines.push({ label: sel.name, sub: 'készülék – hűtés ' + kw(sel.cool) + ', fűtés ' + kw(sel.heat), amount: sel.price });
  lines.push({ label: s.own ? 'Saját klíma felszerelése' : 'Telepítés', sub: included(pricing).join(', '), amount: pricing.install });
  if (bigFee) lines.push({ label: '5' + NB + 'kW-os készülék felára', sub: 'a telepítési alapdíjon felül', amount: bigFee });
  if (extraM) lines.push({ label: 'További csővezeték', sub: extraM + ' m × ' + ft(pricing.extraPipePerM), amount: extraM * pricing.extraPipePerM });
  if (s.concrete) lines.push({ label: 'Betonszerkezet', sub: 'keményebb fúrás', amount: pricing.concrete });
  if (s.dekor) lines.push({ label: 'Dekorcsatorna', sub: s.dekorLen + ' m × ' + ft(pricing.dekorPerM), amount: s.dekorLen * pricing.dekorPerM });
  if (s.dripTray) lines.push({ label: 'Cseppvíztálca kiépítése', sub: 'téli kondenzációs víz elvezetése', amount: pricing.dripTray });
  if (s.alpine) lines.push({ label: 'Ipari alpinista felár', sub: 'munkavégzés megközelíthetetlen helyen', amount: pricing.alpine });
  const total = lines.reduce((sum, l) => sum + l.amount, 0);

  const fitNote = s.own || sel.cls === reco ? ''
    : (sel.cls < reco
      ? 'Ez a készülék kisebb, mint ami ehhez a helyiséghez kell.'
      : 'Ez a készülék nagyobb a szükségesnél: működik, de általában drágább.');

  const rowNote = (u) => (u.cls === reco ? '' : (u.cls < reco ? ' – kicsi ehhez a helyiséghez' : ' – nagyobb a szükségesnél'));
  const n = visible.length;

  return {
    state: s, all, reco, counts, band, sel, lines, total, fitNote, extraM, rowNote,
    power: s.own ? (s.ownLarge ? kwc(5) : kwc(3.5) + '-ig') : kwc(reco),
    visibleIds: visible.map((u) => u.id),
    listInfo: n + (s.allSizes ? ' készülék, a legolcsóbbal kezdve.' : ' készülék illik ehhez a helyiséghez, a legolcsóbbal kezdve.'),
    pipeNote: extraM
      ? pricing.includedPipe + ' m benne van az alapdíjban, a további ' + extraM + ' m ' + ft(extraM * pricing.extraPipePerM) + '.'
      : pricing.includedPipe + ' m benne van az alapdíjban.',
    fromTotal: all[0].total,
  };
}

/** Az ajánlat szöveges összefoglalója az e-mailhez. */
export function summary(v) {
  const s = v.state;
  const rows = v.lines.map((l) => '- ' + l.label + ' (' + l.sub + '): ' + ft(l.amount));
  const room = 'Helyiség: ' + s.area + ' m², használat: ' + USE_LABEL[s.use].toLowerCase();
  return [
    ...(s.own ? ['CSAK SZERELÉS: a klíma már megvan, mérete ' + v.power, room] : [room + ', ajánlott teljesítmény: ' + kwc(v.reco)]),
    ...rows,
    'Összesen: ' + ft(v.total),
  ].join('\n').replace(/\u00a0/g, ' ');
}

/** Elfogadható-e telefonszámnak (8–13 számjegy). */
export const telOk = (t) => { const d = String(t).replace(/\D/g, ''); return d.length >= 8 && d.length <= 13; };
