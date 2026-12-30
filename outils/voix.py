"""Enregistre les voix de Midi et Minuit, et celles du loup-garou (conteur.js) : une petite piste mp3 par réplique et par question, dans voix/.

Le nom du fichier est l'empreinte de « qui|texte » (voir empreinte() ici et dans presentateurs.js et loup-garou.html), donc
seules les répliques nouvelles ou modifiées sont refaites, et les pistes devenues inutiles sont supprimées.

Il faut : node, ffmpeg, pip install onnxruntime espeakng-loader phonemizer-fork numpy
et le modèle Kokoro (licence Apache 2.0) : archive kokoro-multi-lang-v1_0 des « releases » de k2-fsa/sherpa-onnx.
Usage : python3 outils/voix.py <dossier du modèle>
"""
import json, os, re, subprocess, sys
from multiprocessing import Pool

ICI = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VOIX = os.path.join(ICI, 'voix')
MODELE = sys.argv[1]
# mélange de voix du modèle (30 est la voix française, 26 une voix d'homme posée), vitesse, et hauteur (moins de 1 : plus grave)
QUI = {'M': ([(30, 1)], 1.06, 1), 'N': ([(26, .55), (30, .45)], .95, .86),
       # le loup-garou : le Conteur, la Veilleuse, les loups
       'C': ([(26, .5), (30, .5)], .9, .83), 'V': ([(30, 1)], .92, .93), 'W': ([(30, .6), (26, .4)], .9, .77)}
# la pièce où l'on parle : un léger écho de pierre pour le conte, une caverne pour les loups
PIECE = {'C': ',bass=g=3:f=140,aecho=.9:.5:38|67:.08|.05', 'V': ',aecho=.9:.5:43|81:.07|.05', 'W': ',bass=g=5:f=120,aecho=.9:.6:60|130:.12|.08'}


def empreinte(s):
    h = 2166136261
    for c in s.encode('utf-16-le')[::2]:
        h = (h ^ c) * 16777619 & 0xffffffff
    return format(h, '08x')


ROMAIN = {'I': 1, 'V': 5, 'X': 10}
ORDRE = 'premier deuxième troisième quatrième cinquième sixième septième huitième neuvième dixième onzième douzième treizième quatorzième quinzième seizième dix-septième dix-huitième dix-neuvième vingtième vingt-et-unième'.split()
DIRE = {'2e ': 'deuxième ', '−': 'moins ', 'N° ': 'numéro ', '°C': ' degrés', 'km/h': 'kilomètres heure', ' s 58': ' secondes 58', 'phở': 'feu', 'Bros.': 'Brosse',
        'du Mans': 'du Ment', 'Sarthe': 'Sarte', 'l\'ISS': 'la station spatiale', 'E.T.': 'Iti', '221B': '221 bé'}


def a_dire(t):
    """Le texte tel qu'il se prononce : le synthétiseur lit mal les chiffres romains et quelques sigles."""
    t = t.replace('’', "'").replace('«', '').replace('»', '').replace('\u00a0', ' ')

    def nombre(m):
        v = [ROMAIN[c] for c in m[1]]
        n = sum(-x if x < y else x for x, y in zip(v, v[1:] + [0]))
        return ORDRE[n - 1] if m[2] else str(n)
    t = re.sub(r'\b([IVX]+)(er|e)\b|\b([IVX]{2,})\b', lambda m: nombre(m) if m[1] else nombre([0, m[3], None]), t)
    for k, v in DIRE.items():
        t = t.replace(k, v)
    return t


def textes():
    js = """const fs=require('fs');const lire=(f,n)=>new Function(fs.readFileSync(f,'utf8')+';return ['+n+']')();
const [R]=lire('repliques.js','REPLIQUES');const [U]=lire('repliques.js','MU_LIRE');const [A,B,C]=lire('jeux/quiz-questions.js','QZ_CHOIX,QZ_ECLAIR,QZ_ESTIME');const [Q]=lire('jeux/questions.js','Q_QUI');const [P,G]=lire('jeux/mega-questions.js','QZ_PLUS,QZ_GENIE');const [E,T]=lire('jeux/mots-ambiance.js','Q_ECRIT,Q_TELEPATHIE');const [Z]=lire('jeux/mots-rire.js','Q_SPECTACLE');const [L]=lire('conteur.js','toutLeRecit()');
const F=fs.readFileSync('jeux/foire.js','utf8').match(/const CARTES=(\\{[\\s\\S]*?`\\});/)[1],K=new Function('return '+F)(),k=(q,x)=>x.split('\\n').map(l=>[q,l.split('|')[0]]);
console.log(JSON.stringify({r:[...Object.values(R).flat(2),...L,...k('M',K.midi),...k('N',K.minuit),...Z.split('\\n').flatMap(x=>x.split('|').map((t,i)=>['MN'[i],t]))],q:[...[A,B,C].flatMap(x=>x.split('\\n').map(l=>l.split('|')[0])),...[...Object.values(P).map(x=>x.l),...Object.values(G)].flatMap(x=>x.split(/\\n+/).map(l=>l.split('|')[0])),...Q.split('\\n').map(x=>'Qui de nous '+x),...E.split('\\n').map(x=>x.split('|')[0]),...T.split('\\n'),...Object.values(U)]}))"""
    d = json.loads(subprocess.run(['node', '-e', js], cwd=ICI, capture_output=True, text=True, check=True).stdout)
    return [tuple(x) for x in d['r']] + [('MN'[int(empreinte(q), 16) % 2], q) for q in d['q']]


def preparer():
    global np, session, table, voix, phonemes
    import espeakng_loader, numpy as np, onnxruntime as ort
    from phonemizer.backend import EspeakBackend
    from phonemizer.backend.espeak.wrapper import EspeakWrapper
    EspeakWrapper.set_library(espeakng_loader.get_library_path())
    EspeakWrapper.set_data_path(espeakng_loader.get_data_path())
    phonemes = EspeakBackend('fr-fr', preserve_punctuation=True, with_stress=True, language_switch='remove-flags')
    table = {}
    for l in open(os.path.join(MODELE, 'tokens.txt'), encoding='utf8'):
        k, v = l.rstrip('\n').rsplit(' ', 1)
        table[k] = int(v)
    voix = np.fromfile(os.path.join(MODELE, 'voices.bin'), '<f4').reshape(-1, 510, 256)
    o = ort.SessionOptions()
    o.intra_op_num_threads = o.inter_op_num_threads = 1
    session = ort.InferenceSession(os.path.join(MODELE, 'model.onnx'), o, providers=['CPUExecutionProvider'])


def enregistrer(x):
    qui, texte = x
    f = os.path.join(VOIX, empreinte(qui + '|' + texte) + '.mp3')
    mix, vitesse, hauteur = QUI[qui]
    t = a_dire(texte)
    p = phonemes.phonemize([t], strip=True)[0].replace('r', 'ɹ').replace('\u0303', '̃').replace('-', '')
    j = [table[c] for c in p if c in table]
    style = sum(k * voix[i] for i, k in mix)[len(j)][None].astype('f4')
    a = session.run(None, {'tokens': np.array([[0, *j, 0]], 'i8'), 'style': style, 'speed': np.array([vitesse], 'f4')})[0].ravel()
    n = np.flatnonzero(np.abs(a) > .01)
    a = a[max(0, n[0] - 1200):n[-1] + 3600]
    a = a / np.sqrt((a[np.abs(a) > .02] ** 2).mean()) * .13
    # une présence de studio : grave tenu, voix claire, légère compression
    filtre = f'asetrate={int(24000 * hauteur)},aresample=24000,atempo={1 / hauteur:.4f},' * (hauteur < 1) + 'highpass=f=80,equalizer=f=3200:t=q:w=1:g=2.5,acompressor=threshold=-18dB:ratio=3:attack=5:release=90:makeup=1.6,alimiter=limit=0.9' + PIECE.get(qui, '')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', '24000', '-ac', '1', '-i', '-', '-af', filtre, '-c:a', 'libmp3lame', '-b:a', '48k', f],
                   input=a.astype('f4').tobytes(), check=True)
    return len(a) / 24000


if __name__ == '__main__':
    T = dict.fromkeys(textes())
    noms = {empreinte(q + '|' + t) + '.mp3' for q, t in T}
    assert len(noms) == len(T), 'deux répliques ont la même empreinte'
    os.makedirs(VOIX, exist_ok=True)
    for f in os.listdir(VOIX):
        if f.endswith('.mp3') and f not in noms:
            os.remove(os.path.join(VOIX, f))
    A = [x for x in T if not os.path.exists(os.path.join(VOIX, empreinte('|'.join(x)) + '.mp3'))]
    with Pool(4, preparer) as p:
        d = sum(p.imap_unordered(enregistrer, A))
    print(len(T), 'répliques,', len(A), 'enregistrées,', round(d), 'secondes')
