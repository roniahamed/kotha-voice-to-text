"""Finds when each phrase of words.json is spoken, from the pauses in the voice. Run: python3 align.py guide-en. Writes spoken-guide-en.json."""
import json, sys, wave, re, unicodedata
import numpy as np
lang = sys.argv[1]
w = wave.open(f'voice-{lang}.wav'); r = w.getframerate(); a = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(float)
h = r // 100; e = np.array([np.sqrt((a[i:i + h] ** 2).mean()) for i in range(0, len(a) - h, h)]); quiet = e < e.max() * .022
runs, s = [], None
for i, q in enumerate(list(quiet) + [False]):
    if q and s is None: s = i
    elif not q and s is not None: runs.append((s / 100, i / 100)); s = None
first = runs[0][1] if runs and runs[0][0] == 0 else 0
last = runs[-1][0] if runs and runs[-1][1] >= len(e) / 100 - .02 else len(e) / 100
pauses = [p for p in runs if p[1] - p[0] >= .05 and p[0] > first and p[1] < last]
phrases, ends = [], set()
for scene in json.load(open('words.json'))[lang]:
    for p in scene: phrases.append(p[0] if isinstance(p, list) else p)
    ends.add(len(phrases) - 1)
# Vowel signs and marks take about as long as letters; punctuation inside a phrase is a small pause.
size = [len(re.sub(r'[^\w]', '', unicodedata.normalize('NFC', p))) + sum(not c.isalnum() and unicodedata.category(c)[0] == 'M' for c in p) + 3 * len(re.findall(r'[,?.।]\s', p)) + 2 for p in phrases]
speech = last - first - sum(b - a for a, b in pauses if b - a > .3)
rate = speech / sum(size); N = len(phrases); INF = 1e9
points = [(first, first)] + pauses + [(last, last)]
best = {(0, 0): (0, None)}
for n in range(1, N + 1):
    for j in range(n, len(points)):
        if n == N and j != len(points) - 1: continue
        want, top = size[n - 1] * rate, (INF, None)
        for i in range(n - 1, j):
            if (n - 1, i) not in best: continue
            long = points[j][0] - points[i][1]; gap = points[j][1] - points[j][0]
            c = best[n - 1, i][0] + (long - want) ** 2 / (want * .22 + .05) - (min(gap, 1) * (2.2 if n - 1 in ends else 1.0) if n < N else 0)
            if c < top[0]: top = (c, i)
        if top[1] is not None: best[n, j] = top
j, out = len(points) - 1, []
for n in range(N, 0, -1):
    i = best[n, j][1]; out.append((round(points[i][1], 2), round(points[j][0], 2))); j = i
out.reverse()
# Read by hand from the pauses of this recording, where long pauses inside sentences mislead the search. Remove after a new recording.
if lang == 'kotha-en': out[20:26] = [(44.92, 46.6), (47.01, 47.76), (48.23, 49.96), (50.92, 53.86), (54.37, 56.81), (57.53, 61.7)]
json.dump(out, open(f'spoken-{lang}.json', 'w'))
for k, ((s, t), p) in enumerate(zip(out, phrases)): print(f'{s:6.2f} {t:6.2f} {t - s:5.2f}/{size[k] * rate:5.2f} {"|" if k in ends else " "} {p}')
print([(round(a,2), round(b - a, 2)) for a, b in pauses if b - a > .25])
