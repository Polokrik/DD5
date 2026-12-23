"""Musique du Clan d'Estain : un thème, cinq boucles pour le jeu et un prologue pour la vidéo.

Chaque note est écrite ici. Le rendu utilise la skill music-production (FluidSynth, banques d'orchestre CC0/MIT).
  MUSIC_SKILL=<dossier scripts de la skill> python clan.py <dossier de sortie> [morceau…]
Chaque morceau reçoit son dossier et son song.json, à rendre avec « studio.py render ».
"""
import json
import os
import sys
from pathlib import Path

sys.path.insert(0, os.environ['MUSIC_SKILL'])
from musiclib import blocks, expression, voicing  # noqa: E402
from musiclib.builder import Song, pitch_of  # noqa: E402

CONFIG = Path.home() / '.music-skill/local-config.studio.json'
HERE = Path(__file__).resolve().parent

# ───────── Le thème, en degrés : (degré, durée en temps). Il monte d'une quinte, retombe, puis va plus haut. ─────────
THEME_A = [(1, 1.5), (2, .5), (3, 1), (5, 1), (4, 2.5), (3, .5), (2, 1), (3, 1.5), (2, .5), (1, 1), (3, 1), (2, 4),
           (1, 1.5), (2, .5), (3, 1), (5, 1), (7, 2.5), (6, .5), (5, 1), (6, 1.5), (5, .5), (4, 1), (3, 1), (5, 4)]
THEME_B = [(5, 1), (7, 1), (8, 2), (7, 1.5), (6, .5), (5, 1), (3, 1), (6, 1), (7, 1), (8, 2), (7, 3), (4, 1),
           (5, 1), (8, 1), (10, 2), (9, 1.5), (8, .5), (7, 1), (5, 1), (6, 1.5), (5, .5), (4, 1), (6, 1), (5, 4)]
MINOR = [0, 2, 3, 5, 7, 8, 10]
MIXO = [0, 2, 4, 5, 7, 9, 10]
MAJOR = [0, 2, 4, 5, 7, 9, 11]


def degree(tonic, scale, d):
    return pitch_of(tonic) + scale[(d - 1) % 7] + 12 * ((d - 1) // 7)


def lay(song, part, notes, bar, tonic, scale, velocity=76, stretch=1, gate=.97, shape=6, swap=None):
    """Pose une phrase en degrés à partir d'une mesure; swap remplace une hauteur (altérations)."""
    beats = song.project['clock']['meter'][0] * 4 / song.project['clock']['meter'][1]
    at = 0
    for d, length in notes:
        pitch = degree(tonic, scale, d) if not isinstance(d, str) else pitch_of(d)
        pitch = (swap or {}).get(pitch, pitch)
        accent = shape if at % 4 == 0 else (shape // 2 if length >= 2 else 0)
        part.note(bar + int(at // beats), at % beats + 1, pitch, length * stretch * gate, velocity=min(118, velocity + accent), )
        at += length * stretch


def orch(song, ident, role, instrument, level, pan=0, depth=4, **mix):
    base = {'level_dbfs': level, 'pan': pan, 'depth_m': depth, 'reverb_db': -13, 'space': 'hall'}
    base.update(mix)
    base['depth_m'] = min(10, base['depth_m'])
    return song.part(ident, role, instrument, mix=base)


def pads(song, parts, low, high, velocity, bars=None, voices=None, against=None, gate=1.0):
    """Accords tenus, voix par voix : chaque pupitre garde sa ligne, les notes communes restent."""
    changes = [c for c in song.changes() if bars is None or bars[0] <= c[0] <= bars[1]]
    notes = []
    chords = voicing.voice_lead([s for _, _, s, _ in changes], voices or len(parts), low, high, relax=False, notes=notes)
    for (bar, beat, _, beats), chord in zip(changes, chords):
        for part, pitch in zip(parts, chord if len(parts) > 1 else [chord]):
            v = velocity(bar) if callable(velocity) else velocity
            if isinstance(pitch, list):
                part.chord(bar, beat, pitch, beats * gate, velocity=v)
            else:
                part.note(bar, beat, pitch, beats * gate, velocity=v)


def root(symbol, octave):
    head = symbol.split('/')[-1] if '/' in symbol else symbol
    name = head[:2] if len(head) > 1 and head[1] in '#b' else head[:1]
    return pitch_of(f'{name}{octave}')


def tones(symbol, low, high):
    from musiclib.harmony import parse
    pcs = parse(symbol)['pcs']
    return [p for p in range(pitch_of(low), pitch_of(high) + 1) if p % 12 in pcs]


def write_harmony(song, bars, start=1):
    for i, symbol in enumerate(bars):
        if isinstance(symbol, tuple):
            for beat, s in symbol:
                song.harmony(start + i, beat, s)
        elif symbol:
            song.harmony(start + i, 1, symbol)


def new_song(title, bars, tempo, meter=(4, 4), style='orchestral/cinematic', tail=5, loop=True, lufs=-18, **kw):
    song = Song(title, bars=bars, tempo=tempo, meter=meter, tail_seconds=tail, config=CONFIG, performance={'version': 2}, **kw)
    song.project['mix'] = {'chain': 'bus', 'rules': 2, 'target_lufs': lufs, 'dynamics': 'wide', 'c80_db': 6}
    if loop:
        song.project['loop'] = {'start_bar': 0}
    return song


def finish(song, out, words):
    song.project['association'] = words
    end = sum(sec['bars'] for sec in song.project['sections']) * song.project['clock']['meter'][0] * 4 / song.project['clock']['meter'][1]
    for track in song.project['tracks']:  # une résonance ne dépasse pas la dernière barre : la boucle s'y referme
        for note in track['notes']:
            note['duration'] = min(note['duration'], end - note['on'])
    expression.apply(song.project, {}, seed=blocks.seed(song.project['title']), drift='time')
    out.mkdir(parents=True, exist_ok=True)
    print(song.save(out / 'song.json'))


# ───────────────────────── 1. Verdure en flammes ─────────────────────────
def verdure():
    song = new_song('Verdure en flammes', 32, 112)
    for name, n, why in [('alarme', 8, 'ostinato grave, appels de cor'), ('assaut', 8, 'le thème aux cors, sur l’ostinato'), ('ombre', 8, 'le dragon passe : trémolos, harmonie qui glisse'), ('remparts', 8, 'seconde phrase du thème, violons, puis retour')]:
        song.section(name, n, why)
    write_harmony(song, ['Dm', 'Dm', 'Bb/D', 'Dm', 'Dm', 'Gm/D', 'Bb', 'A',
                         'Dm', 'C', 'Bb', 'Am', 'Dm', 'F', 'Gm', 'A',
                         'Dm', 'Eb/D', 'Dm', 'Cm/D', 'Bb', 'Gm', 'Eb', 'A',
                         'Dm', 'F', 'Bb', 'C', 'Dm', 'Am', 'Gm', 'A'])
    celli = orch(song, 'violoncelles', 'harmony', 'vsco_strings 1:42', -23, .35, 4)
    altos = orch(song, 'altos', 'harmony', 'vsco_strings 1:41', -27, .15, 4)
    basses = orch(song, 'contrebasse', 'bass', 'vsco_extra 0:43', -22, .4, 6)
    v2 = orch(song, 'violons2', 'harmony', 'vsco_strings 0:40', -28, -.25, 4)
    al = orch(song, 'altos_tenus', 'harmony', 'vsco_strings 0:41', -28, .15, 4)
    cors = orch(song, 'cors', 'melody', 'iowa_brass 0:60', -20, -.2, 9, facing='back')
    violons = orch(song, 'violons', 'melody', 'vsco_strings 0:40', -20, -.45, 3)
    tromb = orch(song, 'trombones', 'harmony', 'vsco_extra 0:57', -27, .25, 9)
    timb = orch(song, 'timbales', 'drums', 'vcsl 0:47', -24, .05, 10)
    kit = orch(song, 'percussions', 'drums', 'vcsl 128:48', -23, 0, 10)
    for bar in range(1, 33):
        chord = song.chord_at(bar, 1)
        low, quiet = root(chord, 2), 17 <= bar <= 20
        base = 62 if bar <= 8 else 70 if bar <= 16 else 58 if quiet else 74
        fifth = min(tones(chord, 'G2', 'C#3'), key=lambda p: abs(p - low - 7))
        # Ostinato 3+3+2 : le pas de course du convoi.
        for k in range(8):
            strong = k in (0, 3, 6)
            if quiet and not strong:
                continue
            celli.note(bar, 1 + k / 2, low if strong else fifth, .42, velocity=base + (14 if strong else 0) - (k % 2) * 3)
        if not quiet:
            triad = tones(chord, 'D3', 'C4')
            for k in (1, 2, 4, 5, 7):
                altos.note(bar, 1 + k / 2, triad[(k + bar) % len(triad)], .4, velocity=base - 6 + (k == 7) * 6)
        basses.note(bar, 1, root(chord, 1) if root(chord, 1) >= pitch_of('E1') else root(chord, 2), 3.9, velocity=base)
        timb.note(bar, 1, 38 if 'D' in chord or chord == 'Dm' else max(38, root(chord, 2)), 1, velocity=base + 4)
        if bar % 2 == 0 and not quiet:
            timb.note(bar, 4, 45, .5, velocity=base - 6); timb.note(bar, 4.5, 45, .5, velocity=base)
        kit.note(bar, 1, 36, 1, velocity=base)
        if bar > 8 and not quiet:
            kit.note(bar, 2.5, 36, 1, velocity=base - 14)
        if bar in (8, 16, 24):
            for k in range(4):
                kit.note(bar, 3 + k / 2, 38, .4, velocity=52 + k * 6)
        if bar in (9, 25):
            kit.note(bar, 1, 55, 4, velocity=58)
        if bar == 24:
            kit.note(bar, 1, 59, 4, velocity=60)
    # Appels : la première cellule du thème, d'abord seule.
    for bar, notes in [(3, [('D4', 1.5), ('E4', .5), ('F4', 2)]), (5, [('D4', 1.5), ('E4', .5), ('F4', 1), ('A4', 1), ('G4', 3)]), (7, [('F4', 3), ('E4', 1), ('E4', 3.5)])]:
        lay(song, cors, notes, bar, 'D4', MINOR, 66)
    lay(song, cors, THEME_A, 9, 'D4', MINOR, 78)
    lay(song, violons, THEME_B, 25, 'D4', MINOR, 80)
    lay(song, violons, [('D5', 4), ('Eb5', 4), ('D5', 4), ('Eb5', 2), ('C5', 2), ('D5', 4), ('Bb4', 4), ('G4', 4), ('A4', 2), ('C#5', 2)], 17, 'D4', MINOR, 58)
    lay(song, cors, [('A3', 4), ('C4', 4), ('D4', 4), ('E4', 4), ('F4', 4), ('E4', 4), ('D4', 4), ('C#4', 3.5)], 25, 'D4', MINOR, 66)
    pads(song, [al, v2], 55, 74, lambda b: 52 if b <= 8 else 60 if b <= 16 else 50 if b <= 24 else 64)
    for bar in (17, 18, 19, 20, 21, 22, 23, 24, 29, 30, 31, 32):
        chord = song.chord_at(bar, 1)
        t = [p for p in tones(chord, 'F3', 'D4') if not (bar in (18, 20) and p % 12 == 2)]
        tromb.note(bar, 1, t[0], 3.8, velocity=56 if bar < 24 else 66)
        tromb.note(bar, 1, t[-1], 3.8, velocity=54 if bar < 24 else 64)
    song.project['plan'] = {'identity': 'ostinato 3+3+2 sous le thème du Clan', 'high_point': {'section': 'remparts', 'means': 'seconde phrase du thème, violons à l’aigu, toute la masse'},
                            'sections': [{'section': 'assaut', 'leads': 'cors'}, {'section': 'remparts', 'leads': 'violons'}]}
    return song


# ───────────────────────── 2. La route de l'or ─────────────────────────
def route():
    song = new_song('La route de l’or', 32, 96)
    for name, n, why in [('depart', 4, 'harpe et pizzicati'), ('theme', 8, 'le thème en majeur à la flûte'), ('reprise', 8, 'hautbois, contrechant de clarinette'), ('horizon', 8, 'seconde phrase, violons'), ('halte', 4, 'la harpe ramène au départ')]:
        song.section(name, n, why)
    A = ['G', 'Am7', 'Em', 'D', 'G', 'F', 'C', 'D']
    write_harmony(song, ['G', 'C/G', 'G', 'D'] + A + A + ['Em7', 'Bm7', 'C', 'D', 'G', 'D/F#', 'Am7', 'D'] + ['C', 'G/B', 'Am7', 'D'])
    harpe = orch(song, 'harpe', 'harmony', 'vcsl 0:46', -23, -.3, 4)
    flute = orch(song, 'flute', 'melody', 'vsco 0:73', -21, -.1, 5)
    hautbois = orch(song, 'hautbois', 'melody', 'vsco 0:68', -22, .12, 5)
    clar = orch(song, 'clarinette', 'harmony', 'vsco 0:71', -26, .2, 6)
    violons = orch(song, 'violons', 'melody', 'vsco_strings 0:40', -22, -.45, 3)
    al = orch(song, 'altos', 'harmony', 'vsco_strings 0:41', -28, .15, 4)
    vc = orch(song, 'violoncelles', 'harmony', 'vsco_strings 0:42', -28, .35, 4)
    pizz = orch(song, 'pizzicati', 'bass', 'vsco_strings 2:42', -21, .35, 4)
    cb = orch(song, 'contrebasse', 'bass', 'vsco_extra 3:43', -23, .4, 6)
    cor = orch(song, 'cor', 'harmony', 'iowa_brass 0:60', -27, -.2, 9, facing='back')
    kit = orch(song, 'percussions', 'drums', 'vcsl 128:48', -31, .1, 9)
    for bar in range(1, 33):
        chord = song.chord_at(bar, 1)
        t = tones(chord, 'G3', 'E5')
        i = bar % 2
        pattern = [t[0 + i], t[2], t[3], t[4], t[2], t[3], t[1 + i], t[3]] if bar % 4 else [t[0], t[2], t[4], t[5 % len(t)], t[4], t[3], t[2], t[1]]
        for k, p in enumerate(pattern):
            harpe.note(bar, 1 + k / 2, p, min(1, 4 - k / 2), velocity=(64 if k in (0, 4) else 52) - (6 if 5 <= bar <= 12 else 0) + (k == 3) * 3)
        low = root(chord, 2)
        fifth = min(tones(chord, 'G2', 'D3'), key=lambda p: abs(p - low - 7))
        pizz.note(bar, 1, low, .9, velocity=70); pizz.note(bar, 3, fifth, .9, velocity=60)
        if bar > 4:
            pizz.note(bar, 4.5, low + 12 if low + 12 <= 62 else low, .4, velocity=54)
        cb.note(bar, 1, root(chord, 1) if root(chord, 1) >= pitch_of('E1') else low, 1.8, velocity=64)
        if bar > 12:
            kit.note(bar, 1, 54, .5, velocity=44); kit.note(bar, 3, 54, .5, velocity=52)
            if bar % 2 == 0:
                kit.note(bar, 4.5, 54, .3, velocity=38)
        if bar in (5, 13, 21):
            kit.note(bar, 1, 81, 2, velocity=46)
    lay(song, flute, THEME_A, 5, 'G4', MIXO, 68)
    lay(song, hautbois, THEME_A, 13, 'G4', MIXO, 68)
    lay(song, clar, [('B4', 2), ('D5', 2), ('C5', 2), ('A4', 2), ('G4', 2), ('E4', 2), ('F#4', 1), ('A4', 1), ('D5', 2), ('B4', 2), ('G4', 2), ('A4', 2), ('F4', 2), ('E4', 2), ('G4', 2), ('F#4', 3.5)], 13, 'G4', MIXO, 60)
    lay(song, violons, THEME_B, 21, 'G4', MAJOR, 72)
    lay(song, flute, [('B5', 4), ('A5', 4), ('G5', 4), ('F#5', 4), ('D6', 2), ('B5', 2), ('A5', 4), ('G5', 4), ('F#5', 3.5)], 21, 'G4', MIXO, 58)
    lay(song, cor, [('G4', 4), ('F#4', 4), ('E4', 4), ('D4', 4), ('D4', 4), ('D4', 4), ('C4', 4), ('D4', 3.5)], 21, 'G4', MIXO, 60)
    lay(song, hautbois, [('E5', 1.5), ('D5', .5), ('C5', 2), ('D5', 3), ('B4', 1), ('C5', 1.5), ('B4', .5), ('A4', 1), ('C5', 1), ('A4', 3.5)], 29, 'G4', MIXO, 62)
    pads(song, [vc, al], 48, 67, lambda b: 48 if b <= 12 else 54 if b <= 20 else 62 if b <= 28 else 50)
    song.project['plan'] = {'identity': 'le thème du Clan en majeur, au pas du convoi', 'high_point': {'section': 'horizon', 'means': 'violons, note la plus haute du thème'},
                            'sections': [{'section': 'theme', 'leads': 'flute'}, {'section': 'reprise', 'leads': 'hautbois', 'answers': ['clarinette']}, {'section': 'horizon', 'leads': 'violons'}]}
    return song


# ───────────────────────── 3. Sous la montagne ─────────────────────────
def souterrains():
    song = new_song('Sous la montagne', 24, 66, tail=7)
    for name, n, why in [('seuil', 8, 'bourdon, gouttes, clarinette basse'), ('galerie', 8, 'violoncelle seul, le thème ralenti'), ('fond', 8, 'le bourdon descend, réponse des bois graves')]:
        song.section(name, n, why)
    write_harmony(song, ['Dm', 'Dm', 'Eb/D', 'Dm', 'Dm', 'Bb/D', 'Gm/D', 'Am/D',
                         'Dm', 'Dm', 'Gm/D', 'Gm/D', 'Bb', 'Bb', 'Eb', 'A',
                         'Dm', 'Cm/D', 'Bb', 'Gm', 'Dm', 'Eb/D', 'Gm/D', 'A'])
    clb = orch(song, 'clarinette_basse', 'melody', 'iowa_winds 0:70', -21, -.15, 5)
    vc = orch(song, 'violoncelle', 'melody', 'cello_bigcat 0:42', -20, .1, 3)
    cb = orch(song, 'contrebasse', 'bass', 'vsco_extra 0:43', -23, .35, 6)
    al = orch(song, 'altos', 'harmony', 'vsco_strings 0:41', -29, .2, 6)
    v2 = orch(song, 'violons', 'harmony', 'vsco_strings 0:40', -31, -.35, 7)
    harpe = orch(song, 'harpe', 'harmony', 'vcsl 0:46', -26, -.35, 6)
    gouttes = orch(song, 'gouttes', 'harmony', 'iowa_perc 0:10', -34, .45, 10)
    basson = orch(song, 'basson', 'harmony', 'vsco 0:70', -25, .1, 7)
    timb = orch(song, 'timbales', 'drums', 'vcsl 0:47', -29, 0, 11)
    kit = orch(song, 'gong', 'drums', 'vcsl 128:48', -33, 0, 12)
    for bar in range(1, 25):
        chord = song.chord_at(bar, 1)
        low = root(chord, 2)
        cb.note(bar, 1, low if low <= 50 else low - 12, 4, velocity=54)
        timb.note(bar, 1, 38, 1, velocity=46)
        timb.note(bar, 1.75, 38, 1, velocity=36)
        t = tones(chord, 'D3', 'A4')
        if bar % 2:
            for k, p in enumerate([t[0], t[2], t[3]]):
                harpe.note(bar, 2 + k, p, 3 - k, velocity=50 - k * 4)
        elif bar % 4 == 0:
            harpe.note(bar, 3, t[1], 2, velocity=44)
    drops = [(1, 3.5, 'A6'), (2, 2.25, 'D7'), (4, 1.75, 'A6'), (5, 4, 'F6'), (7, 2.5, 'D7'), (8, 3.25, 'E6'), (10, 2, 'A6'), (11, 4.25, 'G6'), (13, 3, 'D7'), (15, 1.5, 'Bb6'), (17, 3.75, 'A6'), (18, 2.5, 'G6'), (20, 4, 'D7'), (22, 1.25, 'G6'), (23, 3.5, 'Bb6'), (24, 3, 'E6')]
    for i, (bar, beat, p) in enumerate(drops):
        gouttes.note(bar, beat, p, 1, velocity=48 + (i * 7) % 17)
    lay(song, clb, [('D3', 3), ('E3', 1), ('F3', 2), ('A3', 2), ('G3', 5), ('F3', 1), ('D3', 2), ('D3', 1), ('E3', 1), ('F3', 3), ('E3', 1), ('D3', 2), ('Bb2', 2), ('A2', 3.5)], 2, 'D3', MINOR, 60)
    lay(song, vc, [('D3', 3), ('E3', 1), ('F3', 2), ('A3', 2), ('Bb3', 5), ('A3', 1), ('G3', 2), ('F3', 3), ('G3', 1), ('D4', 4), ('Bb3', 3), ('G3', 1), ('A3', 2), ('C#4', 1.5)], 9, 'D3', MINOR, 70)
    lay(song, basson, [('F3', 4), ('Eb3', 3), ('D3', 1), ('D3', 4), ('Bb2', 3), ('C3', 1), ('A2', 6), ('Bb2', 2), ('D3', 4), ('E3', 3.5)], 17, 'D3', MINOR, 58)
    lay(song, clb, [('A3', 3), ('G3', 1), ('G3', 4), ('F3', 3), ('E3', 1), ('D3', 4), ('F3', 2), ('E3', 2), ('G3', 4), ('Bb3', 3), ('G3', 1), ('A3', 3.5)], 17, 'D3', MINOR, 54)
    pads(song, [al, v2], 55, 74, lambda b: 40 if b <= 8 else 48 if b <= 16 else 43)
    for bar in (1, 13):
        kit.note(bar, 1, 52, 8, velocity=40)
    song.project['plan'] = {'identity': 'battement de cœur aux timbales, gouttes et bourdon de ré', 'high_point': {'section': 'galerie', 'means': 'violoncelle seul, ré aigu'},
                            'sections': [{'section': 'seuil', 'leads': 'clarinette_basse'}, {'section': 'galerie', 'leads': 'violoncelle'}, {'section': 'fond', 'leads': 'clarinette_basse', 'answers': ['basson']}]}
    return song


# ───────────────────────── 4. Cumulus ─────────────────────────
WALTZ = [(1, 1), (2, .5), (3, .5), (5, 1), (4, 2), (3, 1), (3, 1), (2, 1), (1, 1), (2, 3), (1, 1), (2, .5), (3, .5), (5, 1), (7, 2), (6, 1), (6, 1), (5, .5), (4, .5), (3, 1), (5, 3)]
WALTZ_B = [(5, 1), (7, 1), (8, 1), (7, 1.5), (6, .5), (5, 1), (6, 1), (7, 1), (8, 1), (7, 3), (5, 1), (8, 1), (10, 1), (9, 1.5), (8, .5), (7, 1), (6, 1), (5, 1), (4, 1), (5, 3)]


def cumulus():
    song = new_song('Cumulus', 40, 92, meter=(3, 4), tail=7)
    for name, n, why in [('brume', 8, 'harpe, crotales, chœur'), ('cour', 8, 'le thème à la flûte alto'), ('runes', 8, 'violon seul, glockenspiel'), ('hauteurs', 8, 'seconde phrase, violons et chœur'), ('brume_retour', 8, 'la harpe se vide')]:
        song.section(name, n, why)
    A = ['Bm', 'A', 'G', 'F#m', 'Bm', 'D', 'Em', 'F#m']
    write_harmony(song, ['Gmaj7', 'A/G', 'Gmaj7', 'A/G', 'Bm', 'A', 'Gmaj7', 'F#m7'] + A + A + ['Bm', 'D', 'G', 'A', 'Bm', 'F#m', 'Em7', 'F#m'] + ['Gmaj7', 'A/G', 'Gmaj7', 'A/G', 'Em7', 'D/F#', 'Gmaj7', 'F#m7'])
    harpe = orch(song, 'harpe', 'harmony', 'vcsl 0:46', -22, -.3, 4)
    choeur = orch(song, 'choeur', 'harmony', 'default 0:52', -28, 0, 10)
    altof = orch(song, 'flute_alto', 'melody', 'iowa_winds 0:73', -21, .1, 5)
    solo = orch(song, 'violon_seul', 'melody', 'iowa_strings 0:40', -22, -.2, 4)
    violons = orch(song, 'violons', 'melody', 'vsco_strings 0:40', -23, -.4, 4)
    al = orch(song, 'altos', 'harmony', 'vsco_strings 0:41', -30, .2, 5)
    cb = orch(song, 'contrebasse', 'bass', 'vsco_extra 0:43', -25, .3, 6)
    glock = orch(song, 'glockenspiel', 'harmony', 'vsco 0:9', -31, .35, 8)
    cor = orch(song, 'cor', 'harmony', 'iowa_brass 0:60', -27, -.15, 10, facing='back')
    kit = orch(song, 'cymbales', 'drums', 'vcsl 128:48', -33, 0, 11)
    for bar in range(1, 41):
        chord = song.chord_at(bar, 1)
        t = tones(chord, 'D3', 'F#5')
        up = [t[1], t[3], t[4], t[6], t[4], t[3]] if bar % 2 else [t[2], t[4], t[5], t[7 % len(t)], t[5], t[4]]
        for k, p in enumerate(up):
            harpe.note(bar, 1 + k / 2, p, min(1.4, 3 - k / 2), velocity=(60 if k == 0 else 48) + (4 if 25 <= bar <= 32 else 0))
        if bar > 8:
            r = root(chord, 2)
            cb.note(bar, 1, r if r <= 50 else r - 12, 2.9, velocity=52 if bar < 25 or bar > 32 else 62)
        high = tones(chord, 'F#6', 'F#7')
        if bar <= 8 or 17 <= bar <= 24 or bar > 32:
            glock.note(bar, 1 + (bar % 3), high[bar % len(high)], 1, velocity=50)
            if bar % 2 == 0:
                glock.note(bar, 2.5, high[(bar + 2) % len(high)], 1, velocity=42)
    for bar in (9, 25):
        kit.note(bar, 1, 81, 2, velocity=46)
    kit.note(24, 1, 59, 3, velocity=44)
    lay(song, altof, WALTZ, 9, 'B4', MINOR, 66)
    lay(song, solo, WALTZ, 17, 'B4', MINOR, 64)
    lay(song, violons, WALTZ_B, 25, 'B3', MINOR, 72)
    lay(song, altof, WALTZ_B, 25, 'B4', MINOR, 58, swap={pitch_of('C#7'): pitch_of('C#6'), pitch_of('D6'): pitch_of('D6')})
    lay(song, cor, [('F#4', 3), ('F#4', 3), ('G4', 3), ('E4', 3), ('F#4', 3), ('C#4', 3), ('E4', 3), ('F#4', 2.7)], 25, 'B3', MINOR, 56)
    lay(song, cor, [('B3', 3), ('C#4', 3), ('B3', 3), ('A3', 3), ('B3', 3), ('D4', 3), ('E4', 3), ('C#4', 2.7)], 17, 'B3', MINOR, 48)
    changes = song.changes()
    chords = voicing.voice_lead([s for *_, s, _ in changes], 3, 57, 74)
    for (bar, beat, _, beats), chord in zip(changes, chords):
        v = 46 if bar <= 8 or bar > 32 else 40 if bar <= 24 else 56
        choeur.chord(bar, beat, chord[1:], beats, velocity=v)
        al.note(bar, beat, chord[0], beats, velocity=v)
    song.project['plan'] = {'identity': 'valse suspendue, harpe et runes de verre', 'high_point': {'section': 'hauteurs', 'means': 'chœur, violons, note la plus haute du thème'},
                            'sections': [{'section': 'cour', 'leads': 'flute_alto'}, {'section': 'runes', 'leads': 'violon_seul'}, {'section': 'hauteurs', 'leads': 'violons'}]}
    return song


# ───────────────────────── 5. Le Conseil de Waterdeep ─────────────────────────
def conseil():
    song = new_song('Le Conseil de Waterdeep', 24, 76, tail=6)
    for name, n, why in [('salle', 8, 'choral de cordes, violoncelles au thème'), ('serment', 8, 'thème aux cors, contrechant des bois'), ('avenir', 8, 'seconde phrase, tutti contenu, demi-cadence')]:
        song.section(name, n, why)
    write_harmony(song, ['F', 'Gm7', 'Dm', 'C', 'F', 'Eb', 'Bb', 'C',
                         'F', 'C/E', 'Dm', 'C', 'F', 'Cm7', 'Bb', 'C',
                         'Dm7', 'C', 'Bb', 'C', 'F', 'C/E', 'Gm7', 'C'])
    vcm = orch(song, 'violoncelles', 'melody', 'vsco_strings 0:42', -20, .3, 3)
    v1 = orch(song, 'violons', 'melody', 'vsco_strings 0:40', -21, -.45, 3)
    v2 = orch(song, 'violons2', 'harmony', 'vsco_strings 0:40', -27, -.2, 4)
    al = orch(song, 'altos', 'harmony', 'vsco_strings 0:41', -26, .15, 4)
    cb = orch(song, 'contrebasse', 'bass', 'vsco_extra 0:43', -22, .4, 6)
    cors = orch(song, 'cors', 'melody', 'iowa_brass 0:60', -20, -.2, 9, facing='back')
    tromp = orch(song, 'trompette', 'harmony', 'vsco 0:56', -26, .15, 10)
    fl = orch(song, 'flute', 'harmony', 'vsco 0:73', -26, -.1, 6)
    cl = orch(song, 'clarinette', 'harmony', 'vsco 0:71', -26, .1, 6)
    harpe = orch(song, 'harpe', 'harmony', 'vcsl 0:46', -26, -.35, 5)
    timb = orch(song, 'timbales', 'drums', 'vcsl 0:47', -28, 0, 11)
    for bar in range(1, 25):
        chord = song.chord_at(bar, 1)
        low = root(chord, 2)
        v = 54 if bar <= 8 else 60 if bar <= 16 else 68
        if low <= pitch_of('D4'):
            cb.note(bar, 1, root(chord, 1) if root(chord, 1) >= pitch_of('E1') else low, 2, velocity=v)
            cb.note(bar, 3, low, 1.9, velocity=v - 5)
        t = tones(chord, 'F3', 'F5')
        for k in range(4):
            harpe.note(bar, 1 + k, t[[0, 2, 4, 3][k] + (bar % 2)], min(1.6, 4 - k), velocity=52 - k * 2)
        if bar > 8 and bar % 2:
            timb.note(bar, 1, pitch_of('F2') if chord[0] == 'F' else pitch_of('D2') if chord[0] == 'D' else pitch_of('Bb2'), 1.5, velocity=48)
        if bar in (16, 24):
            for k in range(4):
                timb.note(bar, 3 + k / 2, 'C3', .5, velocity=44 + k * 4)
    lay(song, vcm, THEME_A, 1, 'F3', MIXO, 66)
    lay(song, cors, THEME_A, 9, 'F3', MIXO, 70)
    lay(song, v1, THEME_B, 17, 'F4', MIXO, 74, swap={pitch_of('Eb5'): pitch_of('E5')})
    lay(song, fl, [('A5', 2), ('C6', 2), ('G5', 4), ('F5', 2), ('A5', 2), ('G5', 4), ('A5', 2), ('C6', 2), ('Bb5', 2), ('G5', 2), ('F5', 4), ('E5', 3.5)], 9, 'F4', MAJOR, 56)
    lay(song, cl, [('C5', 4), ('C5', 2), ('Bb4', 2), ('A4', 4), ('C5', 4), ('A4', 4), ('G4', 4), ('D5', 2), ('Bb4', 2), ('G4', 3.5)], 9, 'F4', MAJOR, 54)
    lay(song, tromp, [('A4', 4), ('G4', 4), ('F4', 4), ('G4', 4), ('C5', 4), ('C5', 4), ('Bb4', 4), ('G4', 3.5)], 17, 'F4', MAJOR, 58)
    lay(song, cors, [('D4', 4), ('C4', 4), ('D4', 4), ('E4', 4), ('F4', 4), ('E4', 4), ('D4', 4), ('C4', 3.5)], 17, 'F3', MIXO, 64)
    lay(song, vcm, [('F3', 4), ('E3', 4), ('D3', 4), ('C3', 2), ('E3', 2), ('F3', 4), ('G3', 4), ('G3', 2), ('F3', 2), ('E3', 3.5)], 17, 'F3', MIXO, 64)
    pads(song, [al, v2], 57, 74, lambda b: 52 if b <= 8 else 56 if b <= 16 else 64)
    song.project['plan'] = {'identity': 'choral noble : le thème passe des violoncelles aux cors, puis aux violons', 'high_point': {'section': 'avenir', 'means': 'violons, trompette, note la plus haute'},
                            'sections': [{'section': 'salle', 'leads': 'violoncelles'}, {'section': 'serment', 'leads': 'cors', 'answers': ['flute']}, {'section': 'avenir', 'leads': 'violons'}]}
    return song


# ───────────────────────── Prologue (vidéo) ─────────────────────────
# Mesures à 2 temps, 80 à la noire : une mesure = 1,5 s, et chaque plan commence sur une barre.
SHOTS = [1, 6, 10, 14, 19, 23, 28, 32, 36, 42, 46, 51, 56, 60]


def prologue():
    song = new_song('Prologue du Clan', 59, 80, meter=(2, 4), tail=10, loop=False, lufs=-16)
    names = ['fumee', 'verdure', 'epargner', 'defi', 'revanche', 'route', 'marais', 'neige', 'cumulus', 'cor', 'dragons', 'reine', 'titre']
    for i, name in enumerate(names):
        song.section(name, SHOTS[i + 1] - SHOTS[i], f'plan {i + 1}')
    def chords(bar, *items):
        at = 0
        for symbol, beats in items:
            song.harmony(bar + at // 2, at % 2 + 1, symbol)
            at += beats
    chords(1, ('Dm', 10)); chords(6, ('Dm', 4), ('C', 4)); chords(10, ('Bb', 4), ('Am', 4)); chords(14, ('Dm', 4), ('Gm/D', 2), ('Eb/D', 2), ('Dm', 2))
    chords(19, ('Dm', 4), ('F', 4)); chords(23, ('F', 4), ('Gm7', 4), ('F', 2)); chords(28, ('Dm', 2), ('F', 2), ('Gm', 2), ('A', 2)); chords(32, ('Gm', 4), ('Dm', 4))
    chords(36, ('Bbmaj7', 4), ('C', 4), ('D', 4)); chords(42, ('Dm', 4), ('Eb/D', 4)); chords(46, ('Dm', 3), ('Bb', 3), ('F', 2), ('A', 2)); chords(51, ('Dm', 4), ('Eb/D', 4), ('A', 2)); chords(56, ('D5', 8))

    vc = orch(song, 'violoncelle', 'melody', 'cello_bigcat 0:42', -21, .1, 3)
    solo = orch(song, 'violon_seul', 'melody', 'iowa_strings 0:40', -24, -.15, 4)
    cors = orch(song, 'cors', 'melody', 'iowa_brass 0:60', -18, -.2, 9, facing='back')
    v1 = orch(song, 'violons', 'melody', 'vsco_strings 0:40', -20, -.45, 3)
    flute = orch(song, 'flute', 'melody', 'vsco 0:73', -23, -.05, 5)
    clb = orch(song, 'clarinette_basse', 'melody', 'iowa_winds 0:70', -23, .1, 5)
    ost = orch(song, 'ostinato', 'harmony', 'vsco_strings 1:42', -21, .35, 4)
    alt = orch(song, 'altos', 'harmony', 'vsco_strings 0:41', -25, .15, 4)
    v2 = orch(song, 'violons2', 'harmony', 'vsco_strings 0:40', -26, -.25, 4)
    trem = orch(song, 'tremolo', 'harmony', 'vsco_strings 0:45', -26, .1, 5)
    harpe = orch(song, 'harpe', 'harmony', 'vcsl 0:46', -23, -.3, 4)
    glock = orch(song, 'glockenspiel', 'harmony', 'vsco 0:9', -31, .35, 8)
    choeur = orch(song, 'choeur', 'harmony', 'default 0:52', -25, 0, 10)
    tromb = orch(song, 'trombones', 'harmony', 'vsco_extra 0:57', -21, .25, 9)
    tuba = orch(song, 'tuba', 'bass', 'vsco_extra 0:58', -21, .3, 9)
    cb = orch(song, 'contrebasse', 'bass', 'vsco_extra 0:43', -21, .4, 6)
    pizz = orch(song, 'pizzicati', 'bass', 'vsco_strings 2:42', -22, .35, 4)
    timb = orch(song, 'timbales', 'drums', 'vcsl 0:47', -20, 0, 10)
    kit = orch(song, 'percussions', 'drums', 'vcsl 128:48', -20, 0, 10)

    def at(part, bar, beat0, pitch, beats, v):
        part.note(bar + int(beat0 // 2), beat0 % 2 + 1, pitch, beats, velocity=v)

    def hit(bar, beat0, v, cymbal=True):
        at(timb, bar, beat0, 'D2', 1.5, v); at(kit, bar, beat0, 36, 1.5, v)
        if cymbal:
            at(kit, bar, beat0, 49, 2, v - 14)

    def pad(bar, items, velocity, parts):
        chordlist = voicing.voice_lead([s for s, _ in items], len(parts), 53, 74)
        b = 0
        for (symbol, beats), chord in zip(items, chordlist):
            for part, pitch in zip(parts, chord):
                at(part, bar, b, pitch, beats, velocity)
            b += beats

    # 1. Fumée : bourdon de ré, violoncelle seul.
    at(cb, 1, 0, 'D2', 9.8, 44); at(v2, 1, 2, 'A5', 7.8, 34)
    lay(song, vc, [('D3', 3), ('E3', 1), ('F3', 2), ('A3', 3.6)], 1, 'D3', MINOR, 62)
    at(kit, 5, 0, 59, 2, 62)
    # 2. Verdure brûle.
    hit(6, 0, 96)
    for k in range(16):
        root_ = 'D2' if k < 8 else 'C2'
        at(ost, 6, k / 2, root_ if k % 8 in (0, 3, 6) else ('A2' if k < 8 else 'G2'), .42, 88 if k % 8 in (0, 3, 6) else 70)
    lay(song, cors, THEME_A[:7], 6, 'D4', MINOR, 88)
    pad(6, [('Dm', 4), ('C', 4)], 70, [alt, v2]); at(cb, 6, 0, 'D2', 4, 74); at(cb, 6, 4, 'C2', 3.8, 74)
    for b in (3, 3.5, 4, 7, 7.5):
        at(timb, 6, b, 'A2' if b != 4 else 'D2', .5, 74)
    # 3. Épargner : tout se tait, violon seul et harpe.
    lay(song, solo, [('F5', 1.5), ('E5', .5), ('D5', 1), ('F5', 1), ('E5', 3.6)], 10, 'D4', MINOR, 60)
    for k, p in enumerate(['Bb2', 'F3', 'D4', 'F4', 'A2', 'E3', 'C4', 'E4']):
        at(harpe, 10, k, p, min(2, 8 - k), 58)
    pad(10, [('Bb', 4), ('Am', 4)], 42, [alt, v2])
    # 4. Le défi : battements, puis la chute.
    for b in range(0, 8, 1):
        at(timb, 14, b, 'D2', .8, 62 + b * 3); at(kit, 14, b + .5, 36, .5, 44 + b * 2)
    lay(song, tromb, [('D3', 2), ('F3', 1), ('A3', 1), ('Bb3', 1.5), ('A3', .5), ('G3', 1), ('Eb3', 1), ('D3', 1.8)], 14, 'D3', MINOR, 80)
    lay(song, tuba, [('D2', 4), ('D2', 4), ('D2', 1.8)], 14, 'D3', MINOR, 72)
    pad(14, [('Dm', 4), ('Gm/D', 2), ('Eb/D', 2), ('Dm', 1.8)], 60, [trem])
    hit(18, 0, 90, False)
    # 5. La revanche.
    hit(19, 0, 88, False)
    for k in range(13):
        at(ost, 19, k / 2, ('D2' if k < 8 else 'F2') if k % 8 in (0, 3, 6) else ('A2' if k < 8 else 'C3'), .42, 94 if k % 8 in (0, 3, 6) else 78)
        if k % 2 == 0:
            at(timb, 19, k / 2, 'D2' if k < 8 else 'F2', .5, 68 + k)
    lay(song, cors, [('D4', 1.5), ('E4', .5), ('F4', 1), ('A4', 1), ('C5', 2.4)], 19, 'D4', MINOR, 96)
    lay(song, v1, [('D5', 1.5), ('E5', .5), ('F5', 1), ('A5', 1), ('C6', 2.4)], 19, 'D4', MINOR, 88)
    at(cb, 19, 0, 'D2', 4, 80); at(cb, 19, 4, 'F2', 2.4, 82)
    hit(22, .5, 104, False); at(kit, 22, .5, 57, 1, 90); at(tromb, 22, .5, 'F3', .5, 96); at(tuba, 22, .5, 'F2', .5, 96)
    # 6. La route.
    lay(song, flute, [('F5', 1.5), ('G5', .5), ('A5', 1), ('C6', 1), ('Bb5', 2.5), ('A5', .5), ('G5', 1), ('A5', 1.9)], 23, 'F4', MAJOR, 70)
    for b, p in enumerate(['F2', 'C3', 'F2', 'A2', 'G2', 'D3', 'Bb2', 'G2', 'F2', 'C3']):
        at(pizz, 23, b, p, .8, 72 if b % 2 == 0 else 60)
    for k in range(20):
        t = tones(['F', 'Gm7', 'F'][min(2, k // 8)], 'A3', 'F5')
        at(harpe, 23, k / 2, t[[0, 2, 4, 3, 1, 3, 5, 3][k % 8] % len(t)], min(1, 10 - k / 2), 58)
        if k % 2:
            at(kit, 23, k / 2, 54, .3, 40)
    pad(23, [('F', 4), ('Gm7', 4), ('F', 2)], 54, [alt, v2])
    # 7. Les marais se lèvent.
    lay(song, cors, [('A3', 1), ('D4', 1), ('C4', .5), ('F4', 1.5), ('D4', .5), ('G4', 1.5), ('A4', 1.8)], 28, 'D4', MINOR, 80)
    for b in range(16):
        at(kit, 28, b / 2, 38, .3, 42 + b * 4)
        at(ost, 28, b / 2, ['D2', 'F2', 'G2', 'A2'][b // 4], .42, 64 + b * 3)
    for i, c in enumerate([('D4', 'A4'), ('F4', 'A4'), ('G4', 'Bb4'), ('A4', 'C#5')]):
        for p in c:
            at(trem, 28, i * 2, p, 2, 62 + i * 10)
        at(tuba, 28, i * 2, ['D2', 'F2', 'G2', 'A2'][i], 1.9, 70 + i * 7); at(timb, 28, i * 2, ['D2', 'F2', 'G2', 'A2'][i], 1, 70 + i * 8)
    at(kit, 31, 0, 59, 2, 80)
    # 8. La neige : les départs.
    lay(song, vc, [('Bb3', 1.5), ('A3', .5), ('G3', 1), ('F3', 1), ('A3', 3.7)], 32, 'D3', MINOR, 66)
    for k, p in enumerate(['G2', 'D3', 'Bb3', 'G4', 'D3', 'A3', 'F4', 'D4']):
        at(harpe, 32, k, p, min(2, 8 - k), 54)
    pad(32, [('Gm', 4), ('Dm', 4)], 40, [alt, v2]); at(cb, 32, 0, 'G2', 3.9, 44); at(cb, 32, 4, 'D2', 3.8, 44)
    # 9. Cumulus : chœur et runes, puis la lumière du majeur.
    for i, (c, v) in enumerate([(('D4', 'F4', 'A4'), 54), (('C4', 'E4', 'G4'), 62), (('D4', 'F#4', 'A4'), 74)]):
        for p in c:
            at(choeur, 36, i * 4, p, 4 if i < 2 else 3.8, v)
    for k in range(24):
        t = tones(['Bbmaj7', 'C', 'D'][k // 8], 'F3', 'A5')
        at(harpe, 36, k / 2, t[[0, 2, 4, 6, 7, 6, 4, 2][k % 8] % len(t)], min(1.5, 12 - k / 2), 56 + k // 3)
    for b, p in [(1, 'F6'), (2.5, 'A6'), (5, 'G6'), (6.5, 'E6'), (8, 'F#6'), (9, 'A6'), (10, 'D7')]:
        at(glock, 36, b, p, 1, 54)
    lay(song, v1, [('D5', 1), ('F5', 1), ('A5', 2), ('G5', 1.5), ('F5', .5), ('E5', 2), ('F#5', 3.8)], 36, 'D4', MINOR, 66)
    at(cb, 36, 0, 'Bb1', 4, 56); at(cb, 36, 4, 'C2', 4, 60); at(cb, 36, 8, 'D2', 3.8, 66)
    # 10. Le Draakhorn.
    for b, v in [(0, 92), (4, 104)]:
        at(tuba, 42, b, 'D2', 3.7, v); at(tromb, 42, b, 'A2' if b == 0 else 'Bb2', 3.7, v - 6); at(cb, 42, b, 'D2', 3.8, v - 20); at(cors, 42, b, 'D3' if b == 0 else 'Eb3', 3.7, v - 4)
    at(kit, 42, 0, 52, 4, 84); at(timb, 42, 0, 'D2', 2, 84); at(kit, 45, 0, 59, 2, 88)
    # 11. Les dragons tombent : trois coups.
    lay(song, v1, [('D5', 2), ('C5', 1), ('F5', 2), ('E5', 1), ('A5', 2), ('E5', 1.8)], 46, 'D4', MINOR, 100)
    lay(song, cors, [('D4', 2), ('C4', 1), ('F4', 2), ('E4', 1), ('A4', 2), ('E4', 1.8)], 46, 'D4', MINOR, 100)
    for b, low, t in [(0, 'D2', ('A3', 'D4')), (3, 'Bb1', ('F3', 'Bb3')), (6, 'F2', ('C4', 'F3')), (8, 'A1', ('C#4', 'E3'))]:
        at(tuba, 46, b, low, 1.9, 96); at(cb, 46, b, low, 1.9, 92)
        for p in t:
            at(tromb, 46, b, p, 1.9, 92)
        if b != 8:
            hit(46, b, 104)
    for k in range(20):
        c = ['D2', 'D2', 'D2', 'D2', 'D2', 'D2', 'Bb2', 'Bb2', 'Bb2', 'Bb2', 'Bb2', 'Bb2', 'F2', 'F2', 'F2', 'F2', 'A2', 'A2', 'A2', 'A2'][k]
        at(ost, 46, k / 2, c, .42, 96 if k % 2 == 0 else 80)
    for k in range(4):
        at(timb, 46, 8 + k / 2, 'A2', .5, 84 + k * 4)
    for b, n, c in [(0, 3, ('F4', 'A4')), (3, 3, ('D4', 'F4')), (6, 2, ('C4', 'A4')), (8, 1.9, ('C#4', 'A4'))]:
        at(alt, 46, b, c[0], n, 90); at(v2, 46, b, c[1], n, 90)
    # 12. Une reine attend.
    for i, c in enumerate([('D4', 'F4', 'A4'), ('D4', 'G4', 'Bb4'), ('C#4', 'E4', 'A4')]):
        for p in c:
            at(choeur, 51, i * 4, p, 4 if i < 2 else 1.9, 46 + i * 4)
    at(cb, 51, 0, 'D2', 8, 52); at(cb, 51, 8, 'A1', 1.9, 56)
    lay(song, clb, [('D3', 1.5), ('E3', .5), ('F3', 1), ('A3', 1), ('Bb3', 2.5), ('A3', .5), ('G3', 1), ('A3', 1.8)], 51, 'D3', MINOR, 62)
    for b in (0, .75, 4, 4.75, 8):
        at(timb, 51, b, 'D2' if b < 8 else 'A2', .7, 50)
    at(kit, 55, 0, 59, 2, 92)
    # 13. Le titre : un coup, puis la première cellule du thème, ouverte.
    hit(56, 0, 112); at(kit, 56, 0, 52, 6, 80)
    for part, p, v in [(tuba, 'D2', 104), (tromb, 'A3', 98), (cb, 'D2', 100), (alt, 'A4', 92), (v2, 'D5', 92)]:
        at(part, 56, 0, p, 2.5, v)
    lay(song, cors, [('D4', 1.5), ('E4', .5), ('A4', 3.8)], 57, 'D4', MINOR, 76)
    at(choeur, 57, 2, 'D4', 3.9, 50); at(choeur, 57, 2, 'A4', 3.9, 50); at(cb, 57, 2, 'D2', 3.9, 60); at(harpe, 57, 2, 'D3', 3.8, 60); at(harpe, 57, 2.5, 'A3', 3.4, 54); at(harpe, 57, 3, 'D4', 3, 54)
    song.project['plan'] = {'identity': 'le thème du Clan raconté en treize plans, sur un bourdon de ré', 'high_point': {'section': 'dragons', 'means': 'tutti, trois coups, note la plus haute aux violons'}, 'sections': []}
    return song


PIECES = {'prologue': prologue, 'verdure': verdure, 'route': route, 'souterrains': souterrains, 'cumulus': cumulus, 'conseil': conseil}


def main():
    out = Path(sys.argv[1])
    words = json.loads((HERE / 'mots.json').read_text(encoding='utf-8'))
    for name in sys.argv[2:] or PIECES:
        finish(PIECES[name](), out / name, words)


if __name__ == '__main__':
    main()
