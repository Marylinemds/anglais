# Anglais — English for a French speaker (v1)

A static web app: HTML, CSS and JavaScript, with no server, account or build step. It uses the same method as the Greek app (`../grec`), without the alphabet, the Greek keyboard and the final reading test. The interface is in French. Progress is saved in the browser (Réglages › Exporter / Importer to back it up or move it).

## Where to start

The first screen asks where to start, with two buttons:

- **from zero**: dialogues 1 to 11, then 12 to 22;
- **rusty school English**: dialogues 12 to 22.

The choice is saved as `start` (`a1` or `a2`) and can be changed in Réglages without losing anything. Levels, button texts and lessons are in `ANGLAIS.levels`, in `content/index.js`.

## Files

```
index.html            entry page
css/style.css         design
fonts/                GFS Didot (SIL Open Font License)
js/srs.js             review schedule, 80 % rule, "acquis" rule (pure functions)
js/compare.js         answer checking: contractions, numbers, US spelling, variants, common mistakes
js/rounds.js          correction rounds: mistakes come back until all correct; only the first try counts
js/words.js           « Mes mots »: unlocked words, accuracy, mastery, choice of training words
js/hints.js           hints, and sounds written the French way (water → WÔteu)
js/storage.js         saving on the device, export / import
js/speech.js          plays the saved audio files
js/app.js             screens
content/index.js      levels, list of content files, course order, "Je sais…" items
content/dialogues/    the 22 dialogues
content/words.js      words learned in the dialogues, for « Mes mots »
content/texts.js      one text to read after each dialogue
content/audio.js      text → audio file, and phonetics of the words (generated, do not edit)
audio/                recorded English, normal and slow (generated)
sw.js                 keeps the app, lessons and audio on the device for offline use
tools/make-audio.py   generates the audio
tools/audio-list.js   lists every English text that needs audio
tests/run.js          automated tests
tests/serve.js        local server for trying the app
```

## Two rules for all content

1. Never ask the user to write or say something they have not learned yet. Level 2 assumes level 1 is known.
2. Never add anything to the reviews that has not been corrected.

## How answers are checked

- `I’m` and `I am` are the same answer, and so are `8:30` and `eight thirty`, or `favorite` and `favourite`.
- A missing apostrophe is right, with the small mistake shown. Capitals and punctuation are not counted, but a missing capital on `I`, `English`, `Monday`… is pointed out.
- `the`, `a` and `to` are accepted in front of a single word.
- `traps` are typical mistakes of French speakers (« I am arrived », « since two years », « she is doctor »), each with its own explanation.

## Home page

Three blocks, most important first: « Leçons » (progress, and the next step from `upcoming` in `js/app.js`), « M'entraîner » (`practice`: Dire, Écrire, Textes, Prononcer, for the words the lessons unlocked), then « Mes mots », the dictionary. Nothing locked is shown: an exercise appears once it can be used, and later lessons are folded under « leçons à venir ».

## When the cold test comes

The cold test comes before the first lesson of the day (`SRS.reviewFirst`). It never interrupts a lesson, even if midnight passes or the lesson is resumed another day, and it is skipped between lessons done in a row: once a lesson was finished today, or less than 3 hours ago. Reviews left over stay on the home page as an optional button.

## Quick test

At most once a day, before the first lesson of the day and after the cold test; never between lessons done in a row (`SRS.nextUp`). It asks only for errors made on earlier days, 10 at most (`SRS.quizItems`). No error, no test. `errors` in the save holds them: a wrong first answer enters it (lesson, cold test, quick test, word training), a right one without a hint leaves it. An error comes back in the form that was missed, said or written. Errors the day's reviews already ask for are left out.

At 80 % the next lesson opens at once, and correcting the rest is optional. Below, the errors are corrected until right, then the lesson opens: the test is not taken again. It never changes the review schedule.

## Mispronounced words

When a line is said aloud (« Répéter », and « Dire » lines once the answer is shown), the learner taps the words they mispronounced (`sayLine` in `js/app.js`). They are saved in `hard`, stay underlined in every line, and are practised in « Prononcer » on the home page: the word, then its line. A word leaves the list after two different days judged « Ça va » (`Words.said`); « Pas encore » starts again. In the cold and quick tests, a tapped word counts wrong in « Dire », and a missed line counts only its tapped words. « Prononcer » itself changes neither the reviews nor the mastery.

## Looking back

Every answer of an exercise is kept in its state (`log` in `js/rounds.js`). « ‹ Réponse précédente », the steps listed at the top of a lesson and « Revoir mes réponses » show them read-only (`lookBack`): the current screen is set aside as it is and put back unchanged. Answers of finished steps stay until the lesson is finished (`lessonProgress.past`).

## Adding a lesson

1. Copy a file in `content/dialogues/` and change its text, `id` and `number`. `parts` holds the accepted answers: the first option of each part is the reference. Do not list a long form next to its contraction: the app already treats them as equal. `transforms` holds the sentences for « Je transforme une phrase »: a known line with one element changed.
2. In `content/index.js`, add its path to `files`, and its `id` to `course` and to the `lessons` of its level.
3. Add its new words to `content/words.js` and a text to `content/texts.js`. The comments at the top explain the formats.
4. Generate its audio. This only creates what is missing, and removes files no longer used:
   ```powershell
   ..\grec\tools\voice\venv\Scripts\python tools\make-audio.py
   ```
5. Run `node tests/run.js`.

If the voice misreads a word whose spelling is ambiguous (`live`, `lives`, `use`…), set its sound in `FORCED` or `INSIDE`, in `tools/make-audio.py`, and run step 4 again: only the recordings concerned are redone.

The voice (Cori, British English, a Piper model in the public domain) runs on the computer. Python comes from the Greek app's `tools/voice/venv`. Without the Greek app, with Python 3.12, set up one here and use it in step 4:

```powershell
python -m venv tools\voice\venv
```
```powershell
tools\voice\venv\Scripts\python -m pip install -r tools\requirements.txt
```

The first run downloads the model (114 MB) into `tools/voice/`, which is not in git.

## Trying it on the computer

```powershell
node tests/serve.js
```

Then open http://localhost:8643. To test the schedule, add `?jour=2027-01-15` before the `#` in the address: the app behaves as if it were that day.

## Tests

```powershell
node tests/run.js
```

These cover the schedule, the 80 % rule, the quick test (once a day at most, only errors, never changes the schedule), answer checking, hints, saving, the start levels and the content: every accepted answer is right and contradicts no explained mistake, transformed sentences use only learned words, every dialogue word is in « Mes mots », texts are at least 80 % known words, and every word and line has its audio.

## Putting it on your phone (GitHub Pages)

The app is published at https://marylinemds.github.io/anglais/ from the `main` branch. Open it on your phone and add it to your home screen. The repository is public: anyone can see the code and lessons, but not your progress, which stays in your browser.

To update it: `git add .`, `git commit -m "…"`, `git push`. The new version is online after a minute or two.

It sits next to the Greek app at the same address: the two use separate saves and separate offline storage.
