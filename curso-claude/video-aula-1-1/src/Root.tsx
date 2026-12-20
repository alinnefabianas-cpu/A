import React from 'react';
import {Composition} from 'remotion';
import {Aula} from './Aula';
import {TOTAL} from './tempo';
import {FPS} from './tema';

export const Root: React.FC = () => <Composition id="Aula" component={Aula} durationInFrames={TOTAL} fps={FPS} width={1920} height={1080} />;
