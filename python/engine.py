"""
Движок Canine Triage на Python — та же логика, что в js/engine.js на сайте.
Он читает те же файлы data/skin.json и data/anemia.json и даёт те же проценты.

Запуск (из папки python/):
    python3 engine.py            # модуль «Зуд, кожа, уши»
    python3 engine.py anemia     # модуль «Бледные дёсны, кровь»
    python3 engine.py gi         # модуль «Рвота и понос»
    python3 engine.py limp       # «Хромота»;  lethargy — «Не ест, вялость»;  eyes — «Глаза»
    python3 engine.py skin en    # то же на английском

Идея в трёх шагах:
  1. У каждой причины есть начальная вероятность (prior).
  2. Каждый ответ пересчитывает вероятности по формуле Байеса.
  3. Следующим задаётся вопрос, который сильнее всего уменьшает неопределённость
     (информационный выигрыш). Опасные признаки проверяются отдельными правилами.
"""
import json
import math
import sys
from pathlib import Path

DATA = Path(__file__).resolve().parent.parent / "data"


# ---------------------------------------------------------------- загрузка данных
def localize(x, lang):
    """В JSON тексты хранятся как {"ru": ..., "en": ..., "uz": ...}. Оставляем один язык."""
    if isinstance(x, list):
        return [localize(v, lang) for v in x]
    if isinstance(x, dict):
        if {"ru", "en"} <= set(x):
            return x.get(lang, x["en"])
        return {k: localize(v, lang) for k, v in x.items()}
    return x


def load_module(name, lang="ru"):
    with open(DATA / f"{name}.json", encoding="utf-8") as f:
        return localize(json.load(f), lang)


# ---------------------------------------------------------------- движок
class Engine:
    def __init__(self, data):
        s = data["settings"]
        self.data = data
        self.w = s["w"]                  # «смягчение» вероятностей: p ** w (w = 0.7)
        self.min_gain = s["min_gain"]    # если вопрос почти ничего не даёт, перестаём спрашивать
        self.questions = data["questions"]
        self.diseases = data["diseases"]
        self.screening = data.get("screening", [])   # опасные признаки спрашиваем первыми
        self.red_flags = data.get("red_flags", [])
        self.clusters = data.get("clusters", {})
        self.heads = data.get("heads", {})
        self.assess_cfg = data.get("assess")
        self.msgs = data.get("msgs", {})

        # Возможные ответы на каждый вопрос: да/нет или варианты.
        self.outcomes = {}
        for q_id, q in self.questions.items():
            q.setdefault("options", {})
            q.setdefault("ask_if", {})
            q.setdefault("parent", None)
            self.outcomes[q_id] = ["yes", "no"] if q["kind"] == "binary" else list(q["options"])

        # lik[болезнь][вопрос][ответ] = P(ответ | болезнь)
        # В JSON для вопросов да/нет хранится одно число — P(да). P(нет) = 1 - P(да).
        self.lik, self.lik_eff = {}, {}
        for d in self.diseases:
            self.lik[d["id"]], self.lik_eff[d["id"]] = {}, {}
            for q_id, v in d["p"].items():
                table = {"yes": v, "no": 1 - v} if isinstance(v, (int, float)) else v
                self.lik[d["id"]][q_id] = table
                # Смягчение: p ** 0.7. Так одна ошибка владельца не «убивает» правильную причину.
                self.lik_eff[d["id"]][q_id] = {o: p ** self.w for o, p in table.items()}

    # --- шаг 1: начальные вероятности
    @staticmethod
    def normalize(w):
        total = sum(w.values())
        return {k: (v / total if total > 0 else 1 / len(w)) for k, v in w.items()}

    def initial(self):
        return self.normalize({d["id"]: d["prior"] for d in self.diseases})

    # --- шаг 2: формула Байеса для одного ответа
    def observe(self, post, q_id, answer):
        """новая P(болезнь) ∝ старая P(болезнь) × P(ответ | болезнь).
        Считаем в логарифмах, чтобы маленькие числа не превратились в ноль."""
        logs = {}
        for d, p in post.items():
            logs[d] = -math.inf if p <= 0 else math.log(p) + math.log(self.lik_eff[d][q_id][answer])
        top = max(logs.values())
        return self.normalize({d: (math.exp(v - top) if math.isfinite(v) else 0) for d, v in logs.items()})

    def replay(self, answers):
        """Пересчитать вероятности по всем ответам по порядку. «Не знаю» (skip) пропускаем."""
        p = self.initial()
        for q_id, a in answers.items():
            if a == "skip" or q_id not in self.questions:
                continue
            q = self.questions[q_id]
            if q["parent"] and answers.get(q["parent"]) != "yes":
                continue
            p = self.observe(p, q_id, a)
        return p

    # --- шаг 3: какой вопрос задать следующим
    def eligible(self, q_id, answers):
        """Можно ли сейчас задать этот вопрос."""
        q = self.questions[q_id]
        if q.get("mode") in ("auto", "clinical") or q_id in answers:
            return False
        if q["parent"] and answers.get(q["parent"]) != "yes":   # уточняющий вопрос только после «да»
            return False
        return all(answers.get(k) in allowed for k, allowed in q["ask_if"].items())

    @staticmethod
    def entropy(probs):
        """Неопределённость (энтропия Шеннона): чем больше, тем меньше мы знаем."""
        return -sum(p * math.log(p) for p in probs if p > 0)

    def gain(self, post, q_id):
        """Насколько в среднем уменьшится неопределённость, если задать этот вопрос."""
        h0 = self.entropy(post.values())
        expected = 0.0
        for o in self.outcomes[q_id]:
            p_o = sum(post[d] * self.lik[d][q_id][o] for d in post)   # вероятность услышать ответ o
            if p_o <= 0:
                continue
            raw = [post[d] * self.lik_eff[d][q_id][o] for d in post]
            t = sum(raw)
            expected += p_o * self.entropy([x / t for x in raw])
        return max(0.0, h0 - expected)

    # --- какие опасные признаки ещё не выяснены
    LEVEL = {"emergency": 2, "urgent": 1}

    def _state(self, answers, cond):
        """Состояние одного условия правила: yes, no, skip («не знаю») или open (ещё не спросили)."""
        q, _, o = cond.partition("=")
        f = self.questions[q]
        if q in answers:
            return ("skip" if answers[q] == "skip" else "yes" if answers[q] == (o or "yes") else "no"), q
        if f.get("mode") in ("auto", "clinical"):
            return "no", q
        needs = ([(f["parent"], ["yes"])] if f["parent"] else []) + list(f["ask_if"].items())
        for k, ok in needs:
            if k not in answers:
                return "open", k
            if answers[k] == "skip":
                return "skip", k
            if answers[k] not in ok:
                return "no", q
        return "open", q

    def live_rules(self, answers):
        """Срочные и экстренные правила, которые ещё могут сработать и повысить срочность."""
        now = max([self.LEVEL.get(r["level"], 0) for r in self.flags(answers)] + [0])
        out = []
        for r in self.red_flags:
            lv = self.LEVEL.get(r["level"], 0)
            if lv <= now:
                continue
            all_ = [self._state(answers, c) for c in r.get("all") or []]
            any_ = [self._state(answers, c) for c in r.get("any") or []]
            if any(s == "no" for s, _ in all_) or (any_ and all(s == "no" for s, _ in any_)):
                continue
            out.append((lv, all_ + ([] if any(s == "yes" for s, _ in any_) else any_)))
        return [conds for _, conds in sorted(out, key=lambda x: -x[0])]

    def danger_question(self, answers):
        for conds in self.live_rules(answers):
            for s, q in conds:
                if s == "open":
                    return q
        return None

    def unchecked(self, answers):
        """Вопросы об опасных признаках с ответом «не знаю», из-за которых срочность не выяснена."""
        return list(dict.fromkeys(q for conds in self.live_rules(answers) for s, q in conds if s == "skip"))

    def next_question(self, post, answers):
        for q_id in self.screening:                      # сначала опасные признаки
            if self.eligible(q_id, answers):
                return q_id, "screening"
        q_id = self.danger_question(answers)             # потом остальные вопросы, от которых зависит срочность
        if q_id:
            return q_id, "danger"
        cands = [q for q in self.questions if self.eligible(q, answers)]
        if not cands:
            return None, "no_questions"
        # при равном выигрыше порядок такой же, как на сайте
        cands.sort(reverse=True)
        best = max(cands, key=lambda q: self.gain(post, q))
        if self.gain(post, best) < self.min_gain:
            return None, "low_gain"
        return best, "information_gain"

    # --- правила опасных признаков (они важнее вероятностей)
    @staticmethod
    def _holds(answers, cond):
        q, _, o = cond.partition("=")
        return answers.get(q) == (o or "yes")

    def flags(self, answers):
        hit = [r for r in self.red_flags
               if all(self._holds(answers, c) for c in r.get("all", []))
               and (any(self._holds(answers, c) for c in r["any"]) if r.get("any") else True)]
        return sorted(hit, key=lambda r: 0 if r["level"] == "emergency" else 1)

    # --- итог
    def ranking(self, post):
        """Сортировка причин. Похожие причины (clusters) складываются в одну строку."""
        member_of = {m: c for c, v in self.clusters.items() for m in v["members"]}
        groups = {}
        for d, p in post.items():
            groups.setdefault(member_of.get(d, d), []).append(p)
        names = {d["id"]: d["name"] for d in self.diseases}
        out = [(c, self.clusters[c]["name"] if c in self.clusters else names[c], sum(ps)) for c, ps in groups.items()]
        return sorted(out, key=lambda x: -x[2])

    def urgency(self, answers, level):
        fl = {r["level"] for r in self.flags(answers)}
        if level == "emergency" or "emergency" in fl:
            u = "emergency"
        elif "urgent" in fl:
            u = "urgent"
        elif level in ("possible", "unclear"):
            u = "check"
        else:
            u = "watch"
        heads = dict(self.heads, **((self.assess_cfg or {}).get("headlines", {})))
        return u, heads.get(u)

    def assess(self, answers, post):
        """Только для модуля анемии: решает, насколько всё серьёзно."""
        c = self.assess_cfg
        if any(r["level"] == "emergency" for r in self.flags(answers)):
            return self.urgency(answers, "emergency")
        markers = any(answers.get(f) == "yes" for f in c["core_markers"])
        gate_no = all(answers.get(f) == "no" for f in c["gate_questions"])
        if gate_no and not markers:
            level = "no_core_signs"
        else:
            others = [p for cid, _, p in self.ranking(post) if cid != c["null_class"]]
            top = max(others) if others else 0
            if post.get(c["null_class"], 0) >= c["low_concern_p"]:
                level = "low_concern"
            elif top < c["unclear_top_p"]:
                level = "unclear"
            else:
                level = "possible"
        return self.urgency(answers, level)


# ---------------------------------------------------------------- один полный опрос (как на сайте)
def run(engine, answer_fn, age="adult"):
    """answer_fn(q_id, question) -> 'yes' / 'no' / вариант / 'skip'. Возвращает итог."""
    s = engine.data["settings"]
    null = s["null_class"]
    answers, order = {"age_class": age}, []
    while True:
        post = engine.replay(answers)
        fl = engine.flags(answers)
        top = max(p for d, p in post.items() if d != null)
        early = (s.get("stop_when_top_cause_reaches") is not None
                 and len(order) >= s["min_answers_before_stop"] and top >= s["stop_when_top_cause_reaches"])
        q_id, reason = engine.next_question(post, answers)
        must = reason in ("screening", "danger")         # пока не выяснены опасные признаки, опрос не заканчивается
        if any(r["level"] == "emergency" for r in fl) or not q_id or (not must and (len(order) >= s["max_questions"] or early)):
            break
        answers[q_id] = answer_fn(q_id, engine.questions[q_id])
        order.append(q_id)
    if s["urgency"] == "assess":
        u, head = engine.assess(answers, post)
        rank = engine.ranking(post)
    else:
        # самый срочный уровень среди сработавших правил; если ни одно не сработало — default_urgency
        levels = {r["level"] for r in fl}
        u = next((x for x in ("emergency", "urgent", "check") if x in levels), s.get("default_urgency", "check"))
        head = engine.heads[u]
        names = {d["id"]: d["name"] for d in engine.diseases}
        rank = sorted(((d, names[d], p) for d, p in post.items()), key=lambda x: -x[2])
    shown = [r for r in rank if r[0] != null and r[2] >= 0.03][:4]
    if s["urgency"] != "assess" and u == "emergency" and len(order) < s["min_answers_before_stop"]:
        shown = []   # опасный признак нашли в самом начале: причину не угадываем, сразу к врачу
    nul = next((r[2] for r in rank if r[0] == null), 0)
    return {"urgency": u, "headline": head, "flags": [r["message"] for r in fl],
            "top": [(name, round(100 * p)) for _, name, p in shown], "other": round(100 * nul), "answers": answers, "order": order,
            "ids": [r[0] for r in shown], "unchecked": engine.unchecked(answers)}


def ask_in_terminal(q_id, q):
    print("\n" + q["text"])
    if q["kind"] == "binary":
        opts = [("yes", "да / yes"), ("no", "нет / no")]
    else:
        opts = list(q["options"].items())
    opts.append(("skip", "не знаю / don't know"))
    for i, (_, label) in enumerate(opts, 1):
        print(f"  {i}. {label}")
    while True:
        a = input("> ").strip()
        if a.isdigit() and 1 <= int(a) <= len(opts):
            return opts[int(a) - 1][0]


if __name__ == "__main__":
    module = sys.argv[1] if len(sys.argv) > 1 else "skin"
    lang = sys.argv[2] if len(sys.argv) > 2 else "ru"
    eng = Engine(load_module(module, lang))
    res = run(eng, ask_in_terminal)
    print("\n=== " + str(res["headline"]))
    for m in res["flags"]:
        print("  ! " + m)
    if res["unchecked"] and res["urgency"] != "emergency":
        print("  ! Не удалось проверить опасные признаки, позвоните врачу / Danger signs not checked, call a vet:")
        for q in res["unchecked"]:
            print("      " + eng.questions[q]["text"])
    print("На что похоже / Most likely:")
    for name, pct in res["top"]:
        print(f"  {pct:3d}%  {name}")
    print(f"  Другое / other: {res['other']}%")
