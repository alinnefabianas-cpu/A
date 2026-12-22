import React from 'react';
import {Composition} from 'remotion';
import {AntesDepois, TOTAL} from './AntesDepois';
export const Root: React.FC = () => (
  <Composition id="AntesDepois" component={AntesDepois} durationInFrames={TOTAL} fps={30} width={1080} height={1920} />
);
