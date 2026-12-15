"""AFTERGLOW, D minor, 120 BPM. Positions in a bar are sixteenths."""
import json
from pathlib import Path
import celesta

doc = json.loads(Path(__file__).with_name('cues.json').read_text())
duration = doc['duration']
T = {c['id']: c['t'] for c in doc['cues']}
events, sfx, voice = [], [], []
reverb = dict(size=.33,mix=.135)
beat = 60/120
step = beat/4
if __name__ != 'score':
    celesta.register()

def note(t,inst,p,d,v,g,pan=0):
    events.append((t,inst,p,d,v,pan,g))

def effect(t,name,d,g,p=0):
    sfx.append(dict(t=t,name=name,dur=d,gain=g,pan=p,seed=len(sfx)+117))

# Each phrase borrows the preceding phrase's last pitch.
V,C,B,K='vibraphone',celesta.name,'contrabass_pizz','drum_kit'
a,b,c,h,j=[T[key] for key in ('lissajous','cube','petals','profile','burst')]
for start,phrase in [
    (a,[74,81,77,76,69,72,74,69]), (b,[74,69,72,77,76,72,69,64]),
    (b+4,[70,74,77,81]), (c,[69,74,76,77,79,76,72,69]),
    (c+4,[77,76,74]), (h,[74,81,77,76,77,72,69,70]),
    (h+4,[72,76,79,81,81]), (j,[74,81,77,76,70,77,81,84]),
    (j+4,[81,77,76,74])]:
    for i,p in enumerate(phrase):
        t=start+2*(i//4)+[0,3,7,10][i%4]*step
        note(t,V,p,1.76 if t==b+5.25 or t>=33 else .65,.66 if i%4==0 else .51,.64,-.24)
        if t==a or t==j:
            note(t,V,62,1.6,.65,.6,.18)
        if i%4==1:note(t+.375,V,p,.36,.3,.37,.49)

# Acoustic celesta enters high on the bloom and answers in contrary motion.
for start,pitches in [(c,[86,81,77,76,74,77,81,84]),(c+2,[84,79,76,74,72,76,79,81]),
                      (c+4,[81,77,76,74]),(h,[86,81,77,81,84,81,77,76]),
                      (h+2,[82,77,74,77,81,77,74,70]),(h+4,[84,79,76,79,81,84,86,88]),
                      (j,[86,81,77,76,74,81,84,86]),(j+2,[82,81,77,74,76,77,81,84]),
                      (j+4,[81,77,76,74])]:
    for i,p in enumerate(pitches):
        off=[0,2,5,6,8,10,13,15][i]
        if start>=h and start<j:off=[0,2,4,6,8,10,12,14][i]
        note(start+off*step,C,p,.36 if i%4 else .67,.68 if i%4==0 else .46,.64,.32 if i%2 else .12)

note(T['pluck'],B,33,.48,.78,.72)
bars=[(b,38),(b+2,36),(b+4,34),(c,38),(c+2,36),(c+4,34),
      (h,38),(h+2,34),(h+4,36),(j,38),(j+2,34),(j+4,38)]
for start,root in bars:
    flower=c<=start<h
    last=start==j+4
    for k in ([0,7] if flower or last else [0,6,11,14]):
        note(start+k*step,B,root+(12 if k==11 else 7 if k==6 else 0),.42,.75 if k==0 else .54,.74,-.07)
    for k in ([0] if flower or last else [0,6,8,14] if start>=h else [0,8,11]):
        note(start+k*step,K,'kick_drum_right',.37,.9 if not k else .71,1.45)
    if not last:
        for k in ([4,12] if start>=h else [12] if not flower else []):
            note(start+k*step,K,'snare_1',.29,.66,.64,.08)
        for k in ([2,10] if flower or start==b else range(2,16,4) if start<b+4 else range(1,16,2)):
            note(start+k*step,K,'hi_hat_closed',.106,.41 if k%4==1 else .55,.34,-.36)
        if start==b+4 or start==h+4:
            for k in [12,13,14,15]:
                note(start+k*step,K,'tom_2',.185,.48+.09*(k-12),.62,(k-13.5)*.27)
note(h+2,K,'hi_hat_closed',.2,.87,.47,.23)
note(j,K,'crash_left',1.46,.53,.29,-.3)
note(j+6,V,74,.96,.53,.78,.12)
for t,g in [(0,.20),(b,.072),(b+2,.058),(b+4,.053),(T['collapse'],.11),(j,.21)]:
    effect(t,'click',.092,g)
    effect(t+.021,'keyboard',.067,.45*g,-.16)
for t in (a,b,c,h,j):
    effect(t,'whoosh',.55,.032,.08)
effect(j,'thump',.43,.16)
for i in range(9):effect(j+.25+i*step,'click',.035,.026,(i-4)*.15)
