import test from 'node:test';
import assert from 'node:assert/strict';
import { rules, restore, settle, train, buy, cost, rates } from '../economy.js';

const [passive, active, multiplier] = rules.paths;

test('spending preserves lifetime progress and each path has its own cost curve', () => {
  const state = restore(null, 0);
  assert.equal(buy(state, passive, 0), false);
  for (let i = 0; i < 10; i++) train(state, 0);
  assert.equal(buy(state, passive, 0), true);
  assert.equal(state.balance, 0);
  assert.equal(state.total, 10);
  assert.equal(cost(state, passive), 13);
  assert.equal(cost(state, active), 15);
  assert.equal(settle(state, 15000), 15);
  assert.equal(buy(state, active, 15000), true);
  assert.equal(train(state, 15000), 3);
});

test('passive income before a purchase uses the previous rate', () => {
  const s = restore(null, 0);
  Object.assign(s, {balance: 100, total: 100});
  buy(s, passive, 0);
  buy(s, multiplier, 4000);
  assert.equal(s.total, 104);
  assert.equal(settle(s, 8000), 5);
  assert.equal(rates(s).tap, 1.25);
  assert.equal(settle(s, 8000), 0);
});

test('directives specialize both sources of output after unlocking', () => {
  const s = restore(null, 0);
  s.focus = 'tap'; s.levels.a = 2; s.levels.b = 1; s.levels.c = 1;
  assert.equal(rates(s).tap, 3.75);
  s.total = rules.focusThreshold;
  assert.deepEqual(rates(s), {tap:7.5, idle:1.25, boost:1.25});
  s.focus = 'idle';
  assert.deepEqual(rates(s), {tap:1.875, idle:5, boost:1.25});
});

test('restoring progress caps offline earnings and retains discoveries', () => {
  const s = restore(null, 0);
  s.levels.a = 1; s.seen.push('robot'); s.sound = true;
  const now = 24 * 3600000;
  const resumed = restore(JSON.parse(JSON.stringify(s)), now);
  assert.equal(settle(resumed, now), rules.offlineHours * 3600);
  assert.equal(resumed.sound, true);
  assert.deepEqual(resumed.seen, ['robot']);
  assert.equal(settle(resumed, now), 0);
});

test('a demo rewards each block of 25 training runs exactly once across reloads', () => {
  const state = restore(null, 0);
  state.levels.a = 1;
  for (let i = 1; i < rules.bonusInterval; i++) assert.equal(train(state, 0), 1);
  const resumed = restore(JSON.parse(JSON.stringify(state)), 0);
  assert.equal(train(resumed, 0), 1 + rules.bonusTaps + rules.bonusSeconds);
  assert.equal(train(resumed, 0), 1);
  assert.equal(resumed.balance, resumed.total);
});
