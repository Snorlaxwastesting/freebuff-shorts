# WORKFLOW: HOW WE MAKE A SHORT (read this first in a new chat)

This chat makes short vertical (9:16) pixel-art films in one HTML file, with a Michael voice (Kokoro `am_michael`) and sound made in code. We keep improving one short at a time and save everything in `files/`.

## 1. Folders you must have
- `files/` : the deliverables the user sees (`fight.html`, `story.html`, `light.html`, `voice/*.mp3`, `index.html`).
- `files/build/` : the 5 source chunks of the current short (`pA.html`, `pB.js`, `pC.js`, `pD.js`, `pE.js`).
- `files/tools/` : `assemble.py`, `voice_gen.py`, `voice_fix.py`, `mix.py`, plus `tools/assets/` with the pixel font `ps2p.ttf` and the voice WAV files.
- `files/ideas.md` : idea list and the pick for the next short.
- `files/script_town.md` : the script and timed beat list for the next short.

## 2. The pipeline (one short)
1. **Plan.** Write the script and a timed beat list in `files/script_<name>.md`. Keep it under ~40 s. Pick 7-10 ideas that fit.
2. **Write chunks.** Edit `files/build/pA..pE` (or make a new set). Keep each file under ~15 KB so writes stay small.
   - pA: page shell, CSS, overlays, renderer, textures, lights, audio tag.
   - pB: the set (buildings, props, lights, rain).
   - pC: people and props builders, particle pools.
   - pD: tracks, poses, camera, cards, subs, voice times, events.
   - pE: samplers, pose appliers, events, frame loop, audio sync.
3. **Make the voice.** Use `tools/voice_gen.py` (Kokoro `am_michael`, speed 0.88, 24 kHz). Put WAVs in `tools/assets/`. Measure each line. Fix a bad line with `tools/voice_fix.py`. Mix with `tools/mix.py` into `files/voice/<name>_voice.mp3` (72 kbps mono).
4. **Assemble.** Run `python files/tools/assemble.py`. It joins the chunks, adds the font, writes `files/<name>.html` and a syntax-check file.
5. **Check.** Run `node --check` on the syntax-check file. Start a local server and open the page. Use the test hooks `window.__seek(t)`, `window.__t()`, `window.__audio()`.
6. **Fix and repeat.** Edit chunks, re-assemble, re-test. Save screenshots in `shots/` when you check a beat.
7. **Save.** Keep the chunks, tools, assets, script, ideas and the final HTML. Update `files/ideas.md` with what worked.

## 3. Build and voice commands
- Assemble: `cd <chat root> && python files/tools/assemble.py`
- Syntax check: `node --check /tmp/light_mod.mjs` (or the path the script prints)
- Voice: `source /tmp/kvenv/bin/activate && python files/tools/voice_gen.py` (needs Kokoro + torch; the venv is at `/tmp/kvenv` and may need to be rebuilt)
- Server: `cd files && python3 -m http.server 3000`

## 4. Rules we follow
- Three.js only for visuals. One self-contained HTML file per short. CDN importmap `three@0.160.0`.
- Vertical 9:16, 360x640 internal, `image-rendering:pixelated`.
- Mute-first: top text cards + subtitles. Hook in the first frame. Michael voice.
- Sound is made in code (Web Audio). No extra sound files.
- Keep the text-box / banner / end-card style and the warm-cold colour contrast.
- Never print raw preview hostnames as links. Use the dev-server preview tool.
- Reply in short, simple English. ASD-STE100 style.

## 5. Test hooks (in every short)
- `window.__seek(t)` : jump to time t, marks past events as fired.
- `window.__t()` : current time.
- `window.__audio()` : audio state `{on, paused, dur}`.
- `R` replays. First tap or key starts audio.

## 6. Notes for the next chat
- The pixel font and the voice WAVs live in `files/tools/assets/`. Point the scripts at that folder.
- The `/tmp/kvenv` and `/tmp/pw` test tools may be gone after a restore. Rebuild them from the saved scripts if needed.
- When the user says "build it", make the short. When they say "save", keep everything in `files/`.
- The user likes: lively crowds, sound that follows the picture, and one simple story beat (like the red balloon).
