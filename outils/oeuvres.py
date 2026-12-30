"""Fabrique les images des jeux de culture : jeux/oeuvres.js, oeuvres/*.webp et oeuvres/CREDITS.txt.

- outils/oeuvres-liste.txt : ce que l'on montre et ce que l'on raconte, écrit à la main.
- outils/oeuvres-sources.json : pour chaque entrée, le fichier de Wikimedia Commons (ou le numéro de l'œuvre au Metropolitan Museum) retenu, sa licence et ce que sa page
  dit de l'auteur et de la date ; d : le centre du gros plan de la loupe, en % ; c : le recadrage [gauche, haut, droite, bas], en % ; quand : la date affichée d'une photo ancienne.
Règle : domaine public, CC0 ou CC BY seulement (usage commercial permis, sans obligation de partager à l'identique).
Usage : python3 outils/oeuvres.py <dossier des images téléchargées>   (nom du fichier : empreinte() de la clé, voir plus bas)
"""
import hashlib, json, os, re, sys
from PIL import Image, ImageOps
Image.MAX_IMAGE_PIXELS = None
ICI = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE, LOUPE, COTE = sys.argv[1], 5, 1000


def empreinte(cle):
    """un nom d'image qui ne donne pas la réponse"""
    return hashlib.sha1(('soiree' + cle).encode()).hexdigest()[:7]


def libre(l):
    return bool(re.match(r'(public domain|pd|cc0|cc by \d)', l.lower())) and 'sa' not in l.lower().replace('-', ' ').split()


def main():
    S = json.load(open(ICI + '/outils/oeuvres-sources.json', encoding='utf8'))
    os.makedirs(ICI + '/oeuvres', exist_ok=True)
    A, O, V, L, C, garde = [], [], [], [], [], set()
    # un thème trop maigre se répéterait : il attend d'avoir assez d'images, et l'appli ne le montre pas
    compte = lambda t: sum(k[0] == t for k in S)
    maigres = [t for t, n in (('v', 24), ('m', 40)) if compte(t) < n]
    for l in open(ICI + '/outils/oeuvres-liste.txt', encoding='utf8'):
        f = l.rstrip('\n').split('|')
        if l[0] == '#' or not f[0]:
            continue
        if f[0] == 'A':
            A.append(f[1:]); continue
        cle = '|'.join(f[:3]); s = S.get(cle)
        if not s or f[0] in maigres:
            continue
        assert libre(s['lic']), (cle, s['lic'])
        i = empreinte(cle); n = f'{ICI}/oeuvres/{i}.webp'; im = None
        if not os.path.exists(n) or s.get('d') and not os.path.exists(n[:-5] + '-d.webp'):
            im = ImageOps.exif_transpose(Image.open(f'{CACHE}/{i}')).convert('RGB')
            if s.get('c'):
                w, h = im.size; a = s['c']; im = im.crop((round(w * a[0] / 100), round(h * a[1] / 100), round(w * a[2] / 100), round(h * a[3] / 100)))
            p = im.copy(); p.thumbnail((COTE, COTE), Image.LANCZOS); p.save(n, quality=68, method=6)
            if s.get('d'):
                w, h = im.size; o = [max(0, min(1, (x / 100 * LOUPE - .5) / (LOUPE - 1))) * (1 - 1 / LOUPE) for x in s['d']]
                g = im.crop((round(o[0] * w), round(o[1] * h), round((o[0] + 1 / LOUPE) * w), round((o[1] + 1 / LOUPE) * h)))
                g.thumbnail((760, 760), Image.LANCZOS); g.save(n[:-5] + '-d.webp', quality=68, method=6)
        garde |= {i + '.webp'} | ({i + '-d.webp'} if s.get('d') else set())
        w, h = Image.open(n).size; r = f'{w / h:.3f}'; d = ','.join(map(str, s['d'])) if s.get('d') else ''
        # le nom du photographe, seulement quand la licence le demande
        cr = f"{s['art']}, {s['lic']}" if s['lic'].lower().startswith('cc by') else ''
        # une photo d'autrefois : qui l'a prise, et quand
        if s.get('quand'):
            cr = ', '.join(x for x in (s['art'], s['quand']) if x)
        cr = cr.replace('|', ' ')
        if f[0] in 'ps':
            _, t, a, q, an, ou, niv, opt, fiche, _ = f; O.append([i, f[0], t, a, q, an, ou, r, niv, d, opt, fiche, cr])
        elif f[0] == 'v':
            _, t, q, qui, sx, niv, fiche, _ = f; V.append([i, t, q, qui, sx, r, niv, fiche, cr])
        else:
            _, t, ville, pays, la, lo, niv, fiche, _ = f; L.append([i, t, ville, pays, la, lo, r, niv, d, fiche, cr])
        C.append(f"{f[1]} : {s['art'] or 'auteur non indiqué'}. {s['lic']}. {'https://www.metmuseum.org/art/collection/search/' + s['t'][4:] if s['t'].startswith('met:') else 'https://commons.wikimedia.org/wiki/' + s['t'].replace(' ', '_')}")
    for x in os.listdir(ICI + '/oeuvres'):
        if x.endswith('.webp') and x not in garde:
            os.remove(f'{ICI}/oeuvres/{x}')
    pris = {o[3] for o in O}
    j = lambda T: '\n'.join('|'.join(x) for x in T)
    open(ICI + '/jeux/oeuvres.js', 'w', encoding='utf8').write(f"""/* Fabriqué par outils/oeuvres.py, à partir de outils/oeuvres-liste.txt : ne pas modifier ici. */
/* clé|nom|naissance|mort */
const ARTISTES=`{j([a for a in A if a[0] in pris])}`;
/* image|p peinture ou s sculpture|titre|artiste|date affichée|année|lieu|largeur/hauteur|niveau|gros plan|options|explication|crédit */
const OEUVRES=`{j(O)}`;
/* image|nom|dates|qui|f ou h|largeur/hauteur|niveau|explication|crédit */
const VISAGES=`{j(V)}`;
/* image|nom|ville|pays|latitude|longitude|largeur/hauteur|niveau|gros plan|explication|crédit */
const MONUMENTS=`{j(L)}`;
""")
    open(ICI + '/oeuvres/CREDITS.txt', 'w', encoding='utf8').write("""Images des jeux « Les murs ont des yeux » et « Bons baisers d'où ? »
Elles viennent de Wikimedia Commons et du Metropolitan Museum of Art, recadrées et réduites. Domaine public, CC0 ou CC BY (https://creativecommons.org/licenses/by/4.0/deed.fr et versions précédentes).

""" + '\n'.join(C) + '\n')
    print(len(O), 'œuvres,', len(V), 'visages,', len(L), 'lieux,', sum(os.path.getsize(f'{ICI}/oeuvres/{x}') for x in garde) // 1000, 'Ko')


main()
