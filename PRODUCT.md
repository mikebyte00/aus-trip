# Product

Australia Trip Map: a private trip companion for a 15-day trip, Singapore then Perth and Sydney (19 Dec 2026 – 2 Jan 2027), with Christmas on Cottesloe beach and New Year's Eve fireworks on Sydney Harbour.

## Platform

web (installable PWA, phones first; tablet for planning).

## Stack

Plain static HTML, CSS and ES modules with no build step. MapLibre GL JS renders local PMTiles extracts from the Protomaps basemap (OpenStreetMap data). A service worker handles offline. Hosted on GitHub Pages. Same build as the Japan Trip Map (mikebyte00/japan-trip).

## Users

The traveller (the user's brother) and whoever travels with him.
- They review the whole route beforehand.
- During the trip they open the app on a phone each morning and on the move: a ferry to Rottnest, a bike on the island, a beach, a bus to Bondi, a picnic rug waiting for the fireworks.

## Product Purpose

To see the whole trip geographically, and to know at a glance what today involves:
- where you sleep;
- the travel legs (flights, ferries, buses, the hire car);
- anything at a fixed time;
- the activities;
- notes, including the gaps still to confirm.

## Positioning

A personal itinerary turned into a place you can scroll through. It is not a booking app or a guidebook.

## Operating Context

Used in hard Australian summer sun, outdoors, one-handed, often with patchy signal (Rottnest, the Blue Mountains). Glance-and-go in the morning; leisurely planning beforehand.

## Capabilities and Constraints

- All content comes from `data/trip.json`.
- No runtime requests to third parties; fonts self-hosted.
- The map's detail is limited to the extract areas.
- The user's home address must never appear.

## Brand Commitments

Australian in feel, distinct from the Japan site's indigo tenugui. The theme follows the phone's light or dark setting.

## Product Principles

- Today first.
- Unknowns are visible ("To confirm"), never disguised.
- It works with no signal.

## Accessibility & Inclusion

- Readable in full sun: at least 4.5:1 contrast, 16px base.
- Tap targets of 44px or more.
- Honour reduced motion.
