"""Monte les sons du loup-garou (sons/brumeval/) à partir d'enregistrements réels, tous en licence CC0.

Sources (voir sons/CREDITS.txt) :
  git clone https://github.com/sgossner/VCSL        cloches tubulaires, grosse caisse, timbales
  git clone https://github.com/karolpiczak/ESC-50   coq, grillons, vent, portes, cloches, orage…
Il faut : ffmpeg, pip install numpy scipy soundfile
Usage : python3 outils/bruits-brumeval.py <dossier VCSL> <dossier ESC-50>
"""
import glob, os, subprocess, sys
import numpy as np, soundfile as sf
from scipy.signal import butter, fftconvolve, sosfilt

SR = 44100
ICI = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SORTIE = os.path.join(ICI, 'sons', 'brumeval')
VCSL, ESC = sys.argv[1], sys.argv[2]


def charger(chemin, demi=0., debut=0., duree=None, bande=None):
    """lit un son, le transpose de « demi » demi-tons (le temps s'étire avec), le découpe et le filtre"""
    a, sr = sf.read(chemin, always_2d=True, dtype='float32')
    a = np.repeat(a, 2, 1)[:, :2] if a.shape[1] == 1 else a[:, :2]
    a = a[int(debut * sr):]
    x = np.arange(0, len(a) - 1, sr / SR * 2 ** (demi / 12))
    a = np.stack([np.interp(x, np.arange(len(a)), a[:, c]) for c in (0, 1)], 1)
    if duree:
        a = a[:int(duree * SR)]
    if bande:
        a = sosfilt(butter(2, bande, 'band', fs=SR, output='sos'), a, axis=0)
    return a / (np.abs(a).max() + 1e-9)


def esc(nom, **k):
    return charger(glob.glob(os.path.join(ESC, 'audio', nom + '-*.wav'))[0], **k)


def vcsl(motif, **k):
    return charger(sorted(glob.glob(os.path.join(VCSL, '**', motif), recursive=True))[0], **k)


def scene(nom, duree, couches, piece=.35, crete=.85, fondu=1.):
    """couches : (son, instant, force, côté, montée, descente)"""
    x = np.zeros((int(duree * SR), 2))
    for a, t, force, cote, monte, descend in couches:
        i = int(t * SR)
        a = a[:len(x) - i].copy()
        n = np.arange(len(a)) / SR
        a *= (np.minimum(1, n / max(monte, 1e-3)) * np.minimum(1, (n[-1] - n) / max(descend, 1e-3)))[:, None]
        x[i:i + len(a)] += a * force * np.array([min(1, 1 - cote), min(1, 1 + cote)])
    n = int(1.8 * SR)  # la vallée renvoie le son
    r = np.random.default_rng(7).normal(size=(n, 2)) * np.exp(-np.arange(n) / SR * 3.4)[:, None]
    r = sosfilt(butter(1, [180, 3800], 'band', fs=SR, output='sos'), r, axis=0)
    r[:int(.02 * SR)] = 0
    r /= np.sqrt((r ** 2).sum(0))
    x += piece * np.stack([fftconvolve(x[:, c], r[:, c])[:len(x)] for c in (0, 1)], 1)
    x = np.tanh(x / np.abs(x).max() * 1.15)
    x *= crete / np.abs(x).max()
    f = int(fondu * SR)
    x[-f:] *= np.linspace(1, 0, f)[:, None]
    os.makedirs(SORTIE, exist_ok=True)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '80k', os.path.join(SORTIE, nom + '.mp3')],
                   input=x.astype('f4').tobytes(), check=True)
    n = SR // 2
    print(f'{nom:9}', [round(20 * np.log10(np.sqrt((x[i:i + n] ** 2).mean()) + 1e-5)) for i in range(0, len(x), n)])


cloche = lambda note, demi=0., force='ff': vcsl(f'chimes_{note}_{force}_*.wav', demi=demi)
grillons = esc('4-181362-A', bande=[1500, 9000])
vent = esc('3-117504-A', bande=[90, 2200])
scene('nuit', 7, [(vent, 0, .5, -.3, 1.2, 2.), (grillons, .4, .22, .4, 1.5, 2.), (cloche('C3', -5, 'f'), .3, .5, 0, 0, 2.)], .5, .7, 2.)
scene('aube', 6, [(esc('4-187769-A'), 0, .3, .3, .8, 2.), (esc('4-208021-A'), .5, .7, -.3, 0, .1), (esc('3-87936-A', debut=.2), 1.8, .35, .2, .5, 1.5)], .4, .75, 1.5)
scene('glas', 7, [(esc('4-132839-A'), 0, .3, .4, .05, .5), (cloche('C3', -7, 'f'), .8, 1, 0, 0, 1.), (cloche('C3', -7, 'f'), 3.4, .8, 0, 0, 1.), (esc('1-56233-A', demi=-2), 2.2, .16, -.6, .1, 1.)], .5, .8, 1.8)
scene('marteau', 2.2, [(esc('2-133889-A', demi=-3), 0, 1, 0, 0, .3)], .3, .85, .5)
scene('tir', 5, [(esc('5-156999-A', debut=.9, demi=5), 0, 1, 0, 0, 2.), (vcsl('Bass Drum 1/*_v7_*.wav'), 0, .8, 0, 0, .3), (esc('4-173865-A'), 1., .14, .5, .3, 1.5)], .7, .9, 1.5)
scene('potion', 4.5, [(esc('4-182839-A', demi=-6, bande=[120, 3000]), 0, .6, -.2, .6, 1.5), (esc('3-166326-A'), .2, .7, .3, .1, 1.)], .5, .7, 1.2)
scene('loups', 6, [(vent, 0, .45, 0, .5, 2.), (esc('2-117271-A', demi=-7), .5, .8, -.2, .5, 2.), (cloche('C3', -9, 'f'), .2, .6, .2, 0, 1.)], .5, .85, 1.8)
scene('victoire', 8, [(esc('3-87936-A'), 0, .8, -.3, .1, 1.), (esc('3-87936-B'), 3.2, .8, .3, 1., 1.5), (esc('4-187769-A'), .5, .2, 0, 1., 2.)], .35, .8, 2.5)
scene('feu', 4.9, [(esc('1-17808-A'), 0, .8, 0, .3, .8)], .1, .6, .8)
# un ours grogne : un ronflement et un grognement de cochon, ralentis et assourdis
ronfle, grogne = esc('1-20545-A', demi=-6, bande=[45, 1100]), esc('2-158746-A', demi=-10, bande=[45, 1400])
scene('ours', 4, [(ronfle, .1, 1, -.1, .25, 1.), (grogne, .3, .7, .2, .2, 1.)], .35, .9, 1.)
