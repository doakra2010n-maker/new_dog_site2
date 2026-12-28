// Shared helpers for every page.
// Language comes from the page address: ?lang=ru or ?lang=en (English by default).
const LANG = new URLSearchParams(location.search).get('lang') === 'ru' ? 'ru' : 'en';
document.documentElement.lang = LANG;

// Light/dark theme chosen with the ☀️/🌙 button in the header (saved on this device). No choice = follow the phone.
function applyTheme(t) { if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t; else delete document.documentElement.dataset.theme; }
try { applyTheme(localStorage.getItem('ct_theme')); } catch (e) {}
window.addEventListener('message', e => { if (e.data && 'theme' in e.data) applyTheme(e.data.theme); });

// Data files keep both languages as {"ru": "...", "en": "..."}.
// localize() replaces every such pair with the text in the current language.
function localize(x) {
  if (Array.isArray(x)) return x.map(localize);
  if (x && typeof x === 'object') {
    const k = Object.keys(x);
    if (k.length === 2 && 'ru' in x && 'en' in x) return x[LANG];
    const o = {};
    for (const key of k) o[key] = localize(x[key]);
    return o;
  }
  return x;
}

async function loadData(name) {
  const r = await fetch('../data/' + name + '.json', {cache: 'no-cache'});
  if (!r.ok) throw new Error('Cannot load data/' + name + '.json');
  return localize(await r.json());
}

const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

function showLoadError(el, e) {
  el.innerHTML = '<p style="color:var(--text-danger)">' + esc(e.message) +
    '<br><small>If you opened this file directly from your computer, it will not work: open the GitHub Pages link instead.</small></p>';
}

// ---- Results shared with "For the vet" ----
// Each module saves its latest result here (only on this device). The vet summary reads them.
const HIST_KEY = 'ct_hist';
function loadHist() {
  try { return JSON.parse(localStorage.getItem(HIST_KEY)) || {}; } catch (e) { return {}; }
}
function saveResult(kind, rec) {
  const h = loadHist();
  h[kind] = Object.assign({date: new Date().toISOString()}, rec);
  try { localStorage.setItem(HIST_KEY, JSON.stringify(h)); } catch (e) {}
}
function clearHist() { try { localStorage.removeItem(HIST_KEY); } catch (e) {} }

// Ask the app shell to open Profile → For the vet.
function openVetSummary() { try { parent.postMessage({go: 'vet'}, '*'); } catch (e) {} }
const SAVED_TXT = {
  ru: {saved: '✓ Сводка сохранена: Профиль → Для врача', open: 'Открыть'},
  en: {saved: '✓ Summary saved: Profile → For the vet', open: 'Open'}};
function savedNote() {
  const s = SAVED_TXT[LANG];
  return '<div class="saved" style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:12px;padding:10px 12px;border-radius:12px;border:1px solid var(--text-accent);color:var(--text-accent);font-size:13.5px;background:var(--surface-1)">' +
    '<span>' + s.saved + '</span><button data-a="openvet" style="font:inherit;font-weight:650;border:0;background:none;color:var(--text-accent);cursor:pointer;white-space:nowrap">' + s.open + ' →</button></div>';
}
document.addEventListener('click', e => { if (e.target.closest('[data-a="openvet"]')) openVetSummary(); });
