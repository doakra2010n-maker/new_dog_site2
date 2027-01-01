# Canine Triage

**A free website that helps dog owners decide how soon their dog needs a vet.**

[Open the site](https://doakra2010n-maker.github.io/new_dog_site2/) · works on phone and computer · English, Russian and Uzbek · no account

![Home page: the question "What's wrong with your dog?" and a drawn dog with glasses looking out of the grass](docs/home.jpg)

> This is a student project based on veterinary literature. It does not diagnose and does not replace a vet. If you think your dog is unwell, it is better to see a vet than not to.

## Why I made it

Many dog owners in Uzbekistan can't easily reach a vet, and many illnesses are noticed late. I wanted something an owner can open at home, answer a few simple questions, and get a clear answer: go now, go today, go in the next few days, or watch at home.

## What you can do with it

| Section | What it does |
|---|---|
| **Symptoms** | Choose one of six complaints and answer up to 12 questions (up to 15 for pale gums). You see how urgent it is, the most likely causes, why the site thinks so, what the vet will check and what is safe to do at home. |
| **Ate something?** | Choose one of 16 foods, medicines and poisons. Where the dose matters, the site calculates it from the dog's weight. For poisons, bones, xylitol and grapes the answer appears right away. Every answer links to its sources. |
| **Check-up** | A 5 to 10 minute home check once a month, with extra items for the season: ticks, fleas, heat, cold. |
| **Profile** | A passport for your dog with reminders for vaccines and parasite treatments, and a summary for the vet that you can copy and send. |

The six complaints are itching, skin and ears; vomiting and diarrhea; limping; not eating and lethargy; eyes; pale gums, bleeding and bruises.

## How it decides

1. **Danger signs come first.** The site asks every question that could make the case urgent before it starts guessing the cause. Fixed rules check the answers, separately from the probabilities. If a danger sign is found, the site says to go to a vet, whatever the most likely cause is. Puppies under 3 weeks are always sent to a vet.
2. **Then it narrows down the causes.** Each cause starts with a probability, and every answer updates it (a naive Bayes model). The next question is the one expected to tell the remaining causes apart best.
3. **It says when it doesn't know.** If several causes fit about equally, it says so. If a danger sign is answered "Don't know", it says the sign could not be checked and tells the owner to call a vet.

## Where the numbers come from

- **Food and poison doses:** the Merck Veterinary Manual, ASPCA and other references, linked under every answer. Some thresholds are my own calculation or safety margin, and the site says which ones.
- **Pale gums, bleeding and bruises:** 39 of the 495 probabilities come from published studies. The rest are expert estimates.
- **The other five complaints:** all probabilities are expert estimates for now, with links for further reading.

## What I have checked

The website and the Python version in `python/` gave the same questions, urgency and percentages in 360 random interviews.

I also tested each complaint on 2000 simulated dogs with `python/accuracy.py`. The simulated dogs answer according to the site's own probabilities, so this shows how well the questions work, **not how accurate the site is on real dogs**.

| Complaint | Right cause came first | Right cause in the top three |
|---|---|---|
| Itching, skin, ears | 71% | 92% |
| Vomiting and diarrhea | 71% | 92% |
| Limping | 71% | 92% |
| Not eating, lethargy | 64% | 86% |
| Eyes | 78% | 96% |
| Pale gums, bleeding, bruises | 33% | 60% |

In the same test, no simulated dog that met an urgent rule was told to wait.

**What I learned.** Many blood diseases look the same from the outside, and only a blood test can tell them apart. That is why the last row is so low, and why the site puts urgency first and the list of causes second.

## Limits

- It has not been tested on real clinic cases yet.
- Three vets in Tashkent have agreed to review the rules. The review is not finished, and the dose thresholds have not been checked by a vet.
- There are no separate sections yet for seizures, coughing or breathing problems, urine problems or sudden changes in behavior.
- The clinic phone numbers and hours come from the clinics' own websites and can change.

## Next steps

1. Apply the vets' corrections.
2. Test on 20 to 30 real clinic cases, and look first at urgent cases the site missed.
3. Replace estimates with numbers from studies where they exist.
4. Add more clinics.

## Privacy

Everything you enter stays in your browser, on your device. There are no accounts and no analytics.

## Run it on your computer

The site is plain HTML, CSS and JavaScript, with nothing to install or build. It needs a local server, because browsers don't load the data files from a page opened by double click:

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

| Folder | What is inside |
|---|---|
| `data/` | Causes, questions, doses, check-up items and clinics, in both languages |
| `js/` | One file per section. `engine.js` does the calculation |
| `css/` | `theme.css` has the colors and font, `site.css` has the layout |
| `img/` | The logo and the dog drawing |
| `python/` | The same engine in Python, with comments, and the accuracy test |

To change causes, questions or doses, edit the files in `data/`. Most of them start with a short `how_to_edit` note.

## Credits

The font is Nunito by The Nunito Project Authors, under the SIL Open Font License 1.1. The licence is in `css/fonts/`.
