# SAVED WORK + IDEAS FOR SHORT #4

## What is saved (all in this chat's files)
- `light.html` + `voice/light_voice.mp3`: "The Light Thief" (Short #3, Michael voice).
- `story.html`: "The Night Watch" (Short #2).
- `fight.html`: the duel (Short #1).
- `build/`: the 5 source chunks of "The Light Thief". Edit these, then rebuild.
- `tools/`: `assemble.py` (joins chunks into light.html), `mix.py` (places voice lines),
  `voice_gen.py` (Kokoro `am_michael`), `voice_fix.py` (regenerates one line).
- To rebuild: put the chunks and tools back in the build folder, run `python tools/assemble.py`.
- `tools/assets/`: the pixel font (`ps2p.ttf`) and the 10 voice lines (`line_01..10.wav`).
  The scripts point at temp paths; in a new chat, point them at `tools/assets/` first.

## Next short: "THE TOWN THAT NEVER SLEEPS" (idea board)
Goal: a busy little town, full of people, with sound.

### 10 IDEAS
1. **Crowd on the main street.** 25-40 simple pixel people with hats, umbrellas and bags.
   They walk, stop at stalls and talk in small groups. The town feels alive at once.
2. **A moving market.** Stalls with striped roofs, steam from food pots, swinging paper lamps.
   Vendors wave, buyers point, a cat runs between legs.
3. **Real street sounds (SFX).** Footsteps on wet stone, rain, distant chatter, a bicycle bell,
   a tram bell, a kettle hiss, coins, a door chime, a cat meow. All made in code, no files.
4. **Sound that follows the picture.** A bell rings when the tram passes. The chatter gets loud
   near the market and soft near the dark alley. The mix follows the camera.
5. **A tram or bus that crosses the frame.** Warm windows, people inside, sparks on the wire.
   It passes in front of the hero and hides the next story beat.
6. **Busy windows and balconies.** People cook, hang washing, water plants, wave down.
   Silhouettes move behind every lit window.
7. **A child loses a red balloon.** It floats over the crowd. Many hands reach for it.
   One quiet person catches it. A whole-town story in 8 seconds.
8. **Music from one shop.** A warm record player in a doorway. People slow down and sway.
   The music gets louder as we get close, then fades behind us.
9. **A town clock and a small countdown.** The clock face moves. Bells mark the hour.
   "ELEVEN O'CLOCK" / "NOBODY GOES HOME YET". Gives the short a pulse.
10. **Many small lights, one big picture.** Pull back from a street to 10 streets.
    Hundreds of tiny windows and people. End card: "THE TOWN THAT NEVER SLEEPS".

### SFX LIST (all made in code with Web Audio)
- Rain loop (already have), rain on a tin roof.
- Footsteps: wet stone, quick small steps for the kid.
- Crowd murmur: low filtered noise with slow random swells.
- Tram bell, bicycle bell, door chime, kettle hiss, coins drop, cat meow.
- Cloth flap, lantern creak, paper lantern knock.
- UI pops for the text cards (soft, short).
- Voice: same Michael voice. New lines written to fit the new beats.

### PEOPLE BUILDER
- One function `makePerson(colours)` with random: height, hat, umbrella, bag, walk speed.
- 5-6 body shapes, 8 palettes, 4 hats, 2 umbrellas.
- Simple path router along the street so they never overlap the hero.
- Loop groups: walkers, stall keepers, window dwellers, balcony people.
- People react to the hero (turn heads, stop, look up) so the town feels connected.

## PICK FOR 40 SECONDS (Short #4)
Keep: 1 crowd, 2 market, 3 SFX, 4 sound follows picture, 6 busy windows, 7 red balloon, 10 pull back.
Drop: 5 tram, 8 music shop, 9 clock (see reasons below).

### Timeline (~38.5 s)
- 0.0-2.0  Hook: town wide, dozens of people, "THE TOWN NEVER SLEEPS". Crowd murmur + rain.
- 2.0-7.0  Market street: stalls, steam, lamps, cat, sellers wave. Kettle, coins, cat, bells.
- 7.0-13.0 A child lets a red balloon go. It floats up over the crowd. Card: "ONE BALLOON. ONE WIND."
- 13.0-20.0 Many hands reach. Wind pushes it past balconies and windows. People stop and look up.
- 20.0-26.0 One quiet person on a stair catches the string. The street cheers. Soft warm sound.
- 26.0-30.0 The child runs to them. The crowd turns back to the market, louder than before.
- 30.0-35.0 Pull back to many streets, hundreds of lit windows and tiny people. Pull-back whoosh, bells.
- 35.0-38.5 End card: "THE TOWN THAT NEVER SLEEPS / SOMEONE IS ALWAYS AWAKE".

### Why these 7 fit 40 seconds
- 1 + 2 build the lively town in the first 7 seconds. The hook is full of people at once.
- 7 gives the short one simple story to follow. A balloon can be seen from far away, so the crowd can stay big.
- 6 adds people in every window with little cost. The town looks full even in wide shots.
- 10 ends on a big picture. It makes the town feel bigger than one street.
- 3 + 4 make it feel alive with sound. The mix gets loud at the market and soft on the dark stairs.

### Why the other 3 are out
- 5 Tram: needs a big model and 3-4 seconds. It hides the hero and breaks the balloon chase.
- 8 Music shop: a second sound story on top of the crowd and the balloon. Too much for 40 s.
- 9 Clock: the text cards already mark time. A clock face costs screen time and adds no people.
