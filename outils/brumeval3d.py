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
from mathutils import Matrix, Vector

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
    s.cycles.use_light_tree = False  # plus rapide, sans différence visible ici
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
BOISFONCE, PIERRE = '#4a3022', '#8d8a86'


def nuance(coul, k=.35, lisse=.62):
    """la même peinture, un peu différente sur chaque pièce : tuiles, pavés, planches"""
    m = matiere(coul, lisse=lisse)
    if not m.get('nuance'):
        m['nuance'] = True
        n, l = m.node_tree.nodes, m.node_tree.links
        g, r, f = n.new('ShaderNodeNewGeometry'), n.new('ShaderNodeMapRange'), n.new('ShaderNodeVectorMath')
        r.inputs['To Min'].default_value, r.inputs['To Max'].default_value = 1 - k, 1 + k * .45
        f.operation = 'SCALE'
        f.inputs[0].default_value = lin(coul)[:3]
        l.new(g.outputs['Random Per Island'], r.inputs['Value'])
        l.new(r.outputs[0], f.inputs['Scale'])
        l.new(f.outputs[0], n['peinture'].inputs['Base Color'])
    return m


class Amas:
    """beaucoup de petites pièces dans un seul objet"""

    def __init__(self):
        self.s, self.f = [], []

    def boite(self, c, u, v, w):
        """une pièce centrée en c, avec ses trois demi-côtés"""
        c, u, v, w, n = Vector(c), Vector(u), Vector(v), Vector(w), len(self.s)
        self.s += [c + u * a + v * b + w * d for d in (-1, 1) for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
        F = [(3, 2, 1, 0), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)]
        if u.cross(v).dot(w) < 0:
            F = [q[::-1] for q in F]
        self.f += [tuple(n + i for i in q) for q in F]

    def bloc(self, x, y, z, l, p, h, rot=0., pente=0.):
        """posé sur z, tourné autour de la verticale, puis penché dans son plan"""
        a, b = Vector((math.cos(rot), math.sin(rot), 0)), Vector((-math.sin(rot), math.cos(rot), 0))
        u, w = a * math.cos(pente) + Vector((0, 0, math.sin(pente))), Vector((0, 0, math.cos(pente))) - a * math.sin(pente)
        self.boite((x, y, z + h / 2), u * l / 2, b * p / 2, w * h / 2)

    def poutre(self, a, b, e):
        a, b = Vector(a), Vector(b)
        d = (b - a) / 2
        n = d.cross(Vector((0, 1, 0))).normalized()
        self.boite((a + b) / 2, d, n * e, Vector((0, e * .8, 0)))

    def cone(self, x, y, z, r, h, n=7, dx=0., dy=0.):
        k = len(self.s)
        self.s += [Vector((x + r * math.cos(i / n * math.tau), y + r * math.sin(i / n * math.tau), z)) for i in range(n)] + [Vector((x + dx, y + dy, z + h))]
        self.f += [(k + i, k + (i + 1) % n, k + n) for i in range(n)] + [tuple(k + i for i in reversed(range(n)))]

    def fin(self, coul, b=.012, k=.35, **o):
        return forme(self.s, self.f, nuance(coul, k), b, **o) if self.s else None


def fenetre(X, y, Z, cadre, volets, fleurs, bois):
    """une croisée avec son cadre, son appui, ses volets et parfois sa jardinière"""
    bloc(X, y - .02, Z, .36, .08, .48, NO, b=.02)
    bloc(X, y - .05, Z + .05, .27, .06, .38, VITRE, b=.01)
    for dx in (-.155, .155):
        cadre.bloc(X + dx, y - .075, Z + .01, .045, .07, .47)
    for dz in (.0, .445):
        cadre.bloc(X, y - .08, Z + dz, .38, .08, .045)
    cadre.bloc(X, y - .085, Z + .04, .028, .03, .4)
    cadre.bloc(X, y - .085, Z + .24, .3, .03, .028)
    cadre.bloc(X, y - .12, Z - .05, .46, .17, .045)
    if volets is not None:
        for s in (-1, 1):
            volets.bloc(X + s * .265, y - .055, Z + .02, .155, .035, .44)
            for i in range(5):
                volets.bloc(X + s * .265, y - .08, Z + .055 + i * .08, .115, .03, .05)
    if fleurs is not None:
        bois.bloc(X, y - .17, Z - .09, .4, .11, .1)
        for i in range(9):
            fleurs[i % 2].cone(X - .17 + i * .042, y - .17 + random.uniform(-.03, .03), Z, .04, random.uniform(.06, .12), 6)


def maison(x, y, l, p, h, toit, mur, coul, rot=0., fen=((-.25, .45), (.25, .45)), porte=True, ch=True):
    a = deja()
    e, F = .16, -p / 2
    cadre, poutres, pierres, tuiles, volets, bois, rive = (Amas() for _ in range(7))
    fleurs = (Amas(), Amas())
    fleuri, croix = random.random() < .6, random.random() < .5
    bloc(0, 0, 0, l, p, h, mur, b=.04)
    # un soubassement de pierres
    for cote, long in (((0, -1), l), ((1, 0), p), ((-1, 0), p)):
        for r in range(2):
            u = -long / 2 - .03
            while u < long / 2:
                w = min(random.uniform(.17, .32), long / 2 + .03 - u)
                if w > .05:
                    m = u + w / 2
                    X, Y = (m, F - .02) if cote[1] else (cote[0] * (l / 2 + .02), m)
                    if not (cote[1] and porte and abs(m) < .3):
                        pierres.bloc(X, Y, r * .13, (w - .02) if cote[1] else .1, .1 if cote[1] else (w - .02), .12)
                u += w
    # les colombages
    b = .045
    for s in (-1, 1):
        poutres.bloc(s * (l / 2 - .03), F - .01, .26, .1, .08, h - .26)
        poutres.bloc(s * (l / 2 + .01), F + .04, .26, .08, .1, h - .26)
        poutres.bloc(s * (l / 2 + .01), -F - .05, .26, .08, .1, h - .26)
        poutres.bloc(s * (l / 2 + .01), 0, .26, .06, .09, h - .26)
        poutres.bloc(s * (l / 2 + .01), 0, h * .55, .06, p - .1, .08)
        g, d = l / 2 - .08, l * .25 + .36
        if g - .02 > d - .1:
            pass
        poutres.poutre((s * (l / 2 - .1), F - .012, .3), (s * l * .12 + s * .16, F - .012, h * .43), b * .8) if h > 1.95 else None
        poutres.poutre((s * (l / 2 - .06), F - .012, h - .5), (s * (l / 2 - .5), F - .012, h - .08), b * .8)
    poutres.bloc(0, F - .012, h - .11, l, .08, .1)
    if h > 2.1:
        poutres.bloc(0, F - .012, h * .4 - .05, l, .07, .08)
    for u, v in fen:
        fenetre(u * l, F, v * h, cadre, volets, fleurs if fleuri else None, bois)
    if h > 2.15:  # un étage : une petite fenêtre au-dessus de la porte
        fenetre(0, F, h * .56, cadre, None, None, bois)
    # sur les côtés, une fenêtre
    for s in (-1, 1):
        bloc(s * (l / 2 + .02), -p * .22, h * .47, .08, .34, .44, NO, b=.02)
        bloc(s * (l / 2 + .05), -p * .22, h * .47 + .05, .06, .25, .34, VITRE, b=.01)
        for dy in (-.15, 0, .15):
            cadre.bloc(s * (l / 2 + .08), -p * .22 + dy, h * .47 + .02, .04, .035, .42)
        for dz in (0, .21, .42):
            cadre.bloc(s * (l / 2 + .08), -p * .22, h * .47 + dz, .05, .36, .035)
    # le toit : une charpente, des rangs de tuiles sur les pentes et sur le pignon
    Z = h - .02
    A = [(-l / 2 - e, F - e, Z), (l / 2 + e, F - e, Z), (l / 2 + e, -F + e, Z), (-l / 2 - e, -F + e, Z), (0, F - e, h + toit), (0, -F + e, h + toit)]
    forme(A, [(0, 1, 4), (2, 3, 5), (1, 2, 5, 4), (3, 0, 4, 5), (3, 2, 1, 0)], coul, .03)
    for s in (-1, 1):
        bas, haut = Vector((s * (l / 2 + e + .05), 0, Z - .05)), Vector((0, 0, h + toit + .02))
        pente = haut - bas
        u, n = pente.normalized(), Vector((s * pente.z, 0, abs(pente.x))).normalized()
        rangs = int(pente.length / .19)
        for r in range(rangs):
            c = bas + u * (pente.length * (r + .5) / rangs) + n * .035
            k = -(-F + e) - (.09 if r % 2 else 0)
            while k < -F + e:
                t = random.uniform(-.006, .012)
                tuiles.boite(c + Vector((0, k + .09, 0)) + n * t, Vector((0, .083, 0)), u * .135 - n * .022, n * .02)
                k += .18
        # la planche de rive, le long du pignon
        rive.boite((bas + haut) / 2 + Vector((0, F - e - .03, 0)) + n * .01, pente / 2, Vector((0, .035, 0)), n * .055)
    for r in range(int(toit / .15)):
        z = h + .06 + r * .15
        demi = (l / 2 + e) * (1 - (z - h) / toit) - .06
        k = -demi + (.08 if r % 2 else 0)
        while k < demi:
            if not (toit > .9 and abs(k + .07) < .2 and abs(z - (h + toit * .4)) < .2):
                tuiles.boite((min(k + .07, demi), F - e - .012, z), (.073, 0, 0), (0, -.012, .1), (0, .018, 0))
            k += .155
    faite = Amas()
    k = F - e
    while k < -F + e:
        faite.boite((0, k + .11, h + toit + .045), (.075, 0, 0), (0, .115, 0), (0, 0, .045))
        k += .22
    if toit > .9:
        tube((0, F - e - .02, h + toit * .4), (0, F - e + .1, h + toit * .4), .13, VITRE, cotes=24)
        anneau(0, F - e - .04, h + toit * .4, .145, .025, BOISFONCE)
        cadre.bloc(0, F - e - .045, h + toit * .4 - .13, .022, .03, .26)
        cadre.bloc(0, F - e - .045, h + toit * .4 - .011, .26, .03, .022)
    if porte:
        bloc(0, F - .02, 0, .44, .1, .82, NO, b=.03)
        planches = Amas()
        for i in range(4):
            planches.bloc(-.141 + i * .094, F - .075, .05, .086, .04, .76)
        planches.fin(BOISFONCE if coul == RO else '#5f2f22', .008, .4)
        for s in (-1, 1):
            cadre.bloc(s * .245, F - .06, 0, .07, .13, .86)
        cadre.bloc(0, F - .06, .84, .6, .14, .08)
        for z in (.2, .6):
            bloc(-.02, F - .1, z, .3, .02, .035, NO, b=.0)
        boule(.13, F - .12, .42, .03, JA, lisse=.25)
        pierres.bloc(0, F - .2, -.04, .66, .34, .1)
        pierres.bloc(0, F - .38, -.06, .5, .2, .08)
        # une petite lanterne à côté de la porte
        fil([(.36, F, .86), (.36, F - .12, .92), (.36, F - .16, .84)], .012, NO)
        bloc(.36, F - .16, .68, .08, .08, .12, VITRE, b=.01)
        tube((.36, F - .16, .8), (.36, F - .16, .86), .07, NO, .01, 4)
    if ch:
        X, Y, z0, H = l * .27, p * .15, h + toit * .25, toit * .7
        bloc(X, Y, z0, .24, .24, H, mur, b=.03)
        for r in range(int(H / .085)):
            for s, (dx, dy, lx, ly) in enumerate(((-.07, -.13, .125, .03), (.07, -.13, .125, .03), (-.13, -.07, .03, .125), (-.13, .07, .03, .125), (.13, -.07, .03, .125), (.13, .07, .03, .125))):
                pierres.bloc(X + dx + (.015 if r % 2 else -.015) * (lx > .1), Y + dy, z0 + r * .085, lx, ly, .072)
        pierres.bloc(X, Y, z0 + H - .02, .36, .36, .07)
        for s in (-1, 1):
            tube((X + s * .07, Y, z0 + H + .04), (X + s * .07, Y, z0 + H + .17), .045, '#a5553a', .038, 14)
    cadre.fin(CR if mur != CR else '#d8c6a0', .006, .15)
    poutres.fin(BOISFONCE, .012, .4)
    pierres.fin(PIERRE, .018, .4)
    tuiles.fin(coul, .01, .42)
    faite.fin(coul, .02, .3)
    rive.fin(BOISFONCE, .012, .2)
    volets.fin(BL if coul == RO else '#8c2f22' if coul in (BL, VE) else VE, .006, .25)
    bois.fin(BOIS, .008, .3)
    fleurs[0].fin(RO, 0, .3)
    fleurs[1].fin('#2f8a62', 0, .3)
    return deplace(a, x, y, 0, 1, rot)


def anneau(x, y, z, r, e, coul, **k):
    bpy.ops.mesh.primitive_torus_add(major_radius=r, minor_radius=e, location=(x, y, z), rotation=(math.pi / 2, 0, 0), major_segments=40, minor_segments=10)
    return fini(bpy.context.object, coul, **k)


SAPINS = {}


def sapin(x, y, h, coul, z=0.):
    """des étages de branches dentelées ; quatre modèles par couleur, posés autant de fois qu'il faut"""
    i = random.randrange(4)
    cle = (coul, i)
    if cle not in SAPINS or SAPINS[cle].name not in bpy.data.meshes:
        n, S, F = 30, [], []
        for e in range(6):
            r, bas = .27 - e * .04, .13 + e * .125
            k = len(S)
            for j in range(n):
                a, d = j / n * math.tau + e * .5, random.uniform(.94, 1.06)
                q = r * d * (1 if j % 2 else .76)
                S.append((q * math.cos(a), q * math.sin(a), bas - (.03 if j % 2 else -.012) * d))
            S += [(0, 0, bas + .28 - e * .012), (0, 0, bas + .05)]
            F += [(k + j, k + (j + 1) % n, k + n) for j in range(n)] + [(k + (j + 1) % n, k + j, k + n + 1) for j in range(n)]
        o = forme(S, F, nuance(coul, .3), 0)
        SAPINS[cle] = o.data
        bpy.data.objects.remove(o)
    o = bpy.data.objects.new('sapin', SAPINS[cle])
    bpy.context.collection.objects.link(o)
    o.location, o.scale, o.rotation_euler = (x, y, z), (h, h, h), (random.uniform(-.03, .03), random.uniform(-.03, .03), random.random() * 6)
    tube((x, y, z), (x, y, z + h * .2), h * .045, BOISFONCE, h * .035, 12)
    return o


def arbre_mort(x, y, h, graine):
    """un tronc nu et des branches crochues"""
    q = random.Random(graine)

    def branche(p, d, long, r, reste):
        P = [p]
        for i in range(3):
            d = (d + Vector((q.uniform(-.45, .45), q.uniform(-.3, .3), q.uniform(-.1, .35)))).normalized()
            P.append(P[-1] + d * long / 3)
        fil(P, r, '#2c211f')
        if reste:
            for i in range(3 if reste > 1 else 2):
                s = -1 if i % 2 else 1
                branche(P[min(3, 1 + i)], (d + Vector((s * q.uniform(.7, 1.3), q.uniform(-.5, .5), q.uniform(-.1, .5)))).normalized(), long * q.uniform(.55, .75), r * .55, reste - 1)
    branche(Vector((x, y, -.05)), Vector((q.uniform(-.2, .2), 0, 1)), h * .6, h * .035, 3)


VITRE = None
NUAGES = [(9, 25, 13, .75), (28, 31, 15, .9), (17, 22, 8, .5), (-40, 38, 17, 1.), (-44, 27, 12, .8), (52, 38, 16, 1.), (-14, 41, 10, .6), (44, 21, 9, .6)]  # abscisse, hauteur, demi-longueur, demi-épaisseur


def paver():
    """des pavés en rond, comme au cordeau, et le chemin qui descend vers nous"""
    clair, fonce = Amas(), Amas()
    r = .2
    while r < 7.5:
        n = max(5, int(math.tau * r / .46))
        d = random.random()
        for i in range(n):
            if random.random() < .012:
                continue
            a = (i + d) / n * math.tau
            R = r + random.uniform(-.015, .015)
            (clair if r < 2.9 else fonce).bloc(R * math.cos(a), 2.4 + R * math.sin(a), -.08 + random.uniform(-.012, .008), math.tau * r / n - .035, .36, .08, a + math.pi / 2)
        r += .4
    bordure = Amas()
    for i in range(62):
        a = i / 62 * math.tau
        bordure.bloc(3.12 * math.cos(a), 2.4 + 3.12 * math.sin(a), -.07, .29, .1, .085, a + math.pi / 2)
    for k in range(24):
        y = -5.4 - k * .4
        for i in range(8):
            fonce.bloc(-1.5 + i * .43 + (.2 if k % 2 else 0) + random.uniform(-.02, .02), y, -.08 + random.uniform(-.01, .01), .39, .36, .08, random.uniform(-.04, .04))
    clair.fin('#dcc596', .022, .24)
    fonce.fin('#cbab74', .022, .3)
    bordure.fin(PIERRE, .02, .3)


def eglise():
    X, F = .3, 13.6 - 1.7
    pierres, tuiles, bois, cadre = (Amas() for _ in range(4))
    bloc(X, 13.6, 0, 2.6, 3.4, 2.6, CR)
    e = [(-1.15, 11.75, 2.55), (1.75, 11.75, 2.55), (1.75, 15.5, 2.55), (-1.15, 15.5, 2.55), (X, 11.75, 4.2), (X, 15.5, 4.2)]
    forme(e, [(0, 1, 4), (2, 3, 5), (1, 2, 5, 4), (3, 0, 4, 5), (3, 2, 1, 0)], BL, .05)
    for r in range(11):
        z = 2.62 + r * .145
        demi = 1.45 * (1 - (z - 2.55) / 1.65) - .05
        k = -demi + (.08 if r % 2 else 0)
        while k < demi:
            tuiles.boite((X + min(k + .07, demi), 11.735, z), (.075, 0, 0), (0, -.012, .1), (0, .018, 0))
            k += .16
    # la tour, ses chaînages de pierre et ses contreforts
    T, y0, d = 11.6, 10.85, .75
    bloc(X, T, 0, 1.5, 1.5, 5., CR)
    for i in range(24):
        for s in (-1, 1):
            w = .3 if i % 2 else .2
            pierres.bloc(X + s * (d - w / 2 + .02), y0 - .005, i * .205, w, .08, .185)
            pierres.bloc(X + s * (d + .005), y0 + w / 2 - .02, i * .205, .08, w, .185)
    for s in (-1, 1):
        for r, (w, h) in enumerate(((.34, .9), (.26, 1.5), (.18, 2.))):
            pierres.bloc(X + s * (d - .02), y0 - .04, 0, w, .5 - r * .13, h)
    for z, w in ((2.75, 1.62), (4.86, 1.72), (4.98, 1.84)):
        pierres.bloc(X, T, z, w, w, .11)
    # le beffroi : une baie, et la cloche derrière
    plaque([(-.27, 0), (.27, 0), (.27, .42)] + [(.27 * math.cos(a), .42 + .27 * math.sin(a)) for a in [i / 10 * math.pi for i in range(1, 10)]] + [(-.27, .42)], .12, '#1a1720', X, y0 - .005, 2.98, .0)
    tour([(0, .3), (.05, .3), (.08, .26), (.1, .12), (.16, .02), (.16, 0), (0, 0)], JA, X, y0 - .07, 3.08, lisse=.25)
    for i in range(9):
        a = i / 8 * math.pi
        pierres.boite((X + .32 * math.cos(a), y0 - .03, 3.4 + .32 * math.sin(a)), (.055 * math.cos(a), 0, .055 * math.sin(a)), (0, .06, 0), (-.055 * math.sin(a), 0, .055 * math.cos(a)))
    for s in (-1, 1):
        for i in range(3):
            pierres.bloc(X + s * .32, y0 - .03, 2.98 + i * .14, .1, .12, .13)
    # l'horloge et ses douze heures
    Z = 4.25
    tube((X, 10.86, Z), (X, 10.78, Z), .48, NO)
    tube((X, 10.8, Z), (X, 10.74, Z), .4, VITRE)
    anneau(X, 10.75, Z, .44, .045, BOISFONCE)
    for i in range(12):
        a = i / 12 * math.tau
        cadre.boite((X + .335 * math.sin(a), 10.73, Z + .335 * math.cos(a)), (.011 * math.cos(a), 0, -.011 * math.sin(a)), (0, .01, 0), (.036 * math.sin(a), 0, .036 * math.cos(a)))
    cadre.fin(NO, 0)
    fil([(X, 10.7, Z), (X, 10.7, Z + .28)], .025, NO)
    fil([(X, 10.7, Z), (X + .07, 10.7, Z + .17)], .025, NO)
    boule(X, 10.7, Z, .04, NO)
    # la flèche couverte de bardeaux, et le coq
    tube((X, T, 5.08), (X, T, 8.1), 1.2, RO, .02, 4).rotation_euler.z += math.pi / 4
    for r in range(19):
        k = 1 - (r + .2) / 19.6
        demi, z = 1.2 * .7071 * k + .02, 5.08 + 3.02 * (r + .3) / 19.6
        n = max(1, round(2 * demi / .17))
        w = demi / n
        for i in range(n):
            u = -demi + w * (2 * i + 1)
            for a, b, c in (((X + u, T - demi, z), (w * .94, 0, 0), (0, .034, .12)), ((X - demi, T + u, z), (0, w * .94, 0), (.034, 0, .12)), ((X + demi, T + u, z), (0, w * .94, 0), (-.034, 0, .12))):
                q = Vector(b).cross(Vector(c)).normalized() * .018
                bois.boite(a, b, c, q)
    bois.fin(RO, .008, .42)
    boule(X, T, 8.13, .09, JA, lisse=.25)
    fil([(X, T, 8.1), (X, T, 8.75)], .018, NO)
    fil([(X - .22, T, 8.45), (X + .22, T, 8.45)], .015, NO)
    plaque([(-.2, 0), (-.02, -.05), (.1, 0), (.16, .13), (.22, .15), (.16, .19), (.1, .2), (.04, .08), (-.06, .06), (-.14, .2), (-.24, .16)], .03, NO, X, T, 8.72, .004)
    # le portail
    arc = lambda r, h: [(-r, 0), (r, 0), (r, h)] + [(r * math.cos(i / 12 * math.pi), h + r * math.sin(i / 12 * math.pi)) for i in range(1, 12)] + [(-r, h)]
    plaque(arc(.44, .95), .08, PIERRE, X, 10.83, 0, .02)
    plaque(arc(.35, .95), .1, '#6e241b', X, 10.8, 0, .01)
    fer = Amas()
    for z in (.3, .85):
        for s in (-1, 1):
            fer.bloc(X + s * .19, 10.74, z, .28, .02, .035)
    fer.bloc(X, 10.74, .02, .02, .03, 1.24)
    fer.fin(NO, .004)
    for i in range(3):
        pierres.bloc(X, 10.66 - i * .17, -.05, 1.1 + i * .28, .3, .16 - i * .05)
    # deux vitraux sur la nef
    for s in (-1, 1):
        plaque([(x * .55, z * .7) for x, z in arc(.35, .95)], .08, NO, X + s * 1.02, 11.88, 1., .01)
        plaque([(x * .42, z * .62) for x, z in arc(.35, .95)], .06, VITRE, X + s * 1.02, 11.84, 1.04, .0)
    pierres.fin(PIERRE, .014, .35)
    tuiles.fin(BL, .01, .4)


def puits():
    a = deja()
    tour([(.0, 0), (.58, 0), (.58, .5), (.5, .52), (.5, .2), (0, .2)], '#5f5d60')
    p = Amas()
    for r in range(4):
        for i in range(14):
            t = (i + r % 2 / 2) / 14 * math.tau
            p.bloc(.6 * math.cos(t), .6 * math.sin(t), r * .135, .25, .14, .125, t + math.pi / 2)
    for i in range(12):
        t = i / 12 * math.tau
        p.bloc(.6 * math.cos(t), .6 * math.sin(t), .54, .3, .24, .09, t + math.pi / 2)
    p.fin(PIERRE, .022, .4)
    b, t = Amas(), Amas()
    for s in (-1, 1):
        b.bloc(s * .6, 0, .5, .1, .1, 1.02)
        b.poutre((s * .6, 0, 1.12), (s * .32, 0, 1.44), .035)
    b.fin(BOISFONCE, .012)
    tube((-.72, 0, 1.3), (.72, 0, 1.3), .055, BOIS)
    fil([(.72, 0, 1.3), (.84, 0, 1.3), (.84, -.16, 1.2), (.94, -.16, 1.2)], .02, NO)
    for i in range(6):
        anneau(0, 0, 0, .062, .016, '#c9b48a').matrix_world = Matrix.Translation((-.1 + i * .035, 0, 1.3)) @ Matrix.Rotation(math.pi / 2, 4, 'Y')
    tube((.06, -.05, 1.3), (.06, -.05, .92), .012, '#c9b48a')
    tour([(0, 0), (.1, 0), (.13, .2), (.11, .2), (.09, .03), (0, .03)], BOIS, .06, -.05, .68)
    fil([(-.07, -.05, .86), (.06, -.05, .97), (.19, -.05, .86)], .01, NO)
    forme([(-.85, -.55, 1.45), (.85, -.55, 1.45), (.85, .55, 1.45), (-.85, .55, 1.45), (-.85, 0, 1.95), (.85, 0, 1.95)], [(0, 1, 5, 4), (2, 3, 4, 5), (1, 2, 5), (3, 0, 4), (3, 2, 1, 0)], RO, .02)
    for s in (-1, 1):
        n = Vector((0, s * .5, .55)).normalized()
        u = Vector((0, -s * .55, .5)).normalized()
        for r in range(5):
            for i in range(10):
                t.boite(Vector((-.86 + i * .185 + (.06 if r % 2 else 0), s * .56, 1.44)) + u * (.07 + r * .15) + n * .03, (.085, 0, 0), u * .1 - n * .018, n * .017)
    t.fin(RO, .01, .42)
    deplace(a, -3.4, 4.6, 0, 1, .4)


def lanterne(x, y):
    tour([(0, 0), (.17, 0), (.17, .07), (.12, .1), (.1, .24), (.06, .3), (0, .3)], NO, x, y)
    tube((x, y, 0), (x, y, 1.92), .045, NO)
    boule(x, y, 1.1, .065, NO, (1, 1, .6))
    fil([(x - .2, y, 1.72), (x, y, 1.78), (x + .2, y, 1.72)], .018, NO)
    tour([(0, 0), (.09, 0), (.17, .07), (.17, .1), (0, .1)], NO, x, y, 1.9)
    bloc(x, y, 2., .24, .24, .32, VITRE, b=.03)
    b = Amas()
    for s in (-1, 1):
        for t in (-1, 1):
            b.bloc(x + s * .125, y + t * .125, 1.98, .03, .03, .36)
    b.fin(NO, .004)
    tube((x, y, 2.33), (x, y, 2.55), .24, NO, .03, 4)
    boule(x, y, 2.58, .04, NO)
    ampoule(x, y - .1, 2.1, 1, '#ffb43c', .15).name = 'lanterne'


def alentours():
    """ce qui fait qu'on y vit : des tonneaux, du bois, une charrette, un petit cimetière, des clôtures"""
    r = random.Random(5)
    bois, fer, pierre, paille, herbe, feuille = (Amas() for _ in range(6))

    def tonneau(x, y, z=0., e=1.):
        tour([(0, 0), (.2 * e, 0), (.25 * e, .2 * e), (.25 * e, .34 * e), (.2 * e, .54 * e), (.18 * e, .54 * e), (.18 * e, .51 * e), (0, .51 * e)], '#8a5a34', x, y, z, 24)
        for h in (.1, .43):
            tour([(.228 * e, h * e - .025), (.245 * e, h * e - .025), (.245 * e, h * e + .025), (.228 * e, h * e + .025)], '#3b3a40', x, y, z, 24)

    def caisse(x, y, c, rot, z=0.):
        bloc(x, y, z, c * .94, c * .94, c * .94, BOIS, rot)
        for k in range(4):
            a = rot + k * math.pi / 2
            for h in (0, c * .8):
                bois.bloc(x + math.sin(a) * c / 2, y - math.cos(a) * c / 2, z + h, c, .04, c * .2, a)
            for s in (-1, 1):
                bois.bloc(x + math.sin(a) * c / 2 + s * math.cos(a) * c * .42, y - math.cos(a) * c / 2 + s * math.sin(a) * c * .42, z, c * .16, .045, c, a)

    def citrouille(x, y, t):
        for i in range(9):
            a = i / 9 * math.tau
            boule(x + t * .42 * math.cos(a), y + t * .42 * math.sin(a), t * .62, t * .62, '#d0661f', (.75, .75, 1))
        fil([(x, y, t * 1.1), (x + .02, y, t * 1.4), (x + t * .3, y, t * 1.55)], t * .1, '#3f5a2c')

    def cloture(x, y, x2, y2):
        a, b = Vector((x, y, 0)), Vector((x2, y2, 0))
        d, n = b - a, max(1, int((b - a).length / .32))
        t = math.atan2(d.y, d.x)
        for i in range(n + 1):
            p = a + d * i / n
            h = r.uniform(.55, .72)
            bois.bloc(p.x, p.y, -.05, .13, .05, h, t, r.uniform(-.07, .07))
        for h in (.18, .42):
            m = (a + b) / 2
            bois.bloc(m.x, m.y + .04, h, d.length, .04, .07, t, r.uniform(-.01, .01))

    tonneau(-5.35, 5.15)
    tonneau(-5.75, 4.75, 0, .85)
    caisse(5.05, 5.35, .5, .3)
    caisse(5.5, 4.95, .4, -.2)
    caisse(5.12, 5.3, .32, .7, .47)
    tonneau(5.9, 5.3)
    # le tas de bûches
    for k, (n, z) in enumerate(((6, .09), (5, .25), (4, .41), (3, .57))):
        for i in range(n):
            x = -2. + (i - n / 2) * .19 - .1
            tube((x, 7.65 + r.uniform(-.03, .03), z), (x, 8.3, z), .09, '#7a5232', cotes=12)
            tube((x, 7.6, z), (x, 7.66, z), .072, '#d3aa74', cotes=12)
    # la charrette de foin
    a = deja()
    c = Amas()
    for i in range(7):
        c.bloc(-.62 + i * .207, 0, .5, .19, 1., .06)
    for s in (-1, 1):
        for h in (.58, .78):
            c.bloc(0, s * .5, h, 1.45, .05, .12)
        for i in range(4):
            c.bloc(-.66 + i * .44, s * .53, .5, .06, .05, .48)
        c.boite((1.25, s * .28, .42), (.62, 0, -.1), (0, .035, 0), (.01, 0, .035))
    c.fin(BOIS, .01, .4)
    for s in (-1, 1):
        anneau(-.1, s * .64, .42, .38, .045, BOISFONCE)
        for i in range(8):
            t = i / 8 * math.pi
            fil([(-.1 - .36 * math.cos(t), s * .64, .42 - .36 * math.sin(t)), (-.1 + .36 * math.cos(t), s * .64, .42 + .36 * math.sin(t))], .02, BOIS)
        boule(-.1, s * .67, .42, .07, NO)
    f = Amas()
    for i in range(420):
        x, y = r.uniform(-.66, .6), r.uniform(-.42, .42)
        h = .62 + .5 * max(0, 1 - (x / .85) ** 2 - (y / .6) ** 2) * r.uniform(.8, 1)
        q = Vector((r.uniform(-1, 1), r.uniform(-1, 1), r.uniform(-.35, .5))).normalized()
        n = q.cross(Vector((0, 0, 1))).normalized()
        f.boite((x, y, h), q * .15, n * .011, q.cross(n) * .011)
    f.fin('#d9ab4a', 0, .45)
    boule(0, 0, .55, .5, '#a97f30', (1.25, .85, .95))
    deplace(a, -6.35, .15, 0, .95, -.45)
    for x, y, t in ((6.15, .2, .3), (6.6, -.15, .22), (6.35, -.5, .17), (-3.95, 3.55, .16)):
        citrouille(x, y, t)
    # le banc
    for i in range(3):
        bois.bloc(4.35, 7.02 + i * .1, .34, 1.1, .085, .045, -.35)
    for s in (-1, 1):
        bois.bloc(4.35 + s * .42, 7.12 - s * .15, 0, .08, .3, .35, -.35)
    # le cimetière, au pied de l'église
    for i, (x, y, h, k) in enumerate(((-1.15, 10.35, .55, 0), (-1.75, 10.75, .48, 1), (-1.05, 11.05, .42, 0), (-2.05, 11.4, .5, 1), (1.75, 10.4, .5, 1), (2.15, 10.95, .55, 0), (1.55, 11.15, .4, 1))):
        t = r.uniform(-.13, .13)
        if k:
            q = deja()
            m = Amas()
            m.bloc(0, 0, 0, .1, .08, h * 1.35)
            m.bloc(0, 0, h * .85, .42, .08, .1)
            m.fin(BOISFONCE, .012)
            deplace(q, x, y, 0, 1, t).rotation_euler.y = t
        else:
            q = deja()
            plaque([(-.2, 0), (.2, 0), (.2, h * .7)] + [(.2 * math.cos(j / 10 * math.pi), h * .7 + .2 * math.sin(j / 10 * math.pi)) for j in range(1, 10)] + [(-.2, h * .7)], .11, PIERRE, 0, 0, 0, .02)
            bloc(0, -.06, h * .55, .2, .02, .03, '#4f4d50', b=0)
            bloc(0, -.06, h * .65, .03, .02, .16, '#4f4d50', b=0)
            deplace(q, x, y, 0, 1, t).rotation_euler.y = t
        herbe.cone(x + .15, y - .1, 0, .05, .16)
    for x0, x1 in ((-2.35, -.75), (1.35, 2.5)):
        n = int((x1 - x0) / .14)
        for i in range(n + 1):
            x = x0 + (x1 - x0) * i / n
            fer.bloc(x, 9.95, 0, .022, .022, .52)
            fer.cone(x, 9.95, .52, .026, .08, 4)
        for h in (.1, .42):
            fer.bloc((x0 + x1) / 2, 9.95, h, x1 - x0, .02, .025)
    # les clôtures et l'entrée du village
    for q in ((-8.6, -.9, -6.3, -3.1), (8.7, -.9, 6.4, -3.1), (-9.3, 5.7, -8.3, 7.6), (9.4, 5.7, 8.5, 7.5)):
        cloture(*q)
    a = deja()
    m = Amas()
    m.bloc(-.72, 0, -.1, .11, .11, 1.35)
    m.bloc(.72, 0, -.1, .11, .11, 1.3)
    for i in range(3):
        m.bloc(0, -.06, .66 + i * .165, 1.75 - .08 * (i % 2), .05, .155, 0, .012 * (i - 1))
    m.fin('#7a5232', .012, .4)
    t = bpy.data.curves.new('nom', 'FONT')
    t.body, t.size, t.extrude, t.align_x, t.align_y = 'BRUMEVAL', .3, .012, 'CENTER', 'CENTER'
    t.materials.append(matiere(CR))
    o = bpy.data.objects.new('nom', t)
    bpy.context.collection.objects.link(o)
    o.location, o.rotation_euler = (0, -.1, .905), (math.pi / 2, 0, 0)
    corneille(.55, 0, 1.16, .9)
    deplace(a, 4.75, -4.3, 0, 1, -.28)
    corneille(-3.1, 4.6, 1.97, 1., .5)
    corneille(5., 1.2, 2.6, .8, -.6)
    # l'herbe, les cailloux, les buissons
    for i in range(1500):
        t, d = r.uniform(0, math.tau), 7.75 + abs(r.gauss(0, 2.6))
        x, y = d * math.cos(t), 2.2 + d * math.sin(t)
        if abs(x) < 2.1 and y < -4:
            continue
        for j in range(3):
            herbe.cone(x + r.uniform(-.08, .08), y + r.uniform(-.08, .08), -.05, .03, r.uniform(.12, .32), 4, r.uniform(-.09, .09), r.uniform(-.06, .06))
    for i in range(70):
        t, d = r.uniform(0, math.tau), r.uniform(7.7, 10)
        k = r.uniform(.06, .2)
        x, y = d * math.cos(t), 2.2 + d * math.sin(t)
        if abs(x) > 2.1 or y > -4:
            pierre.bloc(x, y, -.05, k * 1.5, k, k * .9, r.uniform(0, 3), r.uniform(-.2, .2))
    for x, y in ((-9.4, 3.8), (9.6, 3.7), (-4.75, 8.9), (4.95, 9.), (-8.2, -2.2), (8.4, -2.4), (-1.9, 9.2)):
        for i in range(5):
            k = r.uniform(.18, .34)
            boule(x + r.uniform(-.4, .4), y + r.uniform(-.25, .25), k * .6, k, r.choice(('#1f6b4e', '#28785a', '#1b5c4a')))
    bois.fin('#8a5f3c', .008, .4)
    fer.fin(NO, 0, .1)
    pierre.fin(PIERRE, .03, .4)
    herbe.fin('#2f8055', 0, .45)
    for x, y, h, g in ((-10.2, -.6, 5.2, 3), (10.4, -.9, 5., 8), (-2.75, 12.4, 3.4, 5), (3.3, 12.9, 3.8, 11)):
        arbre_mort(x, y, h, g)


def corneille(x, y, z, e=1., rot=0.):
    a = deja()
    boule(0, 0, .1, .1, NO, (.8, 1.35, .85), (.35, 0, 0))
    boule(0, -.12, .21, .065, NO)
    tube((0, -.17, .21), (0, -.27, .19), .024, '#7d7468', .003, 8)
    plaque([(-.045, 0), (.045, 0), (.06, -.2), (-.06, -.2)][::-1], .03, NO, 0, .16, .12, .005).rotation_euler.x = 0
    for s in (-1, 1):
        boule(s * .045, -.165, .23, .011, JA, brille=1.6)
        tube((s * .035, 0, 0), (s * .035, 0, .05), .008, NO, cotes=6)
    return deplace(a, x, y, z, e, rot)


def village():
    global VITRE
    neuf()
    BRUME.update(de=17, a=62, max=.93)
    VITRE = matiere('#ffb43c', brille=1)
    random.seed(11)
    # la place et les collines
    tour([(0, -.3), (60, -.3), (60, -.04), (0, -.04)], '#3f8a5c', 0, 14, n=96)
    tour([(0, -.09), (7.7, -.09), (7.6, -.035), (0, -.035)], '#8a7350', 0, 2.2, n=96)
    paver()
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
    eglise()
    puits()
    # les lanternes de la place
    for x, y in ((-4.9, 1.2), (5., 1.2), (3.2, 5.6)):
        lanterne(x, y)
    alentours()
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
            if nom == 'lune':  # ses mers, à peine plus sombres
                q, l = m.node_tree.nodes, m.node_tree.links
                t, b, r, v = q.new('ShaderNodeTexCoord'), q.new('ShaderNodeTexNoise'), q.new('ShaderNodeMapRange'), q.new('ShaderNodeVectorMath')
                b.inputs['Scale'].default_value, b.inputs['Detail'].default_value = .19, 5
                r.inputs['From Min'].default_value, r.inputs['From Max'].default_value, r.inputs['To Min'].default_value, r.inputs['To Max'].default_value = .4, .56, .68, 1.1
                v.operation = 'SCALE'
                v.inputs[0].default_value = lin(coul)[:3]
                l.new(t.outputs['Object'], b.inputs['Vector']); l.new(b.outputs[0], r.inputs['Value']); l.new(r.outputs[0], v.inputs['Scale']); l.new(v.outputs[0], q['peinture'].inputs[0])
    # des nuages en lames de papier, de la couleur de la brume
    t = bpy.data.materials.new('nuage')
    t.use_nodes = True
    t.node_tree.nodes.clear()
    e = t.node_tree.nodes.new('ShaderNodeEmission')
    e.name = 'nuage'
    t.node_tree.links.new(e.outputs[0], t.node_tree.nodes.new('ShaderNodeOutputMaterial').inputs[0])
    for x, z, l, h in NUAGES:
        for dx, dz, k in ((0, 0, 1), (l * .3, h * 1.1, .6), (-l * .35, -h * 1., .55)):
            o = boule(x + dx, 112, z + dz, 1, t, (l * k, .2, h * k))
            o.visible_diffuse = o.visible_shadow = o.visible_glossy = False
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
        e = m.node_tree.nodes.get('nuage')
        if e:
            e.inputs[0].default_value = tuple(x * .55 + y * .45 for x, y in zip(c('brume'), c('haut')))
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
    reglages(1280, 720, 12)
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
