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

## View the finished short
The Light Thief is published at:
https://the-light-thief-short-4qiwne-preview.freebuff.site

## Note about large finished files
The finished `files/fight.html`, `files/story.html`, `files/light.html` and `files/voice/light_voice.mp3` are large (they embed a base64 font and audio). They are kept in the chat's files folder as a ZIP (`freebuff-shorts.zip`) instead of in this repo, to keep the repo small. The editable source is in `files/build/` and `files/tools/`. Regenerate the finished HTML with the assemble script above.
