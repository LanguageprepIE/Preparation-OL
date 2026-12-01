// Authoring helpers. The correct choice always comes first in the source.
export function choice(skill, prompt, answer, alternatives, reason, hint, feedback = {}) {
  return { type: 'choice', skill, prompt, answers: [answer], options: [answer, ...alternatives], reason, hint, feedback };
}

export function sentence(skill, prompt, answers, reason, hint, errors = []) {
  return { type: 'sentence', skill, prompt, answers, reason, hint, errors };
}

export function order(skill, prompt, parts, answers, reason, hint) {
  return { ...sentence(skill, prompt, answers, reason, hint), type: 'order', parts };
}

export function writing(title, situation, bullets, checklist, model, support, cue, stretch) {
  return { title, situation, bullets, checklist, model, support, cue, stretch };
}
