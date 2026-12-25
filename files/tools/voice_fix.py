import numpy as np, soundfile as sf
from kokoro import KPipeline
p = KPipeline(lang_code='a')
texts = {2: "Nobody saw who."}
for i, t in texts.items():
    chunks = []
    for r in p(t, voice='am_michael', speed=0.88):
        a = r.audio
        if hasattr(a, 'detach'): a = a.detach().cpu().numpy()
        chunks.append(np.asarray(a, dtype=np.float32))
    if chunks:
        full = np.concatenate(chunks)
        full = np.concatenate([np.zeros(2400, np.float32), full, np.zeros(2400, np.float32)])
        sf.write(f'/tmp/vo/line_{i:02d}.wav', full, 24000)
        print(i, len(full)/24000)
