/* global maplibregl, pmtiles, basemaps */
// The street map: local PMTiles areas (when built), the legs between stays, and one pin per stay.

// Overview of the whole trip, Singapore to Sydney.
const OVERVIEW = [[103.0, -35.5], [152.5, 2.5]];
const CHANGI = [103.9894, 1.3644];
const SYDNEY_AIRPORT = [151.1772, -33.9399];
// Day trips from a stay, dotted like the flights and green once done.
const DAY_TRIPS = [
  { from: 'sg', to: [103.8303, 1.2494], date: '2026-12-21' }, // Sentosa
  { from: 'freo', to: [115.7517, -31.9939], date: '2026-12-25' }, // Cottesloe
  { from: 'freo', to: [116.0000, -31.8300], date: '2026-12-26' }, // Swan Valley
  { from: 'sydcbd', to: [151.2845, -33.8006], date: '2026-12-28' }, // Manly
];
// Legs longer than this (degrees) are flights and drawn dotted.
const FLIGHT_DEG = 3;

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const base = new URL('.', location.href).href;

// Only areas whose file was built; missing tiles leave pins and route on a plain background.
async function builtAreas(areas) {
  const ok = await Promise.all(areas.map((a) =>
    fetch(a.file, { method: 'HEAD' }).then((r) => r.ok, () => false)));
  return areas.filter((_, i) => ok[i]);
}

function style(areas) {
  const s = {
    version: 8,
    sources: {},
    layers: [{ id: 'bg', type: 'background', paint: { 'background-color': getCss('--sea', '#d7dde3') } }],
  };
  if (!areas.length) return s;
  s.glyphs = `${base}vendor/glyphs/{fontstack}/{range}.pbf`;
  s.sprite = `${base}vendor/sprites/light`;
  const flavor = basemaps.namedFlavor(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
  for (const a of areas) {
    s.sources[a.id] = { type: 'vector', url: `pmtiles://${base}${a.file}`, attribution: '© OpenStreetMap' };
    const detail = a.minzoom > 0;
    for (const l of basemaps.layers(a.id, flavor, { lang: 'en' })) {
      if (l.type === 'background') continue;
      const layer = { ...l, id: `${a.id}-${l.id}` };
      // Overview labels give way to the detailed areas' labels once zoomed in.
      if (!detail && l.type === 'symbol') layer.maxzoom = Math.min(l.maxzoom ?? 24, 10);
      if (detail) layer.minzoom = Math.max(l.minzoom ?? 0, a.minzoom);
      s.layers.push(layer);
    }
  }
  return s;
}

// Tile bytes stay in memory once fetched, so tiles fetched ahead are there on arrival.
// ponytail: never evicted; bounded by the archives' total size (~36 MB), add eviction if phones struggle.
function keptSource(url) {
  const inner = new pmtiles.FetchSource(url), kept = new Map();
  return {
    getKey: () => url,
    getBytes(offset, length, signal, etag) {
      const k = `${offset}:${length}`;
      if (!kept.has(k)) kept.set(k, inner.getBytes(offset, length, signal, etag).catch((e) => { kept.delete(k); throw e; }));
      // A copy each time: MapLibre hands the bytes to a worker, which detaches them.
      return kept.get(k).then((r) => ({ ...r, data: r.data.slice(0) }));
    },
  };
}

// Web Mercator tile holding a point.
const tileAt = (lng, lat, z) => {
  const n = 2 ** z, r = (lat * Math.PI) / 180;
  return [Math.floor(((lng + 180) / 360) * n), Math.floor(((1 - Math.asinh(Math.tan(r)) / Math.PI) / 2) * n)];
};

function getCss(name, fallback) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
}

export async function createMap(el, trip, areas) {
  const protocol = new pmtiles.Protocol();
  maplibregl.addProtocol('pmtiles', protocol.tile);

  const stays = new Map(trip.stays.map((s) => [s.id, s]));
  const at = (id) => [stays.get(id).lng, stays.get(id).lat];
  // Stays in visiting order (a stay can come back: Fremantle, Rottnest, Fremantle),
  // and for each day how many of them it has reached.
  const order = [];
  const reached = trip.days.map((d) => {
    if (d.stay && order.at(-1) !== d.stay) order.push(d.stay);
    return order.length;
  });

  const built = await builtAreas(areas);
  const archives = built.map((a) => {
    const p = new pmtiles.PMTiles(keptSource(`${base}${a.file}`));
    protocol.add(p);
    return [a, p];
  });
  // Where each day's camera lands, as flyToDay frames it.
  const target = (day) => {
    const s = stays.get(day.stay);
    if (s) return { center: [s.lng, s.lat], zoom: 12.5 };
    return day.at ? { center: day.at, zoom: 11 } : null;
  };
  const map = new maplibregl.Map({
    container: el,
    style: style(built),
    bounds: OVERVIEW,
    fitBoundsOptions: { padding: 40 },
    maxBounds: [[85, -50], [170, 15]],
    attributionControl: { compact: true },
  });

  let tapCb = () => {};
  const pins = new Map();
  for (const id of new Set(order)) {
    const s = stays.get(id);
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'pin';
    b.setAttribute('aria-label', `Sleep: ${s.area || s.name}`);
    b.addEventListener('click', (e) => { e.stopPropagation(); tapCb(id); });
    pins.set(id, b);
    new maplibregl.Marker({ element: b }).setLngLat([s.lng, s.lat]).addTo(map);
  }

  // One feature per leg. Ground legs dashed, flights and day trips dotted; green once travelled.
  let current = null;
  const line = (coordinates, props) => ({ type: 'Feature', properties: props, geometry: { type: 'LineString', coordinates } });
  const legs = (day) => {
    const i = day ? trip.days.indexOf(day) : -1;
    const last = i === trip.days.length - 1;
    const n = i < 0 ? 0 : reached[i];
    const far = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]) > FLIGHT_DEG;
    const feats = [line([CHANGI, at(order[0])], { dotted: true, done: i >= 0 })];
    for (let k = 1; k < order.length; k++) {
      const a = at(order[k - 1]), b = at(order[k]);
      feats.push(line([a, b], { dotted: far(a, b), done: k < n }));
    }
    feats.push(line([at(order.at(-1)), SYDNEY_AIRPORT], { dotted: true, done: i >= trip.days.length - 2 }));
    for (const t of DAY_TRIPS) feats.push(line([at(t.from), t.to], { dotted: true, done: Boolean(day && day.date >= t.date) || last }));
    return { type: 'FeatureCollection', features: feats };
  };

  // Runs on first load and again after a theme change swaps the style.
  map.on('style.load', () => {
    const color = getCss('--route', '#163a6b'), green = getCss('--route-done', '#3d7a52');
    const round = { 'line-cap': 'round', 'line-join': 'round' };
    const is = (k, v) => ['==', ['get', k], v];
    map.addSource('legs', { type: 'geojson', data: legs(current) });
    map.addLayer({ id: 'todo', type: 'line', source: 'legs', layout: round, filter: ['all', is('done', false), is('dotted', false)],
      paint: { 'line-color': color, 'line-width': 2.5, 'line-dasharray': [1, 2], 'line-opacity': 0.5 } });
    map.addLayer({ id: 'todo-dots', type: 'line', source: 'legs', layout: round, filter: ['all', is('done', false), is('dotted', true)],
      paint: { 'line-color': color, 'line-width': 3, 'line-dasharray': [0, 2], 'line-opacity': 0.5 } });
    map.addLayer({ id: 'done', type: 'line', source: 'legs', layout: round, filter: ['all', is('done', true), is('dotted', false)],
      paint: { 'line-color': green, 'line-width': 4 } });
    map.addLayer({ id: 'done-dots', type: 'line', source: 'legs', layout: round, filter: ['all', is('done', true), is('dotted', true)],
      paint: { 'line-color': green, 'line-width': 4, 'line-dasharray': [0, 2] } });
  });

  // Once the first view has drawn, quietly fetch the tiles around every day's landing spot
  // (3x3 at the landing zoom, plus one tile at each of the two zooms above it), so long flights land on a drawn map.
  const jobs = new Map();
  for (const day of trip.days) {
    const t = target(day);
    if (!t) continue;
    const [lng, lat] = t.center;
    for (const [a, p] of archives) {
      const [x0, y0, x1, y1] = a.bbox;
      if (lng < x0 - 0.2 || lng > x1 + 0.2 || lat < y0 - 0.2 || lat > y1 + 0.2) continue;
      const top = Math.min(Math.floor(t.zoom), a.maxzoom);
      for (let z = top; z >= Math.max(top - 2, a.minzoom); z--) {
        // The overview is zoomed far past its own tiles there: one tile covers the view.
        const [x, y] = tileAt(lng, lat, z), r = z === top && a.minzoom > 0 ? 1 : 0;
        for (let dx = -r; dx <= r; dx++) for (let dy = -r; dy <= r; dy++) {
          jobs.set(`${a.id}/${z}/${x + dx}/${y + dy}`, () => p.getZxy(z, x + dx, y + dy));
        }
      }
    }
  }
  const queue = [...jobs.values()];
  const worker = async () => { while (queue.length) await queue.shift()().catch(() => {}); };
  map.once('idle', () => { for (let i = 0; i < 4; i++) worker(); });

  return {
    map,
    flyToDay(day) {
      current = day;
      map.getSource('legs')?.setData(legs(day));
      for (const [id, b] of pins) b.classList.toggle('on', id === day.stay);
      const t = target(day);
      if (!t) {
        map.fitBounds(OVERVIEW, { padding: 40, animate: !reduced(), duration: 2200 });
        return;
      }
      if (reduced()) map.jumpTo(t);
      else map.flyTo({ ...t, duration: 2200, essential: false });
    },
    onPinTap(cb) { tapCb = cb; },
    restyle() { map.setStyle(style(built), { diff: false }); },
  };
}
