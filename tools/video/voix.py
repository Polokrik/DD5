# La voix du conteur. Deux étapes, lancées à la main quand une phrase change :
#   python voix.py dire [plan ...]      dit les phrases avec Qwen3-TTS, en local : voix/brut/<plan>.flac
#   python voix.py caler                mesure chaque prise : voix/<plan>.flac et voix.js (durées, sous-titres)
# Il faut : pip install qwen-tts faster-whisper librosa soundfile, ffmpeg, node, et 9 Go de mémoire.
# La voix est synthétique : elle a été décrite en mots (un grand-père qui raconte une épopée, solennel), elle n'imite personne.
# voix/reference.flac en garde le timbre, pour que toutes les phrases aient la même.
import difflib, json, re, subprocess, sys, unicodedata
from pathlib import Path

HERE = Path(__file__).resolve().parent
OUT, RAW = HERE / 'voix', HERE / 'voix' / 'brut'
REFERENCE = ("Approchez, et écoutez l'aventure du Clan d'Estain. Ils escortaient un marchand vers Verdure, "
             "lorsque soudain retentit le rugissement d'un dragon.")
# Les noms, écrits comme on les dit.
SAY = {'Bjolnir': 'Biolnir', 'Drek’Thar': 'Drek-Tar', 'Ellyjobell': 'Élijobelle', 'Langdedrosa': 'Langdédrosa', 'Sislay': 'Sislé',
       'Kairon': 'Kaïron', 'Talis': 'Talisse', 'Darrin': 'Darrine', 'Thay': 'Thé'}
WIDTH = 84  # signes par sous-titre, sur deux lignes au plus
LINKS = {'et', 'que', 'où', 'sous', 'avant', 'dans', 'pour', 'qui'}


def lines():
    source = (HERE / 'titres.js').read_text(encoding='utf-8')
    start = source.index('const NARRATION = [') + len('const NARRATION = ')
    code = source[start:source.index('].map(', start) + 1]
    data = subprocess.run(['node', '-e', f'console.log(JSON.stringify({code}))'], capture_output=True, text=True, check=True).stdout
    return [(row[0], row[2]) for row in json.loads(data)]


def say(text):
    for name, sound in SAY.items():
        text = text.replace(name, sound)
    return text.replace('’', "'")


def speak(only):
    import soundfile as sf, torch
    from qwen_tts import Qwen3TTSModel
    model = Qwen3TTSModel.from_pretrained('Qwen/Qwen3-TTS-12Hz-1.7B-Base', device_map='cpu', dtype=torch.float32)
    wave, rate = sf.read(OUT / 'reference.flac', dtype='float32')
    timbre = model.create_voice_clone_prompt(ref_audio=(wave, rate), ref_text=REFERENCE)
    RAW.mkdir(parents=True, exist_ok=True)
    for name, text in lines():
        if only and name not in only:
            continue
        torch.manual_seed(11)
        takes, rate = model.generate_voice_clone(text=say(text), language='French', voice_clone_prompt=timbre)
        sf.write(RAW / f'{name}.flac', takes[0], rate)
        print(name, round(len(takes[0]) / rate, 1), 's', flush=True)


def plain(word):
    return re.sub(r'[^a-z0-9]', '', unicodedata.normalize('NFD', word.lower().replace('œ', 'oe')).encode('ascii', 'ignore').decode())


def split(text):
    """Coupe une phrase en sous-titres, de préférence à la ponctuation."""
    words, chunks, now = text.split(' '), [], []
    for i, word in enumerate(words):
        now.append(word)
        rest, size = ' '.join(words[i + 1:]), len(' '.join(now))
        stop = re.search(r'[.!?:…]$', word) or (word.endswith(',') and size > WIDTH * .45)
        full = i + 1 < len(words) and size + 1 + len(words[i + 1]) > WIDTH
        if (stop and len(rest) > 14 and size > 14) or full:
            keep = len(now)
            if full and not stop:  # trop long : on coupe plutôt devant un mot de liaison
                keep = next((k for k in range(len(now) - 1, 3, -1) if now[k] in LINKS and len(' '.join(now[:k])) > WIDTH * .4), keep)
            chunks.append(now[:keep])
            now = now[keep:]
    return chunks + ([now] if now else [])


def fit():
    import librosa, numpy as np
    from faster_whisper import WhisperModel
    model, result = WhisperModel('small', device='cpu', compute_type='int8'), {}
    for name, text in lines():
        raw = RAW / f'{name}.flac'
        wave, rate = librosa.load(raw, sr=16000)
        _, (a, b) = librosa.effects.trim(wave, top_db=40)
        a, b = max(0, a / rate - .04), min(len(wave) / rate, b / rate + .12)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{a:.3f}', '-t', f'{b - a:.3f}', '-i', str(raw), '-af',
                        f'highpass=f=55,loudnorm=I=-19:TP=-2:LRA=9,afade=t=in:d=0.02,afade=t=out:st={b - a - .08:.3f}:d=0.08', '-ar', '48000', '-ac', '1',
                        '-sample_fmt', 's16', str(OUT / f'{name}.flac')], check=True)
        heard = [w for s in model.transcribe(wave, language='fr', word_timestamps=True, beam_size=5)[0] for w in s.words]
        spoken, ears = [plain(w) for w in text.split(' ')], [plain(w.word) for w in heard]
        times = [None] * len(spoken)
        match = difflib.SequenceMatcher(None, spoken, ears, autojunk=False)
        for i, j, n in match.get_matching_blocks():
            for k in range(n):
                times[i + k] = (heard[j + k].start - a, heard[j + k].end - a)
        known = [(-1, 0.)] + [(i, t[0]) for i, t in enumerate(times) if t] + [(len(times), b - a)]
        starts = np.interp(range(len(times)), [i for i, _ in known], [t for _, t in known])
        cues, index = [], 0
        for chunk in split(text):
            cues.append([round(float(starts[index]) if index else 0, 2), ' '.join(chunk)])
            index += len(chunk)
        result[name] = {'length': round(b - a, 2), 'cues': cues}
        print(f'{name}: {b - a:.1f} s, {len(spoken) / (b - a):.2f} mots/s, reconnu à {match.ratio():.0%} : {" ".join(w.word.strip() for w in heard)}', flush=True)
    (HERE / 'voix.js').write_text('// Mesuré sur les prises par voix.py, ne pas modifier à la main. length : durée dite ; cues : [début, sous-titre].\n'
                                  'const VOICE = {\n' + ',\n'.join(f'  {k}: {json.dumps(v, ensure_ascii=False)}' for k, v in result.items()) + '\n};\n', encoding='utf-8')


if __name__ == '__main__':
    speak(sys.argv[2:]) if sys.argv[1] == 'dire' else fit()
