"""Register a small, pinned CC0 celesta bank in the kit sampler for this process."""
import hashlib, json, subprocess
from pathlib import Path
import numpy as np
import soundfile as sf
import sampler as S

repo = 'https://raw.githubusercontent.com/Digital-Defiance/copyist-celesta/b156e4645c686e75b4e742081f220b77414f33bd/samples/'
bank = 'afterglow-celesta-b156e46'
name = 'mustel_celesta'
roots = {
    "072_C5.wav": "65c253ccc0fdb18f4fd88e4345993ef163c1bb5e",
    "074_D5.wav": "55a707c053d8a544447668042c208c8f97e35692",
    "078_Fs5.wav": "1f066acf23e03367c5b295b82eb5f0694247d3a6",
    "080_Gs5.wav": "410df415eaa03c922085844d8f722f78446d2000",
    "084_C6.wav": "93cb6fe2ad90d0983b22072269c9e24b680f1caf",
    "086_D6.wav": "e49d0e0045c9f2e9ba2df923467dbf5a207830a8"
}

def register():
    dest = S.ROOT / bank
    dest.mkdir(parents=True, exist_ok=True)
    zones = []
    for file, sha in roots.items():
        path = dest / file
        if not path.exists():
            data = subprocess.check_output(['curl','-fsSL','--max-time','40',repo+file])
        else:
            data = path.read_bytes()
        blob = f'blob {len(data)}\0'.encode()+data
        if hashlib.sha1(blob).hexdigest() != sha:
            raise ValueError(f'Checksum mismatch: {file}')
        if not path.exists():
            path.write_bytes(data)
        x,sr = sf.read(path)
        on = max(0,int(np.argmax(abs(x)>.035*max(abs(x))))-int(sr*.003))
        rms = float(np.sqrt(np.mean(x[on:on+sr//3]**2)))
        zones.append(dict(f=bank+'/'+file,on=on,root=int(file[:3]),vel=None,rms=rms))
    (dest/'index.json').write_text(json.dumps({name:dict(zones=zones)}))
    S.REG[name] = dict(src=bank+'/mono',kind='decay',rel=.32)
    S.LIC[bank] = ('Neil Bickford, A Sampled Celesta (Copyist mono subset)', 'CC0', None)
