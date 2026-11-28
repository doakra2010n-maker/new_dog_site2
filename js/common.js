// Shared helpers for every page.
// Language comes from the page address: ?lang=ru or ?lang=en (English by default).
const LANG = new URLSearchParams(location.search).get('lang') === 'ru' ? 'ru' : 'en';
document.documentElement.lang = LANG;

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
