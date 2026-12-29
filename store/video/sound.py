"""Run: python3 sound.py kotha-en. Lays the Gemini narration out with room between scenes, adds quiet music and effects. Writes mix.wav and timeline.js."""
import json, os, sys, wave
import numpy as np
R = 48000
LEAD, TAIL, ROOM = 0.7, 4.2, 1.15
name = sys.argv[1]
spoken = json.load(open(f'spoken-{name}.json')); scenes = json.load(open('words.json'))[name]
# Every scene change gets at least ROOM seconds without words, and a scene with very few words stays a little longer.
GAPS, n = [], 0
for scene in scenes[:-1]:
    start = spoken[n][0]; n += len(scene); a, b = spoken[n - 1][1], spoken[n][0]
    GAPS.append(((a + b) / 2, max(0, ROOM + max(0, 2.7 - (a - start)) - (b - a))))
at = lambda t: t + LEAD + sum(g for s, g in GAPS if s < t)

w = wave.open(f'voice-{name}.wav'); v = np.frombuffer(w.readframes(w.getnframes()), np.int16) / 32768
v = np.interp(np.arange(len(v) * 2) / 2, np.arange(len(v)), v)
total = int((at(len(v) / R) + TAIL) * R)
voice = np.zeros(total); cuts = [0] + [s for s, _ in GAPS] + [len(v) / R]
for a, b in zip(cuts, cuts[1:]):
    part = v[int(a * R):int(b * R)]; o = int(at(a + 1e-6) * R); voice[o:o + len(part)] += part
voice *= .8 / np.abs(voice).max()

hop = R // 30
env = np.array([np.sqrt((voice[i:i + hop] ** 2).mean()) for i in range(0, total - hop, hop)])
env = np.minimum(1, env / np.percentile(env, 95))

rng = np.random.default_rng(3)
def put(track, t, s, g=1):
    o = int(t * R); s = s[:max(0, len(track) - o)]; track[o:o + len(s)] += s * g
def pluck(f, d=1.6):
    t = np.arange(int(d * R)) / R
    return (np.sin(2 * np.pi * f * t) + .35 * np.sin(4 * np.pi * f * t) * np.exp(-6 * t) + .12 * np.sin(8 * np.pi * f * t) * np.exp(-14 * t)) * np.exp(-3.2 * t) * np.minimum(1, t / .004)
hz = lambda n: 440 * 2 ** ((n - 69) / 12)
music = np.zeros(total); beat = 60 / 96
CHORDS = [(48, 55, 64, 67, 71), (45, 52, 60, 64, 67), (41, 48, 57, 60, 64), (43, 50, 59, 62, 69)]
T = np.arange(int(4 * beat * R * 1.15)) / R
bar = 0
while bar * 4 * beat < total / R:
    c, s = CHORDS[bar % 4], bar * 4 * beat
    fade = np.minimum(1, T / .6) * np.minimum(1, (T[-1] - T) / .5)
    pad = sum(np.sin(2 * np.pi * hz(n) * T * d) for n in c[:4] for d in (.9985, 1.0015)) * fade
    put(music, s, pad, .022)
    for i, k in enumerate((1, 2, 3, 4, 3, 2, 4, 2)):
        put(music, s + i * beat / 2, pluck(hz(c[k] + 12)), .05 * (1 if i % 2 == 0 else .7))
    put(music, s, pluck(hz(c[0]), 2.2), .13)
    bar += 1
# The music steps back while someone speaks.
wide = np.convolve(env, np.ones(15) / 15, 'same'); speak = np.interp(np.arange(total), np.arange(len(wide)) * hop, wide)
music *= .62 - .37 * np.minimum(1, speak * 1.6)
music *= np.minimum(1, np.arange(total) / (R * .8)) * np.minimum(1, (total - np.arange(total)) / (R * 2.2))

fx = np.zeros(total)
def whoosh(d=.75):
    n = int(d * R); x = rng.normal(size=n); f = np.fft.rfft(x); q = np.fft.rfftfreq(n, 1 / R)
    f *= np.exp(-((np.log(np.maximum(q, 1) / 900)) ** 2) / .7); x = np.fft.irfft(f, n); x /= np.abs(x).max()
    return x * np.sin(np.linspace(0, np.pi, n)) ** 2
def click():
    n = int(.05 * R); t = np.arange(n) / R
    return (np.sin(2 * np.pi * 1500 * t) * .5 + rng.normal(size=n) * .3) * np.exp(-90 * t)
def pop(f=620):
    t = np.arange(int(.18 * R)) / R
    return np.sin(2 * np.pi * (f * t + 500 * t * t)) * np.exp(-22 * t) * np.minimum(1, t / .003)
events = json.load(open('events.json')) if os.path.exists('events.json') else []
for kind, t in events:
    put(fx, t, {'whoosh': whoosh, 'click': click, 'pop': pop}[kind](), {'whoosh': .10, 'click': .16, 'pop': .09}[kind])

mix = voice + music + fx
mix = np.tanh(mix * 1.05); mix *= .89 / np.abs(mix).max()
o = wave.open('mix.wav', 'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(R); o.writeframes((mix * 32767).astype(np.int16).tobytes())
open('timeline.js', 'w').write('window.TIME=' + json.dumps({'film': name[:-3], 'lang': name[-2:], 'scenes': scenes, 'spoken': [[at(a), at(b)] for a, b in spoken], 'length': total / R, 'env': [round(float(x), 2) for x in env]}))
print('length', total / R, 'voice/music rms', np.sqrt((voice ** 2).mean()), np.sqrt((music ** 2).mean()))
