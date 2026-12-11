// Pure trip logic: no DOM, so it runs in Node tests and the browser alike.

// { date: "YYYY-MM-DD", time: "HH:MM" } for `now` in `timeZone`.
export function localParts(now, timeZone) {
  const fmt = new Intl.DateTimeFormat('en-CA', {
    timeZone, year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  });
  const p = Object.fromEntries(fmt.formatToParts(now).map((x) => [x.type, x.value]));
  return { date: `${p.year}-${p.month}-${p.day}`, time: `${p.hour}:${p.minute}` };
}

// Each day is checked on its own clock: Singapore, Perth and Sydney are hours apart.
export function todayIndex(days, now) {
  const i = days.findIndex((d) => d.date === localParts(now, d.tz).date);
  return i < 0 ? 0 : i;
}

export function nextTimed(day, now) {
  const timed = day.items.filter((it) => it.time);
  if (!now) return timed[0] ?? null;
  const t = localParts(now, day.tz);
  if (t.date !== day.date) return timed[0] ?? null;
  return timed.find((it) => it.time >= t.time) ?? null;
}

export function display(v) {
  if (v === undefined || v === null || v === '') return 'To confirm';
  if (typeof v === 'string' && /^\?+$/.test(v.trim())) return 'To confirm';
  return v;
}

// A day's flight is one id or a list of ids (a connection).
export const flightIds = (day) => [].concat(day.flight ?? []);

export function validate(trip) {
  const errs = [];
  const stayIds = new Set(trip.stays.map((s) => s.id));
  if (trip.days.length !== 15) errs.push(`expected 15 days, got ${trip.days.length}`);
  trip.days.forEach((d, i) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(d.date ?? '')) errs.push(`day ${i + 1}: missing date`);
    if (i > 0) {
      const prev = new Date(`${trip.days[i - 1].date}T00:00:00Z`);
      const want = new Date(prev.getTime() + 86400000).toISOString().slice(0, 10);
      if (d.date !== want) errs.push(`day ${i + 1}: date ${d.date} not consecutive (want ${want})`);
    }
    try { localParts(new Date(), d.tz); } catch { errs.push(`day ${d.date}: bad tz ${d.tz}`); }
    if (d.stay !== null && !stayIds.has(d.stay)) errs.push(`day ${d.date}: unknown stay ${d.stay}`);
    const flights = flightIds(d);
    if (d.stay === null && !flights.length) errs.push(`day ${d.date}: no stay and no flight`);
    for (const f of flights) if (!trip.flights?.[f]) errs.push(`day ${d.date}: unknown flight ${f}`);
  });
  // Singapore to Sydney: roughly 0–45°S, 100–155°E.
  for (const s of trip.stays) {
    const ok = typeof s.lat === 'number' && typeof s.lng === 'number'
      && s.lat >= -45 && s.lat <= 5 && s.lng >= 100 && s.lng <= 155;
    if (!ok) errs.push(`stay ${s.id}: lat/lng missing or outside the trip area`);
  }
  if (/home address/i.test(JSON.stringify(trip))) errs.push('trip mentions a home address');
  return errs;
}
