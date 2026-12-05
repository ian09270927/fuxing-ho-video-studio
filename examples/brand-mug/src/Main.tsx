import React, { useEffect, useState } from 'react';
import { AbsoluteFill, Audio, continueRender, delayRender, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { E, lerp, rand, seg } from './lib/Motion';
import { SHOTS, TOTAL } from './timeline';
import tokens from './brand-tokens.json';

// Modified for 福星何大師: brand tokens, teaching copy, concept star and ceramic imagery.
// Shot timing adapted from video-shotcraft (Copyright 2026 Wei Yihao), see ../../../NOTICE.
const GREEN = tokens.colors.primary;
const DEEP = tokens.colors.deep;
const CREAM = tokens.colors.paper;
const GOLD = tokens.colors.gold;
const FONT = 'MugJH, "Microsoft JhengHei", sans-serif';
const CLAMP = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const range = (frame: number, start: number, end: number, ease = E.outCubic) => seg(frame, start, end, ease);

export const DEFAULTS = tokens.example;

export const Fonts: React.FC = () => {
  const [handle] = useState(() => delayRender('Load mug Traditional Chinese font'));
  useEffect(() => {
    document.fonts.load('32px MugJH').then(() => continueRender(handle));
    return () => continueRender(handle);
  }, [handle]);
  return <style>{`
  @font-face {font-family:MugJH;src:url('${staticFile('fonts/NotoSansTC.ttf')}');font-display:block;font-weight:100 900;}
  * {box-sizing:border-box;}
`}</style>;
};

const Mug: React.FC<{ style?: React.CSSProperties }> = ({ style }) =>
  <Img src={staticFile('mug.png')} style={{ width: '100%', display: 'block', ...style }} />;

export const StarMark: React.FC<{ color?: string; size?: number }> = ({ color = CREAM, size = 96 }) =>
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <circle cx="50" cy="50" r="47" stroke={color} strokeWidth="1.5" />
    <path d="M50 12L58 36L77 23L64 43L88 50L64 58L77 77L58 64L50 88L42 64L23 77L36 58L12 50L36 42L23 23L42 36Z" fill={GOLD} />
  </svg>;

const Brow: React.FC<{ children: React.ReactNode; color?: string }> = ({ children, color = GOLD }) =>
  <div style={{ position: 'absolute', left: 110, top: 76, fontFamily: FONT, fontSize: 32, letterSpacing: 6, color }}>{children}</div>;

const Dust: React.FC<{ frame: number; opacity: number }> = ({ frame, opacity }) => <>
  {Array.from({ length: 22 }, (_, i) => <span key={i} style={{ position: 'absolute',
    left: 1140 + rand(i * 17 + 3) * 650, top: 60 + (rand(i * 11 + 8) * 680 + frame * .14) % 680,
    width: i % 3 ? 2 : 3, height: i % 3 ? 2 : 3, background: GOLD, borderRadius: 4,
    opacity: opacity * (.08 + rand(i + 6) * .16) }} />)}
</>;

export const Hero: React.FC<Partial<typeof DEFAULTS>> = ({ heroTitle = DEFAULTS.heroTitle,
  heroSubtitle = DEFAULTS.heroSubtitle }) => {
  const f = useCurrentFrame();
  // Adapted from SpotlightHeroCard.tsx. Preserve the source's lock/lift/lap/land timing.
  const lamp = interpolate(f, [1, 3, 4, 6], [0, 1, .62, 1], CLAMP);
  const spotX = interpolate(f, [4, 10, 13, 19, 22, 28, 34, 58],
    [400, 400, 1510, 1510, 1130, 1130, 1390, 1390], { ...CLAMP, easing: Easing.inOut(Easing.cubic) });
  const push = range(f, 40, 58, Easing.bezier(.35, 0, .2, 1));
  const rise = range(f, 56, 66, Easing.bezier(.2, 1.25, .3, 1));
  const reseat = range(f, 124, 142, Easing.bezier(.4, 0, .3, 1.05));
  const lift = rise * (1 - reseat);
  const bob = Math.sin((f - 66) / 40 * Math.PI * 2) * 4 * lift;
  const titleIn = range(f, 70, 84);
  const warm = .16 + .84 * range(f, 24, 44);
  const liftY = 58 * lift + bob;
  const lap = f >= 67 && f <= 83 ? range(f, 68, 82, E.linear) : range(f, 88, 108, E.outQuint);
  const lapOn = f >= 67 && f <= 83 || f >= 87 && f <= 109;
  const titleParts = heroTitle.split('\n');
  return <AbsoluteFill style={{ background: `radial-gradient(ellipse at 72% 35%,#244F8A,${GREEN} 50%,${DEEP})`, color: CREAM, overflow: 'hidden' }}>
    <div style={{ position: 'absolute', left: 850, top: 746, width: 1060, height: 270,
      background: 'radial-gradient(ellipse,rgba(213,171,88,.12),transparent 66%)' }} />
    <div style={{ position: 'absolute', left: 1090 - lift * 30, top: 877 + lift * 20,
      width: 670 + lift * 55, height: 62, borderRadius: '50%', opacity: .35 + .15 * lift,
      background: '#000', filter: `blur(${25 + lift * 20}px)` }} />
    <div style={{ position: 'absolute', left: 965 - 10 * push, top: 125 - liftY,
      width: 830 + 18 * push, transform: `perspective(1600px) rotateY(${-6 * push}deg)`,
      filter: `brightness(${warm}) drop-shadow(-12px ${16 + lift * 25}px ${20 + lift * 22}px #0004)` }}>
      <Mug />
      <div style={{ position: 'absolute', inset: -8, border: '1px solid #d5ab5824', borderRadius: 48, pointerEvents: 'none' }} />
      {lapOn && <svg viewBox="0 0 830 835" style={{ position: 'absolute', inset: -12, width: '103%', height: '103%', opacity: f < 84 ? .75 : .42,
        filter: 'drop-shadow(0 0 5px #d5ab5888)' }}>
        <rect x="8" y="8" width="814" height="818" rx="48" pathLength="1" fill="none" stroke={GOLD}
          strokeWidth={f < 84 ? 2.5 : 1.7} strokeDasharray=".16 1" strokeDashoffset={-lap} />
      </svg>}
    </div>
    {lamp > 0 && <div style={{ position: 'absolute', inset: 0, mixBlendMode: 'screen', opacity: lamp * (.11 - .05 * push),
      clipPath: `polygon(${spotX + 290}px -160px,${spotX + 340}px -160px,${spotX + 365}px 960px,${spotX - 340}px 960px)`,
      background: 'linear-gradient(165deg,#edddb7,transparent)', filter: 'blur(24px)' }} />}
    <Dust frame={f} opacity={lamp} />
    <Brow>FU XING HE / AI VIDEO STUDIO</Brow>
    <div style={{ position: 'absolute', right: 105, top: 124, color: GOLD, opacity: .32, font: '180px Georgia' }}>01</div>
    <div style={{ position: 'absolute', left: 110, top: 343, opacity: titleIn,
      transform: `translateY(${(1 - titleIn) * 32}px)`, fontFamily: FONT }}>
      <div style={{ fontSize: 106, lineHeight: 1.35, letterSpacing: 3, fontWeight: 500 }}>
        {titleParts.map((part, i) => <div key={i}>{part}</div>)}
      </div>
      <div style={{ height: 2, width: 96 * range(f, 84, 96), background: GOLD, marginTop: 36, marginBottom: 34 }} />
      <div style={{ fontSize: 38, color: '#B7C9E3', opacity: range(f, 88, 108) }}>{heroSubtitle}</div>
    </div>
  </AbsoluteFill>;
};

export const Details: React.FC<Partial<typeof DEFAULTS>> = ({ detailTitle = DEFAULTS.detailTitle,
  detailSubtitle = DEFAULTS.detailSubtitle }) => {
  const frame = useCurrentFrame();
  // Source MultiplaneReal.tsx uses this 130-frame drive and .35/.7/1.4 depth ladder.
  const drive = 410 * range(frame, 6, 136, Easing.bezier(.45, 0, .18, 1));
  const lift = range(frame, 122, 144);
  return <AbsoluteFill style={{ background: CREAM, color: GREEN, overflow: 'hidden', fontFamily: FONT }}>
    <div style={{ position: 'absolute', left: 1040 - drive * .35, top: -235, width: 1200, height: 1150,
      background: 'radial-gradient(ellipse,#A8BFDF,transparent 62%)', opacity: .45 }} />
    <div style={{ position: 'absolute', left: 1125 - drive * .7, top: 64 - lift * 14, width: 970,
      transform: `scale(${1 + lift * .035})`, filter: `drop-shadow(-12px ${30 + lift * 13}px ${30 + lift * 8}px #183B6725)` }}><Mug /></div>
    <div style={{ position: 'absolute', left: 2135 - drive * 1.4, top: 650, width: 420, height: 520,
      borderRadius: '46%', transform: 'rotate(-32deg)', filter: 'blur(20px)', background: '#234D83', opacity: .42 }} />
    <Brow color="#526780">LEARN / MAKE / SHARE</Brow>
    <div style={{ position: 'absolute', left: 110, top: 270, fontSize: 132, lineHeight: 1.28, letterSpacing: 5 }}>
      {detailTitle.split('\n').map((part, i) => <div key={i} style={{ opacity: range(frame, 8 + i * 4, 28 + i * 4),
        transform: `translateY(${34 * (1 - range(frame, 8 + i * 4, 28 + i * 4))}px)` }}>{part}</div>)}
    </div>
    <div style={{ position: 'absolute', left: 115, top: 675, color: '#526780', fontSize: 38, lineHeight: 1.65,
      opacity: range(frame, 26, 44), whiteSpace: 'pre-line' }}>{detailSubtitle}</div>
    <div style={{ position: 'absolute', left: 115, top: 870, display: 'flex', gap: 18, alignItems: 'center', fontSize: 32, letterSpacing: 3,
      opacity: range(frame, 128, 144) }}><span style={{ background: GREEN, width: 10, height: 10, borderRadius: 10 }} />細節，慢慢看。</div>
  </AbsoluteFill>;
};

export const Quad: React.FC = () => {
  const f = useCurrentFrame();
  const stop = Math.min(f, 90);
  // Adapted QuadSplitParallelScenes.tsx: keep a selected staggered schedule for physical product details.
  const pane = (i: number, children: React.ReactNode, bg: string) => <div key={i} style={{
    position: 'absolute', left: 8 + (i % 2) * 956, top: 8 + Math.floor(i / 2) * 536,
    width: 948, height: 528, borderRadius: 20, overflow: 'hidden', background: bg }}>{children}</div>;
  const corner = (n: string, title: string, color: string) => <div style={{ position: 'absolute', zIndex: 2,
    left: 26, top: 16, color, fontFamily: FONT, fontSize: 42, letterSpacing: 3, padding: '9px 14px', borderRadius: 14,
    background: color === CREAM ? 'rgba(8,28,61,.90)' : 'rgba(247,248,250,.96)' }}>{n} / {title}</div>;
  const zoom = range(f, 37, 47, E.inOutCubic);
  const words = ['暖白。', '寶藍。', '實作。'];
  return <AbsoluteFill style={{ background: DEEP, fontFamily: FONT }}>
    {pane(0, <>
      <div style={{ position: 'absolute', left: 65, top: -130, width: 1000,
        transform: `scale(${1 + .1 * (stop / 90) ** 2})`, transformOrigin: '50% 30%' }}><Mug /></div>
      <div style={{ position: 'absolute', left: 32, bottom: 30, display: 'flex', gap: 10 }}>
        {['杯口', '內釉', '色彩', '細節'].map((word, i) => <div key={word} style={{ background: CREAM, color: GREEN,
          padding: '8px 15px', borderRadius: 24, fontSize: 40, opacity: range(f, 6 + i * 5, 15 + i * 5),
          transform: `translateY(${(1 - range(f, 6 + i * 5, 15 + i * 5, E.outBack)) * 30}px)` }}>{word}</div>)}
      </div>{corner('01', '寶藍內釉', GREEN)}
    </>, '#DCE5F2')}
    {pane(1, <>
      <div style={{ position: 'absolute', left: -630, top: -210, width: 1480,
        transform: `scale(${1 + .22 * zoom})`, transformOrigin: '95% 50%', filter: `blur(${5 * Math.sin(Math.PI * zoom)}px)` }}><Mug /></div>
      {corner('02', '圓潤杯耳', CREAM)}
      <div style={{ position: 'absolute', right: 35, bottom: 38, fontSize: 44, color: CREAM,
        padding: '8px 16px', borderRadius: 14, background: 'rgba(8,28,61,.90)',
        opacity: range(f, 37, 47), letterSpacing: 4 }}>暖白杯耳。</div>
    </>, GREEN)}
    {pane(2, <>
      <div style={{ position: 'absolute', left: 440, top: -195, width: 1000,
        opacity: range(f, 8, 20), transform: `translateX(${-25 * range(f, 20, 70)}px)` }}><Mug /></div>
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg,#143D72 34%,#143D7200 85%)' }} />
      {corner('03', '暖白杯身', CREAM)}
      <div style={{ position: 'absolute', left: 50, top: 122, color: CREAM, fontSize: 104, fontWeight: 600, lineHeight: 1.08 }}>
        {words.map((word, i) => {
          const k = range(f, [14, 30, 49][i], [22, 38, 57][i], E.outBack);
          return <div key={word} style={{ opacity: Math.min(1, k * 3),
            transform: `translateY(${(1 - k) * -55}px)` }}>{word}</div>;
        })}
      </div>
    </>, '#3E608A')}
    {pane(3, <>
      <div style={{ position: 'absolute', left: 222, top: 15, width: 485,
        opacity: range(f, 4, 14), transform: `translateY(${(1 - range(f, 4, 14)) * 48}px) scale(${1 - .025 * Math.sin(Math.PI * range(f, 25, 30, E.linear))})`,
        filter: 'drop-shadow(-5px 15px 15px #142F5724)' }}><Mug /></div>
      <div style={{ position: 'absolute', bottom: 28, right: 36, color: GREEN, fontSize: 38,
        opacity: range(f, 56, 66), transform: `translateY(${22 * (1 - range(f, 56, 66, E.outBack))}px)` }}>一起完成作品。</div>
      {corner('04', '完整杯型', GREEN)}
    </>, '#E5EAF1')}
  </AbsoluteFill>;
};

export const Outro: React.FC<Partial<typeof DEFAULTS>> = ({ outroTitle = DEFAULTS.outroTitle,
  outroSubtitle = DEFAULTS.outroSubtitle }) => {
  const frame = useCurrentFrame();
  const t = Math.min(1, frame / 131);
  // Exact timing windows adapted from LogoShrinkWordmarkLockup.tsx.
  const scaleAt = (p: number) => lerp(seg(p, .02, .28, E.inOutCubic), 5.4, 1)
    * (1 + .06 * Math.sin(Math.PI * seg(p, .26, .37)));
  const size = scaleAt(t);
  const heal = seg(t, .10, .28, E.inOutQuad);
  const markIn = seg(t, .24, .32, E.inOutQuad);
  const shift = -215 * seg(t, .34, .47, E.inOutCubic);
  const spin = -150 * seg(t, 0, .3, E.outCubic);
  const wave = seg(t, .28, .46, E.outCubic);
  const letters = [...outroTitle];
  return <AbsoluteFill style={{ background: CREAM, color: GREEN, fontFamily: FONT, overflow: 'hidden' }}>
    <div style={{ position: 'absolute', left: 60, top: 30, width: 940, filter: 'drop-shadow(-12px 44px 34px #15366C2B)' }}><Mug /></div>
    <Brow color="#526780">LEARN IT. MAKE IT.</Brow>
    <div style={{ position: 'absolute', left: 1350 + shift - 52, top: 408, width: 104, height: 104,
      transform: `scale(${size})`, transformOrigin: '50% 50%' }}>
      <svg viewBox="0 0 100 100" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%',
        transform: `rotate(${spin}deg)`, opacity: 1 - markIn }}>
        <circle cx="50" cy="50" r="41" fill="none" stroke={GREEN} strokeWidth={3.7}
          pathLength="1" strokeDasharray={`${.42 + .08 * heal} ${.08 * (1 - heal)}`} />
      </svg>
      <div style={{ opacity: markIn }}><StarMark color={GREEN} size={104} /></div>
    </div>
    {wave > 0 && wave < 1 && <div style={{ position: 'absolute', left: 1350 - (60 + 150 * wave), top: 460 - (60 + 150 * wave),
      width: 120 + 300 * wave, height: 120 + 300 * wave, borderRadius: '50%', border: '1px solid #7E9CC2', opacity: .45 * (1 - wave) }} />}
    <div style={{ position: 'absolute', left: 1235, top: 403, display: 'flex', color: GREEN, fontSize: 87,
      letterSpacing: 4, whiteSpace: 'nowrap', fontWeight: 600 }}>
      {letters.map((letter, i) => {
        const k = seg(t, .46 + i * (.24 / letters.length), .56 + i * (.24 / letters.length), E.outCubic);
        return <span key={i} style={{ opacity: k, transform: `translateX(${(1 - k) * 32}px)`, filter: k < .999 ? `blur(${(1 - k) * 5}px)` : undefined }}>{letter}</span>;
      })}
    </div>
    <div style={{ position: 'absolute', left: 1095, top: 581, fontSize: 42, letterSpacing: 3, color: '#526780',
      opacity: seg(t, .72, .84, E.outQuad), transform: `translateY(${12 * (1 - seg(t, .72, .86, E.outCubic))}px)` }}>{outroSubtitle}</div>
    <div style={{ position: 'absolute', left: 1095, top: 718, fontSize: 32, letterSpacing: 4,
      opacity: range(frame, 132, 162) }}>AI 實作教學 / 成就他人</div>
  </AbsoluteFill>;
};

export const GlobalNote: React.FC = () => {
  const frame = useCurrentFrame();
  const dark = frame < SHOTS[1].from;
  if (frame >= SHOTS[2].from && frame < SHOTS[3].from) return <Fonts />;
  return <><Fonts /><div style={{ position: 'absolute', left: 110, bottom: 55, fontSize: 32,
    letterSpacing: 3, fontFamily: FONT, color: dark ? '#B7C9E3' : '#526780' }}>福星何大師・概念杯製作示範</div></>;
};

export const COMPONENTS = [Hero, Details, Quad, Outro];
export const Main: React.FC<{ bgm?: boolean }> = ({ bgm = true }) => <AbsoluteFill style={{ background: DEEP }}>
  <Fonts />
  {SHOTS.map((shot, i) => {
    const Component = COMPONENTS[i];
    return <Sequence key={shot.id} from={shot.from} durationInFrames={shot.duration}>
      <AbsoluteFill style={{ opacity: 1, transform: 'translate(0px, 0px) scale(1)' }}><Component /></AbsoluteFill>
    </Sequence>;
  })}
  <AbsoluteFill style={{ opacity: 1, transform: 'translate(0px, 0px) scale(1)' }}><GlobalNote /></AbsoluteFill>
  <Audio src={staticFile(bgm ? 'audio/mix-all.wav' : 'audio/sfx-only.wav')} />
</AbsoluteFill>;
