import { test } from 'node:test';
import assert from 'node:assert/strict';
import { modules, stages, upcoming } from '../writing-lab/curriculum.js';
import {
  progress, save, reset, evaluate, record, complete, targets, report, normalise,
} from '../writing-lab/progress.js';

const stored = new Map();
globalThis.localStorage = {
  getItem: key => stored.get(key) ?? null,
  setItem: (key, value) => stored.set(key, value),
};

test('all three modules have two complete practice sets and distinct writing scenarios', () => {
  assert.equal(modules.length, 3);
  assert.equal(upcoming.length, 7);
  for (const module of modules) {
    for (const stage of ['recognise', 'build', 'adapt']) {
      assert.equal(module[stage].length, 8);
      for (const task of module[stage]) {
        assert.ok(task.hint && task.reason && task.skill);
        for (const answer of task.answers) assert.equal(evaluate(task, answer).status, 'match');
        if (task.options) {
          for (const option of task.options.filter(option => option !== task.answers[0])) {
            assert.equal(evaluate(task, option).status, 'retry');
          }
        }
        if (task.parts) {
          for (const answer of task.answers) {
            assert.deepEqual(normalise(answer).split(' ').sort(), normalise(task.parts.join(' ')).split(' ').sort());
          }
        }
      }
    }
    assert.equal(module.apply.length, 2);
    assert.equal(module.checkpoint.length, 3);
    const scenarios = [...module.apply, ...module.checkpoint];
    assert.equal(new Set(scenarios.map(item => item.title)).size, scenarios.length);
    for (const scenario of module.checkpoint) {
      assert.ok(scenario.model);
      assert.ok(scenario.checklist.length >= 3);
      assert.equal(scenario.support, undefined);
    }
  }
});

test('accepts expected variants without relaxing specific grammar or ñ', () => {
  const age = modules[0].adapt[2];
  assert.equal(evaluate(age, ' YO  TENGO  18 AÑOS. ').status, 'match');
  assert.equal(evaluate(age, 'Tengo 18 anos').status, 'retry');
  assert.match(evaluate(age, 'Soy dieciocho años.').feedback, /tengo/);
  const expansion = modules[1].adapt[0];
  assert.equal(evaluate(expansion, 'Despues de las clases yo dibujo.').status, 'match');
  assert.equal(evaluate(expansion, 'Despues de las clases yo dibujo.').accents, true);
  assert.equal(evaluate(expansion, 'Después de las clases yo dibujo.').accents, false);
  assert.equal(evaluate(modules[1].build[0], 'Los martes dibujo.').status, 'match');
  assert.match(evaluate(modules[2].adapt[0], 'Me gusta las galerías porque son tranquilas.').feedback, /gustan/);
  assert.equal(evaluate(modules[2].adapt[2], 'Prefiero viajar en tren porque es más rápido.').status, 'match');
});

test('round progress, latest feedback, module reset and report categories', () => {
  const state = progress('W01');
  state.learned = true;
  for (let i = 4; i < 8; i++) {
    record(state, {
      kind: 'auto', key: `build-${i}`, stage: 'build', skill: 'Verb', status: 'retry',
    });
  }
  assert.equal(complete(modules[0], state, 'learn'), true);
  assert.equal(complete(modules[0], state, 'build'), true);
  assert.equal(complete(modules[0], state, 'recognise'), false);
  assert.deepEqual([...targets(state)], [['Verb', 'build']]);
  for (let i = 4; i < 8; i++) {
    record(state, {
      kind: 'auto', key: `build-${i}`, stage: 'build', skill: 'Verb', status: 'match',
    });
  }
  assert.equal(targets(state).size, 0);
  record(state, { kind: 'auto', key: 'adapt-0', stage: 'adapt', skill: 'Negative', status: 'alternative', response: 'A different wording.' });
  record(state, {
    kind: 'writing', key: 'checkpoint-0', stage: 'checkpoint', title: 'Trip', response: 'Vivo en León.',
    checks: ['I gave a verb.'], afterModel: true,
  });
  save('W01', state);
  save('W02', { ...progress('W02'), learned: true });
  assert.equal(progress('W01').history.length, 10);
  const summary = report(modules, stages, false);
  assert.match(summary, /accepted 4, to revisit 0, alternatives for review 1/);
  assert.match(summary, /Pending teacher review · after viewing an example/);
  assert.match(summary, /Self-check: I gave a verb/);
  assert.doesNotMatch(summary, /Vivo en León|A different wording/);
  assert.match(report(modules, stages, true), /Vivo en León/);
  assert.match(report(modules, stages, true), /A different wording/);
  reset('W01');
  assert.equal(progress('W01').history.length, 0);
  assert.equal(progress('W02').learned, true);
});
