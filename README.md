# PlantBoy

A plant-collecting web game on a pocket handheld:  identify plants by photo or live camera, fill a 41-slot dex, earn seeds, finish daily bounties, and donate to Professor Fern's herbarium.

## Run it
1. Get a free Pl@ntNet API key at https://my.plantnet.org (500 IDs a day).
2. Put this folder on GitHub Pages (camera needs https).
3. In your Pl@ntNet account, add your Pages domain (e.g. yourname.github.io) to the key's allowed domains.
4. Open the site, tap Settings, paste the key.

## Files
- index.html — the whole app
- plants.js — the dex roster (edit to add plants)
- story.js — Professor Fern's story scenes (edit or add scenes here)
- sprites/001.png … 066.png — your plant pixel art
- favicon.ico, icons/, manifest.webmanifest — tab icon and home-screen icon (the White Lily)
- sprites/fern/ — Professor Fern: 4 moods (happy, surprised, sleepy, angry), 4 animation frames each

## Controls
- D-pad left/right (or arrow keys): switch tabs. Up/down: scroll.
- A (or Z): start live ID / snap, donate in the Herbarium, open the first Dex entry, advance story text.
- B (or X / Esc): close, stop the camera.
- START: settings. SELECT (or Shift): change the shell color.
