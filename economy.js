// The engine knows only numeric effects and stable IDs. Times are milliseconds.
export const rules = {
  baseTap: 1, bonusInterval: 25, bonusTaps: 5, bonusSeconds: 10, offlineHours: 8, focusThreshold: 100,
  paths: [
    { id: 'a', effect: 'idle', amount: 1, price: 10, growth: 1.28 },
    { id: 'b', effect: 'tap', amount: 2, price: 15, growth: 1.35 },
    { id: 'c', effect: 'boost', amount: 0.25, price: 40, growth: 1.47 }
  ],
  goals: [100, 1000, 10000, 100000, 1000000]
};
const finite = n => Number.isFinite(n) && n >= 0;
export function restore(raw, now = Date.now()) {
  const valid = raw?.version === 1;
  const number = (key, fallback = 0) => valid && finite(raw[key]) ? raw[key] : fallback;
  return { version: 1, balance: number('balance'), total: number('total'), taps: number('taps'),
    levels: Object.fromEntries(rules.paths.map(p => [p.id, valid && Number.isSafeInteger(raw.levels?.[p.id]) ? Math.max(0, raw.levels[p.id]) : 0])),
    seen: valid && Array.isArray(raw.seen) ? [...new Set(raw.seen.filter(s => typeof s === 'string'))] : [],
    focus: valid && ['tap','idle'].includes(raw.focus) ? raw.focus : null,
    sound: valid && raw.sound === true, last: Math.min(now, number('last', now)) };
}
export function rates(s) {
  const values = { tap: rules.baseTap, idle: 0, boost: 1 };
  for (const p of rules.paths) values[p.effect] += s.levels[p.id] * p.amount;
  const focused = s.total >= rules.focusThreshold ? s.focus : null;
  const factor = effect => !focused ? 1 : focused === effect ? 2 : 0.5;
  return { tap: values.tap * values.boost * factor('tap'), idle: values.idle * values.boost * factor('idle'), boost: values.boost };
}
function credit(s, value) { s.balance += value; s.total += value; }
export function settle(s, now = Date.now()) {
  const elapsed = Math.min(rules.offlineHours * 3600000, Math.max(0, now - s.last));
  const earned = elapsed * rates(s).idle / 1000;
  credit(s, earned); s.last = now; return earned;
}
export function train(s, now = Date.now()) {
  settle(s, now);
  const rate = rates(s);
  s.taps++;
  const bonus = s.taps % rules.bonusInterval === 0
    ? rate.tap * rules.bonusTaps + rate.idle * rules.bonusSeconds : 0;
  const value = rate.tap + bonus;
  credit(s, value);
  return value;
}
export const cost = (s, p) => Math.ceil(p.price * p.growth ** s.levels[p.id]);
export function buy(s, p, now = Date.now()) {
  settle(s, now); const price = cost(s, p);
  if (s.balance < price) return false;
  s.balance -= price; s.levels[p.id]++; return true;
}
