// The daily card. cardHtml is pure (tested in Node); renderCard puts it in the page.
import { display, nextTimed, flightIds } from './trip.js';

const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ESC[c]);
const shown = (v) => {
  const t = display(v);
  return t === 'To confirm' ? '<span class="gap">To confirm</span>' : esc(t);
};

// One icon set: 1.75 stroke, currentColor.
export const ICON = Object.fromEntries(Object.entries({
  out: 'M7 17 17 7M9 7h8v8',
  sun: 'M12 5a7 7 0 1 0 0 14 7 7 0 0 0 0-14z',
  moon: 'M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z', prev: 'M15 18l-6-6 6-6', next: 'M9 18l6-6-6-6',
  up: 'M6 15l6-6 6 6', down: 'M6 9l6 6 6-6',
}).map(([k, d]) => [k, `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`]));

export const shortDate = (iso) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB',
  { timeZone: 'UTC', weekday: 'short', day: 'numeric', month: 'short' }).replace(',', '');
const area = (s) => esc(s.area ?? '');
const terminal = (t) => (display(t) === 'To confirm' ? 'terminal <span class="gap">to confirm</span>' : `T${esc(t)}`);

function flightHtml(f, b) {
  const [dDate, dTime] = f.departs.split(' ');
  const [aDate, aTime] = f.arrives.split(' ');
  const plus = aDate !== dDate ? ' <span class="soft">+1 day</span>' : '';
  return `<div class="flight"><b>${display(f.number) === 'To confirm' ? 'Flight number <span class="gap">to confirm</span>' : esc(f.number)}</b>
    <div><span class="soft">Departs</span> ${esc(f.from)} ${terminal(f.fromTerminal)} <span class="time">${shown(dTime)}</span></div>
    <div><span class="soft">Arrives</span> ${esc(f.to)} ${terminal(f.toTerminal)} <span class="time">${shown(aTime)}</span>${plus}</div>
    ${f.duration ? `<div class="soft">${esc(f.duration)}</div>` : ''}</div>
    ${b ? `<div class="meals booking">
      <span>Booking</span><span><b>${esc(b.ref)}</b> ${esc(b.airline)}</span>
      <span>Passengers</span><span>${esc(b.passengers)}</span>
      <span>Cabin</span><span>${esc(b.cabin)}</span>
      <span>Baggage</span><span>${esc(b.baggage)}</span></div>` : ''}`;
}

// Optional booking details on a stay; only the rows it has. Never booking numbers or PINs: the site is public.
function stayDetails(s) {
  const rows = [['Check-in', s.checkIn], ['Check-out', s.checkOut], ['Room', s.room], ['Meals', s.meals]]
    .filter(([, v]) => v).map(([k, v]) => `<span>${k}</span><span>${esc(v)}</span>`);
  if (s.phone) rows.push(`<span>Phone</span><span><a class="maps" href="tel:${esc(s.phone.replace(/[^+\d]/g, ''))}">${esc(s.phone)}</a></span>`);
  return rows.length ? `<div class="meals stay-details">${rows.join('')}</div>` : '';
}

export function cardHtml(day, trip, now) {
  const stay = trip.stays.find((s) => s.id === day.stay);
  const flights = flightIds(day).map((id) => trip.flights[id]);
  const flight = flights[0];
  const next = nextTimed(day, now);
  const timeline = day.items.map((it) => `<span class="t">${it.time ? esc(it.time) : ''}</span>
    <span>${esc(it.text)}${it.url ? ` <a class="maps" href="${esc(it.url)}" target="_blank" rel="noopener">${esc(it.linkText || 'Timetable')} ${ICON.out}</a>` : ''}</span>`).join('');

  return `
<h2 class="dtitle">${esc(day.title)}</h2>
${day.brief ? `<p class="brief">${esc(day.brief)}</p>` : ''}
<div class="summary">${stay
    ? `<span class="lab">Sleep</span> <b>${area(stay)}</b> ${shown(stay.name)}`
    : `<span class="lab">Flight</span> <b>${esc(flight.from)} to ${esc(flights.at(-1).to)}</b>`}</div>
${next ? `<div class="next"><span class="time">${esc(next.time)}</span><span>${esc(next.text)}</span></div>` : ''}
<div class="more"><div>
  ${stay ? `<div class="sec"><h3>Sleep</h3><b>${area(stay)}</b> ${shown(stay.name)}
    ${display(stay.address) === 'To confirm' ? '' : `<div class="soft">${esc(stay.address)}</div>`}
    ${stayDetails(stay)}
    <a class="maps" href="${esc(stay.mapsUrl)}" target="_blank" rel="noopener">Open in Maps ${ICON.out}</a></div>`
    : `<div class="sec"><h3>${flights.length > 1 ? 'Flights' : 'Flight'}</h3>${flights.map((f, i) => flightHtml(f, i === flights.length - 1 && trip.booking)).join('')}</div>`}
  <div class="sec"><h3>The day</h3><div class="tl">${timeline}</div></div>
  <div class="sec"><h3>Meals</h3><div class="meals">
    <span>Start</span><span>${shown(day.start)}</span>
    <span>Breakfast</span><span>${shown(day.breakfast)}</span>
    <span>Dinner</span><span>${shown(day.dinner)}</span></div></div>
  ${day.notes.length ? `<div class="sec"><h3>Notes</h3>${day.notes.map((n) => `<div class="flag">${esc(n)}</div>`).join('')}</div>` : ''}
</div></div>`;
}

// Poster horizon per region: tropical dusk, Indian Ocean sunset (Rottnest with its island), harbour blue, mountain haze, London grey.
const HORIZONS = {
  Singapore: 'tropic', Fremantle: 'sunset', 'Rottnest Island': 'island', Perth: 'sunset',
  Sydney: 'harbour', Bondi: 'harbour', Homeward: 'harbour', 'Blue Mountains': 'ridges', London: 'grey',
};
export const patternFor = (region) => HORIZONS[region] ?? 'harbour';
// The trip's legs, for grouping the day ticks: Singapore, Western Australia, New South Wales, home.
const LEGS = { tropic: 'sg', sunset: 'wa', island: 'wa', harbour: 'nsw', ridges: 'nsw', grey: 'home' };
export const legFor = (region) => LEGS[patternFor(region)];

export function renderCard(el, day, trip, now) {
  el.innerHTML = cardHtml(day, trip, now);
}

// Letting go of a pulled-down sheet: close past 80px, or on a quick flick (> 0.5px/ms).
export const pulledClosed = (dy, ms) => dy > 80 || (dy > 20 && dy / ms > 0.5);
