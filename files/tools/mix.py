import numpy as np, soundfile as sf
SR = 24000; LOOP = 37.6; N = int(LOOP*SR)
track = np.zeros(N, np.float32)
starts = [(1,0.30),(2,4.65),(3,6.15),(4,9.60),(5,11.6),(6,14.55),(7,17.15),(8,21.4),(9,26.2),(10,29.95)]
for i, t0 in starts:
    a, sr = sf.read(f'/tmp/vo/line_{i:02d}.wav', dtype='float32')
    if a.ndim > 1: a = a.mean(axis=1)
    a = a / max(1e-6, np.abs(a).max()) * 0.9
    s = int(t0*SR); e = min(N, s+len(a))
    track[s:e] += a[:e-s]
    print(i, t0, round(t0+len(a)/SR, 2), 'end')
track = np.clip(track, -0.98, 0.98)
sf.write('/tmp/light_mix.wav', track, SR, subtype='PCM_16')
print('peak', np.abs(track).max())
