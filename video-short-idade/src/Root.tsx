import React from 'react';
import {Composition} from 'remotion';
import {Short} from './Short';
import {ALTURA, DURACAO_TOTAL, FPS, LARGURA} from './roteiro';

export const Root: React.FC = () => <Composition id="Short" component={Short} durationInFrames={DURACAO_TOTAL} fps={FPS} width={LARGURA} height={ALTURA} />;
