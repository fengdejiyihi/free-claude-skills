#!/usr/bin/env python3
"""Render a trusted local score to stereo stems and a two-pass EBU R128 master."""
import json
import runpy
import subprocess
import sys
from pathlib import Path
import numpy as np
import soundfile as sf
from scipy.signal import butter, sosfilt
from scipy.ndimage import uniform_filter1d
import sampler
import sfx
import voice
from sfx import SR


def rms(x):
    return np.sqrt(np.mean(x*x, dtype=np.float64))


def clean(x, cutoff):
    return sosfilt(butter(2,cutoff,'highpass',fs=SR,output='sos'),x,axis=0).astype('float32')


def master(raw, dest):
    # Leave intersample headroom for AAC. First measure the actual three-stem sum.
    base = ['ffmpeg','-y','-hide_banner','-nostats','-i',raw,'-af']
    filt = 'loudnorm=I=-14:TP=-1.8:LRA=11:print_format=json'
    r = subprocess.run(base+[filt,'-f','null','-'],capture_output=True,text=True,check=True)
    stats = json.loads(r.stderr[r.stderr.rfind('{'):r.stderr.rfind('}')+1])
    if not np.isfinite(float(stats['input_i'])):
        if sf.info(raw).duration and np.max(abs(sf.read(raw)[0]))==0:
            raw.replace(dest)  # empty scaffold can render before scoring
            return
        raise ValueError('Unmeasurable mix')
    for dest_key,src_key in [('measured_I','input_i'),('measured_LRA','input_lra'),
                             ('measured_TP','input_tp'),('measured_thresh','input_thresh'),
                             ('offset','target_offset')]:
        filt += f':{dest_key}={stats[src_key]}'
    subprocess.run(base+[filt+':linear=true','-ar',str(SR),'-c:a','pcm_s24le',dest],
                   check=True,stdout=subprocess.DEVNULL,stderr=subprocess.PIPE)
    raw.unlink()


def mix(score, out):
    out.mkdir(parents=True, exist_ok=True)
    sys.path.insert(1,str(score.parent))
    cfg = runpy.run_path(str(score))
    dur = cfg['duration']
    if not 0 < dur <= 60:
        raise ValueError('Expected 0 < duration <= 60')
    for e in [*cfg['events'],*cfg['sfx']]:
        if not 0 <= (e['t'] if isinstance(e,dict) else e[0]) < dur:
            raise ValueError(f'Event outside picture: {e}')
    music = sampler.render(cfg['events'],dur,master=False)
    music = clean(sampler.room(music,**cfg.get('reverb',dict(size=.34,mix=.16))),54)
    if rms(music)>0:
        music *= .074 / rms(music)
    fx, vo = np.zeros_like(music), np.zeros_like(music)
    for e in cfg['sfx']:
        opts = {k:e[k] for k in ('dur','seed','brightness') if k in e}
        sfx.add(fx,sfx.effect(e['name'],**opts),e['t'],e.get('gain',.15),e.get('pan',0))
    fx = clean(fx,47)
    table = voice.generate(cfg['voice'], out/'voice', dur)
    duck = np.ones(len(music),np.float32)
    for line in table:
        a,b = round(SR*line['t']), round(SR*line['end'])
        duck[a:b] = .46
    music *= uniform_filter1d(duck,size=round(.22*SR))[:,None]
    for line in table:
        a = round(SR*line['t'])
        x, rate = sf.read(out/'voice'/line['file'],dtype='float32')
        if rate != SR or x.ndim != 1 or not rms(x):
            raise ValueError('Invalid narration WAV')
        x = sfx.compress(clean(x,88),thr=.085,ratio=3.8)
        bed = rms(music[a:a+len(x)])
        x *= np.clip(bed*10**.5,.075,.16)/rms(x)
        sfx.add(vo,x,line['t'])
        if bed:
            line['over_music_db'] = round(float(20*np.log10(rms(x)/bed)),2)
    for name, track in [('music',music),('fx',fx),('vo',vo)]:
        tail = min(len(track),round(SR*(.72 if name == 'music' else .05)))
        track[-tail:] *= np.linspace(1,0,tail)[:,None]
        sf.write(out/(name+'.wav'),track,SR,subtype='FLOAT')
    total = music+fx+vo
    if rms(total):
        total *= .15/rms(total)
    # Apply the same look-ahead gain to both channels to preserve the stereo image.
    peak = np.max(abs(total),axis=1)
    total *= (sfx.limit(peak,.75)/np.maximum(peak,1e-10))[:,None]
    raw = out/'premaster.wav'
    sf.write(raw,total,SR,subtype='FLOAT')
    master(raw,out/'mix.wav')
    names = sorted(sampler.USED)
    info = dict(duration=dur,instruments=names,credits=sampler.credits(names),
                effects=len(cfg['sfx']),voice=table)
    (out/'audio.json').write_text(json.dumps(info,indent=2))
    print(json.dumps(info,indent=2))


if __name__ == '__main__':
    path = Path(sys.argv[1]).resolve()
    mix(path,Path(sys.argv[2]) if len(sys.argv)>2 else path.parent/'out')
