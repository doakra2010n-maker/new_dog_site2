# Canine Triage

**A helper for dog owners: recognize the likely cause of what you see, and know when to go to the vet.**

Live demo (works on a phone, English / Russian): https://doakra2010n-maker.github.io/new_dog_site2/

> This is a student research prototype. It does not diagnose and does not replace a veterinarian.

## Why

Many dog owners in Uzbekistan can't easily reach a vet, and many illnesses are only noticed late. I wanted a tool that a dog owner could use every day. It should help them notice early signs and understand which causes fit what they see. It should also tell them clearly when a dog needs a vet now.

## What it does

- **Symptoms.** The owner picks a complaint, from six modules: "Itching, skin, ears", "Vomiting and diarrhea", "Limping", "Not eating, lethargy", "Eyes" and "Pale gums, bleeding, bruises". The app asks a few questions and ranks the most likely causes. For each cause it shows *why it thinks so*, *what the vet will check* and *what the owner can safely do now*.
- **Just checking.** A 5–10 minute monthly home check-up, plus seasonal items: ticks, fleas, grass seeds, heat and cold.
- **Ate something?** A dose-per-weight checker for chocolate, grapes, xylitol, onion, human painkillers and other common poisons.
- **Profile.** Reminders for vaccines and parasite treatments, tips by breed type, and a one-page summary for the vet that automatically collects the latest results of every module.

## How it works

- **A naive Bayes model.** Each cause starts with a prior probability, and every answer updates it. The main engine covers **20 causes of anemia and bleeding** (plus "no anemia / other cause") and uses **49 signs**.
- **Adaptive questions.** The next question is the one with the highest expected information gain, so the cause list narrows fast.
- **Robustness.** Likelihoods are softened and clamped, and there is always an "other cause" option. No cause ever reaches 0% or 100%.
- **Evidence tracking.** Every value in the model is labeled as coming from the literature (45 values from about 12 papers) or as an expert estimate.
- **120 automated tests** for the Python engine (about 4,100 lines). The web demo uses a JavaScript port of the engine, checked against the Python version.

## Safety

- Danger signs are checked **first**, by fixed rules that sit outside the probability model. If a danger sign is present, the app says "see a vet now", whatever the ranking says.
- The **most urgent result always wins**. An earlier bug let a calm headline appear above an urgent warning. Testing found it, and it was fixed.
- When the answers fit several causes about equally, the app says so instead of showing a confident guess.
- The app never gives a diagnosis or medicine doses. Advice is limited to safe steps, for example "don't give human painkillers" or "bring the poison package".
- Data stays on the phone. There are no accounts.

## What I learned

I tested my own model on simulated dogs. When it uses only signs an owner can see, the correct cause of anemia was ranked first only 27% of the time, and in the top 3 61% of the time. Many blood diseases look the same from outside, and only a blood test can tell them apart. This changed the project. Instead of trying to "diagnose everything", it now focuses on everyday problems where owners *can* see the difference, and keeps urgent warnings first.

## Limitations

- No real clinic cases yet. The simulation only shows how consistent the model is with itself, not how accurate it is in real life.
- Most model values are expert estimates. The skin and ears, vomiting and diarrhea, limping, not eating and lethargy, and eyes modules, the season months, the toxicity thresholds and the stopping rule are preliminary.
- Three veterinarians in Tashkent have agreed to review the rules. Their review is in progress.
- Not covered yet: seizures, coughing and breathing problems, and other symptom groups. (Heatstroke and bloat are caught only as danger signs inside other modules.)
- The list of checked clinics is still being collected; for now the app links to a map search.

## Next steps

1. Apply the vets' feedback to the rules and values.
2. Test on 20–30 real clinic cases and measure top-1 and top-3 accuracy, and especially missed urgent cases.
3. Add a verified directory of Tashkent vet clinics.
4. Check the values of the newer modules (vomiting and diarrhea, limping, not eating and lethargy, eyes) against veterinary references.

## Font

Nunito (The Nunito Project Authors), SIL Open Font License 1.1, bundled in `css/fonts/` with its licence.
