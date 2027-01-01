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
  means: 'Что это значит',
  nulOther: {name: 'Другая причина, которой нет в нашем списке', text: 'Сайт знает только самые частые причины. Чем больше этот процент, тем хуже ваши ответы подходят к ним и тем важнее показать собаку врачу.', home: 'Запишите, когда всё началось и что менялось: корм, прогулки, лекарства. Снимите на видео то, что вас беспокоит. Не давайте лекарства для людей. Если станет хуже, сразу к врачу.', confirm: 'Врач осмотрит собаку и после этого решит, какие нужны анализы или снимки.'},
  nulAnemia: {name: 'Анемии нет, или причины нет в нашем списке', text: 'Похожие признаки бывают и без анемии и кровотечения, например при усталости, жаре или другой болезни. Снаружи это точно не определить.', home: 'Проверьте дёсны при дневном свете ещё раз через несколько часов: обычно они розовые. Не давайте лекарства для людей. Если дёсны бледнеют или собака слабеет, сразу к врачу.', confirm: 'Общий анализ крови покажет, есть ли анемия.'},
  important:'Важно',result:'Результат',
  restart:'Начать заново',proto:'Учебный прототип. Не заменяет ветеринара.',clinics:'Ветклиники Ташкента',
  clinicsNote:'Мы собираем список клиник, проверенных звонком. Пока найдите ближайшую клинику на карте:',clinicsNoteWeb:'Номера и часы работы взяты с сайтов клиник. Позвоните перед поездкой.',moreMap:'Другие клиники на карте',clinicsNoteFull:'Клиники проверены звонком. Перед поездкой всё равно позвоните: часы работы могут меняться.',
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
  means: 'What this means',
  nulOther: {name: 'Another cause that is not on our list', text: 'The site knows only the most common causes. The higher this percentage, the less your answers fit them, and the more important it is to show the dog to a vet.', home: 'Write down when it started and what changed: food, walks, medicines. Film what worries you. Do not give human medicines. If it gets worse, go to a vet right away.', confirm: 'The vet will examine the dog and then decide which tests or scans are needed.'},
  nulAnemia: {name: 'No anemia, or a cause that is not on our list', text: 'Similar signs can appear without anemia or bleeding, for example with tiredness, heat or another illness. This cannot be told for certain from the outside.', home: 'Check the gums again in daylight after a few hours: they are usually pink. Do not give human medicines. If the gums turn pale or the dog gets weaker, go to a vet right away.', confirm: 'A complete blood count shows whether there is anemia.'},
  important:'Important',result:'Result',
  restart:'Start over',proto:'Educational prototype. Does not replace a vet.',clinics:'Vet clinics in Tashkent',
  clinicsNote:'We are putting together a list of clinics checked by phone. For now, find the nearest clinic on a map:',clinicsNoteWeb:'Phone numbers and hours come from the clinics’ own websites. Call before you go.',moreMap:'Other clinics on a map',clinicsNoteFull:'Clinics checked by phone. Call before you go anyway: opening hours can change.',
  call:'Call',onMap:'Map',h24:'24/7',yandex:'Yandex Maps',google:'Google Maps'}};
Object.assign(TXT.ru, {answersT: 'Ваши ответы', none: 'Пока нет ответов.', q: 'Вопрос', upTo: 'из не более чем', back: 'Назад', other: 'Выбрать другой симптом', danger: 'Опасные признаки', forVet: 'Сводка для врача', loading: 'Загружаем вопросы…', causes: 'Подробнее'});
Object.assign(TXT.en, {answersT: 'Your answers', none: 'No answers yet.', q: 'Question', upTo: 'of at most', back: 'Back', other: 'Choose another symptom', danger: 'Danger signs', forVet: 'Summary for the vet', loading: 'Loading the questions…', causes: 'Details'});

Object.assign(TXT.ru, {unkHead: 'Не удалось проверить опасные признаки. Позвоните врачу.', unkP: 'Вы ответили «Не знаю» на вопросы, от которых зависит срочность:', unkHot: 'Не удалось проверить и более опасные признаки:'});
Object.assign(TXT.en, {unkHead: 'Some danger signs could not be checked. Call a vet.', unkP: 'You answered “Don’t know” to questions that decide how urgent this is:', unkHot: 'Even more serious signs could not be checked:'});
// Shown when every answer was "don't know": nothing is known, so the site must not say that there are no danger signs.
Object.assign(TXT.ru, {blindHead: 'Пока не получается оценить срочность: на все вопросы ответ «Не знаю».', blindP: 'Это не значит, что всё в порядке. Если собака ведёт себя не так, как обычно, позвоните ветеринару и опишите, что видите.',
  blindT: 'Посмотрите на собаку', blindSub: 'Это займёт пару минут. Потом пройдите опрос ещё раз.', again: 'Пройти опрос ещё раз', blindSos: 'Сразу везите к врачу, если собака тяжело дышит, не может встать, у неё судороги, сильное кровотечение, белые или синие дёсны.',
  look: [['Дыхание', 'В покое дышит спокойно, без хрипов и усилий?'], ['Дёсны', 'Приподнимите губу. Обычно дёсны розовые, а после нажатия пальцем цвет возвращается за 2 секунды.'], ['Движение', 'Встаёт сама, ходит ровно, откликается на кличку?'], ['Еда и туалет', 'Ела и пила сегодня? Нет ли рвоты, поноса или крови?']]});
Object.assign(TXT.en, {blindHead: 'We can’t tell how urgent it is yet: every answer was “Don’t know”.', blindP: 'This does not mean that everything is fine. If the dog is not acting like itself, call a vet and describe what you see.',
  blindT: 'Take a look at the dog', blindSub: 'It takes a couple of minutes. Then answer the questions again.', again: 'Answer again', blindSos: 'Go to a vet right away if the dog struggles to breathe, can’t stand up, has seizures, bleeds heavily, or has white or blue gums.',
  look: [['Breathing', 'Is it calm at rest, with no wheezing or effort?'], ['Gums', 'Lift the lip. Gums are usually pink, and after you press them the color returns within 2 seconds.'], ['Movement', 'Does it get up by itself, walk straight and respond to its name?'], ['Food and toilet', 'Has it eaten and drunk today? Any vomiting, diarrhea or blood?']]});

// Uzbek (Latin letters)
TXT.uz = {title: "Nima bezovta qilyapti?", intro: "Nimani ko‘rayotganingizni tanlang. Keyin bir nechta savol bo‘ladi.",
  skin: "Qichishish, teri, quloq", anemia: "Oqargan milk, qon ketishi, ko‘karish", gi: "Qusish va ich ketishi", limp: "Oqsash", lethargy: "Yemayapti, lanj", eyes: "Ko‘zlar",
  findClinic: "Veterinariya klinikasini topish", findClinicNow: "Hozir klinika topish",
  homeDisc: "Bu tashxis emas. It nafas olishga qiynalsa, yiqilsa yoki qattiq qon ketsa, darhol veterinarga qo‘ng‘iroq qiling. Bu veterinariya adabiyotiga asoslangan havaskor loyiha va u veterinar o‘rnini bosmaydi. Itingiz o‘zini yomon his qilyapti deb o‘ylasangiz, bormagandan ko‘ra veterinarga borgan yaxshi. Loyiha xavf darajasini siz kiritgan belgilar bo‘yicha baholaydi.",
  howOld: "It necha yoshda?", ages: {neonate: "Yangi tug‘ilgan kuchukcha (3 haftagacha)", puppy: "Kuchukcha (1 yoshgacha)", adult: "Katta it (1–7 yosh)", senior: "Keksa it (7 yoshdan katta)"},
  yes: "Ha", no: "Yo‘q", dk: "Bilmayman", screening: "Avval xavfli belgilarni tekshiramiz. ", notDx: "Bu tashxis emas.",
  yesShort: "ha", noShort: "yo‘q", why: "Nega shunday deb o‘ylaymiz", vetChecks: "Veterinar nimani tekshiradi:", doNow: "Hozir nima qilish mumkin:", srcT: "Bu raqamlar qayerdan:", srcLit: (k, n) => `${n} ta raqamdan ${k} tasi tadqiqotlardan olingan`, srcNone: "barcha raqamlar hozircha ekspert bahosi, hali tekshirilmagan", srcRest: "qolganlari ekspert bahosi", readMore: "O‘qish uchun:",
  likely: "Bu nimaga ko‘proq o‘xshaydi", likelySub: "Javoblaringiz bo‘yicha. Bu tashxis emas. Tafsilotlarni ochish uchun qatorni bosing.",
  noCause: "Javoblar bu moduldagi aniq bir sababni ko‘rsatmayapti.", noRankEmerg: "Avval veterinarga: xavfli belgi boshidayoq topildi, shuning uchun sababni taxmin qilmaymiz.",
  lowConf: "Javoblar bir nechta sababga deyarli bir xil mos keladi. Ularni faqat veterinar ko‘rigi ajrata oladi.",
  means: "Bu nimani anglatadi",
  nulOther: {name: "Ro‘yxatimizda yo‘q boshqa sabab", text: "Sayt faqat eng ko‘p uchraydigan sabablarni biladi. Bu foiz qancha katta bo‘lsa, javoblaringiz ularga shuncha kam mos keladi va itni veterinarga ko‘rsatish shuncha muhim.", home: "Hammasi qachon boshlanganini va nima o‘zgarganini yozib qo‘ying: yem, sayr, dorilar. Sizni xavotirga solayotgan narsani videoga oling. Odamlar uchun dori bermang. Yomonlashsa, darhol veterinarga boring.", confirm: "Veterinar itni ko‘rib, keyin qanday tahlil yoki suratlar kerakligini hal qiladi."},
  nulAnemia: {name: "Anemiya yo‘q yoki sabab ro‘yxatimizda yo‘q", text: "Shunga o‘xshash belgilar anemiya va qon ketishisiz ham bo‘ladi, masalan charchoq, issiq yoki boshqa kasallikda. Buni tashqaridan aniq bilib bo‘lmaydi.", home: "Bir necha soatdan keyin milklarni kunduzgi yorug‘likda yana tekshiring: odatda ular pushti bo‘ladi. Odamlar uchun dori bermang. Milklar oqarsa yoki it holsizlansa, darhol veterinarga boring.", confirm: "Umumiy qon tahlili anemiya bor-yo‘qligini ko‘rsatadi."},
  important: "Muhim", result: "Natija",
  restart: "Boshidan boshlash", proto: "O‘quv prototipi. Veterinar o‘rnini bosmaydi.", clinics: "Toshkent veterinariya klinikalari",
  clinicsNote: "Telefon orqali tekshirilgan klinikalar ro‘yxatini tuzyapmiz. Hozircha eng yaqin klinikani xaritadan toping:", clinicsNoteWeb: "Telefon raqamlari va ish vaqtlari klinikalar saytlaridan olingan. Borishdan oldin qo‘ng‘iroq qiling.", moreMap: "Xaritadagi boshqa klinikalar", clinicsNoteFull: "Klinikalar telefon orqali tekshirilgan. Borishdan oldin baribir qo‘ng‘iroq qiling: ish vaqti o‘zgarishi mumkin.",
  call: "Qo‘ng‘iroq qilish", onMap: "Xaritada", h24: "kechayu kunduz", yandex: "Yandex Xaritalar", google: "Google Xaritalar",
  answersT: "Javoblaringiz", none: "Hozircha javob yo‘q.", q: "Savol", upTo: "/ ko‘pi bilan", back: "Orqaga", other: "Boshqa belgini tanlash", danger: "Xavfli belgilar", forVet: "Veterinar uchun xulosa", loading: "Savollar yuklanmoqda…", causes: "Batafsil",
  unkHead: "Xavfli belgilarni tekshirib bo‘lmadi. Veterinarga qo‘ng‘iroq qiling.", unkP: "Shoshilinchlik bog‘liq bo‘lgan savollarga “Bilmayman” deb javob berdingiz:", unkHot: "Bundan ham xavfli belgilarni tekshirib bo‘lmadi:",
  blindHead: "Hozircha shoshilinchlikni baholab bo‘lmayapti: barcha savollarga “Bilmayman” deb javob berilgan.", blindP: "Bu hammasi joyida degani emas. It o‘zini odatdagidek tutmayotgan bo‘lsa, veterinarga qo‘ng‘iroq qiling va ko‘rganingizni aytib bering.",
  blindT: "Itga qarang", blindSub: "Bu bir-ikki daqiqa oladi. Keyin so‘rovdan yana o‘ting.", again: "So‘rovdan yana o‘tish", blindSos: "It og‘ir nafas olsa, tura olmasa, tirishsa, qattiq qon ketsa, milklari oq yoki ko‘k bo‘lsa, darhol veterinarga olib boring.",
  look: [["Nafas olish", "Tinch turganda xirillamasdan, qiynalmasdan nafas olyaptimi?"], ["Milklar", "Labini ko‘taring. Odatda milklar pushti bo‘ladi, barmoq bilan bosgandan keyin rangi 2 soniyada qaytadi."], ["Harakat", "O‘zi turadimi, tekis yuradimi, laqabini aytsangiz qaraydimi?"], ["Ovqat va hojat", "Bugun yeb-ichdimi? Qusish, ich ketishi yoki qon yo‘qmi?"]]};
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
  if (!fl.some(r => r.level === 'emergency')) {
    const q = E.nextQ(post, a), must = q.reason === 'screening' || q.reason === 'danger';   // danger signs are always asked to the end
    if (q.id && (must || !(st.order.length >= s.max_questions || early))) return question(q.id, E.M.features[q.id], must);
  }
  let u;
  if (s.urgency === 'assess') u = E.assess(a, post).urgency;
  else { const lv = new Set(fl.map(r => r.level)); u = lv.has('emergency') ? 'emergency' : lv.has('urgent') ? 'urgent' : lv.has('check') ? 'check' : (s.default_urgency || 'check'); }
  let rk = ranking(post);
  if (u === 'emergency' && s.urgency !== 'assess' && st.order.length < s.min_answers_before_stop) rk = {list: [], nul: rk.nul, early: true};
  const blind = st.order.length > 0 && st.order.every(f => a[f] === 'skip'), quiet = blind && u !== 'emergency' && u !== 'urgent';   // an urgent rule (for example, a newborn puppy) still wins
  if (blind) rk = {list: [], nul: rk.nul}; if (quiet) u = 'check';
  // a danger sign answered "don't know": the site must not sound calm
  const unk = u === 'emergency' || blind ? [] : E.unchecked(a).map(f => E.M.features[f].text), unsure = unk.length > 0 && u !== 'urgent';
  if (unsure) u = 'check';
  last = {u, head: quiet ? t.blindHead : unsure ? t.unkHead : E.M.heads[u], fl, rk, blind, quiet, unk};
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
  frame(n, Math.max(n, max), `${t[st.mod]}. ${t.q} ${n} ${t.upTo} ${max}`, f.text, b, `<button class="link" ${at('skip')}>${t.dk}</button>`, (screening ? t.screening : '') + t.notDx);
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
  const m = mod(), inf = x.other || m.info[x.id] || m.def || {confirm: '', home: ''}, w = x.other ? [] : why(x.id), pct = Math.round(100 * x.w);
  return `<details class="cause"${i ? '' : ' open'}><summary><span>${esc(x.other ? x.other.name : x.name)}</span><span>${pct}%</span><span class="bar"><i style="width:${pct}%"></i></span></summary>
<div class="det">${x.other ? `<h3>${t.means}</h3><p>${esc(x.other.text)}</p>` : ''}${w.length ? `<h3>${t.why}</h3><ul>${w.map(s => `<li>${esc(s)}</li>`).join('')}</ul>` : ''}
<h3>${t.doNow.replace(/:$/, '')}</h3><p>${esc(inf.home)}</p><h3>${t.vetChecks.replace(/:$/, '')}</h3><p>${esc(inf.confirm)}</p>${x.other ? '' : srcInfo(x.id)}</div></details>`;
}
// The urgency always comes first, whatever the ranking says.
function result() {
  const {u, head, fl, rk, blind, quiet, unk} = last, m = mod(), hot = u === 'emergency' || u === 'urgent';
  // "another cause" is a row like the others, in its place by percentage
  const rows = rk.early || rk.nul < 0.03 ? rk.list : [...rk.list, {id: m.nul, w: rk.nul, other: m.set.urgency === 'assess' ? t.nulAnemia : t.nulOther}].sort((x, y) => y.w - x.w);
  V.innerHTML = `<div class="wrap pad"><div class="verdict u-${u}"><div class="qtop"><button class="link" data-a="back">${t.back}</button><span>${t[st.mod]}</span></div>
<h1 tabindex="-1">${esc(head)}</h1>${quiet ? `<p>${t.blindP}</p>` : ''}${fl.map(f => `<p>${esc(f.message)}</p>`).join('')}${unk.length ? `<p>${u === 'urgent' ? t.unkHot : t.unkP}</p><ul class="tips">${unk.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
${hot || unk.length ? `<button class="btn" data-go="clinics">${t.findClinicNow}</button>` : ''}</div>
<div class="cols"><section class="card">${blind ? `<h2>${t.blindT}</h2><p class="small" style="margin-top:6px">${t.blindSub}</p><ul class="rows">${t.look.map(([h, x]) => `<li><h3>${h}</h3><p>${x}</p></li>`).join('')}</ul><p class="note">${t.blindSos}</p><button class="btn" style="margin-top:20px" data-a="again">${t.again}</button>` : `<h2>${t.likely}</h2><p class="small" style="margin-top:6px">${rk.list.length ? t.likelySub : rk.early ? t.noRankEmerg : t.noCause}</p>
${rk.list.length && rk.list[0].w < 0.5 ? `<p class="note">${t.lowConf}</p>` : ''}
${rows.map(cause).join('')}
`}</section>
<aside class="card side">${hot ? '' : `<button class="btn" data-go="clinics">${t.findClinic}</button>`}<button class="btn line" data-a="home">${t.restart}</button>${savedNote()}<h2>${t.answersT}</h2>${answersHTML()}<p class="small">${t.proto}</p></aside></div></div>`;
}

async function clinics() {
  try { CLIN = await loadData('clinics'); } catch (e) { CLIN = null; }
  if (VIEWS.now !== 'clinics') return;
  const C = (CLIN && CLIN.clinics) || [], q = encodeURIComponent((CLIN && CLIN.map_search) || 'veterinary clinic Tashkent');
  const maps = `<div class="maps"><a class="btn${C.length ? ' line' : ''}" target="_blank" rel="noopener" href="https://yandex.uz/maps/?text=${q}">${t.yandex}</a><a class="btn line" target="_blank" rel="noopener" href="https://www.google.com/maps/search/${q}">${t.google}</a></div>`;
  const tel = p => `<a class="btn" href="tel:${esc(p.replace(/[^+0-9]/g, ''))}">${esc(p)}</a>`;
  V.innerHTML = `<div class="wrap pad"><div class="card solo"><h1>${t.clinics}</h1><p>${!C.length ? t.clinicsNote : C.every(c => c.checked) ? t.clinicsNoteFull : t.clinicsNoteWeb}</p>
${C.length ? `<ul class="rows">${C.map(c => `<li><h3>${esc(c.name)}${c['24h'] ? `, ${t.h24}` : ''}</h3><p>${esc(c.address || '')}</p>${c['24h'] ? '' : `<p class="small">${esc(c.hours || '')}</p>`}<div class="maps">${(c.phones || [c.phone]).filter(Boolean).map(tel).join('')}${c.map ? `<a class="btn line" href="${esc(c.map)}" target="_blank" rel="noopener">${t.onMap}</a>` : ''}</div></li>`).join('')}</ul><h2>${t.moreMap}</h2>` : ''}${maps}</div></div>`;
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
    else if (a === 'again') { st = {mod: st.mod, answers: {age_class: st.answers.age_class}, order: []}; step(true); }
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
