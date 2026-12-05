"""福星何大師: decode, format, audio levels and output sound alignment checks."""
from pathlib import Path
import json, subprocess
import numpy as np

repo = Path(__file__).resolve().parents[1]
p = repo / 'examples/brand-mug'
out = p / 'out'
files = [out/'fuxing-ho-brand-mug-v1.mp4', out/'fuxing-ho-brand-mug-no-bgm-v1.mp4']
report = {'videos': [], 'human_listening': 'not_run', 'audio_sync': []}
hashes = []
for f in files:
    probe = json.loads(subprocess.check_output(['ffprobe','-v','quiet','-show_streams','-show_format','-of','json',str(f)]))
    video = next(x for x in probe['streams'] if x['codec_type']=='video')
    audio = next(x for x in probe['streams'] if x['codec_type']=='audio')
    decoded = subprocess.run(['ffmpeg','-v','error','-xerror','-i',str(f),'-f','null','-'],capture_output=True)
    assert decoded.returncode == 0, decoded.stderr
    assert (video['width'],video['height'],int(video['nb_frames'])) == (1920,1080,720)
    assert abs(float(probe['format']['duration'])-24) < .05
    hashes.append(subprocess.check_output(['ffmpeg','-v','error','-i',str(f),'-map','0:v:0','-c','copy','-f','hash','-hash','sha256','-']).decode().strip())
    loud = subprocess.run(['ffmpeg','-hide_banner','-i',str(f),'-af','loudnorm=print_format=json','-f','null','-'],capture_output=True).stderr.decode('utf-8','replace')
    levels = json.loads(loud[loud.rfind('{'):loud.rfind('}')+1])
    assert float(levels['input_tp']) < 0
    report['videos'].append({'file':f.name,'width':video['width'],'height':video['height'],'fps':video['r_frame_rate'],'frames':int(video['nb_frames']),'duration':float(probe['format']['duration']),'channels':audio['channels'],'sample_rate':audio['sample_rate'],'decode':'pass','lufs':float(levels['input_i']),'true_peak_dbtp':float(levels['input_tp'])})
assert hashes[0] == hashes[1]
report['same_video_bitstream'] = True
report['video_sha256'] = hashes[0]
def mono(path):
    return np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',str(path),'-ac','1','-ar','8000','-f','f32le','-']),'<f4')
rendered = mono(files[1])
timeline = json.loads((p/'timeline.render.json').read_text(encoding='utf-8'))
for cue in timeline['SOUND_CUES']:
    expected = cue['from']/30
    source = mono(p/'public'/cue['src'])[:round(cue['duration']/30*8000)]
    start = round((expected-.08)*8000)
    region = rendered[start:round((expected+.08)*8000)+len(source)]
    actual = (start+int(np.argmax(np.correlate(region,source,'valid'))))/8000
    offset = (actual-expected)*30
    assert abs(offset) <= .5, (cue,offset)
    energy = np.convolve(source.astype(float)**2,np.ones(80)/80,'same')
    peak = float(np.argmax(energy))/8000
    report['audio_sync'].append({'action':cue['action'],'offset_frames':round(offset,4),'peak_distance_from_action_frames':round((actual+peak-cue['target']/30)*30,4)})
out.joinpath('qa').mkdir(exist_ok=True)
for frame in [98,230,440,640,705]:
    subprocess.run(['ffmpeg','-v','error','-y','-i',str(files[0]),'-vf',f'select=eq(n\\,{frame})','-frames:v','1',str(out/'qa'/f'encoded-f{frame}.jpg')],check=True)
(repo/'docs/技術檢查.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8')
print(json.dumps(report,ensure_ascii=False,indent=2))
