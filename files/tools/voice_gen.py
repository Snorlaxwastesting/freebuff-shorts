import os, wave, numpy as np
from kokoro import KPipeline
import soundfile as sf
LINES = [
 (1, "Every night, something takes one light from our alley."),
 (2, "Night one. Night two. Night three. Nobody saw who."),
 (3, "Tonight, I waited."),
 (4, "I said, hey."),
 (5, "It didn't look like a monster."),
 (6, "So I followed it."),
 (7, "It wasn't stealing the light."),
 (8, "It was sharing it."),
 (9, "So I gave mine too."),
 (10, "So now, we leave one out. Every night."),
]
pipe = KPipeline(lang_code='a')
for i, text in LINES:
    chunks = []
    for gs, ps, audio in pipe(text, voice='am_michael', speed=0.88):
        chunks.append(audio.detach().cpu().numpy() if hasattr(audio, 'detach') else np.asarray(audio))
    a = np.concatenate(chunks).astype('float32')
    sf.write(f'/tmp/vo/line_{i:02d}.wav', a, 24000)
    print(i, round(len(a)/24000, 2), flush=True)
