// Symptoms: picker, questions, result and clinics.
// Diseases and questions live in data/*.json. Interface texts for both languages are in TXT below.
(() => {
const TXT={
 ru:{title:'Что беспокоит?',intro:'Выберите, что вы видите. Дальше будет несколько вопросов.',
  skin:'Зуд, кожа, уши',anemia:'Бледные дёсны, кровь, синяки',gi:'Рвота и понос',limp:'Хромота',lethargy:'Не ест, вялость',eyes:'Глаза',
  findClinic:'Найти ветклинику',findClinicNow:'Найти клинику сейчас',
  homeDisc:'Это не диагноз. Если собаке тяжело дышать, она падает или сильно кровоточит, сразу звоните ветеринару. Это любительский проект, основанный на ветеринарной литературе, и он не заменяет ветеринара. Если вам кажется, что собаке плохо, лучше сходить к ветеринару, чем не сходить. Проект оценивает степень опасности по симптомам, которые вы ввели.',
  howOld:'Сколько лет собаке?',ages:{neonate:'Новорождённый щенок (до 3 недель)',puppy:'Щенок (до 1 года)',adult:'Взрослая (1–7 лет)',senior:'Пожилая (старше 7 лет)'},
  yes:'Да',no:'Нет',dk:'Не знаю',screening:'Сначала проверяем опасные признаки. ',notDx:'Это не диагноз.',
  yesShort:'да',noShort:'нет',why:'Почему так думаем',vetChecks:'Что проверит врач:',doNow:'Что можно сделать сейчас:',srcT:'Откуда эти числа:',srcLit:(k,n)=>`${k} из ${n} чисел взяты из исследований`,srcNone:'все числа пока экспертные оценки, ещё не проверены',srcRest:'остальные экспертные оценки',readMore:'Почитать:',
  likely:'На что это больше всего похоже',likelySub:'По вашим ответам. Это не диагноз. Нажмите на строку, чтобы открыть подробности.',
  noCause:'Ответы не указывают на конкретную причину из этого модуля.',noRankEmerg:'Сначала к врачу: опасный признак найден в самом начале, поэтому причину мы не угадываем.',
  lowConf:'Ответы подходят к нескольким причинам примерно одинаково. Отличить их может только осмотр врача.',
  nulAnemia:'Вероятность, что анемии или кровотечения нет: ',nulOther:'Другая причина, которой нет в модуле: ',
  important:'Важно',result:'Результат',
  restart:'Начать заново',proto:'Учебный прототип. Не заменяет ветеринара.',clinics:'Ветклиники Ташкента',
  clinicsNote:'Мы собираем список клиник, проверенных звонком. Пока найдите ближайшую клинику на карте:',clinicsNoteFull:'Клиники проверены звонком. Перед поездкой всё равно позвоните: часы работы могут меняться.',
  call:'Позвонить',onMap:'На карте',h24:'круглосуточно',yandex:'Яндекс Карты',google:'Google Карты'},
 en:{title:"What's wrong?",intro:'Choose what you see. A few questions will follow.',
  skin:'Itching, skin, ears',anemia:'Pale gums, bleeding, bruises',gi:'Vomiting and diarrhea',limp:'Limping',lethargy:'Not eating, lethargy',eyes:'Eyes',
  findClinic:'Find a vet clinic',findClinicNow:'Find a clinic now',
  homeDisc:'This is not a diagnosis. If the dog struggles to breathe, collapses or bleeds heavily, call a vet right away. This is an amateur project based on veterinary literature, and it does not replace a vet. If you think your dog is unwell, it is better to see a vet than not to. The project estimates how urgent it is from the symptoms you enter.',
  howOld:'How old is the dog?',ages:{neonate:'Newborn puppy (under 3 weeks)',puppy:'Puppy (under 1 year)',adult:'Adult (1–7 years)',senior:'Senior (over 7 years)'},
  yes:'Yes',no:'No',dk:"Don't know",screening:'First we check for danger signs. ',notDx:'This is not a diagnosis.',
  yesShort:'yes',noShort:'no',why:'Why we think so',vetChecks:'What the vet will check:',doNow:'What you can do now:',srcT:'Where these numbers come from:',srcLit:(k,n)=>`${k} of ${n} numbers come from studies`,srcNone:'all numbers are expert estimates, not yet checked',srcRest:'the rest are expert estimates',readMore:'Read more:',
  likely:'What it most likely is',likelySub:'Based on your answers. This is not a diagnosis. Tap a row to see details.',
  noCause:"Your answers don't point to a specific cause in this module.",noRankEmerg:'Go to the vet first: a danger sign was found right at the start, so we do not guess the cause.',
  lowConf:'Your answers fit several causes about equally. Only a vet exam can tell them apart.',
  nulAnemia:'Probability that there is no anemia or bleeding: ',nulOther:'Another cause not in this module: ',
  important:'Important',result:'Result',
  restart:'Start over',proto:'Educational prototype. Does not replace a vet.',clinics:'Vet clinics in Tashkent',
  clinicsNote:'We are putting together a list of clinics checked by phone. For now, find the nearest clinic on a map:',clinicsNoteFull:'Clinics checked by phone. Call before you go anyway: opening hours can change.',
  call:'Call',onMap:'Map',h24:'24/7',yandex:'Yandex Maps',google:'Google Maps'}};
Object.assign(TXT.ru, {answersT: 'Ваши ответы', none: 'Пока нет ответов.', q: 'Вопрос', upTo: 'из не более чем', back: 'Назад', other: 'Выбрать другой симптом', danger: 'Опасные признаки', forVet: 'Сводка для врача', loading: 'Загружаем вопросы…', causes: 'Подробнее'});
Object.assign(TXT.en, {answersT: 'Your answers', none: 'No answers yet.', q: 'Question', upTo: 'of at most', back: 'Back', other: 'Choose another symptom', danger: 'Danger signs', forVet: 'Summary for the vet', loading: 'Loading the questions…', causes: 'Details'});

// Symptom modules, in the order of the list. To add one: add its file name here, its name in TXT.
const MODLIST = ['skin', 'gi', 'limp', 'lethargy', 'eyes', 'anemia'];
let t, V, st = null, MODS = {}, builtFor = '', last = null, CLIN = null;

// Turn a readable data file into the format the engine expects.
function buildModule(d) {
  const c = Object.assign({}, d); c.features = d.questions;
  c.diseases = d.diseases.map(x => ({id: x.id, name: x.name, prior: x.prior}));
  c.L = {}; c.info = {}; const src = {}, refs = {};
  for (const x of d.diseases) { c.L[x.id] = x.p; src[x.id] = x.src || {}; refs[x.id] = x.refs || []; if (x.confirm) c.info[x.id] = {confirm: x.confirm, home: x.home}; }
  c.w = d.settings.w; c.min_gain = d.settings.min_gain;
  return {E: makeEngine(expandModel(c)), set: d.settings, nul: d.settings.null_class, info: c.info, def: d.default_info, src, refs, sources: d.sources || {}};
}
async function ready() {
  if (builtFor === LANG) return;
  const lang = LANG, all = await Promise.all(MODLIST.map(loadData)), m = {};
  MODLIST.forEach((id, i) => { m[id] = buildModule(all[i]); });
  if (lang === LANG) { MODS = m; builtFor = lang; }
}
const mod = () => MODS[st.mod];

function ranking(post) {
  const m = mod(), E = m.E; let r;
  if (m.set.urgency === 'assess') r = E.clusterRanking(post).map(([id, name, w]) => ({id, name, w}));
  else r = E.M.diseases.map(d => ({id: d.id, name: d.name, w: post[d.id]})).sort((a, b) => b.w - a.w);
  const nul = r.find(x => x.id === m.nul);
  return {list: r.filter(x => x.id !== m.nul && x.w >= 0.03).slice(0, 4), nul: nul ? nul.w : 0};
}
function why(id) {
  const M = mod().E.M, a = st.answers, out = [], members = (M.clusters[id] && M.clusters[id].members) || [id];
  for (const f of st.order) {
    const o = a[f]; if (o === 'skip') continue;
    const F = M.features[f], avg = M.diseases.reduce((s, d) => s + M.lik[d.id][f][o], 0) / M.diseases.length;
    const mine = Math.max(...members.map(d => M.lik[d][f][o])), lr = mine / avg; if (lr < 1.5) continue;
    let tx = F.short || F.text.replace(/\s*\(.*$/, ''); if (tx.length > 70) tx = tx.slice(0, 68) + '…';
    out.push([lr, `${tx}: ${F.kind === 'binary' ? (o === 'yes' ? t.yesShort : t.noShort) : (F.options[o] || o)}`]);
  }
  return out.sort((x, y) => y[0] - x[0]).slice(0, 3).map(x => x[1]);
}

// Decide what comes next: another question or the result.
function step(save) {
  const m = mod(), E = m.E, a = st.answers, post = E.replay(a), fl = E.flags(a), s = m.set;
  const top = Math.max(...Object.entries(post).filter(x => x[0] !== m.nul).map(x => x[1]));
  const early = s.stop_when_top_cause_reaches != null && st.order.length >= s.min_answers_before_stop && top >= s.stop_when_top_cause_reaches;
  const stop = fl.some(r => r.level === 'emergency') || st.order.length >= s.max_questions || early;
  if (!stop) { const q = E.nextQ(post, a); if (q.id) return question(q.id, E.M.features[q.id], q.reason === 'screening'); }
  let u;
  if (s.urgency === 'assess') u = E.assess(a, post).urgency;
  else { const lv = new Set(fl.map(r => r.level)); u = lv.has('emergency') ? 'emergency' : lv.has('urgent') ? 'urgent' : lv.has('check') ? 'check' : (s.default_urgency || 'check'); }
  let rk = ranking(post);
  if (u === 'emergency' && s.urgency !== 'assess' && st.order.length < s.min_answers_before_stop) rk = {list: [], nul: rk.nul, early: true};
  last = {u, head: E.M.heads[u], fl, rk};
  if (save) saveResult('symptoms', {module: t[st.mod], urgency: u, headline: last.head, top: rk.list.map(x => ({name: x.name, pct: Math.round(100 * x.w)})), flags: fl.map(f => f.message), answers: answerList().map(([q, o]) => `${q} — ${o}`)});
  result();
}

function answerList() {
  const M = mod().E.M, out = [[t.howOld, t.ages[st.answers.age_class]]];
  for (const f of st.order) {
    const F = M.features[f], o = st.answers[f];
    out.push([F.text, o === 'skip' ? t.dk : F.kind === 'binary' ? (o === 'yes' ? t.yes : t.no) : (F.options[o] || o)]);
  }
  return out;
}
const answersHTML = () => `<dl class="answers">${answerList().map(([q, o]) => `<div><dt>${esc(q)}</dt><dd>${esc(o)}</dd></div>`).join('')}</dl>`;

const pickList = () => `<ul class="picks">${MODLIST.map(id => `<li><button data-go="symptoms" data-m="${id}">${t[id]}</button></li>`).join('')}</ul>`;

function home() {
  V.innerHTML = `<div class="wrap pad"><div class="card solo"><h1>${t.title}</h1><p class="lead">${t.intro}</p>${pickList()}<p class="small" style="margin-top:20px">${t.homeDisc}</p></div></div>`;
}

// One question on one card, with a step for every question that may come.
function frame(n, max, where, text, answers, dk, foot) {
  V.innerHTML = `<div class="wrap pad"><div class="card solo"><div class="qtop"><button class="link" data-a="back">${t.back}</button><span>${where}</span></div>
<div class="steps" aria-hidden="true">${Array.from({length: max}, (_, i) => `<i${i < n ? ' class="y"' : ''}></i>`).join('')}</div>
<h1 tabindex="-1">${esc(text)}</h1>${answers}<div class="qend">${dk}<button class="link" data-a="home">${t.other}</button></div><p class="small">${foot}</p></div></div>`;
}
const opt = (attrs, label, cls = '') => `<button class="opt ${cls}" ${attrs}>${label}</button>`;
function age() {
  frame(0, 12, t[st.mod], t.howOld, `<div class="opts">${Object.entries(t.ages).map(([k, x]) => opt(`data-a="start" data-v="${k}"`, x)).join('')}</div>`, '', t.notDx);
}
function question(id, f, screening) {
  const max = mod().set.max_questions, n = st.order.length + 1, at = v => `data-a="ans" data-id="${id}" data-v="${v}"`;
  const b = f.kind === 'binary' ? `<div class="opts two">${opt(at('yes'), t.yes)}${opt(at('no'), t.no)}</div>`
    : `<div class="opts">${Object.entries(f.options).map(([k, x]) => opt(at(k), esc(x))).join('')}</div>`;
  frame(n, max, `${t[st.mod]}. ${t.q} ${n} ${t.upTo} ${max}`, f.text, b, `<button class="link" ${at('skip')}>${t.dk}</button>`, (screening ? t.screening : '') + t.notDx);
}

function srcInfo(id) {
  const m = mod(), M = m.E.M, members = (M.clusters[id] && M.clusters[id].members) || [id], cited = new Set(), rf = new Set(); let n = 0, k = 0;
  for (const d of members) {
    for (const q in (m.src[d] || {})) { n++; const v = m.src[d][q]; if (Array.isArray(v)) { k++; v.forEach(x => cited.add(x)); } }
    (m.refs[d] || []).forEach(x => rf.add(x));
  }
  if (!n) return '';
  const S = m.sources, link = x => S[x] ? (S[x].url ? `<a href="${esc(S[x].url)}" target="_blank" rel="noopener">${esc(S[x].short)}</a>` : esc(S[x].short)) : '';
  const lit = k ? `${t.srcLit(k, n)} (${[...cited].map(link).join(', ')}), ${t.srcRest}.` : `${t.srcNone}.`;
  return `<p class="small"><b>${t.srcT}</b> ${lit}${rf.size ? ` ${t.readMore} ${[...rf].map(link).join(', ')}.` : ''}</p>`;
}
function cause(x, i) {
  const m = mod(), inf = m.info[x.id] || m.def || {confirm: '', home: ''}, w = why(x.id), pct = Math.round(100 * x.w);
  return `<details class="cause"${i ? '' : ' open'}><summary><span>${esc(x.name)}</span><span>${pct}%</span><span class="bar"><i style="width:${pct}%"></i></span></summary>
<div class="det">${w.length ? `<h3>${t.why}</h3><ul>${w.map(s => `<li>${esc(s)}</li>`).join('')}</ul>` : ''}
<h3>${t.doNow.replace(/:$/, '')}</h3><p>${esc(inf.home)}</p><h3>${t.vetChecks.replace(/:$/, '')}</h3><p>${esc(inf.confirm)}</p>${srcInfo(x.id)}</div></details>`;
}
// The urgency always comes first, whatever the ranking says.
function result() {
  const {u, head, fl, rk} = last, m = mod(), hot = u === 'emergency' || u === 'urgent';
  V.innerHTML = `<div class="wrap pad"><div class="verdict u-${u}"><div class="qtop"><button class="link" data-a="back">${t.back}</button><span>${t[st.mod]}</span></div>
<h1 tabindex="-1">${esc(head)}</h1>${fl.map(f => `<p>${esc(f.message)}</p>`).join('')}
${hot ? `<button class="btn" data-go="clinics">${t.findClinicNow}</button>` : ''}</div>
<div class="cols"><section class="card"><h2>${t.likely}</h2><p class="small" style="margin-top:6px">${rk.list.length ? t.likelySub : rk.early ? t.noRankEmerg : t.noCause}</p>
${rk.list.length && rk.list[0].w < 0.5 ? `<p class="note">${t.lowConf}</p>` : ''}
${rk.list.map(cause).join('')}
${rk.early ? '' : `<p class="small" style="margin-top:14px">${m.set.urgency === 'assess' ? t.nulAnemia : t.nulOther}${Math.round(100 * rk.nul)}%</p>`}</section>
<aside class="card side">${hot ? '' : `<button class="btn" data-go="clinics">${t.findClinic}</button>`}<button class="btn line" data-a="home">${t.restart}</button>${savedNote()}<h2>${t.answersT}</h2>${answersHTML()}<p class="small">${t.proto}</p></aside></div></div>`;
}

async function clinics() {
  try { CLIN = await loadData('clinics'); } catch (e) { CLIN = null; }
  if (VIEWS.now !== 'clinics') return;
  const C = (CLIN && CLIN.clinics) || [], q = encodeURIComponent((CLIN && CLIN.map_search) || 'veterinary clinic Tashkent');
  V.innerHTML = `<div class="wrap pad"><div class="card solo"><h1>${t.clinics}</h1><p>${C.length ? t.clinicsNoteFull : t.clinicsNote}</p>
<div class="maps"><a class="btn" target="_blank" rel="noopener" href="https://yandex.uz/maps/?text=${q}">${t.yandex}</a><a class="btn line" target="_blank" rel="noopener" href="https://www.google.com/maps/search/${q}">${t.google}</a></div>
<ul class="rows">${C.map(c => `<li><h3>${esc(c.name)}${c['24h'] ? ` <span class="small">${t.h24}</span>` : ''}</h3><p>${esc(c.address || '')}</p><p class="small">${esc(c.hours || '')}</p><p>${c.phone ? `<a href="tel:${esc(c.phone.replace(/[^+0-9]/g, ''))}">${t.call} ${esc(c.phone)}</a> ` : ''}${c.map ? `<a href="${esc(c.map)}" target="_blank" rel="noopener">${t.onMap}</a>` : ''}</p></li>`).join('')}</ul></div></div>`;
}

const top = () => { scrollTo(0, 0); const h = V.querySelector('h1[tabindex]'); if (h) h.focus({preventScroll: true}); };
VIEWS.symptoms = {
  title: () => t.title, lang() { t = TXT[LANG]; }, pickList,
  names: () => t, start(id) { st = {mod: id}; },
  async show(el) {
    V = el; if (!st) return home();
    if (!st.answers) age(); else V.innerHTML = `<div class="wrap pad"><div class="card solo"><p>${t.loading}</p></div></div>`;
    await ready(); if (VIEWS.now === 'symptoms' && st && st.answers) step(false);
  },
  async click(el, a) {
    if (a === 'home') { st = null; home(); }
    else if (a === 'start') { st = {mod: st.mod, answers: {age_class: el.dataset.v}, order: []}; await ready(); step(true); }
    else if (a === 'ans') { st.answers[el.dataset.id] = el.dataset.v; st.order.push(el.dataset.id); step(true); }
    else if (a === 'back') {
      if (!st.answers) { st = null; home(); }
      else if (!st.order.length) { st = {mod: st.mod}; age(); }
      else { delete st.answers[st.order.pop()]; step(false); }
    } else return;
    top();
  }
};
VIEWS.clinics = {title: () => t.clinics, show(el) { V = el; return clinics(); }};
})();
