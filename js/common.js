// Shared helpers for every view.

// ---- Language ----
const LANGS = ['en', 'ru', 'uz'];
let LANG = 'en';
try { const q = new URLSearchParams(location.search).get('lang'), l = q || localStorage.getItem('ct_lang'); if (LANGS.includes(l)) LANG = l; } catch (e) {}

// Data files keep every text in all languages: {"ru": "...", "en": "...", "uz": "..."}.
// localize() replaces every such group with the text in the current language (English if a translation is missing).
function localize(x) {
  if (Array.isArray(x)) return x.map(localize);
  if (x && typeof x === 'object') {
    const k = Object.keys(x);
    if ('ru' in x && 'en' in x) return x[LANG] ?? x.en;
    const o = {};
    for (const key of k) o[key] = localize(x[key]);
    return o;
  }
  return x;
}

// Loads data/<name>.json once and returns it in the current language.
const RAW = {};
async function loadData(name) {
  if (!RAW[name]) RAW[name] = fetch('data/' + name + '.json', {cache: 'no-cache'}).then(r => {
    if (!r.ok) throw new Error('Cannot load data/' + name + '.json');
    return r.json();
  }).catch(e => { delete RAW[name]; throw e; });
  return localize(await RAW[name]);
}

// ---- Dog's weight ----
// The weight fields do not accept a number above the maximum (it becomes 100) or, once the reader leaves the field, below the minimum (it is cleared,
// not raised, because a wrong weight would change the poison dose). Returns the weight to save and whether to show the message.
const KG_MIN = 0.5, KG_MAX = 100;
function limitKg(el, leaving) {
  const v = parseFloat(el.value); let bad = false;
  if (v > KG_MAX) { el.value = KG_MAX; bad = true; }
  else if (v < 0 || (leaving && (v < KG_MIN || el.validity.badInput))) { el.value = ''; bad = true; }
  return {kg: parseFloat(el.value) >= KG_MIN ? el.value : '', bad};
}

const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const byId = (arr, id) => arr.find(x => x.id === id) || arr[0];

function showLoadError(el, e) {
  el.innerHTML = '<div class="wrap pad"><div class="card"><p class="err">' + esc(e.message) +
    '</p><p class="small">If you opened this file directly from your computer, it will not work: open the GitHub Pages link instead.</p></div></div>';
}

// ---- Results shared with "For the vet" (kept only on this device) ----
const HIST_KEY = 'ct_hist', PROF_KEY = 'ct_prof';
function readStore(k) { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } }
function writeStore(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
const loadHist = () => readStore(HIST_KEY);
function saveResult(kind, rec) { const h = loadHist(); h[kind] = Object.assign({date: new Date().toISOString()}, rec); writeStore(HIST_KEY, h); }
function clearHist() { try { localStorage.removeItem(HIST_KEY); } catch (e) {} }

const SAVED_TXT = {
  ru: {saved: 'Результат добавлен в сводку для врача.', open: 'Открыть сводку'},
  en: {saved: 'Added to the summary for the vet.', open: 'Open the summary'},
  uz: {saved: "Natija veterinar uchun xulosaga qo‘shildi.", open: "Xulosani ochish"}};
const savedNote = () => `<p class="saved">${SAVED_TXT[LANG].saved} <a href="#vet">${SAVED_TXT[LANG].open}</a></p>`;

// Every view registers itself here: VIEWS.name = {title(), show(el), click(el, action), input(el), change(el)}
const VIEWS = {};
