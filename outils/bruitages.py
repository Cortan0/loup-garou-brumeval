"""Fabrique les bruitages de sons/ à partir d'enregistrements de vrais instruments et de vrais publics (licence CC0).

Sources (voir sons/CREDITS.txt) :
  git clone https://github.com/sgossner/VCSL        instruments joués et enregistrés note par note
  git clone https://github.com/karolpiczak/ESC-50   applaudissements et rires
Il faut : ffmpeg, pip install numpy scipy soundfile
Usage : python3 outils/bruitages.py <dossier VCSL> <dossier ESC-50>
"""
import glob, os, re, subprocess, sys
import numpy as np, soundfile as sf
from scipy.signal import fftconvolve, butter, sosfilt

SR = 44100
ICI = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
V, FOULE = sys.argv[1], sys.argv[2]
alea = np.random.default_rng(12)
TONS = {n: i for i, n in enumerate(['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'])}


def lire(p):
    a, sr = sf.read(p, always_2d=True, dtype='float32')
    if a.shape[1] == 1:
        a = np.repeat(a, 2, 1)
    a = a[:, :2]
    if sr != SR:
        x = np.arange(0, len(a), sr / SR)
        a = np.stack([np.interp(x, np.arange(len(a)), a[:, c]) for c in (0, 1)], 1).astype('f4')
    return a


def attaque(a, seuil=.06):
    """coupe le silence avant la note"""
    m = np.abs(a).max(1)
    return a[max(0, int(np.argmax(m > m.max() * seuil)) - 60):]


cache = {}


def charge(motif):
    if motif not in cache:
        L = sorted(glob.glob(os.path.join(V, '*', '*', motif)))
        assert L, motif
        cache[motif] = [attaque(lire(p)) for p in L]
        for a in cache[motif]:
            a /= np.abs(a).max()
    return cache[motif]


def gamme(motif):
    if motif not in cache:
        d = {}
        for p in sorted(glob.glob(os.path.join(V, '*', '*', motif))):
            m = re.findall(r'_([A-G]#?)(-?\d)_', os.path.basename(p))
            if m:
                a = attaque(lire(p)[:SR * 6])
                d[12 * (int(m[0][1]) + 2) + TONS[m[0][0]]] = a / np.abs(a).max()
        assert d, motif
        cache[motif] = d
    return cache[motif]


INST = dict(vibra='Vibraphone/Hard Mallets/*_v3_*.wav', marimba='Marimba/*_loud_*.wav', marimbad='Marimba/*_med_*.wav', glock='Glockenspiel/glock_loud_*.wav',
            sax='Tenor Saxophone/Non-Vibrato/*vl3_rr1.wav', saxd='Tenor Saxophone/Non-Vibrato/*vl2_rr1.wav', piano='Grand Piano, Kawai/**/GPiano_sus_*_v4_*.wav', pianod='Grand Piano, Kawai/**/GPiano_sus_*_v2_*.wav')
BAT = dict(caisse='Snare Drum, Modern 1/Snare2_HitSN_v9_*.wav', caissed='Snare Drum, Modern 1/Snare2_HitSN_v5_*.wav', caissepp='Snare Drum, Modern 1/Snare2_HitSN_v3_*.wav', grosse='Bass Drum 1/*_v7_*.wav', charley='Hi-Hat Cymbal/HiHat_HitC_v3_*.wav',
           crash='Clash Cymbals 1/cymbal_crash1_ff*.wav', crashc='Clash Cymbals 1/cymbal_crash1_short*.wav', cloche='Suspended Cymbal 1/susCymb1_hit_bell_mf1.wav', montee='Suspended Cymbal 1/susCymb1_cresc_1.5s.wav', bois='Woodblock/wood_click_f_rr*.wav', boisd='Woodblock/wood_click3_vl1.wav',
           clap='Claps/Clap_rr*.wav', fouet='Slapstick/slapstick_rr*.wav', fouetd='Slapstick/slapstick_quiet_rr*.wav', cajon='Cajon/Cajon_hit1_f_rr*.wav', cajonc='Cajon/Cajon_hit3_f_rr*.wav', carillon='Mark Trees/Legacy/windchimes_fastAsc1.wav', carillond='Mark Trees/Legacy/windchimes_desc1.wav',
           tambourin='Tambourine 1/Tamb1_Hit_v2*.wav', vibraslap='Vibraslap/Legacy/*.wav', flexatone='Flexatone/flexatone_fast.wav', crecelle='Ratchet/Ratchet1_Crank_rr1_Mid.wav', guiro='Guiro/Guiro_Fast_rr1_Mid.wav', triangle='Triangles/Legacy/2/triangle2_hit_mp.wav',
           timbale='Timpani 1/Hit/Timpani2_Hit_v4_*.wav', timbaleg='Timpani 1/Hit/Timpani1_Hit_v4_*.wav', roulet='Timpani 1/Roll/Timpani2_Roll_v5_*.wav')


class Piste:
    def __init__(s, duree):
        s.x = np.zeros((int(duree * SR), 2), 'f4')

    def pose(s, a, t, v=1., pan=0.):
        i = int(t * SR)
        a = a[:max(0, len(s.x) - i)]
        s.x[i:i + len(a)] += a * v * np.array([min(1, 1 - pan), min(1, 1 + pan)], 'f4')

    def note(s, inst, n, t, d, v=.5, pan=0., glisse=None, humain=.006):
        G = gamme(INST[inst])
        k = min(G, key=lambda x: (abs(x - n), x))
        N = int((d + .25) * SR)
        demi = np.full(N, float(n - k)) if glisse is None else n - k + np.interp(np.arange(N) / SR, *glisse)
        pos = np.cumsum(2 ** (demi / 12))
        src = G[k]
        ok = pos < len(src) - 2
        a = np.zeros((N, 2), 'f4')
        for c in (0, 1):
            a[ok, c] = np.interp(pos[ok], np.arange(len(src)), src[:, c])
        fin = int(d * SR)
        a[fin:] *= np.linspace(1, 0, N - fin)[:, None] ** 2
        a[~ok] = 0
        s.pose(a, max(0, t + alea.normal(0, humain)), v * alea.uniform(.93, 1.05), pan)

    def accord(s, inst, L, t, d, v=.4, pan=0.):
        for i, n in enumerate(L):
            s.note(inst, n, t, d, v, pan + (i - len(L) / 2) * .12)

    def section(s, L, t, d, v=.32, **k):
        """les saxophones en section : chacun un peu en retard et un peu faux, comme en vrai"""
        for i, n in enumerate(L):
            for j in (-1, 1):
                s.note('sax', n + alea.normal(0, .07), t + .008 + alea.uniform(0, .012), d, v, j * (.25 + .15 * i), **k)

    def frappe(s, nom, t, v=.6, pan=0., i=None):
        L = charge(BAT[nom])
        s.pose(L[alea.integers(len(L)) if i is None else i], max(0, t + alea.normal(0, .003)), v * alea.uniform(.92, 1.06), pan)

    def roulement(s, t, d, v0=.12, v1=.6):
        """un vrai roulement, coup par coup, qui enfle"""
        x = 0
        while x < d:
            k = x / d
            s.frappe('caissepp' if k < .45 else 'caissed', t + x, v0 + (v1 - v0) * k ** 1.6, alea.uniform(-.1, .1))
            x += alea.normal(.046, .003)

    def foule(s, L, t, d, v=.5, monte=.15, descend=1.2):
        for i, n in enumerate(L):
            f = glob.glob(os.path.join(FOULE, 'audio', n + '-*.wav'))[0]
            a = lire(f)
            a = a / np.sqrt((a ** 2).mean() + 1e-9) * .09
            N = int(d * SR)
            while len(a) < N:  # on boucle en fondu
                r = SR // 2
                w = np.linspace(0, 1, r)[:, None].astype('f4')
                a = np.concatenate([a[:-r], a[-r:] * (1 - w) + a[:r] * w, a[r:]])
            a = a[:N] * np.minimum(1, np.minimum(np.arange(N) / (monte * SR), (N - np.arange(N)) / (descend * SR)))[:, None]
            s.pose(a, t + i * .04, v, (-1) ** i * (.2 + .1 * i))


def salle(x, dose, d=1.1):
    if not dose:
        return x
    n = int(d * SR)
    r = np.random.default_rng(3).normal(size=(n, 2)) * np.exp(-np.arange(n) / SR * 6.5 / d)[:, None]
    r = sosfilt(butter(1, [220, 5200], 'band', fs=SR, output='sos'), r, axis=0)
    r[:int(.012 * SR)] = 0
    r /= np.sqrt((r ** 2).sum(0))
    y = np.stack([fftconvolve(x[:, c], r[:, c])[:len(x)] for c in (0, 1)], 1)
    return x + dose * y


def ecrire(nom, p, dose=.22, crete=.89, debit='112k', fondu=.25):
    x = salle(p.x, dose)
    x = np.tanh(x / np.abs(x).max() * 1.25)
    x *= crete / np.abs(x).max()
    m = np.abs(x).max(1)
    fin = min(len(x), len(m) - int(np.argmax(m[::-1] > .003)) + 400)
    x = x[:fin]
    f = int(fondu * SR)
    if f:
        x[-f:] *= np.linspace(1, 0, f)[:, None]
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'libmp3lame', '-b:a', debit, os.path.join(ICI, 'sons', nom + '.mp3')], input=x.astype('f4').tobytes(), check=True)
    print(f'{nom:12} {len(x)/SR:5.1f} s   niveau {20*np.log10(np.sqrt((x**2).mean())):6.1f} dB')


APPL = ['3-181278-A', '1-115920-B', '3-138114-A', '1-115921-A']
CRIS = ['5-221567-A', '5-221568-A']
RIRES = ['1-36164-A', '5-263775-A', '3-119459-A', '1-33658-A']
N = 60 / 138  # une noire


def sw(b):
    """temps ternaire : 0.5 tombe aux deux tiers"""
    e, f = divmod(b, 1)
    return (e + (2 / 3 if abs(f - .5) < .01 else f)) * N


def theme(p, t, final=False):
    """le thème de l'émission : quatre mesures de big band"""
    M = [(0, .45, 67), (.5, .45, 72), (1, .9, 76), (2, .4, 74), (2.5, .4, 72), (3, .4, 69), (3.5, 1.3, 72), (5.5, .45, 69), (6, .45, 72), (6.5, 1.2, 74)]
    if final:
        M += [(8, .45, 76), (8.5, .45, 74), (9, .45, 76), (9.5, .45, 77), (10, .9, 79), (11, .4, 76), (11.5, 3.2, 84)]
    for b, d, n in M:
        long = d > 1
        p.section([n, n - (4 if n % 12 in (4, 9, 11) else 3 if n % 12 in (2, 5) else 5), n - (9 if n % 12 != 0 else 8), n - 12], t + sw(b), d * N * (.9 if long else .7), .23)
        p.note('glock', n + 12, t + sw(b), .8, .12, .3)
    B = [(0, 36), (1, 40), (2, 43), (3, 45), (4, 41), (5, 45), (6, 43), (7, 47)] + ([(8, 36), (9, 40), (10, 41), (11, 43)] if final else [])
    for b, n in B:
        p.note('piano', n, t + sw(b), .85 * N, .5, -.15)
        p.note('piano', n + 12, t + sw(b), .85 * N, .22, -.15)
        p.frappe('charley', t + sw(b), .2, .4)
        p.frappe('charley', t + sw(b + .5), .13, .4)
        if b % 2:
            p.frappe('caissed', t + sw(b), .42, .05)
            p.frappe('clap', t + sw(b), .16, -.3)
        else:
            p.frappe('grosse', t + sw(b), .5)
    for b, A in [(0, [60, 64, 69]), (1.5, [60, 64, 69]), (3.5, [57, 60, 65]), (5.5, [57, 60, 65]), (6.5, [59, 62, 65, 67])] + ([(8, [60, 64, 69]), (10, [57, 60, 65]), (11.5, [60, 64, 67, 74])] if final else []):
        p.accord('piano', A, t + sw(b), .3, .2, .2)


# ---- le plateau
p = Piste(6.2)
p.frappe('roulet', 0, .5); p.x[int(.95 * SR):] = 0; p.frappe('montee', 0, .3); p.x[int(1.3 * SR):] *= .0
p.roulement(.1, .85, .05, .4); theme(p, .95); p.frappe('crash', .95, .5); p.frappe('timbale', .95, .5)
t = .95 + 8 * N
p.section([79, 76, 72, 67], t, .12, .3); p.accord('piano', [48, 60, 64, 69, 74], t, .5, .35); p.frappe('caisse', t, .6); p.frappe('grosse', t, .7); p.frappe('crashc', t, .5)
ecrire('intro', p)

p = Piste(9.5)
p.roulement(0, .55, .08, .5); theme(p, .55, True); p.frappe('crash', .55, .5); t = .55 + sw(11.5)
p.frappe('crash', t, .7); p.frappe('grosse', t, .8); p.frappe('timbaleg', t, .6)
for i in range(3):
    p.note('piano', 36 - 12 * (i == 2), t, 2.2, .4)
for i, n in enumerate([72, 76, 79, 84, 88, 91, 96]):
    p.note('glock', n, t + .12 + i * .07, 1.2, .16, .3)
p.foule(APPL + CRIS, 1.2, 8.2, .42, 2., 2.6)
ecrire('fin', p, fondu=1.)

p = Piste(2.6)  # le carton d'une nouvelle manche
for i, b in enumerate([0, .33, .66, 1]):
    p.frappe('caisse' if i == 3 else 'caissed', b * N, .3 + .1 * i)
t = N
p.section([79, 74, 71, 65], t, .1, .28); p.section([84, 79, 76, 70], t + sw(1), .32, .3); p.frappe('crashc', t + sw(1), .5); p.frappe('grosse', t, .6); p.frappe('grosse', t + sw(1), .7); p.accord('piano', [36, 48, 58, 64, 69], t + sw(1), .5, .3); p.note('piano', 43, t, .2, .5)
ecrire('annonce', p)

p = Piste(1.4)  # une question arrive
p.note('vibra', 67, .02, .9, .5, -.2); p.note('vibra', 74, .13, 1.1, .5, .2); p.note('marimba', 55, .02, .5, .4); p.frappe('bois', .02, .25); p.frappe('triangle', .13, .12, .4)
ecrire('question', p)

p = Piste(.6)  # le tampon encreur : je valide
p.frappe('cajon', 0, .8); p.frappe('fouetd', .004, .25); p.frappe('boisd', .03, .2)
ecrire('valide', p, .1)

for nom, n in (('tic', 76), ('tac', 71)):
    p = Piste(.5); p.frappe('bois', 0, .7, i=0); p.note('marimba', n, 0, .25, .35, humain=0)
    ecrire(nom, p, .12)

p = Piste(2.6)  # le suspense, 1,6 s puis le coup
p.roulement(0, 1.55, .06, .55); p.frappe('roulet', 0, .22); p.x[int(1.58 * SR):] = 0
p.frappe('grosse', 1.6, .8); p.frappe('timbale', 1.6, .5); p.frappe('crashc', 1.6, .3)
ecrire('roulement', p, .16)

p = Piste(.7)  # une mauvaise réponse tombe
p.frappe('fouetd', 0, .5); p.note('marimba', 43, 0, .3, .6); p.frappe('cajonc', 0, .4)
ecrire('elimine', p, .14)

for v, (A, Q) in enumerate([([72, 76, 79, 84], 84), ([67, 72, 76, 79], 79), ([74, 77, 81, 86], 86)]):
    p = Piste(3.6)
    for i, n in enumerate(A):
        p.note('vibra', n, i * .075, 1.4, .42, -.2); p.note('glock', n + 12, i * .075, 1., .2, .25); p.note('marimba', n - 12, i * .075, .4, .35)
    p.section([Q, Q - 5, Q - 8], .3, .28, .17); p.frappe('crashc', .3, .22); p.frappe('grosse', .3, .4); p.accord('piano', [Q - 36, Q - 24, Q - 20, Q - 17], .3, .6, .24)
    p.foule(APPL[v:v + 2] + CRIS[v % 2:v % 2 + 1], .35, 3.1, .3, .25, 1.6)
    ecrire(f'bon{v+1}', p, fondu=.8)

WA = ([0, .12, .3, .42], [0, -.6, 0, 0])
p = Piste(2.9)  # le saxophone déçu
for i, n in enumerate([58, 57, 56]):
    p.note('sax', n, i * .3, .24, .5, glisse=([0, .1, .24], [-.8, .1, -.3])); p.note('piano', n - 24, i * .3, .2, .3)
x = np.linspace(0, 1.3, 60)
p.note('sax', 55, .9, 1.25, .55, glisse=(x, .35 * np.sin(x * 34) * np.minimum(1, x * 2) - np.maximum(0, x - .7) * 3.5)); p.note('piano', 31, .9, 1., .35); p.frappe('grosse', .9, .3)
ecrire('rate1', p)
p = Piste(2.2)
p.note('marimba', 60, 0, .3, .5); p.note('marimba', 57, .14, .3, .5); p.note('marimba', 53, .28, .3, .55); p.note('marimba', 47, .44, .6, .7); p.frappe('vibraslap', .46, .5, .2); p.frappe('grosse', .44, .4)
ecrire('rate2', p)
p = Piste(2.4)
p.note('sax', 60, 0, .3, .5, glisse=([0, .3], [0, -2.5])); p.note('sax', 54, .36, .8, .55, glisse=([0, .8], [0, -7])); p.frappe('flexatone', .45, .22, .3); p.frappe('caissed', 1.12, .4); p.frappe('grosse', 1.12, .5)
ecrire('rate3', p)

p = Piste(2.2)  # ni bon ni mauvais
p.accord('vibra', [60, 64, 67, 71], 0, 1.6, .32); p.note('piano', 48, 0, .8, .3); p.frappe('triangle', .02, .14)
ecrire('neutre', p)

p = Piste(1.5)  # quelqu'un entre
p.note('vibra', 72, 0, .5, .45); p.note('vibra', 79, .11, .9, .5); p.frappe('tambourin', .11, .2, .3)
ecrire('arrive', p)
p = Piste(1.2)  # l'encre se retire d'un écran à l'autre
p.frappe('guiro', 0, .3); p.frappe('carillon', 0, .28)
ecrire('rideau', p, .2, .5, fondu=.4)
p = Piste(3.2)
p.foule(RIRES, 0, 3., .5, .1, 1.3)
ecrire('rires', p, .3, .75, fondu=.8)
p = Piste(4.2)
p.foule(APPL + CRIS, 0, 4., .5, .2, 1.8)
ecrire('bravos', p, .2, .8, fondu=1.)
p = Piste(1.6)  # la batterie qui ponctue une blague
p.frappe('caissed', 0, .5); p.frappe('caissed', .14, .55); p.frappe('grosse', .34, .7); p.frappe('crashc', .34, .5)
ecrire('blague', p, .16)

# ---- la musique de réflexion : elle s'épaissit de quatre mesures en quatre mesures, puis boucle
T = 60 / 116
MES = 16
p = Piste(MES * 4 * T + 2)
BASSE = [36, 36, 41, 43]
for m in range(MES):
    t0, b, c = m * 4 * T, BASSE[m % 4], m // 4
    mode = {36: [60, 63, 67, 70], 41: [60, 65, 68, 72], 43: [59, 62, 65, 67]}[b]
    for k, x in enumerate([0, 1.5, 2, 3.5]):
        p.note('pianod', b + (12 if k == 3 else 0), t0 + x * T, .32, .5, -.1)
        p.frappe('cajon' if k in (0, 2) else 'cajonc', t0 + x * T, .22 if k else .3)
    for k in range(8):
        p.note('marimbad', mode[[0, 2, 1, 2, 3, 2, 1, 2][k]], t0 + k * T / 2, .25, .3 if k % 2 else .38, .25)
        p.frappe('bois' if k % 4 == 0 else 'boisd', t0 + k * T / 2, .1 if k % 2 else .16, -.35, i=0)
        if c >= 1:
            p.frappe('charley', t0 + k * T / 2, .06 + .04 * (k % 2), .45)
    if c >= 1:
        p.frappe('clap', t0 + T, .1, .1); p.frappe('clap', t0 + 3 * T, .1, .1)
    if c >= 2:
        p.note('vibra', mode[(m + 2) % 4] + 12, t0, 1.6, .22, -.3); p.note('vibra', mode[(m + 1) % 4] + 12, t0 + 2.5 * T, 1., .2, -.3)
    if c == 3:
        p.note('saxd', mode[0] - 12, t0, .16, .28); p.note('saxd', mode[1], t0 + 1.5 * T, .3, .26)
fin = int(MES * 4 * T * SR)
p.x[:len(p.x) - fin] += p.x[fin:]; p.x = p.x[:fin]
ecrire('reflexion', p, .14, .6, '96k', fondu=0)
