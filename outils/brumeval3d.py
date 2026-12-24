"""Fabrique les images et les courtes scènes 3D du loup-garou (brumeval/), avec Blender.

Tout est modelé ici, en formes simples : un théâtre de figurines en bois peint, dans les encres de l'affiche.
Il faut : Python 3.13, pip install bpy pillow, et ffmpeg.
Usage : python3 outils/brumeval3d.py roles [nom…]      les cartes des rôles
        python3 outils/brumeval3d.py objets            les petites pièces détourées (potions, tombe)
        python3 outils/brumeval3d.py lieu [jour nuit soir]
        python3 outils/brumeval3d.py films [soir aube intro]
Ajouter « brouillon » pour un rendu rapide.
"""
import bpy, math, os, random, subprocess, sys, tempfile
from mathutils import Vector

ICI = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SORTIE = os.path.join(ICI, 'brumeval')
BROUILLON = 'brouillon' in sys.argv
CR, RO, BL, JA, NO, VE, ROSE, CIEL, BEURRE, MENTHE = '#f2e6cd', '#e4472b', '#1d4e89', '#f3b32a', '#1c1b22', '#1f7a5c', '#f2b49c', '#b5d6dc', '#f6d27e', '#bcd9c0'
PEAU, BOIS = '#eab48c', '#a9713f'


def lin(h, k=1.):
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return tuple((x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4) * k for x in c) + (1,)


# ---------- matières ----------
MAT, BRUME = {}, {}
USURE = {'k': 0}  # les cartes ont une peinture passée, tachée et craquelée ; le village reste net


def user(n, l, s, c, k):
    """la peinture d'un vieux jouet : des taches sombres dans les creux et de fines craquelures"""
    # dans un film, la peinture suit la figurine qui bouge
    pos = n.new('ShaderNodeTexCoord' if BRUME else 'ShaderNodeNewGeometry')
    tache, bord, fente, ou = n.new('ShaderNodeTexNoise'), n.new('ShaderNodeMapRange'), n.new('ShaderNodeTexVoronoi'), n.new('ShaderNodeMapRange')
    tache.inputs['Scale'].default_value, tache.inputs['Detail'].default_value = 3.2, 7
    bord.inputs['From Min'].default_value, bord.inputs['From Max'].default_value, bord.inputs['To Min'].default_value = .36, .6, 1 - .62 * k
    fente.feature = 'DISTANCE_TO_EDGE'
    fente.inputs['Scale'].default_value = 5.5
    ou.inputs['From Max'].default_value, ou.inputs['To Min'].default_value = .012, 1 - .55 * k
    for x in (tache, fente):
        l.new(pos.outputs['Object' if BRUME else 'Position'], x.inputs['Vector'])
    l.new(tache.outputs[0], bord.inputs['Value'])
    l.new(fente.outputs['Distance'], ou.inputs['Value'])
    m1, m2 = n.new('ShaderNodeMath'), n.new('ShaderNodeVectorMath')
    m1.operation, m2.operation = 'MULTIPLY', 'SCALE'
    l.new(bord.outputs[0], m1.inputs[0])
    l.new(ou.outputs[0], m1.inputs[1])
    m2.inputs[0].default_value = c[:3]
    l.new(m1.outputs[0], m2.inputs['Scale'])
    l.new(m2.outputs[0], s.inputs['Base Color'])


def matiere(coul, lisse=.5, brille=0., verre=False, lueur=None):
    """bois peint : une couleur franche, un grain léger ; au loin, la brume la recouvre"""
    cle = (coul, lisse, brille, verre)
    if cle in MAT:
        return MAT[cle]
    m = bpy.data.materials.new(coul)
    m.use_nodes = True
    n, l = m.node_tree.nodes, m.node_tree.links
    n.clear()
    sortie = n.new('ShaderNodeOutputMaterial')
    if brille:
        s = n.new('ShaderNodeEmission')
        s.inputs[0].default_value = lin(coul)
        s.inputs[1].default_value = brille
        m['brille'] = brille
    else:
        s = n.new('ShaderNodeBsdfPrincipled')
        s.inputs['Base Color'].default_value = lin(coul)
        s.inputs['Roughness'].default_value = lisse
        if verre:
            s.inputs['Transmission Weight'].default_value = .85
            s.inputs['IOR'].default_value = 1.3
            s.inputs['Roughness'].default_value = .08
            s.inputs['Emission Color'].default_value = lin(coul)
            s.inputs['Emission Strength'].default_value = .5
        else:
            b, t = n.new('ShaderNodeBump'), n.new('ShaderNodeTexNoise')
            t.inputs['Scale'].default_value = 22
            t.inputs['Detail'].default_value = 5
            b.inputs['Strength'].default_value = .1
            l.new(t.outputs[0], b.inputs['Height'])
            l.new(b.outputs[0], s.inputs['Normal'])
            if USURE['k']:
                user(n, l, s, lin(coul), USURE['k'])
    if BRUME:
        cam, r, mix, e = n.new('ShaderNodeCameraData'), n.new('ShaderNodeMapRange'), n.new('ShaderNodeMixShader'), n.new('ShaderNodeEmission')
        r.inputs['From Min'].default_value, r.inputs['From Max'].default_value = BRUME['de'], BRUME['a']
        r.inputs['To Max'].default_value = BRUME['max']
        r.name = 'epaisseur'
        e.name = 'brume'
        l.new(cam.outputs['View Distance'], r.inputs['Value'])
        l.new(r.outputs[0], mix.inputs[0])
        l.new(s.outputs[0], mix.inputs[1])
        l.new(e.outputs[0], mix.inputs[2])
        l.new(mix.outputs[0], sortie.inputs[0])
    else:
        l.new(s.outputs[0], sortie.inputs[0])
    s.name = 'peinture'
    MAT[cle] = m
    return m


# ---------- formes ----------
def fini(o, coul, doux=True, **k):
    o.data.materials.append(coul if not isinstance(coul, str) else matiere(coul, **k))
    if doux:
        for p in o.data.polygons:
            p.use_smooth = True
    return o


def boule(x, y, z, r, coul, e=(1, 1, 1), rot=(0, 0, 0), **k):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=40, ring_count=22, radius=r, location=(x, y, z), rotation=rot)
    o = bpy.context.object
    o.scale = e
    return fini(o, coul, **k)


def tube(a, b, r, coul, r2=None, cotes=28, **k):
    """cylindre ou cône de a vers b"""
    a, b = Vector(a), Vector(b)
    d = b - a
    bpy.ops.mesh.primitive_cone_add(vertices=cotes, radius1=r, radius2=r if r2 is None else r2, depth=d.length, location=(a + b) / 2, rotation=d.to_track_quat('Z', 'Y').to_euler())
    o = bpy.context.object
    biseau(o, min(r, d.length) * .12)
    return fini(o, coul, cotes > 8, **k)


def biseau(o, t, n=2):
    m = o.modifiers.new('b', 'BEVEL')
    m.width, m.segments, m.limit_method = t, n, 'ANGLE'
    return o


def bloc(x, y, z, l, p, h, coul, rot=0, b=.03, **k):
    bpy.ops.mesh.primitive_cube_add(size=1, location=(x, y, z + h / 2), rotation=(0, 0, rot))
    o = bpy.context.object
    o.scale = (l, p, h)
    bpy.ops.object.transform_apply(location=False, rotation=False)
    return fini(biseau(o, b), coul, False, **k)


def forme(sommets, faces, coul, b=.02, doux=False, **k):
    me = bpy.data.meshes.new('f')
    me.from_pydata(sommets, [], faces)
    me.validate()
    o = bpy.data.objects.new('f', me)
    bpy.context.collection.objects.link(o)
    if b:
        biseau(o, b)
    return fini(o, coul, doux, **k)


def tour(profil, coul, x=0, y=0, z=0, n=56, **k):
    """un profil [(rayon, hauteur)] tourné comme au tour à bois"""
    s = [(x + r * math.cos(i / n * math.tau), y + r * math.sin(i / n * math.tau), z + h) for r, h in profil for i in range(n)]
    f = [(j * n + i, j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i) for j in range(len(profil) - 1) for i in range(n)]
    f += [tuple(reversed(range(n))), tuple((len(profil) - 1) * n + i for i in range(n))]
    return forme(s, f, coul, 0, True, **k)


def plaque(points, ep, coul, x=0, y=0, z=0, b=.015, **k):
    """un contour (x, z) découpé dans une planche"""
    n = len(points)
    s = [(x + a, y - ep / 2, z + c) for a, c in points] + [(x + a, y + ep / 2, z + c) for a, c in points]
    f = [tuple(range(n)), tuple(reversed(range(n, 2 * n)))] + [(i, i + n, (i + 1) % n + n, (i + 1) % n) for i in range(n)]
    return forme(s, f, coul, b, **k)


def fil(points, r, coul, **k):
    c = bpy.data.curves.new('c', 'CURVE')
    c.dimensions, c.bevel_depth, c.bevel_resolution, c.use_fill_caps = '3D', r, 5, True
    s = c.splines.new('NURBS')
    s.points.add(len(points) - 1)
    for p, q in zip(s.points, points):
        p.co = (*q, 1)
    s.use_endpoint_u, s.order_u = True, 3
    o = bpy.data.objects.new('c', c)
    bpy.context.collection.objects.link(o)
    c.materials.append(matiere(coul, **k))
    return o


def deplace(avant, x=0, y=0, z=0, e=1., rot=0.):
    """déplace, tourne et agrandit tout ce qui a été ajouté depuis « avant »"""
    v = bpy.data.objects.new('groupe', None)
    bpy.context.collection.objects.link(v)
    for o in list(bpy.data.objects):
        if o not in avant and o is not v and o.parent is None:
            o.parent = v
    v.location, v.scale, v.rotation_euler = (x, y, z), (e, e, e), (0, 0, rot)
    return v


deja = lambda: set(bpy.data.objects)

# ---------- les figurines ---------- le devant regarde vers -Y
CORPS = [(.0, 0), (.5, 0), (.545, .03), (.55, .08), (.535, .2), (.49, .5), (.42, .8), (.33, 1.02), (.24, 1.14), (.17, 1.2), (.0, 1.2)]


def rayon(z):
    for (r, h), (r2, h2) in zip(CORPS[1:], CORPS[2:]):
        if h <= z <= h2:
            return r + (r2 - r) * (z - h) / max(1e-6, h2 - h)
    return .3


def corps(coul, col=None, bas=None, boutons=None):
    tour(CORPS, coul)
    if bas:
        tour([(rayon(z) + .012, z) for z in (.0, .03, .08, .2)] + [(rayon(.24), .24)], bas)
    if col:
        boule(0, 0, 1.1, .3, col, (1, 1, .42))
    for z in (.88, .7, .52) if boutons else ():
        boule(0, -rayon(z) - .005, z, .035, boutons, (1, .5, 1))


ORBITE, LEVRE = '#24130f', '#3a1512'


def regard(s, y=-.345, z=1.5, x=.135, r=.088, lueur='#ffb040'):
    """un œil au fond d'une orbite creusée : du noir, et un seul point de lumière"""
    boule(s * x, y + .012, z, r, ORBITE, (1, .34, 1.12), (0, 0, s * .36), lisse=.95)
    boule(s * x, y - .012, z - .004, r * .52, '#0b0a0d', (1, .55, 1.05), (0, 0, s * .36), lisse=.5)
    boule(s * (x - .012), y - .038, z + .006, .0125, lueur, brille=1.8)


def sourcil(s, coul, y=-.36, z=1.6, r=.024):
    """froncé vers le nez"""
    fil([(s * .05, y - .012, z), (s * .14, y, z + .035), (s * .245, y + .07, z + .03)], r, coul)


def rictus(y=-.36, z=1.33, l=.115, points=True, coul=LEVRE):
    """un sourire mince et trop large, cousu"""
    fil([(-l * 1.25, y + .055, z + .055), (-l * .6, y - .004, z), (0, y - .012, z - .008), (l * .6, y - .004, z), (l * 1.25, y + .055, z + .055)], .0115, coul)
    for i in (-2, -1, 0, 1, 2) if points else ():
        X = i * l * .43
        fil([(X, y - .012 + abs(i) * .006, z + .026 + abs(i) * .003), (X, y - .02 + abs(i) * .006, z), (X, y - .012 + abs(i) * .006, z - .026 + abs(i) * .003)], .0055, NO)


def tete(peau=PEAU, yeux=True, joues=True, bouche=True, nez=True):
    boule(0, 0, 1.47, .37, peau)
    for s in (-1, 1) if yeux else ():
        regard(s)
        if joues:  # les joues creuses
            boule(s * .205, -.292, 1.385, .06, '#8d5a44' if peau == PEAU else NO if peau is None else '#7d8a55', (.75, .24, 1.15), (0, s * .35, s * .62), lisse=.9)
    if nez:
        tube((0, -.355, 1.5), (0, -.405, 1.425), .018, peau, .036)
    if bouche:
        rictus()


def bras(s, main, coul, peau=PEAU):
    """un bras de l'épaule (s = -1 à gauche de l'image, 1 à droite) jusqu'à la main"""
    e = Vector((s * .36, -.03, .97))
    m = Vector(main)
    c = (e + m) / 2 + Vector((s * .12, .02, -.1))
    fil([e, c, m], .085, coul)
    boule(*m, .1, peau)


def oreilles(coul, dedans, h=.4, ecart=.2, larg=.15):
    for s in (-1, 1):
        for c, k, y in ((coul, 1, 0), (dedans, .6, -.05)):
            z = 1.66
            forme([(s * ecart - larg * k, y - .02, z), (s * ecart + larg * k, y - .02, z), (s * ecart, y + .16, z), (s * (ecart + .07), y + .03, z + h * (k if k == 1 else .78))], [(0, 1, 3), (1, 2, 3), (2, 0, 3), (0, 2, 1)], c, .03 if k == 1 else .01)


def loup(poil, museau, oeil=JA, tenue=RO, foulard=JA):
    corps(tenue, boutons=None)
    avant = deja()
    boule(0, 0, 1.47, .39, poil)
    # les joues et le museau
    for s in (-1, 1):
        plaque([(0, .1), (s * .32, .06), (s * .2, -.14), (0, -.3)][::s], .18, poil, s * .2, -.03, 1.42, .05)
        boule(s * .15, -.33, 1.555, .085, ORBITE, (1.35, .4, .8), (0, -s * .5, 0), lisse=.95)
        boule(s * .15, -.352, 1.552, .05, oeil, (1.3, .45, .5), (0, -s * .5, 0), brille=2.6)
        boule(s * .142, -.375, 1.552, .013, '#08070a', (.6, .5, 1.7))
        plaque([(s * .02, -.02), (s * .3, .12), (s * .27, .19), (s * .02, .06)][::s], .1, poil, 0, -.35, 1.57, .02)
    # la gueule ouverte : le fond rouge sombre, et les crocs du haut et du bas
    tube((0, -.25, 1.45), (0, -.62, 1.42), .18, museau, .092)
    boule(0, -.63, 1.465, .068, NO, (1.2, .8, .8), lisse=.12)
    boule(0, -.42, 1.29, .15, '#4a0d0c', (.82, 1.05, .62), lisse=.25)
    machoire = [tube((0, -.24, 1.19), (0, -.53, 1.13), .125, museau, .07), boule(0, -.48, 1.215, .06, RO, (.8, 1.5, .35), lisse=.2)]
    for s in (-1, 1):
        for x, y, h in ((.078, -.6, .135), (.108, -.52, .075), (.125, -.45, .06)):
            tube((s * x, y, 1.365), (s * x * .96, y - .012, 1.365 - h), .021, CR, .001, 10, lisse=.2)
        for x, y, h in ((.052, -.545, .095), (.085, -.47, .06)):
            machoire.append(tube((s * x, y, 1.17), (s * x, y - .008, 1.17 + h), .017, CR, .001, 10, lisse=.2))
        for i in range(3):  # le poil hérissé des joues
            tube((s * (.33 - i * .01), -.04, 1.5 - i * .1), (s * (.5 - i * .02), .0, 1.4 - i * .12), .07, poil, .002, 10)
    oreilles(poil, museau, .46)
    # de quoi articuler la tête et la gueule dans les films
    for o in deja() - avant:
        o['part'] = 'gueule' if o in machoire else 'tete'
    if foulard:
        boule(0, 0, 1.13, .34, foulard, (1, 1, .36))
        plaque([(-.13, 0), (.13, 0), (.02, -.3)], .06, foulard, 0, -.38, 1.1)
    for s in (-1, 1):
        fil([(s * .36, 0, .95), (s * .55, -.12, .75), (s * .38, -.42, .68)], .085, poil)
        for i in (-1, 0, 1):
            tube((s * .38 + i * .055, -.47, .66), (s * .38 + i * .075, -.63, .57), .024, CR, .001, 10, lisse=.2)


def r_loup():
    loup('#3f5f86', CIEL, tenue=RO, foulard=JA)


def r_loupnoir():
    loup('#26242e', '#5b4a70', RO, '#7a3558', RO)
    boule(.72, -.35, .42, .17, RO, (1, 1, 1), verre=True)
    tube((.72, -.35, .54), (.72, -.35, .8), .165, RO, .001, verre=True)


def r_loupblanc():
    loup(CR, ROSE, BL, BL, None)
    tour([(.36, 1.0), (.42, 1.08), (.36, 1.2)], CR)
    for i in range(7):
        a = i / 7 * math.tau
        tube((.3 * math.cos(a), .3 * math.sin(a) + .02, 1.78), (.36 * math.cos(a), .36 * math.sin(a) + .02, 2.02), .07, JA, .004, 10, lisse=.25)
    tour([(.33, 1.72), (.34, 1.74), (.34, 1.83), (.33, 1.85)], JA, 0, .02, lisse=.25)


def r_villageois():
    corps(VE, CR, boutons=JA)
    tete()
    boule(0, .05, 1.55, .375, '#7a4a26', (1.02, 1, .92))
    boule(0, -.02, 1.5, .36, PEAU, (1, 1.02, 1))
    tour([(.0, 1.74), (.58, 1.68), (.6, 1.71), (.33, 1.76), (.3, 1.96), (.2, 2.02), (0, 2.03)], JA, 0, 0)
    tour([(.335, 1.76), (.345, 1.78), (.325, 1.86), (.31, 1.87)], RO)
    bras(-1, (-.62, -.3, .85), VE)
    bras(1, (.42, -.42, .7), VE)
    tube((-.62, -.32, .02), (-.62, -.32, 1.5), .03, BOIS)
    tube((-.8, -.32, 1.5), (-.44, -.32, 1.5), .03, BOIS)
    for i in (-1, 0, 1):
        tube((-.62 + i * .16, -.32, 1.5), (-.62 + i * .16, -.32, 1.85), .025, '#77757f', .008, 12)
    boule(.42, -.52, .82, .13, RO)
    tube((.42, -.52, .93), (.44, -.52, 1.0), .014, BOIS)


def r_voyante():
    corps('#5a3a78', JA)
    tete()
    boule(0, .04, 1.6, .39, BL, (1.02, 1, .74))
    for i, z in enumerate((1.68, 1.78, 1.87)):
        bpy.ops.mesh.primitive_torus_add(major_radius=.33 - i * .08, minor_radius=.095, location=(0, .02, z), rotation=(.18 * (-1) ** i, .14, 0), major_segments=48)
        fini(bpy.context.object, (BL, '#2f6aa8', BL)[i])
    boule(0, -.36, 1.73, .075, RO, (1, .6, 1.3), lisse=.1)
    for s in (-1, 1):
        boule(s * .38, -.02, 1.33, .06, JA, lisse=.2)
        bras(s, (s * .27, -.62, .78), '#5a3a78')
    boule(0, -.72, .93, .235, CIEL, verre=True)
    boule(0, -.72, .93, .09, BEURRE, brille=9)
    tour([(.0, .6), (.17, .6), (.2, .66), (.12, .74), (.0, .74)], JA, 0, -.72)


def fiole(x, y, z, coul, e=1.):
    boule(x, y, z + .15 * e, .15 * e, coul, verre=True)
    tube((x, y, z + .27 * e), (x, y, z + .42 * e), .055 * e, coul, verre=True)
    tube((x, y, z + .41 * e), (x, y, z + .5 * e), .06 * e, BOIS)


def r_sorciere():
    corps(NO, VE)
    tete('#a9bd7c')
    tube((0, -.36, 1.47), (0, -.56, 1.36), .055, '#a9bd7c', .012)
    boule(.05, -.47, 1.44, .018, '#5c6b34')
    for s in (-1, 1):
        fil([(s * .3, .0, 1.68), (s * .43, -.03, 1.35), (s * .38, -.12, .98)], .085, RO)
    boule(0, .06, 1.55, .375, RO, (1, 1, .95))
    tour([(.0, 1.72), (.66, 1.66), (.68, 1.69), (.36, 1.76), (.0, 1.77)], NO)
    tube((0, 0, 1.74), (.03, .02, 2.12), .345, NO, .2)
    tube((.03, .02, 2.09), (.2, .02, 2.36), .2, NO, .1)
    tube((.19, .02, 2.33), (.42, .02, 2.4), .1, NO, .01)
    tour([(.355, 1.755), (.365, 1.77), (.33, 1.86), (.32, 1.87)], VE)
    bras(-1, (-.5, -.45, .82), NO, '#a9bd7c')
    bras(1, (.5, -.45, .82), NO, '#a9bd7c')
    fiole(-.5, -.55, .8, '#38c48c', 1.15)
    fiole(.5, -.55, .8, RO, 1.15)


def r_garde():
    corps(BL, JA)
    tete()
    boule(0, .02, 1.58, .4, '#8f98a8', (1, 1, .86), lisse=.25)
    boule(0, -.12, 1.42, .335, PEAU, (.98, .85, .9))
    for s in (-1, 1):
        regard(s, -.392, 1.475)
    fil([(-.14, -.4, 1.33), (0, -.43, 1.37), (.14, -.4, 1.33)], .035, '#7a4a26')
    for s in (-1, 1):
        sourcil(s, '#4a2c1a', -.4, 1.565, .02)
    tour([(.41, 1.6), (.44, 1.61), (.44, 1.66), (.41, 1.67)], JA, 0, .02, lisse=.25)
    fil([(0, -.36, 1.78), (0, -.1, 2.08), (0, .3, 1.98), (0, .4, 1.6)], .065, RO)
    bras(-1, (-.62, -.3, .86), BL)
    tube((-.62, -.32, .02), (-.62, -.32, 1.95), .032, BOIS)
    tube((-.62, -.32, 1.95), (-.62, -.32, 2.3), .085, '#c9cdd6', .002, 4, lisse=.25)
    P = [(0, -.55), (.2, -.42), (.36, -.12), (.38, .4), (0, .5), (-.38, .4), (-.36, -.12), (-.2, -.42)]
    plaque([(a, c) for a, c in P], .09, JA, .3, -.6, .72, .03)
    plaque([(a * .85, c * .85) for a, c in P], .1, RO, .3, -.64, .72, .02)
    bloc(.3, -.7, .42, .09, .05, .6, CR, b=.01)
    bloc(.3, -.705, .72, .42, .05, .09, CR, b=.01)


def r_chasseur():
    corps('#7a4a26', VE, boutons=JA)
    tete()
    boule(0, .06, 1.53, .372, '#4a2c1a')
    boule(0, -.03, 1.46, .355, PEAU)
    for s in (-1, 1):
        regard(s, -.368, 1.5)
        sourcil(s, '#2c1a10', -.385, 1.585, .028)
        fil([(0, -.38, 1.38), (s * .13, -.38, 1.38), (s * .24, -.33, 1.44)], .045, '#4a2c1a')
    tour([(.0, 1.7), (.52, 1.68), (.54, 1.72), (.36, 1.76), (.31, 2.0), (.18, 2.04), (0, 1.98)], VE)
    tour([(.365, 1.755), (.375, 1.77), (.345, 1.85), (.335, 1.86)], NO)
    plaque([(0, 0), (.08, .2), (.03, .5), (-.05, .3)], .02, RO, .34, -.12, 1.8, .008)
    bras(-1, (-.36, -.5, .72), '#7a4a26')
    bras(1, (.34, -.48, .98), '#7a4a26')
    tube((-.62, -.52, .52), (-.16, -.56, .82), .085, BOIS, .055)
    tube((-.2, -.56, .8), (.85, -.6, 1.42), .035, '#4c4d59', lisse=.25)
    tube((-.12, -.6, .78), (.45, -.62, 1.11), .045, BOIS)


def r_cupidon():
    corps(ROSE, CR)
    tete()
    random.seed(3)
    for i in range(46):
        a, b = random.uniform(-.5, math.pi + .5), random.uniform(.12, 1.45)
        x, y, z = .37 * math.cos(a) * math.cos(b), .37 * math.sin(a) * math.cos(b), .37 * math.sin(b)
        boule(x, y + .02, 1.5 + z, .1, JA)
    for x in (-.18, -.06, .07, .19):
        boule(x, -.27, 1.75, .09, JA)
    for s in (-1, 1):
        for k, (l, a) in enumerate(((.52, .55), (.42, .15), (.3, -.3))):
            boule(s * (.42 + l * .42 * math.cos(a)), .24, 1.0 + l * .6 * math.sin(a), l * .52, CR, (1, .22, .42), (0, -s * a, 0))
    bras(-1, (-.55, -.42, .85), ROSE)
    bras(1, (.3, -.5, .85), ROSE)
    fil([(-.35, -.46, 1.42), (-.62, -.46, 1.25), (-.66, -.46, .85), (-.62, -.46, .45), (-.35, -.46, .28)], .035, RO)
    tube((-.36, -.46, 1.4), (.24, -.5, .85), .008, NO)
    tube((-.36, -.46, .3), (.24, -.5, .85), .008, NO)
    tube((.3, -.52, .85), (-.86, -.5, .85), .018, BOIS)
    C = [(math.sin(t) ** 3 * .16, (13 * math.cos(t) - 5 * math.cos(2 * t) - 2 * math.cos(3 * t) - math.cos(4 * t)) * .01) for t in [i / 28 * math.tau for i in range(28)]]
    plaque(C[::-1], .08, RO, -.95, -.5, .86)


def r_petitefille():
    corps(CR, RO)
    tete()
    boule(0, .05, 1.56, .378, JA, (1.02, 1, .92))
    boule(0, -.05, 1.44, .35, PEAU, (.98, 1, .9))
    for s in (-1, 1):
        regard(s, -.378, 1.485, r=.1, lueur='#ffffff')
        for i in range(5):
            boule(s * (.4 + .02 * i), -.04 - .02 * i, 1.4 - i * .12, .095 - i * .006, JA)
        plaque([(0, 0), (.12, .08), (.12, -.08)] if s > 0 else [(0, 0), (-.12, -.08), (-.12, .08)], .05, RO, s * .46, -.13, .85)
        plaque([(0, 0), (-.12, -.08), (-.12, .08)] if s > 0 else [(0, 0), (.12, .08), (.12, -.08)], .05, RO, s * .46, -.13, .85)
    rictus(-.385, 1.325, .1)
    tour([(.56, 0), (.6, .02), (.58, .1), (.54, .14)], ROSE)
    bras(1, (.34, -.55, .85), CR)
    bras(-1, (-.4, -.4, .7), CR)
    tour([(0, .86), (.16, .86), (.17, .9), (.05, .9), (0, .9)], JA, .34, -.6, lisse=.25)
    tube((.34, -.6, .9), (.34, -.6, 1.12), .045, CR)
    boule(.34, -.6, 1.2, .045, '#ffc14a', (1, 1, 1.8), brille=14)
    ampoule(.34, -.75, 1.25, 9, '#ffb84a', .06)
    # son ours en chiffon
    boule(-.42, -.52, .62, .12, BOIS)
    boule(-.42, -.54, .8, .1, BOIS)
    for s in (-1, 1):
        boule(-.42 + s * .075, -.53, .88, .035, BOIS)


def r_ancien():
    corps('#6a5844', None)
    tete('#c79672')
    boule(0, .07, 1.5, .37, CR, (1.03, .98, .9))
    boule(0, -.02, 1.53, .362, '#c79672', (.98, 1, .98))
    for s in (-1, 1):
        fil([(s * .06, -.385, 1.585), (s * .15, -.375, 1.615), (s * .25, -.31, 1.625)], .032, CR)
        regard(s, -.366, 1.52)
    tour([(.0, 0), (.07, .1), (.2, .42), (.31, .68), (.3, .78), (.1, .8), (0, .8)], CR, 0, -.2, .62)
    fil([(-.2, -.36, 1.36), (0, -.43, 1.42), (.2, -.36, 1.36)], .06, CR)
    boule(0, -.42, 1.47, .06, '#c79672')
    bras(-1, (-.58, -.35, .9), '#6a5844', '#c79672')
    bras(1, (.4, -.42, .66), '#6a5844', '#c79672')
    fil([(-.58, -.38, .02), (-.6, -.38, .8), (-.56, -.38, 1.35), (-.66, -.38, 1.62), (-.82, -.38, 1.5), (-.72, -.38, 1.38)], .042, BOIS)
    tour([(.545, 0), (.56, .02), (.56, .12), (.54, .16)], RO)


def r_corbeau():
    corps(NO, None)
    boule(0, 0, 1.47, .38, NO)
    tube((0, -.28, 1.45), (0, -.82, 1.28), .15, JA, .012, lisse=.3)
    for s in (-1, 1):
        boule(s * .17, -.315, 1.56, .088, '#3a0f0d', (1, .4, 1), lisse=.9)
        boule(s * .175, -.345, 1.56, .046, '#0b0a0d', (1, .6, 1), lisse=.1)
        boule(s * .165, -.374, 1.57, .015, RO, brille=9)
        fil([(s * .3, 0, 1.0), (s * .6, -.05, .75), (s * .55, -.1, .35)], .12, NO)
        for i in range(3):
            tube((s * (.5 + .05 * i), -.05 - .02 * i, .5 - .02 * i), (s * (.6 + .07 * i), -.1, .16 + .07 * i), .06, '#34323d', .01)
    for a, l in ((-.5, .28), (0, .36), (.5, .28)):
        tube((0, .02, 1.8), (a * .35, .12, 1.8 + l), .06, NO, .004)
    tour([(.0, 1.02), (.35, 1.0), (.42, 1.08), (.34, 1.2), (0, 1.22)], '#7a3558')
    bloc(0, -.62, .62, .56, .04, .38, CR, 0, .01)
    fil([(-.26, -.65, .98), (0, -.65, .78), (.26, -.65, .98)], .01, NO)
    boule(0, -.66, .79, .07, RO, (1, .4, 1))


def r_renard():
    loup('#c4591c', CR, '#d8e04a', VE, CR)
    Q = [(.35, .3, .12), (.62, .25, .2), (.8, .2, .45), (.84, .16, .72), (.72, .12, .95), (.76, .1, 1.12)]
    for i in range(41):  # une queue bien touffue, la pointe blanche
        t = i / 40 * 4.999
        a, b, u = Vector(Q[int(t)]), Vector(Q[int(t) + 1]), t % 1
        k = i / 40
        boule(*a.lerp(b, u), .06 + .16 * math.sin(math.pi * min(1, .12 + k * .86)) ** .8, CR if k > .76 else '#e8792b')


def r_ours():
    corps(RO, JA, boutons=JA)
    tete()
    fil([(-.2, -.35, 1.43), (0, -.41, 1.37), (.2, -.35, 1.43)], .04, NO)
    tour([(.0, 1.72), (.5, 1.7), (.52, 1.73), (.3, 1.76), (.3, 2.12), (.33, 2.15), (0, 2.16)], NO)
    tour([(.31, 1.76), (.32, 1.77), (.32, 1.86), (.31, 1.87)], RO)
    bras(1, (.48, -.35, .8), RO)
    bras(-1, (-.4, -.42, .72), RO)
    deplace(set(), -.38, .1, 0, .92)
    a, b = deja(), '#7b4e2e'
    tour([(.0, 0), (.42, 0), (.5, .1), (.52, .4), (.44, .75), (.3, .95), (0, .97)], b)
    boule(0, -.2, .45, .37, '#b98555', (1, .85, 1))
    boule(0, -.05, 1.12, .34, b)
    boule(0, -.33, 1.05, .16, '#b98555', (1.1, 1, .8))
    boule(0, -.48, 1.1, .055, NO, (1.3, .8, .8))
    for s in (-1, 1):
        boule(s * .24, 0, 1.4, .12, b)
        boule(s * .24, -.07, 1.4, .07, '#b98555')
        boule(s * .13, -.33, 1.2, .062, ORBITE, (1, .4, 1), lisse=.95)
        boule(s * .13, -.352, 1.2, .024, RO, brille=5)
        tube((s * .06, -.45, .985), (s * .062, -.47, .89), .02, CR, .001, 10, lisse=.2)
        boule(s * .45, -.22, .6, .15, b, (1, 1, 1.5), (0, s * .5, 0))
        boule(s * .28, -.38, .08, .16, b, (1, 1.2, .7))
    tour([(.31, .86), (.36, .9), (.31, .95)], BL)
    deplace(a, .55, -.35, 0, .85)


def r_idiot():
    corps(RO, None)
    # moitié rouge, moitié jaune
    n = 28
    P = CORPS[1:-1]
    s = [((r + .006) * math.sin(i / n * math.pi), (r + .006) * -math.cos(i / n * math.pi), h) for r, h in P for i in range(n + 1)]
    f = [(j * (n + 1) + i, j * (n + 1) + i + 1, (j + 1) * (n + 1) + i + 1, (j + 1) * (n + 1) + i) for j in range(len(P) - 1) for i in range(n)]
    forme(s, f, JA, 0, True)
    tete(bouche=False)
    # un sourire beaucoup trop grand
    plaque([(-.21, .085), (-.12, -.01), (0, -.05), (.12, -.01), (.21, .085), (.1, .045), (0, .03), (-.1, .045)][::-1], .05, '#1a0808', 0, -.352, 1.335, .008)
    for i in range(-4, 5):
        plaque([(-.018, .022), (0, -.035), (.018, .022)][::-1], .02, CR, i * .036, -.392 + abs(i) * .004, 1.355 + abs(i) ** 2 * .0032, .003)
    boule(0, .05, 1.6, .385, BL, (1, 1, .8))
    for x, c in ((-1, RO), (0, BL), (1, JA)):
        q = [(x * .16, .02, 1.78), (x * .42, .0, 2.12 if x else 2.25), (x * .68, -.05, 1.92 if x else 2.4)]
        tube(q[0], q[1], .2, c, .12)
        boule(*q[1], .12, c)
        tube(q[1], q[2], .12, c, .03)
        boule(*q[2], .075, BEURRE, lisse=.2)
    for i in range(9):
        a = i / 9 * math.tau
        plaque([(-.1, 0), (.1, 0), (0, -.2)], .04, (JA, RO, BL)[i % 3], .0, 0, 0, .008).matrix_world = \
            __import__('mathutils').Matrix.Translation((.3 * math.cos(a), .3 * math.sin(a), 1.16)) @ __import__('mathutils').Euler((-.5, 0, a + math.pi / 2)).to_matrix().to_4x4()
    bras(-1, (-.62, -.35, 1.1), RO)
    bras(1, (.42, -.45, .75), JA)
    tube((-.62, -.37, .85), (-.62, -.37, 1.4), .025, BOIS)
    boule(-.62, -.37, 1.5, .12, CR)
    for s in (-1, 1):
        tube((-.62 + s * .05, -.37, 1.57), (-.62 + s * .2, -.37, 1.72), .05, RO if s < 0 else BL, .01)


# fond, disque
ROLES = {'loup': ('#15131c', '#c8892a'), 'loupnoir': ('#1b0f1e', '#a02a1c'), 'loupblanc': ('#0e2138', '#8fb4c2'), 'villageois': ('#3a2a16', '#9c3323'), 'voyante': ('#2a1a38', '#b57f2c'),
         'sorciere': ('#12261d', '#8f9a3c'), 'garde': ('#16283a', '#a9a48e'), 'chasseur': ('#33200f', '#b9792a'), 'cupidon': ('#3a0f12', '#c99a86'), 'petitefille': ('#101c30', '#47688c'),
         'ancien': ('#142a22', '#a99a6a'), 'corbeau': ('#200d12', '#a02a1c'), 'renard': ('#14271e', '#a98a48'), 'ours': ('#1a2a30', '#b0802c'), 'idiot': ('#1d2a28', '#a99f86')}


# ---------- lumière et rendu ----------
def neuf():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    MAT.clear()
    BRUME.clear()


def ampoule(x, y, z, w, coul, r=.1):
    l = bpy.data.lights.new('p', 'POINT')
    l.energy, l.color, l.shadow_soft_size = w, lin(coul)[:3], r
    o = bpy.data.objects.new('p', l)
    o.location = (x, y, z)
    bpy.context.collection.objects.link(o)
    return o


def panneau(pos, vers, taille, w, coul):
    l = bpy.data.lights.new('a', 'AREA')
    l.energy, l.color, l.size = w, lin(coul)[:3], taille
    o = bpy.data.objects.new('a', l)
    o.location = pos
    o.rotation_euler = (Vector(vers) - Vector(pos)).to_track_quat('-Z', 'Y').to_euler()
    bpy.context.collection.objects.link(o)
    return o


def camera(pos, vers, focale):
    c = bpy.data.objects.get('cam')
    if not c:
        c = bpy.data.objects.new('cam', bpy.data.cameras.new('cam'))
        bpy.context.collection.objects.link(c)
        bpy.context.scene.camera = c
    c.data.lens, c.data.clip_end = focale, 500
    c.location = pos
    c.rotation_euler = (Vector(vers) - Vector(pos)).to_track_quat('-Z', 'Y').to_euler()
    return c


def reglages(l, h, passes, transparent=False):
    s = bpy.context.scene
    s.render.engine = 'CYCLES'
    s.cycles.device, s.cycles.samples, s.cycles.use_denoising, s.cycles.denoiser = 'CPU', 12 if BROUILLON else passes, True, 'OPENIMAGEDENOISE'
    s.cycles.max_bounces, s.cycles.diffuse_bounces, s.cycles.transmission_bounces = 5, 2, 4
    s.cycles.caustics_reflective = s.cycles.caustics_refractive = False
    s.cycles.sample_clamp_indirect = 3
    s.render.resolution_x, s.render.resolution_y, s.render.resolution_percentage = l, h, 50 if BROUILLON else 100
    s.render.use_persistent_data = True
    s.render.film_transparent = transparent
    s.view_settings.view_transform = 'Standard'
    s.render.image_settings.file_format = 'PNG'
    s.render.image_settings.color_mode = 'RGBA' if transparent else 'RGB'
    if not s.world:
        s.world = bpy.data.worlds.new('m')
        s.world.use_nodes = True
    return s


def ciel(coul, force):
    n = bpy.context.scene.world.node_tree.nodes.get('Background')
    n.inputs[0].default_value, n.inputs[1].default_value = lin(coul), force


def rendre(chemin):
    bpy.context.scene.render.filepath = chemin
    bpy.ops.render.render(write_still=True)


def webp(png, nom, q=84):
    from PIL import Image
    os.makedirs(SORTIE, exist_ok=True)
    Image.open(png).save(os.path.join(SORTIE, nom + '.webp'), quality=q, method=6)


def roles(noms):
    for nom in noms or ROLES:
        neuf()
        s = reglages(720, 960, 48)
        fond, disque = ROLES[nom]
        USURE['k'] = 1
        globals()['r_' + nom]()
        # le papier : sol et mur d'une seule feuille, et le disque de l'affiche
        n = 24
        prof = [(-6, 0)] + [(2.2 + 1.5 * math.sin(i / n * math.pi / 2), 1.5 - 1.5 * math.cos(i / n * math.pi / 2)) for i in range(n + 1)] + [(3.7, 9)]
        forme([(x, y, z) for y, z in prof for x in (-9, 9)], [(2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2) for i in range(len(prof) - 1)], fond, 0, True, lisse=.9)
        USURE['k'] = .55
        tube((0, 2.1, 1.62), (0, 2.2, 1.62), 1.42, disque, cotes=96, lisse=.9)
        USURE['k'] = 0
        # la nuit : une lanterne posée à terre, la lune dans le dos, presque rien d'autre
        ciel('#5a78a8', .16)
        panneau((-1.5, -3.4, .25), (0, 0, 1.3), .5, 95, '#ffb469')
        panneau((-3.2, -3.6, 4.6), (0, 0, 1.2), 1, 62, '#ffe3bd')
        panneau((2.6, 1.3, 3.2), (0, 0, 1.3), .7, 190, '#9cc4ff')
        panneau((-2.4, 1.5, 2.6), (0, 0, 1.3), .7, 70, '#ff7a50')
        panneau((0, .9, 4.6), (0, 2.1, 1.7), 1.2, 38, '#ffe9c8')
        camera((0, -9.2, 1.75), (0, 0, 1.16), 111)
        f = os.path.join(tempfile.gettempdir(), nom + '.png')
        rendre(f)
        webp(f, nom)


def objets():
    def tombe():
        tour([(0, 0), (.95, 0), (.9, .1), (.6, .2), (0, .24)], VE)
        P = [(-.42, 0), (-.42, .85)] + [(-.42 * math.cos(i / 14 * math.pi), .85 + .42 * math.sin(i / 14 * math.pi)) for i in range(1, 14)] + [(.42, .85), (.42, 0)]
        plaque(P[::-1], .24, '#9aa3ad', 0, 0, .1, .05)
        bloc(0, -.13, .55, .09, .03, .55, '#5d6670', b=.01)
        bloc(0, -.135, .82, .34, .03, .09, '#5d6670', b=.01)
        for x, c in ((-.6, RO), (.55, JA), (.72, CR)):
            tube((x, -.35, .1), (x, -.35, .36), .015, VE)
            boule(x, -.35, .4, .08, c)
    for nom, f, vers, foc in (('vie', lambda: fiole(0, 0, 0, '#38c48c', 2), (0, 0, .5), 95), ('mort', lambda: fiole(0, 0, 0, RO, 2), (0, 0, .5), 95), ('tombe', tombe, (0, 0, .68), 62)):
        neuf()
        reglages(400, 400, 96, True)
        f()
        ciel('#ffffff', .7)
        panneau((-3, -4, 4), (0, 0, .5), 1.4, 300, '#fff0d8')
        panneau((3, 1, 3), (0, 0, .5), 1, 160, '#bcd6ff')
        camera((0, -6, 1.6 if nom == 'tombe' else 1.1), vers, foc)
        p = os.path.join(tempfile.gettempdir(), nom + '.png')
        rendre(p)
        webp(p, nom, 88)


# ---------- le village ----------
def maison(x, y, l, p, h, toit, mur, coul, rot=0., fen=((-.25, .45), (.25, .45)), porte=True, ch=True):
    a = deja()
    bloc(0, 0, 0, l, p, h, mur, b=.04)
    e = .16
    A = [(-l / 2 - e, -p / 2 - e, h - .02), (l / 2 + e, -p / 2 - e, h - .02), (l / 2 + e, p / 2 + e, h - .02), (-l / 2 - e, p / 2 + e, h - .02), (0, -p / 2 - e, h + toit), (0, p / 2 + e, h + toit)]
    forme(A, [(0, 1, 4), (2, 3, 5), (1, 2, 5, 4), (3, 0, 4, 5), (3, 2, 1, 0)], coul, .05)
    for u, v in fen:
        X, Z = u * l, v * h
        bloc(X, -p / 2 - .02, Z, .34, .08, .46, NO, b=.02)
        bloc(X, -p / 2 - .05, Z + .05, .25, .06, .36, VITRE, b=.01)
        bloc(X, -p / 2 - .085, Z + .05, .03, .02, .36, NO, b=.0)
        bloc(X, -p / 2 - .085, Z + .21, .25, .02, .03, NO, b=.0)
    if toit > .9:
        tube((0, -p / 2 - e - .02, h + toit * .4), (0, -p / 2 - e + .1, h + toit * .4), .13, VITRE, cotes=24)
    if porte:
        bloc(0, -p / 2 - .02, 0, .44, .1, .82, NO, b=.03)
        boule(.13, -p / 2 - .09, .4, .03, JA)
    if ch:
        bloc(l * .27, p * .15, h + toit * .25, .26, .26, toit * .7, mur, b=.03)
    return deplace(a, x, y, 0, 1, rot)


def sapin(x, y, h, coul, z=0.):
    a = deja()
    tube((0, 0, 0), (0, 0, h * .2), h * .045, BOIS)
    for i in range(4):
        r = h * (.27 - i * .055)
        tube((0, 0, h * (.14 + i * .19)), (0, 0, h * (.48 + i * .173)), r, coul, .01, 22)
    return deplace(a, x, y, z, 1, random.random() * 6)


VITRE = None


def village():
    global VITRE
    neuf()
    BRUME.update(de=17, a=62, max=.93)
    VITRE = matiere('#ffb43c', brille=1)
    random.seed(11)
    # la place et les collines
    tour([(0, -.3), (60, -.3), (60, -.04), (0, -.04)], '#3f8a5c', 0, 14, n=96)
    tour([(0, -.05), (7.6, -.05), (7.5, .0), (0, .0)], '#e8c98e', 0, 2.2, n=96)
    tour([(0, -.05), (3.1, -.05), (3.0, .03), (0, .03)], '#f2dfb4', 0, 2.6, n=80)
    forme([(-1.7, -13, -.02), (1.7, -13, -.02), (1.5, -4, -.02), (-1.5, -4, -.02)], [(0, 1, 2, 3)], '#e8c98e', 0)
    for x, y, r, h, c in ((-24, 44, 20, 9, '#1f7a5c'), (6, 58, 26, 13, '#2a6b78'), (32, 46, 21, 10, '#1f7a5c'), (-8, 34, 13, 3.4, '#2f8a62'), (17, 33, 13, 3.6, '#2f8a62')):
        boule(x, y, -.2, 1, c, (r, r * .5, h))
    # les maisons, en demi-cercle
    maison(-7.7, 3.2, 2.5, 2.3, 2., 1.5, CR, RO, .85)
    maison(-6.1, 7.2, 2.3, 2.2, 2.5, 1.3, ROSE, BL, .55)
    maison(-3.2, 9.6, 2.5, 2.1, 1.8, 1.6, BEURRE, RO, .25)
    maison(3.5, 9.7, 2.4, 2.1, 2.2, 1.4, CIEL, RO, -.25)
    maison(6.3, 7.3, 2.6, 2.3, 1.9, 1.7, CR, BL, -.55)
    maison(7.9, 3.2, 2.4, 2.2, 2.4, 1.3, JA, '#8c2f22', -.85)
    maison(-8.6, 11.5, 2.2, 2, 2.2, 1.5, CIEL, '#8c2f22', .4)
    maison(8.9, 11.6, 2.4, 2, 2.3, 1.4, ROSE, VE, -.4)
    maison(-5.2, 14.5, 2.2, 2, 2.4, 1.5, CR, BL, .15)
    maison(5.4, 14.6, 2.2, 2, 2.2, 1.6, BEURRE, RO, -.15)
    # l'église
    bloc(.3, 13.6, 0, 2.6, 3.4, 2.6, CR)
    e = [(-1.15, 11.75, 2.55), (1.75, 11.75, 2.55), (1.75, 15.5, 2.55), (-1.15, 15.5, 2.55), (.3, 11.75, 4.2), (.3, 15.5, 4.2)]
    forme(e, [(0, 1, 4), (2, 3, 5), (1, 2, 5, 4), (3, 0, 4, 5), (3, 2, 1, 0)], BL, .05)
    bloc(.3, 11.6, 0, 1.5, 1.5, 5., CR)
    tube((.3, 11.6, 5.), (.3, 11.6, 8.1), 1.25, RO, .02, 4).rotation_euler.z += math.pi / 4
    tube((.3, 10.86, 4.1), (.3, 10.78, 4.1), .48, NO)
    tube((.3, 10.8, 4.1), (.3, 10.74, 4.1), .4, VITRE)
    fil([(.3, 10.7, 4.1), (.3, 10.7, 4.38)], .025, NO)
    fil([(.3, 10.7, 4.1), (.37, 10.7, 4.27)], .025, NO)
    bloc(.3, 10.83, 0, .8, .1, 1.4, '#8c2f22')
    boule(.3, 11.6, 8.15, .1, JA)
    # le puits
    a = deja()
    tour([(.0, 0), (.62, 0), (.62, .5), (.7, .52), (.7, .62), (.5, .62), (.5, .2), (0, .2)], '#a9aab4')
    for s in (-1, 1):
        tube((s * .58, 0, .5), (s * .58, 0, 1.5), .05, BOIS)
    tube((-.62, 0, 1.32), (.62, 0, 1.32), .04, BOIS)
    forme([(-.85, -.55, 1.45), (.85, -.55, 1.45), (.85, .55, 1.45), (-.85, .55, 1.45), (-.85, 0, 1.95), (.85, 0, 1.95)], [(0, 1, 5, 4), (2, 3, 4, 5), (1, 2, 5), (3, 0, 4), (3, 2, 1, 0)], RO, .04)
    deplace(a, -3.4, 4.6, 0, 1, .4)
    # les lanternes de la place
    for x, y in ((-4.9, 1.2), (5., 1.2), (3.2, 5.6)):
        tube((x, y, 0), (x, y, 2.), .05, NO)
        bloc(x, y, 2., .26, .26, .34, VITRE, b=.03)
        tube((x, y, 2.34), (x, y, 2.55), .24, NO, .02, 4)
        ampoule(x, y - .1, 2.1, 1, '#ffb43c', .15).name = 'lanterne'
    # les fenêtres éclairent la place
    for x, y in ((-6.4, 2.2), (-5, 5.6), (-2.7, 7.9), (3, 8), (5.3, 5.6), (6.7, 2.2)):
        ampoule(x, y, 1.1, .7, '#ffa03c', .3).name = 'lanterne'
    # la forêt
    for x, y, h in ((-11.5, 5, 4.6), (-10.3, 7.8, 5.2), (-12.5, 9.5, 5.8), (11.6, 5.2, 4.8), (10.6, 8, 5.4), (12.8, 9.6, 6), (-9.6, 1.2, 3.6), (9.9, 1.1, 3.7), (-12.5, 1.5, 5), (12.9, 1.8, 5.2)):
        sapin(x, y, h, '#1f7a5c')
    for i in range(70):
        x = random.uniform(-30, 30)
        sapin(x, random.uniform(17, 30) + abs(x) * .1, random.uniform(3.4, 6.2), random.choice(('#1a6a52', '#1f7a5c', '#236f63')))
    for x, y, h in ((-7.9, -4.6, 4.8), (-6.7, -6.2, 5.4), (7.9, -4.8, 4.9), (6.9, -6.4, 5.6)):
        sapin(x, y, h, '#17594a')
    # le soleil et la lune, deux disques de papier
    for nom, coul in (('soleil', RO), ('lune', '#c22a17')):
        o = tube((0, 0, 0), (0, .1, 0), 9., coul, cotes=96, brille=1.)
        o.name = nom
        o.visible_diffuse = o.visible_shadow = o.visible_glossy = False
        for m in o.data.materials:
            m.node_tree.links.new(m.node_tree.nodes['peinture'].outputs[0], m.node_tree.nodes['Material Output'].inputs[0])
    # les étoiles
    for i in range(130):
        x, z = random.uniform(-85, 85), random.uniform(16, 74)
        o = boule(x, 121, z, random.choice((.14, .2, .32)), '#f2e6cd', brille=1.)
        o.name = 'etoile'
        o.visible_diffuse = o.visible_shadow = False
    m = MAT[('#f2e6cd', .5, 1., False)]
    m.node_tree.links.new(m.node_tree.nodes['peinture'].outputs[0], m.node_tree.nodes['Material Output'].inputs[0])
    # une toile de fond en dégradé, d'un bord à l'autre du ciel
    t = bpy.data.materials.new('toile')
    t.use_nodes = True
    n, l = t.node_tree.nodes, t.node_tree.links
    n.clear()
    g, x, r, e, s = n.new('ShaderNodeTexCoord'), n.new('ShaderNodeSeparateXYZ'), n.new('ShaderNodeValToRGB'), n.new('ShaderNodeEmission'), n.new('ShaderNodeOutputMaterial')
    r.name = 'degrade'
    l.new(g.outputs['Generated'], x.inputs[0]); l.new(x.outputs['Z'], r.inputs[0]); l.new(r.outputs[0], e.inputs[0]); l.new(e.outputs[0], s.inputs[0])
    o = forme([(-150, 125, -4), (150, 125, -4), (150, 125, 86), (-150, 125, 86)], [(0, 1, 2, 3)], CR, 0)
    o.data.materials[0] = t
    o.visible_diffuse = o.visible_shadow = o.visible_glossy = False
    l = bpy.data.lights.new('astre', 'SUN')
    l.angle = .05
    bpy.context.collection.objects.link(bpy.data.objects.new('astre', l))


def melange(a, b, k):
    A, B = lin(a), lin(b)
    return tuple(x + (y - x) * k for x, y in zip(A, B))


# heure : 0 plein jour, 1 fin d'après-midi, 2 nuit
HEURES = [dict(ep=.62, haut='#4f9fbe', bas='#f3dca6', brume='#cfe0c8', astre='#fff1d2', force=3.3, amb='#cfe6f0', a=.75, vitre=.35, lampe=0, soleil=(-17, 118, 27), lune=(34, 118, -24), dir=(-.55, .1, -1), et=0),
          dict(ep=.85, haut='#c8543c', bas='#f8c04a', brume='#ec9a5c', astre='#ff9a4e', force=3.2, amb='#e8a080', a=.5, vitre=1.6, lampe=18, soleil=(-3, 118, 13), lune=(34, 118, -2), dir=(.75, -.35, -.55), et=0),
          dict(ep=.97, haut='#05070e', bas='#2b2f45', brume='#1b2334', astre='#7f9cd0', force=.75, amb='#1f3152', a=.3, vitre=2., lampe=30, soleil=(-3, 118, -22), lune=(21, 118, 28.5), dir=(-.7, -.05, -.9), et=.4)]


def heure(t):
    i = min(1, int(t))
    k = t - i
    A, B = HEURES[i], HEURES[i + 1]
    c = lambda n: melange(A[n], B[n], k)
    v = lambda n: A[n] + (B[n] - A[n]) * k
    p = lambda n: Vector(A[n]).lerp(Vector(B[n]), k)
    for m in bpy.data.materials:
        if not m.use_nodes:
            continue
        e = m.node_tree.nodes.get('brume')
        if e:
            e.inputs[0].default_value = c('brume')
            m.node_tree.nodes['epaisseur'].inputs['To Max'].default_value = v('ep')
        d = m.node_tree.nodes.get('degrade')
        if d:
            d.color_ramp.elements[0].position, d.color_ramp.elements[1].position = .08, .72
            d.color_ramp.elements[0].color, d.color_ramp.elements[1].color = c('bas'), c('haut')
    VITRE.node_tree.nodes['peinture'].inputs[1].default_value = v('vitre')
    m = MAT[('#f2e6cd', .5, 1., False)]
    for o in bpy.data.objects:
        if o.name.startswith('lanterne'):
            o.data.energy = v('lampe')
        elif o.name.startswith('etoile'):
            o.hide_render = v('et') < .35
    m.node_tree.nodes['peinture'].inputs[1].default_value = max(0., v('et'))
    bpy.data.objects['soleil'].location, bpy.data.objects['lune'].location = p('soleil'), p('lune')
    a = bpy.data.objects['astre']
    a.data.color, a.data.energy = c('astre')[:3], v('force')
    a.rotation_euler = p('dir').to_track_quat('-Z', 'Y').to_euler()
    n = bpy.context.scene.world.node_tree.nodes['Background']
    n.inputs[0].default_value, n.inputs[1].default_value = c('amb'), v('a')


PLACE = ((0, -15.5, 4.6), (0, 9, 2.95), 33)


def lieu(noms):
    village()
    reglages(1600, 900, 56)
    camera(*PLACE)
    for nom in noms or ('jour', 'soir', 'nuit'):
        heure({'jour': 0, 'soir': 1, 'nuit': 2}[nom])
        f = os.path.join(tempfile.gettempdir(), 'lieu-' + nom + '.png')
        rendre(f)
        webp(f, 'lieu-' + nom, 82)


def films(noms):
    """de courtes scènes qui finissent exactement sur l'image du lieu"""
    d = lambda x: x * x * (3 - 2 * x)
    village()
    reglages(1280, 720, 16)
    for nom in noms or ('soir', 'intro'):
        n = {'soir': 36, 'intro': 96}[nom]  # 12 images par seconde, comme des figurines animées à la main
        pas = 4 if BROUILLON else 1
        dos = os.path.join(tempfile.gettempdir(), 'film-' + nom)
        os.makedirs(dos, exist_ok=True)
        for i in range(0, n, pas):
            f = os.path.join(dos, f'{i // pas:04}.png')
            if os.path.exists(f) and not BROUILLON:
                continue
            k = i / (n - 1)
            if nom == 'soir':
                camera(*PLACE)
                heure(2 * (.5 * k + .5 * d(k)))
            else:
                heure(2)
                e = d(min(1, k * 1.04))
                A, B, F = PLACE
                p = Vector((-9 * (1 - e) ** 2, -15.5 - 15 * (1 - e), 4.6 + 9 * (1 - e) ** 1.5))
                camera(p, Vector((-3 * (1 - e), 9, 2.95 + 2.5 * (1 - e))), F)
            rendre(f)
        enc = ['-r', '24', '-c:v', 'libx264', '-profile:v', 'main', '-pix_fmt', 'yuv420p', '-crf', '25', '-preset', 'slow', '-movflags', '+faststart', '-an']
        os.makedirs(SORTIE, exist_ok=True)
        src = ['ffmpeg', '-y', '-loglevel', 'error', '-framerate', str(12 / pas), '-i', os.path.join(dos, '%04d.png')]
        subprocess.run(src + (['-vf', 'framerate=24'] if nom == 'soir' else []) + enc + [os.path.join(SORTIE, nom + '.mp4')], check=True)
        if nom == 'soir':
            subprocess.run(src + ['-vf', 'reverse,framerate=24'] + enc + [os.path.join(SORTIE, 'aube.mp4')], check=True)


if __name__ == '__main__':
    quoi, reste = sys.argv[1], [x for x in sys.argv[2:] if x != 'brouillon']
    {'roles': lambda: roles(reste), 'objets': objets, 'lieu': lambda: lieu(reste), 'films': lambda: films(reste)}[quoi]()
