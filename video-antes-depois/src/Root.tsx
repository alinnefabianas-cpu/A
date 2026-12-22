import React from 'react';
import {Composition} from 'remotion';
import {AntesDepois, TOTAL} from './AntesDepois';
import {Motion, MOTION_TOTAL} from './Motion';
export const Root: React.FC = () => (
  <>
    <Composition id="AntesDepois" component={AntesDepois} durationInFrames={TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="Motion" component={Motion} durationInFrames={MOTION_TOTAL} fps={30} width={1080} height={1920} />
  </>
);
