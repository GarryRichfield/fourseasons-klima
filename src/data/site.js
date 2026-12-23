// =============================================================
// Four Seasons Klíma – központi adatfájl
//
// Itt lehet átírni az árakat, a készülékeket és a vállalkozás adatait.
// Egy ár átírása = egy szám átírása ebben a fájlban. Az oldal minden
// része (a lista, a kalkulátor, az árajánlat-lap, a szövegek) innen
// veszi az adatot, ezért máshol nem kell hozzányúlni semmihez.
// =============================================================

// --- A vállalkozás adatai (fejléc, kapcsolat, impresszum) ---
export const business = {
  name: 'Four Seasons Klíma',
  owner: 'Polyák Gergely',
  legalForm: 'egyéni vállalkozó',
  phone: '+36 30 239 1869',
  phoneHref: '+36302391869',
  email: 'fourseasons.gergely@gmail.com',
  address: '1119 Budapest, Andor utca 21/c',
  taxNumber: '46338352-1-51',
  registrationNumber: '46338352',
  serviceArea: 'Budapest és Pest megye',
  url: 'https://fourseasonsklima.hu',
};

// --- Az űrlapok kézbesítése (Web3Forms) ---
// Ez a kulcs nyilvános: csak azt mondja meg, melyik e-mail-címre menjenek az űrlapok.
export const forms = {
  endpoint: 'https://api.web3forms.com/submit',
  accessKey: 'da678219-a397-4532-9caa-601ae3165b72',
};

// --- Telepítési díjak (a kalkulátor ezekkel számol) ---
export const pricing = {
  install: 110000,        // telepítési alapdíj; ugyanennyi a vevő saját klímájának felszerelése is
  installLarge: 20000,    // 5 kW-os készüléknél ennyivel több a telepítés
  includedPipe: 3,        // ennyi méter cső van benne az alapdíjban
  // Mi van még benne az alapdíjban. Az árajánlat-lapon és a gyakori kérdéseknél jelenik meg.
  includes: ['kültéri tartókonzol', 'faláttörés', 'kondenzvíz kivezetése', 'elektromos bekötés dugvillára'],
  maxPipe: 15,            // a csúszka eddig megy
  extraPipePerM: 10000,   // minden további méter cső
  concrete: 10000,        // betonszerkezet pótdíja
  dekorPerM: 1400,        // dekorcsatorna, méterenként
  dripTray: 35000,        // cseppvíztálca kiépítése (téli kondenzációs víz elvezetése)
  alpine: 70000,          // ipari alpinista felár, megközelíthetetlen helyen való munkavégzésnél
  survey: 10000,          // helyszíni felmérés; megrendelés esetén levonva a telepítés árából
  bandLimits: [350000, 400000], // az árkeret-szűrő két határa, telepített árra
};

// --- Méretezés: mekkora helyiséghez mekkora készülék való ---
// "below": ennél kisebb helyiséghez; "upTo": legfeljebb ekkora helyiséghez; az utolsó sor minden nagyobbra áll.
export const sizing = [
  { kw: 2.5, below: 10, label: '10 m² alatt' },
  { kw: 3.5, upTo: 35, label: '10–35 m²' },
  { kw: 5, label: '35 m² felett' },
];

// --- Készülékek (saját bruttó eladási árak) ---
// Új készülék felvétele: másoljon le egy sort, és írja át az adatokat.
//   id:    egyedi rövid azonosító, ékezet és szóköz nélkül
//   name:  a készülék neve, ahogy a listában megjelenik
//   cool:  hűtőteljesítmény (kW)      heat: fűtőteljesítmény (kW)
//   en:    energiaosztály, "hűtés / fűtés" formában
//   price: a készülék ára forintban, telepítés nélkül
//   img:   a termékfotó címe (elhagyható; kép nélkül a sor egyszerűen fotó nélkül jelenik meg)
// A sorrend nem számít: az oldal ár szerint rendezi a listát.
//
// A fotók jelenleg a ceklima.hu webáruházból töltődnek be, ugyanonnan, ahonnan a régi oldalon.
// Saját (vagy a forgalmazótól kapott) képhez: tegye a fájlt a public/keszulekek mappába,
// és az "img" mezőbe írja be pl. ezt: '/keszulekek/syen-charm32.webp'
const KEP = 'https://www.ceklima.hu/';
export const units = [
  { id: 'syen-charm32',   name: 'Syen Charm 3,2 kW',         cool: 3.2, heat: 3.4, en: 'A++ / A+',    price: 215913,
    img: KEP + 'SYEN_CHARM_SOH12CH-E32DA1DI_SOH12CH-E32DA1DO_KLIMA_MONO_OLDALFALI_SZETT_32KW-i2655.webp' },
  { id: 'midea-xs26',     name: 'Midea Xtreme Save 2,6 kW',  cool: 2.6, heat: 2.8, en: 'A++ / A+',    price: 218150,
    img: KEP + 'MIDEA_XTREME_SAVE_MG2X-09-SP_MSAGAU-09HRFNX_MOX102-09HFN8_26_KW_MONO_OLDALFALI_KLIMA_SZETT-i3880.webp' },
  { id: 'tcl-elite35',    name: 'TCL Elite 3,5 kW',          cool: 3.5, heat: 3.8, en: 'A++ / A+',    price: 220000,
    img: KEP + 'TCL_ELITE_TAC-12CHSDXA73IFSH_TAC-12CHSDXA73IFSH_2_KLIMA_MONO_OLDALFALI_SZETT_CSEPPTALCA-i2180.webp' },
  { id: 'midea-xs35',     name: 'Midea Xtreme Save 3,5 kW',  cool: 3.5, heat: 3.8, en: 'A++ / A+',    price: 228150,
    img: KEP + 'MIDEA_XTREME_SAVE_MG2X-12-SP_MSAGBU-12HRFNX_MOX102-12HFN8_35_KW_KLIMA_MONO_OLDALFALI_SZETT-i1560.webp' },
  { id: 'polar-opt35',    name: 'Polar Optimum 3,5 kW',      cool: 3.5, heat: 3.8, en: 'A++ / A+',    price: 242000,
    img: KEP + 'POLAR_OPTIMUM_SIEH0035SDOB_SO1H0035SDOB_KLIMA_MONO_OLDAFALI_SZETT-i910.webp' },
  { id: 'gree-cp27',      name: 'Gree Comfort Pro 2,7 kW',   cool: 2.7, heat: 3.0, en: 'A++ / A+',    price: 249800,
    img: KEP + 'GREE_COMFORT_PRO_GWH09ACCXB-K6DNA1GI_GWH09ACCXB-K6DNA1GO_KLIMA_MONO_OLDALFALI_SZETT_27KW-i79377.webp' },
  { id: 'gree-cp35',      name: 'Gree Comfort Pro 3,5 kW',   cool: 3.5, heat: 3.8, en: 'A++ / A+',    price: 262900,
    img: KEP + 'GREE_COMFORT_PRO_GWH12ACCXD-K6DNA1DI_GWH12AWCXD-K6DNA1DO_KLIMA_MONO_OLDALFALI_SZETT_35KW-i79347.webp' },
  { id: 'sinclair-sky32', name: 'Sinclair SKY-3 3,2 kW',     cool: 3.2, heat: 3.8, en: 'A++ / A+',    price: 273304,
    img: KEP + 'SINCLAIR_SKY_3_12_SIM-12BS3I_-_SOM-12BS3O_MONO_OLFALI_SZETT_KOMPRESSZOR_ES_CSEPPTALCA_FUTES-i1910.webp' },
  { id: 'midea-aep35',    name: 'Midea All Easy Pro 3,5 kW', cool: 3.5, heat: 3.8, en: 'A+++ / A+++', price: 276000,
    img: KEP + 'MIDEA_ALL_EASY_PRO_MEX-12-SP_MSEPBU-12HRFN8_MOX330-12HFN8_35_KW_KLIMA_MONO_OLDALFALI_SZETT-i3780.webp' },
  // A TCL Elite 5 kW-nak nincs saját fotója: a 3,5 kW-os képét használja.
  { id: 'tcl-elite5',     name: 'TCL Elite 5 kW',            cool: 5.0, heat: 5.4, en: 'A++ / A+',    price: 292100,
    img: KEP + 'TCL_ELITE_TAC-12CHSDXA73IFSH_TAC-12CHSDXA73IFSH_2_KLIMA_MONO_OLDALFALI_SZETT_CSEPPTALCA-i2180.webp' },
  { id: 'gree-cosmo35',   name: 'Gree Cosmo 3,5 kW',         cool: 3.5, heat: 3.8, en: 'A++ / A+',    price: 335661,
    img: KEP + 'GREE_COSMO_GWH12AWCXD-K6DNA4DI_-_GWH12AWCXD-K6DNA1DO_KLIMA_MONO_OLDALFALI_SZETT_35KW-i335.webp' },
  { id: 'midea-xs53',     name: 'Midea Xtreme Save 5,3 kW',  cool: 5.3, heat: 5.6, en: 'A++ / A+',    price: 358150,
    img: KEP + 'MIDEA_XTREME_SAVE_MG2X-18-SP_MSAGCU-18HRFNX_MOX301-18HFN8_53_KW_MONO_OLDALFALI_KLIMA_SZETT-i1575.webp' },
  { id: 'gree-cp53',      name: 'Gree Comfort Pro 5,3 kW',   cool: 5.3, heat: 5.6, en: 'A++ / A+',    price: 379800,
    img: KEP + 'GREE_COMFORT_PRO_GWH18ACDXF-K6DNA1DI_GWH18ACDXF-K6DNA1DO_KLIMA_MONO_OLDALFALI_SZETT_53_KW-i79407.webp' },
];

// --- Szerviz árlista ---
export const service = {
  cleaning: 20000,        // klímatisztítás
  removal: 25000,         // klíma leszerelése
  repairCallout: 15000,   // hibajavítás: kiszállás
  repairPerHour: 10000,   // hibajavítás: megkezdett óránként
};
