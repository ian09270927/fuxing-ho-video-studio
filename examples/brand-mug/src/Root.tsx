// Modified for 福星何大師: branded composition identifier. See ../../../NOTICE.
import React from 'react';
import { Composition } from 'remotion';
import { Main } from './Main';
import { TOTAL, FPS } from './timeline';
export const Root: React.FC = () => <Composition id="FuXingMug" component={Main} width={1920} height={1080}
  fps={FPS} durationInFrames={TOTAL} defaultProps={{ bgm: true }} />;
