from pathlib import Path
import json
import subprocess
import wave
import numpy as np

ROOT = Path(__file__).resolve().parent
RATE = 48000
timeline = json.loads((ROOT / 'timeline.render.json').read_text(encoding='utf-8'))
length = round(timeline['TOTAL'] / timeline['FPS'] * RATE)

def decode(path):
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', str(path), '-ac', '2', '-ar', str(RATE), '-f', 'f32le', 'pipe:1'])
    return np.frombuffer(raw, '<f4').reshape(-1, 2).copy()

def save(path, samples):
    with wave.open(str(path), 'wb') as output:
        output.setparams((2, 2, RATE, 0, 'NONE', 'not compressed'))
        output.writeframes((samples.clip(-.999, .999) * 32767).astype('<i2').tobytes())

music = decode(ROOT / 'public/audio/music-source.mp3')
start = round(.2925 * RATE)
music = music[start:start + length]
music *= min(.58 / np.max(np.abs(music)), .095 / np.sqrt(np.mean(music ** 2)))
music[:round(.3 * RATE)] *= np.linspace(0, 1, round(.3 * RATE))[:, None]
music[-round(1.8 * RATE):] *= np.linspace(1, 0, round(1.8 * RATE))[:, None]
save(ROOT / 'public/audio/music.wav', music)

swish = decode(ROOT / 'public/audio/sfx/fs-878248.mp3')
swish *= .78 / np.max(np.abs(swish))
contact = decode(ROOT / 'public/audio/sfx/fs-568758.mp3')[round(.11 * RATE):]
contact *= .70 / np.max(np.abs(contact))
contact[-round(.15 * RATE):] *= np.linspace(1, 0, round(.15 * RATE))[:, None]
save(ROOT / 'public/audio/swish.wav', swish)
save(ROOT / 'public/audio/contact.wav', contact)
clips = {'audio/swish.wav': swish, 'audio/contact.wav': contact}
sfx = np.zeros((length, 2), np.float32)
for cue in timeline['SOUND_CUES']:
    at = round(cue['from'] / timeline['FPS'] * RATE)
    clip = clips[cue['src']][:round(cue['duration'] / timeline['FPS'] * RATE)]
    available = min(len(clip), length - at)
    sfx[at:at + available] += clip[:available] * cue['volume']
save(ROOT / 'public/audio/sfx-only.wav', sfx)
save(ROOT / 'public/audio/mix-all.wav', music + sfx)
print('24 second stereo score prepared. Sample peak', float(np.max(np.abs(music + sfx))))
