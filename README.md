# Four Seasons Klíma – weboldal

A [fourseasonsklima.hu](https://fourseasonsklima.hu) forrása. Az oldalt az Astro építi statikus fájlokká, a Cloudflare szolgálja ki.

## Hol mit lehet átírni

| Mit | Hol |
|---|---|
| Árak, készülékek, a telepítési alapdíj tartalma, a vállalkozás adatai | `src/data/site.js` (egy ár átírása egy szám átírása) |
| A főoldal szövegei | `src/pages/index.astro` |
| A „Fűtés klímával” cikk | `src/md/futes-klimaval.md` |
| Az adatkezelési tájékoztató | `src/md/adatkezeles.md` |
| Színek, betűk, elrendezés | `src/styles/global.css` |
| A kalkulátor számítása | `src/scripts/szamitas.js` |

Új készülék felvételéhez elég egy új sor a `src/data/site.js` készüléklistájában: a lista, a kalkulátor és az árkeret-szűrő magától követi.

## Hogyan kerül ki egy módosítás

1. A módosítás külön ágra kerül. A Cloudflare ebből próbaváltozatot épít, amely külön címen megnézhető.
2. Amikor az ág a `main` ágba kerül, az élő oldal körülbelül fél percen belül frissül.

## Futtatás saját gépen

```
npm ci
npm run dev      # fejlesztői nézet
npm run build    # a kész oldal a dist mappába kerül
```

## Tudnivalók

- Az űrlapokat a Web3Forms kézbesíti e-mailben. A kulcs a `src/data/site.js` fájlban van; nyilvános, nem titok.
- A betűk (Sofia Sans és Sofia Sans Condensed, OFL licenc) a `src/fonts` mappából, saját tárhelyről töltődnek.
- A termékfotók a ceklima.hu webáruházból töltődnek be, ugyanonnan, ahonnan a régi oldalon; a címük a `src/data/site.js` fájlban van. Ha egy fotó nem érhető el, a helye eltűnik, a lista működik tovább. Saját képhez a fájlt a `public/keszulekek` mappába kell tenni, és az `img` mezőt átírni.
- Más külső webhelyről az oldal nem tölt be semmit, és maga nem használ sütiket.
- `wrangler.jsonc`: a Cloudflare beállítása. Annyit rögzít, hogy a kész oldal a `dist` mappa.
- `package-lock.json`: rögzíti a felhasznált csomagok pontos verzióját, hogy minden építés ugyanazt adja.
- Az oldaltérkép (`/sitemap.xml`) a `src/pages/sitemap.xml.js` fájlból készül; új oldal felvételekor oda is be kell írni.
