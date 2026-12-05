"""福星何大師: share the rendered video across BGM / no-BGM deliverables."""
from pathlib import Path
import subprocess

root = Path(__file__).resolve().parents[1] / 'examples/brand-mug'
out = root / 'out'
master = out / 'fuxing-ho-brand-mug-v1.mp4'
temporary = out / 'final-mux.mp4'
subprocess.run(['ffmpeg','-v','error','-y','-i',str(master),'-i',str(root/'public/audio/mix-all.wav'),'-map','0:v:0','-map','1:a:0','-c:v','copy','-c:a','aac','-b:a','192k','-t','24','-movflags','+faststart',str(temporary)],check=True)
temporary.replace(master)
subprocess.run(['ffmpeg','-v','error','-y','-i',str(master),'-i',str(root/'public/audio/sfx-only.wav'),'-map','0:v:0','-map','1:a:0','-c:v','copy','-c:a','aac','-b:a','192k','-t','24','-movflags','+faststart',str(out/'fuxing-ho-brand-mug-no-bgm-v1.mp4')],check=True)
print('Both 24-second versions prepared from the same video stream.')
