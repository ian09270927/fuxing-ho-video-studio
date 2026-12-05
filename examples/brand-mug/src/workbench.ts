// Modified for 福星何大師 brand workflow; see ../../../NOTICE.
import { COMPONENTS, DEFAULTS, Fonts, GlobalNote, Main } from './Main';
import { FPS, SHOTS, SOUND_CUES, TOTAL } from './timeline';

const shotProps = [
  { heroTitle: DEFAULTS.heroTitle, heroSubtitle: DEFAULTS.heroSubtitle },
  { detailTitle: DEFAULTS.detailTitle, detailSubtitle: DEFAULTS.detailSubtitle },
  {},
  { outroTitle: DEFAULTS.outroTitle, outroSubtitle: DEFAULTS.outroSubtitle },
];

export const WORKBENCH = {
  name: '福星何大師 · 品牌影片實作室', fps: FPS, width: 1920, height: 1080, total: TOTAL,
  background: '#081C3D', revision: 'fuxing-v1',
  shots: SHOTS.map((shot, i) => ({ ...shot, component: COMPONENTS[i], props: shotProps[i],
    schema: Object.entries(shotProps[i]).map(([key, value]) => ({ type: 'textarea', key, label: key, default: value })),
  })),
  transitions: [], captions: [],
  overlays: [{ id: 'note', label: '示範標記', from: 0, duration: TOTAL, component: GlobalNote }],
  sfx: SOUND_CUES.map(cue => ({ from: cue.from, duration: cue.duration, src: cue.src, volume: cue.volume })),
  bgm: [{ from: 0, duration: TOTAL, src: 'audio/music.wav', volume: 1 }],
  original: Main,
};
