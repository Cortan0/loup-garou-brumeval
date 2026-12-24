"""Fabrique la tour du méga quiz (mega/), avec Blender : une salle par manche, la façade, les portes de l'ascenseur, et un court
travelling d'entrée par salle. Tout est modelé ici, en formes simples : laque, velours et laiton, dans les encres de l'affiche.

Il faut : Python 3.13, pip install bpy, et ffmpeg.
Usage : python3 outils/mega3d.py images [salle…]     mega/<salle>.webp (large) et mega/<salle>-h.webp (en hauteur)
        python3 outils/mega3d.py films [salle…]      mega/<salle>.mp4
        python3 outils/mega3d.py portes
Ajouter « brouillon » pour un rendu rapide dans /tmp/mega.
"""
import bpy, math, os, random, subprocess, sys, tempfile
from mathutils import Vector

ICI = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BROUILLON = 'brouillon' in sys.argv
SORTIE = '/tmp/mega' if BROUILLON else os.path.join(ICI, 'mega')
CR, RO, BL, JA, NO, VE, ROSE, CIEL, BEURRE, MENTHE = '#f2e6cd', '#e4472b', '#1d4e89', '#f3b32a', '#1c1b22', '#1f7a5c', '#f2b49c', '#b5d6dc', '#f6d27e', '#bcd9c0'
OR = '#e0a040'
POLICE = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
PI = math.pi
MAT, TOURNE = {}, []


def lin(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return tuple(x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c) + (1,)


def mat(c, genre='laque', force=1.):
    """laque : brillante ; velours : mate ; or : métal ; lueur : lumineux"""
    k = (c, genre, force)
    if k in MAT:
        return MAT[k]
    m = bpy.data.materials.new('m')
    m.use_nodes = True
    s = m.node_tree.nodes['Principled BSDF']
    i = s.inputs
    i['Base Color'].default_value = lin(c)
    i['Roughness'].default_value = {'laque': .28, 'velours': .85, 'or': .24, 'lueur': .5, 'mat': .55}[genre]
    if genre == 'laque':
        i['Coat Weight'].default_value = .5
        i['Coat Roughness'].default_value = .08
    if genre == 'velours':
        i['Sheen Weight'].default_value = .6
    if genre == 'or':
        i['Metallic'].default_value = 1
    if genre == 'lueur':
        i['Emission Color'].default_value = lin(c)
        i['Emission Strength'].default_value = force
    MAT[k] = m
    return m


def pose(o, m, doux=True, biseau=0.):
    o.data.materials.append(m)
    if doux:
        o.data.shade_smooth() if hasattr(o.data, 'shade_smooth') else [setattr(p, 'use_smooth', True) for p in o.data.polygons]
    if biseau:
        b = o.modifiers.new('b', 'BEVEL')
        b.width, b.segments, b.limit_method = biseau, 3, 'ANGLE'
    return o


def boule(p, r, m, e=(1, 1, 1)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=24, radius=r, location=p)
    o = bpy.context.object
    o.scale = e
    return pose(o, m)


def boite(p, d, m, rot=(0, 0, 0), biseau=.03):
    bpy.ops.mesh.primitive_cube_add(size=1, location=p, rotation=rot)
    o = bpy.context.object
    o.scale = d
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    return pose(o, m, False, biseau)


def tour(p, profil, m, n=72, rot=(0, 0, 0), a=2 * PI, deb=0.):
    """une pièce tournée : profil = [(rayon, hauteur), …] ; a : l'angle couvert"""
    plein = a > 6.28
    nb = n if plein else n + 1
    v, f, k = [], [], len(profil)
    for i in range(nb):
        t = deb + a * i / n
        v += [(r * math.cos(t), r * math.sin(t), z) for r, z in profil]
    for i in range(n):
        j = (i + 1) % nb
        f += [(i * k + q, j * k + q, j * k + q + 1, i * k + q + 1) for q in range(k - 1)]
    me = bpy.data.meshes.new('t')
    me.from_pydata(v, [], f)
    o = bpy.data.objects.new('t', me)
    bpy.context.collection.objects.link(o)
    o.location, o.rotation_euler = p, rot
    me.materials.append(m)
    me.shade_smooth()
    bpy.context.view_layer.objects.active = o
    me.set_sharp_from_angle(angle=.6)
    return o


def disque(p, r, h, m, rot=(0, 0, 0), b=.05):
    return tour(p, [(0, 0), (r - b, 0), (r, b), (r, h - b), (r - b, h), (0, h)], m, rot=rot)


def anneau(p, R, r, m, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_torus_add(major_radius=R, minor_radius=r, major_segments=96, minor_segments=14, location=p, rotation=rot)
    return pose(bpy.context.object, m)


def tube(pts, r, m, cyc=False, rayons=None):
    c = bpy.data.curves.new('c', 'CURVE')
    c.dimensions, c.bevel_depth, c.bevel_resolution, c.use_fill_caps = '3D', r, 6, True
    s = c.splines.new('POLY')
    s.points.add(len(pts) - 1)
    for i, q in enumerate(pts):
        s.points[i].co = (*q, 1)
        if rayons:
            s.points[i].radius = rayons[i]
    s.use_cyclic_u = cyc
    o = bpy.data.objects.new('c', c)
    bpy.context.collection.objects.link(o)
    c.materials.append(m)
    return o


def texte(t, p, taille, m, ep=.12, rot=(PI / 2, 0, 0)):
    c = bpy.data.curves.new('x', 'FONT')
    c.body, c.size, c.extrude, c.bevel_depth, c.bevel_resolution = t, taille, ep, .035, 3
    c.align_x, c.align_y = 'CENTER', 'CENTER'
    c.font = bpy.data.fonts.load(POLICE)
    o = bpy.data.objects.new('x', c)
    bpy.context.collection.objects.link(o)
    o.location, o.rotation_euler = p, rot
    c.materials.append(m)
    return o


def engrenage(p, R, dents, m, ep=.3, rot=(PI / 2, 0, 0), v=1.):
    pts = []
    for i in range(dents):
        a = 2 * PI * i / dents
        w = 2 * PI / dents
        pts += [(R * math.cos(a + w * q), R * math.sin(a + w * q)) if s else (R * .84 * math.cos(a + w * q), R * .84 * math.sin(a + w * q)) for q, s in ((0, 0), (.42, 0), (.5, 1), (.92, 1))]
    n = len(pts)
    ri = R * .52
    inn = [(ri * math.cos(math.atan2(y, x)), ri * math.sin(math.atan2(y, x))) for x, y in pts]
    v3 = [(x, y, 0) for x, y in pts] + [(x, y, ep) for x, y in pts] + [(x, y, 0) for x, y in inn] + [(x, y, ep) for x, y in inn]
    f = []
    for i in range(n):
        j = (i + 1) % n
        f += [(i, j, n + j, n + i), (n + i, n + j, 3 * n + j, 3 * n + i), (3 * n + i, 3 * n + j, 2 * n + j, 2 * n + i), (2 * n + i, 2 * n + j, j, i)]
    me = bpy.data.meshes.new('g')
    me.from_pydata(v3, [], f)
    o = bpy.data.objects.new('g', me)
    bpy.context.collection.objects.link(o)
    o.location, o.rotation_euler = p, rot
    pose(o, m, False, .025)
    for k in range(5):
        a = 2 * PI * k / 5
        b = boite((math.cos(a) * ri * .55, math.sin(a) * ri * .55, ep / 2), (ri * 1.1, R * .12, ep * .7), m, (0, 0, a))
        b.parent = o
    c = disque((0, 0, -.05), R * .2, ep + .1, m)
    c.parent = o
    TOURNE.append((o, 2, v))
    return o


def lampe(p, vers, force, c='#ffe2b0', taille=1.5, genre='AREA', cone=.8):
    L = bpy.data.lights.new('l', genre)
    L.energy, L.color = force, lin(c)[:3]
    if genre == 'AREA':
        L.size = taille
    elif genre == 'SPOT':
        L.spot_size, L.spot_blend, L.shadow_soft_size = cone, .5, .25
    else:
        L.shadow_soft_size = taille
    o = bpy.data.objects.new('l', L)
    bpy.context.collection.objects.link(o)
    o.location = p
    o.rotation_euler = (Vector(vers) - Vector(p)).to_track_quat('-Z', 'Y').to_euler()
    return o


def ciel(c, f=1.):
    w = bpy.context.scene.world
    w.use_nodes = True
    b = w.node_tree.nodes['Background']
    b.inputs[0].default_value, b.inputs[1].default_value = lin(c), f


# ---------- la salle ronde, commune à tous les étages ----------
def salle(mur, sol1, sol2, soubassement, H=7.4, R=7.):
    for i in range(24):
        a = 2 * PI * i / 24
        tour((0, 0, 0), [(0, 0), (R, 0)], mat(sol1 if i % 2 else sol2), 4, a=2 * PI / 24, deb=a)
    for r, e in ((2.9, .05), (5.2, .04), (6.7, .06)):
        anneau((0, 0, .0), r, e, mat(OR, 'or'))
    A, D = 1.34 * PI, -.17 * PI
    tour((0, 0, 0), [(R, 1.5), (R, H)], mat(mur, 'velours'), 90, a=A, deb=D)
    tour((0, 0, 0), [(R - .1, 0), (R - .1, 1.45), (R - .22, 1.5), (R - .22, 1.6), (R, 1.62)], mat(soubassement), 90, a=A, deb=D)
    for z, e in ((1.62, .06), (H - .9, .05), (H - .05, .22)):
        tour((0, 0, z), [(R - e, -e), (R - 1.6 * e, 0), (R - e, e), (R, e)], mat(OR, 'or'), 90, a=A, deb=D)
    for i in range(15):
        a = D + A * (i + .5) / 15
        x, y = math.cos(a) * (R - .06), math.sin(a) * (R - .06)
        tour((x, y, 0), [(.2, 0), (.2, .25), (.12, .32), (.12, H - .7), (.24, H - .4), (.24, H - .2)], mat(OR, 'or'), 20)
        lueur = boule((x * .965, y * .965, 5.2), .15, mat('#ffd9a0', 'lueur', 9), (1, 1, 1.5))
        del lueur
    # le plafond : une rosace et un lustre d'anneaux lumineux
    tour((0, 0, H), [(0, .5), (2, .5), (2.1, .3), (4.2, .3), (4.3, .1), (R, .1)], mat(mur, 'velours'), 90)
    for r, z in ((1.9, H - .55), (1.15, H - 1.05)):
        anneau((0, 0, z), r, .09, mat(OR, 'or'))
        anneau((0, 0, z - .09), r, .05, mat('#ffe6bd', 'lueur', 7))
    tube([(0, 0, H), (0, 0, H - 1)], .04, mat(OR, 'or'))
    for i, (r, h) in enumerate(((2.6, .16), (2.1, .32), (1.6, .48))):
        disque((0, 0, 0), r, h, mat([NO, soubassement, NO][i]))
        anneau((0, 0, h), r - .06, .03, mat(OR, 'or'))
    lampe((0, -2.2, H - .4), (0, 0, 1.5), 950, genre='SPOT', cone=1.0)
    lampe((-6, -9, 6), (0, 0, 2), 420, '#ffd2a0', 4)
    lampe((6.5, -8, 3), (0, 0, 2), 260, '#8fb8ff', 4)
    lampe((0, 3.4, 6.6), (0, 6, 2.5), 260, '#ffcf90', 3)


# ---------- les étages ----------
def hall():
    salle(RO, CR, NO, NO)
    o = mat(OR, 'or')
    for x, h, c in ((-3.1, 1.3, CIEL), (0, 2.1, ROSE), (3.1, 2.9, BEURRE)):
        y = .5 if x == 0 else -.4
        tour((x, y, 0), [(0, 0), (.95, 0), (.95, .2), (.72, .32), (.66, h - .35), (.9, h - .15), (.9, h), (0, h)], mat(c), 48)
        anneau((x, y, .22), .93, .04, o)
        anneau((x, y, h - .02), .9, .045, o)
    # Nul : le canard ; Lambda : la lettre ; Génie : l'ampoule
    j = mat(JA)
    boule((-3.1, -.4, 1.75), .62, j, (1.1, .85, .75))
    boule((-3.42, -.5, 2.45), .42, j)
    boule((-3.85, -.62, 2.38), .17, mat(RO), (1.4, 1, .5))
    boule((-3.6, -.87, 2.58), .065, mat(NO))
    boule((-2.5, -.4, 2.05), .25, j, (1.2, .6, 1))
    texte('λ', (0, .3, 3.2), 2.7, mat(JA), .2)
    tour((3.1, -.4, 2.9), [(0, 0), (.3, .02), (.36, .12), (.34, .5), (.38, .55)], o, 40)
    tour((3.1, -.4, 3.4), [(.3, 0), (.38, .3), (.66, .75), (.72, 1.1), (.6, 1.5), (.3, 1.75), (0, 1.82)], mat('#ffe9b0', 'lueur', 3.2), 48)
    for i in range(8):
        a = 2 * PI * i / 8
        tube([(3.1 + math.cos(a) * q, -.4, 4.45 + math.sin(a) * q) for q in (1.0, 1.3)], .04, o)


def quiz():
    salle(BL, NO, BL, NO)
    random.seed(4)
    C = [RO, JA, VE, CR, ROSE, CIEL, BEURRE, BL]
    for i in range(15):
        a = -.17 * PI + 1.34 * PI * (i + 1) / 15
        if not .02 * PI < a < .98 * PI:
            continue
        for et in range(6):
            z = 1.72 + et * .78
            w = 6.55
            b = boite((math.cos(a) * w, math.sin(a) * w, z), (1.16, .5, .07), mat('#6b3a1c'), (0, 0, a + PI / 2))
            t = -.5
            while t < .46:
                e, h = random.uniform(.05, .12), random.uniform(.42, .64)
                x, y = math.cos(a) * w - math.sin(a) * t, math.sin(a) * w + math.cos(a) * t
                boite((x, y, z + .03 + h / 2), (e, .34, h), mat(random.choice(C), 'mat'), (0, random.choice([0, 0, 0, .12]), a + PI / 2), .012)
                t += e + .012
    o = mat(OR, 'or')
    q = texte('?', (0, 0, 2.85), 4.6, mat(JA), .34)
    TOURNE.append((q, 2, -.35))
    anneau((0, 0, 2.9), 2.35, .06, o, (PI / 2 - .3, .25, 0))
    # l'échelle et des piles de livres
    for s in (-.28, .28):
        tube([(3.9 + s, 3.6, 0), (4.35 + s, 5.3, 5.4)], .05, o)
    for k in range(10):
        u = (k + .5) / 10
        tube([(3.62 + .45 * u, 3.6 + 1.7 * u, 5.4 * u), (4.18 + .45 * u, 3.6 + 1.7 * u, 5.4 * u)], .035, o)
    for x, y in ((-3.6, -.6), (3.5, -1.2), (-4.3, 1.4)):
        z = 0
        for k in range(random.randint(4, 7)):
            h = random.uniform(.14, .24)
            boite((x, y, z + h / 2), (1.05, .74, h), mat(C[(k * 3 + int(x)) % 7], 'mat'), (0, 0, random.uniform(-.5, .5)), .03)
            z += h


def genre():
    salle(VE, BEURRE, VE, NO)
    o = mat(OR, 'or')
    C = [RO, JA, BL, ROSE, CR, CIEL, RO, BEURRE, BL]
    for i in range(9):
        a = PI * (.03 + .94 * (i + .5) / 9)
        x, y, r = math.cos(a) * 6.5, math.sin(a) * 6.5, (0, 0, a + PI / 2)
        n = (math.cos(a), math.sin(a))
        boite((x, y, 2.0), (1.55, .16, 3.9), mat(NO), r)
        boite((x - n[0] * .1, y - n[1] * .1, 1.85), (1.25, .14, 3.5), mat(C[i]), r)
        for z in (1.0, 2.7):
            boite((x - n[0] * .18, y - n[1] * .18, z), (.85, .06, 1.1 if z > 2 else .9), mat(C[i]), r, .05)
        boule((x - n[0] * .27 - n[1] * .45, y - n[1] * .27 + n[0] * .45, 1.8), .09, o)
        disque((x - n[0] * .2, y - n[1] * .2, 4.45), .34, .1, mat(C[i], 'lueur', 1.5), (PI / 2, 0, a + PI / 2))
    # la mappemonde de tous les sujets, ses anneaux, ses satellites
    g = boule((0, 0, 2.75), 1.45, mat(BL))
    random.seed(9)
    for k in range(17):
        a, b, s = random.uniform(0, 6.28), random.uniform(-1, 1), random.uniform(.25, .62)
        q = Vector((math.cos(a) * math.cos(b), math.sin(a) * math.cos(b), math.sin(b)))
        t = boule((q * 1.4), s, mat([VE, JA, RO, CR][k % 4]), (1, 1, .16))
        t.rotation_euler = q.to_track_quat('Z', 'Y').to_euler()
        t.parent = g
    TOURNE.append((g, 2, .9))
    anneau((0, 0, 2.75), 1.78, .055, o, (PI / 2, .4, 0))
    tour((0, 0, .48), [(.7, 0), (.5, .1), (.14, .3), (.14, .8)], o, 32)
    pivot = bpy.data.objects.new('p', None)
    bpy.context.collection.objects.link(pivot)
    pivot.location, pivot.rotation_euler = (0, 0, 2.75), (.32, .12, 0)
    anneau((0, 0, 0), 2.7, .025, o).parent = pivot
    f = [lambda p: boule(p, .3, mat(RO)), lambda p: boite(p, (.42, .42, .42), mat(JA), (.5, .4, 0)), lambda p: tour(p, [(0, .45), (.38, -.25), (0, -.25)], mat(CR), 4), lambda p: anneau(p, .26, .1, mat(ROSE), (1, .3, 0)), lambda p: tour(p, [(0, .4), (.3, 0), (0, -.4)], mat(CIEL), 6)]
    for i, h in enumerate(f):
        a = 2 * PI * i / 5 + .5
        h((math.cos(a) * 2.7, math.sin(a) * 2.7, 0)).parent = pivot
    TOURNE.append((pivot, 2, -1.1))


def vinyle(p, r, c, rot):
    o = tour(p, [(0, .06), (r * .3, .06), (r * .31, .05)] + [(r * (.31 + .69 * k / 22), .05 + .012 * (k % 2)) for k in range(1, 22)] + [(r, .04), (r, 0)], mat(NO), 72, rot)
    e = disque((0, 0, .03), r * .33, .05, mat(c), b=.01)
    e.parent = o
    boule((0, 0, .08), r * .04, mat(OR, 'or')).parent = o
    return o


def blind():
    salle(JA, NO, CR, RO)
    o = mat(OR, 'or')
    C = [RO, BL, VE, ROSE, CR, CIEL]
    n = 0
    for rg, (z, r) in enumerate(((2.65, .72), (4.35, .62))):
        for i in range(9):
            a = PI * (.05 + .9 * (i + (.5 if rg else .25)) / 9)
            v = vinyle((math.cos(a) * 6.75, math.sin(a) * 6.75, z), r, C[n % 6], (PI / 2, 0, a - PI / 2))
            n += 1
    # le gramophone
    boite((0, 0, 1.0), (2.3, 2.0, .95), mat(RO), biseau=.1)
    for z in (.58, 1.42):
        boite((0, 0, z), (2.42, 2.12, .1), o, biseau=.03)
    for x in (-.6, 0, .6):
        boite((x, -1.01, 1.0), (.42, .05, .55), o, biseau=.02)
    d = vinyle((0, -.05, 1.5), .95, JA, (0, 0, 0))
    boite((.55, 0, .1), (.3, .08, .02), mat(CR)).parent = d
    TOURNE.append((d, 2, -7))
    # le pavillon : une corolle le long d'une courbe
    pts, ray = [], []
    for k in range(40):
        u = k / 39
        a = u * 1.95
        pts.append((.75 - 1.15 * math.sin(a * .8) * u * 1.05, .75 - 1.9 * u * u, 1.5 + 3.1 * math.sin(min(PI / 2, a * .85)) - .25 * u * u))
        ray.append(.08 + .1 * u + 1.45 * u ** 5)
    dirs = [(Vector(pts[min(k + 1, 39)]) - Vector(pts[max(k - 1, 0)])).normalized() for k in range(40)]
    v, f, N = [], [], 64
    for q, r, t in zip(pts, ray, dirs):
        m = t.to_track_quat('Z', 'Y')
        for i in range(N):
            b = 2 * PI * i / N
            rr = r * (1 + (.05 if r > .3 else 0) * abs(math.cos(b * 4)))
            v.append(Vector(q) + m @ Vector((rr * math.cos(b), rr * math.sin(b), 0)))
    for k in range(39):
        f += [(k * N + i, k * N + (i + 1) % N, (k + 1) * N + (i + 1) % N, (k + 1) * N + i) for i in range(N)]
    me = bpy.data.meshes.new('cor')
    me.from_pydata(v, [], f)
    h = bpy.data.objects.new('cor', me)
    bpy.context.collection.objects.link(h)
    pose(h, o)
    s = h.modifiers.new('s', 'SOLIDIFY')
    s.thickness = .04
    # des notes qui flottent
    for k, (x, y, z) in enumerate(((-2.6, -.5, 3.4), (2.5, .2, 4.1), (-3.6, .8, 4.6), (3.6, -.8, 2.6))):
        c = mat([BL, RO, VE, NO][k])
        b = boule((x, y, z), .26, c, (1.25, .6, .9))
        tube([(x + .28, y, z), (x + .28, y, z + 1.0), (x + .62, y, z + .75)], .05, c)


def rapide():
    salle(NO, JA, NO, RO)
    o = mat(OR, 'or')
    L = [(-4.1, 4.2, 4.6, 1.5, 16, JA), (-2.1, 5.3, 5.5, 1.0, 11, RO), (3.9, 4.5, 4.3, 1.75, 18, RO), (1.7, 5.6, 5.7, .95, 10, CR), (-5.3, 2.7, 2.5, 1.15, 12, CR), (5.4, 2.5, 2.2, 1.1, 12, JA), (-2.9, 5.0, 2.7, .95, 10, BL), (2.6, 5.3, 2.4, 1.05, 11, CIEL)]
    for k, (x, y, z, r, n, c) in enumerate(L):
        engrenage((x, y, z), r, n, mat(c) if k % 3 else o, .26, (PI / 2, 0, math.atan2(y, x) - PI / 2), (1 if k % 2 else -1) * 3 / r)
    # le grand chronomètre
    z = 2.95
    tour((0, .2, z), [(0, 0), (1.95, 0), (2.1, .1), (2.1, .5), (1.95, .62), (1.8, .62), (1.76, .5)], o, 96, (PI / 2, 0, 0))
    disque((0, -.27, z), 1.78, .04, mat(CR), (PI / 2, 0, 0), .01)
    for k in range(60):
        a = 2 * PI * k / 60
        g = k % 5 == 0
        r = 1.55
        boite((math.sin(a) * r, -.34, z + math.cos(a) * r), (.09 if g else .03, .04, .3 if g else .13), mat(RO if k < 15 and g else NO), (0, a, 0), .008)
    tour((0, .02, z), [(0, 0), (1.3, 0)], mat(RO), 24, (PI / 2, 0, 0), .5 * PI, 0).location.y = -.325
    ai = bpy.data.objects.new('p', None)
    bpy.context.collection.objects.link(ai)
    ai.location = (0, -.42, z)
    boite((0, 0, .55), (.13, .06, 1.75), mat(NO)).parent = ai
    disque((0, .05, 0), .2, .12, mat(RO), (PI / 2, 0, 0)).parent = ai
    TOURNE.append((ai, 1, 9))
    tour((0, 0, z + 2.05), [(.22, 0), (.22, .3), (.42, .34), (.42, .7), (.36, .76), (0, .76)], o, 40)
    for s in (-1, 1):
        tour((s * 1.45, 0, z + 1.55), [(.14, 0), (.14, .25), (.26, .28), (.26, .5), (0, .54)], mat(RO), 32, (0, s * PI / 4, 0))
    tour((0, 0, .48), [(1.1, 0), (.9, .12), (.5, .3), (.45, .5)], o, 48)


def mise():
    salle('#24406b', NO, OR, NO)
    o, n = mat(OR, 'or'), mat('#8f98a8', 'or')
    # la porte du coffre, grande ouverte sur l'or
    anneau((0, 5.6, 3.2), 2.55, .3, n, (PI / 2, 0, 0))
    disque((0, 6.5, 3.2), 2.4, .1, mat('#ffcf6a', 'lueur', 2.5), (PI / 2, 0, 0))
    pv = bpy.data.objects.new('p', None)
    bpy.context.collection.objects.link(pv)
    pv.location = (2.75, 5.2, 3.2)
    pv.rotation_euler = (0, 0, 1.15)
    P = [tour((-2.4, 0, 0), [(0, .5), (1.9, .5), (2.0, .4), (2.35, .4), (2.42, .3), (2.42, 0), (0, 0)], n, 72, (PI / 2, 0, 0)), anneau((-2.4, -.75, 0), .85, .09, o, (PI / 2, 0, 0))]
    for k in range(5):
        a = 2 * PI * k / 5
        P.append(tube([(-2.4, -.75, 0), (-2.4 + math.cos(a) * 1.15, -.75, math.sin(a) * 1.15)], .07, o))
    for k in range(12):
        a = 2 * PI * k / 12
        P.append(boule((-2.4 + math.cos(a) * 2.15, -.42, math.sin(a) * 2.15), .1, o))
    for x in P:
        x.parent = pv
    # la balance : un sac d'or contre un jeton
    tour((0, 0, .48), [(.9, 0), (.8, .12), (.25, .3), (.12, .6), (.12, 3.4), (.2, 3.5), (0, 3.8)], o, 40)
    fl = bpy.data.objects.new('p', None)
    bpy.context.collection.objects.link(fl)
    fl.location, fl.rotation_euler = (0, 0, 3.75), (0, .16, 0)
    tube([(-2, 0, 0), (0, 0, .15), (2, 0, 0)], .09, o).parent = fl
    for s in (-1, 1):
        x, z = s * 1.97, 3.75 - s * .32
        for q in (-.7, .7):
            tube([(x, 0, z), (x + q, 0, z - 1.6)], .018, o)
        tour((x, 0, z - 1.75), [(0, 0), (.5, .03), (.85, .18), (.82, .2), (.5, .07), (0, .05)], o, 48)
        if s > 0:
            for i in range(9):
                for k in range(3 if i < 5 else 2):
                    a = i * 2.4
                    disque((x + math.cos(a) * .12 * i * .5, math.sin(a) * .12 * i * .5, z - 1.68 + k * .1), .22, .09, mat(JA), b=.02)
        else:
            for k, c in enumerate((RO, CR, BL)):
                disque((x, 0, z - 1.68 + k * .14), .42, .13, mat(c), b=.03)
    random.seed(3)
    for i in range(34):
        a, r = random.uniform(-.1, PI + .1), random.uniform(3.1, 5.7)
        x, y = math.cos(a) * r, math.sin(a) * r * .9 - (1.2 if i % 3 == 0 else 0)
        c = [o, o, mat(RO), mat(JA), mat(VE)][i % 5]
        for k in range(random.randint(3, 15)):
            disque((x + random.uniform(-.03, .03), y + random.uniform(-.03, .03), k * .13), .34, .12, c, b=.025)


def etoiles(n, g, D=60):
    random.seed(g)
    for i in range(n):
        a, b = random.uniform(.05, .95) * PI, random.uniform(-.12, .95)
        r = random.choice([.05, .05, .08, .13])
        boule((math.cos(a) * math.cos(b) * D, math.sin(a) * math.cos(b) * D, math.sin(b) * D), r, mat('#fff1d0', 'lueur', 6))


def seul():
    ciel('#0d1c38', .55)
    o = mat(OR, 'or')
    etoiles(230, 2)
    # l'éclipse : Minuit passe devant Midi
    c = Vector((0, 40, 12.5))
    disque(c, 11.6, .1, mat(JA, 'lueur', 3.4), (PI / 2, 0, 0))
    for k in range(28):
        a = 2 * PI * k / 28
        L = 4.2 if k % 2 else 2.4
        q = tour(c + Vector((math.cos(a) * 11.9, .3, math.sin(a) * 11.9)), [(0, L), (.75, 0)], mat(RO if k % 2 else JA, 'lueur', 2.2), 3)
        q.rotation_euler = (0, PI / 2 - a, 0)
    disque(c + Vector((0, -1, 0)), 10.7, .1, mat('#0b1020', 'velours'), (PI / 2, 0, 0))
    # le toit de la tour
    for i in range(24):
        a = 2 * PI * i / 24
        tour((0, 0, 0), [(0, 0), (7, 0)], mat(RO if i % 2 else NO), 4, a=2 * PI / 24, deb=a)
        x, y = math.cos(a + .13) * 6.8, math.sin(a + .13) * 6.8
        if y > -3:
            tour((x, y, 0), [(.16, 0), (.16, .1), (.07, .2), (.12, .6), (.07, 1), (.15, 1.1)], o, 16)
    A, D = 1.3 * PI, -.15 * PI
    tour((0, 0, 1.15), [(6.68, -.05), (6.62, .02), (6.7, .1), (6.95, .1), (6.95, -.05)], o, 90, a=A, deb=D)
    for r in (2.9, 5.2):
        anneau((0, 0, 0), r, .05, o)
    for i, (r, h) in enumerate(((3, .25), (2.45, .5), (1.9, .75), (1.4, 1))):
        disque((0, 0, 0), r, h, mat([NO, RO, NO, CR][i]))
        anneau((0, 0, h), r - .05, .035, o)
        anneau((0, 0, h - .12), r + .01, .02, mat('#ffd890', 'lueur', 8))
    # le trône
    v = mat(RO, 'velours')
    boite((0, .1, 1.75), (1.25, 1.1, .3), v, biseau=.12)
    boite((0, .1, 1.5), (1.4, 1.2, .22), o, biseau=.05)
    boite((0, .66, 2.75), (1.2, .22, 2.0), v, biseau=.1)
    boite((0, .76, 2.75), (1.42, .16, 2.3), o, biseau=.07)
    for s in (-1, 1):
        boite((s * .68, .08, 2.2), (.18, 1.1, .16), o, biseau=.05)
        for y in (-.42, .6):
            tour((s * .62, y, 1), [(.05, 0), (.1, .2), (.07, .5)], o, 20)
        boule((s * .68, .78, 3.98), .15, o)
    for k in range(5):
        q = tour((-.5 + k * .25, .76, 3.88), [(0, .55 if k == 2 else .38), (.12, 0)], o, 12)
        boule((-.5 + k * .25, .76, 3.88 + (.58 if k == 2 else .41)), .07, mat(RO))
    # les projecteurs, braqués sur le trône
    for i, a in enumerate((-.08, .2, .8, 1.08)):
        x, y = math.cos(a * PI) * 5.8, math.sin(a * PI) * 5.8
        tube([(x, y, 0), (x, y, 2.4)], .06, o)
        d = Vector((0, 0, 2.3)) - Vector((x, y, 2.5))
        r = d.to_track_quat('Z', 'Y').to_euler()
        tour((x, y, 2.5), [(0, -.45), (.3, -.4), (.34, .3), (.42, .42)], mat(NO), 32, r)
        disque(Vector((x, y, 2.5)) + d.normalized() * .32, .33, .04, mat('#fff0c8', 'lueur', 14), r, .01)
        lampe(Vector((x, y, 2.5)) + d.normalized() * .6, (0, 0, 2.2), 320, '#ffe0a8', genre='SPOT', cone=.55)
    lampe((0, 14, 9), (0, 0, 1), 1500, '#ffb45a', 6)
    lampe((-7, -9, 6), (0, 0, 2), 380, '#8fb8ff', 4)
    lampe((5, -10, 4), (0, 0, 1.5), 300, '#ffd2a0', 4)


def facade():
    ciel('#12305c', .8)
    etoiles(260, 5, 70)
    o = mat(OR, 'or')
    C = [RO, BL, VE, JA, '#34333f', '#24406b']
    z = 0
    tour((0, 0, -3), [(5.4, 0), (5.4, 2.6), (4.6, 3)], mat(NO), 72)
    for k, c in enumerate(C):
        r = 4.1 - k * .22
        tour((0, 0, z), [(r, 0), (r, 3.3)], mat(c), 72)
        tour((0, 0, z + 3.3), [(r, -.1), (r + .4, 0), (r + .4, .22), (r - .1, .32)], o, 72)
        for i in range(12):
            a = 2 * PI * i / 12 + (k % 2) * PI / 12
            x, y = math.cos(a) * r, math.sin(a) * r
            if y > .8:
                continue
            q = (0, 0, a + PI / 2)
            boite((x, y, z + 1.6), (.95, .18, 2.0), o, q)
            boite((x * 1.012, y * 1.012, z + 1.6), (.74, .16, 1.78), mat(['#ffdf9a', '#ffd07a', '#ffe9bd'][(i + k) % 3], 'lueur', [3.2, 1.6, 4][(i * 5 + k) % 3]), q)
            boite((x * 1.03, y * 1.03, z + 1.6), (.05, .1, 1.8), o, q)
        z += 3.62
    tour((0, 0, z), [(3.2, 0), (3.2, .9), (2.9, 1.0)], o, 72)
    # l'éclipse au sommet, et Midi et Minuit de chaque côté
    disque((0, 16, z + 5), 7.6, .1, mat(JA, 'lueur', 2.6), (PI / 2, 0, 0))
    disque((2.6, 15, z + 6), 6.6, .1, mat(CIEL, 'lueur', .9), (PI / 2, 0, 0))
    tube([(0, 0, z), (0, 0, z + 4)], .07, o)
    boite((.75, 0, z + 3.4), (1.5, .04, .9), mat(RO))
    random.seed(8)
    for i in range(26):
        s = 1 if i % 2 else -1
        x, y, zz = s * random.uniform(5.5, 17), random.uniform(-2, 14), random.uniform(-4, 5) + (0 if i < 16 else 9)
        for k in range(4):
            boule((x + k * 1.3 - 2, y, zz + (k % 2) * .5), random.uniform(1, 1.7), mat([ROSE, CR, CIEL][i % 3], 'velours'), (1.25, .5, .62))
    lampe((-14, -18, 16), (0, 0, 10), 5200, '#ffcf98', 6)
    lampe((15, -14, 4), (0, 0, 9), 2600, '#86aeff', 6)


def portes(L=16, H=9):
    """les deux battants de l'ascenseur, vus de face : le soleil et la lune se rejoignent au milieu"""
    ciel('#30323c', .6)
    o = mat(OR, 'or')
    for s in (-1, 1):
        boite((s * (L / 4), .1, 0), (L / 2 - .02, .2, H + .2), mat(RO if s < 0 else BL), biseau=.02)
        for r in range(13):
            a = -PI / 2 + PI * (r + .5) / 13
            p, q = Vector((s * math.cos(a) * 2.35, -.02, math.sin(a) * 2.35)), Vector((s * math.cos(a) * 11, -.02, math.sin(a) * 11))
            m = min(1, (L / 2 - .5) / abs(q.x), (H / 2 - .5) / max(.01, abs(q.z)))
            q = Vector((q.x * m, q.y, q.z * m))
            if (q - p).length > .4:
                tube([p, q], .045, o)
                boule(q, .1, o)
        for d, e in ((.28, .05), (.42, .025)):
            x0, x1, z = s * d * .35, s * (L / 2 - d), H / 2 - d
            tube([(x0, 0, -z), (x1, 0, -z), (x1, 0, z), (x0, 0, z)], e, o, True)
        # le médaillon, moitié soleil, moitié lune
        c = tour((0, -.02, 0), [(0, .32), (1.4, .26), (1.85, .1), (1.9, 0)], mat(JA if s < 0 else CIEL), 48, (PI / 2, 0, 0), PI, PI / 2 if s < 0 else -PI / 2)
        tour((0, -.02, 0), [(1.92, 0), (1.98, .16), (2.12, .16), (2.18, 0)], o, 48, (PI / 2, 0, 0), PI, PI / 2 if s < 0 else -PI / 2)
        boule((s * .72, -.3, .42), .17, mat(NO), (1, .4, 1) if s < 0 else (1.3, .4, .45))
        tube([(s * (.02 + 1.0 * u), -.33 + .1 * u, -.72 + (.35 if s < 0 else .12) * u * u) for u in [k / 12 for k in range(13)]], .055, mat(NO))
    lampe((-5, -9, 6), (-1, 0, 0), 900, '#ffd9a8', 5)
    lampe((6, -8, -2), (2, 0, 0), 420, '#a8c4ff', 5)
    lampe((0, -7, 0), (0, 0, 0), 180, '#fff0d8', 3)


# ---------- prises de vue ----------
#        la scène, puis d'où l'on vient et où l'on s'arrête (position, cible, focale), en large et en hauteur
VUES = {'hall': (hall, (0, -15, 3.6), (0, -9.2, 3.0), (0, 0, 2.7), 24, (0, -14.6, 3.4), 23),
        'quiz': (quiz, (-1.5, -15, 4.4), (0, -9, 3.0), (0, 0, 2.95), 24, (0, -8.6, 3.0), 24),
        'genre': (genre, (1.8, -15, 4.6), (0, -9, 3.1), (0, 0, 2.95), 24, (0, -8.8, 3.1), 23),
        'blind': (blind, (-2.4, -14.5, 2.4), (0, -9, 2.8), (0, 0, 3.0), 24, (0, -8.6, 2.9), 24),
        'rapide': (rapide, (0, -15, 6), (0, -9, 3.1), (0, 0, 3.05), 24, (0, -8.6, 3.1), 24),
        'mise': (mise, (2.2, -15, 3), (0, -9, 3.1), (0, 0, 2.95), 24, (0, -8.8, 3.1), 23),
        'seul': (seul, (0, -17, 1.6), (0, -9.4, 2.5), (0, 0, 3.6), 24, (0, -9, 2.6), 22),
        'facade': (facade, (0, -34, 2), (0, -40, 8), (0, 0, 14.6), 29, (0, -42, 7), 27)}


def preparer(l, h, ech):
    s = bpy.context.scene
    s.render.engine = 'CYCLES'
    s.cycles.samples = ech
    s.cycles.use_adaptive_sampling, s.cycles.adaptive_threshold = True, .05
    s.cycles.use_denoising, s.cycles.denoiser = True, 'OPENIMAGEDENOISE'
    s.cycles.max_bounces, s.cycles.diffuse_bounces, s.cycles.glossy_bounces = 5, 2, 3
    s.cycles.sample_clamp_indirect = 4
    s.cycles.caustics_reflective = s.cycles.caustics_refractive = False
    s.render.use_persistent_data = True
    s.render.resolution_x, s.render.resolution_y = l, h
    s.view_settings.view_transform = 'AgX'
    s.view_settings.look = 'AgX - Punchy'
    s.view_settings.exposure = .65


def neuve():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    MAT.clear()
    TOURNE.clear()
    s = bpy.context.scene
    s.world = bpy.data.worlds.new('w')
    ciel('#141a2c', .35)
    c = bpy.data.objects.new('cam', bpy.data.cameras.new('cam'))
    s.collection.objects.link(c)
    s.camera = c
    return s, c


def cadre(c, p, vers, f):
    c.location = p
    c.rotation_euler = (Vector(vers) - Vector(p)).to_track_quat('-Z', 'Y').to_euler()
    c.data.lens = f


def rendre(f):
    bpy.context.scene.render.filepath = f
    bpy.context.scene.render.image_settings.file_format = 'PNG'
    bpy.ops.render.render(write_still=True)


def webp(png, sortie, q=82):
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', png, '-c:v', 'libwebp', '-quality', str(q), sortie], check=True)


if __name__ == '__main__':
    os.makedirs(SORTIE, exist_ok=True)
    quoi, noms = sys.argv[1], [x for x in sys.argv[2:] if x in VUES] or list(VUES)
    tmp = tempfile.mkdtemp()
    if quoi == 'portes':
        for suf, L, H in (('', 16, 9), ('-h', 9, 16)):
            s, c = neuve()
            portes(L, H)
            k = 3 if BROUILLON else 1
            preparer(L * 100 // k if not suf else 810 // k, H * 100 // k if not suf else 1440 // k, 16 if BROUILLON else 96)
            c.data.type, c.data.ortho_scale = 'ORTHO', 16
            cadre(c, (0, -20, 0), (0, 0, 0), 50)
            rendre(tmp + '/p.png')
            webp(tmp + '/p.png', f'{SORTIE}/portes{suf}.webp', 86)
    for n in noms if quoi != 'portes' else []:
        fn, de, a, vers, f, ah, fh = VUES[n]
        s, c = neuve()
        fn()
        if quoi == 'images':
            for suf, l, h, p, foc in (('', 1600, 900, a, f), ('-h', 810, 1440, ah, fh)):
                k = 4 if BROUILLON else 1
                preparer(l // k, h // k, 16 if BROUILLON else 80)
                cadre(c, p, vers, foc)
                c.data.sensor_fit = 'HORIZONTAL' if not suf else 'VERTICAL'
                rendre(f'{tmp}/i.png')
                webp(f'{tmp}/i.png', f'{SORTIE}/{n}{suf}.webp')
        else:
            preparer(854, 480, 9)
            N = 44
            base = [(o, ax, v, o.rotation_euler[ax]) for o, ax, v in TOURNE]
            for i in range(N):
                u = i / (N - 1)
                e = 1 - (1 - u) ** 3
                for o, ax, v, r0 in base:
                    o.rotation_euler[ax] = r0 - v * (1 - e) * 1.2
                cadre(c, Vector(de).lerp(Vector(a), e), vers, f)
                c.data.sensor_fit = 'HORIZONTAL'
                rendre(f'{tmp}/{i:03d}.png')
            subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', '22', '-i', tmp + '/%03d.png', '-c:v', 'libx264', '-preset', 'veryslow', '-crf', '24', '-pix_fmt', 'yuv420p', '-profile:v', 'main', '-movflags', '+faststart', '-an', f'{SORTIE}/{n}.mp4'], check=True)
        print(n, 'fait', flush=True)
