// Home page and "About the project". Texts for both languages are in TXT and ABOUT.
(() => {
const TXT = {
 ru: {title: 'Главная', h1: 'Что беспокоит собаку?', lead: 'Ответьте на несколько вопросов о том, что вы видите, и узнайте, как скоро нужно к врачу.', tag: 'Проверить<br>симптомы',
  sos: 'Тяжело дышит, упала или сильно кровоточит? Сразу везите к врачу.', sosBtn: 'Найти клинику',
  toxH: 'Собака что-то съела?', toxB: 'Проверить дозу', by: {grams: 'по весу', pieces: 'по ягодам', tablets: 'по таблеткам'}, foods: {choc_dark: 'Шоколад', grapes: 'Виноград', onion: 'Лук', ibu: 'Ибупрофен'},
  months: ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'], chkH: m => 'Осмотр за ' + m.toLowerCase(), days: 'ПВСЧПСВ', chkP: '10 минут дома, раз в месяц.', chkB: 'Начать осмотр',
  profH: 'Для врача', name: 'Кличка', kg: 'Вес', kgU: ' кг', last: 'Жалоба', none: 'не указано', profB: 'Открыть паспорт'},
 en: {title: 'Home', h1: 'What’s wrong with your dog?', lead: 'Answer a few questions about what you see and find out how soon to see a vet.', tag: 'Check<br>symptoms',
  sos: 'Struggling to breathe, collapsed or bleeding heavily? Go to a vet right away.', sosBtn: 'Find a clinic',
  toxH: 'Did it eat something?', toxB: 'Check the dose', by: {grams: 'by weight', pieces: 'per berry', tablets: 'per tablet'}, foods: {choc_dark: 'Chocolate', grapes: 'Grapes', onion: 'Onion', ibu: 'Ibuprofen'},
  months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], chkH: m => m + ' check-up', days: 'MTWTFSS', chkP: 'Ten minutes at home, once a month.', chkB: 'Start the check-up',
  profH: 'For the vet', name: 'Name', kg: 'Weight', kgU: ' kg', last: 'Complaint', none: 'not given', profB: 'Open the passport'}
};
const ABOUT = {
 ru: `<h1>О проекте</h1>
 <p>Ежедневный помощник для владельца собаки. Он помогает понять, на какую причину больше всего похожи признаки, которые видит владелец, и что делать дальше. Предупреждения об опасных признаках всегда показываются первыми.</p>
 <section><h2>Что внутри</h2><ul>
 <li><b>Симптомы:</b> владелец выбирает, что беспокоит. Программа задаёт несколько вопросов и показывает самые вероятные причины, почему она так думает, что проверит врач и что можно сделать дома.</li>
 <li><b>Проверить:</b> домашний осмотр раз в месяц плюс сезонные пункты (клещи, блохи, жара, холод).</li>
 <li><b>Съел что-то?:</b> оценка опасности съеденного с расчётом дозы на вес собаки.</li><li><b>Профиль:</b> напоминания о прививках и обработках и сводка для врача, куда сами попадают результаты всех модулей.</li></ul></section>
 <section><h2>Как это работает</h2><p>Байесовская модель: у каждой причины есть начальная вероятность, и каждый ответ её пересчитывает. Следующим идёт вопрос, который лучше всего разделяет оставшиеся причины. Опасные признаки проверяются отдельными правилами, и они важнее подсчёта.</p></section>
 <section><h2>Честно об ограничениях</h2><ul>
 <li>Это любительский проект, основанный на ветеринарной литературе. Он не ставит диагноз и не заменяет ветеринара. Если вам кажется, что собаке плохо, лучше сходить к ветеринару, чем не сходить.</li>
 <li>Модуль «Бледные дёсны, кровь» основан на опубликованных исследованиях и экспертных оценках. Его ещё нужно проверить на реальных случаях из клиник.</li>
 <li>Модули «Зуд, кожа, уши», «Рвота и понос», «Хромота», «Не ест, вялость» и «Глаза», сезоны и пороги доз — предварительные оценки. Ветеринар их ещё не проверил.</li>
 <li>Список проверенных клиник ещё собирается; пока есть поиск клиник на карте.</li></ul></section>`,
 en: `<h1>About the project</h1>
 <p>A daily helper for dog owners. It works out which likely cause best matches the signs an owner can see, and what to do next. Danger signs always come first.</p>
 <section><h2>What's inside</h2><ul>
 <li><b>Symptoms:</b> the owner picks a complaint. The app asks a few questions, then shows the most likely causes, why it thinks so, what a vet will check, and what to do at home.</li>
 <li><b>Check:</b> a monthly home check-up plus seasonal items (ticks, fleas, heat, cold).</li>
 <li><b>Ate something?:</b> checks how dangerous the eaten food or medicine is, using a dose-per-weight calculation.</li><li><b>Profile:</b> vaccine and parasite reminders, and a summary for the vet that collects the results of all modules automatically.</li></ul></section>
 <section><h2>How it works</h2><p>A Bayesian model. Each cause starts with a prior probability, and every answer updates it. The next question is the one that best separates the remaining causes. Separate red-flag rules catch danger signs and override the ranking.</p></section>
 <section><h2>Honest limits</h2><ul>
 <li>This is an amateur project based on veterinary literature. It does not diagnose and does not replace a vet. If you think your dog is unwell, it is better to see a vet than not to.</li>
 <li>The pale gums and bleeding module is built from published studies and expert estimates. It has not yet been validated on real clinic cases.</li>
 <li>The skin and ears, vomiting and diarrhea, limping, not eating and lethargy, and eyes modules, the seasons and the dose thresholds are preliminary estimates. A vet has not reviewed them yet.</li>
 <li>The list of checked clinics is still being collected; for now there is a map search.</li></ul></section>`
};
// The four foods on the card: ids from data/toxins.json and how the amount is entered.
const FOODS = [['choc_dark', 'grams'], ['grapes', 'pieces'], ['onion', 'grams'], ['ibu', 'tablets']];
function calendar(t) {
  const now = new Date(), y = now.getFullYear(), m = now.getMonth(), first = (new Date(y, m, 1).getDay() + 6) % 7, n = new Date(y, m + 1, 0).getDate();
  const cells = [...Array(first).fill(''), ...Array.from({length: n}, (_, i) => i + 1 === now.getDate() ? `<b>${i + 1}</b>` : i + 1)]; let h = '';
  for (let i = 0; i < cells.length; i += 7) h += `<tr>${cells.slice(i, i + 7).map(c => `<td>${c}</td>`).join('')}</tr>`;
  return `<table aria-hidden="true"><tr>${[...t.days].map(d => `<th>${d}</th>`).join('')}</tr>${h}</table>`;
}
VIEWS.home = {
  title: () => TXT[LANG].title,
  show(el) {
    const t = TXT[LANG], P = readStore(PROF_KEY), H = loadHist();
    el.innerHTML = `<div class="wrap"><div class="sos"><span>${t.sos}</span><button class="btn" data-go="clinics">${t.sosBtn}</button></div>
<section class="hero"><h1>${t.h1}</h1><div class="scene"><p>${t.lead}</p><button class="tag" data-go="symptoms">${t.tag}</button></div></section></div>
<div data-horizon><div class="wrap cards">
<section class="card c-food"><h2>${t.toxH}</h2><ul class="foods more">${FOODS.map(([id, by]) => `<li><button data-go="food" data-m="${id}">${t.foods[id]}<span>${t.by[by]}</span></button></li>`).join('')}</ul><button class="btn" data-go="food">${t.toxB}</button></section>
<section class="card c-month"><i></i><i></i><h2>${t.chkH(t.months[new Date().getMonth()])}</h2><div class="more">${calendar(t)}<p>${t.chkP}</p></div><button class="btn" data-go="checkup">${t.chkB}</button></section>
<section class="card c-vet"><div class="inner"><h2>${t.profH}</h2><div class="mini more"><div class="photo"><img src="img/dog.png" alt=""></div><dl><dt>${t.name}</dt><dd>${esc(P.name || t.none)}</dd><dt>${t.kg}</dt><dd>${P.kg ? esc(P.kg) + t.kgU : t.none}</dd><dt>${t.last}</dt><dd>${H.symptoms ? esc(H.symptoms.module) : t.none}</dd></dl></div><button class="btn" data-go="profile">${t.profB}</button></div></section></div></div>`;
  }
};
VIEWS.about = {title: () => LANG === 'ru' ? 'О проекте' : 'About the project', show(el) { el.innerHTML = `<div class="wrap pad"><div class="card solo narrow about">${ABOUT[LANG]}</div></div>`; }};
})();
