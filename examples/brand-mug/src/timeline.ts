export const FPS = 30;
export const TOTAL = 720;
export const SHOTS = [
  { id: 'hero', label: '聚光登場', from: 0, duration: 175 },
  { id: 'detail', label: '視差細節', from: 175, duration: 175 },
  { id: 'quad', label: '四格蒙太奇', from: 350, duration: 105 },
  { id: 'outro', label: '收束定格', from: 455, duration: 265 },
] as const;

export const SOUND_CUES = [
  { from: SHOTS[0].from + 55, duration: 12, src: 'audio/swish.wav', volume: .55, action: '杯子抬升', target: 56 },
  { from: SHOTS[0].from + 141, duration: 42, src: 'audio/contact.wav', volume: .60, action: '杯子落位', target: 142 },
  { from: SHOTS[1].from - 1, duration: 12, src: 'audio/swish.wav', volume: .45, action: '切入細節', target: 175 },
  { from: SHOTS[2].from + 5, duration: 12, src: 'audio/swish.wav', volume: .32, action: '四格首個細節入場', target: 356 },
  { from: SHOTS[2].from + 36, duration: 12, src: 'audio/swish.wav', volume: .22, action: '杯耳取景推近', target: 387 },
  { from: SHOTS[3].from + 35, duration: 12, src: 'audio/swish.wav', volume: .45, action: '環形標誌收束', target: 491 },
];
