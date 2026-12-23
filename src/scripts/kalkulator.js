// A főoldal működése a böngészőben: kalkulátor, árajánlat-lap, űrlapok.
// A számítás a szamitas.js-ben van; ez a fájl csak a képernyőt frissíti.
import { units, pricing, sizing, forms } from '../data/site.js';
import { calc, summary, DEFAULT, ft, kwc, USE_LABEL, telOk } from './szamitas.js';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const NB = '\u00a0';
const calm = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const root = $('#calc');
if (root) initCalc();
initForms();

function initCalc() {
  const data = { units, pricing, sizing };
  const state = { ...DEFAULT };

  const area = $('#terulet');
  const pipe = $('#cso');
  const dekorLen = $('#dekorhossz');
  const concrete = $('#beton');
  const dekor = $('#dekor');
  const dripTray = $('#csepptalca');
  const alpine = $('#alpinista');
  const allSizes = $('#tobbi-meret');
  const own = $('#sajat');
  const ownSizes = $$('input[name="sajat-meret"]');
  const useRadios = $$('input[name="hasznalat"]');
  const unitRadios = $$('input[name="keszulek"]');
  const chips = $$('.chip');
  const rows = new Map($$('#lista .sor').map((r) => [r.dataset.id, r]));
  const sheet = $('#ajanlat');
  const bar = $('#mobil-sav');
  const fill = (id) => $(`[data-toltes="${id}"]`);
  // Ha egy termékfotó nem töltődik be, a helye eltűnik; ha a látható sorok egyikében sincs fotó, a lista fejléce is igazodik.
  const photos = $$('#lista .sor-kep');
  const photoCheck = () => {
    const seen = photos.filter((p) => !p.closest('.sor').hidden);
    $('#lista').closest('.doboz').classList.toggle('kep-nelkul', seen.length === 0 || seen.every((p) => p.classList.contains('hibas')));
  };
  const pct = (input) => (((+input.value - +input.min) / (+input.max - +input.min)) * 100).toFixed(2) + '%';

  // A böngésző újratöltéskor megőrizheti a mezők állását: abból indulunk, ami a képernyőn van.
  function readControls() {
    state.area = +area.value;
    state.pipe = +pipe.value;
    state.dekorLen = +dekorLen.value;
    state.concrete = concrete.checked;
    state.dekor = dekor.checked;
    state.dripTray = dripTray.checked;
    state.alpine = alpine.checked;
    state.allSizes = allSizes.checked;
    state.own = own.checked;
    state.ownLarge = ownSizes.some((r) => r.checked && r.value === 'nagy');
    state.use = (useRadios.find((r) => r.checked) || {}).value || DEFAULT.use;
  }

  function lineEl(t) {
    const wrap = document.createElement('div');
    wrap.className = 'tetel';
    const row = document.createElement('div');
    row.className = 'tetel-sor';
    const name = document.createElement('span');
    name.className = 'tetel-nev';
    name.textContent = t.label;
    const dots = document.createElement('span');
    dots.className = 'pontok';
    dots.setAttribute('aria-hidden', 'true');
    const amount = document.createElement('span');
    amount.className = 'tetel-ar';
    amount.textContent = ft(t.amount);
    row.append(name, dots, amount);
    const sub = document.createElement('div');
    sub.className = 'tetel-al';
    sub.textContent = t.sub;
    wrap.append(row, sub);
    return wrap;
  }

  // Ha a lap magasabb az ablaknál, az alsó szélénél fogva ragad meg, hogy a végösszeg és a gomb látsszon.
  function fitSheet() {
    const top = Math.min(24, Math.round(window.innerHeight - sheet.offsetHeight - 24));
    sheet.style.setProperty('--lap-top', top + 'px');
  }

  function render() {
    const v = calc(state, data);
    root.dataset.use = state.use;

    // 1. Mekkora a helyiség?
    $('#terulet-ki').textContent = state.area + NB + 'm²';
    fill('terulet').style.width = pct(area);
    $('#reco-szoveg').textContent = kwc(v.reco) + '-os';
    $$('.osztaly').forEach((o) => o.classList.toggle('on', Number(o.dataset.kw) === v.reco));
    useRadios.forEach((r) => r.closest('.valaszt').classList.toggle('on', r.value === state.use));
    $('#futes-megj').hidden = state.use === 'cool';

    // 2. Melyik készülék legyen? Ha a klíma már megvan, a lista helyett csak a gép mérete a kérdés.
    own.closest('.sajat-sor').classList.toggle('on', state.own);
    $('#sajat-blokk').hidden = !state.own;
    $('#lista-blokk').hidden = state.own;
    ownSizes.forEach((r) => r.closest('.valaszt').classList.toggle('on', r.checked));
    chips.forEach((b) => {
      const id = b.dataset.band;
      b.disabled = !v.counts[id];
      b.setAttribute('aria-pressed', String(v.band === id));
    });
    const visible = new Set(v.visibleIds);
    v.all.forEach((u) => {
      const row = rows.get(u.id);
      const on = u.id === v.sel.id;
      row.hidden = !visible.has(u.id);
      row.classList.toggle('on', on);
      row.querySelector('input').checked = on;
      row.querySelector('.sor-megj').textContent = v.rowNote(u);
    });
    $('#lista-info').textContent = v.listInfo;
    photoCheck();

    // 3. Milyen a helyszín?
    $('#cso-ki').textContent = state.pipe + NB + 'm';
    fill('cso').style.width = pct(pipe);
    $('#cso-megj').textContent = v.pipeNote;
    $('#dekor-blokk').hidden = !state.dekor;
    $('#dekor-ki').textContent = state.dekorLen + NB + 'm';
    fill('dekorhossz').style.width = pct(dekorLen);

    // Az árajánlat-lap
    $('#a-helyiseg').textContent = state.area + NB + 'm²';
    $('#a-hasznalat').textContent = USE_LABEL[state.use];
    $('#a-telj').textContent = v.power;
    $('#tetelek').replaceChildren(...v.lines.map(lineEl));
    $('#vegosszeg').textContent = ft(v.total);
    $('#mobil-ar').textContent = ft(v.total);
    $('#illik').textContent = v.fitNote;
    $('#kalkulacio').value = summary(v);
    fitSheet();
  }

  const set = (patch) => { Object.assign(state, patch); render(); };

  area.addEventListener('input', () => set({ area: +area.value }));
  pipe.addEventListener('input', () => set({ pipe: +pipe.value }));
  dekorLen.addEventListener('input', () => set({ dekorLen: +dekorLen.value }));
  concrete.addEventListener('change', () => set({ concrete: concrete.checked }));
  dekor.addEventListener('change', () => set({ dekor: dekor.checked }));
  dripTray.addEventListener('change', () => set({ dripTray: dripTray.checked }));
  alpine.addEventListener('change', () => set({ alpine: alpine.checked }));
  allSizes.addEventListener('change', () => set({ allSizes: allSizes.checked }));
  own.addEventListener('change', () => set({ own: own.checked }));
  ownSizes.forEach((r) => r.addEventListener('change', () => { if (r.checked) set({ ownLarge: r.value === 'nagy' }); }));
  useRadios.forEach((r) => r.addEventListener('change', () => { if (r.checked) set({ use: r.value }); }));
  unitRadios.forEach((r) => r.addEventListener('change', () => { if (r.checked) set({ unitId: r.value }); }));
  chips.forEach((b) => b.addEventListener('click', () => set({ band: b.dataset.band })));

  $('#kelt').textContent = 'Kelt: ' + new Date().toLocaleDateString('hu-HU');

  photos.forEach((p) => {
    const img = p.querySelector('img');
    if (img.complete && img.naturalWidth === 0 && img.currentSrc) p.classList.add('hibas');
    img.addEventListener('error', () => { p.classList.add('hibas'); photoCheck(); });
  });

  window.addEventListener('resize', fitSheet);
  window.addEventListener('load', fitSheet);

  // Telefonon az alsó ársáv félreáll, amikor maga az árajánlat-lap látszik.
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      bar.classList.toggle('rejt', entries[entries.length - 1].isIntersecting);
    }, { threshold: 0.12 }).observe(sheet);
  }
  $('a', bar).addEventListener('click', (e) => {
    e.preventDefault();
    $('#megrendelo').scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'center' });
  });

  readControls();
  render();
}

function initForms() {
  const opened = Date.now();

  // Az ilyen hivatkozás (pl. "Időpontot kérek tisztításra") a kapcsolati űrlapon előre kiválasztja a témát.
  $$('a[data-tema]').forEach((a) => a.addEventListener('click', () => {
    const tema = $('#k-tema');
    if (tema) tema.value = a.dataset.tema;
  }));

  $$('form[data-urlap]').forEach((form) => {
    form.noValidate = true; // a saját, soron belüli hibaüzeneteink jelennek meg
    const kind = form.dataset.urlap;
    const nev = form.elements['Név'];
    const tel = form.elements['Telefon'];
    const hely = form.elements['Település'];
    const ok = form.elements['Hozzájárulás'];
    const button = $('button[type="submit"]', form);
    const label = button.textContent;
    let tried = false;

    const show = (name, on) => {
      const p = $(`[data-hiba="${name}"]`, form);
      if (p) p.textContent = on ? p.dataset.szoveg : '';
    };
    const mark = (input, bad) => {
      const box = input.closest('.mezo');
      if (box) box.classList.toggle('rossz', bad);
      if (bad) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
    };
    const check = () => {
      const bad = { nev: !nev.value.trim(), tel: !telOk(tel.value), hely: !hely.value.trim(), ok: !ok.checked };
      if (tried) {
        show('nev', bad.nev); show('tel', bad.tel); show('hely', bad.hely); show('ok', bad.ok);
        mark(nev, bad.nev); mark(tel, bad.tel); mark(hely, bad.hely);
      }
      return bad;
    };

    nev.addEventListener('input', check);
    tel.addEventListener('input', check);
    hely.addEventListener('input', check);
    ok.addEventListener('change', check);

    const done = () => {
      const box = $(`[data-kesz="${kind}"]`);
      box.replaceChildren($(`template[data-kesz-sablon="${kind}"]`).content.cloneNode(true));
      form.hidden = true;
    };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      tried = true;
      show('kuldes', false);
      const bad = check();
      if (bad.nev || bad.tel || bad.hely || bad.ok) {
        (bad.nev ? nev : bad.tel ? tel : bad.hely ? hely : ok).focus();
        return;
      }
      // Robotok ellen: a rejtett mezőt ember nem pipálja ki, és senki sem tölti ki az űrlapot két másodperc alatt.
      if (form.elements.botcheck.checked || Date.now() - opened < 2000) { done(); return; }

      const body = {};
      new FormData(form).forEach((value, key) => { if (key !== 'botcheck') body[key] = value; });
      button.disabled = true;
      button.textContent = 'Küldés…';
      try {
        const res = await fetch(forms.endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(body),
        });
        const json = await res.json().catch(() => ({}));
        if (!res.ok || !json.success) throw new Error('A küldés nem sikerült.');
        done();
      } catch (_) {
        show('kuldes', true);
        button.disabled = false;
        button.textContent = label;
      }
    });
  });
}
