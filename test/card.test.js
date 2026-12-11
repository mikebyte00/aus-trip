import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { cardHtml, shortDate, patternFor, legFor, pulledClosed } from '../js/card.js';

const trip = JSON.parse(readFileSync(new URL('../data/trip.json', import.meta.url)));
const day = (d) => trip.days.find((x) => x.date === d);

test('collapsed info: title, stay area and next timed item', () => {
  const h = cardHtml(day('2026-12-31'), trip, null);
  assert.match(h, /New Year's Eve fireworks|New Year&#39;s Eve fireworks/);
  assert.match(h, /Sydney CBD/);
  assert.match(h, /class="next"[^]*06:00/);
});
test('unnamed stays show their area and To confirm', () => {
  const h = cardHtml(day('2026-12-19'), trip, null);
  assert.match(h, /<b>Singapore<\/b> <span class="gap">To confirm<\/span>/);
});
test('named stays show their name', () => {
  assert.match(cardHtml(day('2026-12-29'), trip, null), /Eagle View Escape/);
});
test('no next row when the day has no timed items', () => {
  assert.doesNotMatch(cardHtml(day('2026-12-25'), trip, null), /class="next"/);
});
test('unknown meals show To confirm', () => {
  assert.match(cardHtml(day('2026-12-21'), trip, null), /Breakfast<\/span><span><span class="gap">To confirm/);
});
test('stay days link to Maps', () => {
  assert.match(cardHtml(day('2026-12-23'), trip, null), /href="https:\/\/www\.google\.com\/maps\/search\/\?api=1&amp;query=Thomson\+Bay/);
});
test('flight days show the flight instead of a sleep section', () => {
  const h = cardHtml(day('2026-12-27'), trip, null);
  assert.match(h, /Perth to Sydney/);
  assert.match(h, /22:55/);
  assert.match(h, /\+1 day/);
  assert.doesNotMatch(h, /Open in Maps/);
});
test('a connection day shows both flights', () => {
  const h = cardHtml(day('2027-01-01'), trip, null);
  assert.match(h, /<h3>Flights<\/h3>/);
  assert.match(h, /Sydney to Heathrow/);
  assert.match(h, /11:40[^]*23:15/);
});
test('unknown flight number and terminal read as to confirm', () => {
  const h = cardHtml(day('2026-12-27'), trip, null);
  assert.match(h, /Flight number <span class="gap">to confirm/);
  assert.match(h, /Perth terminal <span class="gap">to confirm/);
});
test('text is escaped', () => {
  const d = { ...day('2026-12-21'), title: '<b>x</b>' };
  assert.match(cardHtml(d, trip, null), /&lt;b&gt;x&lt;\/b&gt;/);
});
test('dates read like "Thu 31 Dec" with no comma', () => {
  assert.equal(shortDate('2026-12-31'), 'Thu 31 Dec');
});
test('every region gets a poster horizon and a leg', () => {
  assert.equal(patternFor('Blue Mountains'), 'ridges');
  assert.equal(patternFor('Rottnest Island'), 'island');
  for (const d of trip.days) {
    assert.match(patternFor(d.region), /^(tropic|sunset|island|harbour|ridges|grey)$/);
    assert.match(legFor(d.region), /^(sg|wa|nsw|home)$/);
  }
});
test('a pulled sheet closes past 80px or on a quick downward flick', () => {
  assert.equal(pulledClosed(120, 600), true);
  assert.equal(pulledClosed(40, 400), false);
  assert.equal(pulledClosed(40, 50), true);
  assert.equal(pulledClosed(10, 5), false);
  assert.equal(pulledClosed(-200, 100), false);
});
test('brief summary shows under the title only when set', () => {
  assert.match(cardHtml(day('2026-12-20'), trip, null), /<\/h2>\n<p class="brief">A Marina Bay loop/);
  assert.doesNotMatch(cardHtml(day('2026-12-21'), trip, null), /class="brief"/);
});
