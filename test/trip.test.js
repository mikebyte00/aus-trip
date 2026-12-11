import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { todayIndex, nextTimed, display, validate } from '../js/trip.js';

const trip = JSON.parse(readFileSync(new URL('../data/trip.json', import.meta.url)));
const { days } = trip;
const idx = (d) => days.findIndex((x) => x.date === d);
const nye = days[idx('2026-12-31')];

test('todayIndex uses Sydney time on Sydney days: 31 Dec just before midnight AEDT', () => {
  assert.equal(todayIndex(days, new Date('2026-12-31T12:59:00Z')), idx('2026-12-31'));
});
test('todayIndex rolls over at Sydney midnight (13:00Z)', () => {
  assert.equal(todayIndex(days, new Date('2026-12-31T13:01:00Z')), idx('2027-01-01'));
});
test('todayIndex uses Perth time on Perth days (UTC+8)', () => {
  assert.equal(todayIndex(days, new Date('2026-12-25T15:30:00Z')), idx('2026-12-25'));
});
test('todayIndex outside the trip opens day 1', () => {
  assert.equal(todayIndex(days, new Date('2026-12-01T00:00:00Z')), 0);
});
test('nextTimed today returns the next item after local time', () => {
  // 31 Dec 14:00 AEDT = 03:00Z
  assert.equal(nextTimed(nye, new Date('2026-12-31T03:00:00Z')).time, '17:00');
});
test('nextTimed today returns null once the last item has passed', () => {
  assert.equal(nextTimed(nye, new Date('2026-12-31T08:00:00Z')), null);
});
test('nextTimed on another day returns the first timed item', () => {
  assert.equal(nextTimed(nye, new Date('2026-12-20T05:00:00Z')).time, '06:00');
});
test('nextTimed with no timed items returns null', () => {
  assert.equal(nextTimed({ items: [{ text: 'x' }] }, null), null);
});
test('display marks unknowns as To confirm', () => {
  for (const v of ['?', '??', '', undefined, null]) assert.equal(display(v), 'To confirm');
  assert.equal(display('Laksa'), 'Laksa');
});
test('the real trip.json is valid', () => {
  assert.deepEqual(validate(trip), []);
});
test('validate catches broken data', () => {
  const bad = structuredClone(trip);
  bad.days[3].date = '2026-12-30';
  bad.days[4].stay = 'nowhere';
  bad.days[5].tz = 'Mars/Olympus';
  bad.days[14].flight = 'nope';
  bad.stays[0].lat = 51.5;
  bad.days[6].notes.push('Home address: 1 Example St');
  bad.days.pop();
  const errs = validate(bad);
  assert.ok(errs.some((e) => /15 days/.test(e)), errs.join('\n'));
  assert.ok(errs.some((e) => /consecutive/.test(e)));
  assert.ok(errs.some((e) => /nowhere/.test(e)));
  assert.ok(errs.some((e) => /bad tz/.test(e)));
  assert.ok(errs.some((e) => /stay sg/.test(e)));
  assert.ok(errs.some((e) => /home address/i.test(e)));
});
test('validate catches an unknown flight id', () => {
  const bad = structuredClone(trip);
  bad.days[13].flight = ['sydSin', 'nope'];
  assert.ok(validate(bad).some((e) => /unknown flight nope/.test(e)));
});
