"""Ambiances discrètes du prologue : feu, tonnerre, vent, lames, glace. Synthèse pure, aucun échantillon.

Usage : python ambiances.py MUSIQUE.wav SORTIE.wav   (numpy et ffmpeg)
"""
import subprocess, sys
import numpy as np

SR, DUR = 48000, 98.5
N = int(SR * DUR)
rng = np.random.default_rng(1489)
mix = np.zeros((N, 2))


def band(n, low, high, slope=1.0):
    """Bruit filtré entre deux fréquences, par le spectre."""
    f = np.fft.rfftfreq(n, 1 / SR)
    shape = 1 / (1 + (low / np.maximum(f, 1)) ** 4) / (1 + (f / high) ** 4) / np.maximum(f, 20) ** (slope / 2)
    x = np.fft.irfft(shape * np.exp(2j * np.pi * rng.random(len(f))), n)
    return x / np.sqrt(np.mean(x ** 2))


def add(at, x, db, pan=0.0):
    i, g = int(at * SR), 10 ** (db / 20)
    n = min(len(x), N - i)
    mix[i:i + n, 0] += x[:n] * g * np.sqrt((1 - pan) / 2) * 1.414
    mix[i:i + n, 1] += x[:n] * g * np.sqrt((1 + pan) / 2) * 1.414


def fade(x, a, b):
    k = np.ones(len(x)); i, j = int(a * SR), int(b * SR)
    k[:i] = np.linspace(0, 1, i) ** 2; k[-j:] = np.linspace(1, 0, j) ** 2
    return x * k


def fire(a, b, db):
    n = int((b - a) * SR); x = band(n, 60, 500) * .35
    for _ in range(int((b - a) * 13)):
        i, m = rng.integers(0, n - 2400), int(rng.integers(150, 1400))
        x[i:i + m] += rng.standard_normal(m) * np.exp(-np.linspace(0, 7, m)) * rng.random() ** 2 * 3
    add(a, fade(x, .5, .5), db, rng.uniform(-.2, .2))


def wind(a, b, db):
    n = int((b - a) * SR); t = np.arange(n) / SR
    x = band(n, 180, 900) * (.6 + .4 * np.sin(t * 1.3 + 1)) + band(n, 700, 1100) * .3 * (.5 + .5 * np.sin(t * 2.1))
    add(a, fade(x, .7, .7), db)


def thump(at, db, pitch=58, length=1.1):
    t = np.arange(int(length * SR)) / SR
    add(at, np.sin(2 * np.pi * (pitch * t + 1.6 * (1 - np.exp(-t * 18)))) * np.exp(-t * 5.5) + band(len(t), 40, 300) * .25 * np.exp(-t * 9), db)


def clash(at, db, pan):
    t = np.arange(int(1.3 * SR)) / SR; base = rng.uniform(820, 1080)
    x = sum(np.sin(2 * np.pi * base * r * t + rng.random() * 6) * np.exp(-t * d) * a
            for r, d, a in [(1, 6, .5), (1.51, 8, .4), (2.27, 11, .34), (3.16, 15, .25), (4.43, 21, .18)])
    add(at, x + band(len(t), 1500, 7000, 0) * .5 * np.exp(-t * 55), db, pan)


def thunder(at, db):
    t = np.arange(int(3.2 * SR)) / SR
    add(at, band(len(t), 30, 260) * np.exp(-t * 1.5) * (1 + .5 * np.sin(t * 9)) + band(len(t), 400, 5000, 0) * np.exp(-t * 16) * .9, db)


def shatter(at, db):
    thump(at, db + 2, 46)
    for _ in range(34):
        m = int(rng.integers(900, 5200)); u = np.arange(m) / SR
        add(at + rng.random() ** 2 * .9, np.sin(2 * np.pi * rng.uniform(1900, 5600) * u) * np.exp(-u * 60), db - 9 - rng.random() * 8, rng.uniform(-.7, .7))


fire(1, 7.4, -46); fire(7.4, 19.4, -35); fire(27, 31.05, -39); fire(75, 79.1, -45)
thunder(9.92, -21)
[clash(at, db, pan) for at, db, pan in [(20.86, -27, -.1), (21.8, -28, .1), (27.83, -24, -.15), (28.62, -25, .15), (29.42, -24, -.1), (30.22, -23, .1)]]
thump(22.85, -17); thump(31.86, -15, 50, 1.6)
wind(46.4, 52.6, -37); wind(52.4, 55.6, -38); wind(69.6, 72.1, -35)
shatter(70.9, -20); thump(73.15, -16, 44, 1.5)

# Un peu de salle, pour que tout vienne du même lieu que l'orchestre.
t = np.arange(int(1.8 * SR)) / SR
wet = np.zeros_like(mix)
for c in range(2):
    ir = rng.standard_normal(len(t)) * np.exp(-t * 3.6); ir /= np.sqrt(np.sum(ir ** 2))
    size = 1 << int(np.ceil(np.log2(N + len(ir))))
    wet[:, c] = np.fft.irfft(np.fft.rfft(mix[:, c], size) * np.fft.rfft(ir, size), size)[:N]
mix = mix * .8 + wet * .3

raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', sys.argv[1], '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
music = np.frombuffer(raw, np.float32).reshape(-1, 2).astype(float); n = min(len(music), N)
level = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9)
for a, b in [(0, 7.5), (7.5, 13.5), (13.5, 19.5), (19.5, 27), (27, 33), (46.5, 52.5), (67.5, 75), (75, 82.5)]:
    i, j = int(a * SR), int(b * SR)
    print(f'{a:5}-{b:<5} musique {level(music[i:j]):6.1f} dB, ambiances {level(mix[i:j]):6.1f} dB')
total = (music[:n] + mix[:n]).astype(np.float32)
print('crête', round(20 * np.log10(np.abs(total).max()), 2), 'dBFS')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-i', '-', '-c:a', 'pcm_f32le', sys.argv[2]], input=total.tobytes(), check=True)
