# Australia Trip Map

A map of the 15-day trip (19 Dec 2026 – 2 Jan 2027): Singapore, Perth and Rottnest, then Sydney and the Blue Mountains, with a card for each day. It works offline on a phone.

## Use it

1. Open the site on your phone.
2. Install it: Chrome menu → **Add to Home screen** (iPhone: Share → **Add to Home Screen**).
3. On wifi, tap **Save for offline**. This downloads the street maps, which are tens of MB.

The app opens on today's card (local time wherever that day is) during the trip, and on day 1 at any other time. When you have signal, it fetches the latest trip details; without signal it uses the saved copy.

## Edit the trip

Everything is in `data/trip.json`. Edit it and push, and the site redeploys. Any field left empty or set to `"?"` shows as **To confirm**: hotel names, flight numbers and terminals are all still `"?"`. Run `npm test` before pushing; it checks the dates, time zones, stays, flights and coordinates.

- Stay: `id`, `name`, `area`, `address`, `lat`, `lng`, `mapsUrl`, optional `checkIn`, `checkOut`, `room`, `meals`, `phone`. Never booking numbers: the site is public.
- Day: `date`, `region`, `tz`, `title`, `brief`?, `start`, `stay` (stay id, or `null` on a travel day with `flight` set), `flight`? (one id or a list), `at`? (`[lng, lat]` to centre the map on a day with no stay), `breakfast`, `dinner`, `items`, `notes`.
- Item: `{ "time"?: "HH:MM", "text", "kind": travel|activity|meal|todo, "url"?, "linkText"? }`.

`region` picks the poster horizon in the card's header (`js/card.js`).

## Maps

The deploy workflow builds the street maps (`tools/make-tiles.sh`, areas listed in `tiles/areas.json`) from the Protomaps OpenStreetMap basemap. If you change `areas.json`, the maps are rebuilt on the next deploy. Map data © OpenStreetMap contributors.

## Publish

Go to repo **Settings → Pages → Source: GitHub Actions**. Every push to `main` deploys.
