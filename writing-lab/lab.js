import { modules, stages, supports, upcoming } from './curriculum.js';
import {
  progress, save, reset, storageAvailable, currentSupport, saveSupport, complete,
  latestChecks, targets, evaluate, record, labelCheck, report,
} from './progress.js';

const main = document.querySelector('#main');
const storageStatus = document.querySelector('#storage-status');
const url = new URL(location.href);
const requested = url.searchParams.get('module')?.toUpperCase();
const unit = modules.find(module => module.id === requested);
let state = unit ? progress(unit.id) : null;
let support = currentSupport();
let active = stages.some(([id]) => id === state?.stage) ? state.stage : 'learn';

function el(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function rich(tag, text, className) {
  const node = el(tag, '', className);
  text.split('**').forEach((part, index) => {
    if (index % 2 === 0) node.append(part);
    else {
      const spanish = el('strong', part);
      spanish.lang = 'es';
      node.append(spanish);
    }
  });
  return node;
}

function link(text, href, className) {
  const node = el('a', text, className);
  node.href = href;
  return node;
}

function button(text, action, className = 'button secondary') {
  const node = el('button', text, className);
  node.type = 'button';
  node.addEventListener('click', action);
  return node;
}

function saveStatus() {
  const message = storageAvailable()
    ? 'Work stays in this browser on this device. Use fictional details.'
    : 'Browser storage is unavailable or full. Download your report before leaving this page.';
  if (storageStatus.textContent !== message) storageStatus.textContent = message;
}

function persist() {
  save(unit.id, state);
  saveStatus();
}

function goToStage(stage) {
  active = stage;
  state.stage = stage;
  persist();
  renderModule(true);
}

function moduleHref(id) {
  return `?module=${id.toLowerCase()}`;
}

function progressCount(module, saved) {
  return stages.filter(([stage]) => complete(module, saved, stage)).length;
}

function meter(value, title) {
  const node = el('progress');
  node.max = stages.length;
  node.value = value;
  node.setAttribute('aria-label', title);
  return node;
}

function exportPanel() {
  const panel = el('details', '', 'report');
  panel.append(el('summary', 'Download a progress report for Teams'));
  const box = el('input');
  box.type = 'checkbox';
  const label = el('label', '', 'checkline');
  label.append(box, ' Include submitted writing and unverified alternatives');
  const help = el('p', 'Download the text file and attach it in Teams. Check the report before sharing. Only include fictional details.', 'muted');
  panel.append(help, label, button('Download report (.txt)', () => {
    const text = report(modules, stages, box.checked);
    const objectUrl = URL.createObjectURL(new Blob(['\ufeff', text], { type: 'text/plain;charset=utf-8' }));
    const download = link('Download', objectUrl);
    download.download = 'Spanish-Writing-Lab-Progress.txt';
    document.body.append(download);
    download.click();
    download.remove();
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 30000);
  }, 'button primary'));
  return panel;
}

function resources(links, title = 'Related resources') {
  const panel = el('section', '', 'resources');
  panel.append(el('h2', title));
  for (const [label, href, description] of links) {
    const item = el('div', '', 'resource-item');
    item.append(link(label, href), el('p', description, 'muted'));
    panel.append(item);
  }
  return panel;
}

function renderHome() {
  const hero = el('section', '', 'hero');
  const inner = el('div', '', 'wrap hero-inner');
  const intro = el('div');
  intro.append(
    el('p', 'LEAVING CERTIFICATE · 5TH & 6TH YEAR OL', 'eyebrow'),
    el('h1', 'Spanish Writing Lab'),
    el('p', 'From words to sentences. From sentences to messages.', 'tagline'),
    el('p', 'Practise how to build a phrase, change what it says and write a short message of your own.', 'hero-copy')
  );
  const illustration = el('div', '', 'composition');
  illustration.setAttribute('aria-hidden', 'true');
  illustration.append(el('span', 'Vivo', 'tile'), el('span', 'en mi barrio', 'tile'), el('span', '→', 'connector'), el('span', 'Vivo en mi barrio.', 'tile final-tile'));
  inner.append(intro, illustration);
  hero.append(inner);
  const body = el('div', '', 'wrap page-body');
  if (requested) body.append(el('p', `${requested} is not available. Choose an available module below.`, 'notice'));
  const introRow = el('div', '', 'section-heading');
  introRow.append(el('h2', 'Start writing'), el('p', 'Start with W01 or open the module your teacher assigned.', 'muted'));
  const cards = el('div', '', 'module-cards');
  for (const module of modules) {
    const saved = progress(module.id);
    const count = progressCount(module, saved);
    const card = el('article', '', 'module-card');
    const started = saved.stage !== 'learn' || saved.learned || saved.history.length || Object.keys(saved.drafts).length;
    card.append(el('p', module.id, 'module-id'), el('h3', module.title), el('p', module.goal, 'muted'),
      meter(count, `${module.id} progress`), el('p', `${count} of 6 stages worked through`, 'small muted'),
      link(`${started ? 'Resume' : 'Start'} ${module.id} →`, moduleHref(module.id), 'button primary'));
    cards.append(card);
  }
  const future = el('section', '', 'future');
  future.append(el('h2', 'Coming next'), el('p', 'W04 to W10 are not available yet.', 'muted'));
  const list = el('ul', '', 'future-list');
  upcoming.forEach(([id, title]) => {
    const item = el('li');
    item.append(el('span', id, 'module-id'), title);
    list.append(item);
  });
  future.append(list);
  body.append(introRow, cards, exportPanel(), future,
    resources([
      ['Writing (OL)', '../pages/writing.html', 'Find exam formats, model answers and exam-style writing practice.'],
      ['Useful Spanish', '../pages/useful-spanish.html', 'Learn expressions you can use in everyday situations.'],
      ['Sentence Building', '../pages/sentence-building.html', 'Work on a specific verb or tense.'],
    ])
  );
  main.replaceChildren(hero, body);
  saveStatus();
}

function renderModule(focusStage = false) {
  document.title = `${unit.id} · ${unit.title} | Spanish Writing Lab`;
  const header = el('section', '', 'module-hero');
  const intro = el('div', '', 'wrap');
  intro.append(link('← All modules', './', 'module-back'),
    el('p', unit.id + ' · SPANISH WRITING LAB', 'eyebrow'), el('h1', unit.title), el('p', unit.goal, 'tagline'));
  header.append(intro);
  const body = el('div', '', 'wrap page-body');
  const layout = el('div', '', 'workspace');
  const sidebar = el('aside', '', 'sidebar');
  const nav = el('nav', '', 'stage-menu');
  nav.setAttribute('aria-label', 'Module stages');
  stages.forEach(([id, label, description], index) => {
    const done = complete(unit, state, id);
    const item = button('', () => goToStage(id), 'stage-button');
    const name = el('span');
    name.append(el('strong', label), el('span', description, 'stage-caption'));
    item.append(el('span', String(index + 1), 'stage-number'), name, el('span', done ? '✓' : '', 'stage-done'));
    if (done) item.setAttribute('aria-label', label + ' · worked through');
    if (active === id) item.setAttribute('aria-current', 'step');
    nav.append(item);
  });
  const count = progressCount(unit, state);
  sidebar.append(nav, meter(count, 'Stages worked through'), el('p', `${count} of 6 stages worked through`, 'small muted'));
  const panel = el('section', '', 'stage-panel');
  panel.setAttribute('aria-labelledby', 'stage-title');
  const index = stages.findIndex(([id]) => id === active);
  const heading = el('h2', stages[index][1]);
  heading.id = 'stage-title';
  heading.tabIndex = -1;
  panel.append(el('p', `STAGE ${index + 1} OF 6`, 'module-id'), heading);
  if (active !== 'checkpoint') panel.append(supportPicker());
  if (active === 'learn') renderLearn(panel);
  else if (active === 'apply' || active === 'checkpoint') renderWriting(panel);
  else renderDrill(panel);

  const routes = el('div', '', 'stage-bottom');
  if (index > 0) routes.append(button('← ' + stages[index - 1][1], () => goToStage(stages[index - 1][0])));
  if (index < stages.length - 1) {
    routes.append(button(stages[index + 1][1] + ' →', () => {
      if (active === 'learn') {
        state.learned = true;
        persist();
      }
      goToStage(stages[index + 1][0]);
    }, 'button primary'));
  } else {
    const next = modules[modules.indexOf(unit) + 1];
    routes.append(link(next ? `Next module · ${next.id} →` : 'All modules →',
      next ? moduleHref(next.id) : './', 'button primary'));
  }
  panel.append(routes);
  layout.append(sidebar, panel);
  const overview = moduleProgress();
  overview.classList.add('attempt-overview');
  body.append(layout, overview, exportPanel());
  if (active !== 'checkpoint') {
    const links = unit.id === 'W03'
      ? [['Giving opinions and reasons', '../useful-spanish.html', 'Revisit useful ways to give and justify an opinion.']]
      : [['Sentence Building', '../pages/sentence-building.html', 'Revisit the verb or tense you need.']];
    links.push(['Writing (OL)', '../pages/writing.html', 'When you are ready for exam-style formats and models.']);
    body.append(resources(links, 'Practise this elsewhere'), el('p', unit.paper, 'small muted'));
  }
  main.replaceChildren(header, body);
  saveStatus();
  if (focusStage) heading.focus();
}

function supportPicker() {
  const bar = el('div', '', 'support-bar');
  const label = el('label', 'Support');
  const select = el('select');
  select.id = 'support';
  label.htmlFor = select.id;
  for (const [id, name] of supports) {
    const option = el('option', name);
    option.value = id;
    select.append(option);
  }
  select.value = support;
  const hint = el('p', supports.find(([id]) => id === support)[2], 'small muted');
  hint.id = 'support-help';
  select.setAttribute('aria-describedby', hint.id);
  select.addEventListener('change', () => {
    support = select.value;
    saveSupport(support);
    renderModule();
    document.querySelector('#support').focus({ preventScroll: true });
  });
  bar.append(label, select, hint);
  return bar;
}

function renderLearn(panel) {
  panel.append(el('p', 'Read the three ideas, then try them without the examples in front of you.', 'stage-intro'));
  unit.learn.forEach(([title, english, spanish, examples], index) => {
    const block = el('article', '', 'learn-block');
    block.append(el('h3', title), rich('p', english));
    const translation = rich('p', spanish, 'small muted');
    translation.lang = 'es';
    block.append(translation);
    const sample = el(index === 0 && unit.id !== 'W01' ? 'details' : 'div', '', 'examples');
    if (sample.tagName === 'DETAILS') sample.append(el('summary', 'Check the retrieval example'));
    examples.forEach(([es, en]) => {
      const row = el('p');
      row.append(...rich('span', es).childNodes, el('span', en, 'muted'));
      sample.append(row);
    });
    block.append(sample);
    panel.append(block);
  });
}

function ordered(items) {
  // Stable shuffle of authored choices, so a reload keeps their positions.
  return items.map((item, index) => ({ item, rank: [...item].reduce((sum, char) =>
    (Math.imul(sum, 31) + char.charCodeAt(0)) >>> 0, index + 29) }))
    .sort((a, b) => a.rank - b.rank).map(({ item }) => item);
}

function draft(key, value) {
  state.drafts[key] = value;
  persist();
}

function moduleProgress() {
  const details = el('details', '', 'report');
  details.append(el('summary', 'Review attempts and suggested practice'));
  const checks = [...latestChecks(state).values()];
  const matched = checks.filter(entry => entry.status === 'match').length;
  const pending = state.history.filter(entry => entry.kind === 'writing').length;
  const alternatives = checks.filter(entry => entry.status === 'alternative').length;
  details.append(el('p', `Closed activities: ${matched} accepted · ${checks.length - matched - alternatives} to revisit · ${alternatives} alternatives for review.`),
    el('p', `Writing attempts pending teacher review: ${pending}. Checklist ticks are your own assessment.`));
  const suggested = targets(state);
  if (suggested.size) {
    details.append(el('h3', 'Practise next'));
    const list = el('ul');
    for (const [skill, stage] of suggested) {
      const item = el('li');
      item.append(button(skill, () => {
        const retry = [...latestChecks(state).values()].find(e => e.stage === stage && e.skill === skill && e.status === 'retry');
        state.rounds[stage] = Math.floor(Number(retry.key.split('-')[1]) / 4);
        goToStage(stage);
      }, 'text-button'));
      list.append(item);
    }
    details.append(list);
  }
  // Suppress models and past writing while a checkpoint is on screen.
  if (state.history.length) {
    details.append(el('h3', 'Attempt history'));
    const list = el('ol', '', 'history-list');
    for (const entry of [...state.history].reverse()) {
      const name = stages.find(([id]) => id === entry.stage)[1];
      const result = entry.kind === 'auto' ? `${entry.skill} · ${labelCheck(entry.status)}`
        : `${entry.title} · Pending teacher review${entry.afterModel ? ' · after viewing an example' : ''} · ${entry.checks.length} self-checks ticked`;
      const item = el('li', `${name} · ${result}`);
      const when = el('time', new Date(entry.at).toLocaleString('en-IE'), 'small muted');
      when.dateTime = entry.at;
      item.append(when);
      if (active !== 'checkpoint' && (entry.kind === 'writing' || entry.status === 'alternative')) {
        const response = el('details');
        response.append(el('summary', 'View saved writing'), el('p', entry.response, 'saved-response'));
        item.append(response);
      }
      list.append(item);
    }
    details.append(list);
  }
  details.append(button(`Reset ${unit.id}`, () => {
    if (!window.confirm(`Delete drafts and attempts for ${unit.id} on this browser?`)) return;
    reset(unit.id);
    state = progress(unit.id);
    active = state.stage;
    renderModule(true);
  }, 'button danger'));
  return details;
}

function refreshOverview() {
  const current = main.querySelector('.attempt-overview');
  const replacement = moduleProgress();
  replacement.classList.add('attempt-overview');
  if (current) {
    replacement.open = current.open;
    current.replaceWith(replacement);
  }
  const count = progressCount(unit, state);
  main.querySelector('.sidebar progress').value = count;
  main.querySelector('.sidebar > p').textContent = `${count} of 6 stages worked through`;
  main.querySelectorAll('.stage-button').forEach((item, index) => {
    const [stage, label] = stages[index];
    const done = complete(unit, state, stage);
    item.querySelector('.stage-done').textContent = done ? '✓' : '';
    if (done) item.setAttribute('aria-label', label + ' · worked through');
  });
}

function renderDrill(panel) {
  const stage = active;
  const round = state.rounds[stage] ?? 0;
  panel.append(el('p', {
    recognise: 'Read the instruction and choose the option that fits. Explain your choice to yourself first.',
    build: 'Assemble the pieces or write the missing Spanish. Read the result before you check.',
    adapt: 'Keep what still fits, change what the reader needs, then write the full sentence.',
  }[stage], 'stage-intro'));
  const roundNav = el('div', '', 'variant-bar');
  roundNav.append(el('p', `Set ${round + 1} of 2 · 4 activities`, 'small muted'), button('Switch practice set', () => {
    state.rounds[stage] = 1 - round;
    goToStage(stage);
  }));
  panel.append(roundNav);
  unit[stage].slice(round * 4, round * 4 + 4)
    .forEach((task, index) => panel.append(drillCard(task, `${stage}-${round * 4 + index}`, index + 1)));
}

function drillCard(task, key, index) {
  const card = el('form', '', 'task-card');
  const label = rich('h3', task.prompt);
  label.id = key + '-prompt';
  card.setAttribute('aria-labelledby', label.id);
  card.append(el('p', `ACTIVITY ${index}`, 'module-id'), label);
  if (support === 'foundations') {
    const hint = el('details', '', 'hint');
    hint.append(el('summary', 'Show a hint'), rich('p', task.hint));
    card.append(hint);
  }
  if (support === 'developing') card.append(el('p', unit.cue, 'small muted strategy'));
  let answer;
  if (task.type === 'choice') {
    const group = el('div', '', 'choices');
    group.setAttribute('role', 'group');
    group.setAttribute('aria-labelledby', label.id);
    ordered(task.options).forEach(option => {
      const row = el('label', '', 'choice');
      const radio = el('input');
      radio.type = 'radio';
      radio.name = key;
      radio.value = option;
      radio.checked = state.drafts[key] === option;
      radio.addEventListener('change', () => draft(key, option));
      const text = el('strong', option);
      text.lang = 'es';
      row.append(radio, text);
      group.append(row);
    });
    answer = () => group.querySelector('input:checked')?.value ?? '';
    card.append(group);
  } else if (task.type === 'order') {
    const board = orderBoard(task, key);
    answer = board.answer;
    card.append(board.element);
  } else {
    const field = el('input', '', 'text-field');
    field.type = 'text';
    field.lang = 'es';
    field.autocomplete = 'off';
    field.maxLength = 400;
    field.setAttribute('aria-labelledby', label.id);
    field.value = state.drafts[key] ?? '';
    field.addEventListener('input', () => draft(key, field.value));
    card.append(field);
    answer = () => field.value;
  }
  const tools = el('div', '', 'actions');
  const check = el('button', 'Check answer', 'button primary');
  check.type = 'submit';
  const notice = el('div', '', 'feedback');
  notice.setAttribute('aria-live', 'polite');
  notice.setAttribute('aria-atomic', 'true');
  tools.append(check);
  const review = button('Keep my alternative for review', () => {
    const response = answer().trim();
    if (!response || evaluate(task, response).status === 'match') return;
    record(state, { kind: 'auto', key, stage: active, skill: task.skill, status: 'alternative', response });
    persist();
    updateFeedback(latestChecks(state).get(key));
    refreshOverview();
    check.focus();
  }, 'text-button');
  const model = el('details', '', 'hint written-model');
  model.append(el('summary', 'Compare with one answer'), rich('p', '**' + task.answers[0] + '**'));
  card.append(tools, notice, review, model);

  function updateFeedback(entry) {
    review.hidden = task.type !== 'sentence' || entry?.status !== 'retry';
    model.hidden = task.type === 'choice' || entry?.status !== 'retry';
    model.open = false;
    notice.replaceChildren();
    notice.className = 'feedback';
    if (!entry) return;
    notice.classList.add(entry.status);
    notice.append(el('strong', labelCheck(entry.status)));
    if (entry.status === 'alternative') {
      notice.append(el('p', 'Your wording is saved as unverified. A teacher can check it.'));
    } else {
      notice.append(rich('p', entry.feedback));
      if (entry.accents) notice.append(rich('p', 'Check written accents or spelling against **' + task.answers[0] + '**.'));
      if (entry.status === 'retry' && task.type === 'sentence') {
        notice.append(el('p', 'This checker covers expected forms. If yours expresses the same idea, save it for review.'));
      }
      if (entry.status === 'match' && support === 'expansion') notice.append(el('p', unit.stretch));
    }
  }

  updateFeedback(latestChecks(state).get(key));
  card.addEventListener('submit', event => {
    event.preventDefault();
    const response = answer().trim();
    if (!response) {
      notice.replaceChildren(el('p', 'Try an answer before checking.'));
      return;
    }
    const result = evaluate(task, response);
    const entry = record(state, { kind: 'auto', key, stage: active, skill: task.skill, ...result });
    persist();
    updateFeedback(entry);
    refreshOverview();
  });
  return card;
}

function orderBoard(task, key) {
  const board = el('div', '', 'order-board');
  const parts = ordered(task.parts);
  let picked = state.drafts[key] ?? [];
  const bank = el('div', '', 'token-list');
  const result = el('div', '', 'token-list built');
  const status = el('p', '', 'visually-hidden');
  status.setAttribute('role', 'status');
  board.append(el('p', 'Tap pieces in order. Tap a used piece to put it back.', 'small muted'),
    el('p', 'Available pieces', 'small'), bank, el('p', 'Your sentence', 'small'), result, status);

  function redraw(focusIndex) {
    bank.replaceChildren();
    result.replaceChildren();
    function token(index, added) {
      const control = button(parts[index], () => {
        picked = added ? picked.filter(value => value !== index) : [...picked, index];
        draft(key, picked);
        redraw(index);
        status.textContent = picked.length ? 'Your sentence: ' + picked.map(i => parts[i]).join(' ') : 'Your sentence is empty.';
      }, 'token');
      control.lang = 'es';
      control.dataset.index = index;
      control.setAttribute('aria-label', parts[index] + (added ? ' · remove piece' : ' · add piece'));
      return control;
    }
    parts.forEach((_, index) => { if (!picked.includes(index)) bank.append(token(index, false)); });
    picked.forEach(index => result.append(token(index, true)));
    if (focusIndex !== undefined) board.querySelector(`[data-index="${focusIndex}"]`).focus();
  }

  redraw();
  return { element: board, answer: () => picked.map(index => parts[index]).join(' ') };
}

function renderWriting(panel) {
  const stage = active;
  const independent = stage === 'checkpoint';
  const scenes = unit[stage];
  const index = state.scenes[stage] ?? 0;
  const item = scenes[index];
  const key = `${stage}-${index}`;
  panel.append(el('p', independent
    ? 'Write in Spanish from the instructions. Finish a first attempt before comparing with an example.'
    : 'Write for this reader. Use invented details, then review what your message communicates.', 'stage-intro'));

  const variant = el('div', '', 'variant-bar');
  variant.append(el('p', `Scenario ${index + 1} of ${scenes.length}`, 'small muted'), button('Switch scenario', () => {
    state.scenes[stage] = (index + 1) % scenes.length;
    goToStage(stage);
  }));
  panel.append(variant);
  const card = el('form', '', 'task-card');
  const title = el('h3', item.title);
  title.id = 'scenario-title';
  const context = el('p', item.situation);
  context.id = 'scenario-context';
  const bullets = el('ul');
  bullets.id = 'scenario-instructions';
  item.bullets.forEach(line => bullets.append(el('li', line)));
  card.append(title, context, bullets);
  if (!independent) {
    if (support === 'foundations') {
      const hint = el('details', '', 'hint');
      hint.append(el('summary', 'Open language bank'), rich('p', item.support));
      card.append(hint);
    } else {
      card.append(rich('p', support === 'developing' ? item.cue : item.stretch, 'strategy'));
    }
  }

  const fieldLabel = el('label', 'Your message in Spanish', 'field-label');
  fieldLabel.htmlFor = 'message';
  const area = el('textarea', '', 'text-field');
  area.id = 'message';
  area.rows = 6;
  area.lang = 'es';
  area.spellcheck = !independent;
  area.setAttribute('autocorrect', independent ? 'off' : 'on');
  area.setAttribute('autocomplete', 'off');
  area.setAttribute('aria-describedby', 'scenario-context scenario-instructions');
  area.maxLength = 2500;
  area.value = state.drafts[key] ?? '';
  area.addEventListener('input', () => draft(key, area.value));

  const submit = el('button', 'Save writing attempt', 'button primary');
  submit.type = 'submit';
  const status = el('p', '', 'small muted');
  status.setAttribute('role', 'status');
  const review = el('div', '', 'writing-review');
  panel.append(card);
  card.append(fieldLabel, area, submit, status, review);
  let saved = [...state.history].reverse().find(entry => entry.kind === 'writing' && entry.key === key);

  function renderReview() {
    review.replaceChildren();
    if (!saved) return;
    status.textContent = saved.afterModel
      ? 'Attempt saved after viewing an example · Pending teacher review.'
      : 'Attempt saved · Pending teacher review.';
    review.append(el('h4', 'Self-check / Autoevaluación'),
      el('p', 'Review the attempt you saved. You can revise your message and save a new attempt.', 'small muted'),
      el('p', saved.response, 'saved-response'));
    item.checklist.forEach(text => {
      const row = el('label', '', 'checkline');
      const input = el('input');
      input.type = 'checkbox';
      input.checked = saved.checks.includes(text);
      input.addEventListener('change', () => {
        saved.checks = input.checked ? [...saved.checks, text] : saved.checks.filter(line => line !== text);
        persist();
        refreshOverview();
      });
      row.append(input, ' ' + text);
      review.append(row);
    });
    const model = el('details', '', 'hint');
    const reveal = el('summary', 'Compare with an example');
    model.append(reveal,
      el('p', 'Compare the details and verbs. Different wording can work.', 'small muted'),
      rich('p', '**' + item.model + '**'));
    reveal.addEventListener('click', () => {
      if (model.open || saved.modelViewed) return;
      saved.modelViewed = true;
      persist();
    });
    review.append(model);
  }

  renderReview();
  card.addEventListener('submit', event => {
    event.preventDefault();
    const response = area.value.trim();
    if (!/\p{L}/u.test(response)) {
      status.textContent = 'Write your message before saving an attempt.';
      area.focus();
      return;
    }
    if (saved?.response === response) {
      status.textContent = 'This version is already saved. Edit it to save a new attempt.';
      return;
    }
    const afterModel = state.history.some(entry => entry.kind === 'writing' && entry.key === key && entry.modelViewed);
    saved = record(state, { kind: 'writing', key, stage, title: item.title, response, checks: [], afterModel });
    persist();
    renderReview();
    refreshOverview();
  });
}

if (unit) renderModule();
else renderHome();
