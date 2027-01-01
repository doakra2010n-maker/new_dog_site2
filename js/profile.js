// Dog profile and summary for the vet. Breeds, ages and reminder intervals: data/profile.json.
// The summary also collects the latest results saved by the other views (saveResult in js/common.js).
(() => {
const TXT={
 ru:{tabs:['Профиль','Для врача'],months:['янв','фев','мар','апр','мая','июн','июл','авг','сен','окт','ноя','дек'],
  setDate:'укажите дату',overdue:'просрочено',thisMonth:'в этом месяце',until:'до ',reminders:'Напоминания',remNote:'Интервалы примерные: точный график назначает врач и зависит от препарата.',tips:'Советы',
  profTitle:'Профиль собаки',profIntro:'Заполните один раз. Приложение будет напоминать о прививках и обработках и подстроит советы под породу.',
  name:'Кличка',age:'Возраст',kg:'Вес, кг',breed:'Тип породы',local:'Данные хранятся только на этом устройстве.',kgErr:'Вес должен быть от 0,5 до 100 кг.',
  date:'Дата',dog:'Собака',noKg:'вес не указан',kgU:' кг',worryL:'Что беспокоит',medsL:'Лекарства и корм',
  symH:'Симптомы',result:'Итог',likely:'На что похоже',important:'Важно',answers:'Ответы владельца',
  toxH:'Съела',checkH:'Чек-ап',findings:'Находки',noFindings:'ничего тревожного',notChecked:'не проверено',
  vetTitle:'Сводка для врача',vetIntro:'Одна страница, которую можно показать в клинике или отправить врачу в Telegram. Результаты модулей добавляются сюда сами.',worry:'Что беспокоит и с какого дня',meds:'Лекарства, корм, что ели необычного',
  summary:'Сводка',copy:'Скопировать текст',copied:'Скопировано.',copyFail:'Не удалось скопировать: выделите текст вручную.',copyManual:'Выделите текст вручную.',
  clear:'Очистить результаты модулей',noRes:'Пока нет результатов. Пройдите «Симптомы», «Съел что-то?» или «Чек-ап» — итог появится здесь.'},
 en:{tabs:['Profile','For the vet'],months:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
  setDate:'enter a date',overdue:'overdue',thisMonth:'this month',until:'until ',reminders:'Reminders',remNote:'Intervals are approximate: the exact schedule is set by the vet and depends on the product.',tips:'Tips',
  profTitle:'Dog profile',profIntro:'Fill in once. The app will remind you about vaccinations and treatments and adapt tips to the breed.',
  name:'Name',age:'Age',kg:'Weight, kg',breed:'Breed type',local:'Data is stored only on this device.',kgErr:'Weight must be between 0.5 and 100 kg.',
  date:'Date',dog:'Dog',noKg:'weight not given',kgU:' kg',worryL:'Concern',medsL:'Medicines and food',
  symH:'Symptoms',result:'Result',likely:'Most likely',important:'Important',answers:'Owner answers',
  toxH:'Ate',checkH:'Just checking',findings:'Findings',noFindings:'nothing worrying',notChecked:'not checked',
  vetTitle:'Summary for the vet',vetIntro:'One page you can show at the clinic or send to the vet on Telegram. Results from the modules are added here automatically.',worry:'What worries you and since when',meds:'Medicines, food, anything unusual eaten',
  summary:'Summary',copy:'Copy text',copied:'Copied.',copyFail:'Could not copy: select the text manually.',copyManual:'Select the text manually.',
  clear:'Clear module results',noRes:'No results yet. Use Symptoms, Ate something? or Check, and the summary will appear here.'}};
Object.assign(TXT.ru, {next: 'Ближайшие обработки', edit: 'Изменить', ready: 'Готово', none: 'не указано', nothing: 'Нет записей', full: 'Весь текст сводки', send: 'Скопировать для Telegram', okN: 'норма', noCheck: 'ничего не проверено', partOk: 'среди проверенного ничего тревожного'});
Object.assign(TXT.en, {next: 'Next treatments', edit: 'Edit', ready: 'Done', none: 'not given', nothing: 'Nothing recorded', full: 'Full text of the summary', send: 'Copy for Telegram', okN: 'normal', noCheck: 'nothing was checked', partOk: 'nothing worrying among the items checked'});
// Uzbek (Latin letters)
TXT.uz = {tabs: ["Profil", "Veterinar uchun"], months: ["yan", "fev", "mar", "apr", "may", "iyn", "iyl", "avg", "sen", "okt", "noy", "dek"],
  setDate: "sanani kiriting", overdue: "muddati o‘tgan", thisMonth: "shu oyda", until: "muddati: ", reminders: "Eslatmalar", remNote: "Oraliqlar taxminiy: aniq jadvalni veterinar belgilaydi va u dori turiga bog‘liq.", tips: "Maslahatlar",
  profTitle: "It profili", profIntro: "Bir marta to‘ldiring. Sayt emlash va dorilarni eslatadi va maslahatlarni zotga moslaydi.",
  name: "Laqabi", age: "Yoshi", kg: "Vazni, kg", breed: "Zot turi", local: "Ma’lumotlar faqat shu qurilmada saqlanadi.", kgErr: "Vazn 0,5 dan 100 kg gacha bo‘lishi kerak.",
  date: "Sana", dog: "It", noKg: "vazni ko‘rsatilmagan", kgU: " kg", worryL: "Nima bezovta qilyapti", medsL: "Dorilar va yem",
  symH: "Belgilar", result: "Natija", likely: "Nimaga o‘xshaydi", important: "Muhim", answers: "Egasining javoblari",
  toxH: "Yegani", checkH: "Chek-ap", findings: "Topilmalar", noFindings: "xavotirli narsa yo‘q", notChecked: "tekshirilmagan",
  vetTitle: "Veterinar uchun xulosa", vetIntro: "Klinikada ko‘rsatish yoki veterinarga Telegram orqali yuborish mumkin bo‘lgan bitta sahifa. Bo‘limlar natijalari bu yerga o‘zi qo‘shiladi.", worry: "Nima bezovta qilyapti va qaysi kundan beri", meds: "Dorilar, yem, odatdan tashqari yegan narsasi",
  summary: "Xulosa", copy: "Matnni nusxalash", copied: "Nusxalandi.", copyFail: "Nusxalab bo‘lmadi: matnni qo‘lda belgilang.", copyManual: "Matnni qo‘lda belgilang.",
  clear: "Bo‘limlar natijalarini tozalash", noRes: "Hozircha natija yo‘q. “Belgilar”, “Nimadir yedimi?” yoki “Chek-ap” bo‘limidan o‘ting, natija shu yerda paydo bo‘ladi.",
  next: "Yaqin muolajalar", edit: "O‘zgartirish", ready: "Tayyor", none: "ko‘rsatilmagan", nothing: "Yozuv yo‘q", full: "Xulosaning to‘liq matni", send: "Telegram uchun nusxalash", okN: "me’yorda", noCheck: "hech narsa tekshirilmagan", partOk: "tekshirilganlar orasida xavotirli narsa yo‘q"};
let t, MN, V, P = null, S = {}, editing = null;
const loadS = () => { S = Object.assign({name: '', age: 'adult', kg: '', breed: 'mid', vac: '', worm: '', tick: '', worry: '', meds: ''}, readStore(PROF_KEY)); };
const save = () => writeStore(PROF_KEY, S);
function stat(r) {
  const m = S[r.id]; if (!m) return {t: r.label, s: t.setDate, c: 'unset'};
  const [y, mo] = m.split('-').map(Number), d = new Date(y, mo - 1 + r.months, 1), now = new Date();
  const diff = (d.getFullYear() - now.getFullYear()) * 12 + d.getMonth() - now.getMonth(), when = MN[d.getMonth()] + ' ' + d.getFullYear();
  if (diff < 0) return {t: r.label, s: t.overdue + ' (' + when + ')', c: 'late'};
  return diff ? {t: r.label, s: t.until + when, c: 'fine'} : {t: r.label, s: t.thisMonth, c: 'soon'};
}
const rems = () => P.reminders.map(stat);
const fmt = iso => { const d = new Date(iso); return `${d.getDate()} ${MN[d.getMonth()]} ${d.getFullYear()}`; };

// Builds the plain-text summary: dog, reminders, then the latest result of each module.
function summary(){const r=rems();const H=loadHist();const L=[];L.push(`${t.date}: ${fmt(new Date().toISOString())}`);
 L.push(`${t.dog}: ${S.name||'—'}, ${byId(P.ages,S.age).name.toLowerCase()}, ${S.kg?S.kg+t.kgU:t.noKg}`);L.push(`${t.breed}: ${byId(P.breeds,S.breed).name}`);
 L.push('');r.forEach(x=>L.push(`${x.t}: ${x.c==='unset'?t.none:x.s}`));
 if(H.symptoms){const s=H.symptoms;L.push('');L.push(`${t.symH} — ${s.module} (${fmt(s.date)})`);L.push(`${t.result}: ${s.headline}`);
  if(s.top&&s.top.length)L.push(`${t.likely}: ${s.top.map(x=>x.name+' '+x.pct+'%').join('; ')}`);
  if(s.flags&&s.flags.length)L.push(`${t.important}: ${s.flags.join(' ')}`);
  if(s.answers&&s.answers.length){L.push(t.answers+':');s.answers.forEach(a=>L.push('  • '+a))}}
 if(H.tox){const x=H.tox;L.push('');L.push(`${t.toxH} (${fmt(x.date)}): ${x.food}${x.amt?', '+x.amt:''}${x.dose?' ('+x.dose+')':''}`);L.push(`  ${x.head}`)}
 if(H.check){const c=H.check;L.push('');L.push(`${t.checkH} (${fmt(c.date)}): ${t.findings}: ${c.findings.length?c.findings.join('; '):!c.ok?t.noCheck:c.notChecked?t.partOk:t.noFindings}${c.notChecked?`; ${t.notChecked}: ${c.notChecked}`:''}`)}
 if(S.worry){L.push('');L.push(t.worryL+': '+S.worry)}if(S.meds){L.push(t.medsL+': '+S.meds)}return L.join('\n')}

function remHTML() {
  const tips = [...byId(P.breeds, S.breed).tips, ...byId(P.ages, S.age).tips];
  return `<h2>${t.next}</h2><ul class="rem">${rems().map(x => `<li class="${x.c}"><span>${esc(x.t)}</span><b>${esc(x.s)}</b></li>`).join('')}</ul><p class="small">${t.remNote}</p>
${tips.length ? `<h2 style="margin-top:26px">${t.tips}</h2><ul class="tips">${tips.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}`;
}
const sel = (id, lab, arr) => `<label for="p-${id}">${lab}<select id="p-${id}" data-f="${id}">${arr.map(x => `<option value="${x.id}"${S[id] === x.id ? ' selected' : ''}>${esc(x.name)}</option>`).join('')}</select></label>`;
const month = r => `<label for="p-${r.id}">${esc(r.field)}<input id="p-${r.id}" data-f="${r.id}" type="month" placeholder="2026-05" value="${esc(S[r.id] || '')}"></label>`;
const idHTML = () => `<div class="id"><div class="photo"><img src="img/dog.png" alt=""></div><dl><div class="n"><dt>${t.name}</dt><dd class="name">${esc(S.name || t.none)}</dd></div>
<div><dt>${t.age}</dt><dd>${esc(byId(P.ages, S.age).name.replace(/\s*\(.*$/, ''))}</dd></div><div><dt>${t.kg.replace(/,.*$/, '')}</dt><dd>${S.kg ? esc(S.kg) + t.kgU : t.none}</dd></div><div class="n"><dt>${t.breed}</dt><dd>${esc(byId(P.breeds, S.breed).name)}</dd></div></dl></div>`;
const formHTML = () => `<form><h1>${t.profTitle}</h1><p>${t.profIntro}</p><label for="p-name">${t.name}<input id="p-name" data-f="name" autocomplete="off" value="${esc(S.name)}"></label>
<div class="pair wide">${sel('age', t.age, P.ages)}<label for="p-kg">${t.kg}<input id="p-kg" data-f="kg" type="number" inputmode="decimal" min="${KG_MIN}" max="${KG_MAX}" step="any" aria-describedby="kgErr" value="${esc(S.kg)}"></label></div>
<p id="kgErr" class="err" role="status"></p>${sel('breed', t.breed, P.breeds)}${P.reminders.map(month).join('')}<p class="small">${t.local}</p></form>`;
// The right-hand page: the latest result of every module, short. The full text is what the button copies.
function sheet() {
  const H = loadHist(), y = H.symptoms, x = H.tox, c = H.check, row = (a, b) => `<div><dt>${a}</dt><dd>${b}</dd></div>`, on = r => r ? ', ' + fmt(r.date) : '';
  return `<dl class="sheet">${row(t.symH + on(y), y ? `<b>${esc(y.module)}</b>. ${esc(y.headline)}` : t.nothing)}
${y && y.top && y.top.length ? row(t.likely, esc(y.top.map(k => `${k.name} ${k.pct}%`).join(', '))) : ''}${y && y.flags && y.flags.length ? row(t.important, esc(y.flags.join(' '))) : ''}
${row(t.toxH + on(x), x ? `<b>${esc(x.food)}</b>${x.amt ? ', ' + esc(x.amt) : ''}. ${esc(x.head)}` : t.nothing)}
${row(t.checkH + on(c), c ? `${t.findings}: ${c.findings.length ? `<b>${esc(c.findings.join(', '))}</b>` : !c.ok ? t.noCheck : c.notChecked ? t.partOk : t.noFindings}. ${c.ok} ${t.okN}${c.notChecked ? `, ${t.notChecked}: ${c.notChecked}` : ''}` : t.nothing)}</dl>`;
}
function draw() {
  const H = loadHist(), has = H.symptoms || H.tox || H.check;
  V.innerHTML = `<div class="wrap pad"><div class="passport"><section>${editing ? formHTML() : idHTML()}<div id="rem">${remHTML()}</div><div class="acts"><button class="btn line" data-a="edit">${editing ? t.ready : t.edit}</button></div></section>
<section id="vetpage"><h1>${t.tabs[1]}</h1>${has ? '' : `<p class="small">${t.noRes}</p>`}${sheet()}
<form style="margin-top:20px"><label for="p-worry">${t.worry}<textarea id="p-worry" data-f="worry" rows="2">${esc(S.worry)}</textarea></label><label for="p-meds">${t.meds}<textarea id="p-meds" data-f="meds" rows="2">${esc(S.meds)}</textarea></label></form>
<details class="full"><summary>${t.full}</summary><div class="sum" id="sum">${esc(summary())}</div></details>
<div class="acts"><button class="btn dark" data-a="copy">${t.send}</button>${has ? `<button class="link" data-a="clear">${t.clear}</button>` : ''}<span class="small" id="cpy" role="status"></span></div></section></div></div>`;
}
const view = {
  title: () => t.profTitle, lang() { t = TXT[LANG]; MN = t.months; },
  async show(el) { V = el; P = await loadData('profile'); loadS(); if (VIEWS.now !== 'vet' && VIEWS.now !== 'profile') return; if (editing === null) editing = VIEWS.now === 'profile' && !S.name && !S.kg; draw(); if (VIEWS.now === 'vet' && innerWidth <= 820) document.getElementById('vetpage').scrollIntoView(); },
  change(el) { if (el.dataset.f === 'kg') this.input(el, true); },
  input(el, leaving) {
    const f = el.dataset.f; if (!f) return;
    let val = el.value;
    if (f === 'kg') { const r = limitKg(el, leaving); val = r.kg; if (r.bad || !leaving) document.getElementById('kgErr').textContent = r.bad ? t.kgErr : ''; }
    if (el.type === 'month' && el.value && !/^\d{4}-(0[1-9]|1[0-2])$/.test(el.value)) return;   // browsers without a month picker show a text field
    S[f] = val; save();
    const r = document.getElementById('rem'), s = document.getElementById('sum'); if (r) r.innerHTML = remHTML(); if (s) s.textContent = summary();
  },
  click(el, a) {
    if (a === 'edit') { editing = !editing; draw(); scrollTo(0, 0); }
    if (a === 'clear') { clearHist(); draw(); }
    if (a === 'copy') { const c = document.getElementById('cpy'); try { navigator.clipboard.writeText(summary()).then(() => { c.textContent = t.copied; }, () => { c.textContent = t.copyFail; }); } catch (_) { c.textContent = t.copyManual; } }
  }
};
VIEWS.profile = view; VIEWS.vet = Object.assign(Object.create(view), {title: () => t.vetTitle});
})();
