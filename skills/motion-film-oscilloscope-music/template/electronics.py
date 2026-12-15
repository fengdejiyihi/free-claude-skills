"""Add voltage-controlled voices to the kit stems. Gate after the room return."""
from pathlib import Path
import numpy as np
import soundfile as sf
from scipy.signal import butter,sosfilt
import mix,sfx
from score import T,duration,step,bars
out=Path('out')
sr=sfx.SR
music=sf.read(out/'music.wav',dtype='float32')[0]
fx=sf.read(out/'fx.wav',dtype='float32')[0]
keys=np.zeros_like(music)
rng=np.random.default_rng(1781)
pi=np.pi
def time(d):return np.arange(round(sr*d))/sr
def env(t,a,r):return np.minimum(1,t/a)*np.clip((t[-1]-t)/r,0,1)
def phase(p,t):return 2*pi*440*2**((p-69)/12)*t
def bass(t0,p,d,g,square):
    t=time(d)
    w=phase(p,t)+.65*(1-np.exp(-80*t))
    box=sum(np.sin(w*k)/k for k in (1,3,5,7,9))
    y=.83*np.sin(w)+.39*np.sin(2*w)+.20*np.sin(3*w)
    y+=square*(box+.55*np.sin(4*w))*np.exp(-4*t)
    y*=env(t,.006,.095)*(.57+.43*np.exp(-5*t))
    sfx.add(keys,y,t0,g)
    # A short, pitched overtone makes the fundamental audible on small speakers.
    sfx.add(keys,np.sin(4*w+1.85*np.sin(2*w)*np.exp(-14*t))*np.exp(-9*t)*env(t,.004,.06),t0,.47*g,.14)
def pad(t0,ps,d):
    t=time(d)
    for i,p in enumerate(ps):
        w=phase(p,t)
        y=np.sin(w+.34*np.sin(2*w+.3*t))+.55*np.sin(w*1.003)+.48*np.sin(w*.997)
        y*=env(t,.29,.68)*(.83-.17*np.cos(4*pi*t))
        sfx.add(keys,y,t0,.235,(i-1.5)*.41)
for j,pitches in enumerate([[38,45,41,38],[38,45,41,48],[38,45,41,40],[36,43,40,33]]):
    for k,p in enumerate(pitches):
        bass(2*j+[0,3,7,12][k]*step,p,[.34,.47,.59,.44][k],.94 if k==0 else .74,.09*j)
for t0,root in bars:
    floating=T['petals']<=t0<T['profile']
    rhythm=[0,6,10] if floating else [0,3,6,8,11,14]
    if t0==T['burst']+4:rhythm=[0,6,10]
    for i,k in enumerate(rhythm):
        p=root+(12 if k in (3,11) else 7 if k==6 else 0)
        d=.64 if floating else .21 if k in (3,6,11,14) else .35
        bass(t0+k*step,p,d,.64 if i else .79,.32 if floating else .64)
    if t0>=T['petals']:
        chord={38:[53,57,64,69],36:[52,55,62,67],34:[53,57,62,65]}[root]
        pad(t0,chord,2.68 if t0!=32 else 3.)
bass(26,33,.91,.85,.84)
bass(T['burst'],50,1.3,.72,.38)
bass(34,38,.94,.54,.08)
music*=.64
music+=keys*(.057/mix.rms(keys))
for a,b in [(0,T['silence']),(T['burst'],duration)]:
    t=time(b-a)
    hum=.003*np.sin(120*2*pi*t)+.00115*np.sin(2*pi*8090*t+.2*np.sin(18*t))
    sfx.add(fx,hum*env(t,.012,.08),a)
for key,d in [('sine',1.55),('lissajous',1),('cube',1.25),('petals',1.5),('profile',2),('collapse',.5),('burst',1.32)]:
    t=time(d)
    hiss=sosfilt(butter(2,[1520,7200],fs=sr,btype='band',output='sos'),rng.normal(size=len(t)))
    u=t/d
    y=hiss*(.31+.69*np.cos(4*pi*t)**2)*np.sin(pi*u)
    if key=='collapse':y+=np.sin(2*pi*(935*t-821*t*t))*np.sin(pi*u)*1.1
    for ch in range(2):
        start=round(sr*T[key])
        fx[start:start+len(t),ch]+=(.056 if key=='collapse' else .032)*y*np.sqrt(u if ch else 1-u)
for stem in [music,fx]:
    for a,b in [(T['breath'],T['profile']),(T['silence'],T['burst'])]:
        left,right=round(sr*a),round(sr*b)
        stem[left-2400:left]*=np.linspace(1,0,2400)[:,None]
        if a==T['breath'] and stem is fx:stem[left:right]*=.13
        else:stem[left:right]=0
    stem[-24000:]*=np.linspace(1,0,24000)[:,None]
for name,stem in [('music',music),('fx',fx)]:
    sf.write(out/(name+'.wav'),stem,sr,subtype='FLOAT')
total=music+fx
total*=.15/mix.rms(total)
peak=np.max(abs(total),axis=1)
total*=(sfx.limit(peak,.75)/np.maximum(peak,1e-10))[:,None]
sf.write(out/'electronic.wav',total,sr,subtype='FLOAT')
mix.master(out/'electronic.wav',out/'mix.wav')
