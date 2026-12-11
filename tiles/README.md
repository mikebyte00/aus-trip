# Offline map files

Built by `tools/make-tiles.sh` from the Protomaps daily OpenStreetMap basemap
(© OpenStreetMap contributors). Areas and zoom ranges are in `areas.json`.

Every `.pmtiles` file must stay under 100 MB (GitHub's file limit); aim for
about 100 MB in total. If an area is too big, tighten its `bbox` to the places
visited, or lower its `maxzoom` to 14, in `areas.json`.

Sizes are not measured yet: check the `du` output at the end of the first
`pages.yml` run and record them here.
