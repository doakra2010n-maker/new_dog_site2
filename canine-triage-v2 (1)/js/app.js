// Header, footer, language and theme switches, and moving between views.
// Every view has its own address (#symptoms, #food, #checkup, #profile, #vet, #clinics, #about), so links and the Back button work.
const NAV = {
  ru: {symptoms: 'Симптомы', food: 'Съел что-то?', checkup: 'Осмотр', profile: 'Профиль', clinics: 'Найти ветклинику', about: 'О проекте', skip: 'К содержанию', dark: 'Тёмная тема', light: 'Светлая тема',
    disc: 'Это любительский проект, основанный на ветеринарной литературе. Он не ставит диагноз и не заменяет ветеринара. Данные хранятся только на этом устройстве.'},
  en: {symptoms: 'Symptoms', food: 'Ate something?', checkup: 'Check-up', profile: 'Profile', clinics: 'Find a vet clinic', about: 'About the project', skip: 'Skip to content', dark: 'Dark theme', light: 'Light theme',
    disc: 'This is an amateur project based on veterinary literature. It does not diagnose and does not replace a vet. Your data stays on this device.'}
};
const MAIN = ['symptoms', 'food', 'checkup', 'profile'], view = document.getElementById('view'), $ = id => document.getElementById(id);
const isDark = () => document.documentElement.dataset.mode === 'dark';

function chrome() {
  const n = NAV[LANG], cur = VIEWS.now === 'vet' ? 'profile' : VIEWS.now, links = MAIN.map(k => `<a href="#${k}"${k === cur ? ' aria-current="page"' : ''}>${n[k]}</a>`).join('');
  document.documentElement.lang = LANG;
  document.querySelector('[data-skip]').textContent = n.skip;
  $('top').innerHTML = `<div class="wrap"><a class="brand" href="#home">Canine Triage</a><nav>${links}</nav><div class="lang"><button data-lang="en" lang="en" aria-pressed="${LANG === 'en'}">EN</button><button data-lang="ru" lang="ru" aria-pressed="${LANG === 'ru'}">RU</button></div></div>`;
  $('tabs').innerHTML = links;
  $('foot').innerHTML = `<div class="wrap"><div><p>${n.disc}</p><span><a href="#clinics">${n.clinics}</a><a href="#about">${n.about}</a><button class="link" data-theme-toggle>${n[isDark() ? 'light' : 'dark']}</button></span></div></div>`;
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
