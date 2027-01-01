// Header, footer, language and theme switches, and moving between views.
// Every view has its own address (#symptoms, #food, #checkup, #profile, #vet, #clinics, #about), so links and the Back button work.
const NAV = {
  ru: {symptoms: 'Симптомы', food: 'Съел что-то?', checkup: 'Чек-ап', profile: 'Профиль', clinics: 'Найти ветклинику', about: 'О проекте', skip: 'К содержанию', dark: 'Тёмная тема', light: 'Светлая тема',
    disc: 'Это любительский проект, основанный на ветеринарной литературе. Он не ставит диагноз и не заменяет ветеринара. Данные хранятся только на этом устройстве.'},
  en: {symptoms: 'Symptoms', food: 'Ate something?', checkup: 'Check-up', profile: 'Profile', clinics: 'Find a vet clinic', about: 'About the project', skip: 'Skip to content', dark: 'Dark theme', light: 'Light theme',
    disc: 'This is an amateur project based on veterinary literature. It does not diagnose and does not replace a vet. Your data stays on this device.'},
  uz: {symptoms: "Belgilar", food: "Nimadir yedimi?", checkup: "Chek-ap", profile: "Profil", clinics: "Klinika topish", about: "Loyiha haqida", skip: "Asosiy qismga o‘tish", dark: "Qorong‘i mavzu", light: "Yorug‘ mavzu",
    disc: "Bu veterinariya adabiyotiga asoslangan havaskor loyiha. U tashxis qo‘ymaydi va veterinar o‘rnini bosmaydi. Ma’lumotlaringiz faqat shu qurilmada saqlanadi."}
};
const MAIN = ['symptoms', 'food', 'checkup', 'profile'], view = document.getElementById('view'), $ = id => document.getElementById(id);
// The theme button beside the languages: a moon in the light theme, a sun in the dark one.
const ICON = d => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const MOON = ICON('<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>'), SUN = ICON('<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4"/>');
const isDark = () => document.documentElement.dataset.mode === 'dark';

function chrome() {
  const n = NAV[LANG], cur = VIEWS.now === 'vet' ? 'profile' : VIEWS.now, links = MAIN.map(k => `<a href="#${k}"${k === cur ? ' aria-current="page"' : ''}>${n[k]}</a>`).join('');
  document.documentElement.lang = LANG;
  document.querySelector('[data-skip]').textContent = n.skip;
  $('top').innerHTML = `<div class="wrap"><a class="brand" href="#home">Canine Triage</a><nav>${links}</nav><div class="lang">${LANGS.map(l => `<button data-lang="${l}" lang="${l}" aria-pressed="${LANG === l}">${l.toUpperCase()}</button>`).join('')}<button class="mode" data-theme-toggle aria-label="${n[isDark() ? 'light' : 'dark']}" title="${n[isDark() ? 'light' : 'dark']}">${isDark() ? SUN : MOON}</button></div></div>`;
  $('tabs').innerHTML = links;
  $('foot').innerHTML = `<div class="wrap"><div><p>${n.disc}</p><span><a href="#clinics">${n.clinics}</a><a href="#about">${n.about}</a></span></div></div>`;
}
function render(keep) {
  const name = location.hash.slice(1); VIEWS.now = VIEWS[name] && VIEWS[name].show ? name : 'home';
  document.body.classList.toggle('home', VIEWS.now === 'home');
  chrome(); const v = VIEWS[VIEWS.now];
  document.title = VIEWS.now === 'home' ? 'Canine Triage' : v.title() + ' · Canine Triage';
  if (!keep) scrollTo(0, 0);
  Promise.resolve(v.show(view)).catch(e => showLoadError(view, e)).then(() => drawGrass());
}
function setLang(l) { LANG = l; try { localStorage.setItem('ct_lang', l); } catch (e) {} for (const k in VIEWS) if (VIEWS[k].lang) VIEWS[k].lang(); render(true); }

document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.lang) { if (b.dataset.lang !== LANG) setLang(b.dataset.lang); return; }
  if ('themeToggle' in b.dataset) { const d = !isDark(); if (d) document.documentElement.dataset.mode = 'dark'; else delete document.documentElement.dataset.mode; try { localStorage.setItem('ct_theme', d ? 'dark' : 'light'); } catch (_) {} chrome(); drawGrass(true); return; }
  if (b.dataset.go) {   // a button that opens another view; data-m says which symptom or food
    const {go, m} = b.dataset; if (m && go === 'symptoms') VIEWS.symptoms.start(m); if (m && go === 'food') VIEWS.food.pick(m);
    if (location.hash === '#' + go) render(); else location.hash = go; return;
  }
  const v = VIEWS[VIEWS.now]; if (b.dataset.a && v.click) v.click(b, b.dataset.a);
});
for (const type of ['input', 'change']) view.addEventListener(type, e => { const v = VIEWS[VIEWS.now]; if (v[type]) v[type](e.target); });
view.addEventListener('submit', e => { e.preventDefault(); const v = VIEWS[VIEWS.now]; if (v.submit) v.submit(); });
document.querySelector('[data-skip]').addEventListener('click', e => { e.preventDefault(); view.focus(); });
addEventListener('hashchange', () => render());
setLang(LANG);
