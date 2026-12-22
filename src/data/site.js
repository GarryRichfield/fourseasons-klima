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
  phone: '+36 20 504 4161',
  phoneHref: '+36205044161',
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
  install: 110000,        // alapdíj: teljes szerelés + 3 m csővezeték
  includedPipe: 3,        // ennyi méter cső van benne az alapdíjban
  maxPipe: 15,            // a csúszka eddig megy
  extraPipePerM: 10000,   // minden további méter cső
  concrete: 10000,        // betonszerkezet pótdíja
  dekorPerM: 1400,        // dekorcsatorna, méterenként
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
// A sorrend nem számít: az oldal ár szerint rendezi a listát.
export const units = [
  { id: 'syen-charm32',   name: 'Syen Charm 3,2 kW',         cool: 3.2, heat: 3.4, en: 'A++ / A+',    price: 215913 },
  { id: 'midea-xs26',     name: 'Midea Xtreme Save 2,6 kW',  cool: 2.6, heat: 2.8, en: 'A++ / A+',    price: 218150 },
  { id: 'tcl-elite35',    name: 'TCL Elite 3,5 kW',          cool: 3.5, heat: 3.8, en: 'A++ / A+',    price: 220000 },
  { id: 'midea-xs35',     name: 'Midea Xtreme Save 3,5 kW',  cool: 3.5, heat: 3.8, en: 'A++ / A+',    price: 228150 },
  { id: 'polar-opt35',    name: 'Polar Optimum 3,5 kW',      cool: 3.5, heat: 3.8, en: 'A++ / A+',    price: 242000 },
  { id: 'gree-cp27',      name: 'Gree Comfort Pro 2,7 kW',   cool: 2.7, heat: 3.0, en: 'A++ / A+',    price: 249800 },
  { id: 'gree-cp35',      name: 'Gree Comfort Pro 3,5 kW',   cool: 3.5, heat: 3.8, en: 'A++ / A+',    price: 262900 },
  { id: 'sinclair-sky32', name: 'Sinclair SKY-3 3,2 kW',     cool: 3.2, heat: 3.8, en: 'A++ / A+',    price: 273304 },
  { id: 'midea-aep35',    name: 'Midea All Easy Pro 3,5 kW', cool: 3.5, heat: 3.8, en: 'A+++ / A+++', price: 276000 },
  { id: 'tcl-elite5',     name: 'TCL Elite 5 kW',            cool: 5.0, heat: 5.4, en: 'A++ / A+',    price: 292100 },
  { id: 'gree-cosmo35',   name: 'Gree Cosmo 3,5 kW',         cool: 3.5, heat: 3.8, en: 'A++ / A+',    price: 335661 },
  { id: 'midea-xs53',     name: 'Midea Xtreme Save 5,3 kW',  cool: 5.3, heat: 5.6, en: 'A++ / A+',    price: 358150 },
  { id: 'gree-cp53',      name: 'Gree Comfort Pro 5,3 kW',   cool: 5.3, heat: 5.6, en: 'A++ / A+',    price: 379800 },
];

// --- Szerviz árlista ---
export const service = {
  cleaning: 20000,        // klímatisztítás
  removal: 25000,         // klíma leszerelése
  repairCallout: 15000,   // hibajavítás: kiszállás
  repairPerHour: 10000,   // hibajavítás: megkezdett óránként
};
