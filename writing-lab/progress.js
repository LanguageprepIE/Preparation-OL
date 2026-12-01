const prefix = 'preparation-ol:writing-lab:v1:';
const memory = new Map();
let available = true;

export function storageAvailable() {
  return available;
}

function read(key) {
  if (memory.has(key)) return memory.get(key);
  try {
    return JSON.parse(localStorage.getItem(prefix + key));
  } catch {
    available = false;
    return null;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(prefix + key, JSON.stringify(value));
    memory.delete(key);
  } catch {
    available = false;
    memory.set(key, value);
  }
}

export function progress(id) {
  return read(id) ?? { stage: 'learn', learned: false, rounds: {}, scenes: {}, drafts: {}, history: [] };
}

export function save(id, state) {
  write(id, state);
}

export function reset(id) {
  write(id, null);
}

export function currentSupport() {
  return read('support') ?? 'foundations';
}

export function saveSupport(value) {
  write('support', value);
}

export function record(state, evidence) {
  const entry = { ...evidence, at: new Date().toISOString() };
  state.history.push(entry);
  return entry;
}

export function latestChecks(state) {
  return new Map(
    state.history.filter(entry => entry.kind === 'auto').map(entry => [entry.key, entry])
  );
}

export function complete(module, state, stage) {
  if (stage === 'learn') return state.learned;
  if (stage === 'apply' || stage === 'checkpoint') {
    return state.history.some(entry => entry.kind === 'writing' && entry.stage === stage);
  }
  const checks = latestChecks(state);
  return [0, 1].some(round =>
    module[stage].slice(round * 4, round * 4 + 4)
      .every((_, index) => checks.has(`${stage}-${round * 4 + index}`))
  );
}

export function targets(state) {
  const bySkill = new Map();
  for (const entry of latestChecks(state).values()) {
    if (entry.status === 'retry') bySkill.set(entry.skill, entry.stage);
  }
  return bySkill;
}

export function normalise(text) {
  return text.toLowerCase().normalize('NFD')
    .replace(/[\u0300\u0301\u0302\u0308]/gu, '')
    .normalize('NFC').replace(/[.,!?¿¡;:]/gu, ' ').trim().replace(/\s+/gu, ' ');
}

export function evaluate(task, value) {
  const answer = normalise(value);
  if (task.answers.some(item => normalise(item) === answer)) {
    const accents = /[áéíóúü]/iu.test(task.answers[0]) &&
      !task.answers.some(item => item.toLowerCase().normalize('NFC')
        .replace(/[.,!?¿¡;:]/gu, ' ').trim().replace(/\s+/gu, ' ') ===
        value.toLowerCase().normalize('NFC').replace(/[.,!?¿¡;:]/gu, ' ').trim().replace(/\s+/gu, ' '));
    return { status: 'match', feedback: task.reason, accents };
  }
  const specific = task.feedback?.[value] ??
    task.errors?.find(([pattern]) => new RegExp(pattern, 'iu').test(value.trim().replace(/[.!?]+$/, '')))?.[1];
  return { status: 'retry', feedback: specific ?? task.reason, accents: false };
}

const checkLabel = { match: 'Accepted answer', retry: 'Try again', alternative: 'Alternative · review needed' };
export const labelCheck = status => checkLabel[status];

export function report(modules, stages, includeText, now = new Date()) {
  const lines = [
    'Spanish Writing Lab — Progress report',
    'Leaving Certificate Spanish · Ordinary Level',
    now.toLocaleString('en-IE'),
    '',
    'Stages worked through reflect participation. Only closed activities have automatic feedback.',
    'Writing quality is for a teacher to review. Checklist ticks are the student’s own assessment.',
    includeText ? 'Submitted writing is included.' : 'Submitted writing text is omitted.',
  ];
  for (const module of modules) {
    const state = progress(module.id);
    const checks = [...latestChecks(state).values()];
    const count = status => checks.filter(entry => entry.status === status).length;
    const review = [...targets(state).keys()];
    lines.push('', `${module.id} — ${module.title}`,
      'Stages worked through: ' + (stages.filter(([stage]) => complete(module, state, stage)).map(([, title]) => title).join(', ') || 'None yet'),
      `Closed activities (latest result per activity): accepted ${count('match')}, to revisit ${count('retry')}, alternatives for review ${count('alternative')}.`,
      'Suggested practice: ' + (review.join(', ') || 'No automatic suggestions yet.'),
      'Attempt history:');
    if (!state.history.length) lines.push('  No attempts saved.');
    for (const entry of state.history) {
      const when = new Date(entry.at).toLocaleString('en-IE');
      const stage = stages.find(([id]) => id === entry.stage)?.[1];
      if (entry.kind === 'auto') {
        lines.push(`  ${when} · ${stage} · ${entry.skill} · ${labelCheck(entry.status)}`);
        if (includeText && entry.status === 'alternative') lines.push(`    Alternative: ${entry.response}`);
        continue;
      }
      lines.push(`  ${when} · ${stage} · ${entry.title} · Pending teacher review${entry.afterModel ? ' · after viewing an example' : ''}`);
      if (entry.checks.length) lines.push('    Self-check: ' + entry.checks.map(text => text + ' ✓').join(' / '));
      else lines.push('    Self-check: no items ticked.');
      if (includeText) lines.push('    Writing:', entry.response);
    }
  }
  return lines.join('\r\n') + '\r\n';
}
