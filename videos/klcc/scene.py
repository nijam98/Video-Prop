"""Pembinaan Menara Berkembar KLCC: babak 3D prosedur (Blender / Cycles).

  python scene.py --frames 0:768 --out frames          render penuh
  python scene.py --frames 384 --scale 50 --out test   satu bingkai pratonton
"""
import argparse, math, os, random, sys, time
import bpy
import numpy as np
from mathutils import Vector

FPS, DUR = 24, 40.0             # DUR = masa cerita; tempo sebenar dibahagi TEMPO
TEMPO = 1.25                   # 40 s cerita -> 32 s video (768 bingkai)
TX = 50.0                      # jarak pusat menara dari paksi tengah
FLOORS, H = 88, 365.0 / 88     # 88 tingkat, puncak menara 451.9 m
BRIDGE_Z = 170.0
rng = random.Random(88)
nrng = np.random.default_rng(88)
scene = bpy.context.scene


# ---------------------------------------------------------------- pembantu
def clamp(x, a=0.0, b=1.0):
    return max(a, min(b, x))


def ease(x):
    x = clamp(x)
    return x * x * (3 - 2 * x)


def ramp(t, a, b):
    return ease((t - a) / (b - a))


def keyed(keys, t):
    ts = [k[0] for k in keys]
    v = np.array([k[1] for k in keys], float)
    if v.ndim == 1:
        return float(np.interp(t, ts, v))
    return tuple(float(np.interp(t, ts, v[:, i])) for i in range(v.shape[1]))


def spline(keys, t):
    """Catmull-Rom tak seragam (Hermite) supaya laluan drone licin."""
    ts = [k[0] for k in keys]
    vs = [k[1] for k in keys]
    if t <= ts[0]:
        return vs[0]
    if t >= ts[-1]:
        return vs[-1]
    n = len(ts)
    i = max(j for j in range(n - 1) if ts[j] <= t)

    def m(j):
        if j == 0:
            return (vs[1] - vs[0]) / (ts[1] - ts[0])
        if j == n - 1:
            return (vs[-1] - vs[-2]) / (ts[-1] - ts[-2])
        return (vs[j + 1] - vs[j - 1]) / (ts[j + 1] - ts[j - 1])
    h = ts[i + 1] - ts[i]
    s = (t - ts[i]) / h
    return ((2*s**3 - 3*s**2 + 1) * vs[i] + (s**3 - 2*s**2 + s) * h * m(i)
            + (-2*s**3 + 3*s**2) * vs[i + 1] + (s**3 - s**2) * h * m(i + 1))


# ---------------------------------------------------------------- nod bahan
class NT:
    """Pembungkus kecil untuk menulis graf nod sebagai ungkapan."""
    def __init__(self, tree):
        self.t = tree

    def n(self, kind, props=None, **inp):
        nd = self.t.nodes.new(kind)
        for k, v in (props or {}).items():
            setattr(nd, k, v)
        for k, v in inp.items():
            key = int(k[1:]) if k[0] == 'i' and k[1:].isdigit() else k.replace('_', ' ')
            self.link(v, nd.inputs[key])
        return nd

    def link(self, v, sock):
        if isinstance(v, bpy.types.NodeSocket):
            self.t.links.new(v, sock)
        elif isinstance(v, bpy.types.Node):
            self.t.links.new(v.outputs[0], sock)
        elif v is not None:
            if sock.type == 'RGBA' and len(v) == 3:
                v = (*v, 1)
            sock.default_value = v

    def m(self, op, a, b=0.0, c=0.0, cl=False):
        nd = self.t.nodes.new('ShaderNodeMath')
        nd.operation, nd.use_clamp = op, cl
        for v, s in zip((a, b, c), nd.inputs):
            self.link(v, s)
        return nd.outputs[0]

    def vm(self, op, a, b=(0, 0, 0)):
        nd = self.t.nodes.new('ShaderNodeVectorMath')
        nd.operation = op
        self.link(a, nd.inputs[0])
        if op == 'SCALE':
            self.link(b, nd.inputs['Scale'])
        else:
            self.link(b, nd.inputs[1])
        return nd.outputs['Value' if op in ('DOT_PRODUCT', 'LENGTH') else 'Vector']

    def mix(self, f, a, b, mode='MIX'):
        nd = self.t.nodes.new('ShaderNodeMix')
        nd.data_type, nd.blend_type = 'RGBA', mode
        self.link(f, nd.inputs[0])
        self.link(a, nd.inputs[6])
        self.link(b, nd.inputs[7])
        return nd.outputs[2]

    def step(self, x, a, b):
        nd = self.t.nodes.new('ShaderNodeMapRange')
        nd.interpolation_type = 'SMOOTHSTEP'
        for v, s in zip((x, a, b, 0.0, 1.0), nd.inputs):
            self.link(v, s)
        return nd.outputs[0]

    def noise(self, vec, scale, detail=3, rough=.55):
        return self.n('ShaderNodeTexNoise', Vector=vec, Scale=scale, Detail=detail,
                      Roughness=rough).outputs[0]

    def sep(self, v):
        return self.n('ShaderNodeSeparateXYZ', i0=v).outputs

    def comb(self, x, y, z=0.0):
        return self.n('ShaderNodeCombineXYZ', i0=x, i1=y, i2=z).outputs[0]


GV = {}


def make_globals():
    g = bpy.data.node_groups.new('G', 'ShaderNodeTree')
    o = g.nodes.new('NodeGroupOutput')
    for name, kind, d in [('night', 'F', 0.), ('finish', 'F', 0.), ('time', 'F', 0.), ('dusk', 'F', 0.),
                          ('horizon', 'C', (.6, .7, .8)), ('zenith', 'C', (.1, .3, .6)),
                          ('glow', 'C', (1, .8, .6)), ('cloud', 'C', (1, 1, 1)), ('sun', 'V', (0, 0, 1))]:
        st = {'F': 'NodeSocketFloat', 'C': 'NodeSocketColor', 'V': 'NodeSocketVector'}[kind]
        g.interface.new_socket(name, in_out='OUTPUT', socket_type=st)
        if kind == 'F':
            nd = g.nodes.new('ShaderNodeValue')
            nd.outputs[0].default_value = d
            GV[name] = nd.outputs[0]
            src = nd.outputs[0]
        else:
            nd = g.nodes.new('ShaderNodeCombineXYZ')
            for i in range(3):
                nd.inputs[i].default_value = d[i]
            GV[name] = nd.inputs
            src = nd.outputs[0]
        g.links.new(src, o.inputs[name])
    return g


def setg(name, v):
    s = GV[name]
    if isinstance(v, (int, float)):
        s.default_value = v
    else:
        for i in range(3):
            s[i].default_value = v[i]


def gl(nt, name):
    nd = nt.t.nodes.get('GLOB')
    if nd is None:
        nd = nt.t.nodes.new('ShaderNodeGroup')
        nd.node_tree, nd.name = G, 'GLOB'
    return nd.outputs[name]


def make_sky():
    g = bpy.data.node_groups.new('Sky', 'ShaderNodeTree')
    g.interface.new_socket('Dir', in_out='INPUT', socket_type='NodeSocketVector')
    g.interface.new_socket('Color', in_out='OUTPUT', socket_type='NodeSocketColor')
    nt = NT(g)
    d = g.nodes.new('NodeGroupInput').outputs[0]
    z = nt.m('MAXIMUM', nt.sep(d)[2], 0.0)
    base = nt.mix(nt.m('POWER', z, .5), gl(nt, 'horizon'), gl(nt, 'zenith'))
    c = nt.m('MAXIMUM', nt.vm('DOT_PRODUCT', d, gl(nt, 'sun')), 0.0)
    amt = nt.m('ADD', nt.m('MULTIPLY', nt.m('POWER', c, 5.), .28),
               nt.m('MULTIPLY', nt.m('POWER', c, 60.), .7))
    glow = nt.vm('SCALE', gl(nt, 'glow'), amt)
    nt.n('NodeGroupOutput', i0=nt.vm('ADD', base, glow))
    return g


def make_haze():
    """Jerebu udara mengikut jarak kamera; warnanya ikut ufuk."""
    g = bpy.data.node_groups.new('Haze', 'ShaderNodeTree')
    g.interface.new_socket('S', in_out='INPUT', socket_type='NodeSocketShader')
    g.interface.new_socket('S', in_out='OUTPUT', socket_type='NodeSocketShader')
    nt = NT(g)
    s = g.nodes.new('NodeGroupInput').outputs[0]
    lp = nt.n('ShaderNodeLightPath')
    dist = nt.n('ShaderNodeCameraData').outputs['View Distance']
    f = nt.m('SUBTRACT', 1., nt.m('EXPONENT', nt.m('MULTIPLY', nt.m('MAXIMUM', nt.m('SUBTRACT', dist, 300.), 0.), -1/4200.)))
    f = nt.m('MULTIPLY', nt.m('MULTIPLY', f, .97), lp.outputs['Is Camera Ray'])
    inc = nt.n('ShaderNodeNewGeometry').outputs['Incoming']
    x = nt.sep(inc)
    flat = nt.vm('NORMALIZE', nt.comb(nt.m('MULTIPLY', x[0], -1.), nt.m('MULTIPLY', x[1], -1.), 0.02))
    sky = g.nodes.new('ShaderNodeGroup')
    sky.node_tree = SKY
    nt.link(flat, sky.inputs[0])
    em = nt.n('ShaderNodeEmission', Color=sky.outputs[0], Strength=nt.m('MULTIPLY_ADD', gl(nt, 'dusk'), -.35, .84))
    nt.n('NodeGroupOutput', i0=nt.n('ShaderNodeMixShader', i0=f, i1=s, i2=em))
    return g


def material(name, build, sample_emission=False):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    t = m.node_tree
    t.nodes.clear()
    nt = NT(t)
    sh = build(nt)
    hz = t.nodes.new('ShaderNodeGroup')
    hz.node_tree = HAZE
    nt.link(sh, hz.inputs[0])
    nt.n('ShaderNodeOutputMaterial', i0=hz.outputs[0])
    m.cycles.emission_sampling = 'AUTO' if sample_emission else 'NONE'
    return m


def pbsdf(nt, col, rough=.6, metal=0., spec=.5, emit=None, es=0., normal=None, alpha=None):
    b = nt.n('ShaderNodeBsdfPrincipled', Base_Color=col, Roughness=rough, Metallic=metal)
    nt.link(spec, b.inputs['Specular IOR Level'])
    if emit is not None:
        nt.link(emit, b.inputs['Emission Color'])
        nt.link(es, b.inputs['Emission Strength'])
    if normal is not None:
        nt.link(normal, b.inputs['Normal'])
    if alpha is not None:
        nt.link(alpha, b.inputs['Alpha'])
    return b


def simple(name, col, rough=.7, metal=0., var=.25, scale=.4):
    def b(nt):
        p = nt.n('ShaderNodeNewGeometry').outputs['Position']
        k = nt.m('MULTIPLY_ADD', nt.noise(p, scale), var * 2, 1 - var)
        return pbsdf(nt, nt.vm('SCALE', col, k), rough, metal)
    return material(name, b)


def m_steel(nt):
    uv = nt.sep(nt.n('ShaderNodeUVMap').outputs[0])
    geo = nt.n('ShaderNodeNewGeometry')
    pz = nt.sep(geo.outputs['Position'])[2]
    cell = nt.comb(nt.m('FLOOR', nt.m('DIVIDE', uv[0], 1.4)), nt.m('FLOOR', nt.m('DIVIDE', pz, H)))
    r = nt.n('ShaderNodeTexWhiteNoise', {'noise_dimensions': '2D'}, Vector=cell).outputs[0]
    col = nt.vm('SCALE', (.74, .76, .78), nt.m('MULTIPLY_ADD', r, .14, .92))
    # lampu limpah malam: terang di pangkal setiap undur, pudar ke atas
    tier = 0.
    for z0, z1 in [(0, 60), (60, 73), (73, 82), (82, 85), (85, 107)]:
        a, b = z0 * H, z1 * H
        inr = nt.m('MULTIPLY', nt.m('GREATER_THAN', pz, a - .1), nt.m('LESS_THAN', pz, b - .1))
        span = min(b - a, 150)
        fall = nt.m('EXPONENT', nt.m('MULTIPLY', nt.m('SUBTRACT', pz, a), -1.1 / span))
        tier = nt.m('ADD', tier, nt.m('MULTIPLY', inr, nt.m('ADD', nt.m('MULTIPLY', fall, 1.05), .10)))
    nz = nt.sep(geo.outputs['Normal'])[2]
    up = nt.m('MULTIPLY_ADD', nz, -.6, .55, cl=True)
    es = nt.m('MULTIPLY', nt.m('MULTIPLY', tier, up), nt.m('MULTIPLY', gl(nt, 'night'), .85))
    return pbsdf(nt, col, nt.m('MULTIPLY_ADD', r, .12, .28), .62, .5, (1., .93, .79), es)


def m_glass(nt):
    uv = nt.sep(nt.n('ShaderNodeUVMap').outputs[0])
    pz = nt.sep(nt.n('ShaderNodeNewGeometry').outputs['Position'])[2]
    u = nt.m('DIVIDE', uv[0], 1.4)
    mull = nt.m('LESS_THAN', nt.m('FRACT', u), .09)
    oi = nt.n('ShaderNodeObjectInfo')
    cell = nt.comb(nt.m('FLOOR', nt.m('DIVIDE', u, 3.)), nt.m('FLOOR', nt.m('DIVIDE', pz, H)),
                   nt.sep(oi.outputs['Location'])[0])
    wn = nt.n('ShaderNodeTexWhiteNoise', {'noise_dimensions': '3D'}, Vector=cell)
    lit = nt.m('MULTIPLY', nt.m('MULTIPLY_ADD', nt.step(wn.outputs[0], .55, .95), .8, .12), nt.m('SUBTRACT', 1., mull))
    es = nt.m('MULTIPLY', nt.m('MULTIPLY', lit, gl(nt, 'night')), .42)
    col = nt.mix(mull, (.035, .06, .075), (.5, .52, .54))
    return pbsdf(nt, col, nt.m('MULTIPLY_ADD', mull, .25, .07), nt.m('MULTIPLY_ADD', mull, .5, .35), .8,
                 (1., .83, .56), es)


def m_city(nt):
    uv = nt.sep(nt.n('ShaderNodeUVMap').outputs[0])
    at = nt.n('ShaderNodeAttribute', {'attribute_name': 'bcol'})
    r = at.outputs['Alpha']
    u, v = nt.m('DIVIDE', uv[0], 3.3), nt.m('DIVIDE', uv[1], 3.6)
    fu, fv = nt.m('FRACT', u), nt.m('FRACT', v)
    w = nt.m('MULTIPLY', nt.m('GREATER_THAN', fu, .2), nt.m('LESS_THAN', fu, .84))
    w = nt.m('MAXIMUM', w, nt.m('GREATER_THAN', r, .6))
    w = nt.m('MULTIPLY', w, nt.m('MULTIPLY', nt.m('GREATER_THAN', fv, .32), nt.m('LESS_THAN', fv, .86)))
    cell = nt.comb(nt.m('FLOOR', u), nt.m('FLOOR', v), nt.m('MULTIPLY', r, 977.))
    wn = nt.n('ShaderNodeTexWhiteNoise', {'noise_dimensions': '3D'}, Vector=cell)
    on = nt.m('MULTIPLY', nt.m('GREATER_THAN', wn.outputs[0], .66), nt.m('MULTIPLY_ADD', nt.sep(wn.outputs[1])[1], .9, .1))
    es = nt.m('MULTIPLY', nt.m('MULTIPLY', w, on), nt.m('MULTIPLY', gl(nt, 'night'), .95))
    pos = nt.n('ShaderNodeNewGeometry').outputs['Position']
    grime = nt.m('MULTIPLY_ADD', nt.noise(pos, .06, 4), .5, .72)
    col = nt.mix(w, nt.vm('SCALE', at.outputs['Color'], grime), (.05, .075, .09))
    warm = nt.mix(wn.outputs[1], (1., .66, .32), (.85, .92, 1.))
    warm = nt.mix(.55, warm, (1., .74, .42))
    return pbsdf(nt, col, nt.m('MULTIPLY_ADD', w, -.5, .7), 0., .5, warm, es)


def m_flatattr(nt):
    at = nt.n('ShaderNodeAttribute', {'attribute_name': 'bcol'})
    pos = nt.n('ShaderNodeNewGeometry').outputs['Position']
    return pbsdf(nt, nt.vm('SCALE', at.outputs['Color'], nt.m('MULTIPLY_ADD', nt.noise(pos, .12, 4), .7, .62)), .85)


def m_ground(nt):
    pos = nt.n('ShaderNodeNewGeometry').outputs['Position']
    a, b = nt.noise(pos, .012, 5), nt.noise(pos, .11, 4)
    c = nt.mix(nt.step(a, .42, .56), (.055, .095, .028), (.17, .165, .15))
    return pbsdf(nt, nt.vm('SCALE', c, nt.m('MULTIPLY_ADD', b, .8, .6)), .92)


def m_road(nt):
    uv = nt.sep(nt.n('ShaderNodeUVMap').outputs[0])     # u merentas (-1..1), v sepanjang (m)
    pos = nt.n('ShaderNodeNewGeometry').outputs['Position']
    au = nt.m('ABSOLUTE', uv[0])
    dash = nt.m('GREATER_THAN', nt.m('FRACT', nt.m('DIVIDE', uv[1], 9.)), .55)
    lane = nt.m('MULTIPLY', dash, nt.m('LESS_THAN', nt.m('ABSOLUTE', nt.m('SUBTRACT', au, .42)), .016))
    mid = nt.m('LESS_THAN', au, .035)
    kerb = nt.m('GREATER_THAN', au, .84)
    c = nt.vm('SCALE', (.052, .053, .056), nt.m('MULTIPLY_ADD', nt.noise(pos, .2), .7, .65))
    c = nt.mix(lane, c, (.6, .6, .58))
    c = nt.mix(mid, c, (.10, .15, .05))
    c = nt.mix(kerb, c, (.27, .26, .24))
    # lampu jalan: tompok hangat setiap 34 m
    q = nt.m('SUBTRACT', nt.m('FRACT', nt.m('DIVIDE', uv[1], 34.)), .5)
    pool = nt.m('EXPONENT', nt.m('MULTIPLY', nt.m('MULTIPLY', q, q), -14.))
    return pbsdf(nt, c, .8, 0., .4, (1., .56, .2), nt.m('MULTIPLY', nt.m('MULTIPLY', pool, .20), gl(nt, 'night')))


def m_site(nt):
    pos = nt.n('ShaderNodeNewGeometry').outputs['Position']
    p = nt.sep(pos)
    a, b = nt.noise(pos, .03, 6), nt.noise(pos, .35, 5)
    soil = nt.mix(nt.step(a, .35, .65), (.36, .155, .062), (.50, .27, .13))
    soil = nt.vm('SCALE', soil, nt.m('MULTIPLY_ADD', b, .9, .5))
    # lorong tayar basah
    wv = nt.n('ShaderNodeTexWave', Vector=nt.vm('SCALE', pos, .02), Scale=1.6, Distortion=9., Detail=3.).outputs[1]
    soil = nt.mix(nt.m('MULTIPLY', nt.step(wv, .86, .99), .16), soil, (.20, .09, .042))
    grass = nt.vm('SCALE', nt.mix(nt.noise(pos, .05, 4), (.045, .13, .022), (.10, .20, .04)), nt.m('MULTIPLY_ADD', b, .6, .7))
    pw = nt.n('ShaderNodeTexWave', Vector=nt.vm('SCALE', pos, .01), Scale=.9, Distortion=5., Detail=.0).outputs[1]
    grass = nt.mix(nt.step(pw, .972, .985), grass, (.46, .40, .33))
    # plaza berturap di sekeliling menara
    chk = nt.n('ShaderNodeTexChecker', Vector=pos, Scale=.16, Color1=(.36, .34, .32, 1), Color2=(.31, .29, .27, 1)).outputs[0]
    plaza = nt.m('LESS_THAN', p[1], 132.)
    done = nt.mix(plaza, grass, chk)
    f = nt.step(nt.m('ADD', nt.m('MULTIPLY', gl(nt, 'finish'), 1.5), nt.m('SUBTRACT', a, 1.)), 0., .16)
    es = nt.m('MULTIPLY', nt.m('MULTIPLY', plaza, gl(nt, 'night')), .045)
    bump = nt.n('ShaderNodeBump', Strength=.5, Distance=1.2, Height=nt.m('MULTIPLY', b, nt.m('SUBTRACT', 1., f))).outputs[0]
    return pbsdf(nt, nt.mix(f, soil, done), .9, 0., .3, (1., .74, .42), es, bump)


def m_leaf(nt):
    r = nt.n('ShaderNodeObjectInfo').outputs['Random']
    pos = nt.n('ShaderNodeNewGeometry').outputs['Position']
    c = nt.mix(r, (.028, .075, .014), (.085, .15, .03))
    c = nt.vm('SCALE', c, nt.m('MULTIPLY_ADD', nt.noise(pos, .7, 3), 1.5, .3))
    bump = nt.n('ShaderNodeBump', Strength=.9, Distance=.8, Height=nt.noise(pos, 1.3, 3)).outputs[0]
    return pbsdf(nt, c, .75, 0., .25, normal=bump)


def m_hill(nt):
    pos = nt.n('ShaderNodeNewGeometry').outputs['Position']
    c = nt.vm('SCALE', (.035, .075, .028), nt.m('MULTIPLY_ADD', nt.noise(pos, .01, 6), 1.2, .4))
    return pbsdf(nt, c, .95)


def m_net(nt):
    uv = nt.n('ShaderNodeUVMap').outputs[0]
    u = nt.sep(uv)
    seam = nt.m('MAXIMUM', nt.m('LESS_THAN', nt.m('FRACT', nt.m('DIVIDE', u[0], 3.)), .06),
                nt.m('LESS_THAN', nt.m('FRACT', nt.m('DIVIDE', u[1], 4.1)), .05))
    c = nt.vm('SCALE', nt.mix(seam, (.03, .30, .22), (.75, .62, .10)), nt.m('MULTIPLY_ADD', nt.noise(uv, .5), .8, .6))
    return pbsdf(nt, c, .85, alpha=nt.m('MULTIPLY_ADD', seam, .2, .80))


def m_water(nt):
    pos = nt.n('ShaderNodeNewGeometry').outputs['Position']
    off = nt.vm('ADD', pos, nt.comb(0., 0., nt.m('MULTIPLY', gl(nt, 'time'), 3.)))
    bump = nt.n('ShaderNodeBump', Strength=.10, Distance=.5, Height=nt.noise(off, .45, 3)).outputs[0]
    return pbsdf(nt, (.012, .045, .05), .05, 0., .8, normal=bump)


def m_car(nt):
    r = nt.n('ShaderNodeObjectInfo').outputs['Random']
    cr = nt.n('ShaderNodeValToRGB', Fac=r)
    e = cr.color_ramp
    e.interpolation = 'CONSTANT'
    cols = [(.75, .75, .75), (.05, .05, .055), (.42, .43, .45), (.45, .03, .02), (.7, .7, .68), (.04, .10, .3), (.65, .35, .02)]
    e.elements[0].color = (*cols[0], 1)
    e.elements[1].position, e.elements[1].color = 1 / 7, (*cols[1], 1)
    for i, c in enumerate(cols[2:], 2):
        e.elements.new(i / 7).color = (*c, 1)
    return pbsdf(nt, cr.outputs[0], .3, .2)


def lamp(col, day, night):
    def b(nt):
        s = nt.m('MULTIPLY_ADD', gl(nt, 'night'), night - day, day)
        em = nt.n('ShaderNodeEmission', Color=col, Strength=s)
        return nt.n('ShaderNodeMixShader', i0=nt.m('MULTIPLY_ADD', gl(nt, 'night'), .85, .0 if day == 0 else .15),
                    i1=nt.n('ShaderNodeBsdfTransparent') if day == 0 else pbsdf(nt, col, .4), i2=em)
    return b


def m_jet(nt):
    em = nt.n('ShaderNodeEmission', Color=(.75, .88, 1.), Strength=nt.m('MULTIPLY_ADD', gl(nt, 'night'), 1.3, .0))
    d = nt.n('ShaderNodeBsdfDiffuse', Color=(.9, .93, .95))
    s = nt.n('ShaderNodeAddShader', i0=em, i1=d)
    return nt.n('ShaderNodeMixShader', i0=.30, i1=nt.n('ShaderNodeBsdfTransparent'), i2=s)


# ---------------------------------------------------------------- geometri
class Mesh:
    """Pengumpul poligon: verteks, muka, uv, warna, bahan."""
    def __init__(self):
        self.v, self.f, self.uv, self.c, self.mi = [], [], [], [], []

    def quad(self, pts, uv=None, col=(1, 1, 1, 0), mi=0):
        b = len(self.v)
        self.v += [tuple(p) for p in pts]
        self.f.append(tuple(range(b, b + len(pts))))
        self.uv += uv or [(0, 0)] * len(pts)
        self.c += [col] * len(pts)
        self.mi.append(mi)

    def box(self, c, s, rot=0., col=(1, 1, 1, 0), mi=0, top=None, bottom=False):
        """c = pusat tapak; s = saiz; uv dinding dalam meter."""
        cx, cy, cz = c
        hx, hy, h = s[0] / 2, s[1] / 2, s[2]
        ca, sa = math.cos(rot), math.sin(rot)
        p = [(cx + x * ca - y * sa, cy + x * sa + y * ca) for x, y in ((-hx, -hy), (hx, -hy), (hx, hy), (-hx, hy))]
        u = 0.
        for i in range(4):
            a, b = p[i], p[(i + 1) % 4]
            L = s[0] if i % 2 == 0 else s[1]
            self.quad([(*a, cz), (*b, cz), (*b, cz + h), (*a, cz + h)], [(u, 0), (u + L, 0), (u + L, h), (u, h)], col, mi)
            u += L
        self.quad([(*q, cz + h) for q in p], None, col, mi if top is None else top)
        if bottom:
            self.quad([(*q, cz) for q in reversed(p)], None, col, mi)

    def beam(self, a, b, w, mi=0, col=(1, 1, 1, 0), sides=4):
        a, b = Vector(a), Vector(b)
        d = (b - a).normalized()
        x = d.cross(Vector((0, 0, 1)) if abs(d.z) < .95 else Vector((1, 0, 0))).normalized()
        y = d.cross(x)
        ring = [(x * math.cos(k) + y * math.sin(k)) * w for k in
                [2 * math.pi * (i + .5) / sides for i in range(sides)]]
        for i in range(sides):
            r0, r1 = ring[i], ring[(i + 1) % sides]
            self.quad([a + r1, a + r0, b + r0, b + r1], None, col, mi)

    def lathe(self, prof, n=24, c=(0, 0), mi=0, col=(1, 1, 1, 0)):
        for (r0, z0), (r1, z1) in zip(prof, prof[1:]):
            for i in range(n):
                a, b = 2 * math.pi * i / n, 2 * math.pi * (i + 1) / n
                f = lambda r, k, z: (c[0] + r * math.cos(k), c[1] + r * math.sin(k), z)
                self.quad([f(r0, a, z0), f(r0, b, z0), f(r1, b, z1), f(r1, a, z1)],
                          [(a * r0, z0), (b * r0, z0), (b * r1, z1), (a * r1, z1)], col, mi)

    def data(self, name, mats, smooth=False):
        me = bpy.data.meshes.new(name)
        me.from_pydata(self.v, [], self.f)
        for m in mats:
            me.materials.append(m)
        me.polygons.foreach_set('material_index', self.mi)
        me.uv_layers.new(name='UVMap').data.foreach_set('uv', np.array(self.uv, np.float32).ravel())
        a = me.color_attributes.new('bcol', 'FLOAT_COLOR', 'CORNER')
        a.data.foreach_set('color', np.array(self.c, np.float32).ravel())
        if smooth:
            me.polygons.foreach_set('use_smooth', [True] * len(me.polygons))
        me.update()
        return me


def add(me, name=None, loc=(0, 0, 0), parent=None, rz=0.):
    o = bpy.data.objects.new(name or me.name, me)
    scene.collection.objects.link(o)
    o.location, o.parent = loc, parent
    o.rotation_euler[2] = rz
    return o


def show(o, on):
    if o.hide_render == on:
        o.hide_render = not on


def star(R=1., n=192):
    """Rub el Hizb (dua segi empat bertindih) + lapan separuh bulatan."""
    P = []
    ci, rl = .775 * R, .165 * R
    for i in range(n):
        th = 2 * math.pi * i / n
        r = max(R * math.cos(math.pi / 4) / math.cos((th - o) % (math.pi / 2) - math.pi / 4) for o in (0, math.pi / 4))
        ph = (th % (math.pi / 4)) - math.pi / 8
        k = rl**2 - (ci * math.sin(ph))**2
        if k > 0:
            r = max(r, ci * math.cos(ph) + math.sqrt(k))
        P.append((r * math.cos(th), r * math.sin(th)))
    return P


def circle(R, n=72):
    return [(R * math.cos(2 * math.pi * i / n), R * math.sin(2 * math.pi * i / n)) for i in range(n)]


def offset(P, d):
    out = []
    n = len(P)
    for i in range(n):
        ax, ay = P[i - 1]
        bx, by = P[(i + 1) % n]
        tx, ty = bx - ax, by - ay
        L = math.hypot(tx, ty) or 1
        out.append((P[i][0] + ty / L * d, P[i][1] - tx / L * d))
    return out


PROFILE = [(0, 0, 0), (0, 1.2, 0), (-.35, 1.2, 0), (-.35, 3.25, 1), (.62, 3.12, 0), (.72, 3.34, 0), (0, 3.6, 0), (0, H, 0)]


def facade(P, h=H, prof=PROFILE, cap=True, capmi=0):
    m = Mesh()
    k = h / H
    rings = [(offset(P, d) if d else P, z * k) for d, z, _ in prof]
    n = len(P)
    arc = [0.]
    for i in range(n):
        arc.append(arc[-1] + math.dist(P[i], P[(i + 1) % n]))
    for j in range(len(prof) - 1):
        (A, za), (B, zb), mi = rings[j], rings[j + 1], prof[j + 1][2]
        for i in range(n):
            q = (i + 1) % n
            m.quad([(*A[i], za), (*A[q], za), (*B[q], zb), (*B[i], zb)],
                   [(arc[i], za), (arc[i + 1], za), (arc[i + 1], zb), (arc[i], zb)], mi=mi)
    if cap:
        m.quad([(*p, h) for p in P], mi=capmi)
    return m


def prism(m, P, z0, z1, mi=0):
    n = len(P)
    for i in range(n):
        q = (i + 1) % n
        m.quad([(*P[i], z0), (*P[q], z0), (*P[q], z1), (*P[i], z1)], mi=mi)
    m.quad([(*p, z1) for p in P], mi=mi)
    m.quad([(*p, z0) for p in reversed(P)], mi=mi)


def tier_r(i):
    return 23.1 if i < 60 else 20.4 if i < 73 else 17.2 if i < 82 else 13.4 if i < 85 else 10.2


# ---------------------------------------------------------------- bina babak
for o in list(bpy.data.objects):
    bpy.data.objects.remove(o)
G = make_globals()
SKY = make_sky()
HAZE = make_haze()
M = {k: material(k, f) for k, f in dict(
    steel=m_steel, glass=m_glass, city=m_city, flat=m_flatattr, ground=m_ground, road=m_road, site=m_site,
    leaf=m_leaf, hill=m_hill, net=m_net, water=m_water, car=m_car, jet=m_jet).items()}
M['conc'] = simple('conc', (.43, .42, .40), .85)
def m_deck(nt):
    pos = nt.n('ShaderNodeNewGeometry').outputs['Position']
    cell = nt.vm('FLOOR', nt.vm('SCALE', pos, 1 / 10.5))
    p = nt.sep(cell)
    r = nt.n('ShaderNodeTexWhiteNoise', {'noise_dimensions': '2D'}, Vector=nt.comb(p[0], p[1])).outputs[0]
    k = nt.m('MULTIPLY', nt.m('MULTIPLY_ADD', r, .35, .72), nt.m('MULTIPLY_ADD', nt.noise(pos, .16, 4), .9, .55))
    return pbsdf(nt, nt.vm('SCALE', (.40, .385, .36), k), .9)


M['deck'] = material('deck', m_deck)
M['core'] = simple('core', (.33, .33, .325), .9)
M['yellow'] = simple('yellow', (.80, .42, .02), .45, .0, .12)
M['red'] = simple('red', (.62, .06, .03), .5, 0., .12)
M['rust'] = simple('rust', (.23, .085, .045), .85)
M['dark'] = simple('dark', (.045, .045, .05), .6)
M['trunk'] = simple('trunk', (.10, .07, .045), .9)
M['white'] = simple('white', (.72, .72, .70), .6)
M['head'] = material('head', lamp((1., .93, .78), 0, 5.))
M['tail'] = material('tail', lamp((1., .07, .02), 0, 3.5))
M['beacon'] = material('beacon', lamp((1., .05, .02), .4, 14.))


class Tower:
    def __init__(self, sx, lead):
        self.sx, self.lead = sx, lead
        self.cx = sx * TX
        self.fac, self.st, self.core = [], [], []
        for i in range(FLOORS):
            s = tier_r(i)
            z = i * H
            self.fac.append(self._o(MESH['fac'][s], z))
            self.st.append(self._o(MESH['str'][s], z))
            self.core.append(self._o(MESH['core'][s], z))
        # menara tambahan bulat 44 tingkat
        a = math.radians(-22.5)
        self.bx, self.by = self.cx + sx * 34.5 * math.cos(a), 34.5 * math.sin(a)
        self.bf = [self._o(MESH['bfac'], i * H, self.bx, self.by) for i in range(44)]
        self.bs = [self._o(MESH['bstr'], i * H, self.bx, self.by) for i in range(44)]
        self.net = add(MESH['net'], loc=(self.cx, 0, 0))
        self.cranes = [Crane(self.cx + dx, dy, seed) for dx, dy, seed in
                       ((-5.2, -5.2, sx + 3), (5.2, 5.2, sx + 7))]
        self.pin = add(MESH['pin'], loc=(self.cx, 0, 0))
        self.drum = add(MESH['drum'], loc=(self.cx, 0, 0))
        self.hoist = add(MESH['hoist'], loc=(self.cx, -22.9, 0))
        self.cab = [add(MESH['cab'], loc=(self.cx + d, -25.3, 0)) for d in (-2.4, 2.4)]

    def _o(self, me, z, x=None, y=0.):
        return add(me, loc=(self.cx if x is None else x, y, z))

    def progress(self, t):
        a = 7.2 - self.lead
        return FLOORS * clamp((t - a) / (20.8 - self.lead - a)) ** 1.06

    def update(self, t):
        p = self.progress(t)
        corep = min(FLOORS, p + 6 * clamp(p / 4) + (1.5 if p > 0 else 0))
        fp = min(FLOORS, max(0, p - 11 + 11 * ramp(t, 20.5, 25.5)))
        for i in range(FLOORS):
            f = clamp((fp - i) / 1.6)
            show(self.fac[i], f > 0)
            if f > 0:
                self.fac[i].scale[2] = max(f, .02)
            s = clamp(p - i)
            show(self.st[i], s > 0 and f < 1)
            if 0 < s:
                self.st[i].scale[2] = max(s, .02)
            c = clamp(corep - i)
            show(self.core[i], c > 0 and f < 1)
            if c > 0:
                self.core[i].scale[2] = max(c, .02)
        bp = clamp((t - 9.5 + self.lead) / 8.) * 44
        bfp = max(0, bp - 6 + 6 * ramp(t, 17, 20))
        for i in range(44):
            f, s = clamp((bfp - i) / 1.4), clamp(bp - i)
            show(self.bf[i], f > 0)
            show(self.bs[i], s > 0 and f < 1)
            self.bf[i].scale[2] = max(f, .02)
            self.bs[i].scale[2] = max(s, .02)
        k = tier_r(min(int(p), FLOORS - 1)) / 23.1
        show(self.net, 1.5 < p < FLOORS)
        self.net.scale = (k, k, 1)
        self.net.location[2] = max(0, p - 2.6) * H
        top = corep * H
        for j, c in enumerate(self.cranes):
            c.update(t, top, p > .3 and t < 27.9 + j * .35, t < 27.5 + j * .35, max(10, 20 if p < 85 else 12))
        show(self.drum, t > 24.6 - self.lead)
        self.drum.scale[2] = max(.02, ramp(t, 24.6 - self.lead, 25.6 - self.lead))
        q = ramp(t, 25.3 - self.lead, 28.4 - self.lead)
        show(self.pin, q > 0)
        self.pin.location[2] = -76 * (1 - q)
        hv = p > 3 and t < 24.5
        show(self.hoist, hv)
        self.hoist.scale[2] = max(.02, min(p, 59) * H / 100)
        for j, c in enumerate(self.cab):
            show(c, hv)
            c.location[2] = (.5 + .5 * math.sin(t * 2.3 + j * 2 + self.sx)) * max(0, min(p, 59) - 1) * H
        return p


class Crane:
    def __init__(self, x, y, seed):
        self.r = random.Random(seed)
        self.mast = add(MESH['mast'], loc=(x, y, 0))
        self.jib = add(MESH['jib'], loc=(x, y, 0))
        self.load = add(MESH['load'], loc=(x, y, 0))
        self.rope = add(MESH['rope'], loc=(x, y, 0))
        self.x, self.y = x, y
        self.a, self.w, self.ph = self.r.uniform(0, 6), self.r.uniform(.5, .8), self.r.uniform(0, 6)

    def update(self, t, z, on, jib, mh):
        for o in (self.mast,):
            show(o, on)
        for o in (self.jib, self.load, self.rope):
            show(o, on and jib)
        if not on:
            return
        self.mast.location[2] = z - 4
        top = z - 4 + 26
        ang = self.a + 1.9 * math.sin(t * self.w + self.ph) + .25 * t
        self.jib.location[2] = top
        self.jib.rotation_euler[2] = ang
        r = 36.6
        hx, hy, hz = self.x + r * math.cos(ang), self.y + r * math.sin(ang), top + 22.6
        L = 22 + 24 * (.5 + .5 * math.sin(t * 1.7 + self.ph))
        self.rope.location = (hx, hy, hz - L)
        self.rope.scale[2] = L
        self.load.location = (hx, hy, hz - L - 2)
        self.load.rotation_euler[2] = ang * .5


def lattice(m, a, b, w, seg, mi, chord=.16, web=.09):
    a, b = Vector(a), Vector(b)
    d = b - a
    x = d.normalized().cross(Vector((0, 1, 0))).normalized() * w / 2
    y = Vector((0, w / 2, 0))
    c = [x + y, x - y, -x - y, -x + y]
    for k in c:
        m.beam(a + k, b + k, chord, mi)
    n = max(1, round(d.length / seg))
    for i in range(n):
        p, q = a + d * (i / n), a + d * ((i + 1) / n)
        for j in range(4):
            e, f = c[j], c[(j + 1) % 4]
            if i % 2:
                e, f = f, e
            m.beam(p + e, q + f, web, mi)
            m.beam(q + c[j], q + c[(j + 1) % 4], web, mi)


MESH = {}


def build_meshes():
    SG = [M['steel'], M['glass'], M['conc']]
    CC = [M['conc'], M['core'], M['yellow'], M['dark']]
    MESH.update(fac={}, str={}, core={})
    for R in (23.1, 20.4, 17.2, 13.4, 10.2):
        P = star(R)
        MESH['fac'][R] = facade(P).data(f'fac{R}', SG)
        m = Mesh()
        prism(m, star(R * .965, 64), 0, .45)
        for k in range(16):
            a = math.pi * (k + .5) / 8
            m.lathe([(R * .045 + .3, .4), (R * .045 + .3, H)], 8, (R * .80 * math.cos(a), R * .80 * math.sin(a)))
        MESH['str'][R] = m.data(f'str{R}', CC)
        m = Mesh()
        s = R * .92
        m.box((0, 0, 0), (s, s, H), mi=1)
        m.box((0, 0, H * .93), (s + .5, s + .5, H * .07), mi=1)
        MESH['core'][R] = m.data(f'core{R}', CC)
    MESH['bfac'] = facade(circle(14.2)).data('bfac', SG)
    m = Mesh()
    prism(m, circle(13.6, 40), 0, .45)
    for k in range(12):
        a = math.pi * k / 6
        m.lathe([(.9, .4), (.9, H)], 8, (11.8 * math.cos(a), 11.8 * math.sin(a)))
    m.box((0, 0, 0), (9, 9, H), mi=1)
    MESH['bstr'] = m.data('bstr', CC)
    P = offset(star(23.1), 1.3)
    m = facade(P, H, [(0, 0, 0), (0, H * 3.9, 0)], cap=False)
    MESH['net'] = m.data('net', [M['net']])
    # kren luffing
    m = Mesh()
    lattice(m, (0, 0, 0), (0, 0, 26), 2.4, 2.4, 0, .2, .1)
    MESH['mast'] = m.data('mast', [M['red']])
    m = Mesh()
    m.box((-1.5, 0, 0), (9, 3.2, 1.0), mi=0, bottom=True)
    m.box((2.2, -2.2, .6), (2.4, 1.8, 2.6), mi=2)
    m.box((-6.2, 0, -.4), (2.6, 3.6, 3.2), mi=1, bottom=True)
    lattice(m, (1.5, 0, 1), (36.6, 0, 22.6), 1.7, 2.2, 0, .17, .09)
    m.beam((-3.5, 1, 1), (-1.5, 0, 12.5), .2)
    m.beam((-3.5, -1, 1), (-1.5, 0, 12.5), .2)
    m.beam((1.5, 0, 1), (-1.5, 0, 12.5), .16)
    m.beam((-1.5, 0, 12.5), (36.6, 0, 22.8), .07, 1)
    m.beam((-1.5, 0, 12.5), (22, 0, 14.6), .07, 1)
    MESH['jib'] = m.data('jib', [M['red'], M['dark'], M['white']])
    m = Mesh()
    m.beam((0, 0, 0), (0, 0, 1), .07)
    MESH['rope'] = m.data('rope', [M['dark']])
    m = Mesh()
    for i in range(5):
        m.box((0, -.8 + i * .4, 0), (9, .28, .5), mi=0, bottom=True)
    m.beam((-3, 0, .5), (0, 0, 2), .05, 1)
    m.beam((3, 0, .5), (0, 0, 2), .05, 1)
    MESH['load'] = m.data('load', [M['red'], M['dark']])
    # hoist (tinggi 100 m, diskala)
    m = Mesh()
    lattice(m, (0, 0, 0), (0, 0, 100), 1.3, 4, 0, .12, .07)
    MESH['hoist'] = m.data('hoist', [M['yellow']])
    m = Mesh()
    m.box((0, 0, 0), (2.6, 2.2, 3.4), bottom=True)
    MESH['cab'] = m.data('cab', [M['yellow']])
    # gendang & puncak menara
    m = Mesh()
    m.lathe([(8.4, 365), (8.4, 368), (7.2, 368.6), (7.0, 372), (5.4, 372.6), (5.0, 377), (3.2, 378), (3.0, 380.5), (0, 381)], 32)
    for z in np.arange(365.8, 377, 1.4):
        r = 8.6 if z < 368 else 7.3 if z < 372 else 5.5
        m.lathe([(r, z), (r + .35, z + .15), (r + .35, z + .4), (r, z + .55)], 32)
    d = m.data('drum', SG)
    d.vertices.foreach_get('co', co := np.zeros(len(d.vertices) * 3, np.float32))
    MESH['drum'] = d
    m = Mesh()
    m.lathe([(2.3, 372), (2.3, 384), (1.9, 386), (1.75, 402), (1.45, 403), (1.3, 418), (1.0, 419), (.85, 431),
             (.6, 437), (.45, 444), (.12, 451.6), (0, 451.9)], 20)
    for k in range(8):
        a = math.pi * k / 4
        c, s = math.cos(a), math.sin(a)
        m.beam((3.6 * c, 3.6 * s, 378), (1.6 * c, 1.6 * s, 404), .16, sides=6)
    for z, r in ((386, 2.8), (394, 2.4), (403, 1.95), (411, 1.7), (419, 1.4)):
        m.lathe([(r, z), (r + .3, z + .15), (r + .3, z + .4), (r, z + .55)], 24)
    for k in range(13):                                  # bebola gegelang
        a = math.pi * (k + .5) / 13
        r, z = 3.1 * math.sin(a), 431 - 3.1 * math.cos(a)
        m.lathe([(r - .02, z - .17), (r + .17, z), (r - .02, z + .17), (max(0, r - .2), z)], 24)
    MESH['pin'] = m.data('pin', SG, smooth=False)


def build_bridge():
    e = bpy.data.objects.new('bridge', None)
    scene.collection.objects.link(e)
    m = Mesh()
    L, w = 58.4, 2.9
    prof = [(-w, 0, 0), (w, 0, 0), (w, .9, 0), (w - .25, .9, 0), (w - .25, 3.8, 1), (w + .35, 3.9, 0), (w + .35, 4.7, 0),
            (w - .25, 4.8, 0), (w - .25, 7.9, 1), (w + .35, 8.0, 0), (w + .1, 8.9, 0), (0, 9.5, 0),
            (-w - .1, 8.9, 0), (-w - .35, 8.0, 0), (-w + .25, 7.9, 0), (-w + .25, 4.8, 1), (-w - .35, 4.7, 0),
            (-w - .35, 3.9, 0), (-w + .25, 3.8, 0), (-w + .25, .9, 1), (-w, .9, 0), (-w, 0, 0)]
    for (y0, z0, _), (y1, z1, mi) in zip(prof, prof[1:]):
        m.quad([(-L/2, y0, z0), (-L/2, y1, z1), (L/2, y1, z1), (L/2, y0, z0)][::-1],
               [(L, z0), (L, z1), (0, z1), (0, z0)], mi=mi)
    for x in np.linspace(-L / 2, L / 2, 15):
        for s in (-1, 1):
            m.box((x, s * (w + .05), .4), (.4, .5, 8.4))
    for x in (-L / 2, L / 2):
        m.box((x, 0, 0), (.3, 2 * w, 9.2), bottom=True)
    add(m.data('bridge', [M['steel'], M['glass']]), parent=e)
    legs = []
    for sx in (-1, 1):
        g = bpy.data.objects.new('leg', None)
        scene.collection.objects.link(g)
        g.location = (sx * 28.2, 0, 118)
        m = Mesh()
        for y in (-2.1, 2.1):
            m.lathe([(.2, 0), (.85, 2), (.85, 55), (.4, 57.2)], 14, (0, y))
        m.beam((0, -2.1, 30), (0, 2.1, 30), .3)
        add(m.data('legm', [M['steel']], True), parent=g)
        legs.append(g)
    m = Mesh()
    for x in (-24, 24):
        for y in (-2, 2):
            m.beam((x, y, 0), (x, y, 1), .09)
    ropes = add(m.data('ropes', [M['dark']]))
    return e, legs, ropes


def mall_outline():
    P = [(-88, 40), (-60, 32), (60, 32), (88, 40), (98, 62)]
    for i in range(25):
        a = math.radians(12 + 156 * i / 24)
        P.append((100 * math.cos(a), 72 + 44 * math.sin(a)))
    P.append((-98, 62))
    return P


def build_mall():
    fl = []
    prof = [(0, 0, 2), (0, 1.5, 2), (-.4, 1.5, 0), (-.4, 3.0, 1), (.8, 3.05, 0), (.8, 3.4, 0), (0, 3.5, 2), (0, H, 2)]
    me = facade(mall_outline(), 5.4, prof, capmi=2).data('mall', [M['steel'], M['glass'], M['conc']])
    for i in range(5):
        fl.append(add(me, loc=(0, 0, i * 5.4)))
    m = Mesh()
    n = 20                                               # bumbung kaca berbentuk kubah tong
    for i in range(n):
        a, b = math.pi * i / n, math.pi * (i + 1) / n
        m.quad([(11 * math.cos(a), 36, 27 + 9 * math.sin(a)), (11 * math.cos(a), 112, 27 + 9 * math.sin(a)),
                (11 * math.cos(b), 112, 27 + 9 * math.sin(b)), (11 * math.cos(b), 36, 27 + 9 * math.sin(b))],
               [(0, 0), (76, 0), (76, 2), (0, 2)], mi=1)
    m.quad([(11 * math.cos(math.pi * i / n), 112, 27 + 9 * math.sin(math.pi * i / n)) for i in range(n + 1)], mi=1)
    for y in range(36, 113, 4):
        for i in range(n):
            a, b = math.pi * i / n, math.pi * (i + 1) / n
            m.beam((11.1*math.cos(a), y, 27+9.1*math.sin(a)), (11.1*math.cos(b), y, 27+9.1*math.sin(b)), .22)
    for s in (-1, 1):
        m.lathe([(13, 27), (13, 31), (12, 33.5), (8, 36.5), (0, 38)], 32, (s * 52, 76), mi=0)
        for k in range(9):
            m.box((s * (24 + 7 * (k % 3)), 50 + 12 * (k // 3), 27), (4.5, 5.5, 2.4 + (k % 2)), mi=2)
        for k in range(4):
            m.box((s * (72 + 5 * (k % 2)), 58 + 11 * (k // 2), 27), (4, 7, 3), mi=2)
    roof = add(m.data('mallroof', [M['steel'], M['glass'], M['conc']]))
    return fl, roof


PIT = (-108, 108, -42, 124)


def pit_floor(x, y):
    """Dasar korekan berteres, dengan tanjakan lori di tepi utara."""
    d = np.minimum(np.minimum(x - PIT[0], PIT[1] - x), np.minimum(y - PIT[2], PIT[3] - y))
    z = -21 * np.clip(np.ceil(np.clip(d, 0, 21) / 7) / 3, 0, 1)
    z = np.where(d <= 0, 0, z)
    r = (y > PIT[3] - 15) & (y < PIT[3] - 2) & (d > 0)
    z = np.where(r, np.maximum(z, -21 * np.clip((x + 100) / 190, 0, 1)), z)
    return z


def build_site():
    x0, x1, y0, y1 = -214, 214, -154, 354
    m = Mesh()
    a, b, c, d = PIT
    for r in ((x0, a, y0, y1), (b, x1, y0, y1), (a, b, y0, c), (a, b, d, y1)):
        m.quad([(r[0], r[2], .1), (r[1], r[2], .1), (r[1], r[3], .1), (r[0], r[3], .1)])
    add(m.data('site', [M['site']]))
    st = 2.
    xs, ys = np.arange(a, b + .1, st), np.arange(c, d + .1, st)
    X, Y = np.meshgrid(xs, ys)
    nx, ny = len(xs), len(ys)
    me = bpy.data.meshes.new('pit')
    F = [(j*nx+i, j*nx+i+1, (j+1)*nx+i+1, (j+1)*nx+i) for j in range(ny-1) for i in range(nx-1)]
    me.from_pydata(list(zip(X.ravel(), Y.ravel(), [0.] * X.size)), [], F)
    me.materials.append(M['site'])
    pit = add(me)
    gx = nrng.normal(size=(ny // 6 + 2, nx // 6 + 2))
    n = np.zeros((ny, nx))
    for j in range(ny):
        for i in range(nx):
            u, v = i / 6, j / 6
            iu, iv = int(u), int(v)
            fu, fv = ease(u - iu), ease(v - iv)
            n[j, i] = (gx[iv, iu]*(1-fu)+gx[iv, iu+1]*fu)*(1-fv)+(gx[iv+1, iu]*(1-fu)+gx[iv+1, iu+1]*fu)*fv
    # rakit konkrit & dek besmen
    m = Mesh()
    m.box((0, 37, -.0), (150, 136, 1), mi=0)
    raft = add(m.data('raft', [M['deck']]))
    m = Mesh()
    for ix in range(-9, 10):
        for iy in range(-3, 11):
            m.box((ix * 10.5, 6 + iy * 10.5, 0), (1.1, 1.1, 1))
    cols = add(m.data('bcols', [M['conc']]))
    m = Mesh()
    m.box((0, 41, 0), (214, 164, .6), mi=0)
    deck = add(m.data('deck', [M['deck']]))
    # kerja di atas dek: tetulang permulaan, bahan binaan, acuan
    r = random.Random(11)
    clut = []
    for ya, yb in ((-36, 28), (32, 118)):
        m = Mesh()
        for ix in range(-9, 10):
            for iy in range(20):
                x, y = ix * 10.5, -36 + iy * 8
                if not ya < y < yb or min(math.hypot(abs(x) - 50, y), math.hypot(abs(x) - 82, y + 13)) < 28:
                    continue
                m.box((x, y, 0), (1.1, 1.1, r.uniform(.8, 3.6)), mi=0)
                for q in range(3):
                    m.beam((x - .4 + q * .4, y, 0), (x - .4 + q * .4, y, 5.2), .05, 1)
        for i in range(75):
            x, y = r.uniform(-102, 102), r.uniform(ya, yb)
            if min(math.hypot(abs(x) - 50, y), math.hypot(abs(x) - 82, y + 13)) < 28:
                continue
            ro, k = r.choice((0, math.pi / 2)) + r.uniform(-.08, .08), r.random()
            for j in range(r.randint(1, 4)):
                if k < .4:
                    m.box((x, y, j * .5), (9, 1.8, .35), ro, mi=1 if k < .2 else 2)
                elif k < .8:
                    m.box((x, y, j * .7), (4.5, 3, .6), ro, mi=3 if k < .6 else 0)
                else:
                    m.box((x, y, 0), (6, 2.5, 2.6), ro, mi=4)
        clut.append(add(m.data('dekbahan', [M['conc'], M['rust'], M['yellow'], M['trunk'], M['white']])))
    # plaza siap di atas besmen
    m = Mesh()
    m.quad([(a, c, .14), (b, c, .14), (b, d, .14), (a, d, .14)])
    plaza = add(m.data('plaza', [M['site']]))
    # pagar tapak, kabin, timbunan bahan
    m = Mesh()
    r = random.Random(5)
    for (ax, ay), (bx, by) in (((x0+6, y0+6), (x1-6, y0+6)), ((x1-6, y0+6), (x1-6, 230)), ((x1-6, 230), (x0+6, 230)), ((x0+6, 230), (x0+6, y0+6))):
        L = math.hypot(bx-ax, by-ay)
        k = int(L // 6)
        for i in range(k):
            t = (i + .5) / k
            m.box((ax+(bx-ax)*t, ay+(by-ay)*t, 0), (5.9 if by == ay else .2, .2 if by == ay else 5.9, 2.6), mi=1 if i % 5 else 0)
    for i in range(14):
        for lv in range(r.choice((1, 2, 2))):
            m.box((-150 + (i % 7) * 13.5, -128 + (i // 7) * 9, lv * 2.7), (12.2, 5, 2.6), mi=1 if i % 3 else 2)
    for i in range(70):
        px, py = r.choice(((r.uniform(120, 200), r.uniform(-120, 215)), (r.uniform(-200, -120), r.uniform(-90, 215)), (r.uniform(-100, 100), r.uniform(135, 218))))
        ro = r.choice((0, math.pi / 2)) + r.uniform(-.1, .1)
        kind = r.random()
        for j in range(r.randint(2, 5)):
            if kind < .5:
                m.box((px, py + j * .1, j * .55), (11, 2.6 - j * .2, .4), ro, mi=3)
            else:
                m.box((px, py, j * 1.1), (5, 4 - j * .4, 1.0), ro, mi=r.choice((0, 3, 4)))
    yard = add(m.data('yard', [M['white'], M['net'], M['yellow'], M['rust'], M['conc']]))
    return dict(pit=pit, X=X, Y=Y, floor=pit_floor(X, Y), n=n, raft=raft, cols=cols, deck=deck, plaza=plaza, yard=yard, clut=clut)


def build_machines():
    out = dict(exc=[], truck=[], rig=[])
    m = Mesh()
    for s in (-1, 1):
        m.box((0, s * 1.5, 0), (5, .9, 1.2), mi=1, bottom=True)
    base = m
    m2 = Mesh()
    m2.box((-.8, 0, 1.2), (5, 3.3, 1.7), mi=0, bottom=True)
    m2.box((.9, -.9, 2.6), (1.8, 1.4, 1.7), mi=1)
    m2.beam((1.5, .4, 2.2), (6.2, .4, 6.4), .42)
    m2.beam((6.2, .4, 6.4), (9.6, .4, 2.4), .34)
    m2.box((9.7, .4, .9), (1.6, 1.7, 1.6), mi=1, bottom=True)
    bm, tm = base.data('exb', [M['yellow'], M['dark']]), m2.data('ext', [M['yellow'], M['dark']])
    r = random.Random(3)
    for i in range(13):
        x, y = r.uniform(-88, 88), r.uniform(-22, 100)
        out['exc'].append((add(bm, rz=r.uniform(0, 6)), add(tm), x, y, r.uniform(0, 6), r.uniform(1.2, 2.2)))
    m = Mesh()
    m.box((0, 0, .9), (8, 2.6, .5), mi=1, bottom=True)
    m.box((3.1, 0, 1.2), (2.0, 2.6, 2.3), mi=0)
    m.box((-1.4, 0, 1.4), (5.8, 2.7, 1.7), mi=2, bottom=True)
    m.box((-1.4, 0, 3.0), (5.2, 2.2, .5), mi=3)
    for x in (-2.8, -1.4, 2.8):
        m.box((x, 0, 0), (1.1, 2.7, 1.1), mi=1, bottom=True)
    tr = m.data('truck', [M['white'], M['dark'], M['yellow'], M['site']])
    for i in range(26):
        out['truck'].append((add(tr), i / 26))
    m = Mesh()
    for s in (-1, 1):
        m.box((0, s * 1.9, 0), (6.5, 1.0, 1.3), mi=1, bottom=True)
    m.box((-1, 0, 1.3), (6.5, 3.8, 2.6), mi=0)
    lattice(m, (3.6, 0, .5), (3.6, 0, 27), 1.3, 2, 0, .16, .09)
    m.beam((-3, 0, 3.8), (3.2, 0, 21), .16)
    m.beam((4.8, 0, -4), (4.8, 0, 24), .4, 1, sides=8)
    rg = m.data('rig', [M['red'], M['dark']])
    for i in range(9):
        out['rig'].append((add(rg, rz=r.uniform(0, 6)), (i % 5 - 2) * 34 + r.uniform(-5, 5), 6 + (i // 5) * 52 + r.uniform(-6, 6), i))
    return out


def warp(x, y):
    """Bengkokkan grid jalan supaya bandar nampak organik (tapak kekal lurus)."""
    r = np.hypot(x, y - 90)
    k = np.clip((r - 330) / 900, 0, 1)
    return (x + k * (150 * np.sin(y / 610 + .6) + 60 * np.sin(x / 390 + y / 300)),
            y + k * (150 * np.sin(x / 540 + 1.9) + 60 * np.cos(y / 410 - x / 350)))


GXS = [-214 - 8 - i * 122 for i in range(24)][::-1] + [214 + 8 + i * 122 for i in range(24)]
GYS = [-154 - 8 - i * 122 for i in range(24)][::-1] + [354 + 8 + i * 122 for i in range(24)]
TREES = []


def build_city():
    roads = Mesh()

    def strip(fixed, along0, along1, vert, w=8.):
        n = max(2, int((along1 - along0) / 30))
        s = np.linspace(along0, along1, n)
        L = [warp(fixed - w, q) if vert else warp(q, fixed - w) for q in s]
        R = [warp(fixed + w, q) if vert else warp(q, fixed + w) for q in s]
        for i in range(n - 1):
            z = .22 if vert else .26
            q = [(*L[i], z), (*R[i], z), (*R[i+1], z), (*L[i+1], z)]
            uv = [(-1, s[i]), (1, s[i]), (1, s[i+1]), (-1, s[i+1])]
            roads.quad(q if vert else q[::-1], uv if vert else uv[::-1])
    E = 2900
    for x in GXS:
        if abs(x) < E:
            strip(x, -E, E, True)
    for y in GYS:
        if abs(y) < E:
            strip(y, -E, E, False)
    add(roads.data('roads', [M['road']]))
    b = Mesh()
    pal = [(.62, .59, .54), (.70, .68, .64), (.50, .47, .43), (.56, .44, .34), (.38, .42, .46), (.66, .60, .48), (.44, .45, .46), (.72, .70, .69)]
    xs = [(a + 8, c - 8) for a, c in zip(GXS, GXS[1:])]
    ys = [(a + 8, c - 8) for a, c in zip(GYS, GYS[1:])]
    for xa, xb in xs:
        for ya, yb in ys:
            if xb - xa > 300 and yb - ya > 300:
                continue
            nx = max(1, round((xb - xa) / 106))
            ny = max(1, round((yb - ya) / 106))
            for ix in range(nx):
                for iy in range(ny):
                    ax, ay = xa + (xb - xa) * (ix + .5) / nx, ya + (yb - ya) * (iy + .5) / ny
                    if abs(ax) > E or abs(ay) > E:
                        continue
                    block(b, ax, ay, (xb - xa) / nx - 8, (yb - ya) / ny - 8, pal)
    menara_kl(b)
    add(b.data('city', [M['city'], M['flat']]))


def block(b, ax, ay, w, d, pal):
    r = math.hypot(ax, ay - 60)
    wx, wy = warp(ax, ay)
    ex = np.array(warp(ax + 1, ay)) - (wx, wy)
    rot = math.atan2(ex[1], ex[0])
    ca, sa = math.cos(rot), math.sin(rot)
    at = lambda x, y: (wx + x * ca - y * sa, wy + x * sa + y * ca)

    def trees(n, x0, x1, y0, y1, s=(5, 10)):
        for _ in range(n):
            TREES.append((*at(rng.uniform(x0, x1), rng.uniform(y0, y1)), rng.uniform(*s)))
    k = rng.random()
    centre = math.exp(-((r - 750) / 650) ** 2)
    if k < .17:
        trees(int(70 if r < 1700 else 30), -w/2, w/2, -d/2, d/2, (6, 12))
        return
    trees(16 if r < 1500 else 7, -w/2, w/2, -d/2, -d/2 + 5)
    trees(12 if r < 1500 else 5, -w/2, w/2, d/2 - 5, d/2)
    if k < .46:                                          # rumah kedai bumbung merah
        rows = 3
        for j in range(rows):
            y = -d/2 + d * (j + .5) / rows
            x = -w/2 + 6
            while x < w/2 - 14:
                L = rng.uniform(14, 34)
                L = min(L, w/2 - 4 - x)
                h = rng.choice((7.2, 10.8, 10.8, 14.4))
                c = rng.choice(pal)
                p = at(x + L/2, y)
                D = d / rows * .56
                col = (*c, rng.random() * .55)
                b.box((*p, 0), (L, D, h), rot, col, 0, 1)
                rc = rng.choice(((.42, .13, .06), (.34, .12, .07), (.48, .20, .10), (.30, .28, .26)))
                q = lambda X, Y, Z: (*at(x + L/2 + X, y + Y), Z)
                e, hh, tt = D/2 + .8, h, h + D * .24
                b.quad([q(-L/2, -e, hh), q(L/2, -e, hh), q(L/2, 0, tt), q(-L/2, 0, tt)], None, (*rc, 0), 1)
                b.quad([q(L/2, e, hh), q(-L/2, e, hh), q(-L/2, 0, tt), q(L/2, 0, tt)], None, (*rc, 0), 1)
                x += L + rng.choice((.5, .5, 5))
        return
    nx, ny = rng.choice(((1, 1), (2, 1), (2, 2), (1, 2), (2, 2)))
    for i in range(nx):
        for j in range(ny):
            if rng.random() < .1:
                trees(10, -w/2 + w*i/nx, -w/2 + w*(i+1)/nx, -d/2 + d*j/ny, -d/2 + d*(j+1)/ny)
                continue
            cx, cy = -w/2 + w * (i + .5) / nx, -d/2 + d * (j + .5) / ny
            W, D = w/nx * rng.uniform(.5, .72), d/ny * rng.uniform(.5, .72)
            h = rng.uniform(18, 45) + centre * 135 * rng.random() ** 1.6
            h = min(h, 62 if r < 420 else 105 if r < 720 else 230)
            c = (*[clamp(v * rng.uniform(.85, 1.1)) for v in rng.choice(pal)], rng.random())
            p = at(cx, cy)
            z = 0
            if h > 50:                                   # podium + menara
                b.box((*p, 0), (W * 1.25, D * 1.25, 14.4), rot, c, 0, 1)
                z = 14.4
            if rng.random() < .1 and h > 60:
                n = 28
                R = min(W, D) * .5
                b.lathe([(R, z), (R, h)], n, p, 0, c)
                b.quad([(p[0]+R*math.cos(2*math.pi*q/n), p[1]+R*math.sin(2*math.pi*q/n), h) for q in range(n)], None, c, 1)
            else:
                b.box((*p, z), (W, D, h - z), rot, c, 0, 1)
                if h > 80 and rng.random() < .5:
                    h2 = h * rng.uniform(1.08, 1.2)
                    b.box((*p, h), (W * .66, D * .66, h2 - h), rot, c, 0, 1)
                    h = h2
            g = rng.uniform(.25, .5)
            for _ in range(rng.randint(2, 4)):
                q = at(cx + rng.uniform(-.24, .24) * W, cy + rng.uniform(-.24, .24) * D)
                b.box((*q, h), (rng.uniform(3, 7), rng.uniform(3, 7), rng.uniform(2, 4.5)), rot, (g, g, g, 0), 1)


def menara_kl(b):
    x, y = -760, -830
    c = (.72, .70, .66, 0)
    b.lathe([(13, 0), (8, 30), (6.6, 270), (8, 276), (21, 292), (24, 300), (24, 318), (18, 326), (9, 335), (4, 342), (3, 360), (1.6, 385), (.4, 421)], 28, (x, y), 1, c)


def build_far():
    m = Mesh()
    m.quad([(-14000, -14000, 0), (14000, -14000, 0), (14000, 14000, 0), (-14000, 14000, 0)])
    # tinggalkan lubang untuk tapak
    m = Mesh()
    a, B, E = (-214, 214, -154, 354), 0, 14000
    for r in ((-E, a[0], -E, E), (a[1], E, -E, E), (a[0], a[1], -E, a[2]), (a[0], a[1], a[3], E)):
        m.quad([(r[0], r[2], 0), (r[1], r[2], 0), (r[1], r[3], 0), (r[0], r[3], 0)])
    add(m.data('ground', [M['ground']]))
    v, f = [], []
    N, K = 260, 9
    ph = nrng.uniform(0, 6.28, 14)
    for j in range(K):
        for i in range(N):
            a = 2 * math.pi * i / N
            rr = 4300 + 620 * j
            h = sum(math.sin(a * (q + 2) + ph[q]) / (1 + .25 * q) for q in range(14))
            h2 = sum(math.sin(a * (3 * q + 5) + ph[q] * 2 + j * .8) / (1 + .4 * q) for q in range(10))
            z = max(0, (170 + 70 * h + 38 * h2) * math.sin(math.pi * j / (K - 1)) ** .8 * (.6 + .16 * j))
            v.append((rr * math.cos(a), rr * math.sin(a), z - 6))
    for j in range(K - 1):
        for i in range(N):
            q = (i + 1) % N
            f.append((j*N+i, (j+1)*N+i, (j+1)*N+q, j*N+q))
    me = bpy.data.meshes.new('hills')
    me.from_pydata(v, [], f)
    me.materials.append(M['hill'])
    me.polygons.foreach_set('use_smooth', [True] * len(me.polygons))
    add(me)


def tree_mesh(seed):
    import bmesh
    r = random.Random(seed)
    bm = bmesh.new()
    for _ in range(6):
        c = Vector((r.uniform(-.34, .34), r.uniform(-.34, .34), .50 + r.uniform(-.16, .2)))
        g = bmesh.ops.create_icosphere(bm, subdivisions=2, radius=r.uniform(.28, .42))
        for v in g['verts']:
            v.co = v.co * (1 + r.uniform(-.16, .16))
            v.co.z *= .75
            v.co += c
    me = bpy.data.meshes.new(f'tree{seed}')
    bm.to_mesh(me)
    n = len(me.polygons)
    bmesh.ops.create_cone(bm, segments=6, radius1=.045, radius2=.03, depth=.5)
    bm.verts.ensure_lookup_table()
    for v in bm.verts[-12:]:
        v.co.z += .25
    bm.to_mesh(me)
    me.materials.append(M['leaf'])
    me.materials.append(M['trunk'])
    me.polygons.foreach_set('material_index', [0 if i < n else 1 for i in range(len(me.polygons))])
    bm.free()
    return me


def scatter(name, pts, child):
    """Instans pada muka: setiap segi empat = kedudukan, arah dan skala."""
    me = bpy.data.meshes.new(name)
    v, f = [], []
    for i, (x, y, z, s, a) in enumerate(pts):
        for k in range(4):
            q = a + math.pi / 4 + k * math.pi / 2
            v.append((x + s * .7071 * math.cos(q), y + s * .7071 * math.sin(q), z))
        f.append((4*i, 4*i+1, 4*i+2, 4*i+3))
    me.from_pydata(v, [], f)
    o = add(me)
    o.instance_type = 'FACES'
    o.use_instance_faces_scale = True
    o.show_instancer_for_render = False
    c = add(child, name + '_c', parent=o)
    return o, c


def build_trees():
    ms = [tree_mesh(i) for i in range(3)]
    for k in range(3):
        scatter(f'trees{k}', [(x, y, 0, s, rng.uniform(0, 6.28)) for x, y, s in TREES[k::3]], ms[k])
    # pokok taman, tumbuh bila landskap siap
    pts = []
    while len(pts) < 1500:
        x, y = rng.uniform(-205, 205), rng.uniform(-146, 346)
        if PIT[0] - 4 < x < PIT[1] + 4 and PIT[2] - 6 < y < 134:
            continue
        if ((x - LAKE[0]) / (LAKE[2] + 7))**2 + ((y - LAKE[1]) / (LAKE[3] + 7))**2 < 1:
            continue
        if abs(x) < 26 and y < 0 or (y < 134 and rng.random() < .25):
            continue
        pts.append((x, y, 0, rng.uniform(6, 14), rng.uniform(0, 6.28)))
    return [scatter(f'park{k}', pts[k::3], ms[k])[1] for k in range(3)]


LAKE = (0, 214, 92, 44)


def build_lake():
    m = Mesh()
    P = [((LAKE[2] + 9 * math.sin(3*a+1)) * math.cos(a) + LAKE[0], (LAKE[3] + 6 * math.sin(2*a)) * math.sin(a) + LAKE[1])
         for a in [2 * math.pi * i / 90 for i in range(90)]]
    m.quad([(*p, .34) for p in P], mi=0)
    Q = offset(P, 3.5)
    for i in range(90):
        j = (i + 1) % 90
        m.quad([(*P[i], .42), (*Q[i], .42), (*Q[j], .30), (*P[j], .42)], mi=1)
    lake = add(m.data('lake', [M['water'], M['white']]))
    jets = []
    m = Mesh()
    m.lathe([(.42, 0), (.30, .35), (.20, .7), (.10, .93), (0, 1.)], 8)
    m.lathe([(.10, .97), (.34, .9), (.62, .7), (.85, .35), (1.0, 0)], 8)
    me = m.data('jet', [M['jet']])
    for ring, n, h in ((0, 1, 34), (11, 8, 17), (24, 14, 11)):
        for i in range(n):
            a = 2 * math.pi * i / n
            jets.append((add(me, loc=(ring * 1.7 * math.cos(a), LAKE[1] + ring * math.sin(a), .4)), h, ring + i))
    return lake, jets


class Traffic:
    def __init__(self, n=1500):
        m = Mesh()
        m.box((0, 0, .3), (1., .42, .16), mi=0, bottom=True)
        m.box((-.05, 0, .42), (.55, .36, .13), mi=1)
        # jejak lampu (dedahan panjang)
        m.quad([(.5, -.2, .22), (2.6, -.2, .1), (2.6, .2, .1), (.5, .2, .22)], mi=2)
        m.quad([(-.5, .2, .34), (-3.4, .2, .3), (-3.4, -.2, .3), (-.5, -.2, .34)], mi=3)
        me = m.data('car', [M['car'], M['dark'], M['head'], M['tail']])
        r = np.random.default_rng(4)
        X = [x for x in GXS if abs(x) < 1800]
        Y = [y for y in GYS if abs(y) < 1800]
        self.vert = r.random(n) < .5
        self.fix = np.where(self.vert, r.choice(X, n), r.choice(Y, n))
        near = r.random(n) < .4                          # lebih sibuk di sekeliling KLCC
        self.fix = np.where(near, np.where(self.vert, r.choice([-222, 222], n), r.choice([-162, 362], n)), self.fix)
        self.dir = np.where(r.random(n) < .5, 1., -1.)
        self.lane = r.choice([.25, .62], n) * 7.
        self.s = r.uniform(-1800, 1800, n)
        self.v = r.uniform(34, 52, n)
        self.L = np.where(r.random(n) < .1, 10., 5.2)
        self.o, _ = scatter('cars', [(0, 0, 0, 1, 0)] * n, me)
        self.me = self.o.data

    def update(self, t):
        s = (self.s + self.dir * self.v * t + 1800) % 3600 - 1800
        off = np.where(self.vert, 1, -1) * self.dir * self.lane * -1   # pandu sebelah kiri
        def pos(s):
            x = np.where(self.vert, self.fix + off, s)
            y = np.where(self.vert, s, self.fix + off)
            return np.array(warp(x, y))
        p, q = pos(s), pos(s + self.dir)
        d = q - p
        d /= np.hypot(*d)
        e = np.array([-d[1], d[0]])
        h = self.L / 2
        c = [p + (sx * d + sy * e) * h for sx, sy in ((1, 1), (-1, 1), (-1, -1), (1, -1))]
        # orientasi instans muka ditentukan oleh tepi pertama: (v0->v1) = -arah
        V = np.zeros((len(s), 4, 3), np.float32)
        for k in range(4):
            V[:, k, 0], V[:, k, 1] = c[(k + ROT) % 4]
        V[:, :, 2] = .28
        self.me.vertices.foreach_set('co', V.ravel())
        self.me.update()


ROT = 2


def build_world():
    w = bpy.data.worlds.new('W')
    scene.world = w
    w.use_nodes = True
    t = w.node_tree
    t.nodes.clear()
    nt = NT(t)
    d = nt.n('ShaderNodeTexCoord').outputs['Generated']
    sky = t.nodes.new('ShaderNodeGroup')
    sky.node_tree = SKY
    nt.link(d, sky.inputs[0])
    x = nt.sep(d)
    z = nt.m('MAXIMUM', x[2], 0.)
    k = nt.m('DIVIDE', 1., nt.m('ADD', z, .16))
    T = gl(nt, 'time')
    P = nt.comb(nt.m('MULTIPLY_ADD', x[0], k, nt.m('MULTIPLY', T, .045)), nt.m('MULTIPLY_ADD', x[1], k, nt.m('MULTIPLY', T, .02)),
                nt.m('MULTIPLY', T, .035))
    n1 = nt.noise(P, 1.15, 7, .56)
    n2 = nt.noise(nt.vm('ADD', P, nt.vm('SCALE', gl(nt, 'sun'), .16)), 1.15, 5, .56)
    mask = nt.m('MULTIPLY', nt.step(n1, .47, .68), nt.step(z, .015, .20))
    lit = nt.m('MULTIPLY_ADD', nt.m('SUBTRACT', n1, n2), 3.2, .78, cl=True)
    lit = nt.m('MULTIPLY_ADD', lit, .75, .3)
    cc = nt.vm('SCALE', gl(nt, 'cloud'), lit)
    col = nt.mix(nt.m('MULTIPLY', mask, .85), sky.outputs[0], cc)
    lp = nt.n('ShaderNodeLightPath').outputs
    see = nt.m('MAXIMUM', lp['Is Camera Ray'], lp['Is Glossy Ray'])
    plain = nt.mix(.22, sky.outputs[0], gl(nt, 'cloud'))
    nt.n('ShaderNodeOutputWorld', i0=nt.n('ShaderNodeMixShader', i0=see, i1=nt.n('ShaderNodeBackground', Color=plain),
                                          i2=nt.n('ShaderNodeBackground', Color=col)))
    w.cycles.sampling_method = 'MANUAL'
    w.cycles.sample_map_resolution = 256


# ---------------------------------------------------------------- jadual masa
SKYK = dict(
    el=[(0, 30), (10, 50), (20, 44), (26, 27), (30, 13), (33, 4.5), (35, -1), (36, -5), (40, -14)],
    az=[(0, 115), (12, 165), (22, 205), (30, 228), (34, 238), (40, 240)],
    sun=[(0, 3.6), (10, 4.4), (22, 4.2), (30, 3.6), (33, 2.4), (34.6, .4), (35, 0), (40, 0)],
    sc=[(0, (1, .89, .74)), (10, (1, .95, .88)), (22, (1, .92, .80)), (30, (1, .70, .42)), (33, (1, .46, .20)), (40, (1, .4, .2))],
    horizon=[(0, (.66, .73, .78)), (10, (.60, .73, .84)), (22, (.60, .71, .80)), (26.5, (.70, .68, .64)), (30, (.84, .61, .40)), (33, (.80, .42, .20)),
             (35, (.36, .20, .16)), (36.5, (.17, .13, .20)), (38, (.085, .085, .155)), (40, (.075, .08, .15))],
    zenith=[(0, (.15, .31, .58)), (10, (.11, .28, .60)), (22, (.11, .27, .58)), (26.5, (.10, .25, .55)), (30, (.12, .24, .48)), (33, (.09, .17, .36)),
            (35, (.035, .08, .23)), (37, (.014, .026, .085)), (40, (.010, .020, .07))],
    glow=[(0, (.9, .75, .55)), (10, (.7, .65, .55)), (22, (.9, .7, .45)), (30, (1.5, .8, .35)), (33, (2.2, .75, .22)),
          (35, (1.1, .32, .12)), (36.5, (.25, .09, .08)), (38, (.05, .03, .05)), (40, (.04, .03, .05))],
    cloud=[(0, (1., .96, .90)), (10, (1.02, 1.02, 1.02)), (22, (1., .95, .88)), (30, (1.05, .74, .52)), (33, (1.05, .48, .26)),
           (35, (.42, .20, .18)), (36.5, (.13, .10, .16)), (38, (.055, .055, .10)), (40, (.05, .05, .09))],
    ev=[(0, -.15), (10, -.25), (22, -.2), (30, .0), (33, .15), (35, .5), (37, .75), (40, .8)])

CAM = dict(   # laluan drone: azimut (darjah), jejari, tinggi, sasaran z, FOV menegak
    az=[(0, 2), (5, 62), (10, 124), (16, 194), (20, 240), (23, 271), (26, 303), (30, 352), (34, 398), (37, 431), (40, 461)],
    r=[(0, 285), (5, 255), (10, 285), (16, 335), (20, 285), (23, 232), (26, 215), (28.4, 215), (31, 400), (34, 570), (37, 610), (40, 575)],
    z=[(0, 205), (5, 135), (10, 120), (16, 235), (20, 270), (23, 196), (26, 385), (28.4, 455), (31, 390), (34, 325), (37, 300), (40, 285)],
    tz=[(0, -6), (5, 0), (10, 42), (16, 150), (20, 205), (23, 160), (26, 335), (28.4, 395), (31, 285), (34, 212), (37, 198), (40, 196)],
    ty=[(0, 38), (5, 36), (10, 15), (16, 3), (40, 0)],
    fov=[(0, 58), (10, 62), (16, 60), (23, 58), (28.4, 56), (34, 55), (40, 57)])


def camera_at(t):
    a = math.radians(spline(CAM['az'], t))
    r, z, tz, ty, fov = (spline(CAM[k], t) for k in ('r', 'z', 'tz', 'ty', 'fov'))
    sway = lambda f, p: math.sin(t * f + p) * .6 + math.sin(t * f * 2.17 + p * 1.7) * .4
    pos = Vector((r * math.cos(a) + sway(1.1, 0) * 1.3, r * math.sin(a) + sway(.9, 2) * 1.3, z + sway(1.3, 4) * 1.0))
    d = (Vector((sway(.8, 1) * 1.1, ty, tz + sway(1., 3) * 1.0)) - pos)
    q = d.to_track_quat('-Z', 'Y').to_euler()
    w = (spline(CAM['az'], t + .1) - spline(CAM['az'], t - .1)) / .2
    roll = math.radians(-w * .13 + sway(.7, 5) * .3)
    return pos, q, roll, fov


def build_camera():
    c = bpy.data.cameras.new('cam')
    c.clip_start, c.clip_end, c.sensor_fit = 1, 30000, 'VERTICAL'
    o = bpy.data.objects.new('cam', c)
    scene.collection.objects.link(o)
    scene.camera = o
    prev = None
    for f in range(int(FPS * DUR / TEMPO) + 2):
        pos, q, roll, fov = camera_at(f / FPS * TEMPO)
        m = q.to_matrix() @ __import__('mathutils').Matrix.Rotation(roll, 3, 'Z')
        e = m.to_euler('XYZ', prev) if prev else m.to_euler()
        prev = e
        o.location, o.rotation_euler, c.angle = pos, e, math.radians(fov)
        o.keyframe_insert('location', frame=f)
        o.keyframe_insert('rotation_euler', frame=f)
        c.keyframe_insert('lens', frame=f)
    return o


class World:
    def __init__(self):
        build_meshes()
        build_far()
        build_city()
        self.park = build_trees()
        self.site = build_site()
        self.mach = build_machines()
        self.towers = [Tower(-1, 0.), Tower(1, .5)]
        self.bridge, self.legs, self.ropes = build_bridge()
        self.mall, self.mroof = build_mall()
        self.lake, self.jets = build_lake()
        self.traffic = Traffic()
        build_world()
        L = bpy.data.lights.new('sun', 'SUN')
        L.angle = math.radians(1.0)
        self.sun = add(L, 'sun')
        self.cam = build_camera()
        m = Mesh()
        m.lathe([(0, 0), (.9, .9), (0, 1.8)], 8)
        me = m.data('beacon', [M['beacon']])
        self.beacons = [add(me, loc=(s * TX, 0, 451.5)) for s in (-1, 1)]

    def update(self, t):
        el, az = math.radians(keyed(SKYK['el'], t)), math.radians(keyed(SKYK['az'], t))
        sd = Vector((math.cos(el) * math.cos(az), math.cos(el) * math.sin(az), math.sin(el)))
        self.sun.rotation_euler = sd.to_track_quat('Z', 'Y').to_euler()
        self.sun.data.energy = keyed(SKYK['sun'], t)
        self.sun.data.color = keyed(SKYK['sc'], t)
        show(self.sun, self.sun.data.energy > .01)
        for k in ('horizon', 'zenith', 'glow', 'cloud'):
            setg(k, keyed(SKYK[k], t))
        setg('sun', tuple(sd))
        setg('time', t)
        setg('night', ramp(t, 33.2, 36.8))
        setg('dusk', ramp(t, 30, 34))
        fin = ramp(t, 24.5, 30)
        setg('finish', fin)
        scene.view_settings.exposure = keyed(SKYK['ev'], t)
        # --- korekan, rakit, besmen
        S = self.site
        dep = 21 * clamp((t + 1.1) / 5.2) ** .9
        base = keyed([(0, 0), (4.9, 0), (6.9, 1), (99, 1)], t)
        on = t < 8.4
        show(S['pit'], on)
        if on:
            rough = S['n'] * 1.3 * clamp((4.8 - t) / 1.5) * (S['floor'] < -1)
            z = np.maximum(S['floor'], -dep + rough * 1.6) + rough * .3
            z = np.where(S['floor'] >= -.01, .1, np.minimum(z, .1))
            co = np.stack([S['X'], S['Y'], z], -1).astype(np.float32)
            S['pit'].data.vertices.foreach_set('co', co.ravel())
            S['pit'].data.update()
        q = ramp(t, 4.3, 5.7)
        show(S['raft'], q > 0 and t < 8.5)
        S['raft'].location[2], S['raft'].scale[2] = -21.2, max(.02, 5 * q)
        c = ramp(t, 5.6, 7.0)
        show(S['cols'], c > 0 and t < 8.5)
        S['cols'].location[2], S['cols'].scale[2] = -17, max(.02, 17 * c)
        k = ramp(t, 6.1, 7.4)
        show(S['deck'], k > 0)
        S['deck'].location[2] = -17 + 16.45 * k
        for o, end in zip(S['clut'], (25.5, 14.2)):
            show(o, 7.3 < t < end)
            o.scale[2] = max(.02, ramp(t, 7.3, 8.2))
        show(S['plaza'], t > 25.5)
        show(S['yard'], t < 27)
        # --- jentera
        for b, u, x, y, ph, w in self.mach['exc']:
            on = t < 4.7
            show(b, on); show(u, on)
            if on:
                i = int(np.argmin(np.abs(S['X'][0] - x)))
                j = int(np.argmin(np.abs(S['Y'][:, 0] - y)))
                zz = float(max(S['floor'][j, i], -dep)) + .4
                b.location = u.location = (x, y, zz)
                u.rotation_euler[2] = ph + 1.5 * math.sin(t * w * 1.6 + ph)
        PATH = [(-205, 128), (-120, 116), (-98, 115), (80, 115), (86, 90), (40, 60), (-40, 62), (-70, 100), (-98, 119), (-125, 128), (-160, 190), (-205, 200)]
        PATH2 = [(-190, -70), (-190, -140), (0, -100), (190, -110), (160, 60), (165, 210), (0, 160), (-160, 170), (-190, 60), (-190, -70)]
        for i, (o, s) in enumerate(self.mach['truck']):
            on = t < 23.5 and (i % 2 == 0 and t < 4.8 or i % 2 == 1)
            show(o, on)
            if on:
                P = PATH if i % 2 == 0 else PATH2
                u = (s + t * .055) % 1 * (len(P) - 1)
                a = int(u)
                f = u - a
                p, qq = P[a], P[a + 1]
                x, y = p[0] + (qq[0]-p[0])*f, p[1] + (qq[1]-p[1])*f
                z = float(np.maximum(pit_floor(np.array(x), np.array(y)), -dep)) if i % 2 == 0 else 0.
                o.location = (x, y, z + .2)
                o.rotation_euler[2] = math.atan2(qq[1]-p[1], qq[0]-p[0])
        for o, x, y, i in self.mach['rig']:
            deck = i in (1, 3, 5, 8) and 7.6 < t < (13.4 if i >= 5 else 23)
            show(o, 1.6 + i * .12 < t < 4.7 or deck)
            o.location = ((-4 if i == 1 else 4) if deck and i < 5 else x, (-28 if i == 1 else 8) if deck and i < 5 else y + 18 * deck, .2 if deck else -dep + .5)
            o.rotation_euler[2] = i + .4 * math.sin(t * 1.5 + i)
        # --- menara
        ps = [T.update(t) for T in self.towers]
        # --- jambatan langit diangkat, kemudian kaki penyokong berayun masuk
        l = ramp(t, 20.6, 23.0)
        show(self.ropes, 20.3 < t < 23.4)
        z = 3 + (BRIDGE_Z - 3) * l
        self.bridge.location[2] = z
        for ch in self.bridge.children:
            show(ch, t > 20.0)
        self.ropes.location[2], self.ropes.scale[2] = z + 9, max(.1, 232 - z - 9)
        w = ramp(t, 22.7, 24.3)
        ang = math.atan2(28.2 - 1.6, BRIDGE_Z - 118 - .5)
        for g, sx in zip(self.legs, (-1, 1)):
            for ch in g.children:
                show(ch, t > 21.4)
            g.rotation_euler[1] = -sx * ang * w
        # --- pusat beli-belah & taman
        mp = clamp((t - 13.5) / 8.5) * 5
        for i, o in enumerate(self.mall):
            f = clamp(mp - i)
            show(o, f > 0)
            o.scale[2] = max(.02, f)
        r = ramp(t, 22, 24.5)
        show(self.mroof, r > 0)
        self.mroof.scale[2], self.mroof.location[2] = max(.02, r), 27 * (1 - r)
        g = ramp(t, 26.8, 30.5)
        for o in self.park:
            show(o, g > 0)
            o.scale = (max(g, .01),) * 3
        lk = ramp(t, 26.2, 28.4)
        show(self.lake, lk > 0)
        self.lake.scale = (max(lk, .01), max(lk, .01), 1)
        self.lake.location[1] = LAKE[1] * (1 - lk)
        j = ramp(t, 30.5, 32.5)
        for o, h, k in self.jets:
            show(o, j > 0)
            o.scale = (1.4, 1.4, max(.02, j * h * (.72 + .28 * math.sin(t * 2.2 + k * .7))))
        for b in self.beacons:
            show(b, t > 28.6 and (t * 1.0) % 1.4 < .8)
        self.traffic.update(t)
        return ps


def setup_render(a):
    r = scene.render
    r.engine = 'CYCLES'
    r.resolution_x, r.resolution_y, r.resolution_percentage = a.w, a.h, a.scale
    r.fps = FPS
    r.use_persistent_data = True
    r.image_settings.file_format = 'PNG'
    r.image_settings.color_depth = '8'
    r.image_settings.compression = 20
    r.use_motion_blur = a.blur
    r.motion_blur_shutter = .45
    c = scene.cycles
    c.device = 'CPU'
    c.samples, c.use_adaptive_sampling, c.adaptive_threshold = a.spp, True, .06
    c.adaptive_min_samples = 4
    c.use_denoising, c.denoiser = True, 'OPENIMAGEDENOISE'
    c.denoising_input_passes, c.denoising_prefilter = 'RGB_ALBEDO_NORMAL', 'FAST'
    c.max_bounces, c.diffuse_bounces, c.glossy_bounces = 3, 2, 2
    c.transparent_max_bounces, c.transmission_bounces = 6, 1
    c.caustics_reflective = c.caustics_refractive = False
    c.sample_clamp_indirect = 3
    c.use_light_tree = False
    scene.view_settings.view_transform = 'AgX'
    scene.view_settings.look = 'AgX - Medium High Contrast'


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('--frames', default='0:768')
    ap.add_argument('--out', default='frames')
    ap.add_argument('--w', type=int, default=720)
    ap.add_argument('--h', type=int, default=1280)
    ap.add_argument('--scale', type=int, default=100)
    ap.add_argument('--spp', type=int, default=32)
    ap.add_argument('--blur', type=int, default=0)
    ap.add_argument('--threads', type=int, default=0)
    a = ap.parse_args()
    setup_render(a)
    if a.threads:
        scene.render.threads_mode, scene.render.threads = 'FIXED', a.threads
    t0 = time.time()
    W = World()
    print('bina', round(time.time() - t0, 1), 's', flush=True)
    p = [int(x) for x in a.frames.split(':')] if ':' in a.frames else None
    fr = range(*p) if p else [int(x) for x in a.frames.split(',')]
    os.makedirs(a.out, exist_ok=True)
    for f in fr:
        path = os.path.abspath(f'{a.out}/{f:04d}.png')
        if os.path.exists(path) and p:
            continue
        t0 = time.time()
        scene.frame_set(f)
        W.update(f / FPS * TEMPO)
        scene.render.filepath = path
        bpy.ops.render.render(write_still=True)
        print('bingkai', f, round(time.time() - t0, 1), 's', flush=True)
