# Adapted from lemo-opuscar (MIT)
# Copyright (c) 2026 SecondFirst Pty Ltd, trading as LemoLab
import numpy as np
from scipy.signal import butter, sosfilt
SR = 48000

def compress(x, thr=.25, ratio=3.5, att=.004, rel=.08):
    env = np.zeros_like(x); a, r = np.exp(-1 / (att * SR)), np.exp(-1 / (rel * SR)); e = 0.0
    ax = np.abs(x)
    for i in range(len(x)):
        c = ax[i]; e = a * e + (1 - a) * c if c > e else r * e + (1 - r) * c; env[i] = e
    g = np.where(env > thr, (thr + (env - thr) / ratio) / np.maximum(env, 1e-9), 1.0)
    return x * g


def limit(x, ceil=.9, look=.005):
    """1D look-ahead limiter (for multichannel, call it per channel)"""
    n = int(look * SR); pk = np.abs(x)
    from scipy.ndimage import maximum_filter1d, uniform_filter1d
    m = maximum_filter1d(pk, size=2 * n + 1); g = np.minimum(1, ceil / np.maximum(m, 1e-9)); g = uniform_filter1d(g, size=n)
    return x * g


def add(buf, x, t, gain=1.0, pan=0.0):
    s = round(t * SR)
    if s >= len(buf) or s + len(x) <= 0: return
    if s < 0: x = x[-s:]; s = 0
    e = min(len(buf), s + len(x)); l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
    buf[s:e, 0] += x[:e - s] * gain * l * 1.414; buf[s:e, 1] += x[:e - s] * gain * r * 1.414


# Each event has its own generator so inserting an event cannot change another take.
DUR = dict(click=.065, whoosh=.55, thump=.42, paper=.24, page=.62, wood=.18,
           metal=1.25, glass=1.4, cloth=.52, ink=.15, brush=.68, crackle=2,
           hum=2, rain=3, wind=3, city=3, room=3, typewriter=.19, keyboard=.115,
           shutter=.32, gong=4)
ALIASES = dict(wood_knock='wood', metal_ting='metal', camera_shutter='shutter',
               film='crackle', neon='hum', crt='hum')


def effect(name, dur=None, brightness=.5, seed=1):
    name = ALIASES.get(name, name)
    d = DUR[name] if dur is None else dur
    if not .005 <= d <= 60 or not 0 <= brightness <= 1:
        raise ValueError('Use 0.005..60 s and brightness 0..1')
    rng = np.random.default_rng(seed)
    t = np.arange(round(SR*d))/SR
    u = t/d
    b = .65 + .7*brightness
    noise = rng.standard_normal(len(t))
    def band(lo, hi):
        x = sosfilt(butter(2, [lo*b,hi*b], 'band', fs=SR, output='sos'), noise)
        return x / (np.std(x)+1e-9)
    def sin(f):
        return np.sin(2*np.pi*f*t)
    def burst(at, decay):
        return np.exp(-np.maximum(0,u-at)*decay)*(u>=at)
    def gust(rate):
        k = max(3,round(d*rate))
        return np.interp(u,np.linspace(0,1,k),rng.uniform(.18,1,k))
    arc = np.sin(np.pi*u)
    if name in ('click','keyboard','typewriter','shutter'):
        count = {'click':1,'keyboard':2,'typewriter':3,'shutter':4}[name]
        env = sum(burst(a,32)*v for a,v in [(0,1),(.34,.7),(.51,.43),(.63,.8)][:count])
        pitch = {'click':2600,'keyboard':550,'typewriter':1350,'shutter':305}[name]
        x = (band(940,6900)*.58 + sin(pitch*b)+.55*sin(pitch*b*1.58))*env
        if count >= 3:
            x += .34*band(170,1400)*burst(.18,6)
    elif name in ('paper','page','brush','cloth','whoosh'):
        lo,hi,rate = dict(paper=(1250,9500,150),page=(420,6200,65),cloth=(160,2400,32),
                          brush=(770,5400,95),whoosh=(95,1700,8))[name]
        x = band(lo,hi)*arc**1.4*gust(rate)
        if name=='page':
            x += band(1200,8000)*(.5*burst(.2,27)+.4*burst(.78,20))
        if name=='whoosh':
            x += band(1100,6000)*arc**5*u + band(60,350)*arc**2*.75
    elif name in ('metal','glass','gong','wood'):
        root,ratios = dict(wood=(410,[1,1.62,2.9]),metal=(1150,[1,2.72,4.13,6.6]),
                           glass=(1650,[1,1.005,2.34,4.15]),gong=(121,[1,1.025,1.48,2.43,3.12,4.36,6.2,9.1]))[name]
        x = sum(sin(root*b*r)*np.exp(-(4+i*.9)*u)/(1+i*.43) for i,r in enumerate(ratios))
        if name=='gong':
            x *= 1-np.exp(-80*u)
        x += band(440,7000)*burst(0,110)*(.84 if name=='wood' else .22)
    elif name in ('ink','thump'):
        f = 460 if name=='ink' else 65
        x = np.sin(2*np.pi*f*b*(t + (.65 if name=='ink' else -.15)*t*np.exp(-7*u)))*np.exp(-6*u)
        x += band(440,5700)*burst(0,46)*.21
    elif name=='crackle':
        x = band(1800,9000)*.015 + (rng.random(len(t))<.0008)*noise
    elif name=='hum':
        x = (.7*sin(60)+sin(120)+.22*sin(240)+.024*sin(5300*b))*(.62+.38*gust(17)) + .014*band(600,6600)
    elif name=='rain':
        x = band(380,7900)*.47 + band(2200,11500)*gust(94)
    elif name=='city':
        x = band(70,680)*gust(2) + band(550,2400)*.15 + .12*sin(384)*gust(1)**5
    elif name=='wind':
        x = band(80,670)*gust(3)**2+.27*band(420,2500)*gust(1)
    else:
        x = band(80,760)*.8 + band(390,4900)*.27
    fade = min(d*.2, .05 if name in ('room','wind','city','rain','hum','crackle') else .001)
    x *= np.minimum(1,t/fade)*np.clip((d-t-1/SR)/fade,0,1)
    return (.8*x/(np.max(np.abs(x))+1e-9)).astype(np.float32)


def _bind(name):
    def make(dur=None, brightness=.5, seed=1):
        return effect(name,dur,brightness,seed)
    return make


for _name in (*DUR,*ALIASES):
    globals()[_name] = _bind(_name)
