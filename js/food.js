// Ate something? Toxic foods and dose thresholds: data/toxins.json. The dog's weight is shared with Profile.
(() => {
const TXT={
 ru:{toxTitle:'Собака что-то съела?',toxIntro:'Укажите, что и сколько. Приложение оценит, опасна ли доза для собаки такого веса.',what:'Что съела',dogKg:'Вес собаки, кг',
  grams:'Сколько, граммов',pieces:'Сколько ягод',tablets:'Сколько таблеток',mgTab:'Миллиграммов в одной таблетке',bar:'Плитка шоколада обычно весит 90–100 г.',check:'Оценить',
  toxDisc:'Пороги примерные, по ветеринарным справочникам, и ещё не проверены ветеринаром. Не вызывайте рвоту сами без указания врача. При любых сомнениях звоните ветеринару.',
  levels:{emergency:'ЭКСТРЕННО: везите к врачу сейчас',urgent:'СРОЧНО: звоните врачу прямо сейчас',call:'Позвоните врачу за советом',low:'Скорее всего неопасно'},
  err:'Укажите вес собаки и количество.',errKg:'Вес собаки должен быть от 0,5 до 100 кг.',units:{grams:' г',pieces:' шт.',tablets:' таб.'}},
 en:{toxTitle:'Did the dog eat something?',toxIntro:'Enter what and how much. The app estimates whether the dose is dangerous for a dog of this weight.',what:'What it ate',dogKg:"Dog's weight, kg",
  grams:'How much, grams',pieces:'How many grapes',tablets:'How many tablets',mgTab:'Milligrams per tablet',bar:'A chocolate bar usually weighs 90–100 g.',check:'Check',
  toxDisc:"Thresholds are approximate estimates from veterinary references and are not yet checked by a vet. Don't induce vomiting yourself without a vet's instruction. If in doubt, call a vet.",
  levels:{emergency:'EMERGENCY: take the dog to a vet now',urgent:'URGENT: call a vet right now',call:'Call a vet for advice',low:'Most likely not dangerous'},
  err:"Enter the dog's weight and the amount.",errKg:"The dog's weight must be between 0.5 and 100 kg.",units:{grams:' g',pieces:' pcs',tablets:' tab.'}}};
Object.assign(TXT.ru, {errMg: 'Укажите, сколько миллиграммов в одной таблетке: число больше 0.', wait: 'Результат появится здесь, когда вы нажмёте «Оценить».', clinic: 'Найти клинику сейчас'});
Object.assign(TXT.en, {errMg: 'Enter the milligrams in one tablet: a number above 0.', wait: 'The result appears here after you press Check.', clinic: 'Find a clinic now'});
Object.assign(TXT.ru, {src: 'Откуда эти данные:', noKg: 'Вес здесь не нужен: ответ одинаковый для любой собаки.', add: 'Добавить в сводку для врача'});
Object.assign(TXT.en, {src: 'Where this comes from:', noKg: 'Weight is not needed here: the answer is the same for any dog.', add: 'Add to the summary for the vet'});
// Uzbek (Latin letters)
TXT.uz = {toxTitle: "It nimadir yedimi?", toxIntro: "Nima va qancha yeganini kiriting. Sayt shu vazndagi it uchun doza xavfli yoki xavfli emasligini baholaydi.", what: "Nima yegan", dogKg: "Itning vazni, kg",
  grams: "Necha gramm", pieces: "Necha dona uzum", tablets: "Nechta tabletka", mgTab: "Bitta tabletkada necha milligramm", bar: "Bir plitka shokolad odatda 90–100 g bo‘ladi.", check: "Baholash",
  toxDisc: "Chegaralar taxminiy, veterinariya qo‘llanmalaridan olingan va hali veterinar tomonidan tekshirilmagan. Veterinar aytmasa, itni o‘zingiz qustirmang. Shubha bo‘lsa, veterinarga qo‘ng‘iroq qiling.",
  levels: {emergency: "O‘TA SHOSHILINCH: hozir veterinarga olib boring", urgent: "SHOSHILINCH: hoziroq veterinarga qo‘ng‘iroq qiling", call: "Maslahat uchun veterinarga qo‘ng‘iroq qiling", low: "Katta ehtimol bilan xavfli emas"},
  err: "Itning vazni va miqdorni kiriting.", errKg: "Itning vazni 0,5 dan 100 kg gacha bo‘lishi kerak.", units: {grams: " g", pieces: " dona", tablets: " tabl."},
  errMg: "Bitta tabletkada necha milligramm borligini kiriting: 0 dan katta son.", wait: "“Baholash” tugmasini bosganingizdan keyin natija shu yerda chiqadi.", clinic: "Hozir klinika topish",
  src: "Bu ma’lumotlar qayerdan:", noKg: "Bu yerda vazn kerak emas: javob har qanday it uchun bir xil.", add: "Veterinar uchun xulosaga qo‘shish"};
let t, V, SRC = {}, TOX = null, tf = {food: 'choc_dark', amt: '', mg: null}, shown = false, saved = false;
// Poisons, bones, xylitol and grapes have one answer whatever the dose, so it is shown right after the choice.
const instant = () => byId(TOX, tf.food).dose === 'none';
const kgNow = () => readStore(PROF_KEY).kg || '';
function setKg(v) { const p = readStore(PROF_KEY); p.kg = v; writeStore(PROF_KEY, p); }

// Dose = amount × mg per unit ÷ weight (or grams ÷ weight). The level is the last threshold whose "from" is not above the dose.
function calc() {
  const f = byId(TOX, tf.food), kg = parseFloat(kgNow()), a = parseFloat(tf.amt); let d = 0, dose = '';
  if (f.dose !== 'none' && !(kg > 0 && a >= 0 && tf.amt !== '')) return {err: t.err};
  if (f.dose !== 'none' && (kg < KG_MIN || kg > KG_MAX)) return {err: t.errKg};
  if (f.dose === 'mg_per_kg') { const mg = f.amount === 'tablets' ? parseFloat(tf.mg ?? f.mg_per_tablet_default) : f.mg_per_unit; if (!(mg > 0)) return {err: t.errMg}; d = a * mg / kg; dose = `≈ ${d.toFixed(f.amount === 'tablets' ? 0 : 1)} ${f.dose_label}`; }
  else if (f.dose === 'g_per_kg') { d = a * (f.raw_equivalent || 1) / kg; dose = `≈ ${d.toFixed(1)} ${f.dose_label}`; }
  let L = f.levels[0]; for (const l of f.levels) if (d >= l.from) L = l;
  return {lv: L.level, head: t.levels[L.level], msg: L.message, dose, food: f.name, amt: f.amount === 'none' || !(a > 0) ? '' : tf.amt + t.units[f.amount]};
}
// Sources under every answer: refs and basis in data/toxins.json.
function srcHTML() {
  const f = byId(TOX, tf.food), L = (f.refs || []).filter(x => SRC[x]).map(x => `<a href="${esc(SRC[x].url)}" target="_blank" rel="noopener">${esc(SRC[x].short)}</a>`);
  return L.length ? `<p class="small src"><b>${t.src}</b> ${L.join(', ')}. ${esc(f.basis || '')}</p>` : '';
}
const LV = {emergency: 'emergency', urgent: 'urgent', call: 'check', low: 'watch'};
function resHTML() {
  if (!shown && !instant()) return `<div class="answer empty"><p>${t.wait}</p></div>`;
  const r = calc(); if (r.err) return `<div class="answer empty"><p class="err">${r.err}</p></div>`;
  return `<div class="answer u-${LV[r.lv]}"><h2>${r.head}</h2>${r.dose ? `<p class="dose">${esc(r.dose)}</p>` : ''}<p>${esc(r.msg)}</p>${r.lv === 'low' ? '' : `<button class="btn" data-go="clinics">${t.clinic}</button>`}</div>${srcHTML()}${saved ? savedNote() : ''}`;
}
function draw() {
  const f = byId(TOX, tf.food), num = (id, lab, v, x = '') => `<label for="${id}">${lab}<input id="${id}" type="number" inputmode="decimal" min="${id === 'kg' ? KG_MIN : 0}" value="${esc(v)}" ${x}></label>`;
  V.innerHTML = `<div class="wrap pad"><div class="card solo" style="max-width:1080px"><h1>${t.toxTitle}</h1><p style="margin-top:-12px" class="measure">${t.toxIntro}</p><div class="split"><form id="toxf" novalidate>
<label for="food">${t.what}<select id="food">${TOX.map(x => `<option value="${x.id}"${tf.food === x.id ? ' selected' : ''}>${esc(x.name)}</option>`).join('')}</select></label>
${f.dose === 'none' && f.amount === 'none' ? '' : `<div class="pair">${f.dose === 'none' ? '' : num('kg', t.dogKg, kgNow(), `max="${KG_MAX}" step="any" aria-describedby="kgErr"`)}${f.amount === 'none' ? '' : num('amt', t[f.amount], tf.amt, 'step="any"')}</div>`}<p id="kgErr" class="err" role="status"></p>
${f.amount === 'tablets' ? num('mg', t.mgTab, tf.mg ?? f.mg_per_tablet_default, 'step="any"') : ''}
${f.hint || tf.food.startsWith('choc') ? `<p class="small">${f.hint ? esc(f.hint) : t.bar}</p>` : ''}
${f.dose === 'none' ? `<p class="small">${t.noKg}</p>` : ''}
<button class="btn${instant() ? ' line' : ''}">${instant() ? t.add : t.check}</button></form><div id="tres" aria-live="polite">${resHTML()}</div></div><p class="small measure">${t.toxDisc}</p></div></div>`;
}
VIEWS.food = {
  title: () => t.toxTitle, lang() { t = TXT[LANG]; },
  pick(id) { tf = {food: id, amt: '', mg: null}; shown = saved = false; },
  async show(el) { V = el; const d = await loadData('toxins'); TOX = d.substances; SRC = d.sources || {}; if (VIEWS.now === 'food') draw(); },
  input(el) {
    if (el.id === 'kg') this.kg(el); else if (el.id === 'amt' || el.id === 'mg') tf[el.id] = el.value; else return;
    if (shown || saved) { shown = saved = false; document.getElementById('tres').innerHTML = resHTML(); }   // never leave an old answer beside new numbers
  },
  kg(el, leaving) { const r = limitKg(el, leaving); setKg(r.kg); if (r.bad || !leaving) document.getElementById('kgErr').textContent = r.bad ? t.errKg : ''; },
  change(el) { if (el.id === 'kg') this.kg(el, true); if (el.id === 'food') { this.pick(el.value); draw(); document.getElementById('food').focus(); } },
  submit() { shown = true; const r = calc(); saved = !r.err; if (saved) saveResult('tox', r); const b = document.getElementById('tres'); b.innerHTML = resHTML(); if (b.getBoundingClientRect().top > innerHeight - 160) b.scrollIntoView({block: 'center'}); }
};
})();
