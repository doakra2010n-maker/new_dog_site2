"""
Проверка модели на смоделированных собаках.

Программа «придумывает» собаку: берёт случайную причину и отвечает на вопросы так, как подсказывают
вероятности из data/<модуль>.json. Потом проходит опрос и смотрит, угадал ли сайт причину.
Это показывает только, насколько модель согласна сама с собой, а не точность на настоящих собаках.

    python3 accuracy.py skin
"""
import random
import sys

from engine import Engine, load_module, run


def pick(rng, table):
    return rng.choices(list(table), weights=list(table.values()))[0]


def simulate(module, n=2000, seed=1):
    data = load_module(module)
    eng, rng = Engine(data), random.Random(seed)
    null = data["settings"]["null_class"]
    causes = [d for d in data["diseases"] if d["id"] != null]
    group = {m: c for c, v in eng.clusters.items() for m in v["members"]} if data["settings"]["urgency"] == "assess" else {}
    shown = first = top3 = missed = 0
    questions = []
    for _ in range(n):
        d = rng.choices(causes, weights=[x["prior"] for x in causes])[0]["id"]
        truth = {q: pick(rng, table) for q, table in eng.lik[d].items()}
        age = truth.get("age_class", "adult")
        res = run(eng, lambda q, _: truth[q], age)
        questions.append(len(res["order"]))
        # срочность, если бы на сайте ответили на все вопросы сразу
        full = {"age_class": age}
        for _ in range(3):                               # уточняющие вопросы открываются после основных
            for q in eng.questions:
                if eng.eligible(q, full):
                    full[q] = truth[q]
        hot = any(r["level"] in ("emergency", "urgent") for r in eng.flags(full))
        missed += hot and res["urgency"] not in ("emergency", "urgent")
        if res["ids"]:
            shown += 1
            first += res["ids"][0] == group.get(d, d)
            top3 += group.get(d, d) in res["ids"][:3]
    return {"dogs": n, "first": round(100 * first / shown), "top3": round(100 * top3 / shown)}, missed, sum(questions) / n, max(questions)


if __name__ == "__main__":
    name = sys.argv[1] if len(sys.argv) > 1 else "skin"
    acc, missed, mean_q, max_q = simulate(name)
    print(f"{name}: причина первая в {acc['first']}%, в первой тройке в {acc['top3']}% случаев; "
          f"пропущено срочных {missed} из {acc['dogs']}; вопросов в среднем {mean_q:.1f}, максимум {max_q}")
