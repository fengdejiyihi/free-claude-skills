"""Render and time CosyVoice lines. Never store the API key."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import subprocess
import tempfile
import soundfile as sf


def synth(text, voice, rate, path):
    import dashscope
    from dashscope.audio.tts_v2 import SpeechSynthesizer, AudioFormat
    if not os.getenv('DASHSCOPE_API_KEY'):
        raise RuntimeError('Set DASHSCOPE_API_KEY to synthesize new lines')
    dashscope.api_key = os.environ['DASHSCOPE_API_KEY']
    try:
        client = SpeechSynthesizer(model='cosyvoice-v2', voice=voice,
                                   format=AudioFormat.WAV_24000HZ_MONO_16BIT, speech_rate=rate)
        data = client.call(text, timeout_millis=45000)
    except Exception as exc:
        raise RuntimeError(f'CosyVoice {voice}: {type(exc).__name__}') from None
    if not data:
        raise RuntimeError('CosyVoice returned no audio')
    with tempfile.TemporaryDirectory(dir=path.parent) as temp:
        raw = Path(temp) / 'raw.wav'
        raw.write_bytes(data)
        cooked = raw.with_name('line.wav')
        subprocess.run(['ffmpeg','-v','error','-i',raw,'-ar','48000','-ac','1',cooked], check=True)
        cooked.replace(path)


def generate(lines, out, duration):
    out = Path(out)
    out.mkdir(parents=True, exist_ok=True)
    table = []
    lines = sorted(lines, key=lambda l: l['t'])
    for i, line in enumerate(lines):
        start = line['t']
        stop = lines[i+1]['t'] if i+1 < len(lines) else duration
        stop = min(stop, line.get('end', duration), duration)
        args = line['text'].strip(), line.get('voice', 'loongabby_v2'), line.get('rate', .95)
        if not args[0] or not 0 <= start < stop or not .5 <= args[2] <= 2:
            raise ValueError(f'Invalid line {i+1}')
        key = hashlib.sha256(json.dumps(args).encode()).hexdigest()[:16]
        path = out / f'line-{i+1:02}-{key}.wav'
        flac = path.with_suffix('.flac')
        if not path.exists() and flac.exists():
            subprocess.run(['ffmpeg','-v','error','-y','-i',flac,'-c:a','pcm_s16le',path], check=True)
        if not path.exists():
            synth(*args, path)
        dur = sf.info(path).duration
        if dur <= 0 or start + dur > stop + 1e-6:
            raise ValueError(f'Line {i+1} needs {dur:.3f}s, slot {stop-start:.3f}s')
        table.append(dict(t=start, duration=dur, end=start+dur, file=path.name, voice=args[1]))
    (out / 'durations.json').write_text(json.dumps(table, indent=2))
    return table


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('lines', type=Path)
    parser.add_argument('out', type=Path)
    parser.add_argument('--duration', type=float, default=60)
    args = parser.parse_args()
    print(generate(json.loads(args.lines.read_text()), args.out, args.duration))
