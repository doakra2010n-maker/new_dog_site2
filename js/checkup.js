// Just checking: monthly home check-up. Items and seasons: data/checkup.json.
(() => {
const TXT={
 ru:{months:['Янв','Фев','Мар','Апр','Май','Июн','Июл','Авг','Сен','Окт','Ноя','Дек'],ok:'Норма',bad:'Что-то нашёл',na:'Не смог',
  title:'Чек-ап',intro:'Короткая проверка дома, 5–10 минут. Помогает заметить болезнь раньше, чем она изменит поведение собаки. Делайте раз в месяц, а сезонное — после прогулок.',
  of:'из',season:'Сейчас сезон',monthly:'Каждый месяц',done:'Готово',disc:'Сезоны указаны предварительно; их нужно уточнить у ветеринаров Ташкента. Это не диагноз.',
  sum:'Итог чек-апа',nOk:'норма',nBad:'находки',nNa:'не проверено',todo:'Что делать',allOk:'Ничего тревожного не найдено. Следующая полная проверка через месяц.',
  diary:'📒 Дневник',diaryTxt:'Скоро здесь будет история всех проверок с датами: через несколько месяцев будет видно, что изменилось (вес, шишки, цвет дёсен).',
  part:(a,b)=>`Проверено ${a} из ${b}. Среди проверенного ничего тревожного, но вывод делать рано.`,left:'Осталось проверить',none:'Пока ничего не проверено. Вернитесь к списку, когда собака будет рядом. Если вас что-то беспокоит, пройдите «Симптомы».',back:'Назад к списку',proto:'Учебный прототип. Не заменяет ветеринара.'},
 en:{months:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],ok:'Normal',bad:'Found something',na:"Couldn't check",
  title:'Just checking',intro:"A short home check-up, 5–10 minutes. It helps notice illness before it changes the dog's behavior. Do it once a month, and the seasonal items after walks.",
  of:'of',season:'In season now',monthly:'Every month',done:'Done',disc:'Seasons are preliminary and need to be confirmed with Tashkent vets. This is not a diagnosis.',
  sum:'Check-up summary',nOk:'normal',nBad:'findings',nNa:'not checked',todo:'What to do',allOk:'Nothing worrying found. Next full check in a month.',
  diary:'📒 Diary',diaryTxt:'Coming soon: a history of all check-ups with dates, so after a few months you can see what changed (weight, lumps, gum color).',
  part:(a,b)=>`${a} of ${b} checked. Nothing worrying among them, but it is too early to say all is well.`,left:'Still to check',none:'Nothing has been checked yet. Come back to the list when the dog is with you. If something worries you, use Symptoms.',back:'Back to the list',proto:'Educational prototype. Does not replace a vet.'}};
// Uzbek (Latin letters)
TXT.uz = {months: ["Yan", "Fev", "Mar", "Apr", "May", "Iyn", "Iyl", "Avg", "Sen", "Okt", "Noy", "Dek"], ok: "Me’yorda", bad: "Nimadir topdim", na: "Tekshira olmadim",
  title: "Chek-ap", intro: "Uyda 5–10 daqiqalik qisqa tekshiruv. Kasallikni u itning xulqini o‘zgartirishidan oldin payqashga yordam beradi. Oyiga bir marta, mavsumiy bandlarni esa sayrdan keyin bajaring.",
  of: "/", season: "Hozir mavsumi", monthly: "Har oy", done: "Tayyor", disc: "Mavsumlar dastlabki ma’lumot, ularni Toshkent veterinarlari bilan aniqlashtirish kerak. Bu tashxis emas.",
  sum: "Chek-ap natijasi", nOk: "me’yorda", nBad: "topilma", nNa: "tekshirilmagan", todo: "Nima qilish kerak", allOk: "Xavotirli narsa topilmadi. Keyingi to‘liq tekshiruv bir oydan keyin.",
  diary: "📒 Kundalik", diaryTxt: "Tez orada bu yerda barcha tekshiruvlar tarixi sanalari bilan bo‘ladi: bir necha oydan keyin nima o‘zgargani ko‘rinadi (vazn, shishlar, milk rangi).",
  part: (a, b) => `${b} tadan ${a} tasi tekshirildi. Ular orasida xavotirli narsa yo‘q, lekin xulosa qilishga hali erta.`, left: "Tekshirish qoldi", none: "Hozircha hech narsa tekshirilmagan. It yoningizda bo‘lganda ro‘yxatga qayting. Sizni biror narsa xavotirga solsa, “Belgilar” bo‘limidan o‘ting.", back: "Ro‘yxatga qaytish", proto: "O‘quv prototipi. Veterinar o‘rnini bosmaydi."};
let t, V, ITEMS = [], month = new Date().getMonth() + 1, st = {}, summary = false;
const list = () => ITEMS.filter(x => !x.months || x.months.includes(month));
function item(x) {
  const s = st[x.id], b = (v, tx) => `<button class="${v}" aria-pressed="${s === v}" data-a="set" data-id="${x.id}" data-v="${v}">${tx}</button>`;
  return `<li><div><h3>${esc(x.title)}</h3><p>${esc(x.how_to_check)}</p></div><div class="seg">${b('ok', t.ok)}${b('bad', t.bad)}${b('na', t.na)}</div>${s === 'bad' ? `<p class="found">${esc(x.if_found)}</p>` : ''}</li>`;
}
function main() {
  const L = list(), n = L.filter(x => st[x.id]).length, se = L.filter(x => x.months), al = L.filter(x => !x.months);
  V.innerHTML = `<div class="wrap pad"><div class="card solo" style="max-width:1080px"><h1>${t.title}</h1><p style="margin-top:-12px" class="measure">${t.intro}</p>
<div class="months">${t.months.map((m, i) => `<button data-a="mon" data-v="${i + 1}" aria-pressed="${i + 1 === month}">${m}</button>`).join('')}</div>
${se.length ? `<h2>${t.season}</h2><ul class="items">${se.map(item).join('')}</ul>` : ''}
<h2>${t.monthly}</h2><ul class="items">${al.map(item).join('')}</ul>
<div class="donebar"><span>${n} ${t.of} ${L.length}</span><div class="bar"><i style="width:${Math.round(100 * n / L.length)}%"></i></div><button class="btn" data-a="done">${t.done}</button></div>
<p class="small measure" style="margin-top:18px">${t.disc}</p></div></div>`;
}
function done() {
  const L = list(), bad = L.filter(x => st[x.id] === 'bad'), ok = L.filter(x => st[x.id] === 'ok').length, na = L.length - ok - bad.length;
  V.innerHTML = `<div class="wrap pad"><div class="solo verdict u-${bad.length ? 'urgent' : ok === L.length ? 'watch' : 'check'}"><h1>${t.sum}</h1><dl class="nums"><div><dd>${ok}</dd><dt>${t.nOk}</dt></div><div><dd>${bad.length}</dd><dt>${t.nBad}</dt></div><div><dd>${na}</dd><dt>${t.nNa}</dt></div></dl></div>
<div class="card solo">${bad.length ? `<h2>${t.todo}</h2><ul class="rows">${bad.map(x => `<li><h3>${esc(x.title)}</h3><p>${esc(x.if_found)}</p></li>`).join('')}</ul>` : `<h2>${ok === L.length ? t.allOk : ok ? t.part(ok, L.length) : t.none}</h2>`}
${na && na < L.length ? `<h2 style="margin-top:26px">${t.left}</h2><ul class="tips">${L.filter(x => st[x.id] !== 'ok' && st[x.id] !== 'bad').map(x => `<li>${esc(x.title)}</li>`).join('')}</ul>` : ''}
${savedNote()}<button class="btn" style="margin-top:18px" data-a="again">${t.back}</button><p class="small" style="margin-top:16px">${t.proto}</p></div></div>`;
}
VIEWS.checkup = {
  title: () => t.title, lang() { t = TXT[LANG]; },
  async show(el) { V = el; ITEMS = (await loadData('checkup')).items; if (VIEWS.now === 'checkup') summary ? done() : main(); },
  click(el, a) {
    if (a === 'mon') { month = +el.dataset.v; main(); }
    else if (a === 'set') { const {id, v} = el.dataset; st[id] = st[id] === v ? undefined : v; main(); }
    else if (a === 'again') { summary = false; main(); scrollTo(0, 0); return; }
    else if (a === 'done') {
      const L = list(), bad = L.filter(x => st[x.id] === 'bad'), ok = L.filter(x => st[x.id] === 'ok').length;
      saveResult('check', {findings: bad.map(x => x.title), ok, notChecked: L.length - ok - bad.length}); summary = true; done(); scrollTo(0, 0); return;
    } else return;
    const same = [...V.querySelectorAll(`[data-a="${a}"]`)].find(b => b.dataset.v === el.dataset.v && b.dataset.id === el.dataset.id); if (same) same.focus({preventScroll: true});
  }
};
})();
