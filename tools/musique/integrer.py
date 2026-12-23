"""Encode les cinq boucles rendues et écrit src/scripts/06-musique.js.

Usage : python3 tools/musique/integrer.py DOSSIER_DES_RENDUS [NOM_DU_RENDU]
  DOSSIER_DES_RENDUS/<morceau>/<rendu>/loop.wav, par exemple /root/music-work/clan f1

Le MP3 est lu par tous les navigateurs (Safari compris) mais ajoute un silence au début et à la fin.
On encode donc la boucle avec un débordement : la fin de la boucle avant, son début après. Le jeu lit
de `lead` à `lead + seconds`, au milieu du fichier, sans aucun trou.
"""
import base64, json, pathlib, re, subprocess, sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
NAMES = ['verdure', 'route', 'souterrains', 'cumulus', 'conseil']
LEAD = 0.3
LEVEL = -18  # LUFS : les morceaux plus dynamiques sont relevés d'autant à la lecture


def run(*args):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', *map(str, args)], check=True)


def loudness(path):
    log = subprocess.run(['ffmpeg', '-nostats', '-i', str(path), '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', log)[-1])


def main(folder, version='f1'):
    entries = []
    for name in NAMES:
        src = pathlib.Path(folder) / name / version
        info = json.loads((src / 'loop.json').read_text())
        length, rate = info['length_samples'], info['sample_rate']
        lead = round(LEAD * rate)
        out = src / 'jeu.mp3'
        graph = (f'[0:a]asplit=3[a][b][c];[a]atrim=start_sample={length - lead},asetpts=PTS-STARTPTS[x];'
                 f'[b]asetpts=PTS-STARTPTS[y];[c]atrim=end_sample={lead},asetpts=PTS-STARTPTS[z];'
                 f'[x][y][z]concat=n=3:v=0:a=1[o]')
        run('-i', src / 'loop.wav', '-filter_complex', graph, '-map', '[o]', '-ar', rate, '-c:a', 'libmp3lame',
            '-b:a', '80k', '-joint_stereo', '1', '-map_metadata', '-1', out)
        data = base64.b64encode(out.read_bytes()).decode()
        gain = round(10 ** ((LEVEL - loudness(src / 'loop.wav')) / 20), 3)
        entries.append(f"      {name}: {{ lead: {lead / rate}, seconds: {length / rate:.6f}, gain: {gain}, data: '{data}' }}")
        print(f'{name}: {length / rate:.3f} s, {out.stat().st_size // 1024} ko, gain {gain}')
    target = ROOT / 'src/scripts/06-musique.js'
    target.write_text('    // Boucles musicales originales du Clan (MP3). Fichier généré par tools/musique/integrer.py :\n'
                      '    // ne pas modifier à la main.\n    const MUSIC_TRACKS = {\n' + ',\n'.join(entries) + '\n    };\n')
    print(target, target.stat().st_size // 1024, 'ko')


main(*sys.argv[1:])
