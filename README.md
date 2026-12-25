# freebuff-shorts

Pixel-art vertical (9:16) shorts made with Three.js, with a Michael voice (Kokoro am_michael) and sound made in code.

## Files
- `files/` : deliverables (`fight.html`, `story.html`, `light.html`, `voice/*.mp3`, `index.html`).
- `files/build/` : source chunks of the current short (`pA.html`..`pE.js`).
- `files/tools/` : build and voice scripts.
- `files/ideas.md`, `files/script_town.md`, `files/workflow.md` : planning docs.

## Build
```
cd <repo root>
python files/tools/assemble.py
node --check /tmp/light_mod.mjs
```

See `files/workflow.md` for the full pipeline.
