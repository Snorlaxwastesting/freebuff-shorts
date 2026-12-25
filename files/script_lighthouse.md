# SCRIPT — "The Lighthouse at the End of the World" (Short #5)

## Goal
A mystery + emotion short. 40 seconds. 9:16 vertical. New setting: a cliff, a lighthouse, the sea.
Michael narrates the whole story. More voice lines than before. The viewer feels the old man's loneliness and hope.

## Timeline (40.0 s)

- 0.0-3.0   Hook: black screen. Foghorn. One beam sweeps dark water. Title card: "THE LIGHTHOUSE AT THE END OF THE WORLD".
- 3.0-8.0   The cliff. The lighthouse. The old man at the window. He looks out at empty sea. Michael narrates.
- 8.0-14.0  Flashback: the lighthouse was bright. Ships passed every night. The old man was young. He smiled.
- 14.0-20.0 Now: the lens is dusty. He wipes it. Slow. Careful. Nobody comes anymore.
- 20.0-26.0 Storm. Wind. Rain. A ship appears in the dark. It is lost. It turns in circles.
- 26.0-32.0 The old man climbs the stairs. Slow. Painful. He reaches the top.
- 32.0-36.0 He lights the lamp. The beam hits the ship. The ship turns toward shore.
- 36.0-40.0 He sits. He smiles. The light stays on. End card: "SOME LIGHTS WAIT FOR THE RIGHT NIGHT."

## Michael Voice Lines (8 lines, he tells the story)
All lines spoken by Michael (Kokoro am_michael, speed 0.88). No overlaps. Each line starts at the listed time.

1. (3.0s)  "I remember when the sea was full of lights."
2. (5.5s)  "Ships came every night. I lit the way."
3. (8.5s)  "Then one day, they stopped coming."
4. (11.0s) "I kept the lens clean. Just in case."
5. (15.0s) "Years passed. The sea stayed dark."
6. (20.5s) "But tonight, a storm. And a ship."
7. (27.0s) "I climbed the stairs. My legs are old."
8. (33.0s) "But the light still works."

## Sound Design (all made in code with Web Audio, no files)
- Foghorn: low sine wave, 0.4 s, every 4 s. Start at 0.0 s.
- Sea waves: filtered white noise, slow swell (0.3 Hz). Loop for the whole short.
- Wind: filtered noise, grows from 0.1 to 0.6 volume between 20.0-26.0 s.
- Rain: white noise with high-pass filter. Starts at 20.0 s.
- Rain on stone: short bursts of noise, 0.1 s each, random, starts at 20.0 s.
- Footsteps on stairs: 4 slow steps between 26.0-32.0 s. Low thud.
- Lamp click: one sharp click at 32.0 s.
- Warm hum: sine wave 120 Hz, fades in at 32.0 s, stays until end.
- UI pops for text cards: soft short blip at 0.0 s and 36.0 s.
- Silence beat: 0.5 s of near-silence at 25.0 s (right before he climbs).

## Visual Plan
- Cold blues and greys for the sea and sky.
- Warm amber for the lighthouse light.
- The cliff is dark rock with green moss.
- The lighthouse is tall, white, old, cracked paint.
- The old man: small, grey coat, slow walk, bent back.
- When the lamp turns on, the whole scene warms up.
- The ship is small, with one dim light. It looks lost.
- End: the beam stays on. The sea is calm again.

## Build Notes
- New scene: cliff, sea, lighthouse. No town, no street. Fresh setting.
- The sea is a plane with a wave shader (simple sine displacement).
- The lighthouse is a cylinder with a light on top (point light + sprite).
- The old man is a simple box rig (reuse the fighter rig, simpler version).
- The ship is a small box with a dim light.
- 8 voice lines. Mix with mix.py at the planned times.
- Foghorn, waves, wind, rain, footsteps, lamp click, warm hum all made in code with Web Audio.

## Why It Hits
- The hook is sound, not sight. A foghorn in the dark.
- The narrator tells a personal story. The viewer feels it.
- The climb up the stairs is the tension. Will he make it?
- The payoff is quiet. The light works. He smiles.
- New place. New mood. No reuse of the street or town.
