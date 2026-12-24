"""Les deux cinématiques de fin du loup-garou : python3 outils/fins3d.py loups|village [brouillon] [images…]
Même village et mêmes figurines que brumeval3d.py, 12 images par seconde. Les images déjà faites dans /tmp sont reprises.
Chaque film donne aussi sa dernière image, qui reste derrière l'écran de fin."""
import math
import os
import random
import subprocess
import sys
import tempfile

import bpy
from mathutils import Matrix, Vector

import brumeval3d as B

IPS = 12
borne = lambda x: max(0., min(1., x))
doux = lambda x: borne(x) ** 2 * (3 - 2 * borne(x))
part = lambda t, a, b: doux((t - a) / (b - a))  # 0 avant a, 1 après b
mix = lambda a, b, k: tuple(x + (y - x) * k for x, y in zip(a, b))


# ---------- le village, maison par maison ----------
class Foyers:
    """les fenêtres et les lanternes, qu'on peut éteindre une par une"""

    def __init__(self):
        g = {}
        for o in list(bpy.data.objects):
            if o.type == 'MESH' and o.data.materials and o.data.materials[0] is B.VITRE:
                bpy.context.view_layer.update()
                r = o.parent or o
                g.setdefault(r.name if o.parent else f'{o.matrix_world.translation.x:.0f}/{o.matrix_world.translation.y:.0f}', []).append(o)
        self.L = []
        for objets in g.values():
            m = B.VITRE.copy()
            for o in objets:
                o.data.materials[0] = m
            c = sum((o.matrix_world.translation for o in objets), Vector()) / len(objets)
            self.L.append(dict(m=m, c=c, l=[]))
        for o in bpy.data.objects:
            if o.name.startswith('lanterne'):
                min(self.L, key=lambda f: (f['c'].xy - o.location.xy).length)['l'].append(o)

    def regler(self, f):
        v, w = B.VITRE.node_tree.nodes['peinture'].inputs[1].default_value, {}
        for x in self.L:
            k = f(x['c'])
            x['m'].node_tree.nodes['peinture'].inputs[1].default_value = max(.012, v * k)
            for o in x['l']:
                o.data.energy *= k


def figurine(f, x, y, e, rot=0.):
    a = B.deja()
    f()
    v = B.deplace(a, x, y, 0, e, rot)
    v['x'], v['y'], v['e'], v['rot'] = x, y, e, rot
    return v


def articuler(v):
    """la tête pivote sur le cou, la mâchoire sur la tête"""
    p = {}
    for nom, ou, sur in (('tete', (0, .06, 1.16), v), ('gueule', (0, -.2, 1.26), None)):
        q = bpy.data.objects.new(nom, None)
        bpy.context.collection.objects.link(q)
        q.parent = sur or p['tete']
        q.location = Vector(ou) - (Vector() if sur else Vector((0, .06, 1.16)))
        p[nom] = q
        for o in list(bpy.data.objects):
            if o.parent is v and o.get('part') == nom:
                o.parent = q
                o.matrix_parent_inverse = Matrix.Translation(-Vector(ou))
    return p


def objets(v):
    return [v] + list(v.children_recursive)


def montrer(L, oui):
    for v in L:
        for o in objets(v):
            o.hide_render = not oui


def lampe(*a):
    o = B.panneau(*a)
    o.visible_camera = False
    o['w'] = o.data.energy
    return o


def cadrer(pos, vers, focale, net=None, f=1.6):
    c = B.camera(pos, vers, focale)
    c.data.dof.use_dof = net is not None
    if net is not None:
        c.data.dof.focus_distance, c.data.dof.aperture_fstop = (Vector(net) - Vector(pos)).length, f


def lune(pos, taille):
    o = bpy.data.objects['lune']
    o.location, o.scale = pos, (taille, taille, 1)


# ---------- les loups gagnent ----------
def film_loups():
    """les fenêtres s'éteignent une à une, des yeux s'allument, et la meute hurle devant la lune rouge"""
    B.NUAGES[3] = (-28, 34, 17, 1.)  # à gauche du clocher, dans le cadre
    B.village()
    foyers = Foyers()
    random.seed(4)
    ordre = sorted(foyers.L, key=lambda f: -abs(f['c'].x - .3) + random.uniform(-1.2, 1.2) + (9 if f['c'].z > 3 and abs(f['c'].x) < 1 else 0))
    fin = {id(f): .5 + 1.75 * (i / (len(ordre) - 1)) ** .85 for i, f in enumerate(ordre)}
    heures = {tuple(f['c']): fin[id(f)] for f in ordre}

    def flamme(c, t):
        x = heures[tuple(c)] - t
        return 0. if x <= 0 else 1. if x > .3 else .25 if int(x * IPS + .5) % 2 else .8  # elle vacille avant de mourir

    # des regards dans le noir
    yeux = []
    for x, y, z, d in ((-1.75, 7.2, .8, 2.35), (2.1, 7.4, .78, 2.55), (-.35, 6.2, .84, 2.75), (-4.5, 6., .8, 2.6), (4.9, 5.6, .8, 2.7), (.95, 8.6, .8, 2.95), (-3., 8., .75, 3.)):
        a = B.deja()
        for s in (-1, 1):
            B.boule(s * .105, 0, 0, .05, B.JA, (1.3, .5, .55), (0, -s * .5, 0), brille=3.5)
            B.boule(s * .1, -.024, 0, .014, '#08070a', (.6, .5, 1.6))
        v = B.deplace(a, x, y, z)
        v['d'], v['y'] = d, y
        yeux.append(v)
    # la meute
    B.USURE['k'] = .8
    X, Y = 2.2, 1.5
    J = B.JA
    meute = [figurine(lambda: B.loup('#3f5f86', B.CIEL, J, B.RO, J), X, Y, .8),
             figurine(lambda: B.loup('#26242e', '#5b4a70', B.RO, '#7a3558', B.RO), X - 1.25, Y + 1.05, .74, .25),
             figurine(lambda: B.loup('#6a5a4c', '#b9a78c', J, '#2c4a3c', B.CR), X + 1.3, Y + 1.15, .74, -.25),
             figurine(lambda: B.loup('#3a3f4c', '#8f98a8', J, '#4a2030', None), X - 2.5, Y + 2.7, .72, .3),
             figurine(lambda: B.loup('#4a3a34', '#9a8570', J, '#3a3550', J), X + 2.6, Y + 2.8, .72, -.3)]
    B.USURE['k'] = 0
    corps = [articuler(v) for v in meute]
    feux = [lampe((X + .3, Y + 5.5, 5.2), (X, Y, .9), 1.6, 300, '#ff3a1c'), lampe((X - 4.2, Y - 1.2, 2.6), (X, Y, .9), 1.6, 70, '#7fa6ff'),
            lampe((X + 1.1, Y - 3.6, .25), (X, Y, 1.1), .8, 30, '#ffb070')]
    feux[0].data.spread = 1.5  # un contre-jour, pas un projecteur sur les façades
    A = 38

    def image(i):
        t = i / IPS
        B.heure(2)
        premier = i < A
        montrer(meute, not premier)
        for o in feux:
            o.hide_render = premier
        if premier:
            foyers.regler(lambda c: flamme(c, t))
            for v in yeux:
                montrer([v], t >= v['d'])
                v.location.y = v['y'] - .8 * max(0, t - v['d'])
            lune((21, 118, 28.5), 1)
            k = t / (A / IPS)
            cadrer(mix((-1.1, -10.2, 1.5), (-.2, -7.6, 1.15), doux(.12 + .88 * k)), mix((.2, 9, 2.7), (.2, 9, 1.9), k), 30)
            return
        montrer(yeux, False)
        foyers.regler(lambda c: 0.)
        t = (i - A) / IPS
        for n, (v, p) in enumerate(zip(meute, corps)):
            r = [0, .55, .35, .95, .8][n]
            sens = 1 if n in (0, 1, 3) else -1
            av = part(t, r - .3, r + 1.1)  # ils avancent en se dandinant, comme des figurines qu'on pousse
            pas = math.sin(min(t, r + 1.1) * 11 + n) * (1 - part(t, r + .8, r + 1.2))
            cri = part(t, 2.05 + r * .55, 2.75 + r * .55)
            v.location = (v['x'], v['y'] + (1 - av) * (1.5 if n else .9), abs(pas) * .05)
            v.rotation_euler = (0, pas * .06, v['rot'] * (1 - cri) + sens * cri * (1.05 if n == 0 else .7))
            souffle = math.sin(t * 9 + n * 2) * .02 * cri
            recul = part(t, 1.7 + r * .55, 2.05 + r * .55) * (1 - cri)  # l'élan avant le cri
            p['tete'].rotation_euler = (.16 * (1 - cri) + .2 * recul - (.8 + souffle) * cri, 0, 0)
            p['gueule'].rotation_euler = (-.3 * (1 - part(t, .9 + r * .3, 1.5 + r * .3)) + .3 * cri + souffle, 0, 0)
        k = doux(t / 5.6) * .6 + t / 5.6 * .4
        c = mix((X + .75, Y - 3.5, .42), (X, Y - 4.7, .5), k)
        v = mix((X + .05, Y, .95), (X, Y, 1.42), k)
        cadrer(c, v, 32, (X, Y - .3, 1.1), 2.2)
        d = Vector((X + .12, Y, 1.95)) - Vector((X, Y - 4.7, .5))
        lune(Vector((X, Y - 4.7, .5)) + d * (119 / d.y), 2.7)

    return A + 68, image


# ---------- le village gagne ----------
def film_village():
    """le dernier loup est tombé, son regard s'éteint, et le soleil se lève sur les survivants"""
    B.village()
    B.USURE['k'] = .6
    L = []
    for nom, x, y in (('villageois', -2.75, .7), ('garde', -1.95, 1.75), ('voyante', -.95, 2.35), ('petitefille', 0., 2.05), ('chasseur', .95, 2.35), ('sorciere', 1.95, 1.75), ('ancien', 2.75, .7)):
        L.append(figurine(getattr(B, 'r_' + nom), x, y, .5 if nom == 'petitefille' else .64, .6 * math.atan2(-x, y + 1.6)))
    loup = figurine(lambda: B.loup('#26242e', '#5b4a70', '#ff4a30', '#7a3558', B.RO), 0, 0, .72)
    B.USURE['k'] = 0
    p = articuler(loup)
    # tombé sur le flanc, la tête vers nous
    loup.location, loup.rotation_euler = (-.95, -1.75, .36), (0, math.pi / 2, .16)
    p['tete'].rotation_euler, p['gueule'].rotation_euler = (.1, .22, 0), (.12, 0, 0)
    braise = B.MAT[('#ff4a30', .5, 2.6, False)].node_tree.nodes['peinture'].inputs[1]
    feux = [lampe((-2.6, -3.6, 1.6), (0, -1.4, .3), .7, 34, '#8fb0ff'), lampe((1.9, -.2, 2.2), (0, -1.5, .3), .5, 46, '#ffa24a')]
    # des oiseaux de papier quittent le clocher
    oiseaux = []
    random.seed(8)
    for i in range(11):
        ailes = []
        v = bpy.data.objects.new('oiseau', None)
        bpy.context.collection.objects.link(v)
        for s in (-1, 1):
            o = B.forme([(0, -.2, 0), (0, .24, 0), (s * .62, .14, .02)], [(0, 1, 2) if s > 0 else (2, 1, 0)], B.NO, 0)
            o.parent = v
            ailes.append((s, o))
        oiseaux.append((v, ailes, random.uniform(-1, 1), random.uniform(.6, 1.25), random.uniform(0, .5), random.random() * 6))
    A = 40

    def image(i):
        t = i / IPS
        premier = i < A
        braise.default_value = max(.02, 2.6 * (1 - part(t, 1.35, 2.3)) * (1 if t < .8 else .55 + .45 * math.sin(t * 23)))
        if premier:
            B.heure(2 - .12 * part(t, 1.5, 3.4))
            for o in feux:
                o.data.energy = o['w']
            k = t / (A / IPS)
            cadrer(mix((1.25, -4.3, .5), (.55, -3.7, .42), doux(k)), mix((.12, -1.5, .42), (.1, -1.2, .55), k), 34, (.2, -1.8, .4), 1.4)
            for v, *_ in oiseaux:
                montrer([v], False)
            return
        t = (i - A) / IPS
        jour = part(t, .1, 5.2)
        B.heure(1.88 - 1.16 * jour)
        for o in feux:
            o.data.energy = o['w'] * (1 - part(t, .2, 2))
        k = part(t, 0, 5.3)
        cadrer(mix((0, -4.9, .8), (0, -10.6, 2.5), k), mix((0, 1, .8), (0, 6, 2.05), k), 33)
        for n, v in enumerate(L):  # soulagés, ils sautillent
            j = max(0, t - 3.1 - .13 * ((n * 3) % 7))
            saut = abs(math.sin(j * 7.5)) * .2 * math.exp(-j * .35) if j else 0
            v.location.z = saut
            v.rotation_euler.y = math.sin(j * 7.5) * .07 if j else 0
        for v, ailes, dx, vit, d, ph in oiseaux:
            u = t - 1.9 - d
            montrer([v], u > 0)
            if u > 0:
                v.location = (.3 + dx * 2.3 * u * vit, 10.5 - 1.6 * u, 5.5 + .75 * u * vit)
                v.rotation_euler = (0, 0, -dx * 1.2)
                for s, o in ailes:
                    o.rotation_euler.y = -s * (.25 + .6 * math.sin(u * 17 + ph))

    return A + 68, image


def main():
    mots = [x for x in sys.argv[1:] if x != 'brouillon']
    nom, choix = mots[0], [int(x) for x in mots[1:]]
    n, image = {'loups': film_loups, 'village': film_village}[nom]()
    B.reglages(1280, 720, 12)
    dos = os.path.join(tempfile.gettempdir(), ('essai-' if B.BROUILLON else 'film-') + nom)
    os.makedirs(dos, exist_ok=True)
    for i in choix or range(n):
        f = os.path.join(dos, f'{i:04}.png')
        if os.path.exists(f) and not B.BROUILLON:
            continue
        image(i)
        B.rendre(f)
    if choix or B.BROUILLON:
        return
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', str(IPS), '-i', os.path.join(dos, '%04d.png'), '-r', '24', '-c:v', 'libx264', '-profile:v', 'main', '-pix_fmt', 'yuv420p', '-crf', '23', '-preset', 'slow', '-movflags', '+faststart', '-an',
                    os.path.join(B.SORTIE, f'fin-{nom}.mp4')], check=True)
    B.reglages(1600, 900, 56)
    image(n - 1)
    f = os.path.join(tempfile.gettempdir(), f'fin-{nom}.png')
    B.rendre(f)
    B.webp(f, 'fin-' + nom, 82)


if __name__ == '__main__':
    main()
