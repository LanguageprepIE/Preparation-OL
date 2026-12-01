# LC OL Spanish — Quick Revision Hub

Independent static website for Leaving Certificate Spanish Ordinary Level revision.

## Sections
Vocabulary, grammar, writing, five reading comprehensions, and study plan.

## Improvements in v2
- Added reading answer workspaces (saved locally in the current browser; no accounts or server storage).
- Added a working 20-minute focus / 5-minute break timer.
- Improved keyboard focus, mobile layout and reading-page stylesheet references.
- Added Reading to homepage and softened unverified claims about official SEC marking.

## Deployment
Deploy the **contents of this folder** as a static site on Netlify, with the publish directory set to the repository root (`.`). No build command is needed.

## Notes
Review all content against current SEC examination materials before classroom use. Do not rely on this site as an official marking scheme.

## Spanish Writing Lab

Open `writing-lab/` on the existing GitHub Pages site. Use `?module=w01`, `?module=w02` or `?module=w03` for direct assignment links. The six stages bridge the printable booklet's goals and new digital tasks. Writing (OL) remains the place for exam formats and models. Useful Spanish supplies phrases, and Sentence Building offers verb workshops.

- `writing-lab/modules/` contains the lesson text, two practice sets per closed stage, guided writing and independent scenarios. The prompts and examples use pairs of asterisks around Spanish examples. Prompts and models are rendered as text.
- `writing-lab/activity.js` defines the activity formats. `curriculum.js` lists the modules, stages and support levels. To add a module, register its lesson file there and move it out of the upcoming list. Keep the existing practice bank order and scenario indices to preserve saved drafts.
- `writing-lab/progress.js` handles local progress, finite-answer checks and the Teams-ready text export. Writing and its self-checks are recorded separately from automatic checks. Use fictional details. Writing is included in exports only when the student opts in.
- No build step or external runtime dependencies. Serve the repository over HTTP for local testing because the Lab uses JavaScript modules. Run the tests with `node --test tests/writing-lab.mjs`.
